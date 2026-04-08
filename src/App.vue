<script setup>
import { ref, computed } from "vue";
import { RouterLink, RouterView } from "vue-router";
import { useCounterStore } from "./stores/counter";
import svgHeader from "./components/svgHeader.vue";

const cart = useCounterStore();

const totalQuantity = computed(() => {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
});
const totalPrice = computed(() => {
  return cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

const activeCategory = ref("all");
</script>

<template>
  <header class="header">
    <div class="header__logo-wr">
      <img
        class="header__logo-img"
        src="../src/image/caf0b4810314710720ac1ff7c9c2c340.jpg"
        alt=""
      />
      <p class="header__logo-text">React pizza</p>
    </div>

    <RouterLink to="/basket" class="header__btn">
      <p class="header__btn-price">{{ totalPrice }} ₽</p>
      <div class="header__btn-strip"></div>
      <svgHeader />
      <span class="header__btn-count">{{ totalQuantity }}</span>
    </RouterLink>
  </header>

  <RouterView />
</template>

<style>
.header {
  display: flex;
  justify-content: space-between;
  background-color: #150803;
  align-items: center;
  padding: 20px 60px;
  border-radius: 0px 0px 50px 50px;
}
.header__btn-price {
  color: white;
  font-weight: 15px;
}
.header__btn-count {
  color: white;
  font-weight: 15px;
}
.header__btn-strip {
  background-color: white;
  width: 1px;
  height: 25px;
}
.header__btn {
  background-color: #fe5f1e;
  border: none;
  max-width: 150px;
  max-height: 50px;
  padding: 15px 23px;
  border-radius: 30px;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
}
.header__btn:hover {
  background-color: #943814;
}

.header__btn {
  color: #4b1c09;
}
.header__logo-img {
  max-width: 100px;
}
.header__logo-wr {
  display: flex;
  align-items: center;
}
.header__logo-text {
  font-family: "Great Vibes", cursive;
  font-weight: 400;
  font-style: normal;
  font-size: 40px;
  color: white;
}
</style>
