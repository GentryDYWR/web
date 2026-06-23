<template>
  <div class="article-list">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>随笔管理列表</span>
          <div class="header-actions">
            <el-button type="success" plain @click="openCategoryDrawer">⚙️ 分类管理</el-button>
            <el-button type="primary" @click="goToPublish">✍️ 写新随笔</el-button>
          </div>
        </div>
      </template>

      <el-table :data="articleList" style="width: 100%" border stripe>
        <el-table-column prop="id" label="ID" width="80" align="center" />
        <el-table-column prop="title" label="文章标题" show-overflow-tooltip />
        <el-table-column prop="category_id" label="分类ID" width="100" align="center" />
        <el-table-column prop="update_time" label="最后更新时间" width="200" align="center">
          <template #default="scope">
            {{ formatDate(scope.row.update_time) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" align="center">
          <template #default="scope">
            <el-button type="primary" size="small" @click="handleEdit(scope.row.id)">编辑</el-button>
            <el-popconfirm title="确定要永久删除这篇随笔吗？" @confirm="handleDeleteArticle(scope.row.id)">
              <template #reference>
                <el-button type="danger" size="small" style="margin-left: 10px;">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-drawer
      v-model="drawerVisible"
      title="⚙️ 随笔分类管理"
      size="400px"
    >
      <div class="category-drawer-content">
        
        <div class="add-category-box mb-4">
          <el-input v-model="newCategoryName" placeholder="输入新分类名称..." @keyup.enter="handleAddCategory">
            <template #append>
              <el-button type="primary" @click="handleAddCategory">添加</el-button>
            </template>
          </el-input>
        </div>

        <el-table :data="categoryList" style="width: 100%" border size="small" stripe>
          <el-table-column prop="id" label="ID" width="60" align="center" />
          
          <el-table-column label="分类名称">
            <template #default="scope">
              <div v-if="editingCategory.id === scope.row.id">
                <el-input v-model="editingCategory.name" size="small" />
              </div>
              <span v-else>{{ scope.row.c_name }}</span>
            </template>
          </el-table-column>

          <el-table-column label="操作" width="120" align="center">
            <template #default="scope">
              <div v-if="editingCategory.id === scope.row.id">
                <el-button type="success" size="small" link @click="handleSaveCategory(scope.row)">保存</el-button>
                <el-button type="info" size="small" link @click="cancelEditCategory">取消</el-button>
              </div>
              <div v-else>
                <el-button type="primary" size="small" link @click="startEditCategory(scope.row)">编辑</el-button>
                <el-popconfirm title="确定删除该分类吗？" @confirm="handleDeleteCategory(scope.row.id)">
                  <template #reference>
                    <el-button type="danger" size="small" link>删除</el-button>
                  </template>
                </el-popconfirm>
              </div>
            </template>
          </el-table-column>
        </el-table>

      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import axios from '../utils/axiosUtils'

const router = useRouter()

/* ================== 文章管理相关逻辑 ================== */
const articleList = ref([])

const fetchArticles = async () => {
  try {
    const res = await axios.get('/getarticles')
    if (res.code === 200) {
      articleList.value = res.data
    }
  } catch (error) {
    console.error('获取文章报错:', error)
  }
}

const goToPublish = () => {
  router.push('/admin/article/publish')
}

const handleEdit = (id) => {
  router.push(`/admin/article/publish?id=${id}`)
}

const handleDeleteArticle = async (id) => {
  try {
    const res = await axios.get(`/deletearticle?id=${id}`)
    if (res.code === 200) {
      ElMessage.success('文章删除成功')
      fetchArticles()
    } else {
      ElMessage.error(res.msg || '删除失败')
    }
  } catch (error) {
    console.error('删除文章报错:', error)
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleString()
}

/* ================== 分类抽屉相关逻辑 ================== */
const drawerVisible = ref(false)
const categoryList = ref([])
const newCategoryName = ref('')
const editingCategory = ref({ id: null, name: '' })

// 呼出抽屉并拉取最新分类
const openCategoryDrawer = () => {
  fetchCategories()
  drawerVisible.value = true
}

// 获取分类列表
const fetchCategories = async () => {
  try {
    const res = await axios.get('/getcategory')
    // 兼容后端返回的数据格式 { list: [...] }
    if (res.list) {
      categoryList.value = res.list
    } else if (res.data) {
      categoryList.value = res.data
    }
  } catch (error) {
    console.error('获取分类报错:', error)
  }
}

// 新增分类
const handleAddCategory = async () => {
  if (!newCategoryName.value.trim()) {
    return ElMessage.warning('请输入分类名称！')
  }
  try {
    // 默认传入 c_status: 1
    const res = await axios.post('/createcategory', { c_name: newCategoryName.value, c_status: 1 })
    if (res.code === 200) {
      ElMessage.success('分类添加成功')
      newCategoryName.value = '' // 清空输入框
      fetchCategories() // 刷新列表
    } else {
      ElMessage.error(res.msg || '添加失败')
    }
  } catch (error) {
    console.error('添加分类报错:', error)
  }
}

// 开启行内编辑状态
const startEditCategory = (row) => {
  editingCategory.value = { id: row.id, name: row.c_name }
}

// 取消编辑
const cancelEditCategory = () => {
  editingCategory.value = { id: null, name: '' }
}

// 保存分类修改
const handleSaveCategory = async (row) => {
  if (!editingCategory.value.name.trim()) {
    return ElMessage.warning('分类名称不能为空！')
  }
  try {
    const res = await axios.post('/updatecategory', { 
      id: editingCategory.value.id, 
      c_name: editingCategory.value.name,
      c_status: row.c_status || 1
    })
    if (res.code === 200) {
      ElMessage.success('分类修改成功')
      cancelEditCategory() // 退出编辑状态
      fetchCategories()    // 刷新列表
    } else {
      ElMessage.error(res.msg || '修改失败')
    }
  } catch (error) {
    console.error('修改分类报错:', error)
  }
}

// 删除分类
const handleDeleteCategory = async (id) => {
  try {
    const res = await axios.get(`/deletecategory?id=${id}`)
    if (res.code === 200) {
      ElMessage.success('分类删除成功')
      fetchCategories()
    } else {
      ElMessage.error(res.msg || '删除失败')
    }
  } catch (error) {
    console.error('删除分类报错:', error)
  }
}

/* ================== 初始化 ================== */
onMounted(() => {
  fetchArticles()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
}
.header-actions {
  display: flex;
  gap: 10px;
}
.mb-4 {
  margin-bottom: 20px;
}
</style>