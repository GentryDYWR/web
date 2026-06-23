<template>
  <div class="game-manage">
    <el-card shadow="never" class="header-card">
      <div class="card-header">
        <span class="title">游戏推荐库</span>
        <el-button type="primary" @click="openDialog('add')">
          <el-icon><Plus /></el-icon>新增游戏
        </el-button>
      </div>
    </el-card>

    <el-card shadow="never" class="table-card mt-3">
      <el-table :data="tableData" stripe style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="游戏名称" width="200">
          <template #default="scope">
            <strong>{{ scope.row.name }}</strong>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="游戏类型" width="180">
          <template #default="scope">
            <el-tag effect="plain" type="info">{{ scope.row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="color" label="专属霓虹色" width="150">
          <template #default="scope">
            <div class="color-preview" :style="{ backgroundColor: scope.row.color }">
              <span class="color-text">{{ scope.row.color }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="180" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="openDialog('edit', scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogType === 'add' ? '新增游戏' : '编辑游戏'"
      width="500px"
    >
      <el-form :model="formData" label-width="100px">
        <el-form-item label="游戏名称" required>
          <el-input v-model="formData.name" placeholder="例如：八方旅人" />
        </el-form-item>
        <el-form-item label="游戏类型" required>
          <el-input v-model="formData.type" placeholder="例如：JRPG / HD-2D" />
        </el-form-item>
        <el-form-item label="专属主题色" required>
          <el-color-picker v-model="formData.color" show-alpha />
          <span class="color-tip ml-2 text-muted">用于前台 HD-2D 卡片的霓虹发光特效</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="handleSubmit">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from 'axios' // 引入 axios 用于真实网络请求

const tableData = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogType = ref('add')
const submitLoading = ref(false)

const formData = ref({
  id: null,
  name: '',
  type: '',
  color: '#409EFF'
})

// === 🌟 核心：获取真实游戏数据 ===
const fetchGameList = async () => {
  loading.value = true
  try {
    const res = await axios.get('/api/getgames') // 假设你的代理前缀是 /api
    if (res.data.code === 200) {
      tableData.value = res.data.data
    } else {
      ElMessage.error(res.data.msg || '获取列表失败')
    }
  } catch (error) {
    console.error(error)
    ElMessage.error('网络请求失败')
  } finally {
    loading.value = false
  }
}

// 页面加载时立刻请求一次数据
onMounted(() => {
  fetchGameList()
})

// === 打开弹窗 ===
const openDialog = (type, row = null) => {
  dialogType.value = type
  if (type === 'edit' && row) {
    formData.value = { ...row } // 回显数据
  } else {
    formData.value = { id: null, name: '', type: '', color: '#409EFF' } // 清空表单
  }
  dialogVisible.value = true
}

// === 🌟 核心：真实提交表单 (新增/修改) ===
const handleSubmit = async () => {
  if (!formData.value.name || !formData.value.type) {
    ElMessage.warning('请填写完整游戏信息')
    return
  }
  
  submitLoading.value = true
  try {
    // 判断是发往新增接口还是修改接口
    const url = dialogType.value === 'add' ? '/api/addgame' : '/api/updategame'
    const res = await axios.post(url, formData.value)
    
    if (res.data.code === 200) {
      ElMessage.success(dialogType.value === 'add' ? '新增游戏成功' : '修改游戏成功')
      dialogVisible.value = false
      fetchGameList() // ✨ 提交成功后，立刻重新从数据库拉取最新数据，刷新表格！
    } else {
      ElMessage.error(res.data.msg || '操作失败')
    }
  } catch (error) {
    console.error(error)
    ElMessage.error('网络请求失败')
  } finally {
    submitLoading.value = false
  }
}

// === 🌟 核心：真实删除逻辑 ===
const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除这款游戏吗？该操作不可逆。', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    try {
      // 发送真实删除请求
      const res = await axios.get(`/api/deletegame?id=${id}`)
      if (res.data.code === 200) {
        ElMessage.success('删除成功')
        fetchGameList() // ✨ 删除成功后，立刻刷新表格数据，告别“假性删除”！
      } else {
        ElMessage.error(res.data.msg || '删除失败')
      }
    } catch (error) {
      console.error(error)
      ElMessage.error('网络请求失败')
    }
  }).catch(() => {})
}
</script>

<style scoped>
/* 样式保持不变 */
.game-manage { animation: fadeIn 0.4s ease; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.title { font-weight: bold; font-size: 16px; color: #333; }
.mt-3 { margin-top: 20px; }
.color-preview { display: inline-flex; align-items: center; padding: 4px 10px; border-radius: 20px; color: #fff; font-size: 12px; font-family: monospace; box-shadow: 0 2px 5px rgba(0,0,0,0.2); text-shadow: 1px 1px 2px rgba(0,0,0,0.5); }
.color-tip { font-size: 12px; margin-left: 10px; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>