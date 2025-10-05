import api from "./api";

export const orderService = {
    addOrder(orderData) {
        return api.post('/addOrder', orderData)
            .then(response => response.data)
            .catch(error => {
                console.error("Error adding order", error);
                throw error.response?.data || "Failed to create order";
            });
    },

    getUserOrders() {
        return api.get('/getOrders')
            .then(response => response.data)
            .catch(error => {
                console.error("Error getting orders:", error);
                throw error.response?.data || "Failed to get orders";
            });
    },

    getAllOrders() {
        return api.get('/getAllOrders')
            .then(response => {
                if (Array.isArray(response.data)) {
                    return response.data;
                }
                throw new Error('Expected data to be an array');
            })
            .catch(error => {
                console.error("Error fetching orders:", error);
                throw error.response?.data || "Failed to get orders";
            });
    }
    
   
};