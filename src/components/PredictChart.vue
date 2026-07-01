<template>
  <div class="predict-chart">
    <h3 class="chart-title">预测概率</h3>
    <div class="chart-content">
      <div class="pie-chart">
        <svg viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#e8f5e9"
            stroke-width="12"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#2e7d32"
            stroke-width="12"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="winOffset"
            stroke-linecap="round"
            transform="rotate(-90 50 50)"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#fff3e0"
            stroke-width="12"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="drawOffset"
            stroke-linecap="round"
            transform="rotate(-90 50 50)"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#ffebee"
            stroke-width="12"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="loseOffset"
            stroke-linecap="round"
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div class="chart-center">
          <div class="support-text">{{ predict.support || '暂无' }}</div>
          <div class="support-team">{{ getSupportTeam() }}</div>
        </div>
      </div>
      <div class="chart-legend">
        <div class="legend-item">
          <span class="legend-color win"></span>
          <span class="legend-label">胜 {{ predict.winRate || 0 }}%</span>
        </div>
        <div class="legend-item">
          <span class="legend-color draw"></span>
          <span class="legend-label">平 {{ predict.drawRate || 0 }}%</span>
        </div>
        <div class="legend-item">
          <span class="legend-color lose"></span>
          <span class="legend-label">负 {{ predict.loseRate || 0 }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Predict } from '../types'

const props = defineProps<{
  predict: Predict
}>()

const circumference = 2 * Math.PI * 40

const winOffset = computed(() => {
  const rate = props.predict.winRate || 0
  return circumference - (rate / 100) * circumference
})

const drawOffset = computed(() => {
  const winRate = props.predict.winRate || 0
  const drawRate = props.predict.drawRate || 0
  return circumference - ((winRate + drawRate) / 100) * circumference
})

const loseOffset = computed(() => 0)

const getSupportTeam = () => {
  if (!props.predict.support) return ''
  if (props.predict.support === 'win') return props.predict.teamOne || '主队'
  if (props.predict.support === 'lose') return props.predict.teamTwo || '客队'
  return '平局'
}
</script>

<style scoped>
.predict-chart {
  padding: 16px;
}

.chart-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #333;
}

.chart-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pie-chart {
  position: relative;
  width: 150px;
  height: 150px;
}

.chart-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.support-text {
  font-size: 12px;
  color: #999;
}

.support-team {
  font-size: 18px;
  font-weight: bold;
  color: #1e3a5f;
}

.chart-legend {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.legend-color.win {
  background: #2e7d32;
}

.legend-color.draw {
  background: #ffb74d;
}

.legend-color.lose {
  background: #ef5350;
}

.legend-label {
  font-size: 14px;
  color: #666;
}
</style>
