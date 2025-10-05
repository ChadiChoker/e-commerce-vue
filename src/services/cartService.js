import api from "./api";

export const cartService = {
    addToCart(cartData) {
        return api.post('/addToCart', cartData)
            .then(response => response.data)
            .catch(error => {
                console.error("Error adding cart:", error);
                throw error.response?.data || "Failed to add cart";
            });
    },

    getUserCart() {
        return api.get('/getUserCart')
            .then(response => response.data)
            .catch(error => {
                console.error("Error getting cart items:", error);
                throw error.response?.data || "Failed to get cart items";
            });
    }
    
};