<script setup>
import { ref } from 'vue'
import BaseButton from '../components/BaseButton.vue'
import LoadoutSlot from '../components/LoadoutSlot.vue'
import { products, categories } from '../data/products'
import { useLoadoutStore } from '../stores/loadout'
import { useCartStore } from '../stores/cart'

const loadout = useLoadoutStore()
const cart = useCartStore()

const added = ref(false)

function productsInCategory(category) {
  return products.filter((product) => product.category === category)
}

function addLoadoutToCart() {
  for (const product of loadout.selectedProducts) {
    cart.addProduct(product)
  }
  added.value = true
}
</script>

<template>
  <h1>Loadout Builder</h1>
  <p>Poskladaj si kompletnú výbavu na hru – z každej kategórie vyber jeden kus.</p>

  <div class="builder">
    <div class="slots">
      <LoadoutSlot
        v-for="category in categories"
        :key="category"
        v-model="loadout.selected[category]"
        :title="category"
        :products="productsInCategory(category)"
      />
    </div>

    <div class="card summary">
      <h2>Tvoj loadout</h2>

      <p v-if="loadout.selectedProducts.length === 0">Zatiaľ nič nie je vybrané.</p>

      <ul>
        <li v-for="product in loadout.selectedProducts" :key="product.id">
          {{ product.name }} – {{ product.price.toFixed(2) }} €
        </li>
      </ul>

      <p v-if="!loadout.hasProtection" class="warning">⚠ Bez okuliarov alebo masky ťa na hru nepustia!</p>

      <p class="total">Spolu: {{ loadout.total.toFixed(2) }} €</p>

      <BaseButton :disabled="loadout.selectedProducts.length === 0" @click="addLoadoutToCart">
        Pridať loadout do košíka
      </BaseButton>
      <BaseButton red @click="loadout.clear()">Vymazať</BaseButton>

      <p v-if="added">✔ Loadout bol pridaný do košíka.</p>
    </div>
  </div>
</template>

<style scoped>
.builder {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.slots {
  flex: 2;
}

.summary {
  position: sticky;
  top: 20px;
  flex: 1;
}

.summary .btn {
  margin: 5px 5px 0 0;
}

.warning {
  color: #b3362b;
  font-weight: bold;
}

.total {
  font-size: 22px;
  font-weight: bold;
}
</style>
