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
      <button
        className="box-trigger"
        onClick={() => setOpen(o => !o)}
        title="切换品牌"
      >
        <img src={currentBrand.yanheImg} alt={currentBrand.name} className="box-trigger-img" />
        <span className="box-trigger-label">{currentBrand.name}</span>
      </button>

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
                    <img src={brand.yanheImg} alt={brand.name} />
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
