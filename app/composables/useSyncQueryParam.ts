import { watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useSyncQueryParam(
  key: string,
  value: () => string,
  setValue: (v: string) => void
) {
  const route = useRoute()
  const router = useRouter()

  onMounted(() => {
    const fromUrl = route.query[key]
    if (typeof fromUrl === 'string') {
      setValue(fromUrl)
    }
  })

  watch(value, (val) => {
    const query = { ...route.query }

    val
      ? (query[key] = val)
      : delete query[key]

    router.replace({ query })
  })
}
