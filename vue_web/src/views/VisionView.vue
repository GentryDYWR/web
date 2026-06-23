<template>
  <div class="vision-zone animate-fade-in" :style="{ '--dynamic-glow': currentGlowColor }">
    <div class="glow-bg"></div>

    <div class="vision-header d-flex justify-content-between align-items-center relative-z">
      <button class="back-home-btn" @click="$router.push('/')">
        <i class="bi bi-arrow-left-short"></i> 返回双宇宙
      </button>
      
      <div class="nav-pill-group">
        <button 
          v-for="tab in ['movies', 'books', 'games']" 
          :key="tab"
          :class="['nav-pill-item', { active: activeTab === tab }]"
          @click="activeTab = tab"
        >
          {{ tab === 'movies' ? '私人影院' : tab === 'books' ? '木质书架' : '像素游戏' }}
        </button>
      </div>
    </div>

    <div v-if="activeTab === 'movies'" class="tab-content-wrapper relative-z">
      <div class="movie-showcase" v-if="realMovies.length > 0">
        <div 
          class="movie-poster-card" 
          v-for="movie in realMovies" 
          :key="movie.id"
          @mouseenter="currentGlowColor = movie.themeColor || 'rgba(0, 242, 254, 0.15)'"
          @mouseleave="currentGlowColor = 'transparent'"
        >
          <div class="poster-placeholder" :style="{ backgroundImage: `url(${getImageUrl(movie.pic)})` }">
            <span class="movie-rating"><i class="bi bi-star-fill text-warning"></i> {{ movie.rating || '9.0' }}</span>
          </div>
          <div class="movie-info">
            <h3 class="movie-title">{{ movie.title || movie.name }}</h3>
            <p class="movie-director">{{ movie.director || '暂无编排' }}</p>
          </div>
        </div>
      </div>
      <div class="text-center py-5 text-muted relative-z" v-else>
        <div class="spinner-border text-info mb-3" role="status"></div>
        <p>正在拉取胶片数据...</p>
      </div>
    </div>

    <div v-if="activeTab === 'books'" class="tab-content-wrapper relative-z animate-slide-up">
      <div class="row g-5 justify-content-center" v-if="realBooks.length > 0">
        <div class="col-auto" v-for="book in realBooks" :key="book.id">
          <div class="book-card-3d">
            <div class="book-spine" :style="{ backgroundColor: book.color || '#2c3e50' }"></div>
            <div class="book-cover" :style="{ backgroundImage: `url(${getImageUrl(book.pic)})` }">
              <div class="cover-mask">
                <h4 class="book-title">{{ book.title || book.name }}</h4>
                <p class="book-author">{{ book.author || '佚名' }}</p>
              </div>
            </div>
            <div class="book-progress-bar">
              <div class="progress-fill" :style="{ width: book.progress || '100%' }"></div>
            </div>
            <div class="progress-text">{{ book.progress || '100%' }} 已读</div>
          </div>
        </div>
      </div>
      <div class="text-center py-5 text-muted relative-z" v-else>
        <div class="spinner-border text-info mb-3" role="status"></div>
        <p>正在拼装书架...</p>
      </div>
    </div>

    <div v-if="activeTab === 'games'" class="tab-content-wrapper relative-z animate-slide-up">
      <div class="scanlines"></div>
      
      <div class="game-iso-grid" v-if="realGames.length > 0">
        <div class="game-iso-item" v-for="game in realGames" :key="game.id">
          <div class="iso-card" :style="{ '--game-color': game.color || '#00f2fe' }">
            <div class="iso-face top-face">
              <i class="bi bi-controller game-icon"></i>
              <h3 class="pixel-text title">{{ game.name || game.title }}</h3>
              <p class="pixel-text desc">{{ game.type || 'HD-2D Game' }}</p>
            </div>
            <div class="iso-face left-face"></div>
            <div class="iso-face bottom-face"></div>
          </div>
        </div>
      </div>
      <div class="text-center py-5 text-muted relative-z" v-else>
        <div class="spinner-border text-info mb-3" role="status"></div>
        <p>初始化卡带中...</p>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getMovieList, getBookList, getGameList } from '@/api/front'

const activeTab = ref('movies')
const currentGlowColor = ref('transparent')

const realMovies = ref([])
const realBooks = ref([])
const realGames = ref([])

// ✨ 路径拼接函数：将数据库取出的 /images/xxx.jpg 拼接为可访问的全路径
// 根据你的 vue.config.js 代理配置，如果是代理到 3000，直接拼接 /api 或直接访问后端地址
const getImageUrl = (path) => {
  if (!path) return ''
  // 如果路径本身已经是 http 开头，直接返回
  if (path.startsWith('http')) return path
  // 结合你的后端静态托管服务路径，直接映射至 3000 端口服务
  return `http://localhost:3000${path}`
}

onMounted(async () => {
  try {
    const resM = await getMovieList()
    realMovies.value = resM.data || resM || []
  } catch (e) { console.error(e) }

  try {
    const resB = await getBookList()
    realBooks.value = resB.data || resB || []
  } catch (e) { console.error(e) }

  try {
    const resG = await getGameList()
    realGames.value = resG.data || resG || []
  } catch (e) { console.error(e) }
})
</script>

<style scoped>
.vision-zone {
  min-height: 100vh;
  background-color: #080a10;
  color: #fff;
  padding: 40px 20px;
  position: relative;
  overflow-x: hidden;
  transition: all 0.8s ease;
}

.glow-bg {
  position: fixed;
  top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 150vw; height: 150vh;
  background: radial-gradient(circle, var(--dynamic-glow) 0%, transparent 60%);
  transition: background 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
  z-index: 0;
}

.relative-z {
  position: relative;
  z-index: 10;
}

.vision-header {
  max-width: 1200px;
  margin: 0 auto 50px auto;
}
.back-home-btn {
  background: transparent;
  border: 1px solid rgba(0, 242, 254, 0.4);
  color: #00f2fe;
  padding: 8px 20px;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.4s;
  letter-spacing: 1px;
}
.back-home-btn:hover { background: #00f2fe; color: #080a10; box-shadow: 0 0 15px #00f2fe; }

.nav-pill-group {
  background: rgba(255, 255, 255, 0.03);
  padding: 4px;
  border-radius: 40px;
  border: 1px solid rgba(255,255,255,0.05);
}
.nav-pill-item {
  background: transparent;
  border: none;
  color: #94a3b8;
  padding: 8px 26px;
  border-radius: 30px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.4s;
  letter-spacing: 1px;
}
.nav-pill-item.active {
  background: #7928ca;
  color: #fff;
  box-shadow: 0 4px 15px rgba(121, 40, 202, 0.4);
}

.tab-content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

/* ==========================================
   🎬 私人影院
   ========================================== */
.movie-showcase {
  display: flex;
  gap: 30px;
  justify-content: center;
  flex-wrap: wrap;
  padding: 20px 0;
}
.movie-poster-card {
  width: 240px;
  cursor: pointer;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.movie-poster-card:hover {
  transform: scale(1.05) translateY(-10px);
}
.poster-placeholder {
  width: 100%;
  height: 360px;
  border-radius: 12px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.5);
  position: relative;
  margin-bottom: 15px;
  background-size: cover;
  background-position: center;
  border: 1px solid rgba(255,255,255,0.1);
}
.movie-rating {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0,0,0,0.7);
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  backdrop-filter: blur(5px);
  color: #00f2fe;
  border: 1px solid rgba(0, 242, 254, 0.3);
}
.movie-title {
  font-size: 18px;
  font-weight: bold;
  margin: 0 0 5px 0;
  letter-spacing: 1px;
  color: #f8fafc;
}
.movie-director {
  color: #64748b;
  font-size: 13px;
  margin: 0;
}

/* ==========================================
   📚 木质书架
   ========================================== */
.book-card-3d {
  width: 200px;
  height: 280px;
  position: relative;
  perspective: 1000px;
  transform-style: preserve-3d;
  transition: transform 0.5s ease;
  cursor: pointer;
}
.book-card-3d:hover {
  transform: rotateY(-20deg) scale(1.05);
}
.book-cover {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 4px 12px 12px 4px;
  background-size: cover;
  background-position: center;
  box-shadow: inset 4px 0 10px rgba(0,0,0,0.2), 5px 5px 25px rgba(0,0,0,0.5);
  z-index: 2;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.1);
}
.cover-mask {
  width: 100%; height: 100%;
  background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%);
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #fff;
}
.book-spine {
  position: absolute;
  width: 20px;
  height: 100%;
  left: -20px;
  top: 0;
  transform-origin: right center;
  transform: rotateY(-90deg);
  border-radius: 4px 0 0 4px;
  filter: brightness(0.7);
  box-shadow: -5px 0 10px rgba(0,0,0,0.3);
}
.book-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.3;
  color: #f8fafc;
  text-shadow: 0 2px 5px #000;
}
.book-author {
  font-size: 13px;
  color: #cbd5e1;
}
.book-progress-bar {
  position: absolute;
  bottom: 25px;
  left: 20px;
  right: 20px;
  height: 4px;
  background: rgba(255,255,255,0.2);
  border-radius: 2px;
  z-index: 3;
}
.progress-fill {
  height: 100%;
  background: #00f2fe;
  border-radius: 2px;
  box-shadow: 0 0 5px #00f2fe;
}
.progress-text {
  position: absolute;
  bottom: 8px;
  left: 20px;
  font-size: 11px;
  color: #94a3b8;
  z-index: 3;
}

/* ==========================================
   🖼️ 像素游戏
   ========================================== */
.scanlines {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
  background-size: 100% 4px, 6px 100%;
  pointer-events: none;
  z-index: 20;
}

.game-iso-grid {
  display: flex;
  gap: 80px;
  justify-content: center;
  align-items: center;
  padding: 100px 0;
  perspective: 1200px;
}

.game-iso-item {
  width: 220px;
  height: 220px;
}

.iso-card {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transform: rotateX(55deg) rotateZ(-45deg);
  transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
}

.iso-card:hover {
  transform: rotateX(50deg) rotateZ(-40deg) translateZ(30px);
}

.iso-face {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.top-face {
  width: 100%;
  height: 100%;
  background: rgba(18, 20, 28, 0.95);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 20px;
  box-shadow: inset 0 0 20px rgba(0,0,0,0.6);
  transition: all 0.4s ease;
}

.iso-card:hover .top-face {
  background: rgba(26, 30, 42, 0.95);
  border-color: var(--game-color);
  box-shadow: inset 0 0 30px rgba(0,0,0,0.8), 0 0 25px var(--game-color);
}

.left-face {
  width: 25px;
  height: 100%;
  left: -25px;
  top: 0;
  background: #0f1218;
  transform-origin: right;
  transform: rotateY(-90deg);
  transition: background 0.4s ease;
}
.iso-card:hover .left-face { background: #171b24; }

.bottom-face {
  width: 100%;
  height: 25px;
  bottom: -25px;
  left: 0;
  background: #0a0c10;
  transform-origin: top;
  transform: rotateX(-90deg);
  transition: background 0.4s ease;
}
.iso-card:hover .bottom-face { background: #12151c; }

.pixel-text {
  font-family: 'Courier New', Courier, monospace;
  text-transform: uppercase;
  letter-spacing: 2px;
}
.title {
  font-size: 22px;
  font-weight: bold;
  color: #fff;
  margin: 15px 0 5px 0;
  text-shadow: 2px 2px 0px #000;
}
.desc {
  font-size: 13px;
  color: var(--game-color);
  font-weight: bold;
  text-shadow: 1px 1px 0px #000;
}
.game-icon {
  font-size: 45px;
  color: #475569;
  transition: color 0.4s ease;
}
.iso-card:hover .game-icon {
  color: var(--game-color);
  text-shadow: 0 0 10px var(--game-color);
}

.animate-slide-up { animation: slideUp 0.5s ease-out forwards; }
@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
</style>

