<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '../components/BaseButton.vue'
import OrderSummary from '../components/OrderSummary.vue'
import { useCartStore } from '../stores/cart'
import { useOrdersStore } from '../stores/orders'

const cart = useCartStore()
const ordersStore = useOrdersStore()
const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  address: '',
  delivery: 'Kuriér',
  adult: false,
})

const errors = ref([])

function sendOrder() {
  errors.value = []

  if (form.name === '') {
    errors.value.push('Zadajte meno a priezvisko.')
  }
  if (!form.email.includes('@')) {
    errors.value.push('Zadajte platný e-mail.')
  }
  if (form.address === '') {
    errors.value.push('Zadajte adresu.')
  }
  if (form.adult === false) {
    errors.value.push('Musíte potvrdiť, že máte viac ako 18 rokov.')
  }

  if (errors.value.length > 0) {
    return
  }

  const orderItems = cart.items.map((item) => ({
    name: item.product.name,
    quantity: item.quantity,
    price: item.product.price * item.quantity,
  }))

  ordersStore.addOrder({ ...form }, orderItems, cart.totalWithShipping)
  cart.clear()
  router.push('/moje-objednavky')
}
</script>

<template>
  <h1>Objednávka</h1>

  <p v-if="cart.items.length === 0">Košík je prázdny, nie je čo objednať.</p>

  <div v-else class="checkout">
    <form class="card" @submit.prevent="sendOrder">
      <label>
        Meno a priezvisko
        <input v-model="form.name" type="text" />
      </label>

      <label>
        E-mail
        <input v-model="form.email" type="text" />
      </label>

      <label>
        Adresa
        <input v-model="form.address" type="text" />
      </label>

      <label>
        Doručenie
        <select v-model="form.delivery">
          <option>Kuriér</option>
          <option>Výdajné miesto</option>
          <option>Osobný odber</option>
        </select>
      </label>

      <label class="checkbox">
        <input v-model="form.adult" type="checkbox" />
        Potvrdzujem, že mám viac ako 18 rokov.
      </label>

      <ul v-if="errors.length > 0" class="errors">
        <li v-for="error in errors" :key="error">{{ error }}</li>
      </ul>

      <BaseButton type="submit">Odoslať objednávku</BaseButton>
    </form>

    <div class="card">
      <h2>Súhrn</h2>
      <p v-for="item in cart.items" :key="item.product.id">
        {{ item.quantity }}× {{ item.product.name }}
      </p>
      <OrderSummary :subtotal="cart.total" :shipping="cart.shipping" :total="cart.totalWithShipping" />
    </div>
  </div>
</template>

<style scoped>
.checkout {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.checkout > * {
  flex: 1;
}

label {
  display: block;
  margin-bottom: 12px;
  font-weight: bold;
}

label input,
label select {
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 8px;
  font-size: 15px;
}

.checkbox {
  font-weight: normal;
}

.checkbox input {
  display: inline;
  width: auto;
}

.errors {
  color: #b3362b;
}
</style>
