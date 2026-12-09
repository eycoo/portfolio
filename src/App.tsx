import { useEffect, useRef, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CursorSwarm from './components/fx/CursorSwarm'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import About from './sections/About'
import Experience from './sections/Experience'
import Awards from './sections/Awards'
import Contact from './sections/Contact'

const CHAPTERS = [
  ['top', Hero],
  ['about', About],
  ['experience', Experience],
  ['projects', Projects],
  ['awards', Awards],
  ['skills', Skills],
  ['contact', Contact],
] as const
const NAV_LINKS = CHAPTERS.slice(1).map(([id]) => id)

export default function App() {
  const [active, setActive] = useState<string>('top')
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = frame.current
    const main = document.getElementById('main-content')
    const chapters = Array.from(main?.children ?? [])
    if (!element || !main) return

    const root = document.documentElement
    let lastChapter = ''
    let pendingFrame = 0

    const update = () => {
      pendingFrame = 0
      const y = window.scrollY
      const limit = root.clientHeight * 0.33
      let chapter = 'top'
      for (const section of chapters) {
        const top = section.getBoundingClientRect().top
        if (top > limit) break
        chapter = section.id
      }
      if (chapter !== lastChapter) {
        lastChapter = chapter
        setActive(chapter)
      }

      const progress = y / Math.max(1, root.scrollHeight - root.clientHeight)
      element.style.setProperty('--reading-progress', String(Math.min(1, Math.max(0, progress))))
    }

    const schedule = () => {
      if (!pendingFrame) pendingFrame = window.requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(element)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    const initialAnchor = window.location.hash.slice(1)
    if (initialAnchor && window.scrollY === 0) {
      chapters.find((section) => section.id === initialAnchor)?.scrollIntoView({ block: 'start' })
    }
    update()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (pendingFrame) window.cancelAnimationFrame(pendingFrame)
    }
  }, [])

  return (
    <div ref={frame} className="portfolio-frame min-h-screen bg-base">
      <Navbar active={active} links={NAV_LINKS} />
      <main id="main-content" className="chapter-stage" tabIndex={-1}>
        {CHAPTERS.map(([id, Chapter]) => <Chapter key={id} editText={active === id} />)}
      </main>
      <Footer />
      <div className="chapter-progress" aria-hidden="true" />
      <CursorSwarm scene={active} />
    </div>
  )
}
