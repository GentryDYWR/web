import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// ✨ 核心：引入所有的 Element Plus 图标并全局注册，彻底杜绝图标不显示的 Bug
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)

// 循环注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(router)
app.use(ElementPlus)
app.mount('#app')