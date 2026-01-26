<template>
  <div class="dashboard-view container">
    <div class="dashboard-header section-header">
      <div>
        <h1 class="text-neon-title">Terminal <span class="dim">Dashboard</span></h1>
        <p class="subtitle">Sinkronisasi data berhasil. Selamat datang kembali, Commander.</p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="glass-card stat-card">
        <div class="stat-icon-glow">
          <i class="ri-pulse-line"></i>
        </div>
        <div class="stat-info">
          <small>Total Revenue</small>
          <p class="value neon">{{ formatPrice(totalSales) }}</p>
        </div>
      </div>
      <div class="glass-card stat-card">
        <div class="stat-icon-glow blue">
          <i class="ri-radar-line"></i>
        </div>
        <div class="stat-info">
          <small>Total Orders</small>
          <p class="value">{{ orderStore.orders.length }}</p>
        </div>
      </div>
      <div class="glass-card stat-card">
        <div class="stat-icon-glow purple">
          <i class="ri-rocket-line"></i>
        </div>
        <div class="stat-info">
          <small>Active Listings</small>
          <p class="value">{{ productStore.products.length }}</p>
        </div>
      </div>
    </div>

    <div class="dashboard-main">
      <div class="glass-card chart-card">
        <div class="flex-between card-header-inline">
          <h3>Analitik Transmisi</h3>
          <div class="chart-legend">
            <span class="dot"></span> Revenue (IDR)
          </div>
        </div>
        <div class="bar-chart">
          <div v-for="(val, day) in weeklySales" :key="day" class="bar-group">
            <div class="bar-wrapper">
              <div class="bar-neon" :style="{ height: (val / maxSales * 100 || 5) + '%' }" :title="formatPrice(val)">
                <div class="bar-glow"></div>
                <span class="tooltip">{{ formatPrice(val) }}</span>
              </div>
            </div>
            <span class="label">{{ day }}</span>
          </div>
        </div>
      </div>

      <div class="glass-card recent-orders">
        <div class="flex-between card-header-inline">
          <h3>Order Terbaru</h3>
          <router-link to="/seller/orders" class="view-all-link">Lihat Semua <i class="ri-arrow-right-s-line"></i></router-link>
        </div>
        <div class="cyber-table-wrapper">
          <table class="cyber-table">
            <thead>
              <tr>
                <th>ID Transaksi</th>
                <th>Klien</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orderStore.orders.slice(0, 5)" :key="order.id">
                <td class="id-cell">#{{ order.id }}</td>
                <td class="name-cell">{{ order.customer.name }}</td>
                <td class="price-cell">{{ formatPrice(order.total) }}</td>
                <td>
                  <span class="cyber-badge" :class="order.status.toLowerCase()">
                    {{ order.status }}
                  </span>
                </td>
              </tr>
              <tr v-if="orderStore.orders.length === 0">
                <td colspan="4" class="empty-table">Belum ada data transmisi.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useOrderStore } from '../stores/orders'
import { useProductStore } from '../stores/products'

const orderStore = useOrderStore()
const productStore = useProductStore()

const totalSales = computed(() => orderStore.orders.reduce((acc, o) => acc + o.total, 0))
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p)

const weeklySales = computed(() => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const sales = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 }
  
  orderStore.orders.forEach(order => {
    const d = new Date(order.date).getDay()
    const dayName = days[d === 0 ? 6 : d - 1]
    sales[dayName] += order.total
  })
  
  return sales
})

const maxSales = computed(() => {
  const values = Object.values(weeklySales.value)
  return Math.max(...values, 1000000)
})
</script>

<style scoped>
.dashboard-view { padding: 2rem 1.5rem 6rem; }

.text-neon-title {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(90deg, #fff, var(--primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dim { opacity: 0.6; }
.subtitle { color: var(--text-muted); margin-top: 0.5rem; font-size: 1rem; }

.stats-grid { 
  display: grid; 
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); 
  gap: 2rem; 
  margin: 3rem 0; 
}

.stat-card { 
  display: flex; 
  align-items: center; 
  gap: 2rem; 
  padding: 2rem; 
  transition: 0.3s;
}

.stat-card:hover { transform: translateY(-5px); border-color: var(--primary); }

.stat-icon-glow { 
  width: 60px; 
  height: 60px; 
  border-radius: 18px; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  font-size: 1.8rem; 
  background: rgba(168, 85, 247, 0.1); 
  color: var(--primary);
  box-shadow: 0 0 20px rgba(168, 85, 247, 0.1);
}

.stat-icon-glow.blue { color: #38bdf8; background: rgba(56, 189, 248, 0.1); box-shadow: 0 0 20px rgba(56, 189, 248, 0.1); }
.stat-icon-glow.purple { color: #c084fc; background: rgba(192, 132, 252, 0.1); box-shadow: 0 0 20px rgba(192, 132, 252, 0.1); }

.stat-info small { display: block; font-size: 0.8rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; margin-bottom: 5px; }
.stat-info .value { font-size: 1.8rem; font-weight: 800; color: white; margin: 0; }
.stat-info .value.neon { color: var(--primary); text-shadow: 0 0 10px var(--primary-glow); }

.dashboard-main { display: grid; grid-template-columns: 1.5fr 1fr; gap: 2.5rem; }

.card-header-inline { margin-bottom: 2.5rem; }
.card-header-inline h3 { font-size: 1.3rem; margin: 0; color: white; }

.chart-card { padding: 2.5rem; }
.chart-legend { display: flex; align-items: center; gap: 0.75rem; font-size: 0.85rem; color: var(--text-muted); }
.dot { width: 10px; height: 10px; background: var(--primary); border-radius: 50%; box-shadow: 0 0 10px var(--primary); }

.bar-chart { 
  height: 350px; 
  display: flex; 
  align-items: flex-end; 
  justify-content: space-between; 
  gap: 1rem; 
  margin-top: 1rem; 
  border-bottom: 1px solid rgba(255, 255, 255, 0.05); 
  padding-bottom: 1.5rem; 
}

.bar-group { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 1rem; height: 100%; transition: 0.3s; }
.bar-wrapper { flex: 1; width: 100%; display: flex; align-items: flex-end; justify-content: center; }

.bar-neon { 
  width: 80%; 
  max-width: 40px; 
  background: linear-gradient(to top, var(--primary), #4c1d95); 
  border-radius: 12px 12px 4px 4px; 
  position: relative; 
  cursor: pointer; 
  transition: 0.4s; 
}

.bar-glow {
  position: absolute;
  inset: 0;
  background: var(--primary);
  filter: blur(15px);
  opacity: 0;
  transition: 0.4s;
}

.bar-neon:hover .bar-glow { opacity: 0.3; }
.bar-neon:hover { transform: scaleY(1.05); filter: brightness(1.2); }

.bar-neon .tooltip { 
  position: absolute; 
  top: -45px; 
  left: 50%; 
  transform: translateX(-50%); 
  background: var(--primary); 
  color: white; 
  padding: 6px 12px; 
  border-radius: 8px; 
  font-size: 0.75rem; 
  font-weight: 800;
  opacity: 0; 
  transition: 0.3s; 
  pointer-events: none; 
  white-space: nowrap; 
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}

.bar-neon:hover .tooltip { opacity: 1; top: -55px; }
.label { font-size: 0.85rem; color: var(--text-muted); font-weight: 600; }

.recent-orders { padding: 2.5rem; }
.view-all-link { color: var(--primary); font-size: 0.9rem; font-weight: 700; text-decoration: none; transition: 0.3s; display: flex; align-items: center; gap: 2px; }
.view-all-link:hover { color: white; }

.cyber-table-wrapper { width: 100%; overflow-x: auto; }
.cyber-table { width: 100%; border-collapse: collapse; }
.cyber-table th { text-align: left; padding: 1.25rem 1rem; color: var(--text-muted); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }
.cyber-table td { padding: 1.5rem 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.03); font-size: 0.95rem; }

.id-cell { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: var(--primary); opacity: 0.8; }
.name-cell { color: white; font-weight: 600; }
.price-cell { font-weight: 800; }

.cyber-badge { 
  padding: 6px 14px; 
  border-radius: 10px; 
  font-size: 0.75rem; 
  font-weight: 800; 
  text-transform: uppercase; 
  background: rgba(255, 255, 255, 0.05);
}

.cyber-badge.success { background: rgba(0, 255, 128, 0.1); color: #00ff80; }

.empty-table { text-align: center; padding: 4rem !important; color: var(--text-muted); }

@media (max-width: 1400px) {
  .dashboard-main { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .stats-grid { grid-template-columns: 1fr; }
  .text-neon-title { font-size: 2rem; }
}
</style>

