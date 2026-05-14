<template>
  <!-- Teleport renderiza o modal direto no <body>, fora da hierarquia de componentes -->
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="modal-backdrop" @click.self="handleClose">
        <div class="modal modal-lg anim-scale-in" role="dialog" aria-modal="true">

          <!-- Header -->
          <div class="modal-header">
            <div class="modal-header-title">
              <div class="modal-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              </div>
              <h2 class="modal-title">{{ isEditing ? 'Editar Produto' : 'Novo Produto' }}</h2>
            </div>
            <button class="btn btn-ghost btn-icon" @click="handleClose">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <!-- Body -->
          <form class="modal-body product-form" @submit.prevent="handleSubmit" novalidate>

            <!-- Row 1: Nome + SKU -->
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">
                  Nome <span class="required">*</span>
                </label>
                <input
                  v-model.trim="values.name"
                  type="text"
                  :class="['form-control', { 'is-error': errors.name && touched.name }]"
                  placeholder="Ex: Smartphone Galaxy X20"
                  @blur="touch('name')"
                />
                <span v-if="errors.name && touched.name" class="form-error">{{ errors.name }}</span>
              </div>

              <div class="form-group">
                <label class="form-label">
                  SKU <span class="required">*</span>
                </label>
                <input
                  v-model.trim="values.sku"
                  type="text"
                  :class="['form-control', { 'is-error': errors.sku && touched.sku }]"
                  placeholder="Ex: ELET-001"
                  @blur="touch('sku')"
                />
                <span v-if="errors.sku && touched.sku" class="form-error">{{ errors.sku }}</span>
                <span v-else class="form-hint">Código único do produto</span>
              </div>
            </div>

            <!-- Descrição -->
            <div class="form-group">
              <label class="form-label">Descrição</label>
              <textarea
                v-model.trim="values.description"
                :class="['form-control', { 'is-error': errors.description && touched.description }]"
                placeholder="Descreva o produto..."
                rows="3"
                @blur="touch('description')"
              ></textarea>
              <span v-if="errors.description && touched.description" class="form-error">{{ errors.description }}</span>
            </div>

            <!-- Row 2: Preço + Estoque -->
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">
                  Preço (R$) <span class="required">*</span>
                </label>
                <input
                  v-model="values.price"
                  type="number"
                  step="0.01"
                  min="0.01"
                  :class="['form-control', { 'is-error': errors.price && touched.price }]"
                  placeholder="0,00"
                  @blur="touch('price')"
                />
                <span v-if="errors.price && touched.price" class="form-error">{{ errors.price }}</span>
              </div>

              <div class="form-group">
                <label class="form-label">
                  Estoque <span class="required">*</span>
                </label>
                <input
                  v-model="values.stock"
                  type="number"
                  min="0"
                  step="1"
                  :class="['form-control', { 'is-error': errors.stock && touched.stock }]"
                  placeholder="0"
                  @blur="touch('stock')"
                />
                <span v-if="errors.stock && touched.stock" class="form-error">{{ errors.stock }}</span>
              </div>
            </div>

            <!-- Row 3: Categoria + Status -->
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Categoria</label>
                <select v-model="values.category_id" class="form-control">
                  <option value="">Sem categoria</option>
                  <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                    {{ cat.name }}
                  </option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">Status</label>
                <select v-model="values.status" class="form-control">
                  <option value="active">Ativo</option>
                  <option value="inactive">Inativo</option>
                </select>
              </div>
            </div>

            <!-- URL de Imagem -->
            <div class="form-group">
              <label class="form-label">URL da Imagem</label>
              <input
                v-model.trim="values.image_url"
                type="url"
                :class="['form-control', { 'is-error': errors.image_url && touched.image_url }]"
                placeholder="https://exemplo.com/imagem.jpg"
                @blur="touch('image_url')"
              />
              <span v-if="errors.image_url && touched.image_url" class="form-error">{{ errors.image_url }}</span>
              <span v-else class="form-hint">Opcional — URL pública da imagem do produto</span>
            </div>

            <!-- Preview de imagem -->
            <div v-if="values.image_url && !errors.image_url" class="image-preview">
              <img :src="values.image_url" :alt="values.name" @error="imageError = true" v-show="!imageError" />
              <span v-if="imageError" class="image-preview-error">Não foi possível carregar a imagem</span>
            </div>

            <!-- Erro da API -->
            <div v-if="apiError" class="api-error">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {{ apiError }}
            </div>
          </form>

          <!-- Footer -->
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="handleClose" :disabled="saving">
              Cancelar
            </button>
            <button type="button" class="btn btn-primary" @click="handleSubmit" :disabled="saving">
              <span v-if="saving" class="spinner"></span>
              <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              {{ isEditing ? 'Salvar alterações' : 'Criar produto' }}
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
import { useCategoriesStore } from '@/stores/categories.js'
import { storeToRefs } from 'pinia'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  product: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue', 'saved'])

const categoriesStore = useCategoriesStore()
const { categories } = storeToRefs(categoriesStore)

const isEditing = computed(() => !!props.product)
const saving = ref(false)
const apiError = ref(null)
const imageError = ref(false)

const EMPTY = {
  name: '',
  sku: '',
  description: '',
  price: '',
  stock: '',
  category_id: '',
  status: 'active',
  image_url: '',
}

const { values, errors, touched, validate, touch, fill, reset } = useForm(EMPTY, {
  name: [
    rules.required('Nome'),
    rules.minLength(3, 'Nome'),
    rules.maxLength(200, 'Nome'),
  ],
  sku: [
    rules.required('SKU'),
    rules.minLength(2, 'SKU'),
    rules.maxLength(100, 'SKU'),
  ],
  price: [
    rules.required('Preço'),
    rules.positiveNumber('Preço'),
  ],
  stock: [
    rules.required('Estoque'),
    rules.nonNegativeInt('Estoque'),
  ],
  description: [rules.maxLength(1000, 'Descrição')],
  image_url: [rules.url('URL de imagem')],
})

// Quando abre o modal, preenche o form com os dados do produto (se edição)
watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      apiError.value = null
      imageError.value = false
      if (props.product) {
        fill({
          name: props.product.name ?? '',
          sku: props.product.sku ?? '',
          description: props.product.description ?? '',
          price: props.product.price ?? '',
          stock: props.product.stock ?? '',
          category_id: props.product.category_id ?? '',
          status: props.product.status ?? 'active',
          image_url: props.product.image_url ?? '',
        })
      } else {
        reset(EMPTY)
      }
    }
  }
)

// Limpa erro de imagem ao alterar a URL
watch(() => values.image_url, () => { imageError.value = false })

async function handleSubmit() {
  if (!validate()) return

  saving.value = true
  apiError.value = null
  try {
    const payload = {
      name: values.name,
      sku: values.sku,
      description: values.description || null,
      price: parseFloat(values.price),
      stock: parseInt(values.stock),
      category_id: values.category_id || null,
      status: values.status,
      image_url: values.image_url || null,
    }
    emit('saved', payload)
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
.modal-header-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.modal-icon {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-bg);
  color: var(--primary-light);
  border-radius: var(--radius);
  flex-shrink: 0;
}

.product-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.image-preview {
  max-width: 180px;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--border);
}

.image-preview img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.image-preview-error {
  font-size: 0.78rem;
  color: var(--text-3);
  padding: 8px;
  display: block;
}

.api-error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--danger-bg);
  border: 1px solid color-mix(in srgb, var(--danger) 30%, transparent);
  border-radius: var(--radius);
  color: var(--danger);
  font-size: 0.875rem;
}
</style>
