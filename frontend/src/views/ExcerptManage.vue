<template>
  <div class="excerpt-manage">
    <el-card class="add-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>📖 新增摘抄 (好词好句 / 古诗文)</span>
          <el-button type="primary" @click="submitExcerpt">保存摘抄</el-button>
        </div>
      </template>
      
      <div class="form-container">
        <el-input
          v-model="newExcerpt.content"
          type="textarea"
          :rows="4"
          placeholder="在这里输入摘抄的正文内容..."
          class="mb-3"
        />
        <div class="meta-inputs">
          <el-input v-model="newExcerpt.author" placeholder="原作者 (选填)" class="meta-item">
            <template #prepend>作者</template>
          </el-input>
          <el-input v-model="newExcerpt.source" placeholder="出处 / 书名 / 影视剧名 (选填)" class="meta-item">
            <template #prepend>出处</template>
          </el-input>
        </div>
      </div>
    </el-card>

    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>我的摘抄库</span>
          <el-button size="small" @click="fetchExcerpts">刷新列表</el-button>
        </div>
      </template>
      
      <el-table :data="excerptList" style="width: 100%" border stripe>
        <el-table-column prop="id" label="ID" width="60" align="center" />
        <el-table-column prop="content" label="摘抄内容" show-overflow-tooltip />
        <el-table-column prop="author" label="作者" width="120" align="center" />
        <el-table-column prop="source" label="出处" width="180" align="center" />
        <el-table-column prop="update_time" label="收录时间" width="180" align="center">
          <template #default="scope">
            {{ formatDate(scope.row.update_time) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default="scope">
            <el-popconfirm title="确定删除这条摘抄吗？" @confirm="handleDelete(scope.row.id)">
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
import axios from '../utils/axiosUtils'

// 绑定的表单数据
const newExcerpt = ref({
  content: '',
  author: '',
  source: ''
})

const excerptList = ref([])

// 1. 获取摘抄列表
const fetchExcerpts = async () => {
  try {
    const res = await axios.get('/getexcerpts')
    if (res.code === 200) {
      excerptList.value = res.data
    } else {
      ElMessage.error(res.msg || '获取列表失败')
    }
  } catch (error) {
    console.error('获取摘抄报错:', error)
  }
}

// 2. 提交新摘抄
const submitExcerpt = async () => {
  if (!newExcerpt.value.content.trim()) {
    ElMessage.warning('摘抄的正文内容不能为空哦！')
    return
  }
  try {
    const res = await axios.post('/addexcerpt', newExcerpt.value)
    if (res.code === 200) {
      ElMessage.success('摘抄保存成功！')
      // 清空输入框
      newExcerpt.value = { content: '', author: '', source: '' }
      fetchExcerpts() // 重新拉取列表
    } else {
      ElMessage.error(res.msg || '保存失败')
    }
  } catch (error) {
    console.error('保存摘抄报错:', error)
  }
}

// 3. 删除摘抄 (已经替换为真正的后端接口请求)
const handleDelete = async (id) => {
  try {
    const res = await axios.get(`/deleteexcerpt?id=${id}`)
    if (res.code === 200) {
      ElMessage.success('删除成功')
      fetchExcerpts() // 删完重新拉取列表
    } else {
      ElMessage.error(res.msg || '删除失败')
    }
  } catch (error) {
    console.error('删除接口报错:', error)
  }
}

// 4. 格式化时间
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleString()
}

onMounted(() => {
  fetchExcerpts()
})
</script>

<style scoped>
.excerpt-manage {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
}
.mb-3 {
  margin-bottom: 15px;
}
.meta-inputs {
  display: flex;
  gap: 20px;
}
.meta-item {
  flex: 1;
}
</style>