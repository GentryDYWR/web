import request from '../utils/axiosUtils'

/**
 * 获取随笔列表 (接入真实后端接口)
 */
export function getArticleList() {
  return request({
    url: '/getarticles', // ✨ 核心：把 /article/list 改成你后端的 /getarticles
    method: 'get'
  })
}

// 顺手把备忘录和摘抄的真实接口也改对
export function getMemoList() {
  return request({ url: '/getmemos', method: 'get' })
}

export function getExcerptList() {
  return request({ url: '/getexcerpts', method: 'get' })
}