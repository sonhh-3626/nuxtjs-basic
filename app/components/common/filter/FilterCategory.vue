<script setup lang='ts'>
import { computed } from 'vue'

import FilterHeader from './FilterHeader.vue'
import RecursiveToggle from '@/components/common/toggle/RecursiveToggle.vue'

import { useFilterStore } from '@/stores/filter.store'
import { useProductSelectors } from '@/composables/useProductSelectors'
import { useSyncArrayQuery } from '@/composables/useSyncArrayQuery'

import { buildTree } from '@/shared/utils/buildTree'

/* ---------- stores ---------- */
const filterStore = useFilterStore()

/* ---------- selectors ---------- */
const { categoryCounts } = useProductSelectors()

/* ---------- v-model ---------- */
const selectedCategories = computed<string[]>({
  get: () => filterStore.selectedCategories,
  set: filterStore.setSelectedCategories,
})

/* ---------- URL sync ---------- */
useSyncArrayQuery(
  'categories',
  () => selectedCategories.value,
  filterStore.setSelectedCategories
)

/* ---------- category tree ---------- */
const categoryTree = computed(() =>
  categoryCounts.value.length
    ? buildTree(categoryCounts.value)
    : []
)
</script>

<template>
  <div>
    <FilterHeader title="CATEGORY" />
    <RecursiveToggle
      :categories="categoryTree"
      v-model:selected-ids="selectedCategories"
    />
  </div>
</template>
