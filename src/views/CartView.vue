<template>
  <div class="cart-view container">
    <div class="page-glow"></div>
    <div class="header-section">
      <h1 class="text-neon-title">Vault <span class="dim">Saku</span></h1>
      <div class="header-line"></div>
    </div>

    <div v-if="cartStore.items.length === 0" class="empty-state glass">
      <div class="empty-icon-box">
        <i class="ri-ghost-line"></i>
      </div>
      <h2>Vault Kamu Kosong</h2>
      <p>Mulai koleksi game impianmu sekarang di Ownera.</p>
      <router-link to="/" class="btn-cyber">
        <span>Eksplorasi Jagat Game</span>
        <i class="ri-flashlight-line"></i>
      </router-link>
    </div>

    <div v-else class="cart-layout">
      <div class="cart-list">
        <transition-group name="list">
          <div v-for="item in cartStore.items" :key="item.id" class="cart-item glass-card">
            <div class="item-visual">
              <img :src="item.image">
              <div class="item-glow"></div>
            </div>
            <div class="item-info">
              <span class="cat-tag">{{ item.category }}</span>
              <h3>{{ item.title }}</h3>
              <p class="item-price">{{ formatPrice(item.price) }}</p>
            </div>
            <div class="actions">
              <div class="qty-control glass">
                <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)" class="btn-qty">-</button>
                <span class="qty-num">{{ item.quantity }}</span>
                <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)" class="btn-qty">+</button>
              </div>
              <button @click="cartStore.removeFromCart(item.id)" class="btn-del" title="Hapus dari Vault">
                <i class="ri-delete-bin-7-line"></i>
              </button>
            </div>
          </div>
        </transition-group>
      </div>

      <div class="summary-wrapper">
        <div class="cart-summary glass-card sticky">
          <h3 class="summary-title"><i class="ri-terminal-box-line"></i> Ringkasan Ordermu</h3>
          <div class="summary-details">
            <div class="row"><span>Subtotal</span><span>{{ formatPrice(cartStore.subtotal) }}</span></div>
            <div class="row"><span>Admin Protocol</span><span>{{ formatPrice(cartStore.adminFee) }}</span></div>
            <div class="divider-neon"></div>
            <div class="row total">
              <span>Total Investasi</span>
              <span class="price-neon">{{ formatPrice(cartStore.total) }}</span>
            </div>
          </div>
          <router-link to="/checkout" class="btn-checkout">
            <span>Inisialisasi Checkout</span>
            <i class="ri-arrow-right-up-line"></i>
          </router-link>
          <router-link to="/" class="continue-link">
            <i class="ri-arrow-left-s-line"></i> Kembali Eksplorasi
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
const cartStore = useCartStore()
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p)
</script>

<style scoped>
.cart-view { padding-bottom: 6rem; position: relative; min-height: 80vh; }

.page-glow {
  position: absolute;
  top: 0;
  right: 0;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%);
  z-index: -1;
}

.text-neon-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, #fff, var(--primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-neon-title .dim { opacity: 0.7; }

.header-section { margin-bottom: 3rem; }
.header-line { height: 1px; width: 100px; background: var(--primary); }

.empty-state { 
  text-align: center; 
  padding: 5rem 2rem; 
  border-radius: 30px; 
}

.empty-icon-box {
  font-size: 4rem;
  color: var(--primary);
  margin-bottom: 2rem;
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

.btn-cyber {
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  background: var(--primary);
  color: white;
  padding: 1rem 2rem;
  border-radius: 15px;
  font-weight: 700;
  margin-top: 2rem;
  text-decoration: none;
  transition: 0.3s;
  box-shadow: 0 0 20px var(--primary-glow);
}

.btn-cyber:hover {
  transform: scale(1.05);
  box-shadow: 0 0 30px var(--primary-glow);
}

.cart-layout { 
  display: grid; 
  grid-template-columns: 1.6fr 1fr; 
  gap: 3rem; 
}

.cart-list { display: flex; flex-direction: column; gap: 1.5rem; }

.cart-item { 
  display: flex; 
  align-items: center; 
  gap: 2rem; 
  padding: 1.5rem; 
  transition: 0.4s;
}

.cart-item:hover {
  border-color: var(--primary);
  transform: translateX(10px);
}

.item-visual {
  position: relative;
  width: 120px;
  height: 120px;
  flex-shrink: 0;
}

.item-visual img { 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
  border-radius: 15px; 
}

.item-glow {
  position: absolute;
  inset: -5px;
  background: var(--primary);
  filter: blur(15px);
  opacity: 0;
  z-index: -1;
  transition: 0.3s;
}

.cart-item:hover .item-glow { opacity: 0.2; }

.item-info { flex: 1; }

.cat-tag {
  font-size: 0.7rem;
  background: rgba(168, 85, 247, 0.1);
  color: var(--primary);
  padding: 2px 10px;
  border-radius: 5px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.item-info h3 { font-size: 1.25rem; margin: 0.5rem 0; color: white; }
.item-price { color: #fff; font-weight: 800; font-size: 1.15rem; opacity: 0.9; }

.actions { 
  display: flex; 
  flex-direction: column; 
  align-items: flex-end; 
  gap: 1.5rem; 
}

.qty-control { 
  display: flex; 
  align-items: center; 
  gap: 0.5rem; 
  padding: 6px; 
  border-radius: 12px; 
}

.btn-qty { 
  background: rgba(255, 255, 255, 0.05); 
  border: none; 
  color: white; 
  width: 32px; 
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
}

.btn-qty:hover { background: var(--primary); }

.qty-num { font-weight: 700; width: 30px; text-align: center; }

.btn-del { 
  background: transparent;
  border: 1px solid rgba(255, 77, 77, 0.2);
  color: #ff4d4d; 
  width: 40px; 
  height: 40px; 
  border-radius: 10px; 
  cursor: pointer; 
  transition: 0.3s;
}

.btn-del:hover { 
  background: #ff4d4d; 
  color: white; 
}

.summary-wrapper { position: relative; }
.sticky { position: sticky; top: 100px; }

.cart-summary { padding: 2.5rem; border-radius: 30px; }

.summary-title { 
  font-size: 1.2rem; 
  margin-bottom: 2rem; 
  display: flex; 
  align-items: center; 
  gap: 0.75rem; 
  color: var(--primary);
}

.summary-details .row { display: flex; justify-content: space-between; margin-bottom: 1.5rem; color: var(--text-muted); }
.divider-neon { height: 1px; background: linear-gradient(90deg, var(--primary), transparent); margin: 1.5rem 0; }
.total { color: white !important; font-weight: 800; font-size: 1.4rem; }
.price-neon { color: var(--primary) !important; text-shadow: 0 0 10px var(--primary-glow); }

.btn-checkout { 
  width: 100%; 
  background: var(--primary);
  color: white;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  border-radius: 18px;
  font-size: 1.15rem;
  font-weight: 800;
  text-decoration: none;
  margin-top: 2rem;
  transition: 0.4s;
  box-shadow: 0 4px 15px var(--primary-glow);
}

.btn-checkout:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px var(--primary-glow);
}

.continue-link { 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  gap: 0.5rem; 
  margin-top: 1.5rem; 
  color: var(--text-muted); 
  text-decoration: none; 
  font-size: 0.9rem; 
  transition: 0.3s; 
}

.continue-link:hover { color: white; }

/* Animations */
.list-enter-active, .list-leave-active { transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateX(-30px); }

@media (max-width: 992px) {
  .cart-layout { grid-template-columns: 1fr; }
  .sticky { position: static; }
}

@media (max-width: 576px) {
  .cart-item { flex-direction: column; align-items: stretch; gap: 1.5rem; }
  .item-visual { width: 100%; height: 200px; }
  .actions { flex-direction: row; justify-content: space-between; align-items: center; width: 100%; border-top: 1px solid var(--border); padding-top: 1rem; }
}
</style>


