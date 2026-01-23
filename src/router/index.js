import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import UserLayout from '../layouts/UserLayout.vue'
import HomeView from '../views/HomeView.vue'
import CartView from '../views/CartView.vue'
import CheckoutView from '../views/CheckoutView.vue'
import PaymentView from '../views/PaymentView.vue'
import InvoiceView from '../views/InvoiceView.vue'
import OrderHistoryView from '../views/OrderHistoryView.vue'

import SellerLogin from '../views/SellerLogin.vue'
import SellerDashboard from '../views/SellerDashboard.vue'
import SellerProducts from '../views/SellerProducts.vue'
import SellerAddProduct from '../views/SellerAddProduct.vue'

const routes = [
    {
        path: '/',
        component: UserLayout,
        children: [
            { path: '', component: HomeView },
            { path: 'cart', component: CartView },
            { path: 'checkout', component: CheckoutView },
            { path: 'payment', component: PaymentView },
            { path: 'invoice/:id', component: InvoiceView },
            { path: 'orders', component: OrderHistoryView },

            // Seller routes nested in UserLayout for Sidebar access, or could be separate
            // Requirement says "Seller can access dashboard", usually implies a separate area
            // but for simplicity we can keep the layout or use a new one. 
            // Let's reuse layout for Sidebar consistency but protect the routes.
            {
                path: 'seller/dashboard',
                component: SellerDashboard,
                meta: { requiresAuth: true }
            },
            {
                path: 'seller/products',
                component: SellerProducts,
                meta: { requiresAuth: true }
            },
            {
                path: 'seller/products/add',
                component: SellerAddProduct,
                meta: { requiresAuth: true }
            },
            {
                path: 'seller/products/edit/:id',
                component: SellerAddProduct,
                meta: { requiresAuth: true }
            }
        ]
    },
    {
        path: '/seller/login',
        component: SellerLogin
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next('/seller/login')
    } else {
        next()
    }
})

export default router
