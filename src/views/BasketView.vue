<script setup>
import { useCounterStore } from "../stores/counter";
import { RouterLink, RouterView } from "vue-router";
import { computed } from "vue";
import BasketDelete from "@/components/BasketDelete.vue";
import quantityMinus from "@/components/quantityMinus.vue";
import quantityPlus from "@/components/quantityPlus.vue";

const cart = useCounterStore();

const total = computed(() => {
  return cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
});
</script>

<template>
  <div class="cart">
    <!-- Если корзина пуста -->

    <div class="cart__no-product" v-if="cart.items.length === 0">
      <p class="cart__no-product-title">Корзина пустая</p>
      <p class="cart__no-product-text">
        Вероятней всего, вы не заказывали ещё пиццу.<br />
        Для того, чтобы заказать пиццу, перейди на главную страницу.
      </p>

      <img class="cart__no-product-img" src="../image/shopping.png" alt="" />

      <Transition name="link" class="link-wr">
        <RouterLink to="/" class="link">Вернуться назад</RouterLink>
      </Transition>
    </div>
    <!-- ------------------------------------------------------------------------------ -->
    <div class="cart__product" v-else>
      <div class="cart__product-head-wr">
        <h2 class="cart__product-head-title">Корзина</h2>
        <button class="cart__product-head-btn" @click="cart.items = []">
          <BasketDelete />
          Очистить корзину
        </button>
      </div>
      <transition-group name="cart" tag="div">
        <div v-for="item in cart.items" :key="item.key" class="cart-item">
          <img :src="item.image" :alt="item.name" class="cart-item__image" />
          <div class="card-item__content-wr">
            <p class="card-item__name">{{ item.name }}</p>
            <p class="card-item__content">
              {{ item.dough }} тесто, {{ item.size }}см.
            </p>
          </div>

          <div class="cart-item__quantity">
            <button
              class="card-item__quantity-count"
              @click="cart.decrement(item.key)"
            >
              <quantityMinus />
            </button>
            <p class="card-item__quantity-count">{{ item.quantity }}</p>
            <button
              class="card-item__quantity-count"
              @click="cart.increment(item.key)"
            >
              <quantityPlus />
            </button>
          </div>

          <span class="card-item__price"
            >{{ item.price * item.quantity }}₽
          </span>
          <button class="card-item__remove-btn" @click="cart.remove(item.key)">
            ✕
          </button>
        </div>
      </transition-group>
      <div class="cart-item__bottom-wr">
        <div class="cart-item__bottom-link">
          <RouterLink to="/" class="cart-item__bottom-text">
            &lt; Вернуться назад</RouterLink
          >
        </div>
        <div class="cart-item__bottom">
          <p class="cart-item__bottom-price-text">
            Сумма заказа:
            <span class="cart-item__bottom-price">{{ total }} ₽</span>
          </p>
          <button class="cart__product-head-btn">Оплатить сейчас</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.cart__no-product {
  margin: 100px 0;
  display: flex;
  flex-direction: column;
}
.cart__no-product-title {
  color: white;
  font-weight: 700;
  font-size: 32px;
  letter-spacing: 0.01em;
  text-align: center;
}
.cart__no-product-text {
  color: white;
  font-weight: 400;
  font-size: 18px;
  line-height: 145%;
  letter-spacing: 0.01em;
  text-align: center;
  color: #777;
}
.cart__no-product-img {
  max-width: 300px;
  margin: 0 auto;
}
.link-wr {
  max-width: 210px;
  background-color: black;
  padding: 5px 49px;
  border-radius: 30px;
  margin: 50px auto;
}
.link-wr:hover {
  background-color: rgba(0, 0, 0, 0.46);
  transform: scale(1.1);
  transition: 0.5s;
}
.link {
  color: white;

  align-items: center;
}

.cart__product-head-title {
  margin: 20px;
  color: white;
}
.cart__product-head-wr {
  display: flex;
  margin: 10px auto 0 auto;
  max-width: 800px;
  justify-content: space-between;
  align-items: center;
}
.cart__product-head-btn {
  color: white;
  border: none;
  background-color: #fe5f1e;
  padding: 15px 23px;
  max-height: 50px;
  border-radius: 30px;
  display: flex;
  align-items: center;
  gap: 5px;
}
.cart__product {
  background-color: rgba(237, 225, 219, 0.639);
  border-radius: 30px;
  max-width: 800px;
  padding: 20px 50px;
  margin: 50px auto;
}
.cart-item {
  background-color: rgba(255, 230, 217, 0.501);
  padding: 20px 30px;
  margin: 5px 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
}

.cart-item__image {
  max-width: 100px;
}
.card-item__content-wr {
  display: flex;
  flex-direction: column;
}
.card-item__name {
  font-weight: 700;
}

.cart-item__quantity {
  display: flex;
  gap: 5px;
  align-items: center;
}
.card-item__quantity-count {
  background-color: transparent;
  border: none;
  font-size: 20px;
}
.card-item__content {
  color: #777;
}
.card-item__price {
  font-size: 20px;
}
.cart-item__bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}
.cart-item__bottom-link {
  background-color: transparent;
  padding: 5px 30px;
  border-radius: 30px;
  border: 2px solid gray;
  color: gray;
}
.cart-item__bottom-text {
  color: #777;
}
.cart-item__bottom-wr {
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
  align-items: center;
}
.cart-item__bottom-price {
  color: #fe5f1e;
  font-weight: 600;
}
.cart-item__bottom-price-text {
  color: black;
}
.card-item__remove-btn {
  background-color: transparent;
  border: 2px solid #777;
  padding: 5px 8px;
  border-radius: 50%;
  color: #777;
}

.link-enter-active,
.link-leave-active {
  transition: all 0.5s ease;
}
.link-enter-form {
  opacity: 0;
  transform: translateX(20px);
}
.link-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
