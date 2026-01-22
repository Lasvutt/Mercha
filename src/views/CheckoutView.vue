<template>
  <div class="checkout-view container">
    <h1 class="text-gradient">Checkout</h1>
    
    <div class="card form-card">
      <h3>Customer Details</h3>
      <form @submit.prevent="proceed">
        <div class="form-group">
          <label>Full Name</label>
          <input v-model="form.name" required placeholder="John Doe">
        </div>
        <div class="form-group">
          <label>Email</label>
          <input v-model="form.email" type="email" required placeholder="john@example.com">
        </div>
        <div class="form-group">
          <label>Phone (WhatsApp)</label>
          <input v-model="form.phone" required placeholder="0812...">
        </div>

        <div class="summary-box">
          <div class="flex-between"><span>Items</span><span>{{ cartStore.items.length }}</span></div>
          <div class="flex-between total"><span>Total Pay</span><span>{{ formatPrice(cartStore.total) }}</span></div>
        </div>

        <button type="submit" class="btn btn-primary full-width">Proceed to Payment <i class="ri-arrow-right-line"></i></button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const router = useRouter()
const form = ref({ name: '', email: '', phone: '' })

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)

const proceed = () => {
  sessionStorage.setItem('checkout_data', JSON.stringify({
    customer: form.value,
    items: cartStore.items,
    total: cartStore.total
  }))
  router.push('/payment')
}
</script>

<style scoped>
.form-card { max-width: 600px; margin: 0 auto; }
.form-group { margin-bottom: 1rem; }
.form-group label { display: block; marginBottom: 0.5rem; color: var(--text-muted); }
.summary-box { background: var(--bg-dark); padding: 1rem; border-radius: 8px; margin: 2rem 0; }
.total { font-weight: 700; color: var(--primary); margin-top: 0.5rem; font-size: 1.1rem; }
.full-width { width: 100%; justify-content: center; }
</style>
