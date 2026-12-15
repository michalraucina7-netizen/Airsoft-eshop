<script setup>
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
</script>

<template>
  <h1>Produkty</h1>

  <div class="grid">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </div>
</template>
