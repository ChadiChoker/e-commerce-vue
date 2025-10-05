import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    username: localStorage.getItem('username'),
    token: localStorage.getItem('token'),
  }),
  actions: {
    setUser(data) {
        this.username = data.name;
        localStorage.setItem('username', data.name);
    },
    setToken(token) {
      this.token = token;
      localStorage.setItem('token', token);
    },
  }
})