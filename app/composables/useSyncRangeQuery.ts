import { onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useSyncRangeQuery(
  minKey: string,
  maxKey: string,
  min: () => number,
  max: () => number,
  setRange: (min: number, max: number) => void,
  absoluteMin: () => number,
  absoluteMax: () => number
) {
  const route = useRoute()
  const router = useRouter()

  onMounted(() => {
    const minRaw = Number(route.query[minKey])
    const maxRaw = Number(route.query[maxKey])

    const resolvedMin = !isNaN(minRaw)
      ? Math.max(absoluteMin(), minRaw)
      : absoluteMin()

    const resolvedMax = !isNaN(maxRaw)
      ? Math.min(absoluteMax(), maxRaw)
      : absoluteMax()

    setRange(resolvedMin, resolvedMax)
  })

  watch([min, max], ([minVal, maxVal]) => {
    const query = { ...route.query }

    minVal !== absoluteMin()
      ? (query[minKey] = String(minVal))
      : delete query[minKey]

    maxVal !== absoluteMax()
      ? (query[maxKey] = String(maxVal))
      : delete query[maxKey]

    router.replace({ query })
  })
}
