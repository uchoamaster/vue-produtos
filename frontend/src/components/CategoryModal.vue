<template>
  <!-- Teleport para modal de categoria direto no <body> -->
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="modal-backdrop" @click.self="handleClose">
        <div class="modal modal-sm anim-scale-in" role="dialog" aria-modal="true">

          <div class="modal-header">
            <h2 class="modal-title">{{ isEditing ? 'Editar Categoria' : 'Nova Categoria' }}</h2>
            <button class="btn btn-ghost btn-icon" @click="handleClose">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <form class="modal-body cat-form" @submit.prevent="handleSubmit" novalidate>
            <div class="form-group">
              <label class="form-label">Nome <span class="required">*</span></label>
              <input
                v-model.trim="values.name"
                type="text"
                :class="['form-control', { 'is-error': errors.name && touched.name }]"
                placeholder="Ex: Eletrônicos"
                @blur="touch('name')"
              />
              <span v-if="errors.name && touched.name" class="form-error">{{ errors.name }}</span>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Cor</label>
                <div class="color-input-wrap">
                  <input type="color" v-model="values.color" class="color-picker" />
                  <input
                    v-model.trim="values.color"
                    type="text"
                    :class="['form-control color-text', { 'is-error': errors.color && touched.color }]"
                    placeholder="#6366f1"
                    @blur="touch('color')"
                  />
                </div>
                <span v-if="errors.color && touched.color" class="form-error">{{ errors.color }}</span>
              </div>

              <div class="form-group">
                <label class="form-label">Ícone</label>
                <input
                  v-model.trim="values.icon"
                  type="text"
                  class="form-control"
                  placeholder="Ex: cpu, shirt..."
                />
                <span class="form-hint">Nome descritivo do ícone</span>
              </div>
            </div>

            <!-- Preview -->
            <div class="cat-preview">
              <span class="badge" :style="{ background: hexToRgba(values.color, 0.15), color: values.color, border: `1px solid ${hexToRgba(values.color, 0.3)}` }">
                {{ values.name || 'Preview' }}
              </span>
            </div>

            <div v-if="apiError" class="api-error">{{ apiError }}</div>
          </form>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="handleClose" :disabled="saving">Cancelar</button>
            <button type="button" class="btn btn-primary" @click="handleSubmit" :disabled="saving">
              <span v-if="saving" class="spinner"></span>
              {{ isEditing ? 'Salvar' : 'Criar categoria' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useForm, rules } from '@/composables/useForm.js'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  category: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue', 'saved'])

const isEditing = computed(() => !!props.category)
const saving = ref(false)
const apiError = ref(null)

const EMPTY = { name: '', color: '#6366f1', icon: 'tag' }

const { values, errors, touched, validate, touch, fill, reset } = useForm(EMPTY, {
  name: [rules.required('Nome'), rules.minLength(2, 'Nome'), rules.maxLength(100, 'Nome')],
  color: [rules.hexColor()],
})

watch(() => props.modelValue, (open) => {
  if (open) {
    apiError.value = null
    props.category ? fill({ ...props.category }) : reset(EMPTY)
  }
})

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16) || 99
  const g = parseInt(hex.slice(3, 5), 16) || 102
  const b = parseInt(hex.slice(5, 7), 16) || 241
  return `rgba(${r},${g},${b},${alpha})`
}

async function handleSubmit() {
  if (!validate()) return
  saving.value = true
  apiError.value = null
  try {
    emit('saved', { ...values })
  } catch (err) {
    apiError.value = err?.message || 'Erro inesperado'
  } finally {
    saving.value = false
  }
}

function handleClose() {
  if (!saving.value) emit('update:modelValue', false)
}
</script>

<style scoped>
.cat-form { display: flex; flex-direction: column; gap: 16px; }

.color-input-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.color-picker {
  width: 42px;
  height: 40px;
  padding: 2px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--bg-3);
  cursor: pointer;
  flex-shrink: 0;
}

.color-text { flex: 1; }

.cat-preview {
  padding: 14px;
  background: var(--bg-3);
  border-radius: var(--radius);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 8px;
}

.api-error {
  padding: 10px 14px;
  background: var(--danger-bg);
  border-radius: var(--radius);
  color: var(--danger);
  font-size: 0.875rem;
}
</style>
