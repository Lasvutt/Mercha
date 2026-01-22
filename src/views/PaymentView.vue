<template>
  <div class="payment-view container text-center">
    <div class="card payment-card">
      <h2>Scan to Pay</h2>
      <p class="text-muted">QRIS Payment</p>

      <div class="qr-box">
        <div class="qr-placeholder"></div>
      </div>

      <h1 class="text-gradient">{{ formatPrice(total) }}</h1>

      <div v-if="loading" class="status">
        <div class="spinner"></div>
        <p>Waiting for payment...</p>
      </div>
      <div v-else class="status success">
        <i class="ri-check-circle-fill"></i>
        <p>Payment Successful!</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '../stores/orders'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const orderStore = useOrderStore()
const cartStore = useCartStore()
const loading = ref(true)
const total = ref(0)
let checkoutData = null

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)

onMounted(() => {
  const data = sessionStorage.getItem('checkout_data')
  if (!data) return router.push('/')
  checkoutData = JSON.parse(data)
  total.value = checkoutData.total

  // Simulate payment
  setTimeout(() => {
    loading.value = false
    const order = orderStore.createOrder(checkoutData)
    cartStore.clearCart()
    sessionStorage.removeItem('checkout_data')
    setTimeout(() => router.push(`/invoice/${order.id}`), 1500)
  }, 4000)
})
</script>

<style scoped>
.text-center { text-align: center; display: flex; justify-content: center; }
.payment-card { max-width: 450px; width: 100%; padding: 3rem 1rem; }
.qr-box { background: white; padding: 1rem; border-radius: 12px; display: inline-block; margin: 2rem 0; }
.qr-placeholder { width: 200px; height: 200px; background: repeating-linear-gradient(45deg, #000 0, #000 10px, #fff 10px, #fff 20px); }
.spinner {
  width: 40px; height: 40px; border: 4px solid #333; border-top-color: var(--primary);
  border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;
}
@keyframes spin { to { transform: rotate(360deg); } }
.success { color: #00ff00; }
.success i { font-size: 3rem; }
</style>
