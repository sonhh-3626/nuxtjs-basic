import { computed, watch } from 'vue'
import type { Product } from '@/shared/types/Product'
import { usePaginationStore } from '@/stores/pagination.store'

export function useProductPagination(products: () => Product[]) {
  const paginationStore = usePaginationStore()

  const totalPages = computed(() =>
    Math.max(Math.ceil(products().length / paginationStore.itemsPerPage), 1)
  )

  const paginatedProducts = computed(() => {
    const start = (paginationStore.currentPage - 1) * paginationStore.itemsPerPage
    return products().slice(start, start + paginationStore.itemsPerPage)
  })

  watch(products, () => {
    paginationStore.currentPage = 1
  })

  return {
    currentPage: computed(() => paginationStore.currentPage),
    totalPages,
    paginatedProducts,
  }
}
