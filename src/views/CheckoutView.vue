<template>
  <div class="checkout-view container">
    <div class="page-glow"></div>
    <div class="header-section text-center">
      <h1 class="text-neon-title">Inisialisasi <span class="dim">Vault</span></h1>
      <p class="subtitle">Lengkapi protokol identitas untuk melanjutkan transmisi.</p>
    </div>
    
    <div class="glass-card form-card">
      <div class="form-header">
        <i class="ri-fingerprint-line"></i>
        <h3>Protokol Identitas</h3>
      </div>
      <form @submit.prevent="proceed">
        <div class="form-group">
          <label><i class="ri-user-smile-line"></i> Nama Lengkap</label>
          <div class="input-wrapper">
            <input v-model="form.name" required placeholder="John Doe">
            <div class="input-focus-line"></div>
          </div>
        </div>
        <div class="form-group">
          <label><i class="ri-mail-send-line"></i> Alamat Email</label>
          <div class="input-wrapper">
            <input v-model="form.email" type="email" required placeholder="john@example.com">
            <div class="input-focus-line"></div>
          </div>
        </div>
        <div class="form-group">
          <label><i class="ri-whatsapp-line"></i> Nomor WhatsApp</label>
          <div class="input-wrapper">
            <input v-model="form.phone" required placeholder="0812...">
            <div class="input-focus-line"></div>
          </div>
        </div>

        <div class="summary-box glass">
          <div class="row">
            <span>Item Transaksi</span>
            <span class="val">{{ cartStore.items.length }} Unit</span>
          </div>
          <div class="row total">
            <span>Total Investasi</span>
            <span class="price-neon">{{ formatPrice(cartStore.total) }}</span>
          </div>
        </div>

        <button type="submit" class="btn-proceed">
          <span>Otorisasi Pembayaran</span>
          <i class="ri-shield-flash-line"></i>
        </button>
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

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p)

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
  padding: 3rem 1.5rem 6rem; 
  max-width: 800px;
  margin: 0 auto;
  position: relative;
}

.page-glow {
  position: absolute;
  top: 10%;
  left: 50%;
  transform: translateX(-50%);
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.05) 0%, transparent 70%);
  z-index: -1;
}

.text-neon-title {
  font-size: 2.2rem;
  font-weight: 800;
  background: linear-gradient(90deg, #fff, var(--primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dim { opacity: 0.6; }
.subtitle { color: var(--text-muted); margin-top: 0.5rem; font-size: 0.95rem; }

.form-card { 
  margin-top: 3rem;
  padding: 3rem; 
  border-radius: 30px;
}

.form-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2.5rem;
  color: var(--primary);
}

.form-header i { font-size: 2rem; }
.form-header h3 { font-size: 1.4rem; margin: 0; color: white; }

.form-group { margin-bottom: 2rem; }
.form-group label { 
  display: flex; 
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.8rem; 
  color: var(--text-muted); 
  font-size: 0.9rem;
  font-weight: 600;
}

.input-wrapper { position: relative; }

input {
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1.2rem;
  border-radius: 12px;
  color: white;
  transition: 0.3s;
}

input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.08);
  border-color: var(--primary);
}

.input-focus-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--primary);
  transition: 0.3s ease;
  transform: translateX(-50%);
}

input:focus + .input-focus-line { width: 100%; }

.summary-box { 
  padding: 2rem; 
  border-radius: 20px; 
  margin: 3rem 0; 
}

.summary-box .row { display: flex; justify-content: space-between; margin-bottom: 1rem; color: var(--text-muted); }
.summary-box .val { color: white; font-weight: 600; }

.summary-box .total { 
  margin-top: 1.5rem; 
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 1.2rem; 
  font-weight: 800;
  color: white;
}

.price-neon { color: var(--primary); text-shadow: 0 0 10px var(--primary-glow); }

.btn-proceed { 
  width: 100%; 
  background: var(--primary);
  color: white;
  height: 60px;
  border: none;
  border-radius: 18px;
  font-size: 1.15rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  cursor: pointer;
  transition: 0.4s;
  box-shadow: 0 4px 15px var(--primary-glow);
}

.btn-proceed:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px var(--primary-glow);
}

@media (max-width: 576px) {
  .form-card { padding: 2rem 1.5rem; }
  .checkout-view { padding: 2rem 1rem; }
}
</style>
