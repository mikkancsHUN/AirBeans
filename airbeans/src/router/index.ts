import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SignUpView from '../views/SignUpView.vue'
import LoginView from '../views/LoginView.vue'
import CartView from '../views/CartView.vue'
import CheckoutView from '../views/CheckoutView.vue'
import InfoView from '../views/InfoView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView 
},
  {
    path: '/signup',
    name: 'SignUp',
    component: SignUpView 
},
  {
    path: '/login',
    name: 'Login',
    component: LoginView 
},
  {
    path: '/cart',
    name: 'Cart',
    component: CartView 
},
  {
    path: '/checkout',
    name: 'Checkout',
    component: CheckoutView 
},
  {
    path: '/info',
    name: 'Info',
    component: InfoView 
},
  {
    path: '/about',
    name: 'About',
    component: AboutView 
},
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
