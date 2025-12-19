<script setup lang='ts'>
import { computed } from 'vue'
import { ChevronDownIcon } from '@heroicons/vue/16/solid'
import { useSortStore } from '@/stores/sort.store'
import { SORT_OPTIONS } from '@/constants/sort'

const sortStore = useSortStore()

const selected = computed({
  get: () => sortStore.sortLabel,
  set: (label: string) => {
    const option = SORT_OPTIONS.find(o => o.label === label)
    if (option) sortStore.setSort(option)
  },
})
</script>

<template>
  <div class="relative cursor-pointer text-sm text-gray-600">
    <select v-model="selected" class="appearance-none bg-white pr-6 outline-none">
      <option v-for="option in SORT_OPTIONS" :key="option.label" :value="option.label">
        {{ option.label }}
      </option>
    </select>

    <ChevronDownIcon
      class="h-4 w-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
    />
  </div>
</template>
