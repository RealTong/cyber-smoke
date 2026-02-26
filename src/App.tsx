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
  const [emberPos, setEmberPos] = useState(() => ({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  }))

  const handlePointerDown = useCallback(() => {
    startSmoking()
    startSound()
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
