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
        <router-link to="/cart" class="cart-btn" v-if="!authStore.isAuthenticated">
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
        <!-- Common / User Links -->
        <template v-if="!authStore.isAuthenticated">
          <router-link to="/" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-home-5-line"></i> Home
          </router-link>
          <router-link to="/cart" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-shopping-cart-2-line"></i> Cart
            <span v-if="cartStore.totalItems" class="badge">{{ cartStore.totalItems }}</span>
          </router-link>
          <router-link to="/orders" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-history-line"></i> History
          </router-link>
        </template>

        <!-- Seller Links -->
        <template v-else>
          <router-link to="/seller/dashboard" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-dashboard-3-line"></i> Dashboard
          </router-link>
          <router-link to="/seller/products" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-gamepad-line"></i> My Products
          </router-link>
          <router-link to="/" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-store-2-line"></i> View Store
          </router-link>
        </template>
      </div>

      <div class="nav-footer">
        <router-link v-if="!authStore.isAuthenticated" to="/seller/login" class="nav-item login-link" @click="toggleSidebar">
          <i class="ri-user-settings-line"></i> Seller Login
        </router-link>
        <button v-else @click="handleLogout" class="nav-item logout-btn">
          <i class="ri-logout-box-r-line"></i> Logout
        </button>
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
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'

const cartStore = useCartStore()
const authStore = useAuthStore()
const router = useRouter()
const isOpen = ref(false)

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}

const handleLogout = () => {
  authStore.logout()
  isOpen.value = false
  router.push('/')
}
</script>

<style scoped>
.app-layout { 
  display: flex; 
  flex-direction: column; 
  min-height: 100vh; 
  background: var(--bg-dark); 
}

/* Top Header */
.top-header {
  position: fixed; 
  top: 0; 
  left: 0; 
  width: 100%; 
  height: 70px;
  background: var(--bg-card); 
  border-bottom: 1px solid var(--border);
  display: flex; 
  align-items: center; 
  justify-content: space-between;
  padding: 0 1.5rem; 
  z-index: 50;
}
.brand-mobile { 
  display: flex; 
  align-items: center; 
  gap: 0.75rem; 
  color: white; 
}
.brand-mobile i { 
  font-size: 1.75rem; 
  color: var(--primary); 
}
.text-primary { color: var(--primary); }
.burger { 
  font-size: 1.5rem; 
  background: none; 
  border: none; 
  color: white; 
  cursor: pointer; 
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s;
}
.burger:hover { color: var(--primary); }

.cart-btn { 
  position: relative; 
  color: white; 
  font-size: 1.5rem; 
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
}
.cart-btn .badge {
  position: absolute; 
  top: -2px; 
  right: -5px; 
  background: var(--primary);
  color: white; 
  font-size: 0.7rem; 
  padding: 2px 5px; 
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}

/* Sidebar Drawer */
.sidebar {
  position: fixed; 
  top: 0; 
  left: 0; 
  width: 280px; 
  height: 100vh;
  background: var(--bg-sidebar); 
  border-right: 1px solid var(--border);
  padding: 1.5rem; 
  z-index: 100;
  transform: translateX(-100%); 
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex; 
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
}
.sidebar.open { transform: translateX(0); }

.sidebar-header { 
  margin-bottom: 2.5rem; 
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.brand { 
  display: flex; 
  align-items: center; 
  gap: 0.75rem; 
  color: white; 
}
.brand i { 
  font-size: 2rem; 
  color: var(--primary); 
}
.close-btn { 
  background: none; 
  border: none; 
  font-size: 1.75rem; 
  color: var(--text-muted); 
  cursor: pointer; 
  padding: 5px;
  display: flex;
  transition: 0.3s;
}
.close-btn:hover { color: var(--primary); }

.nav-links { 
  display: flex; 
  flex-direction: column; 
  gap: 0.75rem; 
  flex: 1;
}
.nav-item {
  display: flex; 
  align-items: center; 
  gap: 1rem; 
  padding: 0.9rem 1.25rem;
  color: var(--text-muted); 
  border-radius: 12px; 
  transition: all 0.3s ease;
  text-decoration: none; 
  border: none; 
  background: none; 
  width: 100%;
  font-size: 1rem; 
  cursor: pointer;
  text-align: left;
  border: 1px solid transparent;
}
.nav-item i { font-size: 1.25rem; }
.nav-item:hover {
  background: rgba(255, 42, 42, 0.05); 
  color: white;
  border-color: rgba(255, 42, 42, 0.2);
}
.nav-item.active {
  background: rgba(255, 42, 42, 0.1); 
  color: var(--primary);
  border-color: rgba(255, 42, 42, 0.3);
  font-weight: 600;
}

.badge { 
  margin-left: auto; 
  background: var(--primary); 
  color: white; 
  padding: 2px 10px; 
  border-radius: 20px; 
  font-size: 0.75rem; 
}

.nav-footer { 
  margin-top: 2rem; 
  padding-top: 1.5rem; 
  padding-bottom: 2rem; /* Enhanced space for taskbar */
  border-top: 1px solid var(--border); 
}

.login-link { margin-bottom: 0.5rem; }
.logout-btn { 
  color: #ff4d4d; 
  background: rgba(255, 77, 77, 0.05);
}
.logout-btn:hover { 
  background: #ff4d4d; 
  color: white; 
}

/* Overlay */
.overlay {
  position: fixed; 
  top: 0; 
  left: 0; 
  width: 100%; 
  height: 100vh;
  background: rgba(0,0,0,0.8); 
  backdrop-filter: blur(8px); 
  z-index: 90;
}

/* Main Content */
.main-content {
  margin-top: 70px; 
  padding: 2.5rem 1.5rem;
  width: 100%;
  flex: 1;
  max-width: 100vw;
  overflow-x: hidden;
}

/* Mobile Adjustments */
@media (max-width: 768px) {
  .top-header { padding: 0 1rem; }
  .main-content { padding: 1.5rem 1rem; }
  .sidebar { width: 85%; max-width: 320px; }
}

@media (max-width: 380px) {
  .brand-mobile h2 { font-size: 1.25rem; }
  .brand-mobile i { font-size: 1.5rem; }
}
</style>


