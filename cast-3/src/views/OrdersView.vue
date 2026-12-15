<script setup>
import OrderCard from '../components/OrderCard.vue'
import { useOrdersStore } from '../stores/orders'

const ordersStore = useOrdersStore()
</script>

<template>
  <h1>Moje objednávky</h1>

  <p v-if="ordersStore.orders.length === 0">Zatiaľ nemáte žiadne objednávky.</p>

  <OrderCard v-for="order in ordersStore.orders" :key="order.id" :order="order" />
</template>
