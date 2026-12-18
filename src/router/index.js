import { createRouter, createWebHashHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
import CartView from '../views/CartView.vue'
import CheckoutView from '../views/CheckoutView.vue'
import OrdersView from '../views/OrdersView.vue'
import LoadoutView from '../views/LoadoutView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/produkty', component: ProductsView },
  { path: '/produkty/:id', component: ProductDetailView },
  { path: '/kosik', component: CartView },
  { path: '/objednavka', component: CheckoutView },
  { path: '/moje-objednavky', component: OrdersView },
  { path: '/loadout', component: LoadoutView },
  { path: '/:pathMatch(.*)*', component: NotFoundView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes,
})

export default router
