<template>
  <div class="memo-manage">
    <el-card class="add-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>⚡ 快捷备忘录入</span>
          <el-button type="primary" @click="submitMemo">保存备忘</el-button>
        </div>
      </template>
      <el-input
        v-model="newMemoContent"
        type="textarea"
        :rows="4"
        placeholder="输入备忘内容... (支持快速粘贴代码片段，例如：CIDR子网掩码划分步骤、CRC数据帧校验格式等)"
      />
    </el-card>

    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>历史备忘录</span>
          <el-button size="small" @click="fetchMemos">刷新列表</el-button>
        </div>
      </template>
      
      <el-table :data="memoList" style="width: 100%" border stripe>
        <el-table-column prop="id" label="ID" width="80" align="center" />
        <el-table-column prop="content" label="备忘内容" show-overflow-tooltip />
        <el-table-column prop="update_time" label="记录时间" width="200" align="center">
          <template #default="scope">
            {{ formatDate(scope.row.update_time) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default="scope">
            <el-popconfirm title="确定要删除这条备忘吗？" @confirm="handleDelete(scope.row.id)">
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

const newMemoContent = ref('')
const memoList = ref([])

// 1. 获取备忘录列表
const fetchMemos = async () => {
  try {
    const res = await axios.get('/getmemos')
    if (res.code === 200) {
      memoList.value = res.data
    } else {
      ElMessage.error(res.msg || '获取列表失败')
    }
  } catch (error) {
    console.error('获取备忘录报错:', error)
  }
}

// 2. 提交新备忘
const submitMemo = async () => {
  if (!newMemoContent.value.trim()) {
    ElMessage.warning('内容不能为空哦！')
    return
  }
  try {
    const res = await axios.post('/addmemo', { content: newMemoContent.value })
    if (res.code === 200) {
      ElMessage.success('备忘保存成功！')
      newMemoContent.value = '' // 清空输入框
      fetchMemos() // 重新拉取列表
    } else {
      ElMessage.error(res.msg || '保存失败')
    }
  } catch (error) {
    console.error('保存备忘报错:', error)
  }
}

// 3. 删除备忘录
const handleDelete = async (id) => {
  try {
    const res = await axios.get(`/deletememo?id=${id}`)
    if (res.code === 200) {
      ElMessage.success('删除成功')
      fetchMemos() // 删完重新拉取列表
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
  fetchMemos()
})
</script>

<style scoped>
.memo-manage {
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
</style>