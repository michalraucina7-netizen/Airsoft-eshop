<script setup>
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <h1>Produkty</h1>

  <div class="grid">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @add-to-cart="cart.addProduct($event)"
    />
  </div>
</template>
