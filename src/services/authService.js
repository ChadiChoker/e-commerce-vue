import api from "./api";

export const authService = {
    register(userData) {
        return api.post('/register', userData);
    },

    login(credentials) {
        return api.post('/login', credentials);
    },

    getUsers() {
        return api.get('/getUsers');
    }
};