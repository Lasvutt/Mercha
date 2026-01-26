import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import UserLayout from '../layouts/UserLayout.vue'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import CartView from '../views/CartView.vue'
// ... existing imports ...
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
            { path: 'login', component: LoginView },
            {
                path: 'cart',
                component: CartView,
                meta: { requiresUser: true }
            },
            { path: 'checkout', component: CheckoutView, meta: { requiresUser: true } },
            { path: 'payment', component: PaymentView, meta: { requiresUser: true } },
            { path: 'invoice/:id', component: InvoiceView, meta: { requiresUser: true } },
            {
                path: 'orders',
                component: OrderHistoryView,
                meta: { requiresUser: true }
            },

            {
                path: 'seller/dashboard',
                component: SellerDashboard,
                meta: { requiresSeller: true }
            },
            {
                path: 'seller/products',
                component: SellerProducts,
                meta: { requiresSeller: true }
            },
            {
                path: 'seller/products/add',
                component: SellerAddProduct,
                meta: { requiresSeller: true }
            },
            {
                path: 'seller/products/edit/:id',
                component: SellerAddProduct,
                meta: { requiresSeller: true }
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

    if (to.meta.requiresSeller && !authStore.isSeller) {
        next('/seller/login')
    } else if (to.meta.requiresUser && !authStore.isUser && !authStore.isSeller) {
        // If it requires user but no user/seller is logged in, go to login
        next('/login')
    } else {
        next()
    }
})

export default router
