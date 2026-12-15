<script setup>
import { ref, computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import SearchInput from '../components/SearchInput.vue'
import { products, categories } from '../data/products'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const search = ref('')
const selectedCategory = ref('')
const sortBy = ref('name')

const filteredProducts = computed(() => {
  let result = products

  result = result.filter((product) => product.name.toLowerCase().includes(search.value.toLowerCase()))

  if (selectedCategory.value !== '') {
    result = result.filter((product) => product.category === selectedCategory.value)
  }

  result = [...result]
  if (sortBy.value === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy.value === 'cheap') {
    result.sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'expensive') {
    result.sort((a, b) => b.price - a.price)
  }

  return result
})
</script>

<template>
  <h1>Produkty</h1>

  <div class="toolbar">
    <SearchInput v-model="search" />

    <select v-model="sortBy">
      <option value="name">Podľa názvu</option>
      <option value="cheap">Od najlacnejšieho</option>
      <option value="expensive">Od najdrahšieho</option>
    </select>
  </div>

  <CategoryFilter v-model="selectedCategory" :categories="categories" />

  <p>Nájdených produktov: {{ filteredProducts.length }}</p>

  <div class="grid">
    <ProductCard
      v-for="product in filteredProducts"
      :key="product.id"
      :product="product"
      @add-to-cart="cart.addProduct($event)"
    />
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

select {
  padding: 8px;
  font-size: 15px;
}
</style>
