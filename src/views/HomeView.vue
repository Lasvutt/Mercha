<template>
  <div class="home-view">
    <header class="flex-between" style="margin-bottom: 2rem;">
      <div>
        <h1 class="text-gradient">Discover Games</h1>
        <p style="color: var(--text-muted)">Latest premium titles for you.</p>
      </div>
    </header>

    <div v-if="productStore.isLoading" class="loading-state">
      <p>Loading games...</p>
    </div>

    <div v-else-if="productStore.error" class="error-state">
      <p>{{ productStore.error }}</p>
      <button @click="productStore.fetchProducts" class="btn btn-primary">Try Again</button>
    </div>

    <div v-else class="grid">
      <div v-for="product in productStore.products" :key="product.id" class="product-card card">
        <div class="img-wrapper">
          <img :src="product.image" :alt="product.title">
          <span class="category-tag">{{ product.category }}</span>
        </div>
        <div class="card-body">
          <h3>{{ product.title }}</h3>
          <div class="flex-between">
            <span class="price">{{ formatPrice(product.price) }}</span>
            <button @click="addToCart(product)" class="btn-icon">
              <i class="ri-add-line"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <transition name="toast">
      <div v-if="toastMessage" class="toast">
        <i class="ri-check-circle-fill"></i>
        <span>{{ toastMessage }}</span>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'

const productStore = useProductStore()
const cartStore = useCartStore()
const toastMessage = ref('')

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)

const addToCart = (p) => {
  cartStore.addToCart(p)
  showToast(`${p.title} added to cart!`)
}

const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}
</script>

<style scoped>
.img-wrapper {
  height: 250px; border-radius: 8px; overflow: hidden; position: relative; margin-bottom: 1rem;
}
.img-wrapper img { width: 100%; height: 100%; object-fit: cover; transition: 0.5s; }
.product-card:hover img { transform: scale(1.05); }
.category-tag {
  position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.7);
  padding: 4px 10px; border-radius: 20px; font-size: 0.8rem; backdrop-filter: blur(4px);
}
.card-body h3 { font-size: 1.1rem; margin-bottom: 0.5rem; height: 3rem; overflow: hidden; }
.price { color: var(--primary); font-weight: 700; font-size: 1.1rem; }
.btn-icon {
  width: 35px; height: 35px; border-radius: 50%; border: 1px solid var(--border);
  background: var(--bg-dark); color: white; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.3s;
}
.btn-icon:hover { background: var(--primary); border-color: var(--primary); }

/* Toast Styles */
.toast {
  position: fixed; bottom: 2rem; right: 2rem;
  background: var(--bg-card); border: 1px solid var(--primary);
  color: white; padding: 1rem 1.5rem; border-radius: 8px;
  display: flex; align-items: center; gap: 0.5rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.5); z-index: 200;
}
.toast i { color: #00ff00; font-size: 1.2rem; }

.toast-enter-active, .toast-leave-active { transition: all 0.3s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(20px); }
</style>
