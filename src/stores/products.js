import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', {
    state: () => ({
        products: JSON.parse(localStorage.getItem('products')) || [
            { id: 1, title: 'Elden Ring', price: 599000, category: 'RPG', image: 'https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/phvVT0qZfcRms5qDAk0SI3CM.png' },
            { id: 2, title: 'God of War Ragnarök', price: 879000, category: 'Action', image: 'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png' },
            { id: 3, title: 'Cyberpunk 2077', price: 450000, category: 'Sci-Fi', image: 'https://image.api.playstation.com/vulcan/ap/rnd/202311/2717/3015a99e82110e53a817478052cc294bd88ea30206124578.jpg' },
            { id: 4, title: 'EA FC 24', price: 759000, category: 'Sports', image: 'https://image.api.playstation.com/vulcan/ap/rnd/202307/0615/1c52d439b1a5554308a096c5c7604a434c4890c008df483d.png' },
            { id: 5, title: 'Spider-Man 2', price: 1029000, category: 'Action', image: 'https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/60db8566-353d-4c29-847e-d3f3f021ad5e.png' }
        ]
    }),
    actions: {
        addProduct(product) {
            this.products.push({ ...product, id: Date.now() })
            this.save()
        },
        save() {
            localStorage.setItem('products', JSON.stringify(this.products))
        }
    }
})
