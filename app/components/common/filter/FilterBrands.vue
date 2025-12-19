<script setup lang='ts'>
import { ref, computed } from 'vue'
import { MagnifyingGlassIcon } from '@heroicons/vue/16/solid'

import FilterHeader from './FilterHeader.vue'
import { useFilterStore } from '@/stores/filter.store'
import { useProductSelectors } from '@/composables/useProductSelectors'
import { useSyncArrayQuery } from '@/composables/useSyncArrayQuery'

import { vHighlightSearch } from '@/composables/directives/highlight'
import { MAX_BRANDS } from '@/constants/filter'

/* ---------- stores ---------- */
const filterStore = useFilterStore()

/* ---------- selectors ---------- */
const { brands } = useProductSelectors()

/* ---------- local state ---------- */
const searchTerm = ref('')

/* ---------- v-model ---------- */
const selectedBrands = computed<string[]>({
  get: () => filterStore.selectedBrands,
  set: filterStore.setSelectedBrands,
})

/* ---------- URL sync ---------- */
useSyncArrayQuery(
  'brands',
  () => selectedBrands.value,
  filterStore.setSelectedBrands
)

/* ---------- filtered brands ---------- */
const filteredBrands = computed(() => {
  const keyword = searchTerm.value.toLowerCase()

  return brands.value
    .filter(
      b => !keyword || b.title.toLowerCase().includes(keyword)
    )
    .slice(0, MAX_BRANDS)
})

/* ---------- handlers ---------- */
const toggleBrand = (title: string) => {
  selectedBrands.value = selectedBrands.value.includes(title)
    ? selectedBrands.value.filter(b => b !== title)
    : [...selectedBrands.value, title]
}
</script>

<template>
  <div>
    <FilterHeader title="BRANDS" />

    <div class="px-4 pb-2">
      <div class="relative mb-2">
        <MagnifyingGlassIcon
          class="h-4 w-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Search for brands..."
          class="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div
        v-if="filteredBrands.length === 0"
        class="text-center py-4 text-gray-500 text-sm"
      >
        No brands found
      </div>

      <div v-else class="max-h-72 overflow-y-auto space-y-1">
        <label
          v-for="brand in filteredBrands"
          :key="brand.id"
          class="flex items-center justify-between px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer group"
        >
          <div class="flex items-center gap-2 flex-1 min-w-0">
            <input
              type="checkbox"
              class="w-3.5 h-3.5 text-blue-600 border-gray-300 rounded"
              :checked="selectedBrands.includes(brand.title)"
              @change="toggleBrand(brand.title)"
            />
            <span
              v-highlight-search="{ text: brand.title, query: searchTerm }"
            />
          </div>

          <span class="text-xs text-gray-400 ml-2 font-medium">
            {{ brand.count.toLocaleString() }}
          </span>
        </label>
      </div>
    </div>
  </div>
</template>
