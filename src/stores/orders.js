import { defineStore } from 'pinia'

export const useOrderStore = defineStore('orders', {
    state: () => ({
        orders: JSON.parse(localStorage.getItem('orders')) || []
    }),
    actions: {
        createOrder(data) {
            const order = {
                id: 'ORD-' + Date.now().toString().slice(-6),
                date: new Date().toISOString(),
                status: 'Success',
                ...data
            }
            this.orders.unshift(order)
            localStorage.setItem('orders', JSON.stringify(this.orders))
            return order
        }
    }
})
