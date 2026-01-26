<template>
  <div class="payment-view container">
    <div class="page-glow"></div>
    <div class="glass-card payment-card">
      <div class="card-header">
        <i class="ri-qr-scan-2-line"></i>
        <h2>Protokol Transaksi</h2>
        <p class="subtitle">Silakan pindai QRIS untuk finalisasi transmisi dana.</p>
      </div>

      <div class="qr-container">
        <div class="qr-glow"></div>
        <div class="qr-box">
          <div class="qr-placeholder"></div>
        </div>
        <div class="scan-line"></div>
      </div>

      <div class="amount-box">
        <small>Total Transmisi</small>
        <h1 class="price-neon">{{ formatPrice(total) }}</h1>
      </div>

      <div class="status-box">
        <div v-if="loading" class="status-loading">
          <div class="cyber-spinner">
            <div class="dot"></div>
          </div>
          <p>Sinkronisasi Pembayaran...</p>
        </div>
        <div v-else class="status-success">
          <div class="success-icon">
            <i class="ri-shield-check-line"></i>
          </div>
          <p>Otorisasi Berhasil!</p>
        </div>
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

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p)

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
.payment-view { 
  display: flex; 
  justify-content: center; 
  align-items: center;
  min-height: 80vh;
  position: relative;
}

.page-glow {
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.05) 0%, transparent 70%);
  z-index: -1;
}

.payment-card { 
  max-width: 500px; 
  width: 100%; 
  padding: 4rem 2rem; 
  text-align: center;
}

.card-header i { font-size: 2.5rem; color: var(--primary); margin-bottom: 1rem; }
.card-header h2 { font-size: 1.8rem; margin: 0; color: white; }
.subtitle { color: var(--text-muted); font-size: 0.95rem; margin-top: 0.5rem; }

.qr-container { 
  position: relative; 
  margin: 3rem 0; 
  display: inline-block;
}

.qr-glow {
  position: absolute;
  inset: -20px;
  background: var(--primary);
  filter: blur(40px);
  opacity: 0.1;
}

.qr-box { 
  background: white; 
  padding: 1.5rem; 
  border-radius: 20px; 
  position: relative;
  z-index: 1;
}

.qr-placeholder { 
  width: 200px; 
  height: 200px; 
  background: repeating-linear-gradient(45deg, #0f0c29 0, #0f0c29 10px, #fff 10px, #fff 20px); 
  border-radius: 10px;
}

.scan-line {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--primary);
  box-shadow: 0 0 15px var(--primary);
  z-index: 2;
  animation: scan 3s ease-in-out infinite;
}

@keyframes scan {
  0%, 100% { top: 0; }
  50% { top: 100%; }
}

.amount-box small { color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
.price-neon { color: var(--primary); text-shadow: 0 0 10px var(--primary-glow); margin: 0.5rem 0; }

.status-box { margin-top: 3rem; }

.cyber-spinner {
  width: 50px;
  height: 50px;
  border: 3px solid rgba(168, 85, 247, 0.1);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
  position: relative;
}

.cyber-spinner .dot {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 8px;
  height: 8px;
  background: var(--primary);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 10px var(--primary);
}

@keyframes spin { to { transform: rotate(360deg); } }

.status-loading p { color: var(--text-muted); font-weight: 600; font-size: 0.9rem; }

.success-icon {
  width: 60px;
  height: 60px;
  background: rgba(0, 255, 128, 0.1);
  border: 1px solid rgba(0, 255, 128, 0.2);
  color: #00ff80;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: 0 auto 1rem;
  box-shadow: 0 0 20px rgba(0, 255, 128, 0.2);
}

.status-success p { color: #00ff80; font-weight: 800; font-size: 1.1rem; }

@media (max-width: 576px) {
  .payment-card { padding: 3rem 1.5rem; }
}
</style>
