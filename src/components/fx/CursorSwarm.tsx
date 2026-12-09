import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { MOTION_OK } from '../../hooks/useMedia'

/**
 * Decorative "collaborator" cursors that wander the viewport, pause to click,
 * get curious about the visitor's pointer, and scatter when the visitor clicks.
 * Everything runs on refs and transforms, so React never re-renders per frame.
 */

const COLORS = ['#619bff', '#4fd29b', '#ffbf52', '#ff7ab6', '#b48cff', '#5ad1e6']

const SCENES: Record<string, { en: string[]; id: string[] }> = {
  top: { en: ['PyTorch', 'Dataset', 'Model', 'Signal', 'RAG', 'Vision'], id: ['PyTorch', 'Dataset', 'Model', 'Sinyal', 'RAG', 'Citra'] },
  about: { en: ['ITS', 'Surabaya', 'GPA 3.40', 'Research', 'AI Eng', 'Hello'], id: ['ITS', 'Surabaya', 'IPK 3,40', 'Riset', 'AI Eng', 'Halo'] },
  experience: { en: ['Avalon AI', 'REXTRA', 'EEG', 'SNN', 'RAG', 'CNN'], id: ['Avalon AI', 'REXTRA', 'EEG', 'SNN', 'RAG', 'CNN'] },
  projects: { en: ['YOLOv8', 'LSTM', 'Diffusion', 'Whisper', 'pgvector', 'Viterbi'], id: ['YOLOv8', 'LSTM', 'Diffusion', 'Whisper', 'pgvector', 'Viterbi'] },
  awards: { en: ['Gemastik', 'BRIN', 'WISPO', 'Gold', '1st', 'Top 30'], id: ['Gemastik', 'BRIN', 'WISPO', 'Emas', 'Juara 1', '30 Besar'] },
  skills: { en: ['Python', 'FastAPI', 'OpenCV', 'LangChain', 'SQL', 'Git'], id: ['Python', 'FastAPI', 'OpenCV', 'LangChain', 'SQL', 'Git'] },
  contact: { en: ['Hello!', 'Email', 'LinkedIn', 'GitHub', 'Let’s talk', 'Hi'], id: ['Halo!', 'Email', 'LinkedIn', 'GitHub', 'Ngobrol yuk', 'Hai'] },
}

interface Agent {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  dwell: number
  follow: number
  cooldown: number
  seed: number
  color: string
  el: HTMLSpanElement
  label: HTMLSpanElement
}

const rand = (min: number, max: number) => min + Math.random() * (max - min)

export default function CursorSwarm({ scene }: { scene: string }) {
  const { i18n } = useTranslation()
  const layer = useRef<HTMLDivElement>(null)
  const you = useRef<HTMLSpanElement>(null)
  const agents = useRef<Agent[]>([])
  const lang = (i18n.resolvedLanguage === 'en' ? 'en' : 'id') as 'en' | 'id'
  const labelsRef = useRef<string[]>(SCENES.top[lang])

  // Swap the labels when the visitor reaches another section.
  useEffect(() => {
    const labels = (SCENES[scene] ?? SCENES.top)[lang]
    labelsRef.current = labels
    agents.current.forEach((agent, i) => {
      agent.label.textContent = labels[i % labels.length]
      agent.el.classList.remove('swarm-cursor--pop')
      void agent.el.offsetWidth
      agent.el.classList.add('swarm-cursor--pop')
    })
  }, [scene, lang])

  useEffect(() => {
    const root = layer.current
    const youTag = you.current
    if (!root || !youTag) return

    const motion = window.matchMedia(MOTION_OK)
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let last = performance.now()
    let pointer = { x: -999, y: -999, seen: 0 }
    let youPos = { x: -999, y: -999 }

    const count = () => (window.innerWidth < 640 ? 3 : window.innerWidth < 1100 ? 4 : 6)

    function pickTarget(agent: Agent) {
      const w = window.innerWidth
      const h = window.innerHeight
      // Prefer the side margins so text stays readable, but cross the page sometimes.
      const roam = Math.random() < 0.14
      const side = Math.random() < 0.5
      // The gutter outside the 1200px content column, plus a little overlap.
      const margin = Math.max(64, (w - Math.min(w, 1200)) / 2 + 40)
      agent.tx = roam ? rand(40, w - 120) : side ? rand(16, margin) : rand(w - margin - 60, w - 70)
      agent.ty = rand(90, h - 60)
    }

    function build() {
      root!.querySelectorAll('.swarm-cursor').forEach((node) => node.remove())
      const labels = labelsRef.current
      agents.current = Array.from({ length: count() }, (_, i) => {
        const el = document.createElement('span')
        el.className = 'swarm-cursor'
        const color = COLORS[i % COLORS.length]
        el.style.setProperty('--cursor-color', color)
        el.innerHTML = `<svg width="21" height="24" viewBox="0 0 21 24" aria-hidden="true"><path d="M2 2L19 12.5L11 14.5L7 22Z" fill="currentColor" stroke="#101113" stroke-width="1.5" stroke-linejoin="round"/></svg>`
        const label = document.createElement('span')
        label.className = 'swarm-cursor__label'
        label.textContent = labels[i % labels.length]
        el.appendChild(label)
        root!.appendChild(el)
        const agent: Agent = {
          x: i % 2 ? window.innerWidth + 40 : -40,
          y: rand(120, window.innerHeight - 80),
          vx: 0,
          vy: 0,
          tx: 0,
          ty: 0,
          dwell: rand(0, 600),
          follow: 0,
          cooldown: rand(1500, 4000),
          seed: Math.random() * 1000,
          color,
          el,
          label,
        }
        pickTarget(agent)
        return agent
      })
    }

    function ripple(x: number, y: number, color: string) {
      const ring = document.createElement('span')
      ring.className = 'swarm-ripple'
      ring.style.left = x + 'px'
      ring.style.top = y + 'px'
      ring.style.setProperty('--ripple-color', color)
      ring.addEventListener('animationend', () => ring.remove(), { once: true })
      root!.appendChild(ring)
    }

    function tick(now: number) {
      const dt = Math.min(48, now - last) / 16.67
      last = now
      const pointerFresh = now - pointer.seen < 2500

      agents.current.forEach((agent, i) => {
        agent.cooldown -= dt * 16.67
        const dxp = pointer.x - agent.x
        const dyp = pointer.y - agent.y
        const nearPointer = pointerFresh && dxp * dxp + dyp * dyp < 300 * 300

        if (agent.follow > 0) {
          agent.follow -= dt * 16.67
          const angle = agent.seed + i * 1.3
          agent.tx = pointer.x + Math.cos(angle) * 56 - 6
          agent.ty = pointer.y + Math.sin(angle) * 44 + 8
          if (agent.follow <= 0 || !pointerFresh) {
            agent.follow = 0
            agent.cooldown = rand(5000, 9000)
            agent.el.classList.remove('swarm-cursor--follow')
            pickTarget(agent)
          }
        } else if (nearPointer && agent.cooldown <= 0 && fine.matches) {
          agent.follow = rand(1800, 3200)
          agent.el.classList.add('swarm-cursor--follow')
        }

        const dx = agent.tx - agent.x
        const dy = agent.ty - agent.y
        const dist = Math.hypot(dx, dy)

        if (agent.follow <= 0 && dist < 8) {
          agent.dwell -= dt * 16.67
          if (agent.dwell <= 0) {
            if (Math.random() < 0.45) {
              agent.el.classList.remove('swarm-cursor--click')
              void agent.el.offsetWidth
              agent.el.classList.add('swarm-cursor--click')
              ripple(agent.x + 3, agent.y + 3, agent.color)
            }
            agent.dwell = rand(500, 1900)
            pickTarget(agent)
          }
        }

        const stiffness = agent.follow > 0 ? 0.06 : 0.018
        const damping = agent.follow > 0 ? 0.78 : 0.86
        // A little wobble keeps the paths from looking robotic.
        const wobble = Math.sin(now / 700 + agent.seed) * 0.12
        agent.vx = (agent.vx + dx * stiffness * dt + wobble) * Math.pow(damping, dt)
        agent.vy = (agent.vy + dy * stiffness * dt - wobble) * Math.pow(damping, dt)
        const speed = Math.hypot(agent.vx, agent.vy)
        const max = agent.follow > 0 ? 22 : 9
        if (speed > max) {
          agent.vx *= max / speed
          agent.vy *= max / speed
        }
        agent.x += agent.vx * dt
        agent.y += agent.vy * dt
        agent.el.style.transform = `translate3d(${agent.x.toFixed(1)}px, ${agent.y.toFixed(1)}px, 0)`
      })

      if (fine.matches && pointerFresh) {
        youPos.x += (pointer.x - youPos.x) * Math.min(1, 0.35 * dt)
        youPos.y += (pointer.y - youPos.y) * Math.min(1, 0.35 * dt)
        youTag!.style.transform = `translate3d(${(youPos.x + 16).toFixed(1)}px, ${(youPos.y + 20).toFixed(1)}px, 0)`
        youTag!.dataset.visible = 'true'
      } else {
        youTag!.dataset.visible = 'false'
      }

      frame = requestAnimationFrame(tick)
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      if (pointer.x < -900) youPos = { x: event.clientX, y: event.clientY }
      pointer = { x: event.clientX, y: event.clientY, seen: performance.now() }
    }

    function onDown(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      ripple(event.clientX, event.clientY, '#f4f5f7')
      // Collaborators scatter from a click, then come back later.
      agents.current.forEach((agent) => {
        const dx = agent.x - event.clientX
        const dy = agent.y - event.clientY
        const d = Math.hypot(dx, dy)
        if (d < 220) {
          const push = (220 - d) / 220 * 26
          agent.vx += (dx / (d || 1)) * push
          agent.vy += (dy / (d || 1)) * push
          agent.follow = 0
          agent.cooldown = rand(2500, 5000)
          agent.el.classList.remove('swarm-cursor--follow')
          pickTarget(agent)
        }
      })
    }

    function onLeave() {
      pointer.seen = 0
    }

    function start() {
      cancelAnimationFrame(frame)
      if (!motion.matches) {
        root!.querySelectorAll('.swarm-cursor').forEach((node) => node.remove())
        agents.current = []
        youTag!.dataset.visible = 'false'
        return
      }
      build()
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    function onVisibility() {
      if (document.hidden) cancelAnimationFrame(frame)
      else if (motion.matches) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    let resizeTimer = 0
    function onResize() {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        if (motion.matches && agents.current.length !== count()) start()
      }, 250)
    }

    start()
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)
    motion.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(resizeTimer)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      motion.removeEventListener('change', start)
      root.querySelectorAll('.swarm-cursor, .swarm-ripple').forEach((node) => node.remove())
    }
  }, [])

  return (
    <div ref={layer} className="swarm" aria-hidden="true">
      <span ref={you} className="swarm-you" data-visible="false">
        {lang === 'en' ? 'You' : 'Kamu'}
      </span>
    </div>
  )
}
