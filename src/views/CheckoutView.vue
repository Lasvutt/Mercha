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
.checkout-view { 
  padding: 1rem 1rem 4rem 1rem; 
  max-width: 800px;
  margin: 0 auto;
}

.text-gradient { 
  margin-bottom: 2rem; 
  text-align: center;
}

.form-card { 
  padding: 2.5rem; 
  width: 100%;
}

.form-card h3 {
  margin-bottom: 2rem;
  font-size: 1.25rem;
  color: white;
  border-bottom: 1px solid var(--border);
  padding-bottom: 1rem;
}

.form-group { margin-bottom: 1.5rem; }
.form-group label { 
  display: block; 
  margin-bottom: 0.6rem; 
  color: var(--text-muted); 
  font-size: 0.9rem;
}

.summary-box { 
  background: rgba(255, 255, 255, 0.03); 
  padding: 1.5rem; 
  border-radius: 12px; 
  margin: 2.5rem 0; 
  border: 1px solid var(--border);
}
.summary-box .flex-between { margin-bottom: 0.75rem; color: var(--text-muted); }
.summary-box .total { 
  font-weight: 700; 
  color: white; 
  margin-top: 1rem; 
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  font-size: 1.2rem; 
}
.summary-box .total span:last-child { color: var(--primary); }

.full-width { 
  width: 100%; 
  justify-content: center; 
  height: 55px;
  font-size: 1.1rem;
  border-radius: 12px;
}

@media (max-width: 576px) {
  .form-card { padding: 1.5rem; }
  .checkout-view { padding: 1rem 0.75rem 3rem 0.75rem; }
}
</style>
