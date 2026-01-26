<template>
  <div class="login-page">
    <div class="page-glow"></div>
    
    <div class="login-container">
      <div class="glass-card login-card">
        <div class="card-header">
          <div class="logo-box">
            <i class="ri-rocket-2-fill"></i>
          </div>
          <h1 class="text-neon-title">Terminal <span class="dim">Seller</span></h1>
          <p class="subtitle">Otorisasi diperlukan untuk akses protokol Ownera.</p>
        </div>

        <form @submit.prevent="login" class="login-form">
          <div class="form-group">
            <label><i class="ri-user-settings-line"></i> Identitas Admin</label>
            <div class="input-wrapper">
              <input v-model="username" placeholder="Masukkan username" required>
              <div class="input-focus-line"></div>
            </div>
          </div>
          <div class="form-group">
            <label><i class="ri-key-2-line"></i> Kode Akses</label>
            <div class="input-wrapper">
              <input v-model="password" type="password" placeholder="Masukkan password" required>
              <div class="input-focus-line"></div>
            </div>
          </div>
          
          <button type="submit" class="btn-login" :disabled="isLoading">
            <span v-if="!isLoading">Mulai Sesi</span>
            <div v-else class="cyber-spinner-mini"></div>
          </button>
          
          <p v-if="error" class="error-msg glass">
            <i class="ri-error-warning-line"></i> {{ error }}
          </p>
        </form>

        <router-link to="/" class="back-link">
          <i class="ri-arrow-left-s-line"></i> Kembali ke Galaksi Game
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const username = ref('')
const password = ref('')
const error = ref('')
const isLoading = ref(false)

const login = () => {
  isLoading.value = true
  error.value = ''
  
  setTimeout(() => {
    if (authStore.sellerLogin(username.value, password.value)) {
      router.push('/seller/dashboard')
    } else {
      error.value = 'Akses ditolak. Periksa kembali kredensial Anda.'
    }
    isLoading.value = false
  }, 1000)
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: #0f0c29;
  padding: 1.5rem;
}

.page-glow {
  position: absolute;
  width: 800px;
  height: 800px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%);
  z-index: 0;
}

.login-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 450px;
}

.login-card {
  padding: 4rem 3rem;
  border-radius: 40px;
}

.card-header {
  text-align: center;
  margin-bottom: 3rem;
}

.logo-box {
  width: 70px;
  height: 70px;
  background: rgba(168, 85, 247, 0.1);
  color: var(--primary);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  margin: 0 auto 2rem;
  border: 1px solid rgba(168, 85, 247, 0.2);
  box-shadow: 0 0 20px rgba(168, 85, 247, 0.2);
}

.text-neon-title {
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(90deg, #fff, var(--primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dim { opacity: 0.6; }
.subtitle { color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem; }

.login-form { display: flex; flex-direction: column; gap: 2rem; }

.form-group label { 
  display: flex; 
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.8rem; 
  font-size: 0.85rem;
  color: var(--text-muted); 
  font-weight: 600;
}

.input-wrapper { position: relative; }

input {
  width: 100%;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 1.1rem;
  border-radius: 12px;
  color: white;
  transition: 0.3s;
}

input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.06);
  border-color: var(--primary);
}

.input-focus-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--primary);
  transition: 0.3s ease;
  transform: translateX(-50%);
}

input:focus + .input-focus-line { width: 100%; }

.btn-login {
  height: 55px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: 800;
  cursor: pointer;
  transition: 0.4s;
  box-shadow: 0 4px 15px var(--primary-glow);
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px var(--primary-glow);
}

.btn-login:disabled { opacity: 0.6; cursor: not-allowed; }

.error-msg {
  background: rgba(255, 77, 77, 0.1);
  color: #ff4d4d;
  padding: 1rem;
  border-radius: 12px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border: 1px solid rgba(255, 77, 77, 0.2);
}

.back-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 3rem;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.9rem;
  transition: 0.3s;
}

.back-link:hover { color: white; }

.cyber-spinner-mini {
  width: 24px;
  height: 24px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

@media (max-width: 576px) {
  .login-card { padding: 3rem 2rem; }
}
</style>

