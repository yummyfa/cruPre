<template>
  <div class="company-page">
    <div class="page-header">
      <h1>公司管理</h1>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="icons.Plus" /></el-icon>
        添加公司
      </el-button>
    </div>

    <div v-if="loading" class="loading">
      <el-spinner />
    </div>

    <div v-else-if="companyList.length === 0" class="empty">
      <el-icon class="empty-icon"><component :is="icons.Building" /></el-icon>
      <p>暂无公司数据</p>
    </div>

    <div v-else class="company-grid">
      <el-card
        v-for="company in companyList"
        :key="company.companyId"
        class="company-card"
      >
        <div class="company-header">
          <div class="company-icon">🏢</div>
          <div class="company-info">
            <h3>{{ company.companyName }}</h3>
            <p>{{ company.companyInfo }}</p>
          </div>
        </div>
        <div class="company-actions">
          <el-button size="small" text @click="handleEdit(company)">
            <el-icon><component :is="icons.Edit" /></el-icon>
            编辑
          </el-button>
          <el-button size="small" text @click="handleDelete(company.companyId)">
            <el-icon><component :is="icons.Delete" /></el-icon>
            删除
          </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Plus, Building, Edit, Delete } from '@element-plus/icons-vue'
import type { Company } from '../../types'

const icons = { Plus, Building, Edit, Delete }

const companyList = ref<Company[]>([])
const loading = ref(true)

const loadCompanyList = async () => {
  loading.value = true
  try {
    const api = await import('../../api/company')
    companyList.value = await api.getCompanyList()
  } catch (error) {
    console.error('加载公司列表失败', error)
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  ElMessage.info('添加公司功能开发中')
}

const handleEdit = (company: Company) => {
  ElMessage.info(`编辑公司: ${company.companyName}`)
}

const handleDelete = async (id: number) => {
  try {
    const api = await import('../../api/company')
    await api.deleteCompany(id)
    companyList.value = companyList.value.filter(c => c.companyId !== id)
    ElMessage.success('删除成功')
  } catch (error) {
    ElMessage.error('删除失败')
  }
}

onMounted(() => {
  loadCompanyList()
})
</script>

<style scoped>
.company-page {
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

.company-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
}

.company-card {
  height: 100%;
}

.company-header {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.company-icon {
  font-size: 40px;
}

.company-info h3 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.company-info p {
  font-size: 14px;
  color: #666;
}

.company-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}
</style>
