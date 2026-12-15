<template>
  <header class="header">
    <RouterLink to="/" class="logo">🎯 Airsoft Arzenál</RouterLink>

    <nav>
      <RouterLink to="/">Domov</RouterLink>
      <RouterLink to="/produkty">Produkty</RouterLink>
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
</style>
