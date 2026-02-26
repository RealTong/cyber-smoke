# Cyber Smoke 赛博抽烟 Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 构建一个写实风格的赛博抽烟 Web App，用户可长按抽烟（触发声音+燃烧+烟雾），点击弹烟灰，从烟盒形式切换香烟品牌。

**Architecture:** React + TypeScript 前端，Three.js WebGL 渲染烟雾粒子系统，香烟主体用手绘 SVG 表现各品牌特征，交互层通过 pointer events 监听长按/点击。

**Tech Stack:** React 19, TypeScript, Three.js, Vite, Web Audio API（抽烟音效）

---

## Task 1: 安装依赖 & 清理模板

**Files:**
- Modify: `package.json`
- Modify: `src/App.tsx`
- Modify: `src/App.css`
- Modify: `src/index.css`

**Step 1: 安装 Three.js**

```bash
cd /Users/realtong/Developer/cyber-smoke
bun add three @types/three
```

Expected: `bun.lock` 更新，`node_modules/three` 出现

**Step 2: 清空 App.tsx 为最简骨架**

```tsx
// src/App.tsx
import './App.css'

function App() {
  return (
    <div className="app">
      <h1>cyber smoke</h1>
    </div>
  )
}

export default App
```

**Step 3: 清空 App.css，设置全局背景**

```css
/* src/App.css */
.app {
  width: 100vw;
  height: 100vh;
  background: #1a1008;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
```

**Step 4: 清空 index.css**

```css
/* src/index.css */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: system-ui, sans-serif;
  background: #1a1008;
}
```

**Step 5: 启动开发服务器验证**

```bash
bun dev
```

Expected: 浏览器打开，显示暗棕色背景 + "cyber smoke" 文字

**Step 6: Commit**

```bash
git init
git add -A
git commit -m "chore: init project, install three.js"
```

---

## Task 2: 品牌数据 & 香烟 SVG 素材

**Files:**
- Create: `src/data/brands.ts`
- Create: `src/assets/cigarettes/zhonghua.svg`
- Create: `src/assets/cigarettes/liqun.svg`
- Create: `src/assets/cigarettes/furong.svg`
- Create: `src/assets/cigarettes/huangjinye.svg`
- Create: `src/assets/cigarettes/nanjing.svg`
- Create: `src/assets/cigarettes/huanghelu.svg`

**Step 1: 创建品牌数据文件**

```typescript
// src/data/brands.ts
export interface Brand {
  id: string
  name: string
  svgPath: string
  filterColor: string   // 烟嘴颜色
  bodyColor: string     // 烟纸颜色
  bandColor: string     // 品牌腰带颜色
  bandText: string      // 品牌文字
  bandTextColor: string
  description: string
}

export const BRANDS: Brand[] = [
  {
    id: 'zhonghua',
    name: '中华',
    svgPath: '/cigarettes/zhonghua.svg',
    filterColor: '#C8860A',
    bodyColor: '#F5F0E8',
    bandColor: '#D4001A',
    bandText: '中华',
    bandTextColor: '#FFD700',
    description: '上海烟草 · 经典红色',
  },
  {
    id: 'liqun',
    name: '利群',
    svgPath: '/cigarettes/liqun.svg',
    filterColor: '#B87333',
    bodyColor: '#FAFAF5',
    bandColor: '#1B4F8A',
    bandText: '利群',
    bandTextColor: '#FFFFFF',
    description: '杭州烟草 · 典雅蓝色',
  },
  {
    id: 'furong',
    name: '芙蓉王',
    svgPath: '/cigarettes/furong.svg',
    filterColor: '#A0522D',
    bodyColor: '#F8F4EE',
    bandColor: '#8B0000',
    bandText: '芙蓉王',
    bandTextColor: '#FFD700',
    description: '湖南烟草 · 尊贵暗红',
  },
  {
    id: 'huangjinye',
    name: '黄金叶',
    svgPath: '/cigarettes/huangjinye.svg',
    filterColor: '#CD853F',
    bodyColor: '#FFFFF0',
    bandColor: '#DAA520',
    bandText: '黄金叶',
    bandTextColor: '#4A3000',
    description: '河南烟草 · 金色典范',
  },
  {
    id: 'nanjing',
    name: '南京',
    svgPath: '/cigarettes/nanjing.svg',
    filterColor: '#8B6914',
    bodyColor: '#F5F5F0',
    bandColor: '#2F4F4F',
    bandText: '南京',
    bandTextColor: '#FFD700',
    description: '南京烟草 · 墨绿沉稳',
  },
  {
    id: 'huanghelu',
    name: '黄鹤楼',
    svgPath: '/cigarettes/huanghelu.svg',
    filterColor: '#B8860B',
    bodyColor: '#FFFEF8',
    bandColor: '#8B4513',
    bandText: '黄鹤楼',
    bandTextColor: '#FFD700',
    description: '湖北烟草 · 楼阁棕金',
  },
]
```

**Step 2: 创建各品牌香烟 SVG（中华）**

注意：SVG 尺寸 400×40，从左（燃烧端）到右（烟嘴端）

```svg
<!-- public/cigarettes/zhonghua.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 40" width="400" height="40">
  <!-- 烟体白色部分 -->
  <rect x="30" y="10" width="290" height="20" rx="0" fill="#F5F0E8"/>
  <!-- 烟体左端圆头 -->
  <ellipse cx="30" cy="20" rx="10" ry="10" fill="#F5F0E8"/>
  <!-- 烟嘴连接线 -->
  <rect x="318" y="10" width="2" height="20" fill="#C0B090"/>
  <!-- 品牌腰带（红色，靠近烟嘴） -->
  <rect x="250" y="10" width="70" height="20" fill="#D4001A"/>
  <!-- 品牌文字 -->
  <text x="285" y="24" text-anchor="middle" font-size="11" font-family="serif" fill="#FFD700" font-weight="bold">中华</text>
  <!-- 烟嘴（金黄色） -->
  <rect x="320" y="10" width="70" height="20" fill="#C8860A"/>
  <!-- 烟嘴右端圆头 -->
  <ellipse cx="390" cy="20" rx="10" ry="10" fill="#C8860A"/>
  <!-- 烟嘴纹理线 -->
  <line x1="335" y1="10" x2="335" y2="30" stroke="#A06010" stroke-width="0.5" opacity="0.5"/>
  <line x1="350" y1="10" x2="350" y2="30" stroke="#A06010" stroke-width="0.5" opacity="0.5"/>
  <line x1="365" y1="10" x2="365" y2="30" stroke="#A06010" stroke-width="0.5" opacity="0.5"/>
  <!-- 烟体纹理（纸张感） -->
  <line x1="30" y1="14" x2="320" y2="14" stroke="#E0D8CC" stroke-width="0.3" opacity="0.6"/>
  <line x1="30" y1="26" x2="320" y2="26" stroke="#E0D8CC" stroke-width="0.3" opacity="0.6"/>
</svg>
```

**Step 3: 创建利群 SVG**

```svg
<!-- public/cigarettes/liqun.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 40" width="400" height="40">
  <rect x="30" y="10" width="290" height="20" fill="#FAFAF5"/>
  <ellipse cx="30" cy="20" rx="10" ry="10" fill="#FAFAF5"/>
  <rect x="318" y="10" width="2" height="20" fill="#C0B090"/>
  <rect x="245" y="10" width="75" height="20" fill="#1B4F8A"/>
  <text x="282" y="24" text-anchor="middle" font-size="11" font-family="serif" fill="#FFFFFF" font-weight="bold">利群</text>
  <rect x="320" y="10" width="70" height="20" fill="#B87333"/>
  <ellipse cx="390" cy="20" rx="10" ry="10" fill="#B87333"/>
  <line x1="335" y1="10" x2="335" y2="30" stroke="#906020" stroke-width="0.5" opacity="0.5"/>
  <line x1="350" y1="10" x2="350" y2="30" stroke="#906020" stroke-width="0.5" opacity="0.5"/>
  <line x1="365" y1="10" x2="365" y2="30" stroke="#906020" stroke-width="0.5" opacity="0.5"/>
  <line x1="30" y1="14" x2="320" y2="14" stroke="#EEEEEE" stroke-width="0.3" opacity="0.6"/>
  <line x1="30" y1="26" x2="320" y2="26" stroke="#EEEEEE" stroke-width="0.3" opacity="0.6"/>
</svg>
```

**Step 4: 创建芙蓉王 SVG**

```svg
<!-- public/cigarettes/furong.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 40" width="400" height="40">
  <rect x="30" y="10" width="290" height="20" fill="#F8F4EE"/>
  <ellipse cx="30" cy="20" rx="10" ry="10" fill="#F8F4EE"/>
  <rect x="318" y="10" width="2" height="20" fill="#C0A080"/>
  <rect x="240" y="10" width="80" height="20" fill="#8B0000"/>
  <text x="280" y="24" text-anchor="middle" font-size="10" font-family="serif" fill="#FFD700" font-weight="bold">芙蓉王</text>
  <rect x="320" y="10" width="70" height="20" fill="#A0522D"/>
  <ellipse cx="390" cy="20" rx="10" ry="10" fill="#A0522D"/>
  <line x1="335" y1="10" x2="335" y2="30" stroke="#804020" stroke-width="0.5" opacity="0.5"/>
  <line x1="350" y1="10" x2="350" y2="30" stroke="#804020" stroke-width="0.5" opacity="0.5"/>
  <line x1="365" y1="10" x2="365" y2="30" stroke="#804020" stroke-width="0.5" opacity="0.5"/>
  <line x1="30" y1="14" x2="320" y2="14" stroke="#E8E0D8" stroke-width="0.3" opacity="0.6"/>
  <line x1="30" y1="26" x2="320" y2="26" stroke="#E8E0D8" stroke-width="0.3" opacity="0.6"/>
</svg>
```

**Step 5: 创建黄金叶 SVG**

```svg
<!-- public/cigarettes/huangjinye.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 40" width="400" height="40">
  <rect x="30" y="10" width="290" height="20" fill="#FFFFF0"/>
  <ellipse cx="30" cy="20" rx="10" ry="10" fill="#FFFFF0"/>
  <rect x="318" y="10" width="2" height="20" fill="#C0A060"/>
  <rect x="238" y="10" width="82" height="20" fill="#DAA520"/>
  <text x="279" y="24" text-anchor="middle" font-size="10" font-family="serif" fill="#4A3000" font-weight="bold">黄金叶</text>
  <rect x="320" y="10" width="70" height="20" fill="#CD853F"/>
  <ellipse cx="390" cy="20" rx="10" ry="10" fill="#CD853F"/>
  <line x1="335" y1="10" x2="335" y2="30" stroke="#A06830" stroke-width="0.5" opacity="0.5"/>
  <line x1="350" y1="10" x2="350" y2="30" stroke="#A06830" stroke-width="0.5" opacity="0.5"/>
  <line x1="365" y1="10" x2="365" y2="30" stroke="#A06830" stroke-width="0.5" opacity="0.5"/>
  <line x1="30" y1="14" x2="320" y2="14" stroke="#F0F0E0" stroke-width="0.3" opacity="0.6"/>
  <line x1="30" y1="26" x2="320" y2="26" stroke="#F0F0E0" stroke-width="0.3" opacity="0.6"/>
</svg>
```

**Step 6: 创建南京 SVG**

```svg
<!-- public/cigarettes/nanjing.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 40" width="400" height="40">
  <rect x="30" y="10" width="290" height="20" fill="#F5F5F0"/>
  <ellipse cx="30" cy="20" rx="10" ry="10" fill="#F5F5F0"/>
  <rect x="318" y="10" width="2" height="20" fill="#B09070"/>
  <rect x="250" y="10" width="70" height="20" fill="#2F4F4F"/>
  <text x="285" y="24" text-anchor="middle" font-size="11" font-family="serif" fill="#FFD700" font-weight="bold">南京</text>
  <rect x="320" y="10" width="70" height="20" fill="#8B6914"/>
  <ellipse cx="390" cy="20" rx="10" ry="10" fill="#8B6914"/>
  <line x1="335" y1="10" x2="335" y2="30" stroke="#6B4A10" stroke-width="0.5" opacity="0.5"/>
  <line x1="350" y1="10" x2="350" y2="30" stroke="#6B4A10" stroke-width="0.5" opacity="0.5"/>
  <line x1="365" y1="10" x2="365" y2="30" stroke="#6B4A10" stroke-width="0.5" opacity="0.5"/>
  <line x1="30" y1="14" x2="320" y2="14" stroke="#EBEBEB" stroke-width="0.3" opacity="0.6"/>
  <line x1="30" y1="26" x2="320" y2="26" stroke="#EBEBEB" stroke-width="0.3" opacity="0.6"/>
</svg>
```

**Step 7: 创建黄鹤楼 SVG**

```svg
<!-- public/cigarettes/huanghelu.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 40" width="400" height="40">
  <rect x="30" y="10" width="290" height="20" fill="#FFFEF8"/>
  <ellipse cx="30" cy="20" rx="10" ry="10" fill="#FFFEF8"/>
  <rect x="318" y="10" width="2" height="20" fill="#B09060"/>
  <rect x="235" y="10" width="85" height="20" fill="#8B4513"/>
  <text x="277" y="24" text-anchor="middle" font-size="10" font-family="serif" fill="#FFD700" font-weight="bold">黄鹤楼</text>
  <rect x="320" y="10" width="70" height="20" fill="#B8860B"/>
  <ellipse cx="390" cy="20" rx="10" ry="10" fill="#B8860B"/>
  <line x1="335" y1="10" x2="335" y2="30" stroke="#906800" stroke-width="0.5" opacity="0.5"/>
  <line x1="350" y1="10" x2="350" y2="30" stroke="#906800" stroke-width="0.5" opacity="0.5"/>
  <line x1="365" y1="10" x2="365" y2="30" stroke="#906800" stroke-width="0.5" opacity="0.5"/>
  <line x1="30" y1="14" x2="320" y2="14" stroke="#F0EEE0" stroke-width="0.3" opacity="0.6"/>
  <line x1="30" y1="26" x2="320" y2="26" stroke="#F0EEE0" stroke-width="0.3" opacity="0.6"/>
</svg>
```

**Step 8: Commit**

```bash
git add -A
git commit -m "feat: add brand data and cigarette SVGs"
```

---

## Task 3: 香烟主体组件 + 烟灰状态

**Files:**
- Create: `src/components/Cigarette/Cigarette.tsx`
- Create: `src/components/Cigarette/Cigarette.css`
- Create: `src/hooks/useSmoking.ts`

**Step 1: 创建 useSmoking hook**

```typescript
// src/hooks/useSmoking.ts
import { useState, useRef, useCallback } from 'react'

export interface SmokingState {
  isSmoking: boolean      // 是否正在抽（长按中）
  burnProgress: number    // 燃烧进度 0-1（影响香烟长度）
  ashLength: number       // 烟灰长度 0-40px
  isAshFalling: boolean   // 烟灰掉落动画
}

export function useSmoking() {
  const [state, setState] = useState<SmokingState>({
    isSmoking: false,
    burnProgress: 0,
    ashLength: 0,
    isAshFalling: false,
  })

  const smokingTimerRef = useRef<number | null>(null)
  const burnTimerRef = useRef<number | null>(null)

  const startSmoking = useCallback(() => {
    setState(s => ({ ...s, isSmoking: true }))
    // 每秒燃烧 0.002（完全燃烧需要约 500 秒）
    burnTimerRef.current = window.setInterval(() => {
      setState(s => ({
        ...s,
        burnProgress: Math.min(s.burnProgress + 0.002, 1),
        ashLength: Math.min(s.ashLength + 0.08, 40),
      }))
    }, 100)
  }, [])

  const stopSmoking = useCallback(() => {
    setState(s => ({ ...s, isSmoking: false }))
    if (burnTimerRef.current) {
      clearInterval(burnTimerRef.current)
      burnTimerRef.current = null
    }
  }, [])

  const flickAsh = useCallback(() => {
    if (state.ashLength > 2) {
      setState(s => ({ ...s, isAshFalling: true, ashLength: 0 }))
      setTimeout(() => {
        setState(s => ({ ...s, isAshFalling: false }))
      }, 600)
    }
  }, [state.ashLength])

  return { state, startSmoking, stopSmoking, flickAsh }
}
```

**Step 2: 创建 Cigarette 组件**

```tsx
// src/components/Cigarette/Cigarette.tsx
import { useEffect, useRef } from 'react'
import type { Brand } from '../../data/brands'
import type { SmokingState } from '../../hooks/useSmoking'
import './Cigarette.css'

interface Props {
  brand: Brand
  state: SmokingState
  onPointerDown: () => void
  onPointerUp: () => void
  onPointerLeave: () => void
  onClick: () => void
}

export function Cigarette({ brand, state, onPointerDown, onPointerUp, onPointerLeave, onClick }: Props) {
  const { isSmoking, burnProgress, ashLength } = state

  // 香烟剩余长度（0 = 全新，1 = 燃尽）
  const remainingWidth = 320 * (1 - burnProgress)

  return (
    <div
      className={`cigarette-wrapper ${isSmoking ? 'smoking' : ''}`}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
    >
      {/* 烟灰 */}
      {ashLength > 0 && (
        <div
          className={`ash ${state.isAshFalling ? 'falling' : ''}`}
          style={{ width: ashLength }}
        />
      )}

      {/* 燃烧端火星 */}
      {isSmoking && (
        <div className="ember">
          <div className="ember-core" />
          <div className="ember-glow" />
        </div>
      )}

      {/* 香烟 SVG */}
      <img
        src={brand.svgPath}
        alt={brand.name}
        className="cigarette-img"
        style={{
          width: remainingWidth + 80, // 80 = 烟嘴固定长度
          filter: isSmoking ? 'brightness(1.05)' : 'brightness(1)',
        }}
        draggable={false}
      />
    </div>
  )
}
```

**Step 3: 创建 Cigarette CSS**

```css
/* src/components/Cigarette/Cigarette.css */
.cigarette-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
  touch-action: none;
  transform: rotate(-15deg);
  transition: filter 0.2s;
}

.cigarette-wrapper.smoking {
  filter: drop-shadow(0 0 8px rgba(255, 160, 50, 0.6));
}

.cigarette-img {
  display: block;
  max-width: 400px;
  min-width: 120px;
  transition: width 0.3s ease;
}

/* 烟灰 */
.ash {
  position: absolute;
  left: -2px;
  top: 50%;
  transform: translateY(-50%) translateX(-100%);
  height: 18px;
  background: linear-gradient(90deg, #888 0%, #666 50%, #999 100%);
  border-radius: 3px 0 0 3px;
  opacity: 0.9;
  transition: width 0.3s ease;
}

.ash.falling {
  animation: ashFall 0.6s ease-in forwards;
}

@keyframes ashFall {
  0%   { transform: translateY(-50%) translateX(-100%); opacity: 0.9; }
  30%  { transform: translateY(-50%) translateX(-120%) rotate(-5deg); }
  100% { transform: translateY(200%) translateX(-120%) rotate(-30deg); opacity: 0; }
}

/* 火星 */
.ember {
  position: absolute;
  left: -14px;
  top: 50%;
  transform: translateY(-50%);
  width: 14px;
  height: 14px;
}

.ember-core {
  position: absolute;
  inset: 2px;
  background: radial-gradient(circle, #fff 0%, #ffcc00 30%, #ff6600 70%, #cc2200 100%);
  border-radius: 50%;
  animation: emberFlicker 0.15s infinite alternate;
}

.ember-glow {
  position: absolute;
  inset: -4px;
  background: radial-gradient(circle, rgba(255,120,0,0.4) 0%, transparent 70%);
  border-radius: 50%;
  animation: emberGlow 0.2s infinite alternate;
}

@keyframes emberFlicker {
  from { transform: scale(0.9); opacity: 0.9; }
  to   { transform: scale(1.1); opacity: 1; }
}

@keyframes emberGlow {
  from { opacity: 0.5; transform: scale(0.9); }
  to   { opacity: 0.9; transform: scale(1.2); }
}
```

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: add Cigarette component and useSmoking hook"
```

---

## Task 4: Three.js 烟雾粒子引擎

**Files:**
- Create: `src/components/SmokeEngine/SmokeEngine.tsx`

**Step 1: 创建 SmokeEngine 组件**

```tsx
// src/components/SmokeEngine/SmokeEngine.tsx
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  active: boolean          // 是否正在抽烟
  originX: number          // 烟雾起始 X（香烟燃烧端世界坐标）
  originY: number          // 烟雾起始 Y
}

interface SmokeParticle {
  mesh: THREE.Mesh
  velocity: THREE.Vector3
  life: number
  maxLife: number
  initialScale: number
}

export function SmokeEngine({ active, originX, originY }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    particles: SmokeParticle[]
    animId: number
  } | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 400

    // 烟雾粒子材质（柔软圆形）
    const smokeTexture = createSmokeTexture()
    const smokeMaterial = new THREE.MeshBasicMaterial({
      map: smokeTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    })

    const particles: SmokeParticle[] = []

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)

      // 生成新粒子
      if (active && Math.random() < 0.4) {
        const geo = new THREE.PlaneGeometry(20, 20)
        const mat = smokeMaterial.clone()
        const mesh = new THREE.Mesh(geo, mat)

        // 世界坐标转 Three.js 坐标
        const tx = (originX / window.innerWidth) * 2 - 1
        const ty = -(originY / window.innerHeight) * 2 + 1
        mesh.position.set(tx * 350, ty * 220, 0)
        mesh.rotation.z = Math.random() * Math.PI * 2

        scene.add(mesh)
        particles.push({
          mesh,
          velocity: new THREE.Vector3(
            (Math.random() - 0.5) * 0.5,
            1.2 + Math.random() * 0.8,
            0
          ),
          life: 0,
          maxLife: 120 + Math.random() * 80,
          initialScale: 0.3 + Math.random() * 0.3,
        })
      }

      // 更新粒子
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life++
        const progress = p.life / p.maxLife

        p.mesh.position.add(p.velocity)
        p.velocity.x += (Math.random() - 0.5) * 0.08
        p.velocity.y *= 0.998

        const scale = p.initialScale + progress * 2.5
        p.mesh.scale.set(scale, scale, 1)
        p.mesh.rotation.z += 0.003

        const opacity = progress < 0.1
          ? progress / 0.1 * 0.35
          : (1 - progress) * 0.35
        ;(p.mesh.material as THREE.MeshBasicMaterial).opacity = opacity

        if (p.life >= p.maxLife) {
          scene.remove(p.mesh)
          p.mesh.geometry.dispose()
          ;(p.mesh.material as THREE.MeshBasicMaterial).dispose()
          particles.splice(i, 1)
        }
      }

      renderer.render(scene, camera)
    }
    animate()

    sceneRef.current = { renderer, scene, camera, particles, animId }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
    }
  }, [])

  // 当 active 改变时不重建，依赖闭包中的 active 引用
  // 用 ref 同步最新值
  const activeRef = useRef(active)
  const originRef = useRef({ x: originX, y: originY })
  useEffect(() => { activeRef.current = active }, [active])
  useEffect(() => { originRef.current = { x: originX, y: originY } }, [originX, originY])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 10,
      }}
    />
  )
}

function createSmokeTexture(): THREE.Texture {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(200,200,200,1)')
  gradient.addColorStop(0.4, 'rgba(180,180,180,0.6)')
  gradient.addColorStop(1, 'rgba(150,150,150,0)')

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)

  return new THREE.CanvasTexture(canvas)
}
```

注意：`active` 和 `originX/Y` 需要用 ref 在 animate loop 中读取最新值，避免闭包陷阱。修正 animate 函数：

```tsx
// 在 animate 函数中用 ref 读取
if (activeRef.current && Math.random() < 0.4) {
  // ...
  const tx = (originRef.current.x / window.innerWidth) * 2 - 1
  const ty = -(originRef.current.y / window.innerHeight) * 2 + 1
  // ...
}
```

**Step 2: Commit**

```bash
git add -A
git commit -m "feat: add Three.js smoke particle engine"
```

---

## Task 5: Web Audio API 抽烟音效

**Files:**
- Create: `src/hooks/useSmokingSound.ts`

**Step 1: 用 Web Audio API 合成抽烟声（不需要音频文件）**

```typescript
// src/hooks/useSmokingSound.ts
import { useRef, useCallback } from 'react'

export function useSmokingSound() {
  const ctxRef = useRef<AudioContext | null>(null)
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  const getCtx = () => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext()
    }
    return ctxRef.current
  }

  // 生成白噪声 buffer（模拟烟雾/燃烧声）
  const createCrackleBuffer = (ctx: AudioContext, duration: number) => {
    const sampleRate = ctx.sampleRate
    const length = sampleRate * duration
    const buffer = ctx.createBuffer(1, length, sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i++) {
      // 不均匀噪声模拟燃烧噼啪声
      data[i] = (Math.random() * 2 - 1) * (Math.random() > 0.995 ? 1 : 0.02)
    }
    return buffer
  }

  const startSound = useCallback(() => {
    const ctx = getCtx()
    if (ctx.state === 'suspended') ctx.resume()

    // 停掉旧的
    if (noiseNodeRef.current) {
      noiseNodeRef.current.stop()
      noiseNodeRef.current = null
    }

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.1)
    gain.connect(ctx.destination)
    gainRef.current = gain

    // 低频滤波（让噪声更像抽烟而非白噪）
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 800
    filter.Q.value = 0.5
    filter.connect(gain)

    const source = ctx.createBufferSource()
    source.buffer = createCrackleBuffer(ctx, 10)
    source.loop = true
    source.connect(filter)
    source.start()
    noiseNodeRef.current = source
  }, [])

  const stopSound = useCallback(() => {
    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.linearRampToValueAtTime(0, ctxRef.current.currentTime + 0.2)
    }
    setTimeout(() => {
      if (noiseNodeRef.current) {
        noiseNodeRef.current.stop()
        noiseNodeRef.current = null
      }
    }, 250)
  }, [])

  return { startSound, stopSound }
}
```

**Step 2: Commit**

```bash
git add -A
git commit -m "feat: add Web Audio API smoking sound synthesis"
```

---

## Task 6: 烟盒弹窗 + 品牌选择

**Files:**
- Create: `src/components/CigaretteBox/CigaretteBox.tsx`
- Create: `src/components/CigaretteBox/CigaretteBox.css`

**Step 1: 创建烟盒组件**

```tsx
// src/components/CigaretteBox/CigaretteBox.tsx
import { useState } from 'react'
import { BRANDS, type Brand } from '../../data/brands'
import './CigaretteBox.css'

interface Props {
  currentBrand: Brand
  onSelect: (brand: Brand) => void
}

export function CigaretteBox({ currentBrand, onSelect }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* 触发按钮：右下角烟盒图标 */}
      <button
        className="box-trigger"
        onClick={() => setOpen(o => !o)}
        title="切换品牌"
      >
        <span className="box-trigger-icon">🚬</span>
        <span className="box-trigger-label">{currentBrand.name}</span>
      </button>

      {/* 烟盒弹出层 */}
      {open && (
        <div className="box-overlay" onClick={() => setOpen(false)}>
          <div className="box-panel" onClick={e => e.stopPropagation()}>
            <div className="box-header">
              <span>选择品牌</span>
              <button onClick={() => setOpen(false)}>✕</button>
            </div>
            <div className="box-grid">
              {BRANDS.map(brand => (
                <button
                  key={brand.id}
                  className={`brand-card ${brand.id === currentBrand.id ? 'active' : ''}`}
                  style={{ '--band-color': brand.bandColor } as React.CSSProperties}
                  onClick={() => {
                    onSelect(brand)
                    setOpen(false)
                  }}
                >
                  <div className="brand-card-preview">
                    <img src={brand.svgPath} alt={brand.name} />
                  </div>
                  <div className="brand-card-name">{brand.name}</div>
                  <div className="brand-card-desc">{brand.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
```

**Step 2: 创建烟盒 CSS**

```css
/* src/components/CigaretteBox/CigaretteBox.css */
.box-trigger {
  position: fixed;
  bottom: 32px;
  right: 32px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 12px;
  padding: 10px 16px;
  color: #ccc;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  backdrop-filter: blur(8px);
  transition: background 0.2s;
  z-index: 100;
}
.box-trigger:hover { background: rgba(255,255,255,0.15); }
.box-trigger-icon { font-size: 20px; }

.box-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(4px);
  z-index: 200;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 80px;
}

.box-panel {
  background: #1e1610;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px 20px 0 0;
  padding: 24px;
  width: min(520px, 95vw);
  max-height: 70vh;
  overflow-y: auto;
}

.box-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ccc;
  font-size: 16px;
  margin-bottom: 20px;
}
.box-header button {
  background: none;
  border: none;
  color: #888;
  font-size: 18px;
  cursor: pointer;
}

.box-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.brand-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
  padding: 12px 8px;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s;
  border-top: 3px solid var(--band-color);
}
.brand-card:hover { background: rgba(255,255,255,0.1); transform: translateY(-2px); }
.brand-card.active { border-color: var(--band-color); background: rgba(255,255,255,0.1); }

.brand-card-preview {
  overflow: hidden;
  margin-bottom: 8px;
}
.brand-card-preview img {
  width: 100%;
  max-width: 120px;
  height: auto;
}

.brand-card-name {
  color: #eee;
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 4px;
}
.brand-card-desc {
  color: #777;
  font-size: 11px;
}
```

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: add CigaretteBox brand selector"
```

---

## Task 7: 组装 App.tsx + 完整交互

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/App.css`

**Step 1: 重写 App.tsx，组装所有组件**

```tsx
// src/App.tsx
import { useState, useRef, useCallback } from 'react'
import { Cigarette } from './components/Cigarette/Cigarette'
import { SmokeEngine } from './components/SmokeEngine/SmokeEngine'
import { CigaretteBox } from './components/CigaretteBox/CigaretteBox'
import { useSmoking } from './hooks/useSmoking'
import { useSmokingSound } from './hooks/useSmokingSound'
import { BRANDS, type Brand } from './data/brands'
import './App.css'

function App() {
  const [brand, setBrand] = useState<Brand>(BRANDS[0])
  const { state, startSmoking, stopSmoking, flickAsh } = useSmoking()
  const { startSound, stopSound } = useSmokingSound()
  const cigaretteRef = useRef<HTMLDivElement>(null)
  const [emberPos, setEmberPos] = useState({ x: window.innerWidth / 2 - 150, y: window.innerHeight / 2 })

  const handlePointerDown = useCallback(() => {
    startSmoking()
    startSound()
    // 计算烟雾起始位置（香烟左端位置）
    if (cigaretteRef.current) {
      const rect = cigaretteRef.current.getBoundingClientRect()
      setEmberPos({ x: rect.left + 10, y: rect.top + rect.height / 2 })
    }
  }, [startSmoking, startSound])

  const handlePointerUp = useCallback(() => {
    stopSmoking()
    stopSound()
  }, [stopSmoking, stopSound])

  const handleClick = useCallback(() => {
    flickAsh()
  }, [flickAsh])

  const handleBrandChange = useCallback((newBrand: Brand) => {
    setBrand(newBrand)
  }, [])

  return (
    <div className="app">
      <SmokeEngine
        active={state.isSmoking}
        originX={emberPos.x}
        originY={emberPos.y}
      />

      <div ref={cigaretteRef} className="cigarette-stage">
        <Cigarette
          brand={brand}
          state={state}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onClick={handleClick}
        />
      </div>

      <p className="hint">
        {state.isSmoking ? '正在抽...' : '长按抽烟 · 点击弹灰'}
      </p>

      <CigaretteBox currentBrand={brand} onSelect={handleBrandChange} />
    </div>
  )
}

export default App
```

**Step 2: 更新 App.css**

```css
/* src/App.css */
.app {
  width: 100vw;
  height: 100vh;
  background: radial-gradient(ellipse at center bottom, #2a1a0a 0%, #0f0a05 60%, #050302 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
}

.cigarette-stage {
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hint {
  position: fixed;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255,255,255,0.3);
  font-size: 13px;
  letter-spacing: 0.1em;
  pointer-events: none;
  z-index: 50;
}
```

**Step 3: 启动验证完整功能**

```bash
bun dev
```

Expected：
- 页面中央显示香烟
- 长按香烟：火星出现 + 烟雾升腾 + 噼啪声
- 释放：声音停止，烟雾渐消
- 点击：弹烟灰动画
- 右下角按钮：弹出烟盒，切换品牌

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: assemble full App with all interactions"
```

---

## Task 8: 细节打磨

**Files:**
- Modify: `src/components/SmokeEngine/SmokeEngine.tsx`（修复 active ref 闭包问题）
- Modify: `index.html`（更新 title/favicon）

**Step 1: 修复 SmokeEngine 中的闭包问题**

在 `SmokeEngine.tsx` 中，animate 函数内的 `active` 和 `originX/Y` 需要通过 ref 读取：

```tsx
// 在 useEffect 内，animate 函数中替换直接使用 active 的地方：
if (activeRef.current && Math.random() < 0.4) {
  const ox = originRef.current.x
  const oy = originRef.current.y
  // ... 用 ox, oy 代替 originX, originY
}
```

**Step 2: 更新 index.html**

```html
<title>赛博抽烟 · Cyber Smoke</title>
```

**Step 3: 最终构建验证**

```bash
bun run build
```

Expected: dist/ 生成，无 TypeScript 错误

**Step 4: 最终 Commit**

```bash
git add -A
git commit -m "feat: cyber-smoke complete - smoking webapp with brand selector"
```

---

## 完成标准

- [ ] 长按香烟产生烟雾粒子（Three.js）和声音
- [ ] 香烟燃烧端有火星效果
- [ ] 随着抽烟香烟逐渐变短
- [ ] 烟灰随抽烟增长
- [ ] 点击弹灰有动画
- [ ] 右下角烟盒弹出，可切换 6 个品牌
- [ ] 各品牌香烟有明显视觉差异
- [ ] `bun run build` 无错误
