<template>
  <div class="capture-page">
    <h1>数据抓取控制台</h1>

    <div class="capture-cards">
      <div class="capture-card">
        <div class="card-icon">⚽</div>
        <div class="card-content">
          <h3>世界杯数据抓取</h3>
          <p>从500彩票网抓取世界杯比赛信息，包括赛程、比分、让球等数据</p>
        </div>
        <el-button
          type="primary"
          :loading="capturingWorldCup"
          @click="handleCaptureWorldCup"
        >
          <el-icon><component :is="icons.Download" /></el-icon>
          开始抓取
        </el-button>
      </div>

      <div class="capture-card">
        <div class="card-icon">👥</div>
        <div class="card-content">
          <h3>球队信息抓取</h3>
          <p>批量抓取所有比赛的主教练和球员信息</p>
        </div>
        <el-button
          type="primary"
          :loading="capturingTeamInfo"
          @click="handleCaptureTeamInfo"
        >
          <el-icon><component :is="icons.User" /></el-icon>
          批量抓取
        </el-button>
      </div>
    </div>

    <div class="status-section">
      <h2>抓取状态</h2>
      <div class="status-content">
        <div class="status-item">
          <span class="status-label">待抓取球队信息的比赛数</span>
          <span class="status-value">{{ missingCount }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">已抓取球队信息的比赛数</span>
          <span class="status-value">{{ capturedCount }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">总比赛数</span>
          <span class="status-value">{{ totalCount }}</span>
        </div>
      </div>
    </div>

    <div class="log-section">
      <h2>抓取日志</h2>
      <div class="log-content">
        <div
          v-for="(log, index) in logs"
          :key="index"
          class="log-item"
          :class="log.type"
        >
          <span class="log-time">{{ log.time }}</span>
          <span class="log-content">{{ log.content }}</span>
        </div>
        <div v-if="logs.length === 0" class="empty-log">
          暂无抓取记录
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Download, User } from '@element-plus/icons-vue'
import { useWorldCupStore } from '../stores/worldcup'
import { useMatchStore } from '../stores/match'
import type { Match } from '../types'

const icons = { Download, User }

const worldcupStore = useWorldCupStore()
const matchStore = useMatchStore()

const capturingWorldCup = ref(false)
const capturingTeamInfo = ref(false)
const logs = ref<Array<{ time: string; content: string; type: string }>>([])
const missingCount = ref(0)
const capturedCount = ref(0)
const totalCount = ref(0)

const addLog = (content: string, type: string = 'info') => {
  const now = new Date()
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`
  logs.value.unshift({ time: timeStr, content, type })
  if (logs.value.length > 50) {
    logs.value.pop()
  }
}

const handleCaptureWorldCup = async () => {
  capturingWorldCup.value = true
  addLog('开始抓取世界杯数据...', 'info')
  try {
    await worldcupStore.captureWorldCupData()
    addLog('世界杯数据抓取成功！', 'success')
    ElMessage.success('抓取成功')
  } catch (error) {
    addLog(`抓取失败: ${error}`, 'error')
    ElMessage.error('抓取失败')
  } finally {
    capturingWorldCup.value = false
    await loadStatus()
  }
}

const handleCaptureTeamInfo = async () => {
  capturingTeamInfo.value = true
  addLog('开始批量抓取球队信息...', 'info')
  try {
    const result = await import('../api/teamInfo').then(api => api.captureAllTeamInfo())
    addLog(result, 'success')
    ElMessage.success(result)
  } catch (error) {
    addLog(`抓取失败: ${error}`, 'error')
    ElMessage.error('抓取失败')
  } finally {
    capturingTeamInfo.value = false
    await loadStatus()
  }
}

const loadStatus = async () => {
  try {
    await matchStore.getMatchList()
    const matches = matchStore.matches
    totalCount.value = matches.length
    capturedCount.value = matches.filter(m => 
      m.headCoachOne && m.headCoachTwo && m.playersOne && m.playersTwo
    ).length
    missingCount.value = totalCount.value - capturedCount.value
  } catch (error) {
    console.error('加载状态失败', error)
  }
}

onMounted(() => {
  loadStatus()
})
</script>

<style scoped>
.capture-page {
  padding: 24px;
}

.capture-page h1 {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 24px;
}

.capture-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.capture-card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.card-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.card-content h3 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.card-content p {
  font-size: 14px;
  color: #666;
  margin-bottom: 16px;
}

.status-section {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  margin-bottom: 32px;
}

.status-section h2 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
}

.status-content {
  display: flex;
  gap: 32px;
}

.status-item {
  display: flex;
  flex-direction: column;
}

.status-label {
  font-size: 14px;
  color: #999;
  margin-bottom: 4px;
}

.status-value {
  font-size: 28px;
  font-weight: bold;
  color: #1e3a5f;
}

.log-section {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.log-section h2 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
}

.log-content {
  max-height: 300px;
  overflow-y: auto;
}

.log-item {
  display: flex;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.log-item:last-child {
  border-bottom: none;
}

.log-time {
  font-size: 12px;
  color: #999;
  min-width: 60px;
}

.log-content-text {
  font-size: 14px;
}

.log-item.info .log-content-text {
  color: #666;
}

.log-item.success .log-content-text {
  color: #2e7d32;
}

.log-item.error .log-content-text {
  color: #ef5350;
}

.empty-log {
  text-align: center;
  color: #999;
  padding: 24px;
}
</style>
