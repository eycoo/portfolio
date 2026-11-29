import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import { awards } from '../data/awards'

export default function Awards() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'en' | 'id'
  const [lightbox, setLightbox] = useState<{ image: string; event: string } | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const certificateTrigger = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!lightbox) return
    const trigger = certificateTrigger.current
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setLightbox(null)
      }
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      trigger?.focus()
    }
  }, [lightbox])

  return (
    <section id="awards" className="section">
      <div className="shell">
        <SectionHeader
          eyebrow={t('awards.eyebrow')}
          tag={t('awards.tag')}
        />

        <div className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-10">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="t-h1 text-ink">
              {t('awards.heading')}
              <span className="t-label ml-4 align-super text-ink-3">
                ({String(awards.length).padStart(2, '0')})
              </span>
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <p className="t-lead max-w-[470px] text-ink-2">{t('awards.body')}</p>
          </div>
        </div>

        <ul className="border-b border-line">
          {awards.map(({ event, result, category, year, image }, index) => (
            <li
              key={`${event}-${year}`}
              className="hair grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-2 py-4 sm:items-center sm:gap-x-6"
            >
              <div className="min-w-0">
                <h3 className="t-h3 text-ink [overflow-wrap:anywhere]">{event}</h3>
                <p className="t-label mt-1 text-ink-2">
                  <span className={index === 0 ? 'text-accent' : undefined}>{result[lang]}</span>
                  {category && (
                    <span className="text-ink-3">
                      <span aria-hidden="true"> · </span>
                      <span className="sr-only">, </span>
                      {category[lang]}
                    </span>
                  )}
                </p>
              </div>

              <div className="grid min-h-11 grid-cols-[auto_2.75rem] items-center">
                <time dateTime={String(year)} className="t-label text-ink-3 tabular-nums">{year}</time>
                {image && (
                  <button
                    type="button"
                    onClick={(click) => {
                      certificateTrigger.current = click.currentTarget
                      setLightbox({ image, event })
                    }}
                    aria-haspopup="dialog"
                    aria-label={t('awards.view_cert', { event })}
                    title={t('awards.view_cert', { event })}
                    className="grid size-11 cursor-pointer place-items-center rounded-brand text-ink-2 transition-colors hover:bg-surface hover:text-accent active:bg-surface"
                  >
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="award-certificate-title"
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-base/95 p-6 pt-24"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightbox(null)
          }}
        >
          <h3 id="award-certificate-title" className="sr-only">
            {t('awards.cert_alt')}: {lightbox.event}
          </h3>
          <img
            src={lightbox.image}
            alt={`${t('awards.cert_alt')}: ${lightbox.event}`}
            className="max-h-[75dvh] max-w-full rounded-brand object-contain"
          />
          <button
            ref={closeButton}
            type="button"
            onClick={() => setLightbox(null)}
            className="t-label absolute top-6 right-6 min-h-11 cursor-pointer rounded-brand border border-line-2 bg-base px-4 text-ink"
          >
            {t('awards.close')}
          </button>
        </div>
      )}
    </section>
  )
}
