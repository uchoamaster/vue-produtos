import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  // Product modal
  const isProductModalOpen = ref(false)
  const editingProduct = ref(null)

  // Delete confirm modal
  const isDeleteModalOpen = ref(false)
  const deletingId = ref(null)
  const deletingType = ref('product') // 'product' | 'category'
  const deletingName = ref('')

  // Category modal
  const isCategoryModalOpen = ref(false)
  const editingCategory = ref(null)

  function openCreateProductModal() {
    editingProduct.value = null
    isProductModalOpen.value = true
  }

  function openEditProductModal(product) {
    editingProduct.value = { ...product }
    isProductModalOpen.value = true
  }

  function closeProductModal() {
    isProductModalOpen.value = false
    editingProduct.value = null
  }

  function openDeleteModal(id, name, type = 'product') {
    deletingId.value = id
    deletingName.value = name
    deletingType.value = type
    isDeleteModalOpen.value = true
  }

  function closeDeleteModal() {
    isDeleteModalOpen.value = false
    deletingId.value = null
    deletingName.value = ''
  }

  function openCreateCategoryModal() {
    editingCategory.value = null
    isCategoryModalOpen.value = true
  }

  function openEditCategoryModal(category) {
    editingCategory.value = { ...category }
    isCategoryModalOpen.value = true
  }

  function closeCategoryModal() {
    isCategoryModalOpen.value = false
    editingCategory.value = null
  }

  return {
    isProductModalOpen,
    editingProduct,
    isDeleteModalOpen,
    deletingId,
    deletingType,
    deletingName,
    isCategoryModalOpen,
    editingCategory,
    openCreateProductModal,
    openEditProductModal,
    closeProductModal,
    openDeleteModal,
    closeDeleteModal,
    openCreateCategoryModal,
    openEditCategoryModal,
    closeCategoryModal,
  }
})
