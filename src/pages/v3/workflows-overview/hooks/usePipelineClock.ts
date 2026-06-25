import { useCallback, useEffect, useRef, useState } from 'react'

export interface PipelineStage {
  index: number
  progress: number // 0..1 within stage
}

const STAGE_DURATIONS = [800, 1200, 1000, 1600, 1500, 4000] // ms per stage
const TOTAL_DURATION = STAGE_DURATIONS.reduce((a, b) => a + b, 0)
const PAUSE_AFTER = 2000 // ms pause between loops

/**
 * RAF-driven pipeline animation clock.
 * Returns current stage index + per-stage progress (0..1).
 */
export function usePipelineClock(opts: {
  playing: boolean
  reducedMotion: boolean
  onComplete?: () => void
}) {
  const { playing, reducedMotion, onComplete } = opts
  const [stage, setStage] = useState<PipelineStage>({ index: 0, progress: 0 })
  const startRef = useRef<number | null>(null)
  const rafRef = useRef<number>(0)
  const completedRef = useRef(false)

  const reset = useCallback(() => {
    startRef.current = null
    completedRef.current = false
    setStage({ index: 0, progress: 0 })
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setStage({ index: STAGE_DURATIONS.length - 1, progress: 1 })
      return
    }

    if (!playing) {
      cancelAnimationFrame(rafRef.current)
      return
    }

    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now
      const elapsed = now - startRef.current

      if (elapsed >= TOTAL_DURATION + PAUSE_AFTER) {
        // loop
        startRef.current = now
        completedRef.current = false
        setStage({ index: 0, progress: 0 })
        if (onComplete) onComplete()
        rafRef.current = requestAnimationFrame(tick)
        return
      }

      if (elapsed >= TOTAL_DURATION) {
        // in pause
        if (!completedRef.current) {
          completedRef.current = true
          setStage({ index: STAGE_DURATIONS.length - 1, progress: 1 })
        }
        rafRef.current = requestAnimationFrame(tick)
        return
      }

      // find current stage
      let acc = 0
      for (let i = 0; i < STAGE_DURATIONS.length; i++) {
        if (elapsed < acc + STAGE_DURATIONS[i]) {
          const progress = (elapsed - acc) / STAGE_DURATIONS[i]
          setStage({ index: i, progress: Math.min(progress, 1) })
          break
        }
        acc += STAGE_DURATIONS[i]
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [playing, reducedMotion, onComplete])

  return { stage, reset }
}
