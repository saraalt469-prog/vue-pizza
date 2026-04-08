import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useCounterStore = defineStore("cart", {
  state: () => ({
    items: [], // корзина
  }),

  actions: {
    add(item) {
      //массив возвр 1 совпадение
      const same = this.items.find((i) => i.key === item.key);
      if (same) {
        same.quantity++;
      } else {
        this.items.push({ ...item, quantity: 1 });
      }
    },

    remove(key) {
      this.items = this.items.filter((i) => i.key !== key);
    },

    increment(key) {
      const item = this.items.find((i) => i.key === key);
      if (item) {
        item.quantity++;
      }
    },

    decrement(key) {
      const item = this.items.find((i) => i.key === key);
      if (item) {
        item.quantity--;
        if (item.quantity === 0) {
          this.remove(key);
        }
      }
    },
    getCount(key) {
      const item = this.items.find((i) => i.key === key);
      return item ? item.quantity : 0;
    },
  },

  getters: {
    getCount: (state) => (key) => {
      const item = state.items.find((i) => i.key === key);
      return item ? item.quantity : 0;
    },

    totalQuantity: (state) => {
      return state.items.reduce((sum, item) => sum + item.quantity, 0);
    },

    totalPrice: (state) => {
      return state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
    },
  },
});
