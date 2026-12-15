<script setup>
import BaseButton from '../components/BaseButton.vue'
import CartItem from '../components/CartItem.vue'
import OrderSummary from '../components/OrderSummary.vue'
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

    <OrderSummary :subtotal="cart.total" :shipping="cart.shipping" :total="cart.totalWithShipping" />

    <div class="buttons">
      <BaseButton red @click="cart.clear()">Vyprázdniť košík</BaseButton>
      <RouterLink to="/objednavka" class="btn">Pokračovať k objednávke</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}
</style>
