import type { Product } from '@/shared/types/Product'

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()

  const products = await $fetch<Product[]>(
    `${config.public.serverUrl}/products`
  )

  return products
})
