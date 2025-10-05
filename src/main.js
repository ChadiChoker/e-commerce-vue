

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import Layout_View from '@/components/Layout_View.vue';

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.component('Layou_View', Layout_View)
app.mount('#app')
app.use(ElementPlus)
