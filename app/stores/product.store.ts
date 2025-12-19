import { defineStore } from 'pinia'
import type { Product } from '@/shared/types/Product'
import { products as fallbackProducts } from '@/constants/products'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [] as Product[],
    loading: false,
  }),

  getters: {
    allProducts: (state) => state.products,
  },

  actions: {
    async fetchProducts() {
      this.loading = true
      try {
        this.products = await $fetch('/api/products')
      } catch (e) {
        console.error(e)
        this.products = fallbackProducts
      } finally {
        this.loading = false
      }
    },
  },
})
