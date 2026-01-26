import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
    state: () => ({
        items: JSON.parse(localStorage.getItem('cart')) || []
    }),
    getters: {
        totalItems: (state) => state.items.reduce((acc, i) => acc + i.quantity, 0),
        subtotal: (state) => state.items.reduce((acc, i) => acc + (i.price * i.quantity), 0),
        adminFee: () => 5000,
        total() { return this.subtotal + this.adminFee }
    },
    actions: {
        addToCart(product) {
            const existing = this.items.find(i => i.id === product.id)
            if (existing) existing.quantity++
            else this.items.push({ ...product, quantity: 1 })
            this.save()
        },
        removeFromCart(id) {
            this.items = this.items.filter(i => i.id !== id)
            this.save()
        },
        updateQuantity(id, qty) {
            const item = this.items.find(i => i.id === id)
            if (item) {
                item.quantity = Math.max(1, qty)
                this.save()
            }
        },
        clearCart() {
            this.items = []
            this.save()
        },
        save() {
            localStorage.setItem('cart', JSON.stringify(this.items))
        }
    }
})
