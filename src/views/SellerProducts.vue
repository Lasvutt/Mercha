<template>
  <div class="seller-products container">
    <div class="flex-between header">
      <h1>My Products</h1>
      <router-link to="/seller/products/add" class="btn btn-primary">+ Add Product</router-link>
    </div>

    <div class="card">
      <table class="table">
        <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Action</th></tr></thead>
        <tbody>
          <tr v-for="product in productStore.products" :key="product.id">
            <td class="product-cell">
              <img :src="product.image"> {{ product.title }}
            </td>
            <td>{{ product.category }}</td>
            <td>{{ formatPrice(product.price) }}</td>
            <td>
              <button class="btn btn-secondary btn-sm">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from '../stores/products'
const productStore = useProductStore()
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)
</script>

<style scoped>
.header { margin-bottom: 2rem; }
.table { width: 100%; border-collapse: collapse; }
.table th, .table td { text-align: left; padding: 1rem 0; border-bottom: 1px solid var(--border); }
.product-cell { display: flex; align-items: center; gap: 1rem; }
.product-cell img { width: 40px; height: 40px; border-radius: 4px; object-fit: cover; }
.btn-sm { padding: 0.25rem 0.5rem; font-size: 0.8rem; }
</style>
