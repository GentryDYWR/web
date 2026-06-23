import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 引入刚写好的路由

// 引入 Bootstrap 5 的核心样式和交互脚本
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createApp(App).use(router).mount('#app')