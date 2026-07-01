<template>
  <div class="match-detail-page">
    <el-button type="text" @click="goBack" class="back-btn">
      <el-icon><component :is="icons.ArrowLeft" /></el-icon>
      返回
    </el-button>

    <div v-if="loading" class="loading">
      <el-spinner />
    </div>

    <div v-else-if="!match" class="empty">
      <p>未找到该比赛</p>
    </div>

    <div v-else class="match-detail">
      <div class="match-header-card">
        <div class="match-header-info">
          <span class="war-name">{{ match.warName }}</span>
          <span class="match-time">{{ match.bjTime }}</span>
        </div>
        <div class="match-main">
          <div class="team team-home">
            <div class="team-flag">{{ getFlagEmoji(match.nationOne) }}</div>
            <div class="team-info">
              <h2>{{ match.nationOne }}</h2>
              <span class="coach">主教练: {{ match.headCoachOne || '暂无' }}</span>
            </div>
          </div>
          <div class="score-area">
            <div class="score">
              <span class="score-num">{{ getScore(match.finallyResults, 0) }}</span>
              <span class="score-divider">:</span>
              <span class="score-num">{{ getScore(match.finallyResults, 1) }}</span>
            </div>
            <div class="extra-info">
              <span v-if="match.halfCourt">半场: {{ match.halfCourt }}</span>
              <span v-if="match.concedeCount">让球: {{ match.concedeCount }}</span>
            </div>
          </div>
          <div class="team team-away">
            <div class="team-info">
              <h2>{{ match.nationTwo }}</h2>
              <span class="coach">主教练: {{ match.headCoachTwo || '暂无' }}</span>
            </div>
            <div class="team-flag">{{ getFlagEmoji(match.nationTwo) }}</div>
          </div>
        </div>
      </div>

      <div class="match-content">
        <div class="players-section">
          <h3>
            <el-icon><component :is="icons.User" /></el-icon>
            球队阵容
          </h3>
          <div class="players-grid">
            <div class="players-card">
              <h4>{{ match.nationOne }} 阵容</h4>
              <div class="players-list">
                <span
                  v-for="(player, index) in getPlayers(match.playersOne)"
                  :key="index"
                  class="player-tag"
                >
                  {{ player }}
                </span>
                <span v-if="!match.playersOne" class="empty-text">暂无数据</span>
              </div>
            </div>
            <div class="players-card">
              <h4>{{ match.nationTwo }} 阵容</h4>
              <div class="players-list">
                <span
                  v-for="(player, index) in getPlayers(match.playersTwo)"
                  :key="index"
                  class="player-tag"
                >
                  {{ player }}
                </span>
                <span v-if="!match.playersTwo" class="empty-text">暂无数据</span>
              </div>
            </div>
          </div>
        </div>

        <div class="actions-section">
          <el-button type="primary" @click="handleCapture">
            <el-icon><component :is="icons.Download" /></el-icon>
            抓取球队信息
          </el-button>
          <el-button type="warning" @click="handleEdit">
            <el-icon><component :is="icons.Edit" /></el-icon>
            编辑比赛
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, User, Download, Edit } from '@element-plus/icons-vue'
import { useMatchStore } from '../stores/match'
import type { Match } from '../types'

const icons = { ArrowLeft, User, Download, Edit }

const route = useRoute()
const router = useRouter()
const matchStore = useMatchStore()

const match = ref<Match | null>(null)
const loading = ref(true)

const goBack = () => {
  router.push('/matches')
}

const loadMatch = async () => {
  loading.value = true
  const matchId = Number(route.params.id)
  try {
    match.value = await matchStore.getMatchById(matchId)
  } catch (error) {
    console.error('加载比赛详情失败', error)
  } finally {
    loading.value = false
  }
}

const handleCapture = async () => {
  if (!match.value) return
  try {
    await import('../api/teamInfo').then(api => 
      api.captureTeamInfoByMatchId(match.value!.matchId)
    )
    await loadMatch()
    ElMessage.success('抓取成功')
  } catch (error) {
    ElMessage.error('抓取失败')
  }
}

const handleEdit = () => {
  ElMessage.info('编辑功能开发中')
}

const getScore = (result: string, index: number) => {
  if (!result) return '--'
  const scores = result.split(':')
  return scores[index] || '--'
}

const getFlagEmoji = (country: string): string => {
  const flagMap: Record<string, string> = {
    '阿根廷': '🇦🇷',
    '法国': '🇫🇷',
    '德国': '🇩🇪',
    '巴西': '🇧🇷',
    '西班牙': '🇪🇸',
    '葡萄牙': '🇵🇹',
    '英格兰': '🏴',
    '比利时': '🇧🇪',
    '荷兰': '🇳🇱',
    '克罗地亚': '🇭🇷',
    '意大利': '🇮🇹',
    '乌拉圭': '🇺🇾',
    '瑞士': '🇨🇭',
    '塞尔维亚': '🇷🇸',
    '墨西哥': '🇲🇽',
    '美国': '🇺🇸',
    '日本': '🇯🇵',
    '韩国': '🇰🇷',
    '中国': '🇨🇳',
    '澳大利亚': '🇦🇺',
    '摩洛哥': '🇲🇦',
    '塞内加尔': '🇸🇳',
    '喀麦隆': '🇨🇲',
    '加纳': '🇬🇭',
    '波兰': '🇵🇱',
    '丹麦': '🇩🇰',
    '瑞典': '🇸🇪',
    '土耳其': '🇹🇷',
    '俄罗斯': '🇷🇺',
    '乌克兰': '🇺🇦'
  }
  return flagMap[country] || '⚽'
}

const getPlayers = (playersStr: string): string[] => {
  if (!playersStr) return []
  return playersStr.split(',').filter(p => p.trim())
}

onMounted(() => {
  loadMatch()
})
</script>

<style scoped>
.match-detail-page {
  padding: 24px;
}

.back-btn {
  margin-bottom: 16px;
}

.loading, .empty {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 48px;
}

.match-header-card {
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
  color: white;
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 24px;
}

.match-header-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.war-name {
  font-size: 18px;
  font-weight: bold;
}

.match-time {
  font-size: 14px;
  opacity: 0.8;
}

.match-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.team {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.team-home {
  justify-content: flex-end;
}

.team-away {
  justify-content: flex-start;
}

.team-flag {
  font-size: 48px;
}

.team-info {
  text-align: center;
}

.team-info h2 {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 4px;
}

.coach {
  font-size: 14px;
  opacity: 0.8;
}

.score-area {
  text-align: center;
  padding: 0 32px;
}

.score {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 12px;
}

.score-num {
  font-size: 48px;
  font-weight: bold;
}

.score-divider {
  font-size: 32px;
  opacity: 0.8;
}

.extra-info {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 8px;
  font-size: 14px;
  opacity: 0.8;
}

.match-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.players-section h3 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
}

.players-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.players-card {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
}

.players-card h4 {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 12px;
}

.players-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.player-tag {
  background: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  border: 1px solid #e0e0e0;
}

.empty-text {
  color: #999;
  font-size: 14px;
}

.actions-section {
  display: flex;
  gap: 12px;
}
</style>
