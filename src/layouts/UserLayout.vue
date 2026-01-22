<template>
  <div class="app-layout">
    <!-- Top Header for Burger & Brand -->
    <header class="top-header">
      <button @click="toggleSidebar" class="btn-icon burger">
        <i class="ri-menu-line"></i>
      </button>
      <div class="brand-mobile">
        <i class="ri-gamepad-fill"></i>
        <h2>Game<span class="text-primary">Merch</span></h2>
      </div>
      <div class="header-actions">
        <router-link to="/cart" class="cart-btn">
          <i class="ri-shopping-cart-2-line"></i>
          <span v-if="cartStore.totalItems" class="badge">{{ cartStore.totalItems }}</span>
        </router-link>
      </div>
    </header>

    <!-- Sidebar Drawer -->
    <nav class="sidebar" :class="{ open: isOpen }">
      <div class="flex-between sidebar-header">
        <div class="brand">
          <i class="ri-gamepad-fill"></i>
          <h2>Game<span class="text-primary">Merch</span></h2>
        </div>
        <button @click="toggleSidebar" class="btn-icon close-btn">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <div class="nav-links">
        <router-link to="/" class="nav-item" active-class="active" @click="toggleSidebar">
          <i class="ri-home-5-line"></i> Home
        </router-link>
        <router-link to="/cart" class="nav-item" active-class="active" @click="toggleSidebar">
          <i class="ri-shopping-cart-2-line"></i> Cart
          <span v-if="cartStore.totalItems" class="badge">{{ cartStore.totalItems }}</span>
        </router-link>
        <router-link to="/orders" class="nav-item" active-class="active" @click="toggleSidebar">
          <i class="ri-history-line"></i> History
        </router-link>
      </div>

      <div class="nav-footer">
        <router-link to="/seller/login" class="nav-item" @click="toggleSidebar">
          <i class="ri-store-2-line"></i> Seller Login
        </router-link>
      </div>
    </nav>

    <!-- Overlay -->
    <div v-if="isOpen" class="overlay" @click="toggleSidebar"></div>

    <main class="main-content">
      <router-view></router-view>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const isOpen = ref(false)

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}
</script>

<style scoped>
.app-layout { display: block; min-height: 100vh; }

/* Top Header */
.top-header {
  position: fixed; top: 0; left: 0; width: 100%; height: 70px;
  background: var(--bg-card); border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 1.5rem; z-index: 50;
}
.brand-mobile { display: flex; align-items: center; gap: 0.5rem; color: white; }
.brand-mobile i { font-size: 1.5rem; color: var(--primary); }
.text-primary { color: var(--primary); }
.burger { font-size: 1.5rem; background: none; border: none; color: white; cursor: pointer; }

.cart-btn { position: relative; color: white; font-size: 1.5rem; }
.cart-btn .badge {
  position: absolute; top: -5px; right: -8px; background: var(--primary);
  color: white; font-size: 0.7rem; padding: 2px 6px; border-radius: 10px;
}

/* Sidebar Drawer */
.sidebar {
  position: fixed; top: 0; left: 0; width: 280px; height: 100vh;
  background: var(--bg-sidebar); border-right: 1px solid var(--border);
  padding: 1.5rem; z-index: 100;
  transform: translateX(-100%); transition: transform 0.3s ease;
  display: flex; flex-direction: column;
}
.sidebar.open { transform: translateX(0); }

.sidebar-header { margin-bottom: 2rem; }
.brand { display: flex; align-items: center; gap: 0.5rem; color: white; }
.brand i { font-size: 2rem; color: var(--primary); }
.close-btn { background: none; border: none; font-size: 1.5rem; color: var(--text-muted); cursor: pointer; }

.nav-links { display: flex; flex-direction: column; gap: 0.5rem; }
.nav-item {
  display: flex; align-items: center; gap: 1rem; padding: 0.85rem 1rem;
  color: var(--text-muted); border-radius: 8px; transition: 0.3s;
}
.nav-item:hover, .nav-item.active {
  background: rgba(255, 42, 42, 0.1); color: var(--primary);
}
.badge { margin-left: auto; background: var(--primary); color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; }
.nav-footer { margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border); }

/* Overlay */
.overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100vh;
  background: rgba(0,0,0,0.5); backdrop-filter: blur(2px); z-index: 90;
}

/* Main Content */
.main-content {
  margin-top: 70px; /* Header height */
  padding: 2rem;
  min-height: calc(100vh - 70px);
}
</style>
