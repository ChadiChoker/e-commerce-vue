<template>
    <el-container class="admin-users-container">
      <el-header>
        <h2>All Users</h2>
      </el-header>
  
      <el-main>
        <el-table :data="users" stripe style="width: 100%; font-size: 16px;">
          <el-table-column label="User Id" prop="id" width="120" />
          <el-table-column label="Customer Name" prop="name" width="180" />
          <el-table-column label="Email" prop="email" width="150" />
        </el-table>
      </el-main>
    </el-container>
  </template>
  
  <script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { authService } from '@/services/authService';
  
  const users = ref([]);
  
  const fetchUsers = async () => {
    try {
      const response = await authService.getUsers();
      users.value = response.data;
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  
  onMounted(fetchUsers);
  </script>
  
  <style scoped>
  .admin-users-container {
    background-color: #f9f9f9;
    padding: 20px;
    width: 1500px;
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
  