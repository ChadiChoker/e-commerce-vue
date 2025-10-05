<template>
    <el-container class="admin-orders-container">
      <el-header>
        <h2>All Orders</h2>
      </el-header>
  
      <el-main>
        <el-table :data="orders" stripe style="width: 100%; font-size: 16px;">
          <el-table-column label="Order ID" prop="id" width="120" />
          <el-table-column label="Customer Name" prop="User.name" width="180" />
          <el-table-column label="Phone" prop="phone" width="150" />
          <el-table-column label="Total Amount" prop="totalAmount" width="150" />
          <el-table-column label="Shipping Address" prop="shippingAddress" width="250" />
          <el-table-column label="Shipping Method" prop="shippingMethod" width="180" />
          <el-table-column label="Payment Method" prop="paymentMethod" width="200" />
          <el-table-column label="Order Status" prop="orderStatus" width="180" />
          <el-table-column label="Order Date" width="200">
            <template #default="{ row }">
              {{ row.formattedDate }}
            </template>
          </el-table-column>
          <el-table-column label="Notes" prop="notes" width="250" />
          <el-table-column label="Items" width="150">
            <template #default="{ row }">
              <el-button type="primary" @click="viewItems(row.items)">View Items</el-button>
            </template>
          </el-table-column>
          <el-table-column label="Action" width="180">
            <template #default="{ row }">
              <el-button @click="updateOrderStatus(row.id)" type="success">Update Status</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-main>
  
      <el-dialog v-model="isItemsModalVisible" title="Order Items" width="50%">
        <el-table :data="orderItems" stripe>
          <el-table-column label="Phone Name" prop="phoneName" />
          <el-table-column label="Quantity" prop="quantity" />
          <el-table-column label="Price" prop="price" />
          <el-table-column label="Color" prop="color" />
          <el-table-column label="Storage Size" prop="storageSize" />
        </el-table>
        <template #footer>
          <el-button @click="isItemsModalVisible = false">Close</el-button>
        </template>
      </el-dialog>
    </el-container>
  </template>
  
  <script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import dayjs from 'dayjs';
  import { orderService } from '@/services/orderService';
  
  const orders = ref([]);
  const isItemsModalVisible = ref(false);
  const orderItems = ref([]);
  
  onMounted(async () => {
    try {
      const response = await orderService.getAllOrders();
      orders.value = response.map(order => ({
        ...order,
        formattedDate: dayjs(order.orderDate).format("YYYY-MM-DD HH:mm:ss"),
      }));
    } catch (error) {
      console.error('Failed to fetch orders', error);
    }
  });
  
  const viewItems = (items: string) => {
    try {
      orderItems.value = JSON.parse(items);
      isItemsModalVisible.value = true;
    } catch (error) {
      console.error('Error parsing order items:', error);
    }
  };
  
  const updateOrderStatus = (orderId: number) => {
    console.log(`Update status for order with ID: ${orderId}`);
  };
  </script>
  
  <style scoped>
  .admin-orders-container {
    background-color: #f9f9f9;
    padding: 20px;
  }
  
  .el-header {
    background-color: #409eff;
    padding: 10px;
    color: white;
    font-size: 20px;
  }
  
  h2 {
    margin: 0;
  }
  
  .el-table {
    width: 100%;
    margin-top: 20px;
    font-size: 16px;
  }
  </style>
  