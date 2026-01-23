<template>
  <div class="dashboard-view container">
    <div class="dashboard-header">
      <div>
        <h1 class="text-gradient">Seller Dashboard</h1>
        <p class="text-muted">Welcome back! Here's what's happening today.</p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="card stat-card">
        <div class="stat-icon">
          <i class="ri-money-dollar-circle-line"></i>
        </div>
        <div class="stat-info">
          <h3>Total Revenue</h3>
          <p class="value">{{ formatPrice(totalSales) }}</p>
        </div>
      </div>
      <div class="card stat-card">
        <div class="stat-icon blue">
          <i class="ri-shopping-bag-3-line"></i>
        </div>
        <div class="stat-info">
          <h3>Total Orders</h3>
          <p class="value">{{ orderStore.orders.length }}</p>
        </div>
      </div>
      <div class="card stat-card">
        <div class="stat-icon green">
          <i class="ri-gamepad-line"></i>
        </div>
        <div class="stat-info">
          <h3>Active Listings</h3>
          <p class="value">{{ productStore.products.length }}</p>
        </div>
      </div>
    </div>

    <div class="dashboard-main">
      <div class="card chart-card">
        <div class="flex-between">
          <h3>Sales Analytics</h3>
          <div class="chart-legend">
            <span class="dot"></span> Revenue (IDR)
          </div>
        </div>
        <div class="bar-chart">
          <div v-for="(val, day) in weeklySales" :key="day" class="bar-group">
            <div class="bar-wrapper">
              <div class="bar" :style="{ height: (val / maxSales * 100 || 5) + '%' }" :title="formatPrice(val)">
                <span class="tooltip">{{ formatPrice(val) }}</span>
              </div>
            </div>
            <span class="label">{{ day }}</span>
          </div>
        </div>
      </div>

      <div class="card recent-orders">
        <div class="flex-between mb-4">
          <h3>Recent Orders</h3>
          <router-link to="/seller/orders" class="view-all">View All</router-link>
        </div>
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orderStore.orders.slice(0, 5)" :key="order.id">
                <td class="id-font">#{{ order.id }}</td>
                <td>{{ order.customer.name }}</td>
                <td class="price-font">{{ formatPrice(order.total) }}</td>
                <td>
                  <span class="status-badge" :class="order.status.toLowerCase()">
                    {{ order.status }}
                  </span>
                </td>
              </tr>
              <tr v-if="orderStore.orders.length === 0">
                <td colspan="4" class="empty-table">No orders yet.</td>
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
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)

// Dynamic chart data based on orders
const weeklySales = computed(() => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const sales = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 }
  
  orderStore.orders.forEach(order => {
    const d = new Date(order.date).getDay() // 0=Sun, 1=Mon, ...
    const dayName = days[d === 0 ? 6 : d - 1] // Map Sun=6, Mon=0, ...
    sales[dayName] += order.total
  })
  
  return sales
})

const maxSales = computed(() => {
  const values = Object.values(weeklySales.value)
  return Math.max(...values, 1000000) // At least 1M for scale
})
</script>

<style scoped>
.dashboard-view { padding-bottom: 3rem; }
.dashboard-header { margin-bottom: 2.5rem; }

.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
.stat-card { display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem; }
.stat-icon { width: 60px; height: 60px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; background: rgba(255, 42, 42, 0.1); color: var(--primary); }
.stat-icon.blue { background: rgba(0, 123, 255, 0.1); color: #007bff; }
.stat-icon.green { background: rgba(40, 167, 69, 0.1); color: #28a745; }
.stat-info h3 { font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.25rem; }
.stat-info .value { font-size: 1.5rem; font-weight: 700; color: white; }

.dashboard-main { display: grid; grid-template-columns: 1.5fr 1fr; gap: 2rem; }

.chart-card { padding: 1.5rem; display: flex; flex-direction: column; }
.chart-legend { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: var(--text-muted); }
.dot { width: 8px; height: 8px; background: var(--primary); border-radius: 50%; }

.bar-chart { height: 300px; display: flex; align-items: flex-end; justify-content: space-between; gap: 0.5rem; margin-top: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 10px; }
.bar-group { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.75rem; height: 100%; transition: 0.3s; }
.bar-wrapper { flex: 1; width: 100%; display: flex; align-items: flex-end; justify-content: center; }
.bar { width: 80%; max-width: 40px; background: linear-gradient(to top, var(--primary), #4d0000); border-radius: 6px 6px 0 0; position: relative; cursor: pointer; transition: 0.3s; }
.bar:hover { filter: brightness(1.2); }
.bar .tooltip { position: absolute; top: -35px; left: 50%; transform: translateX(-50%); background: var(--bg-card); color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.7rem; border: 1px solid var(--border); opacity: 0; transition: 0.3s; pointer-events: none; white-space: nowrap; }
.bar:hover .tooltip { opacity: 1; top: -45px; }
.label { font-size: 0.8rem; color: var(--text-muted); }

.recent-orders { padding: 1.5rem; }
.view-all { font-size: 0.9rem; color: var(--primary); text-decoration: none; }
.table-responsive { width: 100%; overflow-x: auto; }
.table { width: 100%; border-collapse: collapse; }
.table th { text-align: left; padding: 1rem 0.5rem; color: var(--text-muted); font-size: 0.85rem; border-bottom: 1px solid var(--border); }
.table td { padding: 1rem 0.5rem; border-bottom: 1px solid var(--border); font-size: 0.9rem; vertical-align: middle; }
.id-font { font-family: monospace; font-weight: 600; color: var(--primary); }
.price-font { font-weight: 600; }
.status-badge { padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
.status-badge.success { background: rgba(40, 167, 69, 0.1); color: #28a745; }
.empty-table { text-align: center; padding: 2rem !important; color: var(--text-muted); }

@media (max-width: 1200px) {
  .dashboard-main { grid-template-columns: 1fr; }
}
@media (max-width: 576px) {
  .stats-grid { grid-template-columns: 1fr; }
  .bar { max-width: 25px; }
}
</style>

