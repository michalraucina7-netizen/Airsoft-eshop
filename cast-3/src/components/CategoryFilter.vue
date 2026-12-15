<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  categories: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="filter">
    <button
      type="button"
      :class="{ active: modelValue === '' }"
      @click="emit('update:modelValue', '')"
    >
      Všetko
    </button>

    <button
      v-for="category in categories"
      :key="category"
      type="button"
      :class="{ active: modelValue === category }"
      @click="emit('update:modelValue', category)"
    >
      {{ category }}
    </button>
  </div>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

button {
  padding: 6px 12px;
  background: white;
  border: 1px solid #ccc;
  border-radius: 15px;
  cursor: pointer;
}

button.active {
  color: white;
  background: #4b5d2a;
  border-color: #4b5d2a;
}
</style>
