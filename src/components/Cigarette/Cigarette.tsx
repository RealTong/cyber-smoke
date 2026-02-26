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

  const remainingWidth = 320 * (1 - burnProgress)

  return (
    <div
      className={`cigarette-wrapper ${isSmoking ? 'smoking' : ''}`}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
    >
      {ashLength > 0 && (
        <div
          className={`ash ${state.isAshFalling ? 'falling' : ''}`}
          style={{ width: ashLength }}
        />
      )}

      {isSmoking && (
        <div className="ember">
          <div className="ember-core" />
          <div className="ember-glow" />
        </div>
      )}

      <img
        src={brand.svgPath}
        alt={brand.name}
        className="cigarette-img"
        style={{
          width: remainingWidth + 80,
          filter: isSmoking ? 'brightness(1.05)' : 'brightness(1)',
        }}
        draggable={false}
      />
    </div>
  )
}
