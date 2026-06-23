<template>
  <div class="movie-manage">
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>🎬 推荐新电影</span>
          <el-button type="primary" @click="submitMovie">保存推荐</el-button>
        </div>
      </template>

      <el-form :model="movieForm" label-width="100px" style="max-width: 800px;">
        <el-form-item label="电影海报">
          <el-upload
            class="avatar-uploader"
            action="/api/upload"
            :show-file-list="false"
            :on-success="handleUploadSuccess"
            :before-upload="beforeUpload"
          >
            <img v-if="movieForm.pic" :src="'http://localhost:3000' + movieForm.pic" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
          <div class="el-upload__tip">点击上传海报，推荐 jpg/png 格式</div>
        </el-form-item>

        <el-form-item label="电影名称" prop="title">
          <el-input v-model="movieForm.title" placeholder="例如：星际穿越" />
        </el-form-item>
        
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="导演">
              <el-input v-model="movieForm.director" placeholder="克里斯托弗·诺兰" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="上映年份">
              <el-input v-model="movieForm.year" placeholder="2014" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="个人评分">
              <el-input-number v-model="movieForm.rating" :min="0" :max="10" :step="0.5" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="我的短评">
          <el-input v-model="movieForm.summary" type="textarea" :rows="3" placeholder="写点观后感吧..." />
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>我的观影库</span>
          <el-button size="small" @click="fetchMovies">刷新列表</el-button>
        </div>
      </template>
      
      <el-table :data="movieList" style="width: 100%" border stripe>
        <el-table-column label="海报" width="100" align="center">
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
        <el-table-column prop="title" label="电影名称" width="150" />
        <el-table-column prop="director" label="导演" width="120" />
        <el-table-column prop="year" label="年份" width="80" align="center" />
        <el-table-column prop="rating" label="评分" width="80" align="center" />
        <el-table-column prop="summary" label="短评" show-overflow-tooltip />
        <el-table-column label="操作" width="100" align="center">
          <template #default="scope">
            <el-popconfirm title="确定删除这部电影吗？" @confirm="handleDelete(scope.row.id)">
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

const movieForm = ref({
  title: '', pic: '', director: '', year: '', rating: 8.0, summary: ''
})
const movieList = ref([])

// 1. 获取电影列表
const fetchMovies = async () => {
  try {
    const res = await axios.get('/getmovies')
    if (res.code === 200) {
      movieList.value = res.data
    }
  } catch (error) {
    console.error('获取电影失败:', error)
  }
}

// 2. 海报上传成功的回调
const handleUploadSuccess = (res) => {
  // res 就是后端 /upload 接口返回的 JSON
  if (res.code === 200) {
    ElMessage.success('海报上传成功！')
    movieForm.value.pic = res.data.url // 把返回的 /images/xxx.jpg 存入表单
  } else {
    ElMessage.error(res.msg || '上传失败')
  }
}

// 3. 上传前的校验 (限制大小和格式)
const beforeUpload = (file) => {
  const isImage = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isImage) ElMessage.error('海报只能是 JPG 或 PNG 格式!')
  if (!isLt2M) ElMessage.error('图片大小不能超过 2MB!')
  return isImage && isLt2M
}

// 4. 提交表单存入数据库
const submitMovie = async () => {
  if (!movieForm.value.title) {
    return ElMessage.warning('电影名称不能为空！')
  }
  try {
    const res = await axios.post('/addmovie', movieForm.value)
    if (res.code === 200) {
      ElMessage.success('电影推荐保存成功！')
      // 重置表单
      movieForm.value = { title: '', pic: '', director: '', year: '', rating: 8.0, summary: '' }
      fetchMovies()
    } else {
      ElMessage.error(res.msg || '保存失败')
    }
  } catch (error) {
    console.error('保存电影报错:', error)
  }
}

// 5. 删除电影
const handleDelete = async (id) => {
  try {
    const res = await axios.get(`/deletemovie?id=${id}`)
    if (res.code === 200) {
      ElMessage.success('删除成功')
      fetchMovies()
    }
  } catch (error) {
    console.error('删除接口报错:', error)
  }
}

onMounted(() => {
  fetchMovies()
})
</script>

<style scoped>
.mb-4 { margin-bottom: 20px; }
.card-header { display: flex; justify-content: space-between; align-items: center; font-weight: bold; }

/* Element Plus 上传组件的自定义样式 */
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