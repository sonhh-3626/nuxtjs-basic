import { computed } from 'vue'
import { useSortStore } from '@/stores/sort.store'
import type { Product } from '@/shared/types/Product'
import { compare } from '@/shared/utils/sort'

export type SortOrder = 'asc' | 'desc'

export function useProductSorting(products: () => Product[]) {
  const sortStore = useSortStore()

  const sortedProducts = computed(() => {
    if (!sortStore.sortBy || !sortStore.order) return products()

    const list = [...products()]

    return list.sort((a, b) => {
      const aValue = a[sortStore.sortBy!]
      const bValue = b[sortStore.sortBy!]
      return compare(aValue, bValue, sortStore.order!)
    })
  })

  return {
    sortedProducts,
  }
}
