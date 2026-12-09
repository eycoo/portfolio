import type { ReactNode } from 'react'

/** An endless, hover-to-pause strip. Content is rendered twice for the loop. */
export default function Marquee({ children, reverse = false, speed = 38 }: { children: ReactNode; reverse?: boolean; speed?: number }) {
  return (
    <div className="marquee" data-reverse={reverse || undefined} style={{ ['--marquee-speed' as string]: `${speed}s` }}>
      <div className="marquee__track">
        <div className="marquee__group">{children}{children}</div>
        <div className="marquee__group" aria-hidden="true">{children}{children}</div>
      </div>
    </div>
  )
}
