<script setup lang='ts'>
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/vue/16/solid'
import { storeToRefs } from 'pinia'
import { useFilterStore } from '@/stores/filter.store'
import { useSyncQueryParam } from '@/composables/useSyncQueryParam'
import { watch } from 'vue'

const filterStore = useFilterStore()
const { searchTerm } = storeToRefs(filterStore)

/* ---------- URL sync (debounced) ---------- */
useSyncQueryParam(
  'query',
  () => searchTerm.value,
  filterStore.setSearchTerm
)

/* ---------- optional debounce ---------- */
const updateSearch = (v: string) => {
  filterStore.setSearchTerm(v)
}

watch(searchTerm, updateSearch)
</script>

<template>
  <div class="bg-white flex items-center p-3 w-full max-w-2xl rounded-md relative">
    <div class="px-3 py-2">
      <MagnifyingGlassIcon class="h-5 w-5 text-yellow-400" />
    </div>

    <input v-model="searchTerm" class="ml-2 w-full outline-none" type="text" placeholder="Search..." />

    <button v-if="searchTerm" @click="searchTerm = ''" class="absolute right-4 text-gray-400 hover:text-gray-600">
      <XMarkIcon class="h-5 w-5" />
    </button>
  </div>
</template>
