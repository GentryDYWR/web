import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/logic',
    name: 'logic',
    // 逻辑区：随笔、备忘录、摘抄的集合页
    component: () => import('../views/LogicView.vue')
  },
  {
    path: '/vision',
    name: 'vision',
    // 感知区：电影、书籍、游戏的集合页
    component: () => import('../views/VisionView.vue')
  },
  // 在原有的 logic 和 vision 路由下面加上这个：
{
  path: '/article/:id', // :id 是动态参数
  name: 'articleDetail',
  component: () => import('../views/ArticleDetail.vue')
}

]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router