<template>
  <main class="page-content">
    <div class="page-container">

      <!-- Header -->
      <div class="dash-header">
        <div>
          <h1 class="page-title">Dashboard</h1>
          <p class="page-subtitle">Visão geral do seu estoque de produtos</p>
        </div>
        <RouterLink to="/products" class="btn btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Novo Produto
        </RouterLink>
      </div>

      <!-- Loading -->
      <AppSpinner v-if="loading" full-page label="Carregando dados..." />

      <template v-else>

        <!-- KPI Cards -->
        <div class="kpi-grid">
          <div class="kpi-card card">
            <div class="kpi-icon" style="--kpi-color: #6366f1">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            </div>
            <div class="kpi-body">
              <span class="kpi-label">Total de Produtos</span>
              <span class="kpi-value">{{ stats.total_products }}</span>
            </div>
          </div>

          <div class="kpi-card card">
            <div class="kpi-icon" style="--kpi-color: #10b981">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <div class="kpi-body">
              <span class="kpi-label">Produtos Ativos</span>
              <span class="kpi-value">{{ stats.active_products }}</span>
            </div>
          </div>

          <div class="kpi-card card">
            <div class="kpi-icon" style="--kpi-color: #3b82f6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <div class="kpi-body">
              <span class="kpi-label">Valor em Estoque</span>
              <span class="kpi-value">{{ formatPrice(stats.total_stock_value) }}</span>
            </div>
          </div>

          <div class="kpi-card card">
            <div class="kpi-icon" style="--kpi-color: #f59e0b">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <div class="kpi-body">
              <span class="kpi-label">Estoque Baixo (≤5)</span>
              <span class="kpi-value" :class="{ 'text-warning': stats.low_stock > 0 }">{{ stats.low_stock }}</span>
            </div>
          </div>
        </div>

        <!-- Two-column section -->
        <div class="dash-grid">

          <!-- Produtos por categoria -->
          <div class="card">
            <div class="card-header">
              <span class="section-title">Produtos por Categoria</span>
            </div>
            <div class="card-body">
              <DonutCategoryChart :categories="stats.by_category ?? []" />
            </div>
          </div>

          <!-- Produtos recentes -->
          <div class="card">
            <div class="card-header">
              <span class="section-title">Produtos Recentes</span>
              <RouterLink to="/products" class="btn btn-ghost btn-sm">Ver todos</RouterLink>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Preço</th>
                    <th>Estoque</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="p in stats.recent_products" :key="p.id">
                    <td>
                      <div class="product-cell">
                        <span class="product-cell-name">{{ p.name }}</span>
                        <span v-if="p.category_name" class="product-cell-cat" :style="{ color: p.category_color }">
                          {{ p.category_name }}
                        </span>
                      </div>
                    </td>
                    <td class="price-cell">{{ formatPrice(p.price) }}</td>
                    <td>
                      <span :class="['badge', stockBadge(p.stock)]">{{ p.stock }}</span>
                    </td>
                    <td>
                      <span :class="['badge', p.status === 'active' ? 'badge-active' : 'badge-inactive']">
                        {{ p.status === 'active' ? 'Ativo' : 'Inativo' }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </template>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppSpinner from '@/components/AppSpinner.vue'
import DonutCategoryChart from '@/components/DonutCategoryChart.vue'
import api from '@/services/api.js'

const loading = ref(true)
const stats = ref({
  total_products: 0,
  active_products: 0,
  total_stock_value: 0,
  low_stock: 0,
  by_category: [],
  recent_products: [],
})

async function fetchStats() {
  try {
    const { data } = await api.get('/dashboard/stats')
    stats.value = data
  } finally {
    loading.value = false
  }
}

function formatPrice(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value ?? 0)
}

function stockBadge(stock) {
  if (stock === 0) return 'badge-danger'
  if (stock <= 5) return 'badge-warning'
  return 'badge-active'
}

onMounted(fetchStats)
</script>

<style scoped>
.dash-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
  gap: 16px;
  flex-wrap: wrap;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.kpi-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
}

.kpi-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: color-mix(in srgb, var(--kpi-color) 15%, transparent);
  color: var(--kpi-color);
}

.kpi-body { display: flex; flex-direction: column; gap: 4px; }

.kpi-label { font-size: 0.78rem; color: var(--text-2); font-weight: 500; }

.kpi-value { font-size: 1.6rem; font-weight: 700; color: var(--text); line-height: 1; }

.text-warning { color: var(--warning) !important; }

.dash-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-cell { display: flex; flex-direction: column; gap: 2px; }
.product-cell-name { font-size: 0.875rem; font-weight: 500; }
.product-cell-cat { font-size: 0.72rem; }

.price-cell { font-weight: 600; color: var(--primary-light); }

@media (max-width: 900px) {
  .dash-grid { grid-template-columns: 1fr; }
  .cat-row { grid-template-columns: 120px 1fr 28px; }
}
</style>
