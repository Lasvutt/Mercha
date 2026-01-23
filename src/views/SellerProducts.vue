<template>
  <div class="seller-products container">
    <div class="flex-between header">
      <div>
        <h1 class="text-gradient">My Products</h1>
        <p class="text-muted">Manage your game inventory and details</p>
      </div>
      <router-link to="/seller/products/add" class="btn btn-primary">
        <i class="ri-add-line"></i> Add New Product
      </router-link>
    </div>

    <div class="card table-card">
      <div class="table-header">
        <div class="search-box">
          <i class="ri-search-line"></i>
          <input v-model="searchQuery" placeholder="Search products...">
        </div>
        <div class="table-actions">
          <span class="count">{{ filteredProducts.length }} Products found</span>
        </div>
      </div>

      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Product Details</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rating</th>
              <th class="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in filteredProducts" :key="product.id">
              <td>
                <div class="product-info">
                  <img :src="product.image" class="product-thumb">
                  <div>
                    <div class="product-name">{{ product.title }}</div>
                    <div class="product-id">ID: {{ product.id }}</div>
                  </div>
                </div>
              </td>
              <td>
                <span class="category-chip">{{ product.category }}</span>
              </td>
              <td class="price-cell">{{ formatPrice(product.price) }}</td>
              <td>{{ product.stock || 0 }}</td>
              <td>
                <div class="rating-cell">
                  <i class="ri-star-fill"></i> {{ product.rating || 'N/A' }}
                </div>
              </td>
              <td class="text-right">
                <div class="action-btns">
                  <button @click="editProduct(product.id)" class="btn-action edit" title="Edit">
                    <i class="ri-edit-line"></i>
                  </button>
                  <button @click="confirmDelete(product)" class="btn-action delete" title="Delete">
                    <i class="ri-delete-bin-line"></i>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredProducts.length === 0">
              <td colspan="6" class="empty-state">
                <i class="ri-search-2-line"></i>
                <p>No products match your search.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <transition name="fade">
      <div v-if="showDeleteModal" class="modal-overlay" @click="showDeleteModal = false">
        <div class="card modal-card" @click.stop>
          <h3>Delete Product?</h3>
          <p>Are you sure you want to delete <strong>{{ productToDelete?.title }}</strong>? This action cannot be undone.</p>
          <div class="modal-footer">
            <button @click="showDeleteModal = false" class="btn btn-secondary">Cancel</button>
            <button @click="deleteProduct" class="btn btn-primary">Yes, Delete</button>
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

const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(p)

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
.seller-products { padding-bottom: 3rem; }
.header { margin-bottom: 2rem; }

.table-card { padding: 1.5rem; overflow: hidden; }
.table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; gap: 1rem; }

.search-box { position: relative; flex: 1; max-width: 400px; }
.search-box i { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
.search-box input { width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; background: var(--bg-dark); border: 1px solid var(--border); border-radius: 12px; color: white; transition: 0.3s; }
.search-box input:focus { border-color: var(--primary); outline: none; box-shadow: 0 0 0 3px rgba(255, 42, 42, 0.1); }

.count { color: var(--text-muted); font-size: 0.9rem; }

.table-responsive { overflow-x: auto; width: 100%; }
.table { width: 100%; border-collapse: collapse; }
.table th { text-align: left; padding: 1rem; font-size: 0.85rem; color: var(--text-muted); border-bottom: 2px solid var(--border); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
.table td { padding: 1.25rem 1rem; border-bottom: 1px solid var(--border); vertical-align: middle; }

.product-info { display: flex; align-items: center; gap: 1rem; }
.product-thumb { width: 48px; height: 48px; border-radius: 8px; object-fit: cover; border: 1px solid var(--border); }
.product-name { font-weight: 600; color: white; margin-bottom: 0.2rem; }
.product-id { font-size: 0.75rem; color: var(--text-muted); font-family: monospace; }

.category-chip { background: rgba(255, 255, 255, 0.05); padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; color: var(--text-muted); }
.price-cell { font-weight: 700; color: var(--primary); }
.rating-cell { display: flex; align-items: center; gap: 0.4rem; color: #ffca28; font-weight: 600; }

.text-right { text-align: right; }
.action-btns { display: flex; justify-content: flex-end; gap: 0.5rem; }
.btn-action { width: 36px; height: 36px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg-dark); color: var(--text-muted); cursor: pointer; transition: 0.3s; display: flex; align-items: center; justify-content: center; }
.btn-action.edit:hover { background: rgba(0, 123, 255, 0.1); color: #007bff; border-color: #007bff; }
.btn-action.delete:hover { background: rgba(255, 77, 77, 0.1); color: #ff4d4d; border-color: #ff4d4d; }

.empty-state { text-align: center; padding: 4rem !important; color: var(--text-muted); }
.empty-state i { font-size: 3rem; margin-bottom: 1rem; opacity: 0.3; display: block; }

/* Modal Styles */
.modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: rgba(0,0,0,0.8); backdrop-filter: blur(4px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; }
.modal-card { max-width: 400px; width: 100%; padding: 2rem; border: 1px solid var(--border); }
.modal-card h3 { margin-bottom: 1rem; font-size: 1.5rem; }
.modal-card p { color: var(--text-muted); margin-bottom: 2rem; line-height: 1.5; }
.modal-footer { display: flex; justify-content: flex-end; gap: 1rem; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 768px) {
  .table-header { flex-direction: column; align-items: stretch; }
  .search-box { max-width: none; }
}
</style>

