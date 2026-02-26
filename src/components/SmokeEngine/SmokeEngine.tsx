import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  active: boolean
  originX: number
  originY: number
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

  // 用 ref 解决闭包陷阱，让 animate loop 始终读取最新值
  const activeRef = useRef(active)
  const originRef = useRef({ x: originX, y: originY })

  // 同步最新 props 到 ref
  useEffect(() => { activeRef.current = active }, [active])
  useEffect(() => { originRef.current = { x: originX, y: originY } }, [originX, originY])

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

    const smokeTexture = createSmokeTexture()
    const particles: SmokeParticle[] = []

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)

      // 读取 ref 中的最新值，避免闭包陷阱
      if (activeRef.current && Math.random() < 0.4) {
        const ox = originRef.current.x
        const oy = originRef.current.y

        const geo = new THREE.PlaneGeometry(20, 20)
        const mat = new THREE.MeshBasicMaterial({
          map: smokeTexture,
          transparent: true,
          depthWrite: false,
          blending: THREE.NormalBlending,
        })
        const mesh = new THREE.Mesh(geo, mat)

        const tx = (ox / window.innerWidth) * 2 - 1
        const ty = -(oy / window.innerHeight) * 2 + 1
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

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      smokeTexture.dispose()
      renderer.dispose()
    }
  }, []) // 只在挂载时初始化，通过 ref 读取最新值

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
