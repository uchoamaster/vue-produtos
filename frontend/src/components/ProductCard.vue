<template>
  <div class="product-card card card-hover">
    <!-- Imagem -->
    <div class="product-img-wrap">
      <img
        v-if="product.image_url && !imgError"
        :src="product.image_url"
        :alt="product.name"
        class="product-img"
        @error="imgError = true"
      />
      <div v-else class="product-img-placeholder">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
      </div>
      <span :class="['status-dot', product.status === 'active' ? 'active' : 'inactive']"></span>
    </div>

    <!-- Info -->
    <div class="card-body">
      <div class="product-meta">
        <CategoryBadge
          v-if="product.category_name"
          :name="product.category_name"
          :color="product.category_color"
        />
        <span class="product-sku">{{ product.sku }}</span>
      </div>

      <h3 class="product-name">{{ product.name }}</h3>

      <p v-if="product.description" class="product-desc">{{ product.description }}</p>

      <div class="product-stats">
        <div class="stat">
          <span class="stat-label">Preço</span>
          <span class="stat-value price">{{ formatPrice(product.price) }}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Estoque</span>
          <span :class="['stat-value', stockClass(product.stock)]">{{ product.stock }} un.</span>
        </div>
      </div>
    </div>

    <!-- Ações -->
    <div class="card-footer product-actions">
      <button class="btn btn-ghost btn-sm" @click="emit('edit', product)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        Editar
      </button>
      <button class="btn btn-ghost btn-sm delete-btn" @click="emit('delete', product)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/></svg>
        Excluir
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CategoryBadge from './CategoryBadge.vue'

defineProps({ product: { type: Object, required: true } })
const emit = defineEmits(['edit', 'delete'])

const imgError = ref(false)

function formatPrice(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

function stockClass(stock) {
  if (stock === 0) return 'danger'
  if (stock <= 5) return 'warning'
  return 'success'
}
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.product-img-wrap {
  position: relative;
  height: 160px;
  background: var(--bg-3);
  overflow: hidden;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-img-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-3);
}

.status-dot {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid var(--bg-2);
}

.status-dot.active { background: var(--success); }
.status-dot.inactive { background: var(--text-3); }

.product-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.product-sku {
  font-size: 0.7rem;
  color: var(--text-3);
  font-family: monospace;
}

.product-name {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-desc {
  font-size: 0.8rem;
  color: var(--text-2);
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-stats {
  display: flex;
  gap: 16px;
  margin-top: auto;
}

.stat { display: flex; flex-direction: column; gap: 2px; }

.stat-label { font-size: 0.7rem; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.06em; }

.stat-value { font-size: 0.9rem; font-weight: 600; }
.stat-value.price { color: var(--primary-light); }
.stat-value.success { color: var(--success); }
.stat-value.warning { color: var(--warning); }
.stat-value.danger { color: var(--danger); }

.product-actions {
  display: flex;
  gap: 6px;
}

.delete-btn { color: var(--text-3); }
.delete-btn:hover { color: var(--danger); background: var(--danger-bg); }
</style>
