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
              <el-menu-item index="admin-home">Home</el-menu-item>
              <el-menu-item index="dashboard">Dashboard</el-menu-item>
              <el-menu-item index="add-products">Products</el-menu-item>
              <el-menu-item index="all-orders">Orders</el-menu-item>
              <el-menu-item index="all-users">Users</el-menu-item>
            </el-menu>
  
            <div class="toolbar">
              <el-dropdown>
                <el-icon class="toolbar-icon">
                  <Setting />
                </el-icon>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="handleLogout">Logout</el-dropdown-item>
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
  </template>
  
  <script lang="ts" setup>
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { Setting } from '@element-plus/icons-vue';
  import { useAuthStore } from '@/stores/authStore';
  
  const router = useRouter();
  const authStore = useAuthStore();
  const username = authStore.username;
  const activeMenu = ref('dashboard'); 
  
  const handleMenuSelect = (index: string) => {
    activeMenu.value = index;
    router.push({ name: index });
  };
  
  const handleLogout = () => {
    console.log('Logging out...');
    router.push('/login');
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
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1); /* Add shadow for depth */
    padding: 0 40px;
  }
  
  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto; /* Center the header content */
  }
  
  .menu {
    flex-grow: 1;
    display: flex;
    justify-content: center;
    border-bottom: none; /* Remove default border */
  }
  
  .menu .el-menu-item {
    margin: 0 20px; /* Adjust spacing between menu items */
    font-size: 16px; /* Larger font size for better readability */
    color: #606266; /* Default text color */
    transition: color 0.3s ease; /* Smooth transition for hover effect */
  }
  
  .menu .el-menu-item:hover {
    color: #409eff; /* Highlight color on hover */
  }
  
  .toolbar {
    display: flex;
    align-items: center;
    gap: 10px; /* Add spacing between toolbar items */
  }
  
  .toolbar-icon {
    cursor: pointer;
    font-size: 20px;
    color: #606266;
    transition: color 0.3s ease;
  }
  
  .toolbar-icon:hover {
    color: #409eff; /* Highlight color on hover */
  }
  
  .username {
    font-size: 14px;
    font-weight: 500;
    color: #303133;
  }
  
  .el-main {
    padding: 20px;
    background-color: #ffffff; /* White background for the main content */
    border-radius: 8px; /* Rounded corners for the main content */
    margin: 20px auto; /* Center and add margin */
    max-width: 1200px; /* Limit main content width */
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1); /* Add shadow for depth */
  }
  </style>