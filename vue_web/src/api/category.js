import axiosUtils from "@/utils/axiosUtils";

class category {
    // 获取所有分类
    getALL() {
        // 配合 baseURL 和 pathRewrite，最终会完美代理到后端的 http://localhost:3000/getcategory
        return axiosUtils.get('/getcategory') 
    }
    
    // 创建分类
    create(params) {
        // 改为标准的 post 发送 JSON 数据，对应后端的 http://localhost:3000/addcategory
        return axiosUtils.post('/addcategory/createcategory', params) 
    }

     update(params) {
        // 改为标准的 post 发送 JSON 数据，对应后端的 http://localhost:3000/addcategory
        return axiosUtils.post('/updatecategory', params) 
    }
    delete(id) {
        // 改为标准的 post 发送 JSON 数据，对应后端的 http://localhost:3000/addcategory
        return axiosUtils.get('/deletecategory?id=' + id) 
    }
}

export default new category();