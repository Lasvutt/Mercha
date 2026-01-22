import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        isAuthenticated: localStorage.getItem('isSeller') === 'true'
    }),
    actions: {
        login(username, password) {
            if (username === 'admin' && password === 'admin') {
                this.isAuthenticated = true
                localStorage.setItem('isSeller', 'true')
                return true
            }
            return false
        },
        logout() {
            this.isAuthenticated = false
            localStorage.removeItem('isSeller')
        }
    }
})
