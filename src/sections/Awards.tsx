import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Award, Medal, Star, Trophy } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import SpotlightCard from '../components/ui/SpotlightCard'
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
        <div className="py-6 lg:py-8">
          <h2 className="t-h1 text-ink">
            {t('awards.heading')}
            <span className="t-label ml-4 align-super text-ink-3">({String(awards.length).padStart(2, '0')})</span>
          </h2>
        </div>

        <ul className="award-list">
          {awards.map((award, index) => {
            const { event, result, category, year, image } = award
            const tier = tierOf(award)
            const Icon = TIER_ICON[tier]
            return (
              <motion.li
                key={`${event}-${year}-${result.en}`}
                className={index < 3 ? 'award-list__item award-list__item--lead' : 'award-list__item'}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.42, delay: Math.min(index * 0.045, 0.28), ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className={`award-row award-card--${tier}`}>
                  <span className="award-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <p className="award-row__result t-label">{result[lang]}</p>
                  <div className="award-row__body">
                    <h3 className="award-row__title">{event}</h3>
                    {category && <p className="award-row__cat">{category[lang]}</p>}
                  </div>
                  <div className="award-row__meta">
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
                    <time dateTime={String(year)} className="award-row__year t-label tabular-nums">{year}</time>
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
