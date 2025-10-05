<template>
  <el-container class="layout-container" style="min-height: 100vh">
    <el-container>
      <el-header>
        <div class="header-content">
          <el-menu
            mode="horizontal"
            :default-active="activeMenu"
            class="menu"
            @select="handleMenuSelect"
          >
            <el-menu-item index="1">Home</el-menu-item>
            <el-menu-item index="2">Phones</el-menu-item>
            <el-menu-item index="3">My Orders</el-menu-item>
          </el-menu>

          <div class="toolbar">
            <el-badge :value="cartItems.items.length" class="cart-badge" v-if="cartItems.items.length > 0">
               <el-icon class="toolbar-icon" @click="openCart">
                   <ShoppingCart />
               </el-icon>
            </el-badge>
               <el-icon v-else class="toolbar-icon" @click="openCart">
                  <ShoppingCart />
               </el-icon>

            <el-dropdown>
              <el-icon class="toolbar-icon">
                <Setting />
              </el-icon>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="$router.push('/register')">Register Now</el-dropdown-item>
                  <el-dropdown-item @click="$router.push('/login')">Login</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>

            <span class="username">{{ username }}</span>
          </div>
        </div>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>

  <el-dialog 
    v-model="isCartModalVisible" 
    title="Your Cart" 
    width="70%" 
    class="cart-modal" 
    :close-on-click-modal="false"
    @before-close="closeModal"
  >
    <el-table :data="cartItems.items" stripe>
      <el-table-column prop="phoneName" label="Phone" />
      <el-table-column prop="color" label="Color" />
      <el-table-column prop="storageSize" label="Storage" />
      <el-table-column prop="quantity" label="Qty" />
      <el-table-column prop="price" label="Price" />
    </el-table>
    <template #footer>
      <div class="modal-footer">
        <span class="total-amount">Total: {{ cartItems.totalAmount }}$</span>
        <el-button type="primary" @click="proceedToCheckout">Proceed Checkout</el-button>
      </div>
    </template>
  </el-dialog>

  <el-dialog
    v-model="isCheckoutModalVisible"
    title="Checkout Information"
    width="50%"
    @before-close="closeCheckoutModal"
  >
    <el-form :model="checkoutForm" label-width="150px">
      <el-form-item label="Shipping Address">
        <el-input v-model="checkoutForm.shippingAddress" placeholder="Enter your shipping address"></el-input>
      </el-form-item>
      <el-form-item label="Shipping Method">
        <el-input v-model="checkoutForm.shippingMethod" placeholder="Enter shipping method"></el-input>
      </el-form-item>
      <el-form-item label="Payment Method">
        <el-input v-model="checkoutForm.paymentMethod" placeholder="Enter payment method"></el-input>
      </el-form-item>
      <el-form-item label="Phone">
        <el-input v-model="checkoutForm.phone" placeholder="Enter your phone number"></el-input>
      </el-form-item>
      <el-form-item label="Notes">
        <el-input v-model="checkoutForm.notes" type="textarea" placeholder="Enter any notes"></el-input>
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="modal-footer">
        <el-button @click="closeCheckoutModal">Cancel</el-button>
        <el-button type="primary" @click="submitOrder">Submit</el-button>
      </div>
    </template>
  </el-dialog>
</template>


<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Setting, ShoppingCart } from '@element-plus/icons-vue';
import { useAuthStore } from '@/stores/authStore';
import { orderService } from '@/services/orderService';
import api from '@/services/api';

const router = useRouter();
const authStore = useAuthStore();
const username = authStore.username;
const activeMenu = ref('1');

const isCartModalVisible = ref(false);
const isCheckoutModalVisible = ref(false);

const cartItems = ref({ items: [], totalAmount: 0 });

const checkoutForm = ref({
  shippingAddress: '',
  shippingMethod: '',
  paymentMethod: '',
  phone: '',
  notes: ''
});

const handleMenuSelect = (index: string) => {
  activeMenu.value = index;
  switch (index) {
    case '1':
      router.push('/home');
      break;
    case '2':
      router.push('/phones');
      break;
    case '3':
      router.push('/user-orders');
      break;
  }
};

const openCart = async () => {
  try {
    const response = await api.get('/getUserCart');
    cartItems.value = response.data;
    isCartModalVisible.value = true;
  } catch (error) {
    console.error("Error fetching cart:", error);
  }
};

const closeModal = () => {
  isCartModalVisible.value = false;
};

const proceedToCheckout = () => {
  isCartModalVisible.value = false;
  isCheckoutModalVisible.value = true;
};

const closeCheckoutModal = () => {
  isCheckoutModalVisible.value = false;
};

const submitOrder = async () => {
  try {
    const orderData = {
      items: cartItems.value.items,
      totalAmount: cartItems.value.totalAmount,
      shippingAddress: checkoutForm.value.shippingAddress,
      shippingMethod: checkoutForm.value.shippingMethod,
      paymentMethod: checkoutForm.value.paymentMethod,
      phone: checkoutForm.value.phone,
      notes: checkoutForm.value.notes,
    };

    await orderService.addOrder(orderData);
    closeCheckoutModal();
    alert('Order successfully created!');
  } catch (error) {
    alert(`Failed to create order: ${error.message || error}`);
  }
};
</script>


<style scoped>
.layout-container {
  background-color: #f5f7fa;
}

.el-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: #ffffff;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 0 40px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto; 
}

.menu {
  flex-grow: 1;
  display: flex;
  justify-content: center;
  border-bottom: none;
}

.menu .el-menu-item {
  margin: 0 20px;
  font-size: 16px;
  color: #606266;
  transition: color 0.3s ease;
}

.menu .el-menu-item:hover {
  color: #409eff;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.toolbar-icon {
  cursor: pointer;
  font-size: 20px;
  color: #606266;
  transition: color 0.3s ease;
}

.toolbar-icon:hover {
  color: #409eff;
}

.username {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
}

.el-main {
  padding: 20px;
  background-color: #ffffff;
  border-radius: 8px;
  margin: 20px auto;
  max-width: 1200px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.cart-modal .el-dialog {
  background-color: #ffffff;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 6px 30px rgba(0, 0, 0, 0.1);
  animation: fadeInUp 0.5s ease-out;
}

.checkout-modal .el-dialog {
  background-color: #ffffff;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 6px 30px rgba(0, 0, 0, 0.1);
}

.el-dialog__title {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  padding-bottom: 10px;
}

.el-table th {
  background-color: #f1f1f1;
  text-align: center;
  font-weight: bold;
  padding: 10px 0;
}

.el-table td {
  text-align: center;
  padding: 10px 0;
}

.modal-footer {
  display: flex;
  justify-content: space-between;
  padding-top: 20px;
  font-size: 16px;
}

.total-amount {
  font-weight: bold;
  color: #409eff;
}

.el-button {
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.el-button:hover {
  background-color: #409eff;
  border-color: #409eff;
  color: #ffffff;
}

@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.cart-badge {
  margin-right: 10px;
}
</style>
