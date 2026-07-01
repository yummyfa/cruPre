<template>
  <el-card class="match-card" hoverable>
    <div class="match-header">
      <span class="war-name">{{ match.warName }}</span>
      <span class="match-status" :class="statusClass">{{ matchStatus }}</span>
    </div>
    <div class="match-content" @click="goToDetail">
      <div class="team team-left">
        <div class="team-flag">{{ getFlagEmoji(match.nationOne) }}</div>
        <div class="team-info">
          <span class="team-name">{{ match.nationOne }}</span>
          <span class="coach" v-if="match.headCoachOne">{{ match.headCoachOne }}</span>
        </div>
      </div>
      <div class="score-section">
        <div class="score">
          <span class="score-num">{{ getScore(match.finallyResults, 0) }}</span>
          <span class="score-divider">:</span>
          <span class="score-num">{{ getScore(match.finallyResults, 1) }}</span>
        </div>
        <div class="half-score" v-if="match.halfCourt">
          半场 {{ match.halfCourt }}
        </div>
        <div class="concede" v-if="match.concedeCount">
          让球 {{ match.concedeCount }}
        </div>
      </div>
      <div class="team team-right">
        <div class="team-info">
          <span class="team-name">{{ match.nationTwo }}</span>
          <span class="coach" v-if="match.headCoachTwo">{{ match.headCoachTwo }}</span>
        </div>
        <div class="team-flag">{{ getFlagEmoji(match.nationTwo) }}</div>
      </div>
    </div>
    <div class="match-footer">
      <span class="match-time">{{ match.bjTime }}</span>
      <div class="match-actions">
        <el-button size="small" text @click.stop="handleEditScore">
          <el-icon><component :is="icons.Edit" /></el-icon>
          编辑比分
        </el-button>
        <el-button size="small" text @click.stop="handleCapture">
          <el-icon><component :is="icons.User" /></el-icon>
          {{ hasTeamInfo ? '已抓取' : '抓取阵容' }}
        </el-button>
      </div>
    </div>

    <!-- 编辑比分对话框 -->
    <el-dialog v-model="showEditDialog" title="编辑比分" width="300px" @close="resetEditForm">
      <el-form>
        <el-form-item label="主队得分">
          <el-input-number v-model="editScoreHome" :min="0" :max="20" />
        </el-form-item>
        <el-form-item label="客队得分">
          <el-input-number v-model="editScoreAway" :min="0" :max="20" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showEditDialog = false">取消</el-button>
        <el-button type="primary" @click="saveScore" :loading="saving">保存</el-button>
      </template>
    </el-dialog>
  </el-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Edit } from '@element-plus/icons-vue'
import { updateMatch } from '../api/match'
import type { Match } from '../types'

const props = defineProps<{
  match: Match
}>()

const emit = defineEmits<{
  (e: 'capture', matchId: number): void
  (e: 'updated'): void
}>()

const router = useRouter()

const icons = { User, Edit }

const showEditDialog = ref(false)
const editScoreHome = ref(0)
const editScoreAway = ref(0)
const saving = ref(false)

const matchStatus = computed(() => {
  if (!props.match.finallyResults) {
    return '未开始'
  }
  return '已结束'
})

const statusClass = computed(() => {
  return matchStatus.value === '未开始' ? 'status-pending' : 'status-finished'
})

const hasTeamInfo = computed(() => {
  return props.match.headCoachOne && props.match.headCoachTwo && 
         props.match.playersOne && props.match.playersTwo
})

const goToDetail = () => {
  router.push(`/matches/${props.match.matchId}`)
}

const handleCapture = () => {
  emit('capture', props.match.matchId)
}

const handleEditScore = () => {
  // 解析当前比分
  if (props.match.finallyResults) {
    const scores = props.match.finallyResults.split(':')
    editScoreHome.value = parseInt(scores[0]) || 0
    editScoreAway.value = parseInt(scores[1]) || 0
  } else {
    editScoreHome.value = 0
    editScoreAway.value = 0
  }
  showEditDialog.value = true
}

const resetEditForm = () => {
  editScoreHome.value = 0
  editScoreAway.value = 0
}

const saveScore = async () => {
  saving.value = true
  try {
    const data = {
      ...props.match,
      finallyResults: `${editScoreHome.value}:${editScoreAway.value}`
    }
    await updateMatch(data)
    ElMessage.success('比分已更新')
    showEditDialog.value = false
    emit('updated')
  } catch (error) {
    ElMessage.error('更新失败')
  } finally {
    saving.value = false
  }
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
    '英格兰': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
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
</script>

<style scoped>
.match-card {
  margin-bottom: 16px;
  transition: all 0.3s ease;
}

.match-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.match-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.war-name {
  font-size: 14px;
  color: #666;
}

.match-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 12px;
}

.status-pending {
  background: #f5f5f5;
  color: #999;
}

.status-finished {
  background: #e8f5e9;
  color: #2e7d32;
}

.match-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
}

.team {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.team-left {
  justify-content: flex-end;
}

.team-right {
  justify-content: flex-start;
}

.team-flag {
  font-size: 32px;
}

.team-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.team-right .team-info {
  align-items: flex-end;
}

.team-name {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.coach {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.score-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 24px;
}

.score {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.score-num {
  font-size: 36px;
  font-weight: bold;
  color: #1e3a5f;
}

.score-divider {
  font-size: 24px;
  color: #999;
}

.half-score, .concede {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.match-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.match-time {
  font-size: 12px;
  color: #999;
}

.match-actions :deep(.el-button) {
  padding: 4px 12px;
}
</style>
