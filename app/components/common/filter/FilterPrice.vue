<script setup lang='ts'>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'

import FilterHeader from './FilterHeader.vue'
import { formatCurrency } from '@/shared/utils/formatCurrency'
import { MIN_GAP } from '@/constants/filter'

import { useFilterStore } from '@/stores/filter.store'
import { useProductSelectors } from '@/composables/useProductSelectors'
import { useSyncRangeQuery } from '@/composables/useSyncRangeQuery'

/* ---------- stores ---------- */
const filterStore = useFilterStore()

/* ---------- selectors ---------- */
const { minPrice, maxPrice } = useProductSelectors()

/* ---------- local state ---------- */
const minValue = ref(minPrice.value)
const maxValue = ref(maxPrice.value)

const isDraggingMin = ref(false)
const isDraggingMax = ref(false)
const sliderRef = ref<HTMLElement | null>(null)

/* ---------- sync absolute bounds ---------- */
watch([minPrice, maxPrice], ([min, max]) => {
  if (!isDraggingMin.value && !isDraggingMax.value) {
    minValue.value = Math.max(min, minValue.value)
    maxValue.value = Math.min(max, maxValue.value)
  }
})

/* ---------- URL sync ---------- */
useSyncRangeQuery(
  'minPrice',
  'maxPrice',
  () => minValue.value,
  () => maxValue.value,
  filterStore.setPriceRange,
  () => minPrice.value,
  () => maxPrice.value
)

/* ---------- slider logic ---------- */
const getPositionFromEvent = (e: MouseEvent | TouchEvent) => {
  if (!sliderRef.value) return 0

  const rect = sliderRef.value.getBoundingClientRect()
  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX

  return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
}

const handleMove = (e: MouseEvent | TouchEvent) => {
  if (!isDraggingMin.value && !isDraggingMax.value) return

  const pos = getPositionFromEvent(e)
  const value =
    minPrice.value + pos * (maxPrice.value - minPrice.value)

  if (isDraggingMin.value) {
    minValue.value = Math.min(
      value,
      maxValue.value - MIN_GAP
    )
  }

  if (isDraggingMax.value) {
    maxValue.value = Math.max(
      value,
      minValue.value + MIN_GAP
    )
  }

  filterStore.setPriceRange(minValue.value, maxValue.value)
}

const stopDrag = () => {
  isDraggingMin.value = false
  isDraggingMax.value = false
}

onMounted(() => {
  document.addEventListener('mousemove', handleMove)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchmove', handleMove)
  document.addEventListener('touchend', stopDrag)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousemove', handleMove)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchmove', handleMove)
  document.removeEventListener('touchend', stopDrag)
})

/* ---------- UI helpers ---------- */
const minPercent = computed(
  () =>
    ((minValue.value - minPrice.value) /
      (maxPrice.value - minPrice.value)) *
    100
)

const maxPercent = computed(
  () =>
    ((maxValue.value - minPrice.value) /
      (maxPrice.value - minPrice.value)) *
    100
)
</script>

<template>
  <div>
    <FilterHeader title="PRICE" />
    <div class="px-4 pb-4">
      <div class="flex items-center justify-between mb-8 text-sm">
        <span class="text-amber-600 font-semibold">
          $ {{ formatCurrency(minValue) }}
        </span>
        <span class="text-gray-400">-</span>
        <span class="text-amber-600 font-semibold">
          $ {{ formatCurrency(maxValue) }}
        </span>
      </div>

      <div class="relative">
        <div ref="sliderRef" class="relative h-1 bg-gray-200 rounded-full">
          <div
            class="absolute h-1 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
            :style="{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }"
          />

          <div
            class="absolute w-4 h-4 bg-white border-2 border-amber-500 rounded-full shadow-md cursor-grab -translate-x-1/2 -translate-y-1/2 top-1/2 hover:scale-110 transition-transform"
            :class="{ 'scale-125 cursor-grabbing': isDraggingMin }"
            :style="{ left: `${minPercent}%` }"
            @mousedown.prevent="isDraggingMin = true"
            @touchstart.prevent="isDraggingMin = true"
          />

          <div
            class="absolute w-4 h-4 bg-white border-2 border-amber-500 rounded-full shadow-md cursor-grab -translate-x-1/2 -translate-y-1/2 top-1/2 hover:scale-110 transition-transform"
            :class="{ 'scale-125 cursor-grabbing': isDraggingMax }"
            :style="{ left: `${maxPercent}%` }"
            @mousedown.prevent="isDraggingMax = true"
            @touchstart.prevent="isDraggingMax = true"
          />
        </div>
      </div>
    </div>
  </div>
</template>
