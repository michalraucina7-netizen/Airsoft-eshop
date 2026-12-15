import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([])

  function addOrder(customer, items, total) {
    const order = {
      id: orders.value.length + 1,
      date: new Date().toLocaleString('sk-SK'),
      customer: customer,
      items: items,
      total: total,
    }

    orders.value.push(order)
  }

  return { orders, addOrder }
})
