<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="card product-card">
    <div class="icon">{{ product.icon }}</div>
    <h3>{{ product.name }}</h3>
    <p class="price">{{ product.price.toFixed(2) }} €</p>
    <RouterLink :to="'/produkty/' + product.id">Zobraziť detail</RouterLink>
  </div>
</template>

<style scoped>
.icon {
  padding: 20px;
  font-size: 50px;
  text-align: center;
  background: #e3e6d6;
  border-radius: 6px;
}

h3 {
  font-size: 17px;
}

.price {
  font-size: 18px;
  font-weight: bold;
}
</style>
