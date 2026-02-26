import { type RefObject } from "react";
import type { Brand } from "../../data/brands";
import type { SmokingState } from "../../hooks/useSmoking";
import "./Cigarette.css";

interface Props {
  brand: Brand;
  state: SmokingState;
  wrapperRef?: RefObject<HTMLDivElement | null>;
  emberAnchorRef?: RefObject<HTMLDivElement | null>;
  onPointerDown: () => void;
  onPointerUp: () => void;
  onPointerLeave: () => void;
  onClick: () => void;
}

const IMG_WIDTH = 52;
const IMG_HEIGHT = Math.round((405 / 77) * IMG_WIDTH); // ≈ 273px
const BODY_MAX_HEIGHT = 380;

export function Cigarette({
  brand,
  state,
  wrapperRef,
  emberAnchorRef,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onClick,
}: Props) {
  const { isSmoking, burnProgress, ashLength } = state;

  const bodyHeight = Math.round(BODY_MAX_HEIGHT * (1 - burnProgress));

  const transparentPx = Math.round(IMG_HEIGHT * brand.imgTransparentRatio);
  const bodyBottom = IMG_HEIGHT - transparentPx;
  const bodyWidth = Math.round(IMG_WIDTH * brand.imgBodyWidthRatio);

  return (
    <div
      ref={wrapperRef}
      className={`cigarette-wrapper ${isSmoking ? "smoking" : ""}`}
      style={{ height: IMG_HEIGHT + bodyHeight }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
    >
      {/* 烟灰 */}
      {ashLength > 0 && (
        <div
          className={`ash ${state.isAshFalling ? "falling" : ""}`}
          style={{ height: ashLength, width: bodyWidth }}
        />
      )}

      {/* 火星 */}
      {isSmoking && (
        <div className="ember">
          <div className="ember-core" />
          <div className="ember-glow" />
        </div>
      )}

      {/* 烟体：锚点在顶部内侧 */}
      {bodyHeight > 0 && (
        <div
          className="cigarette-body"
          style={{
            width: bodyWidth,
            height: bodyHeight,
            bottom: bodyBottom,
          }}
        >
          {/* 锚点：烟体顶端，用于定位火焰和烟雾 */}
          <div
            ref={emberAnchorRef}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 1,
              pointerEvents: "none",
            }}
          />
        </div>
      )}

      {/* 烟嘴品牌图片 */}
      <img
        src={brand.yanzuiImg}
        alt={brand.name}
        className="cigarette-img"
        style={{
          width: IMG_WIDTH,
          height: IMG_HEIGHT,
          filter: isSmoking ? "brightness(1.08)" : "brightness(1)",
        }}
        draggable={false}
      />
    </div>
  );
}
