<template>
  <div class="article-detail-page animate-fade-in">
    <div class="detail-header">
      <button class="back-btn" @click="$router.back()">
        <i class="bi bi-arrow-left-short"></i> 轻轻合上
      </button>
    </div>

    <div v-if="loading" class="content-container text-center py-5 text-muted">
      <div class="spinner-grow text-secondary spinner-grow-sm" role="status"></div>
      <p class="mt-3" style="letter-spacing: 2px;">打捞思绪中...</p>
    </div>

    <div v-else-if="article" class="content-container">
      <div class="article-meta text-center">
        <h1 class="title">{{ article.title }}</h1>
        <div class="info">
          <span class="date">{{ formatDate(article.createdAt || article.date) }}</span>
          <span class="divider">/</span>
          <span class="category">{{ article.category || '生活随笔' }}</span>
        </div>
      </div>

      <div class="literary-body" v-html="parsedContent"></div>
      
      <div class="article-ending">
        <div class="ending-dot"></div>
      </div>
    </div>

    <div v-else class="content-container text-center py-5">
      <h3 class="text-muted font-serif">这页信纸似乎弄丢了</h3>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleDetail } from '@/api/front'
import dayjs from 'dayjs'
import { marked } from 'marked'

const route = useRoute()
const articleId = route.params.id

const article = ref(null)
const loading = ref(true)

// 去掉了极客风格的高亮配置，只保留最纯粹的 Markdown 解析
onMounted(async () => {
  try {
    const res = await getArticleDetail(articleId)
    article.value = res.data?.data || res.data || res[0] || null
  } catch (error) {
    console.error('获取文章详情失败:', error)
  } finally {
    loading.value = false
  }
})

const parsedContent = computed(() => {
  if (!article.value || !article.value.content) return ''
  return marked.parse(article.value.content)
})

const formatDate = (dateString) => {
  if (!dateString) return '某日'
  return dayjs(dateString).format('YYYY 年 MM 月 DD 日')
}
</script>

<style scoped>
/* 背景色略微调暖一点点的暗夜色，不那么冰冷 */
.article-detail-page {
  min-height: 100vh;
  background-color: #111318;
  color: #e2e8f0;
  padding: 60px 20px 120px;
  /* 优先使用优雅的衬线字体 */
  font-family: "Noto Serif SC", "Songti SC", "SimSun", serif;
}

.detail-header {
  max-width: 700px;
  margin: 0 auto 50px;
}

.back-btn {
  background: transparent;
  border: none;
  color: #64748b;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.4s ease;
  padding: 0;
  letter-spacing: 2px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; /* 按钮用无衬线体区分 */
}
.back-btn:hover { color: #f8fafc; transform: translateX(-5px); }

.content-container {
  max-width: 700px; /* 缩窄阅读宽度，视线移动更舒适 */
  margin: 0 auto;
}

.article-meta { 
  margin-bottom: 60px; 
}
.title { 
  font-size: 32px; 
  font-weight: normal; /* 去掉粗体，更显柔和 */
  color: #f1f5f9; 
  margin-bottom: 25px; 
  line-height: 1.5; 
  letter-spacing: 1px;
}
.info { 
  color: #64748b; 
  font-size: 13px; 
  letter-spacing: 2px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
.divider { margin: 0 15px; font-weight: 300; opacity: 0.5; }

/* === 核心：沉浸式文学排版 === */
.literary-body :deep(h1), 
.literary-body :deep(h2), 
.literary-body :deep(h3) {
  color: #f8fafc;
  margin-top: 2.5em;
  margin-bottom: 1em;
  font-weight: normal;
  letter-spacing: 1.5px;
  position: relative;
}

.literary-body :deep(p) {
  font-size: 17px;
  line-height: 2.2; /* 超大行距，给文字呼吸的空间 */
  color: #cbd5e1;
  margin-bottom: 1.8em;
  letter-spacing: 0.5px;
  text-align: justify; /* 两端对齐，段落更齐整 */
}

.literary-body :deep(a) { 
  color: #cbd5e1; 
  text-decoration: none; 
  border-bottom: 1px dashed #64748b;
  padding-bottom: 2px;
  transition: all 0.3s;
}
.literary-body :deep(a:hover) { 
  color: #fff; 
  border-bottom-color: #fff;
}

/* 诗意感拉满的引用块 */
.literary-body :deep(blockquote) {
  border-left: none;
  background: transparent;
  padding: 10px 40px;
  margin: 40px 0;
  color: #94a3b8;
  font-size: 16px;
  line-height: 2;
  position: relative;
}
.literary-body :deep(blockquote::before) {
  content: "“";
  position: absolute;
  left: 0;
  top: -20px;
  font-size: 60px;
  color: rgba(255, 255, 255, 0.05);
  font-family: serif;
}

.literary-body :deep(img) {
  max-width: 100%;
  border-radius: 4px;
  margin: 30px 0;
  filter: grayscale(20%); /* 稍微降低一点点饱和度，融入暗色文学环境 */
  transition: filter 0.5s;
}
.literary-body :deep(img:hover) {
  filter: grayscale(0%);
}

.article-ending {
  margin-top: 80px;
  display: flex;
  justify-content: center;
}
.ending-dot {
  width: 6px;
  height: 6px;
  background-color: #334155;
  border-radius: 50%;
  position: relative;
}
.ending-dot::before, .ending-dot::after {
  content: "";
  position: absolute;
  top: 0;
  width: 4px;
  height: 4px;
  background-color: #334155;
  border-radius: 50%;
  margin-top: 1px;
}
.ending-dot::before { left: -20px; }
.ending-dot::after { right: -20px; }

.animate-fade-in { animation: fadeIn 1s ease-out forwards; }
@keyframes fadeIn { 
  from { opacity: 0; transform: translateY(15px); } 
  to { opacity: 1; transform: translateY(0); } 
}
</style>