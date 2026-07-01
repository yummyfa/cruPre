<template>
  <div class="warinfo-page">
    <div class="page-header">
      <h1>大赛管理</h1>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="icons.Plus" /></el-icon>
        添加大赛
      </el-button>
    </div>

    <div v-if="loading" class="loading">
      <el-spinner />
    </div>

    <div v-else-if="warList.length === 0" class="empty">
      <el-icon class="empty-icon"><component :is="icons.Trophy" /></el-icon>
      <p>暂无大赛数据</p>
    </div>

    <div v-else class="war-table">
      <el-table :data="warList" border>
        <el-table-column prop="warId" label="ID" />
        <el-table-column prop="name" label="大赛名称" />
        <el-table-column prop="holdTime" label="举办时间" />
        <el-table-column prop="holdCountry" label="举办国家" />
        <el-table-column prop="continent" label="所属大洲" />
        <el-table-column prop="duration" label="持续时间" />
        <el-table-column prop="url" label="链接" />
        <el-table-column prop="createTime" label="创建时间" />
        <el-table-column label="操作" width="280">
          <template #default="scope">
            <el-button 
              size="small" 
              type="primary" 
              @click="handleCapture(scope.row.warId, scope.row.name)"
              :loading="scope.row.capturing"
            >
              <el-icon><component :is="icons.Download" /></el-icon>
              抓取比赛
            </el-button>
            <el-button size="small" text @click="handleEdit(scope.row)">
              <el-icon><component :is="icons.Edit" /></el-icon>
              编辑
            </el-button>
            <el-button size="small" text @click="handleDelete(scope.row.warId)">
              <el-icon><component :is="icons.Delete" /></el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Plus, Trophy, Edit, Delete, Download } from '@element-plus/icons-vue'
import type { WarInfo } from '../../types'

const icons = { Plus, Trophy, Edit, Delete, Download }

const warList = ref<WarInfo[]>([])
const loading = ref(true)

const loadWarList = async () => {
  loading.value = true
  try {
    const api = await import('../../api/warInfo')
    warList.value = await api.getWarInfoList()
  } catch (error) {
    console.error('加载大赛列表失败', error)
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  ElMessage.info('添加大赛功能开发中')
}

const handleEdit = (war: WarInfo) => {
  ElMessage.info(`编辑大赛: ${war.name}`)
}

const handleDelete = async (id: number) => {
  try {
    const api = await import('../../api/warInfo')
    await api.deleteWarInfo(id)
    warList.value = warList.value.filter(w => w.warId !== id)
    ElMessage.success('删除成功')
  } catch (error) {
    ElMessage.error('删除失败')
  }
}

const handleCapture = async (warId: number, warName: string) => {
  try {
    const war = warList.value.find(w => w.warId === warId)
    if (war) {
      war.capturing = true
    }
    
    const response = await fetch(`http://localhost:8068/worldCup/capture/${warId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    
    const result = await response.json()
    
    if (result.success) {
      ElMessage.success(result.data || '抓取成功')
      await loadWarList()
    } else {
      ElMessage.error(result.message || '抓取失败')
    }
  } catch (error) {
    ElMessage.error('抓取失败：' + error)
  } finally {
    const war = warList.value.find(w => w.warId === warId)
    if (war) {
      war.capturing = false
    }
  }
}

onMounted(() => {
  loadWarList()
})
</script>

<style scoped>
.warinfo-page {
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

.war-table {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}
</style>
