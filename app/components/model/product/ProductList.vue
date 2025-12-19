<script setup lang='ts'>
import { watch } from 'vue'

import ProductCard from '@/components/model/product/ProductCard.vue'
import Pagination from '@/components/common/pagination/PaginationComponent.vue'
import NotFound from '@/components/common/not-found/NotFound.vue'

import { useProductSelectors } from '@/composables/useProductSelectors'
import { useProductSorting } from '@/composables/useProductSorting'
import { useProductPagination } from '@/composables/useProductPagination'
import { storeToRefs } from 'pinia'
import { useSyncNumberQuery } from '@/composables/useSyncNumberQuery'

/* ---------- stores ---------- */
const filterStore = useFilterStore()
const sortStore = useSortStore()
const paginationStore = usePaginationStore()

useSyncNumberQuery(
  'page',
  () => paginationStore.currentPage,
  (p: number) => paginationStore.setPage(p),
  1
)

/* ---------- derived data ---------- */
const { filteredProducts } = useProductSelectors()

/* ---------- sorted products ---------- */
const { sortedProducts } = useProductSorting(() => filteredProducts.value)

/* ---------- pagination ---------- */
const {
  currentPage,
  totalPages,
  paginatedProducts,
} = useProductPagination(() => sortedProducts.value)

/* ---------- expose searchTerm ---------- */
const { searchTerm } = storeToRefs(filterStore)

/* ---------- handlers ---------- */
const handlePageChange = (page: number) => {
  paginationStore.setPage(page)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

/* ---------- reset page on filter/sort change ---------- */
watch(
  [
    () => filterStore.searchTerm,
    () => filterStore.selectedCategories,
    () => filterStore.selectedBrands,
    () => filterStore.priceRange,
    () => filterStore.minRating,
    () => filterStore.isFreeship,
    () => sortStore.sortLabel,
  ],
  () => {
    paginationStore.setPage(1)
  }
)
</script>

<template>
  <div class="max-w-6xl">
    <div
      v-if="filteredProducts.length === 0"
      class="text-center py-12 col-span-full"
    >
      <NotFound />
    </div>

    <ul
      v-else
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <ProductCard
        v-for="product in paginatedProducts"
        :key="product.id"
        :product="product"
        :highlight-query="searchTerm"
      />
    </ul>

    <Pagination
      v-if="totalPages > 1"
      :current-page="currentPage"
      :total-pages="totalPages"
      @change="handlePageChange"
    />
  </div>
</template>
