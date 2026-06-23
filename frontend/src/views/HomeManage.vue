<template>
  <div class="home-manage">
    <el-card shadow="hover" class="welcome-card mb-4">
      <div class="welcome-header">
        <h3>{{ greetingText }}，GentryDYWR</h3>
        <p class="text-muted">今天是 2026 年 6 月 22 日，欢迎回来管理你的知识库。</p>
      </div>
    </el-card>

    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover" class="data-card">
          <template #header>
            <div class="card-header">
              <span>随笔文章</span>
              <el-tag type="primary" size="small">实时统计</el-tag>
            </div>
          </template>
          <div class="data-value">{{ articleCount }} <span class="unit">篇</span></div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card shadow="hover" class="data-card">
          <template #header>
            <div class="card-header">
              <span>备忘录</span>
              <el-tag type="success" size="small">实时统计</el-tag>
            </div>
          </template>
          <div class="data-value">{{ memoCount }} <span class="unit">条</span></div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card shadow="hover" class="data-card">
          <template #header>
            <div class="card-header">
              <span>摘抄库</span>
              <el-tag type="warning" size="small">实时统计</el-tag>
            </div>
          </template>
          <div class="data-value">{{ excerptCount }} <span class="unit">条</span></div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card shadow="hover" class="data-card">
          <template #header>
            <div class="card-header">
              <span>影音书库</span>
              <el-tag type="danger" size="small">实时统计</el-tag>
            </div>
          </template>
          <div class="data-value">{{ movieAndBookCount }} <span class="unit">部</span></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from '../utils/axiosUtils'

const articleCount = ref(0)
const memoCount = ref(0)
const excerptCount = ref(0)
const movieCount = ref(0)
const bookCount = ref(0)

// 动态问候语
const greetingText = computed(() => {
  const hour = new Date().getHours()
  if (hour < 9) return '早上好'
  if (hour < 12) return '上午好'
  if (hour < 14) return '中午好'
  if (hour < 18) return '下午好'
  return '晚上好'
})

// 影音书总量
const movieAndBookCount = computed(() => {
  return movieCount.value + bookCount.value
})

// 拉取各项数据统计
const loadDashboardData = async () => {
  try {
    // 随笔文章
    const artRes = await axios.get('/getarticles')
    if (artRes.code === 200) articleCount.value = artRes.data.length || 0

    // 备忘录
    const memoRes = await axios.get('/getmemos')
    if (memoRes.code === 200) memoCount.value = memoRes.data.length || 0

    // 摘抄
    const excRes = await axios.get('/getexcerpts')
    if (excRes.code === 200) excerptCount.value = excRes.data.length || 0

    // 电影
    const movRes = await axios.get('/getmovies')
    if (movRes.code === 200) movieCount.value = movRes.data.length || 0

    // 书籍
    const bookRes = await axios.get('/getbooks')
    if (bookRes.code === 200) bookCount.value = bookRes.data.length || 0
  } catch (error) {
    console.error('获取看板数据失败', error)
  }
}

onMounted(() => {
  loadDashboardData()
})
</script>

<style scoped>
.mb-4 {
  margin-bottom: 20px;
}
.welcome-card {
  background: linear-gradient(to right, #f0f7ff, #e6f7ff);
  border: none;
}
.welcome-header h3 {
  margin: 0 0 5px 0;
  color: #1890ff;
}
.text-muted {
  color: #8c939d;
  font-size: 14px;
  margin: 0;
}
.data-card {
  text-align: center;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
}
.data-value {
  font-size: 32px;
  font-weight: bold;
  color: #303133;
  padding: 10px 0;
}
.unit {
  font-size: 14px;
  font-weight: normal;
  color: #909399;
}
</style>