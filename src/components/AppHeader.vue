<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <header class="header">
    <RouterLink to="/" class="logo">🎯 Airsoft Arzenál</RouterLink>

    <nav>
      <RouterLink to="/">Domov</RouterLink>
      <RouterLink to="/produkty">Produkty</RouterLink>
      <RouterLink to="/loadout">Loadout Builder</RouterLink>
      <RouterLink to="/moje-objednavky">Moje objednávky</RouterLink>
      <RouterLink to="/kosik">
        Košík
        <span v-if="cart.count > 0" class="badge">{{ cart.count }}</span>
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #1f2419;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

nav a {
  margin-left: 15px;
  color: #ccc;
  text-decoration: none;
}

nav a.router-link-exact-active {
  color: white;
  font-weight: bold;
}

.badge {
  padding: 2px 7px;
  font-size: 13px;
  color: white;
  background: #d9731a;
  border-radius: 10px;
}
</style>
