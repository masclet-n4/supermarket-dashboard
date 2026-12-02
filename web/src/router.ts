import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import TrendsPage from './pages/TrendsPage.vue'
import ProductsPage from './pages/ProductsPage.vue'
import ProductDetail from './pages/ProductDetail.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage },
    { path: '/tendencias', component: TrendsPage },
    { path: '/productos', component: ProductsPage },
    { path: '/producto/:id', component: ProductDetail, props: true },
  ],
})
