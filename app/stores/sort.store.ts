import { SORT_OPTIONS, type SortOption } from '@/constants/sort'
import { defineStore } from 'pinia'

interface SortState {
  sortLabel: string
  sortBy: SortOption['sortBy']
  order: SortOption['order']
}

export const useSortStore = defineStore('sort', {
  state: (): SortState => ({
    sortLabel: SORT_OPTIONS[0]!.label,
    sortBy: SORT_OPTIONS[0]!.sortBy,
    order: SORT_OPTIONS[0]!.order,
  }),

  actions: {
    setSort(option: SortOption) {
      this.sortLabel = option.label
      this.sortBy = option.sortBy
      this.order = option.order
    },
  },
})
