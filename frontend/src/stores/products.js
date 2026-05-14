import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api.js'

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const meta = ref({ total: 0, page: 1, limit: 12, pages: 1 })
  const loading = ref(false)
  const error = ref(null)

  const filters = ref({
    search: '',
    category_id: '',
    status: '',
    page: 1,
    limit: 12,
  })

  const hasProducts = computed(() => products.value.length > 0)
  const totalProducts = computed(() => meta.value.total)

  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      const params = Object.fromEntries(
        Object.entries(filters.value).filter(([, v]) => v !== '' && v !== null && v !== undefined)
      )
      const { data } = await api.get('/products', { params })
      products.value = data.data
      meta.value = data.meta
    } catch (err) {
      error.value = err.response?.data?.message || 'Erro ao carregar produtos'
    } finally {
      loading.value = false
    }
  }

  async function createProduct(payload) {
    const { data } = await api.post('/products', payload)
    await fetchProducts()
    return data
  }

  async function updateProduct(id, payload) {
    const { data } = await api.put(`/products/${id}`, payload)
    await fetchProducts()
    return data
  }

  async function deleteProduct(id) {
    await api.delete(`/products/${id}`)
    await fetchProducts()
  }

  function setFilter(key, value) {
    filters.value[key] = value
    filters.value.page = 1
    fetchProducts()
  }

  function setPage(page) {
    filters.value.page = page
    fetchProducts()
  }

  function resetFilters() {
    filters.value = { search: '', category_id: '', status: '', page: 1, limit: 12 }
    fetchProducts()
  }

  return {
    products,
    meta,
    loading,
    error,
    filters,
    hasProducts,
    totalProducts,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    setFilter,
    setPage,
    resetFilters,
  }
})
