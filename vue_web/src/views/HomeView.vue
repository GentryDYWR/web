<template>
  <div class="home-universe" :class="`hover-${hoverSide}`" @mouseleave="hoverSide = 'center'">
    
    <div class="split-pane left-pane" @mouseenter="hoverSide = 'left'" @click="enterZone('logic')">
      <div class="wallpaper-left"></div>
      <canvas ref="logicCanvasRef" class="topo-canvas"></canvas>
      <div class="content-wrapper">
        <div class="bg-overlay"></div>
        <h1 class="pane-title text-uppercase">Logic</h1>
        <p class="pane-desc">随笔 / 备忘录 / 摘抄</p>
        <button class="explore-btn btn btn-outline-light mt-4" @click.stop="enterZone('logic')">进入逻辑区</button>
      </div>
    </div>

    <div class="split-pane right-pane" @mouseenter="hoverSide = 'right'" @click="enterZone('vision')">
      <div class="wallpaper-right"></div>
      <div class="glow-overlay"></div>
      <div class="content-wrapper">
        <div class="bg-overlay"></div>
        <h1 class="pane-title text-uppercase">Vision</h1>
        <p class="pane-desc">电影 / 书籍 / 像素游戏</p>
        <button class="explore-btn btn btn-outline-light mt-4" @click.stop="enterZone('vision')">进入感知区</button>
      </div>
    </div>

    <div 
      class="bottom-arc-zone"
      @mouseenter="hoverSide = 'bottom-active'"
      @mouseleave="hoverSide = 'center'"
    >
      <div class="arc-trigger-line"></div>
      
      <div 
        class="core-capsule" 
        :class="[{ 'expanded-state': hoverSide === 'bottom-active' }, `pos-${hoverSide}`]"
        :style="capsuleStyle"
        @mousemove="handleTilt"
        @mouseleave="resetTilt"
      >
        <div class="capsule-collapsed">
          <span class="pulse-dot"></span>
        </div>
        
        <div class="capsule-expanded">
          <div class="avatar-box">
            <div class="placeholder-avatar">G</div> 
          </div>
          <div class="info-box">
            <h5 class="my-name">GentyDYWR</h5>
            <p class="my-title">Developer & Creator</p>
            <div class="social-links">
              <span class="social-icon" @click.stop>GitHub</span>
              <span class="social-icon" @click.stop>Mail</span>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'

const router = useRouter()
const hoverSide = ref('center')
const logicCanvasRef = ref(null)

const tiltX = ref(0)
const tiltY = ref(0)

const capsuleStyle = computed(() => ({
  transform: `perspective(600px) rotateX(${tiltY.value}deg) rotateY(${tiltX.value}deg)`
}))

const handleTilt = (e) => {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  tiltX.value = (x / rect.width) * 15 
  tiltY.value = -(y / rect.height) * 15
}

const resetTilt = () => {
  tiltX.value = 0
  tiltY.value = 0
}

// 🎬 影院级过渡动效 (解决点 2：碎片化平滑过渡)
const enterZone = (zone) => {
  if (zone === 'logic') {
    gsap.to('.right-pane', { opacity: 0, x: 300, scale: 0.9, duration: 0.7, ease: 'power3.inOut' })
    gsap.to('.left-pane', { flex: 2, duration: 0.7, ease: 'power3.inOut' })
    gsap.to('.bottom-arc-zone', { opacity: 0, y: 100, duration: 0.5 })
    setTimeout(() => router.push('/logic'), 650)
  } else if (zone === 'vision') {
    gsap.to('.left-pane', { opacity: 0, x: -300, scale: 0.9, duration: 0.7, ease: 'power3.inOut' })
    gsap.to('.right-pane', { flex: 2, duration: 0.7, ease: 'power3.inOut' })
    gsap.to('.bottom-arc-zone', { opacity: 0, y: 100, duration: 0.5 })
    setTimeout(() => router.push('/vision'), 650)
  }
}

/* --- Canvas 科技拓扑粒子引擎 --- */
let animationFrameId = null
const initLogicCanvas = () => {
  const canvas = logicCanvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')

  canvas.width = canvas.parentElement.clientWidth
  canvas.height = canvas.parentElement.clientHeight

  window.addEventListener('resize', () => {
    if (canvas) {
      canvas.width = canvas.parentElement.clientWidth
      canvas.height = canvas.parentElement.clientHeight
    }
  })

  const particles = Array.from({ length: 45 }).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
    radius: Math.random() * 2 + 1
  }))

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = 'rgba(0, 242, 254, 0.35)'
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.08)'

    particles.forEach(p => {
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1

      ctx.beginPath()
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
      ctx.fill()
    })

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.stroke()
        }
      }
    }
    animationFrameId = requestAnimationFrame(draw)
  }
  draw()
}

onMounted(() => {
  initLogicCanvas()
})

onUnmounted(() => {
  if (animationFrameId) cancelAnimationFrame(animationFrameId)
})
</script>

<style scoped>
.home-universe {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  position: relative;
  background-color: #080a10;
}

.split-pane {
  position: relative;
  height: 100%;
  flex: 1; 
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.7s cubic-bezier(0.25, 1, 0.5, 1);
  overflow: hidden;
  cursor: pointer;
}

.left-pane { 
  background-color: #0b0f19; 
}
.wallpaper-left {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background-image: url('@/assets/zuotu.jpg');
  background-size: cover;
  background-position: center;
  z-index: 0;
  filter: brightness(0.55);
}

.topo-canvas {
  position: absolute;
  top: 0; left: 0;
  z-index: 1;
  pointer-events: none;
}

.right-pane { 
  background-color: #0f2027; 
}
.wallpaper-right {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background-image: url('@/assets/youtu.png');
  background-size: cover;
  background-position: center;
  z-index: 0;
  filter: brightness(0.65);
}

.glow-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: radial-gradient(circle at center, rgba(121, 40, 202, 0.35) 0%, transparent 80%);
  z-index: 1;
  pointer-events: none;
}

.bg-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(8, 10, 16, 0.45);
  transition: background 0.5s ease;
  z-index: 1;
}

.home-universe.hover-left .left-pane { flex: 1.5; }
.home-universe.hover-left .left-pane .bg-overlay { background: rgba(8, 10, 16, 0.15); }
.home-universe.hover-left .left-pane .pane-title { transform: scale(1.08); letter-spacing: 14px; }
.home-universe.hover-left .left-pane .explore-btn { opacity: 1; transform: translateY(0); }

.home-universe.hover-right .right-pane { flex: 1.5; }
.home-universe.hover-right .right-pane .bg-overlay { background: rgba(8, 10, 16, 0.15); }
.home-universe.hover-right .right-pane .pane-title { transform: scale(1.08); letter-spacing: 14px; }
.home-universe.hover-right .right-pane .explore-btn { opacity: 1; transform: translateY(0); }

.content-wrapper {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #fff;
  pointer-events: none;
}

.pane-title {
  font-size: 4.5rem;
  font-weight: 900;
  letter-spacing: 8px;
  margin-bottom: 1rem;
  transition: all 0.5s ease;
  color: #f8fafc;
  text-shadow: 0 4px 15px rgba(0,0,0,0.5);
}

.pane-desc {
  font-size: 1.3rem;
  opacity: 0.85;
  letter-spacing: 3px;
  text-shadow: 0 2px 8px rgba(0,0,0,0.5);
}

.explore-btn {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.4s ease;
  position: relative;
  z-index: 10;
  pointer-events: auto;
  border-radius: 30px;
  padding: 10px 30px;
  font-weight: 600;
  letter-spacing: 2px;
  border-color: #00f2fe;
  color: #00f2fe;
}
.explore-btn:hover {
  background: #00f2fe;
  color: #080a10;
  box-shadow: 0 0 20px #00f2fe;
}

/* === 底部弧形感应区 === */
.bottom-arc-zone {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 140px; /* 触控交互高度 */
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding-bottom: 20px;
  /* 隐形平滑过渡以防突变 */
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); 
}

/* 隐形触碰区的边缘微光提示 */
.arc-trigger-line {
  position: absolute;
  top: 0; left: 30%; right: 30%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #00f2fe, transparent);
  opacity: 0.4;
  transition: opacity 0.4s;
}
.bottom-arc-zone:hover .arc-trigger-line {
  opacity: 1;
  box-shadow: 0 0 10px #00f2fe;
}

/* 核心视差悬浮舱（默认隐藏在底部，形态为收缩点） */
.core-capsule {
  position: relative;
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); /* 弹跳回弹质感 */
  transform-style: preserve-3d;
  transform: translateY(40px) scale(0.8); /* 沉底且偏小 */
  opacity: 0.6;
}

/* 触发弧形区时：悬浮舱升起并微微放大，变更为高亮状态 */
.bottom-arc-zone:hover .core-capsule,
.core-capsule.expanded-state {
  transform: translateY(-20px) scale(1.1);
  opacity: 1;
}

.capsule-collapsed {
  width: 50px;
  height: 50px;
  background: rgba(0, 242, 254, 0.15);
  backdrop-filter: blur(12px);
  border: 1.5px solid rgba(0, 242, 254, 0.4);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.4s ease;
  cursor: pointer;
  transform: translateZ(20px);
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.3);
}
.pulse-dot {
  width: 12px;
  height: 12px;
  background-color: #00f2fe;
  border-radius: 50%;
  box-shadow: 0 0 15px #00f2fe;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(0, 242, 254, 0.7); }
  70% { transform: scale(1); box-shadow: 0 0 0 15px rgba(0, 242, 254, 0); }
  100% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(0, 242, 254, 0); }
}

.capsule-expanded {
  position: absolute;
  bottom: 70px;
  left: 50%;
  transform: translateX(-50%);
  width: 280px;
  padding: 20px;
  background: rgba(16, 20, 30, 0.85);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 242, 254, 0.2);
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(0, 242, 254, 0.15);
  display: flex;
  align-items: center;
  gap: 15px;
  
  opacity: 0;
  transform: translateX(-50%) scale(0.5) translateZ(30px);
  pointer-events: none;
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

/* 保持悬浮舱交互：只要在弧形区内或者自身悬停，名片即展开 */
.bottom-arc-zone:hover .core-capsule .capsule-collapsed,
.core-capsule.expanded-state .capsule-collapsed { opacity: 0; transform: scale(0); }

.bottom-arc-zone:hover .core-capsule .capsule-expanded,
.core-capsule.expanded-state .capsule-expanded { 
  opacity: 1; 
  transform: translateX(-50%) scale(1) translateZ(30px); 
  pointer-events: auto; 
}

.avatar-box .placeholder-avatar {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #7928ca 0%, #00f2fe 100%);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  box-shadow: 0 0 10px #00f2fe;
}
.info-box { color: #fff; text-align: left; }
.my-name { margin: 0 0 5px 0; font-weight: 700; letter-spacing: 1px; }
.my-title { font-size: 12px; color: #94a3b8; margin: 0 0 10px 0; }
.social-links { display: flex; gap: 10px; }
.social-icon {
  font-size: 12px; padding: 4px 10px;
  background: rgba(255, 255, 255, 0.08); border-radius: 10px; cursor: pointer; transition: all 0.3s;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.social-icon:hover { background: #00f2fe; color: #080a10; border-color: #00f2fe; }
</style>