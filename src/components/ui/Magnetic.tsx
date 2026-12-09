import { useRef, type PointerEvent, type ReactNode } from 'react'

/** Pulls its child a few pixels toward the mouse, then springs back. */
export default function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const box = useRef<HTMLSpanElement>(null)

  function onMove(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== 'mouse' || !box.current) return
    const rect = box.current.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * strength
    const y = (event.clientY - rect.top - rect.height / 2) * strength
    box.current.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`
  }

  function onLeave() {
    if (box.current) box.current.style.translate = '0 0'
  }

  return (
    <span ref={box} className="magnetic" onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  )
}
