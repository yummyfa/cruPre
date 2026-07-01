<template>
  <el-menu
    :default-active="activeMenu"
    mode="vertical"
    :collapse="isCollapse"
    class="side-menu"
    router
  >
    <el-menu-item index="/worldcup">
      <el-icon><component :is="icons.Trophy" /></el-icon>
      <span>世界杯</span>
    </el-menu-item>
    <el-menu-item index="/matches">
      <el-icon><component :is="icons.Soccer" /></el-icon>
      <span>比赛管理</span>
    </el-menu-item>
    <el-menu-item index="/capture">
      <el-icon><component :is="icons.Download" /></el-icon>
      <span>数据抓取</span>
    </el-menu-item>
    <el-menu-item index="/predict">
      <el-icon><component :is="icons.BarChart3" /></el-icon>
      <span>预测分析</span>
    </el-menu-item>
    <el-sub-menu index="/system">
      <template #title>
        <el-icon><component :is="icons.Setting" /></el-icon>
        <span>系统管理</span>
      </template>
      <el-menu-item index="/system/warinfo">大赛配置</el-menu-item>
      <el-menu-item index="/system/company">公司管理</el-menu-item>
    </el-sub-menu>
  </el-menu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  Trophy, 
  Soccer, 
  Download, 
  PieChart, 
  Setting 
} from '@element-plus/icons-vue'

const router = useRouter()

const icons = {
  Trophy,
  Soccer,
  Download,
  BarChart3: PieChart,
  Setting
}

const activeMenu = computed(() => router.currentRoute.value.path)

const isCollapse = computed(() => {
  const screenWidth = window.innerWidth
  return screenWidth < 768
})
</script>

<style scoped>
.side-menu {
  height: 100%;
  border-right: none;
}
</style>
