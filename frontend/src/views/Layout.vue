<template>
  <div class="common-layout">
    <el-container class="layout-container">
      
      <el-aside width="240px" class="aside-menu">
        <div class="logo-container">
          <h3 class="system-title">管理后台</h3>
        </div>
        
        <el-menu
          :default-active="$route.path"
          class="el-menu-vertical"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409EFF"
          router
        >
          <el-menu-item index="/admin/home">
            <el-icon><Histogram /></el-icon>
            <span>系统控制台</span>
          </el-menu-item>
          
          <el-menu-item index="/admin/article">
            <el-icon><Document /></el-icon>
            <span>随笔管理</span>
          </el-menu-item>

          <el-menu-item index="/admin/memo">
            <el-icon><Collection /></el-icon>
            <span>备忘录管理</span>
          </el-menu-item>
          
          <el-menu-item index="/admin/excerpt">
            <el-icon><Notebook /></el-icon>
            <span>摘抄管理</span>
          </el-menu-item>

          <el-menu-item index="/admin/movie">
            <el-icon><VideoCamera /></el-icon>
            <span>电影推荐</span>
          </el-menu-item>

          <el-menu-item index="/admin/book">
            <el-icon><Reading /></el-icon>
            <span>书籍推荐</span>
          </el-menu-item>

          <el-menu-item index="/admin/game">
  <el-icon><Trophy /></el-icon>
  <span>游戏推荐</span>
</el-menu-item>

        </el-menu>
      </el-aside>

      <el-container>
        <el-header class="layout-header">
          <div class="header-left">
            <span>当前位置：{{ currentMenuName }}</span>
          </div>
          <div class="header-right">
            <el-avatar :size="32" :src="avatarUrl" />
            <span class="admin-name">管理员</span>
          </div>
        </el-header>

        <el-main class="layout-main">
          <router-view />
        </el-main>
      </el-container>

    </el-container>
  </div>
</template>

<script>
// 规范引入 Element Plus 图标组件
import { Histogram, Document, Collection, Notebook, VideoCamera, Reading } from '@element-plus/icons-vue'
// ✨ 正确引入本地头像图片
import myAvatar from '@/assets/avatar.jpg'

export default {
  name: 'LayoutWrapper',
  data() {
    return {
      // 暴露出变量供页面头像使用
      avatarUrl: myAvatar
    }
  },
  components: {
    Histogram,
    Document,
    Collection,
    Notebook,
    VideoCamera,
    Reading
  },
  computed: {
    currentMenuName() {
      const path = this.$route.path
      if (path === '/admin/home') return '系统控制台'
      if (path === '/admin/article') return '随笔管理'
      if (path === '/admin/memo') return '备忘录管理'
      if (path === '/admin/excerpt') return '摘抄管理'
      if (path === '/admin/movie') return '电影推荐管理'
      if (path === '/admin/book') return '书籍推荐管理'
      if (path === '/admin/game') return '游戏推荐管理'
      return '后台管理'
    }
  }
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}

/* 侧边栏样式 */
.aside-menu {
  background-color: #304156;
  color: #fff;
  overflow-x: hidden;
}
.logo-container {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #2b3643;
}
.system-title {
  color: #fff;
  font-size: 18px;
  margin: 0;
  font-weight: 600;
  letter-spacing: 1px;
}
.el-menu-vertical {
  border-right: none;
}

/* 顶栏样式 */
.layout-header {
  background-color: #fff;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 60px;
}
.header-left {
  font-size: 14px;
  color: #606266;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.admin-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

/* 主体展示区样式 */
.layout-main {
  background-color: #f0f2f5;
  padding: 20px;
  overflow-y: auto;
}
</style>