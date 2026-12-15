<script setup>
import BaseButton from '../components/BaseButton.vue'
import CartItem from '../components/CartItem.vue'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <h1>Košík</h1>

  <div v-if="cart.items.length === 0">
    <p>Košík je prázdny.</p>
    <RouterLink to="/produkty">Prejsť na produkty</RouterLink>
  </div>

  <div v-else class="card">
    <CartItem
      v-for="item in cart.items"
      :key="item.product.id"
      :item="item"
      @change-quantity="cart.setQuantity(item.product.id, $event)"
      @remove="cart.removeProduct(item.product.id)"
    />

    <p class="total">Spolu: {{ cart.total.toFixed(2) }} €</p>

    <BaseButton red @click="cart.clear()">Vyprázdniť košík</BaseButton>
  </div>
</template>

<style scoped>
.total {
  font-size: 22px;
  font-weight: bold;
  text-align: right;
}
</style>
