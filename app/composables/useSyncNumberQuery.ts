import { watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useSyncNumberQuery(
  key: string,
  value: () => number,
  setValue: (v: number) => void,
  defaultValue = 0
) {
  const route = useRoute()
  const router = useRouter()

  onMounted(() => {
    const raw = route.query[key]
    if (raw === undefined) return

    const parsed = Number(raw)
    if (!Number.isNaN(parsed)) {
      setValue(parsed)
    }
  })

  watch(value, (v) => {
    const query = { ...route.query }

    if (v !== defaultValue) {
      query[key] = String(v)
    } else {
      delete query[key]
    }

    router.replace({ query })
  })
}
