<template>
  <div class="login-view container center-content">
    <div class="card login-card">
      <h1 class="text-gradient text-center">Seller Portal</h1>
      <form @submit.prevent="login">
        <div class="form-group">
          <label>Username</label>
          <input v-model="username" placeholder="admin">
        </div>
        <div class="form-group">
          <label>Password</label>
          <input v-model="password" type="password" placeholder="admin">
        </div>
        <button type="submit" class="btn btn-primary full-width">Login</button>
        <p v-if="error" class="error">{{ error }}</p>
      </form>
      <router-link to="/" class="back-link">Back to Store</router-link>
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

const login = () => {
  if (authStore.login(username.value, password.value)) {
    router.push('/seller/dashboard')
  } else {
    error.value = 'Invalid credentials (admin/admin)'
  }
}
</script>

<style scoped>
.center-content { min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.login-card { width: 100%; max-width: 400px; }
.text-center { text-align: center; }
.form-group { margin-bottom: 1rem; }
.form-group label { display: block; margin-bottom: 0.5rem; }
.full-width { width: 100%; justify-content: center; }
.error { color: var(--primary); margin-top: 1rem; text-align: center; }
.back-link { display: block; text-align: center; margin-top: 1rem; color: var(--text-muted); font-size: 0.9rem; }
</style>
