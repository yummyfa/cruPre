<template>
  <div class="worldcup-page">
    <div class="hero-section">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1>2026 世界杯</h1>
        <p>美国 / 加拿大 / 墨西哥</p>
        <div class="countdown">
          <div class="countdown-item">
            <span class="countdown-num">{{ countdown.days }}</span>
            <span class="countdown-label">天</span>
          </div>
          <div class="countdown-item">
            <span class="countdown-num">{{ countdown.hours }}</span>
            <span class="countdown-label">时</span>
          </div>
          <div class="countdown-item">
            <span class="countdown-num">{{ countdown.minutes }}</span>
            <span class="countdown-label">分</span>
          </div>
          <div class="countdown-item">
            <span class="countdown-num">{{ countdown.seconds }}</span>
            <span class="countdown-label">秒</span>
          </div>
        </div>
      </div>
    </div>

    <div class="content-section">
      <div class="section-header">
        <h2>最新赛程</h2>
        <div class="capture-actions">
          <el-input
            v-model="manualWarId"
            placeholder="输入大赛ID"
            style="width: 120px"
            type="number"
          />
          <el-button type="primary" @click="handleCapture">
            <el-icon><component :is="icons.Download" /></el-icon>
            抓取全部数据
          </el-button>
        </div>
      </div>

      <div v-if="loading" class="loading">
        <el-spinner />
      </div>

      <div v-else-if="matches.length === 0" class="empty">
        <el-icon class="empty-icon"><component :is="icons.Soccer" /></el-icon>
        <p>暂无比赛数据</p>
        <el-button type="primary" @click="handleCapture">抓取世界杯数据</el-button>
      </div>

      <div v-else class="match-grid">
        <MatchCard
          v-for="match in matches.slice(0, 6)"
          :key="match.matchId"
          :match="match"
          @capture="handleCaptureTeamInfo"
          @updated="loadMatches"
        />
      </div>

      <div class="view-more">
        <el-button type="text" @click="goToMatches">
          查看全部赛程
          <el-icon><component :is="icons.ArrowRight" /></el-icon>
        </el-button>
      </div>
    </div>

    <div class="stats-section">
      <div class="stats-card">
        <div class="stats-icon">⚽</div>
        <div class="stats-info">
          <span class="stats-value">{{ matches.length }}</span>
          <span class="stats-label">比赛场数</span>
        </div>
      </div>
      <div class="stats-card">
        <div class="stats-icon">🏆</div>
        <div class="stats-info">
          <span class="stats-value">32</span>
          <span class="stats-label">参赛球队</span>
        </div>
      </div>
      <div class="stats-card">
        <div class="stats-icon">🇺🇸</div>
        <div class="stats-info">
          <span class="stats-value">3</span>
          <span class="stats-label">举办国家</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Download, Soccer, ArrowRight } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { useWorldCupStore } from '../stores/worldcup'
import { useMatchStore } from '../stores/match'
import MatchCard from '../components/MatchCard.vue'
import type { Match } from '../types'

const router = useRouter()
const worldcupStore = useWorldCupStore()
const matchStore = useMatchStore()

const icons = { Download, Soccer, ArrowRight }

const matches = ref<Match[]>([])
const loading = ref(true)
const manualWarId = ref<number | undefined>(undefined)

const countdown = ref({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0
})

let timer: number | null = null

const updateCountdown = () => {
  const targetDate = new Date('2026-06-14T00:00:00')
  const now = new Date()
  const diff = targetDate.getTime() - now.getTime()

  if (diff > 0) {
    countdown.value = {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000)
    }
  }
}

const loadMatches = async () => {
  loading.value = true
  try {
    await matchStore.getMatchList()
    matches.value = matchStore.matches.filter(m => m.warName?.includes('世界杯'))
  } finally {
    loading.value = false
  }
}

const handleCapture = async () => {
  if (!manualWarId.value) {
    ElMessage.warning('请输入大赛ID')
    return
  }
  try {
    await worldcupStore.captureWarMatches(manualWarId.value)
    await loadMatches()
    ElMessage.success('抓取成功')
  } catch (error) {
    ElMessage.error('抓取失败')
  }
}

const handleCaptureTeamInfo = async (matchId: number) => {
  try {
    await import('../api/teamInfo').then(api => api.captureTeamInfoByMatchId(matchId))
    await loadMatches()
    ElMessage.success('抓取成功')
  } catch (error) {
    ElMessage.error('抓取失败')
  }
}

const goToMatches = () => {
  router.push('/matches')
}

onMounted(() => {
  updateCountdown()
  timer = window.setInterval(updateCountdown, 1000)
  loadMatches()
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style scoped>
.worldcup-page {
  min-height: 100vh;
}

.hero-section {
  position: relative;
  height: 400px;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 50%, #1e3a5f 100%);
}

.hero-bg::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-opacity='0.1'%3E%3Ccircle cx='20' cy='80' r='10'/%3E%3Ccircle cx='80' cy='20' r='10'/%3E%3Ccircle cx='50' cy='50' r='5'/%3E%3C/g%3E%3C/svg%3E");
}

.hero-content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
}

.hero-content h1 {
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 8px;
}

.hero-content p {
  font-size: 20px;
  margin-bottom: 32px;
  opacity: 0.9;
}

.countdown {
  display: flex;
  gap: 24px;
}

.countdown-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  padding: 16px 24px;
  border-radius: 12px;
}

.countdown-num {
  font-size: 36px;
  font-weight: bold;
}

.countdown-label {
  font-size: 12px;
  opacity: 0.8;
  margin-top: 4px;
}

.content-section {
  padding: 32px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.section-header h2 {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.capture-actions {
  display: flex;
  gap: 16px;
  align-items: center;
}

.capture-by-match {
  display: flex;
  gap: 8px;
  align-items: center;
}

.loading, .empty {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 48px;
}

.empty-icon {
  font-size: 48px;
  color: #ddd;
  margin-bottom: 16px;
}

.match-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 16px;
}

.view-more {
  text-align: center;
  margin-top: 24px;
}

.stats-section {
  display: flex;
  justify-content: center;
  gap: 24px;
  padding: 32px;
  background: #f8f9fa;
}

.stats-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  padding: 24px 32px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.stats-icon {
  font-size: 40px;
}

.stats-info {
  display: flex;
  flex-direction: column;
}

.stats-value {
  font-size: 28px;
  font-weight: bold;
  color: #1e3a5f;
}

.stats-label {
  font-size: 14px;
  color: #999;
}
</style>
