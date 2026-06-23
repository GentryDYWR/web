import request from '../utils/axiosUtils'

// ===== 🧠 逻辑区接口 =====
export function getArticleList() {
  return request({ url: '/getarticles', method: 'get' })
}
export function getMemoList() {
  return request({ url: '/getmemos', method: 'get' })
}
export function getExcerptList() {
  return request({ url: '/getexcerpts', method: 'get' })
}

// ===== 👁️ 感知区接口 =====
export function getMovieList() {
  return request({ url: '/getmovies', method: 'get' })
}
export function getBookList() {
  return request({ url: '/getbooks', method: 'get' })
}
export function getGameList() {
  return request({ url: '/getgames', method: 'get' }) // ⚠️ 注意：稍后别忘了在后端 routes/index.js 里加上这个路由
  // 获取单篇文章详情 (你需要传文章 id 过去)
}
export function getArticleDetail(id) {
  return request({ url: `/getarticlebyid?id=${id}`, method: 'get' })
}
