<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-glow"></div>
      <div class="hero-content">
        <div class="brand-hero">
          <i class="ri-rocket-2-fill"></i>
          <h1>OWNERA</h1>
        </div>
        <p class="hero-subtitle">Pasar Digital Terenkripsi untuk Kebutuhan Game Anda</p>
        
        <div class="search-container">
          <div class="search-bar-wrapper glass">
            <i class="ri-search-eye-line search-icon"></i>
            <input 
              type="text" 
              v-model="searchQuery" 
              placeholder="Cari metadata game, voucher, atau skin..." 
              class="search-input"
            >
            <div class="search-hint">
              <span class="key-hint">CTRL</span> + <span class="key-hint">K</span>
            </div>
          </div>
          <div class="search-keywords">
            <span v-for="kw in keywords" :key="kw" class="keyword-tag glass-hover" @click="searchQuery = kw">{{ kw }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Section -->
    <section class="featured-section container">
      <div class="featured-grid">
        <div v-for="card in featuredCards" :key="card.title" class="feat-card" :style="{ backgroundImage: `url(${card.img})` }">
          <div class="feat-content">
            <div class="feat-header">
              <span class="feat-badge-new" :class="card.badgeType">{{ card.badge }}</span>
            </div>
            <div class="feat-footer glass">
              <img :src="card.logo" :alt="card.title" class="feat-logo-mini">
              <div class="feat-info">
                <h4>{{ card.title }}</h4>
                <p>Mulai dari Rp 10.000</p>
              </div>
              <button class="feat-action-btn"><i class="ri-arrow-right-up-line"></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust Banner -->
    <div class="trust-banner-wrapper container">
      <div class="trust-banner glass">
        <div class="trust-item"><i class="ri-shield-flash-line"></i> Profiler Aman</div>
        <div class="trust-item"><i class="ri-flashlight-line"></i> Transmisi Kilat</div>
        <div class="trust-item"><i class="ri-headphone-line"></i> Support 24/7</div>
      </div>
    </div>

    <!-- Main Content / Product Grid -->
    <section class="recommendation-section container">
      <div class="section-header">
        <h2 class="section-title">Trending <span class="dim">Sekarang</span></h2>
        <div class="header-line"></div>
      </div>
      
      <div v-if="productStore.isLoading" class="loading-state">
        <div class="cyber-loader"></div>
        <p>Menyelaraskan data...</p>
      </div>

      <div v-else-if="productStore.error" class="error-state">
        <p>{{ productStore.error }}</p>
        <button @click="productStore.fetchProducts" class="btn btn-primary">Ulangi Sinkronisasi</button>
      </div>

      <div v-else class="product-grid">
        <div v-for="product in filteredProducts" :key="product.id" class="product-item glass-card">
          <div class="card-image">
            <img :src="product.image || 'https://images.unsplash.com/photo-1614680376593-902f74cc0d41?q=80&w=2070&auto=format&fit=crop'" :alt="product.title">
            <div class="card-tag">{{ product.category }}</div>
          </div>
          
          <div class="card-content">
            <h3 class="card-title">{{ product.title }}</h3>
            
            <div class="card-bottom">
              <div class="card-price">
                <small>Investasi</small>
                <span>{{ formatPrice(product.price) }}</span>
              </div>
              <button @click="addToCart(product)" class="buy-btn" title="Tambahkan ke Vault">
                <i class="ri-shopping-bag-3-line"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="filteredProducts.length === 0 && !productStore.isLoading" class="empty-results glass-card">
        <i class="ri-radar-line"></i>
        <p>Tidak ada transmisi metadata yang ditemukan untuk kriteria Anda.</p>
      </div>
    </section>

    <!-- Toast Notification -->
    <transition name="toast">
      <div v-if="toastMessage" class="toast-neon">
        <i class="ri-notification-3-line"></i>
        <span>{{ toastMessage }}</span>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'

const productStore = useProductStore()
const cartStore = useCartStore()
const authStore = useAuthStore()
const router = useRouter()

const toastMessage = ref('')
const searchQuery = ref('')

const keywords = ['Valorant', 'Genshin', 'MLBB', 'Steam', 'Roblox']

const featuredCards = [
  { 
    title: 'VALORANT', 
    img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop', 
    logo: 'https://cdn-icons-png.flaticon.com/512/527/527995.png',
    badge: 'Trending',
    badgeType: 'hot',
  },
  { 
    title: 'ROBLOX', 
    img: 'https://images.unsplash.com/photo-1605898399783-a8c444f6c73f?q=80&w=2070&auto=format&fit=crop', 
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968353.png',
    badge: 'Promo',
    badgeType: 'promo',
  },
  { 
    title: 'GENSHIN', 
    img: 'https://images.unsplash.com/photo-1614680376593-902f74cc0d41?q=80&w=2070&auto=format&fit=crop', 
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968263.png',
    badge: 'Update',
    badgeType: 'special',
  },
  { 
    title: 'MLBB', 
    img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop', 
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968254.png',
    badge: 'Events',
    badgeType: 'special',
  }
]

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p)

const filteredProducts = computed(() => {
  if (!searchQuery.value) return productStore.products
  return productStore.products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const addToCart = (p) => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  cartStore.addToCart(p)
  showToast(`${p.title} ditambahkan ke Vault!`)
}

const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}

onMounted(() => {
  productStore.fetchProducts()
})
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  color: #fff;
  padding-bottom: 6rem;
  background: #0f0c29;
}

/* Hero Section */
.hero-section {
  position: relative;
  padding: 4rem 1.5rem 3rem;
  overflow: hidden;
  text-align: center;
}

.hero-glow {
  position: absolute;
  top: -20%;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 150%;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%);
  z-index: 0;
}

.hero-content { position: relative; z-index: 10; max-width: 900px; margin: 0 auto; }

.brand-hero { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-bottom: 1.5rem; }
.brand-hero i { font-size: 3rem; color: var(--primary); filter: drop-shadow(0 0 10px var(--primary)); }
.brand-hero h1 { font-size: 3.5rem; font-weight: 900; letter-spacing: -2px; margin: 0; }
.brand-hero .dim { opacity: 0.4; font-weight: 400; }

.hero-subtitle { font-size: 1.25rem; color: var(--text-muted); margin-bottom: 4rem; font-weight: 600; letter-spacing: 1px; }

.search-bar-wrapper {
  max-width: 750px;
  margin: 0 auto;
  border-radius: 25px;
  display: flex;
  align-items: center;
  padding: 1rem 2rem;
  transition: 0.4s;
}

.search-bar-wrapper:focus-within {
  background: rgba(255, 255, 255, 0.06);
  border-color: var(--primary);
  box-shadow: 0 0 40px rgba(168, 85, 247, 0.2);
}

.search-icon { font-size: 1.75rem; color: var(--primary); margin-right: 1.25rem; }
.search-input { border: none; background: transparent; width: 100%; font-size: 1.3rem; color: #fff; padding: 0.5rem 0; outline: none; }
.search-input::placeholder { color: rgba(255,255,255,0.3); }

.search-hint { display: flex; gap: 6px; opacity: 0.4; margin-left: 1rem; }
.key-hint { font-size: 0.75rem; border: 1px solid rgba(255,255,255,0.3); padding: 3px 7px; border-radius: 6px; font-weight: 800; }

.search-keywords { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 2rem; justify-content: center; }
.keyword-tag { 
  padding: 8px 20px; 
  border-radius: 40px; 
  font-size: 0.9rem; 
  cursor: pointer; 
  transition: 0.3s; 
  border: 1px solid rgba(255,255,255,0.05); 
  background: rgba(255,255,255,0.02);
  color: var(--text-muted);
  font-weight: 600;
}
.keyword-tag:hover { color: white; background: rgba(168, 85, 247, 0.1); border-color: var(--primary); }

/* Featured */
.featured-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; margin-bottom: 4rem; }
.feat-card { height: 420px; border-radius: 35px; background-size: cover; background-position: center; position: relative; overflow: hidden; transition: 0.5s; cursor: pointer; border: 1px solid rgba(255,255,255,0.05); }
.feat-card:hover { transform: translateY(-10px); border-color: rgba(168, 85, 247, 0.4); box-shadow: 0 15px 30px rgba(0,0,0,0.4); }

.feat-content { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between; padding: 2rem; background: linear-gradient(180deg, rgba(0,0,0,0.2) 0%, transparent 40%, rgba(0,0,0,0.85) 100%); }

.feat-badge-new { align-self: flex-start; padding: 6px 14px; border-radius: 10px; font-size: 0.7rem; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; }
.feat-badge-new.hot { background: #f43f5e; box-shadow: 0 0 15px rgba(244, 63, 94, 0.3); }
.feat-badge-new.promo { background: #0ea5e9; box-shadow: 0 0 15px rgba(14, 165, 233, 0.3); }
.feat-badge-new.special { background: var(--primary); box-shadow: 0 0 15px var(--primary-glow); }

.feat-footer { padding: 1.25rem; border-radius: 24px; display: flex; align-items: center; gap: 1rem; border: 1px solid rgba(255,255,255,0.1); }
.feat-logo-mini { width: 44px; height: 44px; border-radius: 12px; }
.feat-info h4 { font-size: 1.1rem; margin: 0; font-weight: 800; color: white; }
.feat-info p { font-size: 0.8rem; margin: 2px 0 0; color: var(--text-muted); font-weight: 600; }
.feat-action-btn { margin-left: auto; width: 36px; height: 36px; border-radius: 50%; background: var(--primary); border: none; color: white; cursor: pointer; transition: 0.3s; }
.feat-action-btn:hover { transform: scale(1.1); }

/* Trust Banner */
.trust-banner-wrapper { margin-bottom: 6rem; }
.trust-banner { padding: 2rem; border-radius: 25px; display: flex; justify-content: space-around; flex-wrap: wrap; gap: 2rem; }
.trust-item { display: flex; align-items: center; gap: 1rem; font-size: 1rem; font-weight: 800; color: var(--text-muted); letter-spacing: 1px; text-transform: uppercase; }
.trust-item i { color: var(--primary); font-size: 1.5rem; filter: drop-shadow(0 0 5px var(--primary)); }

/* Product Grid Refined */
.recommendation-section { margin-top: 4rem; }
.section-header { margin-bottom: 4rem; display: flex; align-items: center; gap: 2.5rem; }
.section-title { font-size: 2.5rem; margin: 0; font-weight: 900; background: linear-gradient(90deg, #fff, var(--primary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.section-title .dim { font-weight: 400; opacity: 0.4; }
.header-line { flex: 1; height: 1px; background: linear-gradient(90deg, var(--primary), transparent); opacity: 0.3; }

.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 3rem; }

.product-item {
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
  transition: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 35px;
  height: 100%;
  border: 1px solid rgba(255, 255, 255, 0.05);
  background: rgba(255, 255, 255, 0.02);
}

.product-item:hover {
  transform: translateY(-12px);
  border-color: var(--primary);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 25px var(--primary-glow);
  background: rgba(255, 255, 255, 0.04);
}

.card-image {
  height: 240px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.05), rgba(15, 12, 41, 0.6));
}

.card-image img { 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
  transition: 0.8s ease;
}

.product-item:hover .card-image img { transform: scale(1.1); }

.card-tag {
  position: absolute;
  top: 1.25rem;
  left: 1.25rem;
  background: rgba(15, 12, 41, 0.85);
  backdrop-filter: blur(10px);
  padding: 6px 14px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--primary);
  border: 1px solid rgba(168, 85, 247, 0.3);
  z-index: 2;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

.card-content { padding: 2rem; flex: 1; display: flex; flex-direction: column; }

.card-title {
  font-size: 1.3rem;
  font-weight: 800;
  color: white;
  margin-bottom: 1.5rem;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 3.6rem;
}

.card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: auto;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.card-price small {
  display: block;
  font-size: 0.65rem;
  font-weight: 800;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 5px;
}

.card-price span {
  font-size: 1.5rem;
  font-weight: 900;
  color: white;
  text-shadow: 0 0 15px rgba(255, 255, 255, 0.1);
}

.buy-btn {
  width: 55px;
  height: 55px;
  border-radius: 20px;
  background: var(--primary);
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 20px var(--primary-glow);
}

.buy-btn:hover {
  transform: rotate(15deg) scale(1.1);
  box-shadow: 0 0 35px var(--primary-glow);
  background: #c084fc;
}

.empty-results { padding: 6rem 2rem; text-align: center; color: var(--text-muted); border-radius: 35px; }
.empty-results i { font-size: 4rem; opacity: 0.1; display: block; margin-bottom: 2rem; }

/* Styles for loading and Toast are kept consistent */
.cyber-loader {
  width: 50px;
  height: 50px;
  border: 3px solid rgba(168, 85, 247, 0.1);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1.5rem;
}

@keyframes spin { to { transform: rotate(360deg); } }

.toast-neon {
  position: fixed; bottom: 2rem; right: 2rem;
  background: var(--primary);
  color: white; padding: 1.25rem 2rem; border-radius: 20px;
  display: flex; align-items: center; gap: 1rem;
  box-shadow: 0 10px 30px var(--primary-glow); z-index: 200;
  font-weight: 800;
}

.toast-enter-active, .toast-leave-active { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateX(50px) scale(0.9); }

@media (max-width: 1200px) {
  .featured-grid { grid-template-columns: repeat(2, 1fr); }
  .feat-card { height: 350px; }
  .product-grid { gap: 2rem; }
}

@media (max-width: 768px) {
  .brand-hero h1 { font-size: 2.5rem; }
  .hero-section { padding-top: 6rem; }
  .trust-banner { flex-direction: column; align-items: flex-start; }
  .product-grid { grid-template-columns: 1fr; max-width: 450px; margin: 0 auto; }
}
</style>
