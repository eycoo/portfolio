import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import CursorGlyph from './CursorGlyph'

const MOTION_QUERY = '(min-width: 70rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

interface TextProps {
  draft: string
  text: string
}

interface EditFrame {
  phase: 'ready' | 'approach' | 'select' | 'typing' | 'settle'
  value: string
}

function EditPlayback({ draft, text }: TextProps) {
  const { t } = useTranslation()
  const target = useRef<HTMLSpanElement>(null)
  const [edit, setEdit] = useState<EditFrame | null>(() =>
    window.matchMedia(MOTION_QUERY).matches ? { phase: 'ready', value: draft } : null,
  )

  useEffect(() => {
    const node = target.current
    if (!node) return

    const media = window.matchMedia(MOTION_QUERY)
    let observer: IntersectionObserver | undefined
    let timer = 0
    let finished = false

    function stop() {
      observer?.disconnect()
      window.clearTimeout(timer)
    }

    function play() {
      const characters = text[Symbol.iterator]()
      let value = ''
      const typeLetter = () => {
        const next = characters.next()
        if (next.done) {
          setEdit({ phase: 'settle', value: text })
          timer = window.setTimeout(() => {
            finished = true
            setEdit(null)
          }, 900)
          return
        }
        value += next.value
        setEdit({ phase: 'typing', value })
        timer = window.setTimeout(typeLetter, 52)
      }

      setEdit({ phase: 'approach', value: draft })
      timer = window.setTimeout(() => {
        setEdit({ phase: 'select', value: draft })
        timer = window.setTimeout(typeLetter, 540)
      }, 460)
    }

    function watch() {
      if (!node || finished) return
      observer = new IntersectionObserver(([entry]) => {
        window.clearTimeout(timer)
        if (!entry || entry.intersectionRatio < 0.75) return
        timer = window.setTimeout(() => {
          observer?.disconnect()
          play()
        }, 700)
      }, { rootMargin: '-64px 0px 0px', threshold: 0.75 })
      observer.observe(node)
    }

    function updatePreference() {
      stop()
      if (media.matches) watch()
      else setEdit(null)
    }

    if (media.matches) watch()
    media.addEventListener('change', updatePreference)
    return () => {
      media.removeEventListener('change', updatePreference)
      stop()
    }
  }, [draft, text])

  const phase = edit?.phase

  return (
    <span className="cursor-edit" ref={target}>
      <span className="sr-only">{text}</span>
      <span className="cursor-edit__measure" aria-hidden="true">{text}</span>
      <span className="cursor-edit__display" aria-hidden="true">
        <span className="cursor-edit__words" data-phase={phase}>
          {edit?.value ?? text}
          {phase && phase !== 'ready' && (
            <span className="cursor-edit__pointer">
              <CursorGlyph />
              <span>{t(phase === 'settle' ? 'cursor.revised' : 'cursor.edit')}</span>
            </span>
          )}
        </span>
      </span>
    </span>
  )
}

export default function CursorEditedText({ active, draft, text }: TextProps & { active: boolean }) {
  return active ? <EditPlayback key={text} draft={draft} text={text} /> : <span className="cursor-edit"><span>{text}</span></span>
}
