<template>
  <div class="book-manage">
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>📚 推荐新书</span>
          <el-button type="primary" @click="submitBook">保存推荐</el-button>
        </div>
      </template>

      <el-form :model="bookForm" label-width="100px" style="max-width: 800px;">
        <el-form-item label="书籍封面">
          <el-upload
            class="avatar-uploader"
            action="/api/upload"
            :show-file-list="false"
            :on-success="handleUploadSuccess"
            :before-upload="beforeUpload"
          >
            <img v-if="bookForm.pic" :src="'http://localhost:3000' + bookForm.pic" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
          <div class="el-upload__tip">点击上传书籍封面，推荐 jpg/png 格式</div>
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="书籍名称" prop="title">
              <el-input v-model="bookForm.title" placeholder="例如：三体" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作者">
              <el-input v-model="bookForm.author" placeholder="例如：刘慈欣" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="我的读后感">
          <el-input v-model="bookForm.summary" type="textarea" :rows="4" placeholder="写点读后感或者书籍简介吧..." />
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>我的书架</span>
          <el-button size="small" @click="fetchBooks">刷新列表</el-button>
        </div>
      </template>
      
      <el-table :data="bookList" style="width: 100%" border stripe>
        <el-table-column label="封面" width="100" align="center">
          <template #default="scope">
            <el-image 
              v-if="scope.row.pic"
              style="width: 60px; height: 85px"
              :src="'http://localhost:3000' + scope.row.pic" 
              fit="cover"
            />
            <span v-else>无图</span>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="书名" width="180" />
        <el-table-column prop="author" label="作者" width="150" />
        <el-table-column prop="summary" label="读后感" show-overflow-tooltip />
        <el-table-column label="操作" width="100" align="center">
          <template #default="scope">
            <el-popconfirm title="确定删除这本书吗？" @confirm="handleDelete(scope.row.id)">
              <template #reference>
                <el-button type="danger" size="small">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import axios from '../utils/axiosUtils'

const bookForm = ref({
  title: '', pic: '', author: '', summary: ''
})
const bookList = ref([])

// 1. 获取书籍列表
const fetchBooks = async () => {
  try {
    const res = await axios.get('/getbooks')
    if (res.code === 200) {
      bookList.value = res.data
    }
  } catch (error) {
    console.error('获取书籍失败:', error)
  }
}

// 2. 封面上传成功的回调
const handleUploadSuccess = (res) => {
  if (res.code === 200) {
    ElMessage.success('封面上传成功！')
    bookForm.value.pic = res.data.url 
  } else {
    ElMessage.error(res.msg || '上传失败')
  }
}

// 3. 上传前的校验
const beforeUpload = (file) => {
  const isImage = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isImage) ElMessage.error('封面只能是 JPG 或 PNG 格式!')
  if (!isLt2M) ElMessage.error('图片大小不能超过 2MB!')
  return isImage && isLt2M
}

// 4. 提交表单
const submitBook = async () => {
  if (!bookForm.value.title) {
    return ElMessage.warning('书名不能为空！')
  }
  try {
    const res = await axios.post('/addbook', bookForm.value)
    if (res.code === 200) {
      ElMessage.success('书籍推荐保存成功！')
      bookForm.value = { title: '', pic: '', author: '', summary: '' }
      fetchBooks()
    } else {
      ElMessage.error(res.msg || '保存失败')
    }
  } catch (error) {
    console.error('保存书籍报错:', error)
  }
}

// 5. 删除书籍
const handleDelete = async (id) => {
  try {
    const res = await axios.get(`/deletebook?id=${id}`)
    if (res.code === 200) {
      ElMessage.success('删除成功')
      fetchBooks()
    }
  } catch (error) {
    console.error('删除接口报错:', error)
  }
}

onMounted(() => {
  fetchBooks()
})
</script>

<style scoped>
.mb-4 { margin-bottom: 20px; }
.card-header { display: flex; justify-content: space-between; align-items: center; font-weight: bold; }

/* 复用上传组件的样式 */
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}
.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 160px;
  text-align: center;
  line-height: 160px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
}
.avatar {
  width: 120px;
  height: 160px;
  display: block;
  object-fit: cover;
}
</style>