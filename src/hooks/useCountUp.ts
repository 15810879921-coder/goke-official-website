import { useEffect, useState } from 'react'

export function useCountUp(target: number, startWhen: boolean, durationMs = 900) {
  const [value, setValue] = useState(target)

  useEffect(() => {
    if (!startWhen) return

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      setValue(target)
      return
    }

    const startVal = Math.max(1, Math.round(target * 0.55))
    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / durationMs)
      const eased = 1 - Math.pow(1 - progress, 4)
      setValue(Math.round(startVal + (target - startVal) * eased))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [target, startWhen, durationMs])

  return value
}
