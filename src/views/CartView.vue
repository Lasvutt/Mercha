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
        <transition-group name="list">
          <div v-for="item in cartStore.items" :key="item.id" class="cart-item card">
            <img :src="item.image">
            <div class="item-info">
              <h3>{{ item.title }}</h3>
              <p class="item-category">{{ item.category }}</p>
              <p class="item-price">{{ formatPrice(item.price) }}</p>
            </div>
            <div class="actions">
              <div class="qty-control">
                <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)" class="btn-qty">-</button>
                <span>{{ item.quantity }}</span>
                <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)" class="btn-qty">+</button>
              </div>
              <button @click="cartStore.removeFromCart(item.id)" class="btn-del">
                <i class="ri-delete-bin-line"></i>
              </button>
            </div>
          </div>
        </transition-group>
      </div>

      <div class="summary-wrapper">
        <div class="cart-summary card sticky">
          <h3>Order Summary</h3>
          <div class="summary-details">
            <div class="row"><span>Subtotal</span><span>{{ formatPrice(cartStore.subtotal) }}</span></div>
            <div class="row"><span>Admin Fee</span><span>{{ formatPrice(cartStore.adminFee) }}</span></div>
            <div class="divider"></div>
            <div class="row total">
              <span>Total Amount</span>
              <span>{{ formatPrice(cartStore.total) }}</span>
            </div>
          </div>
          <router-link to="/checkout" class="btn btn-primary checkout-btn">
            Proceed to Checkout <i class="ri-arrow-right-line"></i>
          </router-link>
          <router-link to="/" class="continue-link">
            <i class="ri-arrow-left-line"></i> Continue Shopping
          </router-link>
        </div>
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
.cart-view { padding-bottom: 4rem; }
.empty-state { 
  text-align: center; 
  margin-top: 5rem; 
  color: var(--text-muted); 
  padding: 4rem 2rem; 
  background: var(--bg-card); 
  border-radius: 20px; 
  border: 1px dashed var(--border); 
}
.empty-state i { font-size: 5rem; opacity: 0.15; display: block; margin-bottom: 1.5rem; }

.cart-layout { 
  display: grid; 
  grid-template-columns: 1.6fr 1fr; 
  gap: 2.5rem; 
  margin-top: 2rem; 
  align-items: start; 
}

.cart-list { display: flex; flex-direction: column; gap: 1.25rem; }
.cart-item { 
  display: flex; 
  align-items: center; 
  gap: 1.5rem; 
  padding: 1.25rem; 
  transition: transform 0.3s ease, border-color 0.3s ease;
  border: 1px solid var(--border);
}
.cart-item:hover {
  border-color: rgba(255, 42, 42, 0.3);
  transform: translateY(-2px);
}

.cart-item img { 
  width: 110px; 
  height: 110px; 
  object-fit: cover; 
  border-radius: 12px; 
  background: var(--bg-dark);
}

.item-info { flex: 1; }
.item-info h3 { font-size: 1.15rem; margin-bottom: 0.4rem; color: white; }
.item-category { 
  display: inline-block;
  font-size: 0.75rem; 
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-muted); 
  padding: 3px 10px;
  border-radius: 6px;
  margin-bottom: 0.75rem; 
}
.item-price { color: var(--primary); font-weight: 700; font-size: 1.1rem; }

.actions { 
  display: flex; 
  flex-direction: column; 
  align-items: flex-end; 
  gap: 1.25rem; 
  justify-content: space-between;
  align-self: stretch;
}

.qty-control { 
  display: flex; 
  align-items: center; 
  gap: 0.5rem; 
  background: var(--bg-dark); 
  padding: 4px; 
  border-radius: 10px; 
  border: 1px solid var(--border); 
}
.btn-qty { 
  background: rgba(255, 255, 255, 0.03); 
  border: none; 
  color: white; 
  cursor: pointer; 
  font-size: 1rem; 
  width: 32px; 
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s;
}
.btn-qty:hover { background: var(--border); }
.qty-control span { 
  min-width: 30px; 
  text-align: center; 
  font-weight: 600; 
  font-size: 0.95rem;
}

.btn-del { 
  background: rgba(255, 77, 77, 0.1); 
  border: 1px solid transparent;
  color: #ff4d4d; 
  width: 38px; 
  height: 38px; 
  border-radius: 10px; 
  cursor: pointer; 
  transition: 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.btn-del:hover { 
  background: #ff4d4d; 
  color: white; 
  box-shadow: 0 4px 12px rgba(255, 77, 77, 0.3);
}

.summary-wrapper { position: relative; }
.sticky { position: sticky; top: 100px; }
.cart-summary { padding: 2rem; border-radius: 20px; }
.cart-summary h3 { margin-bottom: 1.75rem; font-size: 1.35rem; }
.summary-details .row { display: flex; justify-content: space-between; margin-bottom: 1.25rem; color: var(--text-muted); font-size: 1rem; }
.divider { height: 1px; background: var(--border); margin: 1.25rem 0; }
.total { color: white !important; font-weight: 700; font-size: 1.25rem; }
.total span:last-child { color: var(--primary); }

.checkout-btn { 
  width: 100%; 
  justify-content: center; 
  height: 55px; 
  font-size: 1.1rem; 
  margin-top: 1.5rem; 
  gap: 0.75rem; 
  font-weight: 700; 
  border-radius: 14px;
}
.continue-link { 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  gap: 0.5rem; 
  margin-top: 1.25rem; 
  color: var(--text-muted); 
  text-decoration: none; 
  font-size: 0.95rem; 
  transition: 0.3s; 
}
.continue-link:hover { color: var(--primary); }

/* Animations */
.list-enter-active, .list-leave-active { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateY(20px); }

@media (max-width: 992px) {
  .cart-layout { grid-template-columns: 1fr; }
  .sticky { position: static; }
}

@media (max-width: 576px) {
  .cart-item { flex-direction: column; align-items: stretch; gap: 1rem; }
  .cart-item img { width: 100%; height: 180px; }
  .actions { 
    flex-direction: row; 
    align-items: center; 
    height: auto;
    margin-top: 0.5rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
  }
}
</style>


