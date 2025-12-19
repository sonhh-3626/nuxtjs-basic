import { watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useSyncBooleanQuery(
  key: string,
  value: () => boolean,
  setValue: (v: boolean) => void
) {
  const route = useRoute()
  const router = useRouter()

  onMounted(() => {
    const fromUrl = route.query[key]
    if (fromUrl === undefined) return

    setValue(fromUrl === 'true')
  })

  watch(
    value,
    (v) => {
      const query = { ...route.query }

      if (v) {
        query[key] = 'true'
      } else {
        delete query[key]
      }

      router.replace({ query })
    }
  )
}
