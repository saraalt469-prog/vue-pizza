<script setup>
import { ref, computed } from "vue";
import { useCounterStore } from "../stores/counter";

const props = defineProps(["pizza"]);
const cart = useCounterStore();

const dough = ref("Тонкое");
const size = ref(26);

const price = computed(() => {
  const pizzaPrices = props.pizza.prices;
  if (!pizzaPrices) return 0;

  const doughKey = dough.value === "Тонкое" ? "thin" : "traditional";
  const key = `${doughKey}_${size.value}`;
  return pizzaPrices[key] || 0;
});

const key = computed(() => {
  return `${props.pizza.id}_${dough.value}_${size.value}`;
});

const count = computed(() => cart.getCount(key.value));

const addToCart = () => {
  cart.add({
    key: key.value,
    name: props.pizza.name,
    dough: dough.value,
    size: size.value,
    price: price.value,
    image: props.pizza.image,
  });
};
</script>

<template>
  <div class="pizza">
    <!-- картинка -->
    <img class="pizza__img" :src="pizza.image" alt="" />
    <p class="pizza__title">{{ pizza.name }}</p>
    <!-- Кнопки на тесто -->
    <div class="pizza__choice-wr">
      <div class="pizza__choice">
        <button
          v-for="d in ['Тонкое', 'Традиционное']"
          :key="d"
          class="pizza__dough"
          :class="{ active: dough === d }"
          @click="dough = d"
        >
          {{ d }}
        </button>
      </div>

      <!-- кнопки на диаметр -->
      <div class="pizza__choice">
        <button
          class="pizza__diameter"
          v-for="s in [26, 30, 40]"
          :key="s"
          :class="{ active: size === s }"
          @click="size = s"
        >
          {{ s }}см.
        </button>
      </div>
    </div>

    <div class="pizza__bottom">
      <p class="pizza__price">от {{ price }}руб.</p>
      <button
        class="pizza__btn-buy"
        @click="addToCart"
        :class="{ active: count > 0 }"
      >
        <span class="pizza__btn-buy-count" v-if="count > 0">{{ count }}</span>
        Добавить
      </button>
    </div>
  </div>
</template>

<style>
.pizza {
  background-color: white;
  max-width: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 20px;
  padding: 10px;
}
.pizza__img {
  max-width: 260px;
  margin: 0 auto;
}
.pizza__title {
  margin: 0 auto;
  font-weight: 800;
  font-size: 20px;
  letter-spacing: 0.01em;
  text-align: center;
  color: #000;
}
.pizza__choice-wr {
  display: flex;
  flex-direction: column;
}
.pizza__choice {
  display: flex;
  justify-content: space-around;
  background-color: #f3f3f3;
  gap: 5px;
  padding: 5px;
}
.pizza__dough {
  background-color: transparent;
  border-radius: 5px;
  padding: 5px 25px;
  border: none;
}
.pizza__dough:hover {
  background-color: rgba(128, 128, 128, 0.112);
}

.pizza__dough.active {
  background-color: white;
}
.pizza__diameter {
  border: none;
  padding: 5px 15px;
  background-color: transparent;
  border-radius: 5px;
}
.pizza__diameter:hover {
  background-color: rgba(128, 128, 128, 0.112);
}
.pizza__diameter.active {
  background-color: white;
}
.pizza__bottom {
  display: flex;
  justify-content: space-between;
  gap: 36px;
  margin: 10px 0;
  max-width: 240px;
}
.pizza__price {
  font-size: 15px;
  font-weight: 800;
}

.pizza__btn-buy {
  background-color: #fe5f1e;
  border: none;
  border-radius: 30px;
  padding: 10px 35px;
  color: white;
}
.pizza__btn-buy:hover {
  background-color: #b44316;
}
.pizza__btn-buy.active {
  background-color: white;
  color: #000;
  padding: 8.5px 35px;
  max-width: 150px;
  max-height: 37px;
  display: flex;
  gap: 3px;
}
.pizza__btn-buy-count {
  background-color: #fe5f1e;
  padding: 3px 6px;
  margin-left: 5px;
  border-radius: 50%;
  color: white;
}
</style>
