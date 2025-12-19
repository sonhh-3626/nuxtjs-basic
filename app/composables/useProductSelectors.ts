import { computed } from 'vue'
import { useProductStore } from '@/stores/product.store'
import { useFilterStore } from '@/stores/filter.store'

import { categories } from '@/constants/categories'
import { DEFAULT_MAX_PRICE } from '@/constants/filter'

import {
  applyAllFilters,
  applyPartialFilters,
  calculateBrands,
} from '@/shared/utils/productFilters'

import { calculateCategoryCounts } from '@/shared/utils/categoryHelpers'
import { calculateRatingCounts } from '@/shared/utils/calculateRatingCounts'

export function useProductSelectors() {
  const productStore = useProductStore()
  const filterStore = useFilterStore()

  // ---------- filtered products ----------
  const filteredProducts = computed(() =>
    applyAllFilters(
      productStore.allProducts,
      {
        searchTerm: filterStore.searchTerm,
        selectedCategories: filterStore.selectedCategories,
        selectedBrands: filterStore.selectedBrands,
        priceRange: filterStore.priceRange,
        minRating: filterStore.minRating,
        isFreeship: filterStore.isFreeship,
      },
      categories
    )
  )

  // ---------- min / max price ----------
  const defaultMinPrice = computed(() => {
    if (!productStore.allProducts.length) return 0
    return Math.min(...productStore.allProducts.map(p => p.price))
  })

  const defaultMaxPrice = computed(() => {
    if (!productStore.allProducts.length) return DEFAULT_MAX_PRICE
    return Math.max(...productStore.allProducts.map(p => p.price))
  })

  const minPrice = computed(() => {
    const partiallyFiltered = applyPartialFilters(
      productStore.allProducts,
      {
        searchTerm: filterStore.searchTerm,
        selectedCategories: filterStore.selectedCategories,
      },
      categories
    )

    return partiallyFiltered.length
      ? Math.min(...partiallyFiltered.map(p => p.price))
      : defaultMinPrice.value
  })

  const maxPrice = computed(() => {
    const partiallyFiltered = applyPartialFilters(
      productStore.allProducts,
      {
        searchTerm: filterStore.searchTerm,
        selectedCategories: filterStore.selectedCategories,
      },
      categories
    )

    return partiallyFiltered.length
      ? Math.max(...partiallyFiltered.map(p => p.price))
      : defaultMaxPrice.value
  })

  // ---------- brands ----------
  const brands = computed(() => {
    const partiallyFiltered = applyPartialFilters(
      productStore.allProducts,
      {
        searchTerm: filterStore.searchTerm,
        selectedCategories: filterStore.selectedCategories,
        priceRange: filterStore.priceRange,
        minRating: filterStore.minRating,
        isFreeship: filterStore.isFreeship,
      },
      categories
    )

    return calculateBrands(partiallyFiltered)
  })

  // ---------- categories ----------
  const categoryCounts = computed(() => {
    const partiallyFiltered = applyPartialFilters(
      productStore.allProducts,
      {
        searchTerm: filterStore.searchTerm,
        selectedBrands: filterStore.selectedBrands,
        priceRange: filterStore.priceRange,
        minRating: filterStore.minRating,
        isFreeship: filterStore.isFreeship,
      },
      categories
    )

    return calculateCategoryCounts(categories, partiallyFiltered)
  })

  // ---------- ratings ----------
  const ratings = computed(() => {
    const partiallyFiltered = applyPartialFilters(
      productStore.allProducts,
      {
        searchTerm: filterStore.searchTerm,
        selectedCategories: filterStore.selectedCategories,
        selectedBrands: filterStore.selectedBrands,
        priceRange: filterStore.priceRange,
        isFreeship: filterStore.isFreeship,
      },
      categories
    )

    return calculateRatingCounts(partiallyFiltered)
  })

  return {
    filteredProducts,
    minPrice,
    maxPrice,
    brands,
    categoryCounts,
    ratings,
  }
}
