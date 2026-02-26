import { useState, useRef, useCallback, useEffect } from 'react'
import { Cigarette } from './components/Cigarette/Cigarette'
import { SmokeEngine } from './components/SmokeEngine/SmokeEngine'
import { CigaretteBox } from './components/CigaretteBox/CigaretteBox'
import { useSmoking } from './hooks/useSmoking'
import { useSmokingSound } from './hooks/useSmokingSound'
import { BRANDS, type Brand } from './data/brands'
import './App.css'

function App() {
  const [brand, setBrand] = useState<Brand>(BRANDS[0])
  const [hintOpen, setHintOpen] = useState(false)
  const { state, startSmoking, stopSmoking, flickAsh } = useSmoking()
  const { startSound, stopSound } = useSmokingSound()
  const cigaretteRef = useRef<HTMLDivElement>(null)
  const emberAnchorRef = useRef<HTMLDivElement>(null)
  const [emberPos, setEmberPos] = useState(() => ({
    x: window.innerWidth / 2,
    y: window.innerHeight - 200,
  }))

  // 实时同步烟雾坐标到烟体顶端锚点
  useEffect(() => {
    let rafId: number
    const update = () => {
      if (emberAnchorRef.current) {
        const rect = emberAnchorRef.current.getBoundingClientRect()
        setEmberPos({ x: rect.left + rect.width / 2, y: rect.top })
      }
      rafId = requestAnimationFrame(update)
    }
    rafId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const handlePointerDown = useCallback(() => {
    startSmoking()
    startSound()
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

      <div className="cigarette-stage">
        <Cigarette
          brand={brand}
          state={state}
          wrapperRef={cigaretteRef}
          emberAnchorRef={emberAnchorRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onClick={handleClick}
        />
      </div>

      <button className="hint-btn" onClick={() => setHintOpen(o => !o)}>?</button>
      {hintOpen && (
        <div className="hint-popup" onClick={() => setHintOpen(false)}>
          <p>长按香烟开始抽烟</p>
          <p>点击香烟弹烟灰</p>
          <p>右下角切换品牌</p>
        </div>
      )}

      <CigaretteBox currentBrand={brand} onSelect={handleBrandChange} />
    </div>
  )
}

export default App
