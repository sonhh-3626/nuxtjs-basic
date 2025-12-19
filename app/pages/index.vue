<script setup lang="ts">
import ProductList from '@/components/model/product/ProductList.vue'
import { useProductStore } from '@/stores/product.store'

const productStore = useProductStore()

await productStore.fetchProducts()
</script>

<template>
  <ProductList />
</template>
