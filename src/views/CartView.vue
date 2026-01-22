<template>
  <div class="cart-view container">
    <h1 class="text-gradient">Your Cart</h1>

    <div v-if="cartStore.items.length === 0" class="empty-state">
      <i class="ri-shopping-cart-line"></i>
      <p>Cart is empty</p>
      <router-link to="/" class="btn btn-primary">Browse Games</router-link>
    </div>

    <div v-else class="cart-layout">
      <div class="cart-list">
        <div v-for="item in cartStore.items" :key="item.id" class="cart-item card">
          <img :src="item.image">
          <div class="item-info">
            <h3>{{ item.title }}</h3>
            <p>{{ formatPrice(item.price) }}</p>
          </div>
          <div class="actions">
            <span>x{{ item.quantity }}</span>
            <button @click="cartStore.removeFromCart(item.id)" class="btn-del">
              <i class="ri-delete-bin-line"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="cart-summary card">
        <h3>Summary</h3>
        <div class="row"><span>Subtotal</span><span>{{ formatPrice(cartStore.subtotal) }}</span></div>
        <div class="row"><span>Admin Fee</span><span>{{ formatPrice(cartStore.adminFee) }}</span></div>
        <hr>
        <div class="row total"><span>Total</span><span>{{ formatPrice(cartStore.total) }}</span></div>
        <router-link to="/checkout" class="btn btn-primary full-width">Checkout</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
const cartStore = useCartStore()
const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)
</script>

<style scoped>
.empty-state { text-align: center; margin-top: 5rem; color: var(--text-muted); }
.empty-state i { font-size: 4rem; opacity: 0.5; }
.cart-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; margin-top: 2rem; }
.cart-item { display: flex; align-items: center; gap: 1rem; }
.cart-item img { width: 80px; height: 80px; object-fit: cover; border-radius: 8px; }
.item-info { flex: 1; }
.actions { display: flex; align-items: center; gap: 1rem; }
.btn-del { background: none; border: none; color: var(--primary); cursor: pointer; font-size: 1.2rem; }
.cart-summary .row { display: flex; justify-content: space-between; margin-bottom: 1rem; }
.cart-summary hr { margin: 1rem 0; border: 0; border-top: 1px solid var(--border); }
.total { font-weight: 700; font-size: 1.2rem; color: var(--primary); }
.full-width { width: 100%; justify-content: center; }
@media (max-width: 768px) { .cart-layout { grid-template-columns: 1fr; } }
</style>
