<template>
  <el-header class="nav-bar">
    <div class="nav-left">
      <el-icon class="logo-icon"><component :is="icons.Trophy" /></el-icon>
      <span class="logo-text">世界杯数据中心</span>
    </div>
    <div class="nav-right">
      <el-button type="text" @click="refreshData">
        <el-icon><component :is="icons.Refresh" /></el-icon>
        刷新数据
      </el-button>
      <el-button type="text">
        <el-icon><component :is="icons.User" /></el-icon>
        管理员
      </el-button>
    </div>
  </el-header>
</template>

<script setup lang="ts">
import { Trophy, Refresh, User } from '@element-plus/icons-vue'

const icons = {
  Trophy,
  Refresh,
  User
}

const refreshData = () => {
  window.location.reload()
}
</script>

<style scoped>
.nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
  color: white;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 28px;
  color: #ffb800;
}

.logo-text {
  font-size: 20px;
  font-weight: bold;
}

.nav-right {
  display: flex;
  gap: 12px;
}

.nav-right :deep(.el-button) {
  color: white;
}
</style>
