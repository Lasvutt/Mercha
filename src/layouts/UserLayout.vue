<template>
  <div class="app-layout">
    <!-- Top Header for Burger & Brand -->
    <header class="top-header" :class="{ 'header-hidden': !isScrolled && $route.path === '/' }">
      <button @click="toggleSidebar" class="btn-icon burger">
        <i class="ri-menu-line"></i>
      </button>
      <div class="brand-mobile">
        <i class="ri-rocket-2-fill"></i>
        <h2>Own<span class="text-neon">era</span></h2>
      </div>
      <div class="header-actions">
        <router-link to="/cart" class="cart-btn" v-if="authStore.isUser || authStore.isSeller">
          <i class="ri-shopping-cart-2-line"></i>
          <span v-if="cartStore.totalItems" class="badge">{{ cartStore.totalItems }}</span>
        </router-link>
      </div>
    </header>

    <!-- Sidebar Drawer -->
    <nav class="sidebar" :class="{ open: isOpen }">
      <div class="flex-between sidebar-header">
        <div class="brand">
          <i class="ri-rocket-2-fill"></i>
          <h2>Own<span class="text-neon">era</span></h2>
        </div>
        <button @click="toggleSidebar" class="btn-icon close-btn">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <div class="nav-links">
        <!-- Common Links -->
        <router-link to="/" class="nav-item" exact-active-class="active" @click="toggleSidebar">
          <i class="ri-home-5-line"></i> Home
        </router-link>

        <!-- User / Seller access to Cart & History -->
        <template v-if="authStore.isUser || authStore.isSeller">
          <router-link to="/cart" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-shopping-cart-2-line"></i> Cart
            <span v-if="cartStore.totalItems" class="badge">{{ cartStore.totalItems }}</span>
          </router-link>
          <router-link to="/orders" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-history-line"></i> History
          </router-link>
        </template>

        <!-- Seller Only Links -->
        <template v-if="authStore.isSeller">
          <div class="nav-divider">PRO PANEL</div>
          <router-link to="/seller/dashboard" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-dashboard-3-line"></i> Dashboard
          </router-link>
          <router-link to="/seller/products" class="nav-item" exact-active-class="active" @click="toggleSidebar">
            <i class="ri-gamepad-line"></i> My Products
          </router-link>
        </template>
      </div>

      <div class="nav-footer">
        <router-link v-if="!authStore.isAuthenticated" to="/login" class="nav-item login-link" @click="toggleSidebar">
          <i class="ri-user-settings-line"></i> Login
        </router-link>
        <button v-else @click="handleLogout" class="nav-item logout-btn">
          <i class="ri-logout-box-r-line"></i> Logout
        </button>
      </div>
    </nav>

    <!-- Overlay -->
    <div v-if="isOpen" class="overlay" @click="toggleSidebar"></div>

    <main class="main-content" :class="{ 'no-margin': !isScrolled && $route.path === '/' }">
      <router-view></router-view>
    </main>

    <!-- Premium Futuristic Footer -->
    <footer v-if="$route.path !== '/login'" class="app-footer">
      <div class="footer-glow"></div>
      <div class="container footer-content">
        <div class="footer-brand">
          <div class="brand">
            <i class="ri-rocket-2-fill"></i>
            <h2>Own<span class="text-neon">era</span></h2>
          </div>
          <p>Pasar digital terenkripsi untuk kolektor dan pedagang aset game tingkat lanjut.</p>
          <div class="social-links">
            <a href="#"><i class="ri-discord-line"></i></a>
            <a href="#"><i class="ri-twitter-x-line"></i></a>
            <a href="#"><i class="ri-instagram-line"></i></a>
          </div>
        </div>

        <div class="footer-links-grid">
          <div class="link-group">
            <h4>Ekosistem</h4>
            <router-link to="/">Eksplorasi</router-link>
            <router-link to="/login">Login</router-link>
            <router-link to="/seller/login">Portal Seller</router-link>
          </div>
          <div class="link-group">
            <h4>Dukungan</h4>
            <a href="#">Pusat Bantuan</a>
            <a href="#">FAQ Transaksi</a>
            <a href="#">Lapor Bug</a>
          </div>
          <div class="link-group">
            <h4>Kebijakan</h4>
            <a href="#">Privasi</a>
            <a href="#">Syarat & Ketentuan</a>
            <a href="#">Kebijakan Pengembalian</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container flex-between">
          <p>© 2026 OWNERA PROTOCOL. All transmissions secured.</p>
          <div class="system-status">
            <span class="status-dot"></span>
            SYSTEM OPERATIONAL
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'

const cartStore = useCartStore()
const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()
const isOpen = ref(false)
const isScrolled = ref(false)

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}

const handleLogout = () => {
  authStore.logout()
  isOpen.value = false
  router.push('/')
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 100
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.app-layout { 
  display: flex; 
  flex-direction: column; 
  min-height: 100vh; 
  background: #0f0c29; 
}

/* Top Header */
.top-header {
  position: fixed; 
  top: 0; 
  left: 0; 
  width: 100%; 
  height: 70px;
  background: rgba(15, 12, 41, 0.7); 
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(168, 85, 247, 0.2);
  display: flex; 
  align-items: center; 
  justify-content: space-between;
  padding: 0 1.5rem; 
  z-index: 50;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.header-hidden {
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none;
}
.brand-mobile { 
  display: flex; 
  align-items: center; 
  gap: 0.75rem; 
  color: white; 
}
.brand-mobile i { 
  font-size: 1.75rem; 
  color: #a855f7; 
  filter: drop-shadow(0 0 8px rgba(168, 85, 247, 0.5));
}
.text-neon { color: #a855f7; text-shadow: 0 0 10px rgba(168, 85, 247, 0.5); }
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
  background: rgba(15, 12, 41, 0.9); 
  backdrop-filter: blur(20px);
  border-right: 1px solid rgba(168, 85, 247, 0.2);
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
  background: rgba(168, 85, 247, 0.05); 
  color: white;
  border-color: rgba(168, 85, 247, 0.2);
}
.nav-item.active {
  background: rgba(168, 85, 247, 0.1); 
  color: #a855f7;
  border-color: rgba(168, 85, 247, 0.3);
  font-weight: 600;
  box-shadow: inset 0 0 15px rgba(168, 85, 247, 0.1);
  font-weight: 600;
}

.nav-divider {
  padding: 1.5rem 1.25rem 0.5rem;
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--text-muted);
  letter-spacing: 2px;
  opacity: 0.5;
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
  width: 100%;
  flex: 1;
  max-width: 100vw;
  overflow-x: hidden;
  padding-bottom: 5rem;
  transition: margin-top 0.4s ease;
}

.main-content.no-margin {
  margin-top: 0;
}

/* Footer Styles */
.app-footer {
  position: relative;
  background: var(--bg-dark);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 8rem;
  overflow: hidden;
  margin-top: auto;
}

.footer-glow {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 200px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%);
  pointer-events: none;
}

.footer-content {
  display: grid;
  grid-template-columns: 1.5fr 2fr;
  gap: 6rem;
  padding-bottom: 6rem;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.footer-brand .brand {
  gap: 1rem;
}

.footer-brand .brand i {
  font-size: 2.5rem;
  color: var(--primary);
  filter: drop-shadow(0 0 10px var(--primary));
}

.footer-brand h2 {
  font-size: 2rem;
  font-weight: 900;
  letter-spacing: -1px;
}

.footer-brand p {
  color: var(--text-muted);
  line-height: 1.8;
  font-size: 1rem;
  max-width: 400px;
}

.social-links {
  display: flex;
  gap: 1.5rem;
  margin-top: 1rem;
}

.social-links a {
  width: 45px;
  height: 45px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: 0.3s;
}

.social-links a:hover {
  background: var(--primary);
  transform: translateY(-5px);
  box-shadow: 0 5px 15px var(--primary-glow);
}

.footer-links-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
}

.link-group h4 {
  color: white;
  font-size: 0.9rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 2rem;
}

.link-group {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.link-group a {
  color: var(--text-muted);
  font-size: 0.95rem;
  font-weight: 600;
  transition: 0.3s;
}

.link-group a:hover {
  color: var(--primary);
  transform: translateX(5px);
}

.footer-bottom {
  padding: 2.5rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  background: rgba(0, 0, 0, 0.2);
}

.footer-bottom p {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.3);
  font-weight: 700;
}

.system-status {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.75rem;
  font-weight: 800;
  color: #00ff80;
  letter-spacing: 1.5px;
}

.status-dot {
  width: 8px;
  height: 8px;
  background: #00ff80;
  border-radius: 50%;
  box-shadow: 0 0 10px #00ff80;
  animation: pulse 2s infinite;
}

@media (max-width: 1024px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 4rem;
  }
}

@media (max-width: 768px) {
  .top-header { padding: 0 1rem; }
  .main-content { padding: 1.5rem 1rem 5rem; }
  .sidebar { width: 85%; max-width: 320px; }
  .footer-links-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 380px) {
  .brand-mobile h2 { font-size: 1.25rem; }
  .brand-mobile i { font-size: 1.5rem; }
  .footer-links-grid {
    grid-template-columns: 1fr;
  }
}
</style>


