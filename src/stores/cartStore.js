import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
    state: () => ({
        cartCount: 0,
    }),
    actions: {
        addToCart() {
            this.cartCount++;
        },
        setCartCount(count) {
            this.cartCount = count;
        }
    }
});