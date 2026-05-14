<template>
  <div class="donut-wrap">
    <div v-if="!categories.length" class="no-data">
      Nenhuma categoria encontrada
    </div>

    <div v-else class="donut-layout">
      <!-- Gráfico -->
      <div class="donut-chart-box">
        <Doughnut :data="chartData" :options="chartOptions" />
        <div class="donut-center-label">
          <span class="donut-number">{{ total }}</span>
          <span class="donut-text">produtos</span>
        </div>
      </div>

      <!-- Legenda customizada -->
      <ul class="donut-legend">
        <li v-for="cat in categories" :key="cat.name" class="legend-row">
          <span class="legend-swatch" :style="{ background: cat.color }"></span>
          <span class="legend-name">{{ cat.name }}</span>
          <span class="legend-count">{{ cat.count }}</span>
          <span class="legend-pct">{{ pct(cat.count) }}%</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js'
import { useTheme } from '@/composables/useTheme.js'

ChartJS.register(ArcElement, Tooltip)

const props = defineProps({
  categories: { type: Array, default: () => [] },
})

const { theme } = useTheme()

const total = computed(() => props.categories.reduce((s, c) => s + c.count, 0))

function pct(count) {
  if (!total.value) return 0
  return Math.round((count / total.value) * 100)
}

const chartData = computed(() => ({
  labels: props.categories.map((c) => c.name),
  datasets: [
    {
      data: props.categories.map((c) => c.count),
      backgroundColor: props.categories.map((c) => c.color),
      borderColor: theme.value === 'dark' ? '#1a1727' : '#ffffff',
      borderWidth: 3,
      hoverOffset: 10,
      hoverBorderWidth: 3,
    },
  ],
}))

const chartOptions = computed(() => {
  const dark = theme.value === 'dark'
  return {
    responsive: true,
    maintainAspectRatio: true,
    cutout: '68%',
    animation: { animateRotate: true, duration: 700 },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: dark ? '#231e34' : '#ffffff',
        borderColor: dark ? '#2d2745' : '#dfe2f5',
        borderWidth: 1,
        titleColor: dark ? '#ede9fe' : '#1a1d3a',
        bodyColor: dark ? '#a79cbf' : '#4e547e',
        padding: 12,
        boxPadding: 4,
        callbacks: {
          label: (ctx) => ` ${ctx.parsed} produto${ctx.parsed !== 1 ? 's' : ''} · ${pct(ctx.parsed)}%`,
        },
      },
    },
  }
})
</script>

<style scoped>
.donut-wrap {
  padding: 4px 0;
}

.donut-layout {
  display: flex;
  align-items: center;
  gap: 28px;
}

/* Canvas container com label central */
.donut-chart-box {
  position: relative;
  width: 180px;
  height: 180px;
  flex-shrink: 0;
}

.donut-center-label {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.donut-number {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text);
  line-height: 1;
}

.donut-text {
  font-size: 0.68rem;
  color: var(--text-3);
  margin-top: 5px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* Legenda */
.donut-legend {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 11px;
  min-width: 0;
}

.legend-row {
  display: grid;
  grid-template-columns: 10px 1fr auto auto;
  align-items: center;
  gap: 10px;
}

.legend-swatch {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  flex-shrink: 0;
}

.legend-name {
  font-size: 0.84rem;
  color: var(--text);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.legend-count {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-2);
}

.legend-pct {
  font-size: 0.74rem;
  color: var(--text-3);
  min-width: 36px;
  text-align: right;
}

.no-data {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 180px;
  color: var(--text-3);
  font-size: 0.875rem;
}
</style>
