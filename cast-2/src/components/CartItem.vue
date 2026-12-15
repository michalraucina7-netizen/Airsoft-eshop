<script setup>
import BaseButton from './BaseButton.vue'
import QuantityInput from './QuantityInput.vue'

defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['change-quantity', 'remove'])
</script>

<template>
  <div class="cart-item">
    <span class="icon">{{ item.product.icon }}</span>

    <div class="name">
      <strong>{{ item.product.name }}</strong>
      <div>{{ item.product.price.toFixed(2) }} € / ks</div>
    </div>

    <QuantityInput
      :model-value="item.quantity"
      :max="item.product.stock"
      @update:model-value="emit('change-quantity', $event)"
    />

    <strong class="line-total">{{ (item.product.price * item.quantity).toFixed(2) }} €</strong>

    <BaseButton red @click="emit('remove')">Odstrániť</BaseButton>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px 0;
  border-bottom: 1px solid #ddd;
}

.icon {
  font-size: 30px;
}

.name {
  flex: 1;
}

.line-total {
  width: 90px;
  text-align: right;
}
</style>
