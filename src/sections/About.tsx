import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, Copy } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import ActionLink from '../components/ui/ActionLink'
import Reveal from '../components/ui/Reveal'
import Magnetic from '../components/ui/Magnetic'
import { CV_URL, EMAIL } from '../data/links'

interface PillarItem {
  org: string
  title: string
  desc: string
}

interface ResearchMetric {
  value: string
  title: string
  detail: string
}

export default function About() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const pillars = t('about.pillars', { returnObjects: true }) as PillarItem[]
  const researchMetrics = t('about.research_metrics', { returnObjects: true }) as ResearchMetric[]

  return (
    <section id="about" className="section">
      <div className="shell">
        <div className="py-6 lg:py-8">
          <h2 className="t-h1 text-ink">{t('about.heading')}</h2>
        </div>

        <div className="about-layout">
          <Reveal className="about-side">
            <img
              src="/portfolio/images/profile/farras.png"
              alt="Ahmad Naufal Farras"
              width={400}
              height={400}
              loading="lazy"
              className="about-photo"
            />

            <div className="about-id">
              <p className="about-id__name">Ahmad Naufal Farras</p>
              <p className="about-id__role">{t('about.role_title')}</p>
            </div>

            <dl className="about-ledger">
              <div className="about-ledger__row">
                <dt>{t('about.education_label')}</dt>
                <dd>
                  <strong>{t('about.degree')}</strong>
                  <span>{t('about.education')}</span>
                </dd>
              </div>
              <div className="about-ledger__row about-ledger__row--split">
                <div>
                  <dt>{t('about.gpa_label')}</dt>
                  <dd className="about-ledger__gpa tabular-nums">
                    <strong>{t('about.gpa_num')}</strong>
                    <span> {t('about.gpa_scale')}</span>
                  </dd>
                </div>
                <div>
                  <dt>{t('about.period_label')}</dt>
                  <dd className="tabular-nums">
                    <strong>{t('about.period')}</strong>
                    <span>{t('about.location')}</span>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="about-links">
              <a href={`mailto:${EMAIL}`} className="about-link">
                {EMAIL}
              </a>
              <div className="about-links__row">
                <button type="button" className="about-util-btn" onClick={copyEmail}>
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? t('about.copied') : t('about.copy_email')}</span>
                </button>
                <a
                  href="https://github.com/eycoo"
                  target="_blank"
                  rel="noreferrer"
                  className="about-icon-btn"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <FaGithub size={16} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ahmad-naufal-farras-182327340/"
                  target="_blank"
                  rel="noreferrer"
                  className="about-icon-btn"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <FaLinkedin size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="about-main">
            <Reveal>
              <div className="about-intro">
                <p className="about-kicker">{t('about.overview_label')}</p>
                <h3 className="about-headline">{t('about.headline')}</h3>
                <p className="about-body">{t('about.body')}</p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="about-highlight">
                <p className="about-kicker">{t('about.research_label')}</p>
                <dl className="about-metrics">
                  {researchMetrics.map((item) => (
                    <div key={item.title} className="about-metric">
                      <dd className="about-metric__val tabular-nums">{item.value}</dd>
                      <dt className="about-metric__title">{item.title}</dt>
                      <dd className="about-metric__detail">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="about-roles">
                <p className="about-kicker about-kicker--muted">{t('about.pillars_title')}</p>
                <ol className="about-list">
                  {pillars.map((pillar, idx) => (
                    <li key={pillar.title} className="about-list__row">
                      <span className="about-list__num tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                      <div className="about-list__term">
                        <span className="about-list__title">{pillar.title}</span>
                        <span className="about-list__org">{pillar.org}</span>
                      </div>
                      <p className="about-list__desc">{pillar.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <div className="about-actions">
              <Magnetic>
                <ActionLink label={t('about.cta_works')} href="#projects" />
              </Magnetic>
              <Magnetic>
                <ActionLink label={t('hero.cta_cv')} variant="ghost" href={CV_URL} target="_blank" rel="noreferrer" />
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
