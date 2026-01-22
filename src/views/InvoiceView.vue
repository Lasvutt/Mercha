<template>
  <div class="invoice-view container">
    <div v-if="order" class="card invoice-card">
      <header class="invoice-header flex-between">
        <div>
          <h2 class="text-gradient">INVOICE</h2>
          <p class="text-muted">#{{ order.id }}</p>
        </div>
        <div class="status-badge">PAID</div>
      </header>
      
      <div class="customer-info grid">
        <div>
          <h4>Billed To</h4>
          <p><strong>{{ order.customer.name }}</strong></p>
          <p>{{ order.customer.email }}</p>
          <p>{{ order.customer.phone }}</p>
        </div>
        <div class="text-right">
          <h4>Date</h4>
          <p>{{ new Date(order.date).toLocaleDateString() }}</p>
        </div>
      </div>

      <table class="invoice-table">
        <thead>
          <tr>
            <th>Item</th><th>Qty</th><th class="text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in order.items" :key="item.id">
            <td>{{ item.title }}</td>
            <td>{{ item.quantity }}</td>
            <td class="text-right">{{ formatPrice(item.price * item.quantity) }}</td>
          </tr>
        </tbody>
      </table>

      <div class="totals text-right">
        <p>Subtotal: {{ formatPrice(order.total - 5000) }}</p>
        <p>Admin Fee: {{ formatPrice(5000) }}</p>
        <h3>Total: <span class="text-primary">{{ formatPrice(order.total) }}</span></h3>
      </div>

      <div class="actions center">
        <button @click="print" class="btn btn-secondary">Print</button>
        <router-link to="/" class="btn btn-primary">Back Home</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useOrderStore } from '../stores/orders'

const route = useRoute()
const orderStore = useOrderStore()
const order = computed(() => orderStore.orders.find(o => o.id === route.params.id))
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)
const print = () => window.print()
</script>

<style scoped>
.invoice-card { max-width: 800px; margin: 0 auto; }
.invoice-header { border-bottom: 2px dashed var(--border); padding-bottom: 2rem; margin-bottom: 2rem; }
.status-badge { color: #00ff00; border: 1px solid #00ff00; padding: 4px 12px; border-radius: 4px; }
.text-right { text-align: right; }
.invoice-table { width: 100%; border-collapse: collapse; margin: 2rem 0; }
.invoice-table th { text-align: left; padding: 1rem 0; border-bottom: 1px solid var(--border); color: var(--text-muted); }
.invoice-table td { padding: 1rem 0; border-bottom: 1px solid var(--border); }
.invoice-table .text-right { text-align: right; }
.totals { margin-bottom: 2rem; }
.actions { margin-top: 2rem; display: flex; gap: 1rem; justify-content: center; }
.text-primary { color: var(--primary); }
</style>
