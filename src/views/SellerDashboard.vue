<template>
  <div class="dashboard-view container">
    <div class="flex-between header">
      <h1>Seller Dashboard</h1>
      <button @click="logout" class="btn btn-secondary">Logout</button>
    </div>

    <div class="grid stats">
      <div class="card stat-card">
        <h3>Total Sales</h3>
        <p class="value">{{ formatPrice(totalSales) }}</p>
      </div>
      <div class="card stat-card">
        <h3>Orders</h3>
        <p class="value">{{ orderStore.orders.length }}</p>
      </div>
      <div class="card action-card">
        <router-link to="/seller/products" class="btn btn-primary full-height">
          <i class="ri-gamepad-line"></i> Manage Products
        </router-link>
      </div>
    </div>

    <div class="card chart-card">
      <h3>Sales Overview</h3>
      <div class="bar-chart">
        <div v-for="(h, i) in [40, 70, 45, 90, 60, 80, 50]" :key="i" class="bar" :style="{ height: h + '%' }"></div>
      </div>
      <div class="axis"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
    </div>

    <div class="card recent-orders">
      <h3>Recent Orders</h3>
      <table class="table">
        <thead><tr><th>ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="order in orderStore.orders.slice(0, 5)" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ order.customer.name }}</td>
            <td>{{ formatPrice(order.total) }}</td>
            <td class="status-success">{{ order.status }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '../stores/orders'
import { useAuthStore } from '../stores/auth'

const orderStore = useOrderStore()
const authStore = useAuthStore()
const router = useRouter()

const totalSales = computed(() => orderStore.orders.reduce((acc, o) => acc + o.total, 0))
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)
const logout = () => {
  authStore.logout()
  router.push('/seller/login')
}
</script>

<style scoped>
.header { margin-bottom: 2rem; }
.value { font-size: 2rem; font-weight: 700; color: var(--primary); }
.full-height { width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; text-align: center; font-size: 1.2rem; }
.bar-chart { height: 200px; display: flex; align-items: flex-end; gap: 1rem; margin-top: 1rem; border-bottom: 1px solid var(--border); padding-bottom: 10px; }
.bar { flex: 1; background: var(--primary); border-radius: 4px 4px 0 0; opacity: 0.8; transition: height 1s ease; }
.axis { display: flex; justify-content: space-between; margin-top: 0.5rem; color: var(--text-muted); font-size: 0.8rem; }
.table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
.table th, .table td { text-align: left; padding: 1rem 0; border-bottom: 1px solid var(--border); }
.status-success { color: #00ff00; }
</style>
