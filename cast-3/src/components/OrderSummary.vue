<script setup>
defineProps({
  subtotal: {
    type: Number,
    required: true,
  },
  shipping: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <div class="summary">
    <p>Medzisúčet: {{ subtotal.toFixed(2) }} €</p>
    <p v-if="shipping === 0">Doprava: zadarmo</p>
    <p v-else>Doprava: {{ shipping.toFixed(2) }} €</p>
    <p class="total">Spolu: {{ total.toFixed(2) }} €</p>
  </div>
</template>

<style scoped>
.summary {
  text-align: right;
}

.summary p {
  margin: 5px 0;
}

.total {
  font-size: 22px;
  font-weight: bold;
}
</style>
