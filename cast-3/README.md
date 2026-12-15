# Airsoft Arzenál

Školský projekt – e-shop s airsoftovým sortimentom (Vue.js 3, Composition API, Vue Router, Pinia, HTML 5, CSS 3).

## Spustenie

```bash
npm install
npm run dev
```

## Podstránky

- `/` – domov s odporúčanými produktmi
- `/produkty` – všetky produkty, hľadanie, filter kategórií, zoradenie
- `/produkty/:id` – detail produktu
- `/kosik` – košík
- `/objednavka` – formulár objednávky
- `/moje-objednavky` – odoslané objednávky

## Komponenty

- `ProductCard` – karta produktu (props + emit)
- `BaseButton` – tlačidlo (props + slot)
- `QuantityInput` – výber počtu kusov (v-model)
- `CartItem` – riadok v košíku (props + emit)
- `OrderSummary` – súhrn ceny
- `OrderCard` – karta objednávky
- `CategoryFilter` – filter kategórií (v-model)
- `SearchInput` – vyhľadávanie (v-model)
- `AppHeader`, `AppFooter` – hlavička a pätička

## Pinia store

- `cart.js` – košík, počet kusov, cena, doprava
- `orders.js` – odoslané objednávky

## GitHub Pages

V repozitári: Settings → Pages → Source: GitHub Actions. Stránka sa zverejní po každom pushi do vetvy `main`.
