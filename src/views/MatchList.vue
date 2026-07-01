<template>
  <div class="match-list-page" v-loading="loading">
    <div class="page-header">
      <h1>比赛管理</h1>
      <div class="search-bar">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索球队名称"
          prefix-icon="Search"
        />
        <el-select v-model="selectedWar" placeholder="选择大赛">
          <el-option label="全部" value="" />
          <el-option
            v-for="war in warList"
            :key="war.warId"
            :label="war.name"
            :value="war.name"
          />
        </el-select>
        <el-select v-model="selectedNationOne" placeholder="主队国家" style="width: 150px;">
          <el-option label="全部" value="" />
          <el-option
            v-for="nation in nationList"
            :key="nation"
            :label="nation"
            :value="nation"
          />
        </el-select>
        <el-select v-model="selectedNationTwo" placeholder="客队国家" style="width: 150px;">
          <el-option label="全部" value="" />
          <el-option
            v-for="nation in nationList"
            :key="nation"
            :label="nation"
            :value="nation"
          />
        </el-select>
        <el-select v-model="selectedStatus" placeholder="比赛状态" style="width: 120px;">
          <el-option label="全部" :value="-1" />
          <el-option label="已结束" :value="1" />
          <el-option label="未开始" :value="0" />
        </el-select>
        <el-button type="primary" @click="handleSearch">
          <el-icon><component :is="icons.Search" /></el-icon>
          搜索
        </el-button>
        <el-button @click="handleReset">
          重置
        </el-button>
        <el-button type="success" @click="showAddDialog = true">
          <el-icon><component :is="icons.Plus" /></el-icon>
          添加比赛
        </el-button>
      </div>
    </div>

    <!-- 添加比赛对话框 -->
    <el-dialog v-model="showAddDialog" title="添加比赛" width="500px">
      <el-form :model="addForm" label-width="100px">
        <el-form-item label="大赛" required>
          <el-select v-model="addForm.warId" placeholder="选择大赛" style="width: 100%" @change="handleWarChange">
            <el-option
              v-for="war in warList"
              :key="war.warId"
              :label="war.name"
              :value="war.warId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="比赛阶段" required>
          <el-select v-model="addForm.phase" placeholder="选择阶段" style="width: 100%">
            <el-option label="小组赛A组" value="GROUP-A" />
            <el-option label="小组赛B组" value="GROUP-B" />
            <el-option label="小组赛C组" value="GROUP-C" />
            <el-option label="小组赛D组" value="GROUP-D" />
            <el-option label="小组赛E组" value="GROUP-E" />
            <el-option label="小组赛F组" value="GROUP-F" />
            <el-option label="小组赛G组" value="GROUP-G" />
            <el-option label="小组赛H组" value="GROUP-H" />
            <el-option label="小组赛I组" value="GROUP-I" />
            <el-option label="小组赛J组" value="GROUP-J" />
            <el-option label="小组赛K组" value="GROUP-K" />
            <el-option label="小组赛L组" value="GROUP-L" />
            <el-option label="淘汰赛32强" value="LAST-32" />
            <el-option label="淘汰赛16强" value="ROUND-OF-16" />
            <el-option label="四分之一决赛" value="QUARTER-FINALS" />
            <el-option label="半决赛" value="SEMI-FINALS" />
            <el-option label="决赛" value="FINAL" />
          </el-select>
        </el-form-item>
        <el-form-item label="主队国家" required>
          <el-input v-model="addForm.nationOne" placeholder="请输入主队国家" />
        </el-form-item>
        <el-form-item label="客队国家" required>
          <el-input v-model="addForm.nationTwo" placeholder="请输入客队国家" />
        </el-form-item>
        <el-form-item label="比赛时间">
          <el-input v-model="addForm.bjTime" placeholder="如：2026-06-28 20:00" />
        </el-form-item>
        <el-form-item label="比分">
          <el-input v-model="addForm.finallyResults" placeholder="如：2:1（可选）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleAddMatch" :loading="adding">保存</el-button>
      </template>
    </el-dialog>

    <div v-if="matches.length === 0" class="empty">
      <el-icon class="empty-icon"><component :is="icons.Soccer" /></el-icon>
      <p>暂无比赛数据</p>
    </div>

    <div v-else class="match-list">
      <MatchCard
        v-for="match in matches"
        :key="match.matchId"
        :match="match"
        @capture="handleCaptureTeamInfo"
        @updated="loadMatches"
      />
    </div>

    <div v-if="matches.length > 0" class="pagination">
      <el-pagination
        :total="matches.length"
        :page-size="10"
        layout="prev, pager, next"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { Search, Soccer, Plus } from '@element-plus/icons-vue'
import { useMatchStore } from '../stores/match'
import { useWorldCupStore } from '../stores/worldcup'
import MatchCard from '../components/MatchCard.vue'
import { searchMatch as searchMatchApi, addMatch } from '../api/match'
import { getWarInfoList } from '../api/warInfo'
import { ElMessage } from 'element-plus'
import type { Match, WarInfo } from '../types'

const icons = { Search, Soccer, Plus }

const matchStore = useMatchStore()
const worldcupStore = useWorldCupStore()

const matches = ref<Match[]>([])
const warList = ref<WarInfo[]>([])
const loading = ref(true)
const searchKeyword = ref('')
const selectedWar = ref('')
const selectedNationOne = ref('')
const selectedNationTwo = ref('')
const selectedStatus = ref(-1)
const showAddDialog = ref(false)
const adding = ref(false)
const addForm = ref({
  warId: undefined as number | undefined,
  warName: '',
  phase: '',
  nationOne: '',
  nationTwo: '',
  bjTime: '',
  finallyResults: ''
})

const handleWarChange = (warId: number) => {
  const selectedWarInfo = warList.value.find(w => w.warId === warId)
  if (selectedWarInfo) {
    addForm.value.warName = selectedWarInfo.name
  }
}

// 监听 matchStore.matches 变化，更新 matches
watch(() => matchStore.matches, (newMatches) => {
  matches.value = newMatches || []
  console.log('watch updated matches:', (newMatches || []).length)
}, { immediate: true, deep: true })

const nationList = computed(() => {
  const nations = new Set<string>()
  matchStore.matches.forEach(match => {
    if (match.nationOne) {
      nations.add(match.nationOne)
    }
    if (match.nationTwo) {
      nations.add(match.nationTwo)
    }
  })
  console.log('nationList computed:', Array.from(nations).sort())
  return Array.from(nations).sort()
})

const loadMatches = async () => {
  loading.value = true
  try {
    await matchStore.getMatchList()
    console.log('matches loaded:', matchStore.matches.length)
    matches.value = matchStore.matches
  } catch (error) {
    console.error('加载比赛数据失败:', error)
  } finally {
    loading.value = false
  }
}

const loadWarList = async () => {
  try {
    const data = await getWarInfoList()
    warList.value = data
    console.log('warList loaded:', data.length)
  } catch (error) {
    console.error('加载大赛列表失败', error)
  }
}

const handleSearch = async () => {
  console.log('handleSearch 开始执行')
  console.log('搜索参数:', {
    selectedWar: selectedWar.value,
    selectedNationOne: selectedNationOne.value,
    selectedNationTwo: selectedNationTwo.value,
    searchKeyword: searchKeyword.value,
    selectedStatus: selectedStatus.value
  })

  loading.value = true
  try {
    const searchParams: {
      warName?: string
      nationOne?: string
      nationTwo?: string
      keyword?: string
      status?: number
    } = {}

    if (selectedWar.value) {
      searchParams.warName = selectedWar.value
    }
    if (selectedNationOne.value) {
      searchParams.nationOne = selectedNationOne.value
    }
    if (selectedNationTwo.value) {
      searchParams.nationTwo = selectedNationTwo.value
    }
    if (searchKeyword.value) {
      searchParams.keyword = searchKeyword.value.trim()
    }
    if (selectedStatus.value !== -1) {
      searchParams.status = selectedStatus.value
    }

    console.log('调用 searchMatchApi, params:', searchParams)
    const result = await searchMatchApi(searchParams)
    console.log('搜索返回结果:', result)
    console.log('结果数量:', result ? result.length : 0)
    matches.value = result || []
  } catch (error) {
    console.error('搜索失败:', error)
    ElMessage.error('搜索失败')
  } finally {
    loading.value = false
  }
}

const handleReset = async () => {
  searchKeyword.value = ''
  selectedWar.value = ''
  selectedNationOne.value = ''
  selectedNationTwo.value = ''
  selectedStatus.value = -1
  await loadMatches()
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

const handleAddMatch = async () => {
  if (!addForm.value.warId) {
    ElMessage.warning('请选择大赛')
    return
  }
  if (!addForm.value.phase) {
    ElMessage.warning('请选择比赛阶段')
    return
  }
  if (!addForm.value.nationOne || !addForm.value.nationTwo) {
    ElMessage.warning('请输入主队和客队国家')
    return
  }

  adding.value = true
  try {
    // 组合 warName：大赛名称-阶段（如 "世界杯-GROUP-A"）
    const warName = `${addForm.value.warName}-${addForm.value.phase}`
    
    await addMatch({
      warId: addForm.value.warId,
      warName: warName,
      nationOne: addForm.value.nationOne,
      nationTwo: addForm.value.nationTwo,
      bjTime: addForm.value.bjTime,
      finallyResults: addForm.value.finallyResults || undefined
    })
    ElMessage.success('添加成功')
    showAddDialog.value = false
    // 重置表单
    addForm.value = {
      warId: undefined,
      warName: '',
      phase: '',
      nationOne: '',
      nationTwo: '',
      bjTime: '',
      finallyResults: ''
    }
    await loadMatches()
  } catch (error) {
    ElMessage.error('添加失败')
  } finally {
    adding.value = false
  }
}

onMounted(() => {
  loadMatches()
  loadWarList()
})
</script>

<style scoped>
.match-list-page {
  padding: 24px;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h1 {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
}

.search-bar {
  display: flex;
  gap: 12px;
  align-items: center;
}

.search-bar :deep(.el-input) {
  width: 300px;
}

.search-bar :deep(.el-select) {
  width: 200px;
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

.match-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 16px;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
</style>
