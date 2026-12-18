<script setup>
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const featuredProducts = products.filter((product) => product.featured === true)
</script>

<template>
  <section class="hero">
    <h1>Výbava na každú airsoftovú akciu</h1>
    <p>Zbrane, guličky, ochrana aj výstroj na jednom mieste.</p>
    <RouterLink to="/produkty" class="btn">Prezrieť produkty</RouterLink>
    <RouterLink to="/loadout" class="btn">Poskladať loadout</RouterLink>
  </section>

  <h2>Odporúčané produkty</h2>

  <div class="grid">
    <ProductCard
      v-for="product in featuredProducts"
      :key="product.id"
      :product="product"
      @add-to-cart="cart.addProduct($event)"
    />
  </div>
</template>

<style scoped>
.hero {
  margin-bottom: 30px;
  padding: 40px 30px;
  color: white;
  background: #4b5d2a;
  border-radius: 8px;
}

.hero .btn {
  display: inline-block;
  margin-right: 10px;
  background: #d9731a;
}
</style>
