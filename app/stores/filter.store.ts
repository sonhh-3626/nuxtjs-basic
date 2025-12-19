import { defineStore } from 'pinia'
import { DEFAULT_MAX_PRICE } from '@/constants/filter'

export interface FilterState {
  searchTerm: string
  selectedCategories: string[]
  selectedBrands: string[]
  priceRange: { min: number; max: number }
  minRating: number
  isFreeship: boolean
}

export const useFilterStore = defineStore('filter', {
  state: (): FilterState => ({
    searchTerm: '',
    selectedCategories: [],
    selectedBrands: [],
    priceRange: { min: 0, max: DEFAULT_MAX_PRICE },
    minRating: 0,
    isFreeship: false,
  }),

  actions: {
    clearAll() {
      this.$reset()
    },

    setSearchTerm(term: string) {
      this.searchTerm = term
    },

    setPriceRange(min: number, max: number) {
      this.priceRange = { min, max }
    },

    setMinRating(value: number) {
      this.minRating = value
    },

    setSelectedBrands(brands: string[]) {
      this.selectedBrands = brands
    },

    setSelectedCategories(categories: string[]) {
      this.selectedCategories = categories
    },

    setIsFreeShip(value: boolean) {
      this.isFreeship = value
    }
  },
})
