import { useState, useRef, useCallback } from 'react'

export interface SmokingState {
  isSmoking: boolean
  burnProgress: number
  ashLength: number
  isAshFalling: boolean
}

export function useSmoking() {
  const [state, setState] = useState<SmokingState>({
    isSmoking: false,
    burnProgress: 0,
    ashLength: 0,
    isAshFalling: false,
  })

  const burnTimerRef = useRef<number | null>(null)
  const longPressTimerRef = useRef<number | null>(null)
  const flickTimerRef = useRef<number | null>(null)
  const isSmokingRef = useRef(false)

  const startSmoking = useCallback(() => {
    // 200ms 后才真正开始抽烟（区分点击和长按）
    longPressTimerRef.current = window.setTimeout(() => {
      isSmokingRef.current = true
      setState(s => ({ ...s, isSmoking: true }))
      burnTimerRef.current = window.setInterval(() => {
        setState(s => ({
          ...s,
          burnProgress: Math.min(s.burnProgress + 0.002, 1),
          ashLength: Math.min(s.ashLength + 0.08, 40),
        }))
      }, 100)
    }, 200)
  }, [])

  const stopSmoking = useCallback(() => {
    // 取消长按计时器（如果还没触发）
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
    // 停止抽烟
    if (isSmokingRef.current) {
      isSmokingRef.current = false
      setState(s => ({ ...s, isSmoking: false }))
      if (burnTimerRef.current) {
        clearInterval(burnTimerRef.current)
        burnTimerRef.current = null
      }
    }
  }, [])

  const flickAsh = useCallback(() => {
    setState(s => {
      if (s.ashLength > 2) {
        return { ...s, isAshFalling: true, ashLength: 0 }
      }
      return s
    })
    if (flickTimerRef.current) {
      clearTimeout(flickTimerRef.current)
    }
    flickTimerRef.current = window.setTimeout(() => {
      setState(s => ({ ...s, isAshFalling: false }))
      flickTimerRef.current = null
    }, 600)
  }, [])

  return { state, startSmoking, stopSmoking, flickAsh }
}
