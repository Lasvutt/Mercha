import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        isSeller: localStorage.getItem('isSeller') === 'true',
        isUser: localStorage.getItem('isUser') === 'true'
    }),
    getters: {
        isAuthenticated: (state) => state.isSeller || state.isUser
    },
    actions: {
        sellerLogin(username, password) {
            if (username === 'admin' && password === 'admin') {
                this.isSeller = true
                localStorage.setItem('isSeller', 'true')
                return true
            }
            return false
        },
        userLogin(username, password) {
            // Simplified user login for demo purposes
            if (username && password) {
                this.isUser = true
                localStorage.setItem('isUser', 'true')
                return true
            }
            return false
        },
        logout() {
            this.isSeller = false
            this.isUser = false
            localStorage.removeItem('isSeller')
            localStorage.removeItem('isUser')
        }
    }
})
