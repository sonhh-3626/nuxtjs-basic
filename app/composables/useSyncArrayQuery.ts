import { watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useSyncArrayQuery(
  key: string,
  value: () => string[],
  setValue: (v: string[]) => void
) {
  const route = useRoute()
  const router = useRouter()

  onMounted(() => {
    const fromUrl = route.query[key]
    if (!fromUrl) return

    const parsed = Array.isArray(fromUrl) ? fromUrl : [fromUrl]
    setValue(parsed.filter(Boolean) as string[])
  })

  watch(
    value,
    (v) => {
      const query = { ...route.query }

      if (v.length) {
        query[key] = v
      } else {
        delete query[key]
      }

      router.replace({ query })
    },
    { deep: true }
  )
}
