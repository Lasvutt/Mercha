<template>
  <div class="seller-products container">
    <div class="header-section flex-between">
      <div>
        <h1 class="text-neon-title">Katalog <span class="dim">Game</span></h1>
        <p class="subtitle">Kelola inventori transmisi dan detail metadata game Anda.</p>
      </div>
      <router-link to="/seller/products/add" class="btn-add-cyber">
        <i class="ri-add-line"></i> <span>Listing Baru</span>
      </router-link>
    </div>

    <div class="product-list-cyber">
      <div v-for="product in filteredProducts" :key="product.id" class="glass-card product-card-entry">
        <div class="entry-visual">
          <img :src="product.image" class="product-thumb">
          <div class="img-glow"></div>
        </div>
        
        <div class="entry-main">
          <div class="entry-header">
            <span class="cyber-chip">{{ product.category }}</span>
            <div class="product-id-tag">ID: {{ product.id }}</div>
          </div>
          <h3 class="product-name">{{ product.title }}</h3>
          <div class="entry-stats">
            <div class="stat"><i class="ri-money-dollar-circle-line"></i> {{ formatPrice(product.price) }}</div>
            <div class="stat"><i class="ri-stack-line"></i> {{ product.stock || 0 }} u</div>
            <div class="stat rating"><i class="ri-star-smile-line"></i> {{ product.rating || '0.0' }}</div>
          </div>
        </div>

        <div class="entry-actions">
          <button @click="editProduct(product.id)" class="btn-action edit" title="Edit Metadata">
            <i class="ri-quill-pen-line"></i>
          </button>
          <button @click="confirmDelete(product)" class="btn-action delete" title="Terminasi Listing">
            <i class="ri-delete-bin-4-line"></i>
          </button>
        </div>
      </div>

      <div v-if="filteredProducts.length === 0" class="empty-state-cyber glass-card">
        <i class="ri-radar-line"></i>
        <p>Tidak ada entitas yang cocok dengan kriteria pencarian.</p>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <transition name="modal">
      <div v-if="showDeleteModal" class="modal-overlay" @click="showDeleteModal = false">
        <div class="glass-card modal-card-cyber" @click.stop>
          <div class="modal-icon-del">
            <i class="ri-alert-line"></i>
          </div>
          <h3>Terminasi Listing?</h3>
          <p>Apakah Anda yakin ingin menghapus <strong>{{ productToDelete?.title }}</strong>? Data yang dihapus tidak dapat dipulihkan dari core.</p>
          <div class="modal-footer-cyber">
            <button @click="showDeleteModal = false" class="btn-cancel">Batalkan</button>
            <button @click="deleteProduct" class="btn-confirm-del">Konfirmasi Hapus</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'

const productStore = useProductStore()
const router = useRouter()

const searchQuery = ref('')
const showDeleteModal = ref(false)
const productToDelete = ref(null)

const filteredProducts = computed(() => {
  if (!searchQuery.value) return productStore.products
  return productStore.products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p)

const editProduct = (id) => {
  router.push(`/seller/products/edit/${id}`)
}

const confirmDelete = (product) => {
  productToDelete.value = product
  showDeleteModal.ref = true // Fixed: should be .value
  showDeleteModal.value = true
}

const deleteProduct = async () => {
  if (productToDelete.value) {
    await productStore.deleteProduct(productToDelete.value.id)
    showDeleteModal.value = false
    productToDelete.value = null
  }
}
</script>

<style scoped>
.seller-products { padding: 2rem 1.5rem 6rem; }

.text-neon-title {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(90deg, #fff, var(--primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dim { opacity: 0.6; }
.subtitle { color: var(--text-muted); margin-top: 0.5rem; font-size: 1rem; }

.btn-add-cyber {
  background: var(--primary);
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 12px;
  font-weight: 700;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: 0.3s;
  box-shadow: 0 0 15px var(--primary-glow);
}

.btn-add-cyber:hover { transform: translateY(-2px); box-shadow: 0 0 25px var(--primary-glow); }

.product-list-cyber {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 3rem;
}

.product-card-entry {
  display: flex;
  align-items: center;
  gap: 2.5rem;
  padding: 1.5rem;
  transition: 0.4s;
}

.product-card-entry:hover {
  transform: translateX(10px);
  border-color: var(--primary);
}

.entry-visual {
  position: relative;
  width: 100px;
  height: 100px;
  flex-shrink: 0;
}

.product-thumb {
  width: 100%;
  height: 100%;
  border-radius: 15px;
  object-fit: cover;
  position: relative;
  z-index: 1;
}

.img-glow {
  position: absolute;
  inset: -5px;
  background: var(--primary);
  filter: blur(15px);
  opacity: 0;
  transition: 0.3s;
}

.product-card-entry:hover .img-glow {
  opacity: 0.2;
}

.entry-main {
  flex: 1;
}

.entry-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.product-name {
  font-size: 1.3rem;
  font-weight: 800;
  color: white;
  margin: 0.5rem 0;
}

.product-id-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: var(--primary);
  opacity: 0.8;
}

.entry-stats {
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
}

.stat {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-muted);
}

.stat i {
  color: var(--primary);
}

.stat.rating {
  color: #fbbf24;
}

.entry-actions {
  display: flex;
  gap: 1rem;
}

/* Reusing existing badge/button styles */
.cyber-chip { 
  background: rgba(168, 85, 247, 0.1); 
  color: var(--primary); 
  padding: 5px 12px; 
  border-radius: 8px; 
  font-size: 0.75rem; 
  font-weight: 800;
  text-transform: uppercase;
}

.btn-action { width: 42px; height: 42px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.05); background: rgba(255, 255, 255, 0.02); color: var(--text-muted); cursor: pointer; transition: 0.3s; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
.btn-action.edit:hover { background: rgba(56, 189, 248, 0.1); color: #38bdf8; border-color: #38bdf8; }
.btn-action.delete:hover { background: rgba(239, 68, 68, 0.1); color: #ef4444; border-color: #ef4444; }

.empty-state-cyber { text-align: center; padding: 6rem !important; color: var(--text-muted); border-radius: 30px; }
.empty-state-cyber i { font-size: 4rem; opacity: 0.1; display: block; margin-bottom: 2rem; }

/* Modal */
.modal-overlay { position: fixed; inset: 0; background: rgba(15, 12, 41, 0.8); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 2rem; }
.modal-card-cyber { max-width: 450px; width: 100%; padding: 3rem; text-align: center; border-radius: 30px; border: 1px solid rgba(239, 68, 68, 0.2); }
.modal-icon-del { font-size: 3rem; color: #ef4444; margin-bottom: 1.5rem; }
.modal-card-cyber h3 { color: white; margin-bottom: 1rem; }
.modal-card-cyber p { color: var(--text-muted); line-height: 1.6; margin-bottom: 2.5rem; }
.modal-footer-cyber { display: flex; gap: 1.5rem; }
.btn-cancel { flex: 1; padding: 1rem; border-radius: 12px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); color: white; font-weight: 700; cursor: pointer; }
.btn-confirm-del { flex: 1.5; padding: 1rem; border-radius: 12px; background: #ef4444; border: none; color: white; font-weight: 700; cursor: pointer; box-shadow: 0 0 20px rgba(239, 68, 68, 0.2); }

.modal-enter-active, .modal-leave-active { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.9); }

@media (max-width: 768px) {
  .product-card-entry { flex-direction: column; align-items: stretch; gap: 1.5rem; }
  .entry-visual { width: 100%; height: 200px; }
  .entry-actions { justify-content: flex-end; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.05); }
  .entry-stats { flex-wrap: wrap; gap: 1rem; }
}
</style>

