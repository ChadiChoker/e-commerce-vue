import { createRouter, createWebHistory } from 'vue-router';
import Login_View from '@/views/Login_View.vue';
import Register_View from '@/views/Register_View.vue';
import Layout_View from '@/components/Layout_View.vue';
import Home_Page from '@/views/client/Home_Page.vue';
import Admin_layout from '@/components/Admin_layout.vue';
import Admin_Home from '@/views/Admin/Admin_Home.vue';
import Add_Products from '@/views/Admin/Add_Products.vue';
import Phones_Page from '@/views/client/Phones_Page.vue';
import User_Orders from '@/views/client/User_Orders.vue';
import Admin_Dashboard from '@/views/Admin/Admin_Dashboard.vue';
import All_Orders from '@/views/Admin/All_Orders.vue';
import User_Page from '@/views/Admin/User_Page.vue';

const routes = [
  {
    path: '/',
    redirect: '/home',
  },
  { path: '/register', name: 'register_view', component: Register_View },
  { path: '/login', name: 'login_view', component: Login_View },
  {
    path: '/',
    component: Layout_View,
    children: [
      { path: '/home', name: 'home', component: Home_Page },
      { path: '/phones', name: 'phones', component: Phones_Page },
      { path: '/user-orders', name: 'user-orders', component: User_Orders },
    ],
  },
  {
    path: '/',
    component: Admin_layout,
    children: [
      { path: '/admin-home', name: 'admin-home', component: Admin_Home },
      { path: '/add-products', name: 'add-products', component: Add_Products },
      { path: '/dashboard', name: 'dashboard', component: Admin_Dashboard },
      { path: '/all-orders', name: 'all-orders', component: All_Orders },
      { path: '/all-users', name: 'all-users', component: User_Page }
    ]
  }
];

const router = createRouter({
  history: createWebHistory('/'),
  routes,
});

export default router;