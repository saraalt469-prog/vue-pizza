<script setup>
import { ref, computed } from "vue";
import ProductCart from "@/components/ProductCart.vue";
import { pizzas } from "@/data/pizzas";

const categories = [
  { name: "Все", value: "all" },
  { name: "Мясные", value: "meat" },
  { name: "Вегетарианские", value: "vegetarian" },
  { name: "Гриль", value: "grill" },
  { name: "Острые", value: "spicy" },
];
const activeCategory = ref("all");

// Фильтрация пицц
const filteredPizzas = computed(() => {
  if (activeCategory.value === "all") {
    return pizzas;
  }
  return pizzas.filter((pizza) => pizza.category === activeCategory.value);
});

const sortType = ref("popular");

const sortOptions = [
  {
    value: "popular",
    name: "популярности",
  },
  {
    value: "price-asc",
    name: "возрастанию цены",
  },
  {
    value: "price-desc",
    name: "убыванию цены",
  },
  {
    value: "name",
    name: "алфавиту",
  },
];
const sortPizzas = (pizzasList) => {
  const sorted = [...pizzasList];

  if (sortType.value === "price-asc")
    return sorted.sort((a, b) => a.minPrice - b.minPrice);

  if (sortType.value === "price-desc")
    return sorted.sort((a, b) => b.minPrice - a.minPrice);
  if (sortType.value === "name")
    return sorted.sort((a, b) => a.name.localeCompare(b.name));
  return sorted;
};

const filteredAndSortedPizzas = computed(() => {
  let filtered;
  if (activeCategory.value === "all") {
    filtered = [...pizzas];
  } else {
    filtered = pizzas.filter(
      (pizza) => pizza.category === activeCategory.value,
    );
  }
  // сортируем
  return sortPizzas(filtered);
});
</script>

<template>
  <div class="filted">
    <div class="filter">
      <button
        v-for="cat in categories"
        :key="cat.value"
        class="filter__button"
        :class="{ active: activeCategory === cat.value }"
        @click="activeCategory = cat.value"
      >
        {{ cat.name }}
      </button>
    </div>

    <div class="sort">
      <p>Сортировка по:</p>
      <select class="sort__select" v-model="sortType">
        <option
          class="sort__select-option"
          v-for="opt in sortOptions"
          :key="opt.value"
          :value="opt.value"
        >
          {{ opt.name }}
        </option>
      </select>
    </div>
  </div>
  <div class="menu">
    <transition-group name="cart" tag="div" class="menu__card-wr">
      <ProductCart
        v-for="pizza in filteredAndSortedPizzas"
        :key="pizza.id"
        :pizza="pizza"
      />
    </transition-group>
  </div>
</template>

<style>
.menu__card-wr {
  display: grid;
  grid-template-columns: 300px 300px 300px;
  grid-row-gap: 20px;
  grid-column-gap: 50px;
  max-width: max-content;

  margin: 0 auto;
}
.filter__button {
  background-color: transparent;
  border: 2px solid #fe5f1e;
  color: white;
  border-radius: 30px;
  padding: 10px 30px;
  margin: 10px 5px;
}
.filter__button:hover {
  background-color: #69362270;
  transform: scale(1.1);
  transition: 0.2s;
}
.filter__button.active {
  background-color: #fe5f1e;
}
.filter {
  max-width: 1000px;
}
.filted {
  max-width: 1200px;
  margin: 30px auto;

  display: flex;
  align-items: center;
  justify-content: space-around;
}
.sort {
  display: flex;
  gap: 10px;
  align-items: center;
  color: white;
  background-color: rgba(245, 209, 179, 0.209);
  padding: 5px 10px;
  border-radius: 20px;
}
.sort__select {
  border: none;
  padding: 5px;
  background-color: transparent;
}
.sort__select-option {
  color: #fe5f1e;
  background-color: #fe5f1e;
}

.cart-enter-active,
.cart-leave-active {
  transition: all 0.5s ease;
}
.cart-enter-form {
  opacity: 0;
  transform: scale(0.8);
}
.cart-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
