<template>
  <div class="login-container">
    <div class="form-wrapper">
      <div class="form-background"></div>
      <div id="form-container" class="form-content">
        <h2 id="form-title" class="form-title">Login</h2>
        <form class="form-fields" @submit.prevent="login">
          <input class="input-field" v-model="email" placeholder="Email" type="text" />
          <p v-if="errors.email" class="error-message">{{ errors.email }}</p>
          
          <input class="input-field" v-model="password" placeholder="Password" type="password" />
          <p v-if="errors.password" class="error-message">{{ errors.password }}</p>
          
          <button class="submit-btn" type="submit">Login</button>
          <a class="forgot-password" href="#">Forgot Password?</a>
          <a class="new-account"  href="#" @click.prevent="GoToRegister">Register</a>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router'
import { authService } from '../services/authService';
import { useAuthStore } from '../stores/authStore';

export default {
  setup() {
    const email = ref('');
    const password = ref('');
    const errors = ref({});
    const router = useRouter();
    const authStore = useAuthStore();

    const validate = () => {
      errors.value = {};
      if (!email.value) errors.value.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) errors.value.email = "Invalid email format";
      if (!password.value) errors.value.password = "Password is required";
      return Object.keys(errors.value).length === 0;
    };

    const login = async () => {
      if (validate()) {
        try {
          const response = await authService.login({ 
            email: email.value,
            password: password.value,
          });
          authStore.setUser(response.data.user);
          const token = response.data.token;
          localStorage.setItem('token', token);

          console.log("Login successful");

          if (response.data.user.role === 'admin') {
            router.push('/admin-home');
          } else {
            router.push('/home');
          }

        } catch (error) {
          console.error("Login failed", error);
        }
      }
    };

    const GoToRegister = () =>  {
      router.push('/register');
    }

    return {
      email,
      password,
      errors,
      GoToRegister,
      login,
    }
  }
}
</script>

<style scoped>
.error-message {
  color: red;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

}

.form-wrapper {
  position: relative;
}

.form-background {
  position: absolute;
  top: -0.5rem;
  left: -0.5rem;
  right: -0.5rem;
  bottom: -0.5rem;
  border-radius: 0.5rem;
  background: linear-gradient(to right, #1c056d, #131a8a, #0705b0);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  animation: pulse-animation 1.5s infinite ease-in-out;
}

.form-content {
  position: relative;
  background-color: #ffffff;
  padding: 4rem;
  border-radius: 1rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  width: 20rem;
  z-index: 10;
  transition: transform 0.5s ease-in-out;
}

.form-title {
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 2.5rem;
  color: #4b5563;
}

.form-fields {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.input-field {
  width: 100%;
  height: 3rem;
  border: 1px solid #4b5563;
  padding: 0 0.75rem;
  border-radius: 0.5rem;
}

.submit-btn {
  width: 108.5%;
  height: 3rem;
  background-color: #3b82f6;
  color: white;
  font-weight: bold;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-btn:hover {
  background-color: #2563eb;
}

.forgot-password {
  text-align: center;
  color: #3b82f6;
  font-size: 0.875rem;
  text-decoration: none;
}

.forgot-password:hover {
  color: #1d4ed8;
}

.new-account {
  text-align: center;
  color: #3b82f6;
  font-size: 0.875rem;
  text-decoration: none;
}

@keyframes pulse-animation {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}
</style>

