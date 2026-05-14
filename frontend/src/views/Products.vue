<template>
  <main class="page-content">
    <div class="page-container">

      <!-- Header -->
      <div class="products-header">
        <div>
          <h1 class="page-title">Produtos</h1>
          <p class="page-subtitle">
            {{ meta.total }} produto{{ meta.total !== 1 ? 's' : '' }} cadastrado{{ meta.total !== 1 ? 's' : '' }}
          </p>
        </div>
        <button class="btn btn-primary" @click="ui.openCreateProductModal()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Novo Produto
        </button>
      </div>

      <!-- Filtros -->
      <div class="filters-bar card card-body">
        <div class="search-wrap">
          <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            v-model="searchInput"
            type="text"
            class="form-control search-input"
            placeholder="Buscar por nome, SKU ou descrição..."
            @input="debouncedSearch"
          />
          <button v-if="searchInput" class="btn btn-ghost btn-icon search-clear" @click="clearSearch">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div class="filter-selects">
          <select
            class="form-control filter-select"
            :value="store.filters.category_id"
            @change="store.setFilter('category_id', $event.target.value)"
          >
            <option value="">Todas as categorias</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
          </select>

          <select
            class="form-control filter-select"
            :value="store.filters.status"
            @change="store.setFilter('status', $event.target.value)"
          >
            <option value="">Todos os status</option>
            <option value="active">Ativo</option>
            <option value="inactive">Inativo</option>
          </select>

          <button
            v-if="hasActiveFilters"
            class="btn btn-ghost btn-sm"
            @click="clearFilters"
          >
            Limpar filtros
          </button>
        </div>

        <!-- Toggle view -->
        <div class="view-toggle">
          <button
            :class="['btn btn-icon', viewMode === 'grid' ? 'btn-primary' : 'btn-ghost']"
            @click="viewMode = 'grid'"
            title="Grade"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          </button>
          <button
            :class="['btn btn-icon', viewMode === 'table' ? 'btn-primary' : 'btn-ghost']"
            @click="viewMode = 'table'"
            title="Tabela"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          </button>
        </div>
      </div>

      <!-- Loading -->
      <AppSpinner v-if="store.loading" full-page label="Carregando produtos..." />

      <template v-else>
        <!-- Empty state -->
        <div v-if="!store.hasProducts" class="empty-state">
          <span class="empty-state-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
          </span>
          <span class="empty-state-title">Nenhum produto encontrado</span>
          <span class="empty-state-desc">
            {{ hasActiveFilters ? 'Tente ajustar os filtros.' : 'Comece criando seu primeiro produto.' }}
          </span>
          <button v-if="!hasActiveFilters" class="btn btn-primary" @click="ui.openCreateProductModal()">
            Criar produto
          </button>
        </div>

        <!-- Grid view -->
        <div v-else-if="viewMode === 'grid'" class="products-grid">
          <ProductCard
            v-for="p in store.products"
            :key="p.id"
            :product="p"
            @edit="ui.openEditProductModal(p)"
            @delete="ui.openDeleteModal(p.id, p.name, 'product')"
          />
        </div>

        <!-- Table view -->
        <div v-else class="card">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>SKU</th>
                  <th>Categoria</th>
                  <th>Preço</th>
                  <th>Estoque</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="p in store.products" :key="p.id">
                  <td>
                    <div class="table-product-cell">
                      <div class="table-product-img-wrap">
                        <img v-if="p.image_url" :src="p.image_url" :alt="p.name" class="table-product-img" @error="$event.target.style.display='none'" />
                        <span v-else class="table-product-img-ph">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                        </span>
                      </div>
                      <div>
                        <div class="font-medium">{{ p.name }}</div>
                        <div v-if="p.description" class="text-muted text-sm">{{ truncate(p.description, 60) }}</div>
                      </div>
                    </div>
                  </td>
                  <td><code class="sku-code">{{ p.sku }}</code></td>
                  <td>
                    <CategoryBadge v-if="p.category_name" :name="p.category_name" :color="p.category_color" />
                    <span v-else class="text-muted text-sm">—</span>
                  </td>
                  <td class="price-cell">{{ formatPrice(p.price) }}</td>
                  <td>
                    <span :class="['badge', stockBadge(p.stock)]">{{ p.stock }} un.</span>
                  </td>
                  <td>
                    <span :class="['badge', p.status === 'active' ? 'badge-active' : 'badge-inactive']">
                      {{ p.status === 'active' ? 'Ativo' : 'Inativo' }}
                    </span>
                  </td>
                  <td>
                    <div class="row-actions">
                      <button class="btn btn-ghost btn-icon btn-sm" @click="ui.openEditProductModal(p)" title="Editar">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      </button>
                      <button class="btn btn-ghost btn-icon btn-sm delete-row-btn" @click="ui.openDeleteModal(p.id, p.name, 'product')" title="Excluir">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Paginação -->
        <div v-if="store.hasProducts" class="pagination-wrap">
          <AppPagination
            :page="meta.page"
            :pages="meta.pages"
            :total="meta.total"
            @change="store.setPage"
          />
        </div>
      </template>

    </div>

    <!-- Modal de produto (Teleport dentro do componente) -->
    <ProductModal
      v-model="ui.isProductModalOpen"
      :product="ui.editingProduct"
      @saved="handleSaveProduct"
    />

    <!-- Modal de confirmação de exclusão (Teleport dentro do componente) -->
    <DeleteConfirmModal
      v-model="ui.isDeleteModalOpen"
      :item-name="ui.deletingName"
      @confirm="handleDeleteProduct"
    />
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '@/stores/products.js'
import { useCategoriesStore } from '@/stores/categories.js'
import { useUiStore } from '@/stores/ui.js'
import { useToast } from '@/composables/useToast.js'
import ProductCard from '@/components/ProductCard.vue'
import ProductModal from '@/components/ProductModal.vue'
import DeleteConfirmModal from '@/components/DeleteConfirmModal.vue'
import AppPagination from '@/components/AppPagination.vue'
import AppSpinner from '@/components/AppSpinner.vue'
import CategoryBadge from '@/components/CategoryBadge.vue'

const store = useProductsStore()
const categoriesStore = useCategoriesStore()
const ui = useUiStore()
const toast = useToast()

const { meta } = storeToRefs(store)
const { categories } = storeToRefs(categoriesStore)

const viewMode = ref('grid')
const searchInput = ref('')

let searchTimeout = null
function debouncedSearch() {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    store.setFilter('search', searchInput.value)
  }, 400)
}

function clearSearch() {
  searchInput.value = ''
  store.setFilter('search', '')
}

const hasActiveFilters = computed(() =>
  !!store.filters.search || !!store.filters.category_id || !!store.filters.status
)

function clearFilters() {
  searchInput.value = ''
  store.resetFilters()
}

function formatPrice(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
}

function stockBadge(stock) {
  if (stock === 0) return 'badge-danger'
  if (stock <= 5) return 'badge-warning'
  return 'badge-active'
}

function truncate(str, n) {
  return str?.length > n ? str.slice(0, n) + '…' : str
}

async function handleSaveProduct(payload) {
  try {
    if (ui.editingProduct) {
      await store.updateProduct(ui.editingProduct.id, payload)
      toast.success('Produto atualizado com sucesso!')
    } else {
      await store.createProduct(payload)
      toast.success('Produto criado com sucesso!')
    }
    ui.closeProductModal()
  } catch (err) {
    toast.error(err.response?.data?.message || 'Erro ao salvar produto')
    throw err
  }
}

async function handleDeleteProduct(done) {
  try {
    await store.deleteProduct(ui.deletingId)
    toast.success('Produto excluído com sucesso!')
  } catch (err) {
    toast.error('Erro ao excluir produto')
  } finally {
    done()
  }
}

onMounted(() => {
  store.fetchProducts()
  categoriesStore.fetchCategories()
})
</script>

<style scoped>
.products-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 12px;
}

.filters-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.search-wrap {
  position: relative;
  flex: 1;
  min-width: 240px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-3);
  pointer-events: none;
}

.search-input { padding-left: 38px; padding-right: 36px; }

.search-clear {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-3);
}

.filter-selects { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

.filter-select { width: auto; min-width: 170px; }

.view-toggle { display: flex; gap: 4px; }

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.pagination-wrap {
  display: flex;
  justify-content: center;
  padding-top: 8px;
}

.table-product-cell { display: flex; align-items: center; gap: 12px; }

.table-product-img-wrap {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: var(--bg-3);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.table-product-img { width: 100%; height: 100%; object-fit: cover; }
.table-product-img-ph { display: flex; align-items: center; justify-content: center; color: var(--text-3); }

.font-medium { font-weight: 500; font-size: 0.875rem; }
.text-muted { color: var(--text-2); }
.text-sm { font-size: 0.78rem; }

.sku-code {
  font-family: monospace;
  font-size: 0.78rem;
  background: var(--bg-3);
  padding: 2px 6px;
  border-radius: 4px;
  color: var(--text-2);
}

.price-cell { font-weight: 600; color: var(--primary-light); }

.row-actions { display: flex; gap: 4px; }
.delete-row-btn:hover { color: var(--danger); background: var(--danger-bg); }
</style>
