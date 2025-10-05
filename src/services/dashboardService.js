import api from "./api";

export const dashboardService = {
    getTotalSales() {
        return api.get('/getTotalSales');
    },

    getSalesByMonth() {
        return api.get('/getSalesByMonth')
    }
}