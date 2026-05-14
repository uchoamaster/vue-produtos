<template>
  <!-- Teleport renderiza o modal direto no <body> -->
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="modal-backdrop" @click.self="emit('update:modelValue', false)">
        <div class="modal modal-sm anim-scale-in" role="dialog" aria-modal="true" :aria-labelledby="`confirm-title-${uid}`">
          <div class="modal-header">
            <div class="confirm-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <h3 class="modal-title" :id="`confirm-title-${uid}`">Confirmar exclusão</h3>
            <button class="btn btn-ghost btn-icon" @click="emit('update:modelValue', false)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <div class="modal-body">
            <p class="confirm-text">
              Tem certeza que deseja excluir
              <strong>{{ itemName }}</strong>?
            </p>
            <p class="confirm-warning">Esta ação não pode ser desfeita.</p>
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary" @click="emit('update:modelValue', false)" :disabled="loading">
              Cancelar
            </button>
            <button class="btn btn-danger" @click="handleConfirm" :disabled="loading">
              <span v-if="loading" class="spinner"></span>
              <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
              Excluir
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  itemName: { type: String, default: 'este item' },
})

const emit = defineEmits(['update:modelValue', 'confirm'])

const loading = ref(false)
const uid = Math.random().toString(36).slice(2)

async function handleConfirm() {
  loading.value = true
  try {
    await new Promise((resolve) => emit('confirm', resolve))
  } finally {
    loading.value = false
    emit('update:modelValue', false)
  }
}
</script>

<style scoped>
.confirm-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--danger-bg);
  border-radius: var(--radius);
  flex-shrink: 0;
}

.modal-header { gap: 12px; }

.confirm-text {
  font-size: 0.95rem;
  color: var(--text);
  line-height: 1.6;
}

.confirm-warning {
  margin-top: 8px;
  font-size: 0.8rem;
  color: var(--text-3);
}
</style>
