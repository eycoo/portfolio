import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Award, Medal, Star, Trophy } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import SectionHeader from '../components/ui/SectionHeader'
import SpotlightCard from '../components/ui/SpotlightCard'
import Reveal from '../components/ui/Reveal'
import { awards } from '../data/awards'
import type { AwardItem } from '../types'

function tierOf(award: AwardItem) {
  const result = award.result.en
  if (/gold|1st/i.test(result)) return 'gold'
  if (/bronze/i.test(result)) return 'bronze'
  if (/honorable|top/i.test(result)) return 'silver'
  return 'plain'
}

const TIER_ICON = { gold: Trophy, bronze: Medal, silver: Award, plain: Star }

export default function Awards() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'en' | 'id'
  const [lightbox, setLightbox] = useState<{ image: string; event: string } | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const certificateTrigger = useRef<HTMLButtonElement | null>(null)
  const reduce = useReducedMotion()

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
              <span className="t-label ml-4 align-super text-ink-3">({String(awards.length).padStart(2, '0')})</span>
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="t-lead max-w-[470px] text-ink-2">{t('awards.body')}</p>
            </Reveal>
          </div>
        </div>

        <ul className="award-grid">
          {awards.map((award, index) => {
            const { event, result, category, year, image } = award
            const tier = tierOf(award)
            const Icon = TIER_ICON[tier]
            return (
              <motion.li
                key={`${event}-${year}-${result.en}`}
                className={index < 3 ? 'award-grid__lead' : undefined}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className={`award-card award-card--${tier}`}>
                  <span className="award-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="award-card__result t-label">{result[lang]}</p>
                    <h3 className="font-display mt-1 text-[1.3rem] leading-snug font-medium tracking-tight text-ink [overflow-wrap:anywhere]">{event}</h3>
                    {category && <p className="t-label mt-1 text-ink-3">{category[lang]}</p>}
                  </div>
                  <div className="flex flex-col items-end justify-between gap-2 self-stretch">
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
                        className="cert-btn t-label"
                      >
                        {t('awards.cert_short')}
                      </button>
                    )}
                  </div>
                </SpotlightCard>
              </motion.li>
            )
          })}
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
          <motion.img
            initial={reduce ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
