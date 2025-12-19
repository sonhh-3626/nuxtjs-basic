<script setup lang='ts'>
import { computed } from 'vue'
import { StarIcon } from '@heroicons/vue/24/solid'

import FilterHeader from './FilterHeader.vue'

import { useProductSelectors } from '@/composables/useProductSelectors'
import { useSyncNumberQuery } from '@/composables/useSyncNumberQuery'
import { MAX_RATING, MIN_RATING } from '~/constants/filter'

/* ---------- store ---------- */
const filterStore = useFilterStore()

/* ---------- selectors ---------- */
const { ratings } = useProductSelectors()

/* ---------- v-model ---------- */
const selectedRating = computed<number | null>({
  get: () => filterStore.minRating || null,
  set: (value) =>
    filterStore.setMinRating(value ?? MIN_RATING),
})

/* ---------- URL sync ---------- */
useSyncNumberQuery(
  'rating',
  () => filterStore.minRating,
  filterStore.setMinRating,
  MIN_RATING
)

/* ---------- handlers ---------- */
const handleRatingClick = (stars: number) => {
  selectedRating.value =
    selectedRating.value === stars ? null : stars
}
</script>

<template>
  <div>
    <FilterHeader title="RATINGS" />

    <div class="px-4 pb-2 space-y-2">
      <button
        v-for="option in ratings"
        :key="option.stars"
        @click="handleRatingClick(option.stars)"
        :disabled="option.count === 0"
        class="w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-all duration-200"
        :class="[
          selectedRating === option.stars
            ? 'border-yellow-400 bg-yellow-50'
            : option.count > 0
              ? 'border-transparent hover:bg-gray-50 cursor-pointer'
              : 'border-transparent bg-gray-50 opacity-50 cursor-not-allowed'
        ]"
      >
        <div class="flex items-center gap-1">
          <StarIcon
            v-for="i in MAX_RATING"
            :key="i"
            class="w-4 h-4"
            :class="i <= option.stars ? 'text-yellow-400' : 'text-gray-200'"
          />
        </div>

        <span
          class="text-xs font-medium transition-colors"
          :class="[
            selectedRating === option.stars
              ? 'text-yellow-600'
              : option.count > 0
                ? 'text-gray-400'
                : 'text-gray-300'
          ]"
        >
          {{ option.count.toLocaleString() }}
        </span>
      </button>
    </div>
  </div>
</template>
