<script setup>
defineProps({
  order: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="card order-card">
    <h2>Objednávka č. {{ order.id }}</h2>
    <p class="date">{{ order.date }}</p>

    <p>
      {{ order.customer.name }}, {{ order.customer.address }}<br />
      Doručenie: {{ order.customer.delivery }}
    </p>

    <table>
      <tbody>
        <tr v-for="item in order.items" :key="item.name">
          <td>{{ item.quantity }}×</td>
          <td>{{ item.name }}</td>
          <td class="right">{{ item.price.toFixed(2) }} €</td>
        </tr>
      </tbody>
    </table>

    <p class="total">Spolu: {{ order.total.toFixed(2) }} €</p>
  </div>
</template>

<style scoped>
.order-card {
  margin-bottom: 15px;
}

.date {
  color: #666;
}

table {
  width: 100%;
  border-collapse: collapse;
}

td {
  padding: 5px;
  border-bottom: 1px solid #ddd;
}

.right {
  text-align: right;
}

.total {
  font-weight: bold;
  text-align: right;
}
</style>
