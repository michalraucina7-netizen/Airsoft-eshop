import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('cart')) || [])

  watch(
    items,
    () => {
      localStorage.setItem('cart', JSON.stringify(items.value))
    },
    { deep: true },
  )

  const count = computed(() => {
    let sum = 0
    for (const item of items.value) {
      sum = sum + item.quantity
    }
    return sum
  })

  const total = computed(() => {
    let sum = 0
    for (const item of items.value) {
      sum = sum + item.product.price * item.quantity
    }
    return sum
  })

  const shipping = computed(() => {
    if (total.value >= 100) {
      return 0
    }
    return 4.9
  })

  const totalWithShipping = computed(() => total.value + shipping.value)

  function addProduct(product, quantity = 1) {
    const item = items.value.find((item) => item.product.id === product.id)

    if (item) {
      item.quantity = Math.min(item.quantity + quantity, product.stock)
    } else {
      items.value.push({ product: product, quantity: quantity })
    }
  }

  function setQuantity(productId, quantity) {
    const item = items.value.find((item) => item.product.id === productId)
    item.quantity = quantity
  }

  function removeProduct(productId) {
    items.value = items.value.filter((item) => item.product.id !== productId)
  }

  function clear() {
    items.value = []
  }

  return { items, count, total, shipping, totalWithShipping, addProduct, setQuantity, removeProduct, clear }
})
