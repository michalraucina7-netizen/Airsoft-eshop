<script setup>
import { useRoute } from 'vue-router'
import { products } from '../data/products'

const route = useRoute()
const product = products.find((item) => item.id === Number(route.params.id))
</script>

<template>
  <RouterLink to="/produkty">← Späť na produkty</RouterLink>

  <div v-if="product" class="detail">
    <div class="icon">{{ product.icon }}</div>

    <div>
      <p class="category">{{ product.category }}</p>
      <h1>{{ product.name }}</h1>
      <p>{{ product.description }}</p>
      <p>Na sklade: {{ product.stock }} ks</p>
      <p class="price">{{ product.price.toFixed(2) }} €</p>
    </div>
  </div>

  <h1 v-else>Produkt sa nenašiel</h1>
</template>

<style scoped>
.detail {
  display: flex;
  gap: 30px;
  margin-top: 20px;
}

.icon {
  padding: 60px;
  font-size: 100px;
  background: #e3e6d6;
  border-radius: 8px;
}

.category {
  color: #666;
  text-transform: uppercase;
}

.price {
  font-size: 28px;
  font-weight: bold;
}
</style>
