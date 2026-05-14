<template>
  <main class="page-content">
    <div class="page-container">

      <!-- Header -->
      <div class="cat-header">
        <div>
          <h1 class="page-title">Categorias</h1>
          <p class="page-subtitle">{{ categories.length }} categoria{{ categories.length !== 1 ? 's' : '' }} cadastrada{{ categories.length !== 1 ? 's' : '' }}</p>
        </div>
        <button class="btn btn-primary" @click="ui.openCreateCategoryModal()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Nova Categoria
        </button>
      </div>

      <!-- Loading -->
      <AppSpinner v-if="catStore.loading" full-page label="Carregando categorias..." />

      <template v-else>
        <!-- Empty state -->
        <div v-if="!categories.length" class="empty-state">
          <span class="empty-state-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
          </span>
          <span class="empty-state-title">Nenhuma categoria encontrada</span>
          <span class="empty-state-desc">Crie categorias para organizar seus produtos.</span>
          <button class="btn btn-primary" @click="ui.openCreateCategoryModal()">Criar categoria</button>
        </div>

        <!-- Grid de categorias -->
        <div v-else class="categories-grid">
          <div
            v-for="cat in categories"
            :key="cat.id"
            class="cat-card card card-hover"
            :style="{ '--cat-color': cat.color }"
          >
            <div class="cat-card-accent"></div>
            <div class="card-body">
              <div class="cat-card-header">
                <span class="cat-card-name">{{ cat.name }}</span>
                <div class="cat-card-actions">
                  <button class="btn btn-ghost btn-icon btn-sm" @click="ui.openEditCategoryModal(cat)" title="Editar">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  </button>
                  <button
                    class="btn btn-ghost btn-icon btn-sm delete-btn"
                    @click="ui.openDeleteModal(cat.id, cat.name, 'category')"
                    title="Excluir"
                    :disabled="cat.product_count > 0"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/></svg>
                  </button>
                </div>
              </div>

              <div class="cat-count-wrap">
                <span class="cat-big-count">{{ cat.product_count }}</span>
                <span class="cat-count-label">produto{{ cat.product_count !== 1 ? 's' : '' }}</span>
              </div>

              <div v-if="cat.product_count > 0" class="cat-info-footer">
                <RouterLink :to="`/products?category=${cat.id}`" class="btn btn-ghost btn-sm">
                  Ver produtos →
                </RouterLink>
              </div>
              <div v-else class="cat-info-footer">
                <span class="cat-empty-label">Sem produtos vinculados</span>
              </div>
            </div>
          </div>
        </div>
      </template>

    </div>

    <!-- Modal de categoria (com Teleport) -->
    <CategoryModal
      v-model="ui.isCategoryModalOpen"
      :category="ui.editingCategory"
      @saved="handleSaveCategory"
    />

    <!-- Modal de confirmação de exclusão (com Teleport) -->
    <DeleteConfirmModal
      v-model="ui.isDeleteModalOpen"
      :item-name="ui.deletingName"
      @confirm="handleDeleteCategory"
    />
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useCategoriesStore } from '@/stores/categories.js'
import { useUiStore } from '@/stores/ui.js'
import { useToast } from '@/composables/useToast.js'
import CategoryModal from '@/components/CategoryModal.vue'
import DeleteConfirmModal from '@/components/DeleteConfirmModal.vue'
import AppSpinner from '@/components/AppSpinner.vue'

const catStore = useCategoriesStore()
const ui = useUiStore()
const toast = useToast()

const { categories } = storeToRefs(catStore)

async function handleSaveCategory(payload) {
  try {
    if (ui.editingCategory) {
      await catStore.updateCategory(ui.editingCategory.id, payload)
      toast.success('Categoria atualizada com sucesso!')
    } else {
      await catStore.createCategory(payload)
      toast.success('Categoria criada com sucesso!')
    }
    ui.closeCategoryModal()
  } catch (err) {
    toast.error(err.response?.data?.message || 'Erro ao salvar categoria')
    throw err
  }
}

async function handleDeleteCategory(done) {
  try {
    await catStore.deleteCategory(ui.deletingId)
    toast.success('Categoria excluída com sucesso!')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Erro ao excluir categoria')
  } finally {
    done()
  }
}

onMounted(() => catStore.fetchCategories())
</script>

<style scoped>
.cat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 12px;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.cat-card {
  position: relative;
  overflow: hidden;
}

.cat-card-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--cat-color);
}

.cat-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.cat-card-name {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text);
}

.cat-card-actions { display: flex; gap: 4px; }

.delete-btn:not(:disabled):hover { color: var(--danger); background: var(--danger-bg); }
.delete-btn:disabled { opacity: 0.3; cursor: not-allowed; }

.cat-big-count {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--cat-color);
  line-height: 1;
}

.cat-count-label {
  font-size: 0.8rem;
  color: var(--text-2);
  margin-top: 4px;
  display: block;
}

.cat-count-wrap { margin-bottom: 16px; }

.cat-info-footer { border-top: 1px solid var(--border); padding-top: 12px; }

.cat-empty-label { font-size: 0.78rem; color: var(--text-3); }
</style>
