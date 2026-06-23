const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8081, // ✨ 核心：将前台端口号永远固定在 8081，防止和后台的 8080 冲突
    
    // 之前从 frontend 复制过来的跨域代理配置也在这里保留
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // 对应你 Express 后端的 3000 端口
        changeOrigin: true,
        pathRewrite: {
          '^/api': '' // 把路径中的 /api 替换为空，完美匹配后端的路由
        }
      }
    }
  }
})