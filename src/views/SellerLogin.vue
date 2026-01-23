<template>
  <div class="login-page">
    <!-- Abstract Background Elements -->
    <div class="abstract-bg">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>

    <div class="login-container">
      <div class="login-card">
        <div class="card-header">
          <div class="logo-circle">
            <i class="ri-store-2-line"></i>
          </div>
          <h1 class="text-gradient">Seller Portal</h1>
          <p class="subtitle">Enter your credentials to manage your store</p>
        </div>

        <form @submit.prevent="login" class="login-form">
          <div class="form-group">
            <label>Username</label>
            <div class="input-wrapper">
              <i class="ri-user-line"></i>
              <input v-model="username" placeholder="Enter username" required>
            </div>
          </div>
          <div class="form-group">
            <label>Password</label>
            <div class="input-wrapper">
              <i class="ri-lock-line"></i>
              <input v-model="password" type="password" placeholder="Enter password" required>
            </div>
          </div>
          
          <button type="submit" class="btn btn-primary login-btn" :disabled="isLoading">
            <span v-if="!isLoading">Login to Dashboard</span>
            <span v-else class="loader"></span>
          </button>
          
          <p v-if="error" class="error-msg">
            <i class="ri-error-warning-line"></i> {{ error }}
          </p>
        </form>

        <router-link to="/" class="back-link">
          <i class="ri-arrow-left-line"></i> Back to Store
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
  
  // Simulate network delay for premium feel
  setTimeout(() => {
    if (authStore.login(username.value, password.value)) {
      router.push('/seller/dashboard')
    } else {
      error.value = 'Invalid credentials. Use admin/admin'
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
  background: #0a0a0a;
  padding: 1.5rem;
}

/* Abstract Background */
.abstract-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}
.blob {
  position: absolute;
  filter: blur(80px);
  border-radius: 50%;
  opacity: 0.15;
}
.blob-1 {
  width: 400px;
  height: 400px;
  background: var(--primary);
  top: -100px;
  right: -100px;
}
.blob-2 {
  width: 300px;
  height: 300px;
  background: #4d0000;
  bottom: -50px;
  left: -50px;
}
.blob-3 {
  width: 250px;
  height: 250px;
  background: var(--primary);
  top: 50%;
  left: 20%;
  transform: translate(-50%, -50%);
}

.login-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 450px;
}

.login-card {
  background: rgba(20, 20, 20, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 3rem 2.5rem;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}

.card-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.logo-circle {
  width: 60px;
  height: 60px;
  background: rgba(255, 42, 42, 0.1);
  color: var(--primary);
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: 0 auto 1.5rem;
  border: 1px solid rgba(255, 42, 42, 0.2);
}

.subtitle {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-top: 0.5rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrapper i {
  position: absolute;
  left: 1rem;
  color: var(--text-muted);
  font-size: 1.2rem;
}

.input-wrapper input {
  width: 100%;
  padding: 0.85rem 1rem 0.85rem 3rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  transition: 0.3s;
}

.input-wrapper input:focus {
  outline: none;
  border-color: var(--primary);
  background: rgba(255, 42, 42, 0.05);
  box-shadow: 0 0 0 4px rgba(255, 42, 42, 0.1);
}

.login-btn {
  height: 50px;
  justify-content: center;
  font-size: 1.1rem;
  font-weight: 700;
  margin-top: 1rem;
}

.error-msg {
  background: rgba(255, 77, 77, 0.1);
  color: #ff4d4d;
  padding: 0.75rem;
  border-radius: 10px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.back-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.9rem;
  transition: 0.3s;
}

.back-link:hover {
  color: var(--primary);
}

/* Loader */
.loader {
  width: 20px;
  height: 20px;
  border: 2px solid white;
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: rotation 1s linear infinite;
}

@keyframes rotation {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 576px) {
  .login-card { padding: 2rem 1.5rem; }
}
</style>

