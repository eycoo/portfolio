import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import ActionLink from '../components/ui/ActionLink'

const CURSOR_TOPICS = ['Audio', 'Computer Vision'] as const

export default function Hero() {
  const { t, i18n } = useTranslation()
  const spotlight = useRef<HTMLElement>(null)
  const percent = new Intl.NumberFormat(i18n.resolvedLanguage, {
    style: 'percent',
    minimumFractionDigits: 2,
  })

  useEffect(() => {
    const panel = spotlight.current
    if (!panel || typeof IntersectionObserver === 'undefined') return

    const threshold = 0.15
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || entry.intersectionRatio < threshold) return
      panel.classList.add('spotlight--entered')
      observer.disconnect()
    }, { threshold })
    observer.observe(panel)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="top" className="pt-16" aria-labelledby="portfolio-title">
      <div className="shell">
        <div className="hero__intro">
          <p className="t-label text-ink-3">{t('meta.role')} / {t('meta.based')}</p>
          <h1 id="portfolio-title" className="t-display text-ink">Ahmad Naufal Farras</h1>
          <p className="t-lead mx-auto max-w-[56ch] text-ink-2">{t('hero.subtitle')}</p>
          <div className="hero__actions">
            <ActionLink label={t('hero.cta_projects')} href="#projects" />
            <ActionLink
              label={t('hero.cta_cv')}
              variant="ghost"
              href="/portfolio/cv/CV_Ahmad_Naufal_Farras_5054241038-2.pdf"
              target="_blank"
              rel="noreferrer"
            />
          </div>
          <div className="hero-cursors" aria-hidden="true">
            {CURSOR_TOPICS.map((topic) => (
              <span key={topic} className="hero-cursor">
                <svg width="21" height="24" viewBox="0 0 21 24" focusable="false">
                  <path
                    d="M2 2L19 12.5L11 14.5L7 22Z"
                    fill="currentColor"
                    stroke="var(--color-base)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="hero-cursor__label">{topic}</span>
              </span>
            ))}
          </div>
        </div>

        <article ref={spotlight} className="spotlight" aria-labelledby="spotlight-title">
          <div className="spotlight__header t-label text-ink-3">
            <span>{t('hero.spotlight.label')}</span>
            <span>2026 / Computer Vision</span>
          </div>
          <div className="spotlight__body">
            <div>
              <h2 id="spotlight-title" className="t-h2 text-ink">{t('hero.spotlight.title')}</h2>
              <p className="t-sm mt-3 max-w-[55ch] text-ink-2">{t('hero.spotlight.method')}</p>
              <a
                className="spotlight__link t-label"
                href="https://github.com/eycoo/ChestX-Ray"
                target="_blank"
                rel="noreferrer"
              >
                {t('hero.spotlight.code')}
              </a>
            </div>
            <div className="spotlight__results">
              <dl className="spotlight__metrics">
                <div>
                  <dt className="t-label text-ink-3">Macro F1</dt>
                  <dd>{percent.format(0.4517)}</dd>
                </div>
                <div>
                  <dt className="t-label text-ink-3">AUC (OvR)</dt>
                  <dd>{percent.format(0.7747)}</dd>
                </div>
              </dl>
              <p className="t-label mt-3 text-ink-3">{t('hero.spotlight.test')}</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
