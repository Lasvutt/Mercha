import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', {
    state: () => ({
        products: [],
        isLoading: false,
        error: null
    }),
    actions: {
        async fetchProducts() {
            this.isLoading = true
            this.error = null
            try {
                const baseUrl = import.meta.env.VITE_API_BASE_URL
                if (!baseUrl) {
                    throw new Error('VITE_API_BASE_URL is not defined. Please restart your dev server.')
                }
                const url = `${baseUrl}/produklist/dapetproduk`
                console.log('Fetching from:', url)

                const response = await fetch(url)
                console.log('Response status:', response.status)

                if (!response.ok) throw new Error(`HTTP Error: ${response.status}`)

                const data = await response.json()
                console.log('Received data:', data)

                if (!Array.isArray(data)) {
                    throw new Error('API did not return an array')
                }

                // Map backend 'name' to frontend 'title'
                this.products = data.map(item => ({
                    ...item,
                    title: item.name
                }))
            } catch (err) {
                this.error = err.message
                console.error('Fetch detail error:', err)
            } finally {
                this.isLoading = false
            }
        },
        async addProduct(product) {
            this.isLoading = true
            try {
                const payload = {
                    name: product.title,
                    price: product.price,
                    description: product.description || `Description for ${product.title}`,
                    image: product.image,
                    category: product.category,
                    stock: product.stock || 100,
                    rating: product.rating || 5
                }

                const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/produklist/buatproduk`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                })

                if (!response.ok) throw new Error('Failed to create product')

                // Refresh list after adding
                await this.fetchProducts()
            } catch (err) {
                this.error = err.message
                console.error('Post error:', err)
                throw err
            } finally {
                this.isLoading = false
            }
        },
        async updateProduct(id, updatedProduct) {
            this.isLoading = true
            try {
                const index = this.products.findIndex(p => p.id === id)
                if (index !== -1) {
                    this.products[index] = { ...this.products[index], ...updatedProduct, name: updatedProduct.title }
                }
            } catch (err) {
                this.error = err.message
                throw err
            } finally {
                this.isLoading = false
            }
        },
        async deleteProduct(id) {
            this.isLoading = true
            try {
                this.products = this.products.filter(p => p.id !== id)
            } catch (err) {
                this.error = err.message
                throw err
            } finally {
                this.isLoading = false
            }
        }
    }
})

