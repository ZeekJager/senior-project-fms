import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/** True when the visitor asked the system for less motion. Read once per call; the landing page does not react to a mid-visit change. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/** The pinned, scroll-driven layouts apply from 1024px up; below it the tabs and cards simply stack. */
export function isWide(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(min-width: 1024px)').matches
}

/** Fires once, the first time the element is at least `threshold` visible. Without IntersectionObserver it fires at once. */
export function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null)
  // A visitor who asked for less motion gets the final state at once.
  const [seen, setSeen] = useState(prefersReducedMotion)
  useEffect(() => {
    const node = ref.current
    if (!node || seen) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [seen, threshold])
  return [ref, seen] as const
}

/**
 * Scroll progress of a tall section, 0 when its top meets the viewport top and 1 when its bottom meets the viewport bottom.
 * Written to a CSS variable (`--p`) on the element and reported to `onChange`, so a scrubbed effect never re-renders the page.
 */
export function useScrollProgress<T extends HTMLElement>(onChange?: (p: number) => void) {
  const ref = useRef<T>(null)
  const callback = useRef(onChange)
  callback.current = onChange
  useEffect(() => {
    const node = ref.current
    if (!node) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const span = rect.height - window.innerHeight
      const p = span <= 0 ? (rect.top < 0 ? 1 : 0) : Math.min(1, Math.max(0, -rect.top / span))
      node.style.setProperty('--p', p.toFixed(4))
      callback.current?.(p)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  return ref
}

/** A block that rises into place once, when it first scrolls into view. Visible by default; hidden only while the page's motion is on. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'section' | 'p' }) {
  const [ref, seen] = useInView<HTMLElement>(0.15)
  return (
    <Tag ref={ref as never} className={`lp-reveal ${className}`} data-in={seen || undefined} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/** A headline whose lines slide up out of a mask, one after another. Each string is one line; the lines are joined for screen readers. */
export function LineReveal({ lines, play, className = '', baseDelay = 0 }: { lines: string[]; play: boolean; className?: string; baseDelay?: number }) {
  return (
    <span className={className} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span key={line} aria-hidden="true" className="lp-line">
          <span className="lp-line-inner" data-play={play || undefined} style={{ '--d': `${baseDelay + i * 120}ms` } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </span>
  )
}

/**
 * A figure whose digits roll vertically into place like a counter wheel. Non-digits (a "+", a "%") sit still.
 * The real value is always in the accessible name, so the rolling is decoration.
 */
export function DigitRoll({ value, play, className = '' }: { value: string; play: boolean; className?: string }) {
  return (
    <span className={`lp-roll ${className}`} role="text" aria-label={value}>
      {[...value].map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} aria-hidden="true" className="lp-roll-col">
            <span className="lp-roll-strip" style={{ transform: play ? `translateY(${-Number(ch) * 10}%)` : 'translateY(0)', transitionDelay: `${i * 90}ms` }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  )
}
