<template>
  <div :class="['spinner-wrap', { 'full-page': fullPage }]">
    <div :class="['spinner', size === 'lg' ? 'spinner-lg' : '']"></div>
    <span v-if="label" class="spinner-label">{{ label }}</span>
  </div>
</template>

<script setup>
defineProps({
  size: { type: String, default: 'sm' },
  label: { type: String, default: null },
  fullPage: { type: Boolean, default: false },
})
</script>

<style scoped>
.spinner-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.spinner-wrap.full-page {
  justify-content: center;
  min-height: 300px;
}

.spinner-label {
  font-size: 0.875rem;
  color: var(--text-2);
}
</style>
