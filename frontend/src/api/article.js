import request from '@/utils/axiosUtils'

export default {
    // 发布文章接口
    publishArticle(data) {
        return request({
            // ✨ 只保留 /addarticle
            // 结合 axios 实例里的 baseURL: "/api"，它会自动合成为规范的 /api/addarticle
            url: '/addarticle', 
            method: 'post',
            data
        })
    }
}