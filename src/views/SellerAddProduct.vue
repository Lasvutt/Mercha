<template>
  <div class="product-form-view container">
    <div class="header-section">
      <router-link to="/seller/products" class="back-link">
        <i class="ri-arrow-left-s-line"></i> <span>Kembali ke Katalog</span>
      </router-link>
      <h1 class="text-neon-title">{{ isEdit ? 'Modifikasi' : 'Inisialisasi' }} <span class="dim">Game</span></h1>
    </div>

    <div class="form-layout-cyber">
      <!-- Form Section -->
      <div class="glass-card form-card-cyber">
        <form @submit.prevent="save" class="cyber-form">
          <div class="form-block">
            <h3 class="block-title"><i class="ri-database-2-line"></i> Data Metadata</h3>
            <div class="form-group">
              <label>Judul Game</label>
              <div class="input-wrapper">
                <input v-model="form.title" placeholder="Contoh: Ownera Legacy" required>
                <div class="focus-line"></div>
              </div>
            </div>
            
            <div class="form-row-cyber">
              <div class="form-group">
                <label>Nilai Investasi (IDR)</label>
                <div class="input-wrapper">
                  <input v-model.number="form.price" type="number" placeholder="0" required>
                  <div class="focus-line"></div>
                </div>
              </div>
              <div class="form-group">
                <label>Sektor Kategori</label>
                <div class="input-wrapper">
                  <select v-model="form.category">
                    <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
                  </select>
                  <div class="focus-line"></div>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label>Deskripsi Metadata</label>
              <div class="input-wrapper">
                <textarea v-model="form.description" placeholder="Tuliskan spesifikasi mendalam tentang game ini..." rows="4"></textarea>
                <div class="focus-line"></div>
              </div>
            </div>
          </div>

          <div class="form-block">
            <h3 class="block-title"><i class="ri-shield-user-line"></i> Parameter Operasional</h3>
            <div class="form-row-cyber">
              <div class="form-group">
                <label>Kuantitas Stok</label>
                <div class="input-wrapper">
                  <input v-model.number="form.stock" type="number" placeholder="100">
                  <div class="focus-line"></div>
                </div>
              </div>
              <div class="form-group">
                <label>Rating Indeks (1-5)</label>
                <div class="input-wrapper">
                  <input v-model.number="form.rating" type="number" step="0.1" min="0" max="5">
                  <div class="focus-line"></div>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label>Link Visual Game (URL)</label>
              <div class="input-wrapper">
                <input v-model="form.image" placeholder="https://..." required>
                <div class="focus-line"></div>
              </div>
            </div>
          </div>

          <div class="form-actions-cyber">
            <button type="submit" class="btn-submit-cyber" :disabled="isLoading">
              <span v-if="!isLoading">{{ isEdit ? 'Sinkronisasi Perubahan' : 'Deploy Listing Baru' }}</span>
              <div v-else class="cyber-spinner-small"></div>
            </button>
          </div>
        </form>
      </div>

      <!-- Live Preview Section -->
      <div class="preview-panel">
        <h3 class="preview-title"><i class="ri-eye-line"></i> Visualisasi Real-time</h3>
        <div class="cyber-card-preview">
          <div class="preview-img-box">
            <img :src="form.image || 'https://images.unsplash.com/photo-1614680376593-902f74cc0d41?q=80&w=2070&auto=format&fit=crop'" :alt="form.title">
            <span class="preview-cat">{{ form.category }}</span>
          </div>
          <div class="preview-body">
            <h3 class="preview-name">{{ form.title || 'Judul Game Terdeteksi' }}</h3>
            <div class="preview-footer">
              <span class="preview-price">{{ formatPrice(form.price || 0) }}</span>
              <div class="preview-rating">
                <i class="ri-star-fill"></i> {{ form.rating || '0.0' }}
              </div>
            </div>
          </div>
          <div class="preview-scan-glow"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useProductStore } from '../stores/products'

const productStore = useProductStore()
const router = useRouter()
const route = useRoute()

const isEdit = computed(() => !!route.params.id)
const isLoading = ref(false)

const categories = ['Action', 'RPG', 'Adventure', 'Sports', 'Strategy', 'FPS', 'Simulation']

const form = ref({
  title: '',
  price: 0,
  category: 'Action',
  image: '',
  description: '',
  stock: 100,
  rating: 4.5
})

onMounted(() => {
  if (isEdit.value) {
    const product = productStore.products.find(p => p.id == route.params.id)
    if (product) {
      form.value = { ...product }
    } else {
      router.push('/seller/products')
    }
  }
})

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p)

const save = async () => {
  isLoading.value = true
  try {
    if (isEdit.value) {
      await productStore.updateProduct(route.params.id, form.value)
    } else {
      await productStore.addProduct(form.value)
    }
    router.push('/seller/products')
  } catch (err) {
    console.error(err)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.product-form-view { padding: 2rem 1.5rem 6rem; }

.header-section { margin-bottom: 4rem; }

.text-neon-title {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(90deg, #fff, var(--primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dim { opacity: 0.6; }

.back-link { 
  display: flex; 
  align-items: center; 
  gap: 0.5rem; 
  color: var(--text-muted); 
  text-decoration: none; 
  font-size: 0.9rem; 
  margin-bottom: 1.5rem; 
  transition: 0.3s; 
  font-weight: 600;
}
.back-link:hover { color: var(--primary); }

.form-layout-cyber { display: grid; grid-template-columns: 1.5fr 1fr; gap: 4rem; align-items: start; }

.form-card-cyber { padding: 3rem; border-radius: 40px; }

.block-title { 
  font-size: 1.2rem; 
  margin-bottom: 2.5rem; 
  display: flex; 
  align-items: center; 
  gap: 0.75rem; 
  color: var(--primary);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.form-block { margin-bottom: 4rem; }

.form-group { margin-bottom: 2rem; flex: 1; }
.form-group label { display: block; margin-bottom: 0.8rem; color: var(--text-muted); font-size: 0.85rem; font-weight: 600; }

.input-wrapper { position: relative; }

input, select, textarea {
  width: 100%; 
  padding: 1.1rem; 
  background: rgba(255, 255, 255, 0.03); 
  border: 1px solid rgba(255, 255, 255, 0.08); 
  border-radius: 15px; 
  color: white; 
  transition: 0.3s; 
  font-size: 1rem;
}

input:focus, select:focus, textarea:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.06);
  border-color: var(--primary);
}

.focus-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--primary);
  transition: 0.3s ease;
  transform: translateX(-50%);
}

input:focus + .focus-line, select:focus + .focus-line, textarea:focus + .focus-line { width: 100%; }

.form-row-cyber { display: flex; gap: 2rem; }

.btn-submit-cyber { 
  width: 100%; 
  height: 65px; 
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 1.2rem;
  font-weight: 800;
  cursor: pointer;
  transition: 0.4s;
  box-shadow: 0 5px 20px var(--primary-glow);
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-submit-cyber:hover:not(:disabled) {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px var(--primary-glow);
}

/* Preview */
.preview-title { font-size: 1.1rem; margin-bottom: 2rem; color: var(--text-muted); display: flex; align-items: center; gap: 0.5rem; }
.cyber-card-preview { 
  background: rgba(168, 85, 247, 0.05); 
  border: 1px solid var(--primary); 
  border-radius: 30px; 
  padding: 1.5rem; 
  position: relative;
  overflow: hidden;
}

.preview-img-box { height: 380px; border-radius: 20px; overflow: hidden; position: relative; margin-bottom: 1.5rem; }
.preview-img-box img { width: 100%; height: 100%; object-fit: cover; }
.preview-cat { position: absolute; top: 15px; left: 15px; background: var(--primary); color: white; padding: 4px 12px; border-radius: 8px; font-size: 0.7rem; font-weight: 800; text-transform: uppercase; }

.preview-name { font-size: 1.4rem; margin-bottom: 1.5rem; color: white; font-weight: 800; }
.preview-footer { display: flex; justify-content: space-between; align-items: center; }
.preview-price { color: var(--primary); font-weight: 800; font-size: 1.3rem; text-shadow: 0 0 10px var(--primary-glow); }
.preview-rating { display: flex; align-items: center; gap: 0.4rem; color: #fbbf24; font-weight: 800; }

.preview-scan-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: var(--primary);
  box-shadow: 0 0 20px var(--primary);
  opacity: 0.3;
  animation: scan-preview 4s ease-in-out infinite;
}

@keyframes scan-preview {
  0%, 100% { top: 0; }
  50% { top: 100%; }
}

.cyber-spinner-small {
  width: 28px;
  height: 28px;
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

@media (max-width: 1100px) {
  .form-layout-cyber { grid-template-columns: 1fr; gap: 3rem; }
  .preview-panel { order: -1; }
  .cyber-card-preview { max-width: 400px; margin: 0 auto; }
}

@media (max-width: 600px) {
  .form-row-cyber { flex-direction: column; gap: 0; }
  .form-card-cyber { padding: 2rem 1.5rem; }
}
</style>
