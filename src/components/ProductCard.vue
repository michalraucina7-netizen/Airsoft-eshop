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
    <img class="photo" :src="product.image" :alt="product.name" />
    <h3>{{ product.name }}</h3>
    <p class="price">{{ product.price.toFixed(2) }} €</p>
    <RouterLink :to="'/produkty/' + product.id">Zobraziť detail</RouterLink>

    <BaseButton class="add" @click="emit('add-to-cart', product)">Do košíka</BaseButton>
  </div>
</template>

<style scoped>
.photo {
  width: 100%;
  height: 170px;
  object-fit: contain;
  background: white;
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
