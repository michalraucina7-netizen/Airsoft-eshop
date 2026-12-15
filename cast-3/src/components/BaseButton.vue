<script setup>
defineProps({
  type: {
    type: String,
    default: 'button',
  },
  red: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <button :type="type" class="btn" :class="{ 'btn-red': red }">
    <slot />
  </button>
</template>
