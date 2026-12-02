import { useEffect, useRef, useState } from 'react'
import { BrandMark } from '@/components/BrandMark'
import { prefersReducedMotion } from './motion'

const SEEN_KEY = 'fms-landing-seen'
const COUNT_MS = 3400
const EXPAND_MS = 800

/** The loader plays once per browser session, and never for a visitor who asked for less motion. */
export function shouldPlayLoader(): boolean {
  if (prefersReducedMotion()) return false
  try {
    return sessionStorage.getItem(SEEN_KEY) !== '1'
  } catch {
    return true
  }
}

type Phase = 'count' | 'expand' | 'done'

/**
 * Pine-green screen, a floating fleet pass and a 000-100 counter. At 100 the pass widens until it fills the screen and
 * becomes the hero's background; `onReveal` fires then so the hero's headline can start. Escape or "Skip" ends it at once.
 */
export function Loader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('count')
  const [count, setCount] = useState(0)
  const finished = useRef(false)

  const finish = useRef(() => {})
  finish.current = () => {
    if (finished.current) return
    finished.current = true
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      // Storage is blocked: the loader will simply play again next visit.
    }
    onReveal()
    onDone()
  }

  useEffect(() => {
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS)
      // Fast at first, slowing toward 100, like the reference.
      setCount(Math.round(100 * (1 - Math.pow(1 - t, 2.2))))
      if (t < 1) frame = requestAnimationFrame(tick)
      else setPhase('expand')
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (phase !== 'expand') return
    const reveal = window.setTimeout(onReveal, EXPAND_MS - 150)
    const done = window.setTimeout(() => finish.current(), EXPAND_MS + 450)
    return () => {
      window.clearTimeout(reveal)
      window.clearTimeout(done)
    }
  }, [phase, onReveal])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="lp-loader" data-phase={phase} role="status" aria-live="off" aria-label="Loading FleetWay">
      <div className="lp-loader-card-wrap">
        <div className="lp-loader-card" aria-hidden="true">
          <BrandMark size="sm" />
          <span className="lp-loader-card-name">FleetWay</span>
        </div>
      </div>
      <p className="lp-loader-tag">Fleet operations, built around your day.</p>
      <p className="lp-loader-count" aria-hidden="true">
        {String(count).padStart(3, '0')}
      </p>
      <button type="button" className="lp-loader-skip focus-ring" onClick={() => finish.current()}>
        Skip
      </button>
    </div>
  )
}
