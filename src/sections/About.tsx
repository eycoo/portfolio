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
              <p className="about-id__sub">{t('about.degree')}</p>
              <p className="about-id__meta">
                {t('about.education')} · {t('about.location')}
              </p>
              <p className="about-id__meta tabular-nums">
                {t('about.gpa_label')} {t('about.gpa_value')} · {t('about.period')}
              </p>
            </div>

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
              <p className="about-lead">{t('about.body')}</p>
            </Reveal>

            <Reveal delay={0.06}>
              <dl className="about-list">
                {pillars.map((pillar) => (
                  <div key={pillar.title} className="about-list__row">
                    <dt className="about-list__term">
                      <span className="about-list__org">{pillar.org}</span>
                      <span className="about-list__title">{pillar.title}</span>
                    </dt>
                    <dd className="about-list__desc">{pillar.desc}</dd>
                  </div>
                ))}
                <div className="about-list__row">
                  <dt className="about-list__term">
                    <span className="about-list__org">{t('about.research_label')}</span>
                    <span className="about-list__title">{t('about.research_short')}</span>
                  </dt>
                  <dd className="about-list__desc">
                    {t('about.research_summary')}
                  </dd>
                </div>
              </dl>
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
