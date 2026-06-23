<template>
  <div class="logic-zone animate-fade-in">
    <div class="logic-header d-flex justify-content-between align-items-center">
      <button class="back-home-btn" @click="$router.push('/')">
        <i class="bi bi-arrow-left-short"></i> 返回双宇宙
      </button>
      <div class="nav-pill-group">
        <button v-for="tab in ['articles', 'memos', 'excerpts']" :key="tab"
          :class="['nav-pill-item', { active: activeTab === tab }]" @click="activeTab = tab">
          {{ tab === 'articles' ? '随笔集' : tab === 'memos' ? '灵感便签' : '文字馆' }}
        </button>
      </div>
    </div>

    <div v-if="activeTab === 'articles'" class="tab-content-wrapper">
      <div class="row g-4">
        <div class="col-md-8 mx-auto" v-for="article in realArticles" :key="article.id">
          <div class="article-minimal-card">
            <div class="article-meta">
              <span class="date">{{ formatDate(article.createdAt || article.date) }}</span>
              <span class="category-tag">{{ article.category || '未分类' }}</span>
            </div>
            <h2 class="article-title">{{ article.title }}</h2>
            <p class="article-summary">{{ article.summary || (article.content ? article.content.substring(0, 100) + '...' : '暂无内容') }}</p>
            <div class="article-footer d-flex justify-content-between align-items-center mt-4">
              <span class="read-time"><i class="bi bi-clock"></i> 极简阅读</span>
              <button class="read-more-btn" @click="$router.push(`/article/${article.id}`)">阅读全文 <i class="bi bi-arrow-right"></i></button>
            </div>
          </div>
        </div>
        <div class="col-12 text-center py-5 text-muted" v-if="realArticles.length === 0">暂无随笔数据</div>
      </div>
    </div>

    <div v-if="activeTab === 'memos'" class="tab-content-wrapper animate-slide-up">
      <div class="corkboard-container">
        <div class="row row-cols-1 row-cols-md-3 g-4">
          <div class="col" v-for="(memo, index) in realMemos" :key="memo.id">
            <div class="sticky-note-card" :style="{ transform: `rotate(${getRandomRotation(index)}deg)`, borderTopColor: memo.color || '#409EFF' }">
              <div class="note-pin"></div>
              <div class="note-time">{{ formatDate(memo.createdAt || memo.date) }}</div>
              <div class="note-content">
                <p>{{ memo.content || memo.text }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center py-5 text-muted" v-if="realMemos.length === 0">墙上空空如也，快去后台贴张便签吧</div>
      </div>
    </div>

    <div v-if="activeTab === 'excerpts'" class="tab-content-wrapper animate-slide-up">
      <div class="excerpt-gallery">
        <div class="excerpt-row" v-for="excerpt in realExcerpts" :key="excerpt.id">
          <div class="excerpt-card mx-auto">
            <div class="quote-icon-bg">“</div>
            <div class="excerpt-body">
              <span class="drop-cap">{{ (excerpt.content || excerpt.text || ' ').charAt(0) }}</span>
              <span class="text-rest">{{ (excerpt.content || excerpt.text || '').slice(1) }}</span>
            </div>
            <div class="excerpt-source">— 《{{ excerpt.source || '未知来源' }}》 · {{ excerpt.author || '佚名' }}</div>
          </div>
        </div>
        <div class="text-center py-5 text-muted" v-if="realExcerpts.length === 0">尚未收录任何摘抄</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import dayjs from 'dayjs'
// 一次性导入写好的三个接口
import { getArticleList, getMemoList, getExcerptList } from '@/api/front'

const activeTab = ref('articles')
const realArticles = ref([])
const realMemos = ref([])
const realExcerpts = ref([])

onMounted(async () => {
  // 随笔请求
  try {
    const resA = await getArticleList()
    realArticles.value = resA.data || resA || []
  } catch (e) { console.error('随笔失败:', e) }

  // 备忘录请求
  try {
    const resM = await getMemoList()
    realMemos.value = resM.data || resM || []
  } catch (e) { console.error('备忘录失败:', e) }

  // 摘抄请求
  try {
    const resE = await getExcerptList()
    realExcerpts.value = resE.data || resE || []
  } catch (e) { console.error('摘抄失败:', e) }
})

const formatDate = (dateString) => {
  if (!dateString) return '刚刚'
  return dayjs(dateString).format('YYYY年MM月DD日')
}

const getRandomRotation = (index) => {
  const rotations = [-2.5, 1.8, -1.2, 2.3, -2, 1.5]
  return rotations[index % rotations.length]
}
</script>

<style scoped>
/* 此处的 CSS 和上一版完全一致，没有改动 */
.logic-zone { min-height: 100vh; background-color: #0b0f19; color: #e2e8f0; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
.logic-header { max-width: 1200px; margin: 0 auto 50px auto; }
.back-home-btn { background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #94a3b8; padding: 8px 16px; border-radius: 30px; cursor: pointer; transition: all 0.3s; }
.back-home-btn:hover { color: #fff; border-color: #409EFF; box-shadow: 0 0 15px rgba(64, 159, 255, 0.3); }
.nav-pill-group { background: rgba(255, 255, 255, 0.03); padding: 4px; border-radius: 40px; border: 1px solid rgba(255, 255, 255, 0.05); }
.nav-pill-item { background: transparent; border: none; color: #64748b; padding: 8px 24px; border-radius: 30px; font-weight: 500; cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.nav-pill-item.active { background: #409EFF; color: #fff; box-shadow: 0 4px 12px rgba(64, 159, 255, 0.3); }
.tab-content-wrapper { max-width: 1200px; margin: 0 auto; }
.article-minimal-card { background: rgba(255, 255, 255, 0.01); border: 1px solid rgba(255, 255, 255, 0.04); padding: 35px; border-radius: 16px; transition: all 0.4s ease; }
.article-minimal-card:hover { background: rgba(255, 255, 255, 0.03); border-color: rgba(64, 159, 255, 0.3); transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
.article-meta { font-size: 13px; color: #64748b; margin-bottom: 12px; display: flex; gap: 15px; }
.category-tag { color: #409EFF; font-weight: 600; }
.article-title { font-size: 24px; font-weight: 700; color: #f8fafc; margin-bottom: 15px; }
.article-summary { color: #94a3b8; line-height: 1.7; font-size: 15px; }
.read-time { font-size: 13px; color: #475569; }
.read-more-btn { background: transparent; border: none; color: #409EFF; font-weight: 500; cursor: pointer; transition: gap 0.2s; }
.read-more-btn:hover { gap: 8px; color: #66b1ff; }
.sticky-note-card { background: #1e293b; border-top: 5px solid #409EFF; padding: 25px; min-height: 250px; border-radius: 4px; position: relative; box-shadow: 5px 5px 15px rgba(0,0,0,0.4); display: flex; flex-direction: column; justify-content: space-between; transition: all 0.3s ease; }
.sticky-note-card:hover { transform: scale(1.05) rotate(0deg) !important; z-index: 5; box-shadow: 10px 15px 25px rgba(0,0,0,0.6); }
.note-pin { width: 12px; height: 12px; background: #ef4444; border-radius: 50%; position: absolute; top: -6px; left: 50%; transform: translateX(-50%); box-shadow: 0 2px 4px rgba(0,0,0,0.3); }
.note-time { font-size: 11px; color: #475569; font-family: monospace; }
.note-content { color: #cbd5e1; font-size: 14px; line-height: 1.6; margin: 15px 0; flex-grow: 1; }
.excerpt-gallery { padding: 20px 0; }
.excerpt-card { max-width: 750px; background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.02); padding: 60px; border-radius: 24px; position: relative; margin-bottom: 40px; overflow: hidden; }
.quote-icon-bg { position: absolute; top: -20px; left: 20px; font-size: 150px; color: rgba(255,255,255,0.02); font-family: serif; pointer-events: none; }
.excerpt-body { font-size: 20px; line-height: 1.8; color: #e2e8f0; letter-spacing: 1px; margin-bottom: 30px; position: relative; z-index: 2; }
.drop-cap { font-size: 45px; font-weight: bold; color: #409EFF; float: left; line-height: 1; margin-right: 10px; font-family: Georgia, serif; }
.excerpt-source { text-align: right; color: #64748b; font-size: 14px; font-style: italic; }
.animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.animate-slide-up { animation: slideUp 0.5s ease-out forwards; }
@keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
</style>