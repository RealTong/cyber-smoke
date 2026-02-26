import { useRef, useCallback } from 'react'

export function useSmokingSound() {
  const ctxRef = useRef<AudioContext | null>(null)
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext()
    }
    return ctxRef.current
  }, [])

  const createCrackleBuffer = useCallback((ctx: AudioContext, duration: number) => {
    const sampleRate = ctx.sampleRate
    const length = sampleRate * duration
    const buffer = ctx.createBuffer(1, length, sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i++) {
      // 不均匀噪声：大部分是低幅白噪，偶尔有高峰模拟噼啪声
      data[i] = (Math.random() * 2 - 1) * (Math.random() > 0.995 ? 1 : 0.02)
    }
    return buffer
  }, [])

  const startSound = useCallback(() => {
    const ctx = getCtx()
    if (ctx.state === 'suspended') ctx.resume()

    // 先停掉上一个（避免重复）
    if (noiseNodeRef.current) {
      try { noiseNodeRef.current.stop() } catch (_) { /* already stopped */ }
      noiseNodeRef.current = null
    }

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.1)
    gain.connect(ctx.destination)
    gainRef.current = gain

    // bandpass 滤波：只通过 800Hz 附近频率，让声音更像抽烟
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
  }, [getCtx, createCrackleBuffer])

  const stopSound = useCallback(() => {
    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.linearRampToValueAtTime(0, ctxRef.current.currentTime + 0.2)
    }
    setTimeout(() => {
      if (noiseNodeRef.current) {
        try { noiseNodeRef.current.stop() } catch (_) { /* already stopped */ }
        noiseNodeRef.current = null
      }
    }, 250)
  }, [])

  return { startSound, stopSound }
}
