<script setup>
const props = defineProps({
  modelValue: {
    type: Number,
    required: true,
  },
  max: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

function decrease() {
  if (props.modelValue > 1) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

function increase() {
  if (props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div class="quantity">
    <button type="button" :disabled="modelValue <= 1" @click="decrease">−</button>
    <span>{{ modelValue }}</span>
    <button type="button" :disabled="modelValue >= max" @click="increase">+</button>
  </div>
</template>

<style scoped>
.quantity {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.quantity button {
  width: 30px;
  height: 30px;
  font-size: 18px;
  cursor: pointer;
}

.quantity span {
  min-width: 20px;
  text-align: center;
}
</style>
