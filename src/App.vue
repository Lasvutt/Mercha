<template>
  <router-view></router-view>
</template>

<script setup>
import { onMounted } from 'vue'
import { useProductStore } from './stores/products'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchProducts()
})
</script>

<style>
/* Global resets handled in style.css */
</style>
