<template>
  <router-view/>
</template>

<style>
/* 清除浏览器默认的内外边距，让后台外壳完美贴合全屏 */
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  background-color: #f0f2f5;
}
#app {
  height: 100%;
}
/* 后台管理系统全局新拟态微调 */
:root {
  --el-color-primary: #7928ca; /* 导航色切换为电光紫 */
  --el-color-primary-light-9: rgba(121, 40, 202, 0.08);
  --el-menu-active-color: #00f2fe; /* 菜单选中高亮青色 */
}
.el-aside {
  background-color: #080a10 !important;
  box-shadow: 2px 0 15px rgba(0,0,0,0.5);
}
.el-menu {
  background-color: transparent !important;
  border-right: none !important;
}
.el-menu-item {
  color: #94a3b8 !important;
  border-radius: 8px;
  margin: 4px 10px;
}
.el-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.04) !important;
  color: #00f2fe !important;
}
.el-menu-item.is-active {
  background: linear-gradient(90deg, rgba(121, 40, 202, 0.3), transparent) !important;
  color: #00f2fe !important;
  border-left: 3px solid #00f2fe;
}
.header-card, .table-card {
  border-radius: 16px !important;
  border: 1px solid rgba(255,255,255,0.05) !important;
  background: rgba(255,255,255,0.01) !important;
}
</style>