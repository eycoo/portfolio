import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, PointerEvent, ReactNode } from 'react'

interface SpotlightCardProps extends HTMLAttributes<HTMLElement>, Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  as?: ElementType
  tilt?: boolean
  children: ReactNode
}

/** A surface whose glow follows the pointer and that leans toward it slightly. */
export default function SpotlightCard({ as: Tag = 'div', tilt = true, className = '', children, ...rest }: SpotlightCardProps) {
  function onMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
    if (tilt) {
      el.style.setProperty('--ry', `${((x - 0.5) * 5).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${((0.5 - y) * 5).toFixed(2)}deg`)
    }
  }

  function onLeave(event: PointerEvent<HTMLElement>) {
    const el = event.currentTarget
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <Tag {...rest} className={`spot-card ${tilt ? 'spot-card--tilt' : ''} ${className}`.trim()} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </Tag>
  )
}
