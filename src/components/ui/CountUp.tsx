import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  value: number
  format?: (n: number) => string
  duration?: number
}

/** Counts from zero to `value` the first time it scrolls into view. */
export default function CountUp({ value, format = (n) => String(Math.round(n)), duration = 1400 }: CountUpProps) {
  const node = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const el = node.current
    if (!el || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration)
        setShown(value * (1 - Math.pow(1 - p, 3)))
        if (p < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, { threshold: 0.6 })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, duration])

  return (
    <span ref={node} className="tabular-nums">
      <span className="sr-only">{format(value)}</span>
      <span aria-hidden="true">{format(shown)}</span>
    </span>
  )
}
