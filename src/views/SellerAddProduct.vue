<template>
  <div class="add-product container">
    <div class="flex-between header">
      <h1>Add New Game</h1>
      <router-link to="/seller/products" class="btn btn-secondary">Cancel</router-link>
    </div>

    <div class="card form-card">
      <form @submit.prevent="save">
        <div class="form-group">
          <label>Game Title</label>
          <input v-model="form.title" required>
        </div>
        <div class="form-group">
          <label>Price (IDR)</label>
          <input v-model.number="form.price" type="number" required>
        </div>
        <div class="form-group">
          <label>Category</label>
          <select v-model="form.category">
            <option>Action</option>
            <option>RPG</option>
            <option>Adventure</option>
            <option>Sports</option>
            <option>Strategy</option>
          </select>
        </div>
        <div class="form-group">
          <label>Image URL</label>
          <input v-model="form.image" placeholder="https://..." required>
        </div>
        <button type="submit" class="btn btn-primary">Create Listing</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'

const productStore = useProductStore()
const router = useRouter()
const form = ref({ title: '', price: 0, category: 'Action', image: '' })

const save = () => {
  productStore.addProduct(form.value)
  router.push('/seller/products')
}
</script>

<style scoped>
.header { margin-bottom: 2rem; }
.form-card { max-width: 600px; margin: 0 auto; }
.form-group { margin-bottom: 1rem; }
.form-group label { display: block; margin-bottom: 0.5rem; }
</style>
