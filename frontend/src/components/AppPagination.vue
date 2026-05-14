<template>
  <div v-if="pages > 1" class="pagination">
    <button
      class="btn btn-ghost btn-icon"
      :disabled="page <= 1"
      @click="emit('change', page - 1)"
      title="Página anterior"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
    </button>

    <template v-for="p in visiblePages" :key="p">
      <span v-if="p === '...'" class="pagination-dots">…</span>
      <button
        v-else
        :class="['btn btn-ghost btn-sm pagination-btn', { active: p === page }]"
        @click="emit('change', p)"
      >
        {{ p }}
      </button>
    </template>

    <button
      class="btn btn-ghost btn-icon"
      :disabled="page >= pages"
      @click="emit('change', page + 1)"
      title="Próxima página"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
    </button>

    <span class="pagination-info">{{ page }} / {{ pages }} ({{ total }} itens)</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, required: true },
  pages: { type: Number, required: true },
  total: { type: Number, required: true },
})

const emit = defineEmits(['change'])

const visiblePages = computed(() => {
  const { page, pages } = props
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)

  const result = []
  result.push(1)
  if (page > 3) result.push('...')
  for (let i = Math.max(2, page - 1); i <= Math.min(pages - 1, page + 1); i++) {
    result.push(i)
  }
  if (page < pages - 2) result.push('...')
  result.push(pages)
  return result
})
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

.pagination-btn.active {
  background: var(--primary-bg);
  color: var(--primary-light);
  font-weight: 600;
}

.pagination-dots {
  padding: 0 4px;
  color: var(--text-3);
  font-size: 0.875rem;
}

.pagination-info {
  margin-left: 8px;
  font-size: 0.78rem;
  color: var(--text-3);
}
</style>
