<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import BaseButton from '../components/BaseButton.vue'
import QuantityInput from '../components/QuantityInput.vue'
import { products } from '../data/products'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const route = useRoute()
const product = products.find((item) => item.id === Number(route.params.id))

const quantity = ref(1)
const added = ref(false)

function addToCart() {
  cart.addProduct(product, quantity.value)
  quantity.value = 1
  added.value = true
}
</script>

<template>
  <RouterLink to="/produkty">← Späť na produkty</RouterLink>

  <div v-if="product" class="detail">
    <img class="photo" :src="product.image" :alt="product.name" />

    <div>
      <p class="category">{{ product.category }}</p>
      <h1>{{ product.name }}</h1>
      <p>{{ product.description }}</p>
      <p>Na sklade: {{ product.stock }} ks</p>
      <p class="price">{{ product.price.toFixed(2) }} €</p>

      <div class="buy">
        <QuantityInput v-model="quantity" :max="product.stock" />
        <BaseButton @click="addToCart">Pridať do košíka</BaseButton>
      </div>

      <p v-if="added">✔ Produkt bol pridaný do košíka.</p>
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

.photo {
  width: 400px;
  max-width: 100%;
  object-fit: contain;
  background: white;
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

.buy {
  display: flex;
  align-items: center;
  gap: 15px;
}
</style>
