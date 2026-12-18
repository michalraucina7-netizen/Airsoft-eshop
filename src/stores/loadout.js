import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { products } from '../data/products'

export const useLoadoutStore = defineStore('loadout', () => {
  const selected = ref(JSON.parse(localStorage.getItem('loadout')) || {})

  watch(
    selected,
    () => {
      localStorage.setItem('loadout', JSON.stringify(selected.value))
    },
    { deep: true },
  )

  const selectedProducts = computed(() => {
    const result = []
    for (const category in selected.value) {
      const product = products.find((p) => p.id === selected.value[category])
      if (product) {
        result.push(product)
      }
    }
    return result
  })

  const total = computed(() => {
    let sum = 0
    for (const product of selectedProducts.value) {
      sum = sum + product.price
    }
    return sum
  })

  const hasProtection = computed(() => Boolean(selected.value['Ochrana']))

  function clear() {
    selected.value = {}
  }

  return { selected, selectedProducts, total, hasProtection, clear }
})
