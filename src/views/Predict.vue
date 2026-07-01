<template>
  <div class="predict-page">
    <div class="page-header">
      <h1>预测分析</h1>
      <el-button type="primary" @click="handleAddPredict">
        <el-icon><component :is="icons.Plus" /></el-icon>
        添加预测
      </el-button>
    </div>

    <div v-if="loading" class="loading">
      <el-spinner />
    </div>

    <div v-else-if="predicts.length === 0" class="empty">
      <el-icon class="empty-icon"><component :is="icons.BarChart3" /></el-icon>
      <p>暂无预测数据</p>
    </div>

    <div v-else class="predict-content">
      <div class="predict-list">
        <el-card
          v-for="predict in predicts"
          :key="predict.id"
          class="predict-card"
        >
          <div class="predict-header">
            <span class="match-name">{{ predict.teamOne }} vs {{ predict.teamTwo }}</span>
            <div class="predict-actions">
              <el-button size="small" text @click="handleEdit(predict)">
                <el-icon><component :is="icons.Edit" /></el-icon>
              </el-button>
              <el-button size="small" text @click="handleDelete(predict.id)">
                <el-icon><component :is="icons.Delete" /></el-icon>
              </el-button>
            </div>
          </div>
          <div class="predict-body">
            <div class="predict-chart-wrapper">
              <PredictChart :predict="predict" />
            </div>
            <div class="predict-info">
              <div class="info-item">
                <span class="info-label">比赛ID</span>
                <span class="info-value">{{ predict.matchId }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">支持</span>
                <span class="info-value support" :class="predict.support">
                  {{ getSupportText(predict.support) }}
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">创建时间</span>
                <span class="info-value">{{ predict.createTime }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Plus, BarChart3, Edit, Delete } from '@element-plus/icons-vue'
import { usePredictStore } from '../stores/predict'
import PredictChart from '../components/PredictChart.vue'
import type { Predict } from '../types'

const icons = { Plus, BarChart3, Edit, Delete }

const predictStore = usePredictStore()

const predicts = ref<Predict[]>([])
const loading = ref(true)

const loadPredicts = async () => {
  loading.value = true
  try {
    await predictStore.getPredictList()
    predicts.value = predictStore.predicts
  } finally {
    loading.value = false
  }
}

const handleAddPredict = () => {
  ElMessage.info('添加预测功能开发中')
}

const handleEdit = (predict: Predict) => {
  ElMessage.info(`编辑预测: ${predict.teamOne} vs ${predict.teamTwo}`)
}

const handleDelete = async (id: number) => {
  try {
    await predictStore.deletePredict(id)
    predicts.value = predicts.value.filter(p => p.id !== id)
    ElMessage.success('删除成功')
  } catch (error) {
    ElMessage.error('删除失败')
  }
}

const getSupportText = (support: string) => {
  if (support === 'win') return '主队胜'
  if (support === 'lose') return '客队胜'
  if (support === 'draw') return '平局'
  return '未选择'
}

onMounted(() => {
  loadPredicts()
})
</script>

<style scoped>
.predict-page {
  padding: 24px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-header h1 {
  font-size: 24px;
  font-weight: bold;
  color: #333;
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

.predict-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 16px;
}

.predict-card {
  min-height: 280px;
}

.predict-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.match-name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.predict-body {
  display: flex;
  gap: 24px;
}

.predict-chart-wrapper {
  flex: 1;
}

.predict-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 12px;
  color: #999;
}

.info-value {
  font-size: 14px;
  color: #333;
}

.info-value.support.win {
  color: #2e7d32;
}

.info-value.support.lose {
  color: #ef5350;
}

.info-value.support.draw {
  color: #ffb74d;
}
</style>
