import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../views/Layout.vue'

const routes = [
  // 1. 当用户直接访问域名根目录时，自动重定向到后台控制台
  {
    path: '/',
    redirect: '/admin/home'
  },
  
  // 2. 后台管理大外壳路由
  {
    path: '/admin',
    component: Layout,
    redirect: '/admin/home', // 默认访问 /admin 时也跳到控制台
    children: [
      {
        path: 'home', 
        name: 'AdminHome',
        component: () => import('../views/HomeManage.vue') // ✨ 完美挂载数据总览看板
      },
      //{
      //  path: 'category', // 实际访问路径是：/admin/category
     //   name: 'AdminCategory',
     //   component: CategoryView // ✨ 完美嵌入你之前写好的分类管理表格页面！
     // },
      {
        path: 'article/publish', 
        name: 'ArticlePublish',
        component: () => import('../views/ArticlePublish.vue')
      },

     {
        path: 'article', 
        name: 'AdminArticle',
        component: () => import('../views/ArticleList.vue') // ✨ 替换为正式的列表页
      },
      // 在 children 数组的末尾添加：
      {
        path: 'memo', 
        name: 'AdminMemo',
  component: () => import('../views/MemoManage.vue')
      },
      // 在刚才配置的 memo 路由下方继续添加：
      {
       path: 'excerpt', 
       name: 'AdminExcerpt',
       component: () => import('../views/ExcerptManage.vue')
      },
      {
  path: 'movie', 
  name: 'AdminMovie',
  component: () => import('../views/MovieManage.vue')
},
{
  path: 'book', 
  name: 'AdminBook',
  component: () => import('../views/BookManage.vue')
},
{
  path: 'game',
  name: 'GameManage',
  component: () => import('../views/GameView.vue')
}

    ]
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router