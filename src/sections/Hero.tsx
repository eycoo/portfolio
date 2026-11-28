import { useTranslation } from 'react-i18next'
import ActionLink from '../components/ui/ActionLink'

export default function Hero() {
  const { t, i18n } = useTranslation()
  const percent = new Intl.NumberFormat(i18n.resolvedLanguage, {
    style: 'percent',
    minimumFractionDigits: 2,
  })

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
        </div>

        <article className="spotlight" aria-labelledby="spotlight-title">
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
