<template>
  <div class="history-view container">
    <h1 class="text-gradient">Order History</h1>
    
    <div v-if="orderStore.orders.length === 0" class="empty-state">
      <p>No orders yet</p>
    </div>

    <div v-else class="grid">
      <div v-for="order in orderStore.orders" :key="order.id" class="card">
        <div class="flex-between">
          <span class="order-id">{{ order.id }}</span>
          <span class="status-badge">{{ order.status }}</span>
        </div>
        <p class="date">{{ new Date(order.date).toLocaleDateString() }}</p>
        
        <div class="items-preview">
          <p>{{ order.items.length }} Items</p>
        </div>

        <div class="flex-between footer">
          <span class="total">{{ formatPrice(order.total) }}</span>
          <router-link :to="'/invoice/' + order.id" class="btn btn-secondary btn-sm">View</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useOrderStore } from '../stores/orders'
const orderStore = useOrderStore()
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)
</script>

<style scoped>
.order-id { font-weight: 700; }
.status-badge { color: #00ff00; background: rgba(0,255,0,0.1); padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; }
.date { color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem; }
.items-preview { margin: 1rem 0; padding: 1rem 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
.total { font-weight: 700; color: var(--primary); }
.btn-sm { padding: 0.4rem 0.8rem; font-size: 0.9rem; }
.footer { margin-top: 1rem; }
</style>
