import { type RefObject } from "react";
import type { Brand } from "../../data/brands";
import type { SmokingState } from "../../hooks/useSmoking";
import "./Cigarette.css";

interface Props {
  brand: Brand;
  state: SmokingState;
  wrapperRef?: RefObject<HTMLDivElement | null>;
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
      {/* 烟灰：跟随烟体顶部，宽度与烟体一致 */}
      {ashLength > 0 && (
        <div
          className={`ash ${state.isAshFalling ? "falling" : ""}`}
          style={{ height: ashLength, width: bodyWidth }}
        />
      )}

      {/* 火星：容器顶部正上方 */}
      {isSmoking && (
        <div className="ember">
          <div className="ember-core" />
          <div className="ember-glow" />
        </div>
      )}

      {/* 烟体 */}
      {bodyHeight > 0 && (
        <div
          className="cigarette-body"
          style={{
            width: bodyWidth,
            height: bodyHeight,
            bottom: bodyBottom,
          }}
        />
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
