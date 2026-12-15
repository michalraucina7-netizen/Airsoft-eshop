<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['add-to-cart'])
</script>

<template>
  <div class="card product-card">
    <div class="icon">{{ product.icon }}</div>
    <h3>{{ product.name }}</h3>
    <p class="price">{{ product.price.toFixed(2) }} €</p>
    <RouterLink :to="'/produkty/' + product.id">Zobraziť detail</RouterLink>

    <BaseButton class="add" @click="emit('add-to-cart', product)">Do košíka</BaseButton>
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

.add {
  display: block;
  width: 100%;
  margin-top: 10px;
}
</style>
