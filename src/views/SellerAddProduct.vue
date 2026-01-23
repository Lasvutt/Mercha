<template>
  <div class="product-form-view container">
    <div class="header">
      <router-link to="/seller/products" class="back-link">
        <i class="ri-arrow-left-line"></i> Back to Products
      </router-link>
      <h1 class="text-gradient">{{ isEdit ? 'Edit Game' : 'Add New Game' }}</h1>
    </div>

    <div class="form-layout">
      <!-- Form Section -->
      <div class="card form-card">
        <form @submit.prevent="save" class="modern-form">
          <div class="form-section">
            <h3 class="section-title">General Information</h3>
            <div class="form-group">
              <label>Game Title</label>
              <div class="input-wrapper">
                <i class="ri-gamepad-line"></i>
                <input v-model="form.title" placeholder="e.g. Elden Ring" required>
              </div>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label>Price (IDR)</label>
                <div class="input-wrapper">
                  <i class="ri-price-tag-3-line"></i>
                  <input v-model.number="form.price" type="number" placeholder="0" required>
                </div>
              </div>
              <div class="form-group">
                <label>Category</label>
                <div class="input-wrapper">
                  <i class="ri-apps-2-line"></i>
                  <select v-model="form.category">
                    <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label>Description</label>
              <div class="input-wrapper">
                <i class="ri-text-snippet"></i>
                <textarea v-model="form.description" placeholder="Write something about the game..." rows="4"></textarea>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3 class="section-title">Inventory & Media</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Stock Quantity</label>
                <div class="input-wrapper">
                  <i class="ri-stack-line"></i>
                  <input v-model.number="form.stock" type="number" placeholder="100">
                </div>
              </div>
              <div class="form-group">
                <label>Rating (1-5)</label>
                <div class="input-wrapper">
                  <i class="ri-star-line"></i>
                  <input v-model.number="form.rating" type="number" step="0.1" min="0" max="5">
                </div>
              </div>
            </div>

            <div class="form-group">
              <label>Image URL</label>
              <div class="input-wrapper">
                <i class="ri-image-line"></i>
                <input v-model="form.image" placeholder="https://..." required>
              </div>
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary submit-btn" :disabled="isLoading">
              <span v-if="!isLoading">{{ isEdit ? 'Update Listing' : 'Create Listing' }}</span>
              <span v-else class="loader"></span>
            </button>
          </div>
        </form>
      </div>

      <!-- Live Preview Section -->
      <div class="preview-section">
        <h3 class="preview-title">Live Preview</h3>
        <div class="product-card card">
          <div class="img-wrapper">
            <img :src="form.image || 'https://via.placeholder.com/300x400?text=No+Image'" :alt="form.title">
            <span class="category-tag">{{ form.category }}</span>
          </div>
          <div class="card-body">
            <h3>{{ form.title || 'Game Title' }}</h3>
            <div class="flex-between">
              <span class="price">{{ formatPrice(form.price || 0) }}</span>
              <div class="rating">
                <i class="ri-star-fill"></i> {{ form.rating || '0.0' }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useProductStore } from '../stores/products'

const productStore = useProductStore()
const router = useRouter()
const route = useRoute()

const isEdit = computed(() => !!route.params.id)
const isLoading = ref(false)

const categories = ['Action', 'RPG', 'Adventure', 'Sports', 'Strategy', 'FPS', 'Simulation']

const form = ref({
  title: '',
  price: 0,
  category: 'Action',
  image: '',
  description: '',
  stock: 100,
  rating: 4.5
})

onMounted(() => {
  if (isEdit.value) {
    const product = productStore.products.find(p => p.id == route.params.id)
    if (product) {
      form.value = { ...product }
    } else {
      router.push('/seller/products')
    }
  }
})

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)

const save = async () => {
  isLoading.value = true
  try {
    if (isEdit.value) {
      await productStore.updateProduct(route.params.id, form.value)
    } else {
      await productStore.addProduct(form.value)
    }
    router.push('/seller/products')
  } catch (err) {
    console.error(err)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.product-form-view { padding-bottom: 4rem; }
.header { margin-bottom: 2.5rem; }
.back-link { display: flex; align-items: center; gap: 0.5rem; color: var(--text-muted); text-decoration: none; font-size: 0.9rem; margin-bottom: 1rem; transition: 0.3s; }
.back-link:hover { color: var(--primary); }

.form-layout { display: grid; grid-template-columns: 1.5fr 1fr; gap: 3rem; align-items: start; }

.form-card { padding: 2.5rem; }
.section-title { font-size: 1.1rem; margin-bottom: 1.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border); color: var(--primary); }
.form-section { margin-bottom: 2.5rem; }

.form-group { margin-bottom: 1.5rem; flex: 1; }
.form-group label { display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.9rem; }

.input-wrapper { position: relative; display: flex; align-items: center; }
.input-wrapper i { position: absolute; left: 1rem; color: var(--text-muted); font-size: 1.1rem; }
.input-wrapper input, .input-wrapper select, .input-wrapper textarea {
  width: 100%; padding: 0.85rem 1rem 0.85rem 2.8rem; background: var(--bg-dark); border: 1px solid var(--border); border-radius: 12px; color: white; transition: 0.3s; font-size: 0.95rem;
}
.input-wrapper select { appearance: none; cursor: pointer; }
.input-wrapper input:focus, .input-wrapper select:focus, .input-wrapper textarea:focus { border-color: var(--primary); outline: none; box-shadow: 0 0 0 4px rgba(255, 42, 42, 0.1); }

.form-row { display: flex; gap: 1.5rem; }

.submit-btn { width: 100%; height: 50px; font-size: 1.1rem; font-weight: 700; margin-top: 1rem; justify-content: center; }

/* Preview Styling */
.preview-title { font-size: 1.1rem; margin-bottom: 1.5rem; color: var(--text-muted); }
.preview-section .product-card { max-width: 320px; margin: 0 auto; }
.img-wrapper { height: 350px; border-radius: 8px; overflow: hidden; position: relative; margin-bottom: 1rem; }
.img-wrapper img { width: 100%; height: 100%; object-fit: cover; }
.category-tag { position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.7); padding: 4px 10px; border-radius: 20px; font-size: 0.8rem; backdrop-filter: blur(4px); }
.card-body h3 { font-size: 1.2rem; margin-bottom: 0.5rem; }
.price { color: var(--primary); font-weight: 700; font-size: 1.2rem; }
.rating { display: flex; align-items: center; gap: 0.25rem; color: #ffca28; font-weight: 600; }

.loader { width: 24px; height: 24px; border: 3px solid white; border-bottom-color: transparent; border-radius: 50%; display: inline-block; animation: rotation 1s linear infinite; }
@keyframes rotation { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

@media (max-width: 992px) {
  .form-layout { grid-template-columns: 1fr; gap: 2rem; }
  .preview-section { order: -1; }
}
@media (max-width: 576px) {
  .form-row { flex-direction: column; gap: 0; }
  .form-card { padding: 1.5rem; }
}
</style>

