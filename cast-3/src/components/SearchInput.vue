<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <input
    type="text"
    class="search"
    placeholder="Hľadať produkt..."
    :value="modelValue"
    @input="emit('update:modelValue', $event.target.value)"
  />
</template>

<style scoped>
.search {
  width: 100%;
  max-width: 400px;
  padding: 8px;
  font-size: 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
</style>
