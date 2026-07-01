import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/worldcup'
  },
  {
    path: '/worldcup',
    name: 'WorldCup',
    component: () => import('../views/WorldCup.vue')
  },
  {
    path: '/matches',
    name: 'MatchList',
    component: () => import('../views/MatchList.vue')
  },
  {
    path: '/matches/:id',
    name: 'MatchDetail',
    component: () => import('../views/MatchDetail.vue')
  },
  {
    path: '/capture',
    name: 'Capture',
    component: () => import('../views/Capture.vue')
  },
  {
    path: '/predict',
    name: 'Predict',
    component: () => import('../views/Predict.vue')
  },
  {
    path: '/system/warinfo',
    name: 'WarInfo',
    component: () => import('../views/System/WarInfo.vue')
  },
  {
    path: '/system/company',
    name: 'Company',
    component: () => import('../views/System/Company.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
