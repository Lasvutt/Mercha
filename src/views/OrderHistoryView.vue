<template>
  <div class="history-view container">
    <div class="page-glow"></div>
    <div class="header-section">
      <h1 class="text-neon-title">Arsip <span class="dim">Transmisi</span></h1>
      <p class="subtitle">Riwayat seluruh aktivitas perdagangan Anda di jagat Ownera.</p>
    </div>
    
    <div v-if="orderStore.orders.length === 0" class="empty-state glass">
      <div class="empty-icon-box">
        <i class="ri-history-line"></i>
      </div>
      <h2>Belum Ada Transmisi</h2>
      <p>Anda belum melakukan inisialisasi order apapun sejauh ini.</p>
      <router-link to="/" class="btn-cyber">
        <span>Mulai Eksplorasi</span>
      </router-link>
    </div>

    <div v-else class="order-list">
      <div v-for="order in [...orderStore.orders].reverse()" :key="order.id" class="glass-card order-entry">
        <div class="entry-header">
          <div class="id-wrap">
            <span class="label">ID TRANSMISI</span>
            <span class="id-val">#{{ order.id }}</span>
          </div>
          <span class="cyber-badge" :class="order.status.toLowerCase()">
            {{ order.status }}
          </span>
        </div>
        
        <div class="entry-body">
          <div class="info-group">
            <i class="ri-calendar-event-line"></i>
            <div>
              <span class="info-label">Timestamp</span>
              <p class="info-val">{{ new Date(order.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }) }}</p>
            </div>
          </div>
          <div class="info-group">
            <i class="ri-shopping-bag-3-line"></i>
            <div>
              <span class="info-label">Kuantitas</span>
              <p class="info-val">{{ order.items.length }} Metadata Game</p>
            </div>
          </div>
          <div class="info-group total">
            <i class="ri-bank-card-line"></i>
            <div>
              <span class="info-label">Total Investasi</span>
              <p class="info-val price">{{ formatPrice(order.total) }}</p>
            </div>
          </div>
        </div>

        <div class="entry-footer">
          <router-link :to="'/invoice/' + order.id" class="btn-view-invoice">
            <span>Dekripsi Invoice</span>
            <i class="ri-arrow-right-line"></i>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useOrderStore } from '../stores/orders'
const orderStore = useOrderStore()
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p)
</script>

<style scoped>
.history-view { padding-bottom: 6rem; position: relative; }

.page-glow {
  position: absolute;
  top: -10%;
  left: 50%;
  transform: translateX(-50%);
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%);
  z-index: -1;
}

.text-neon-title {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(90deg, #fff, var(--primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
}

.dim { opacity: 0.6; }
.subtitle { color: var(--text-muted); font-size: 1rem; margin-bottom: 3rem; }

.empty-state { 
  text-align: center; 
  padding: 5rem 2rem; 
  border-radius: 30px; 
}

.empty-icon-box { font-size: 4rem; color: var(--primary); margin-bottom: 1.5rem; opacity: 0.5; }

.btn-cyber {
  display: inline-block;
  background: var(--primary);
  color: white;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 800;
  text-decoration: none;
  margin-top: 2rem;
  box-shadow: 0 0 20px var(--primary-glow);
}

.order-list { display: flex; flex-direction: column; gap: 2rem; margin-top: 2rem; }

.order-entry { padding: 2.5rem; transition: 0.4s; }
.order-entry:hover { transform: translateY(-5px); border-color: var(--primary); }

.entry-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2.5rem; }

.id-wrap .label { display: block; font-size: 0.7rem; color: var(--text-muted); font-weight: 800; letter-spacing: 2px; }
.id-wrap .id-val { font-family: 'JetBrains Mono', monospace; font-size: 1.5rem; font-weight: 800; color: white; }

.cyber-badge { 
  padding: 6px 14px; 
  border-radius: 10px; 
  font-size: 0.75rem; 
  font-weight: 800; 
  text-transform: uppercase; 
  background: rgba(255, 255, 255, 0.05);
  letter-spacing: 1px;
}
.cyber-badge.success { background: rgba(0, 255, 128, 0.1); color: #00ff80; border: 1px solid rgba(0, 255, 128, 0.2); }

.entry-body { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-bottom: 2.5rem; padding-bottom: 2rem; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }

.info-group { display: flex; align-items: center; gap: 1.25rem; }
.info-group i { font-size: 1.5rem; color: var(--primary); opacity: 0.8; }
.info-label { display: block; font-size: 0.75rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; margin-bottom: 4px; }
.info-val { font-weight: 800; color: white; margin: 0; font-size: 1.05rem; }
.info-val.price { color: var(--primary); text-shadow: 0 0 10px var(--primary-glow); }

.btn-view-invoice { 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  gap: 0.75rem; 
  color: white; 
  font-weight: 900; 
  text-decoration: none; 
  font-size: 0.95rem; 
  transition: 0.3s;
  padding: 0.75rem;
  border-radius: 12px;
  background: rgba(255,255,255,0.03);
}
.btn-view-invoice:hover { color: var(--primary); background: rgba(168, 85, 247, 0.1); }

@media (max-width: 992px) {
  .entry-body { grid-template-columns: repeat(2, 1fr); }
  .info-group.total { grid-column: span 2; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1.5rem; }
}

@media (max-width: 600px) {
  .entry-body { grid-template-columns: 1fr; }
  .info-group.total { grid-column: span 1; }
  .order-entry { padding: 1.5rem; }
}
</style>
