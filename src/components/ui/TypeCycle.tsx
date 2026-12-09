import { useEffect, useState } from 'react'
import CursorGlyph from './CursorGlyph'

/**
 * Types each phrase, holds it, deletes it, then moves on, with a small labeled
 * cursor riding the caret. Screen readers get the full list once.
 */
export default function TypeCycle({ words, label }: { words: string[]; label: string }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(words[0] ?? '')
  const [deleting, setDeleting] = useState(false)
  const [motion] = useState(() => window.matchMedia('(prefers-reduced-motion: no-preference)').matches)

  useEffect(() => {
    if (!motion || words.length < 2) return
    const word = words[index % words.length]
    let delay = deleting ? 34 : 70
    if (!deleting && text === word) delay = 1800
    if (deleting && text === '') delay = 260
    const timer = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [text, deleting, index, words, motion])

  return (
    <span className="type-cycle">
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="type-cycle__text">{motion ? text : words[0]}</span>
      {motion && (
        <span aria-hidden="true" className="type-cycle__caret">
          <CursorGlyph />
          <span>{label}</span>
        </span>
      )}
    </span>
  )
}
