<script setup>
const props = defineProps({
  modelValue: {
    type: Number,
    default: null,
  },
  title: {
    type: String,
    required: true,
  },
  products: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

function choose(productId) {
  if (props.modelValue === productId) {
    emit('update:modelValue', null)
  } else {
    emit('update:modelValue', productId)
  }
}
</script>

<template>
  <div class="card slot">
    <h3>{{ title }}</h3>

    <div class="options">
      <button
        v-for="product in products"
        :key="product.id"
        type="button"
        class="option"
        :class="{ selected: modelValue === product.id }"
        @click="choose(product.id)"
      >
        <img :src="product.image" :alt="product.name" />
        <span>{{ product.name }}</span>
        <strong>{{ product.price.toFixed(2) }} €</strong>
      </button>
    </div>
  </div>
</template>

<style scoped>
.slot {
  margin-bottom: 15px;
}

.slot h3 {
  margin-top: 0;
}

.options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  width: 160px;
  padding: 8px;
  font-size: 13px;
  background: white;
  border: 2px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
}

.option img {
  width: 100%;
  height: 90px;
  object-fit: contain;
}

.option.selected {
  border-color: #4b5d2a;
  background: #eef2e3;
}
</style>
