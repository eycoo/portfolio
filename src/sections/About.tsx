import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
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

interface OngoingResearchItem {
  id: string
  href: string
  domain: string
  title: string
  desc: string
  stats: Array<{ label: string; value: string }>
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
  const ongoing = t('about.ongoing_research', { returnObjects: true }) as OngoingResearchItem[]

  return (
    <section id="about" className="section about-section">
      <div className="shell relative">
        <div className="py-6 lg:py-8">
          <h2 className="t-h1 text-ink">{t('about.heading')}</h2>
        </div>

        <div className="about-layout">
          <Reveal className="about-side">
            <aside className="about-card" aria-label="Ahmad Naufal Farras">
              <div className="about-photo-frame">
                <img
                  src="/portfolio/images/profile/farras.png"
                  alt="Ahmad Naufal Farras"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="about-photo"
                />
              </div>

              <div className="about-card__body">
                <div className="about-id">
                  <p className="about-id__name">Ahmad Naufal Farras</p>
                  <p className="about-id__role">{t('about.role_title')}</p>
                </div>

                <dl className="about-well">
                  <div className="about-well__row">
                    <dt>{t('about.education_label')}</dt>
                    <dd>
                      <strong>{t('about.degree')}</strong>
                      <span>{t('about.education')}</span>
                    </dd>
                  </div>
                  <div className="about-well__row about-well__row--split">
                    <div>
                      <dt>{t('about.gpa_label')}</dt>
                      <dd className="about-well__gpa tabular-nums">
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
              </div>
            </aside>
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
              <div>
                <div className="about-section-head">
                  <p className="about-kicker">{t('about.research_label')}</p>
                  <span className="about-live-pill">
                    <span className="about-live-pill__dot" aria-hidden="true" />
                    {t('about.ongoing_badge')}
                  </span>
                </div>

                <div className="about-ongoing">
                  {ongoing.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      className={`ongoing-card ${item.id === 'tb-cough' ? 'ongoing-card--gold' : ''}`}
                    >
                      <div className="ongoing-card__head">
                        <span className="ongoing-card__domain">{item.domain}</span>
                        <ArrowUpRight className="ongoing-card__arrow" size={15} aria-hidden="true" />
                      </div>
                      <h4 className="ongoing-card__title">{item.title}</h4>
                      <p className="ongoing-card__desc">{item.desc}</p>
                      <dl className="ongoing-card__stats">
                        {item.stats.map((st) => (
                          <div key={st.label}>
                            <dt>{st.label}</dt>
                            <dd className="tabular-nums">{st.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </a>
                  ))}
                </div>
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
