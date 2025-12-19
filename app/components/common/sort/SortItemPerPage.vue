<script setup lang='ts'>
import { computed } from 'vue'
import { ChevronDownIcon } from '@heroicons/vue/16/solid'
import { usePaginationStore } from '@/stores/pagination.store'
import { PAGE_SIZE_OPTIONS } from '@/constants/pagination'

const paginationStore = usePaginationStore()

const selected = computed({
  get: () => paginationStore.itemsPerPage,
  set: (value: number) => {
    const option = PAGE_SIZE_OPTIONS.find(o => o.value === value)
    if (option) paginationStore.setItemsPerPage(option)
  },
})
</script>

<template>
  <div class="relative cursor-pointer text-sm text-gray-600">
    <select v-model="selected" class="appearance-none bg-white pr-6 outline-none">
      <option
        v-for="option in PAGE_SIZE_OPTIONS"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>

    <ChevronDownIcon
      class="h-4 w-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
    />
  </div>
</template>
