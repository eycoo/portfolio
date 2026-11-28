import { useEffect, useRef, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import About from './sections/About'
import Experience from './sections/Experience'
import Awards from './sections/Awards'
import Contact from './sections/Contact'

const CHAPTERS = ['top', 'projects', 'skills', 'about', 'experience', 'awards', 'contact'] as const
const CURSOR_SCENES: Partial<Record<string, readonly (readonly [string, string])[]>> = {
  top: [['Audio', 'Signal'], ['Vision', 'Features'], ['Review', 'Metrics']],
  projects: [['Model', 'Code'], ['Dataset', 'Features'], ['Review', 'Results']],
  skills: [['Python', 'Libraries'], ['PyTorch', 'Training'], ['Tools', 'Workflow']],
}

export default function App() {
  const [active, setActive] = useState<string>('top')
  const frame = useRef<HTMLDivElement>(null)
  const cursorCues = CURSOR_SCENES[active]

  useEffect(() => {
    const element = frame.current
    const main = document.getElementById('main-content')
    const chapters = Array.from(main?.children ?? [])
    const cursorMedia = window.matchMedia('(min-width: 70rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!element || !main) return

    const root = document.documentElement
    let lastChapter = ''
    let pendingFrame = 0

    const update = () => {
      pendingFrame = 0
      const y = window.scrollY
      const limit = root.clientHeight * 0.33
      let chapter = 'top'
      let chapterTop = 0
      for (const section of chapters) {
        const top = section.getBoundingClientRect().top
        if (top > limit) break
        chapter = section.id
        chapterTop = top
      }
      if (chapter !== lastChapter) {
        lastChapter = chapter
        setActive(chapter)
      }

      const progress = y / Math.max(1, root.scrollHeight - root.clientHeight)
      element.style.setProperty('--reading-progress', String(Math.min(1, Math.max(0, progress))))
      if (cursorMedia.matches && CURSOR_SCENES[chapter]) {
        const shift = Math.max(-160, Math.min(100, chapterTop * 0.45))
        element.style.setProperty('--cursor-scroll-shift', shift + 'px')
      }
    }

    const schedule = () => {
      if (!pendingFrame) pendingFrame = window.requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(element)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    cursorMedia.addEventListener('change', schedule)

    const initialAnchor = window.location.hash.slice(1)
    if (initialAnchor && window.scrollY === 0) {
      chapters.find((section) => section.id === initialAnchor)?.scrollIntoView({ block: 'start' })
    }
    update()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cursorMedia.removeEventListener('change', schedule)
      if (pendingFrame) window.cancelAnimationFrame(pendingFrame)
    }
  }, [])

  return (
    <div ref={frame} className="portfolio-frame min-h-screen bg-base">
      <Navbar active={active} links={CHAPTERS.slice(1)} />
      <main id="main-content" className="chapter-stage" tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Experience />
        <Awards />
        <Contact />
      </main>
      <Footer />
      <div className="chapter-progress" aria-hidden="true" />
      {cursorCues && (
        <div className="chapter-cursors" aria-hidden="true">
          <div className="chapter-cursor-scene" key={active}>
            {cursorCues.map(([label, next]) => (
              <span key={label} className="chapter-cursor">
                <svg width="21" height="24" viewBox="0 0 21 24" focusable="false">
                  <path d="M2 2L19 12.5L11 14.5L7 22Z" fill="currentColor" stroke="var(--color-base)" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span className="chapter-cursor__label">
                  <span>{label}</span>
                  <span>{next}</span>
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
