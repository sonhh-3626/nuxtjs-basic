import { defineStore } from 'pinia'
import { PAGE_SIZE_OPTIONS, type PageSizeOption } from '@/constants/pagination'

interface PaginationState {
  currentPage: number
  itemsPerPage: number
}

export const usePaginationStore = defineStore('pagination', {
  state: (): PaginationState => ({
    currentPage: 1,
    itemsPerPage: PAGE_SIZE_OPTIONS[0].value,
  }),

  getters: {
    pageSizeLabel(state): string {
      const option = PAGE_SIZE_OPTIONS.find(o => o.value === state.itemsPerPage)
      return option?.label ?? PAGE_SIZE_OPTIONS[0].label
    },
  },

  actions: {
    setItemsPerPage(option: PageSizeOption) {
      this.itemsPerPage = option.value
      this.currentPage = 1
    },

    setPage(page: number) {
      this.currentPage = page > 0 ? page : 1
    },

    reset() {
      this.itemsPerPage = PAGE_SIZE_OPTIONS[0].value
      this.currentPage = 1
    },
  },
})
