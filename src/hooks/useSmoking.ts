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

  const startSmoking = useCallback(() => {
    setState(s => ({ ...s, isSmoking: true }))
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
    setState(s => {
      if (s.ashLength > 2) {
        return { ...s, isAshFalling: true, ashLength: 0 }
      }
      return s
    })
    setTimeout(() => {
      setState(s => ({ ...s, isAshFalling: false }))
    }, 600)
  }, [])

  return { state, startSmoking, stopSmoking, flickAsh }
}
