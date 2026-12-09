import { useEffect, useRef } from 'react'
import { MOTION_OK } from '../../hooks/useMedia'

/**
 * A dot grid that behaves like a field of neurons: dots near the pointer light
 * up, lean away, and wire themselves to it. Without a mouse, a slow "ghost"
 * pointer wanders the field so touch visitors still see it move.
 */
export default function NeuralField({ className = '' }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const node = canvas.current
    const ctx = node?.getContext('2d')
    if (!node || !ctx) return

    const motion = window.matchMedia(MOTION_OK)
    const GAP = 30
    const RADIUS = 170
    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let visible = true
    let pointer = { x: 0, y: 0, active: 0 }
    const ghost = { x: 0, y: 0 }
    let pulses: { x: number; y: number; t: number }[] = []

    function resize() {
      const rect = node!.getBoundingClientRect()
      dpr = Math.min(2, window.devicePixelRatio || 1)
      width = rect.width
      height = rect.height
      node!.width = Math.round(width * dpr)
      node!.height = Math.round(height * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!motion.matches) draw(performance.now())
    }

    function draw(now: number) {
      ctx!.clearRect(0, 0, width, height)
      const userActive = now - pointer.active < 2200
      const t = now / 1000
      ghost.x = width * (0.5 + 0.34 * Math.sin(t * 0.37))
      ghost.y = height * (0.5 + 0.3 * Math.sin(t * 0.53 + 1.2))
      const px = motion.matches ? (userActive ? pointer.x : ghost.x) : -9999
      const py = motion.matches ? (userActive ? pointer.y : ghost.y) : -9999
      const reach = userActive ? RADIUS : RADIUS * 0.8

      pulses = pulses.filter((p) => now - p.t < 1400)
      const links: [number, number, number][] = []

      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const dx = x - px
          const dy = y - py
          const d = Math.hypot(dx, dy)
          let ox = 0
          let oy = 0
          let glow = 0
          if (d < reach) {
            const f = 1 - d / reach
            glow = f * f
            ox = (dx / (d || 1)) * f * 9
            oy = (dy / (d || 1)) * f * 9
            if (f > 0.45 && (Math.round(x / GAP) + Math.round(y / GAP)) % 3 === 0) links.push([x + ox, y + oy, f])
          }
          for (const p of pulses) {
            const age = (now - p.t) / 1400
            const ring = Math.abs(Math.hypot(x - p.x, y - p.y) - age * 420)
            if (ring < 26) glow = Math.max(glow, (1 - ring / 26) * (1 - age))
          }
          const wave = motion.matches ? (Math.sin(x * 0.012 + y * 0.008 - t * 1.1) + 1) * 0.04 : 0
          const alpha = 0.1 + wave + glow * 0.8
          ctx!.fillStyle = glow > 0.05 ? `rgba(139, 185, 255, ${alpha})` : `rgba(167, 175, 190, ${alpha})`
          ctx!.beginPath()
          ctx!.arc(x + ox, y + oy, 1.1 + glow * 1.6, 0, Math.PI * 2)
          ctx!.fill()
        }
      }

      for (const [x, y, f] of links) {
        ctx!.strokeStyle = `rgba(139, 185, 255, ${f * 0.35})`
        ctx!.lineWidth = 1
        ctx!.beginPath()
        ctx!.moveTo(px, py)
        ctx!.lineTo(x, y)
        ctx!.stroke()
      }
    }

    function loop(now: number) {
      draw(now)
      frame = requestAnimationFrame(loop)
    }

    function run() {
      cancelAnimationFrame(frame)
      if (visible && motion.matches && !document.hidden) frame = requestAnimationFrame(loop)
      else draw(performance.now())
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      const rect = node!.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: performance.now() }
    }

    function onDown(event: PointerEvent) {
      const rect = node!.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      if (x < 0 || y < 0 || x > width || y > height) return
      pulses.push({ x, y, t: performance.now() })
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting
      run()
    })
    const sizer = new ResizeObserver(resize)
    observer.observe(node)
    sizer.observe(node)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('visibilitychange', run)
    motion.addEventListener('change', run)
    resize()
    run()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      sizer.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', run)
      motion.removeEventListener('change', run)
    }
  }, [])

  return <canvas ref={canvas} className={`neural-field ${className}`.trim()} aria-hidden="true" />
}
