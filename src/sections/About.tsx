import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, Copy, Cpu, Database, GraduationCap, Mail, MapPin, Phone } from 'lucide-react'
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

const PILLAR_META = [
  { Icon: Cpu, tone: 'accent' as const },
  { Icon: Database, tone: 'green' as const },
  { Icon: GraduationCap, tone: 'violet' as const },
]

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

  const tags = t('about.photo_tags', { returnObjects: true }) as string[]
  const pillars = t('about.pillars', { returnObjects: true }) as PillarItem[]

  return (
    <section id="about" className="section">
      <div className="shell">
        <div className="py-6 lg:py-8">
          <h2 className="t-h1 text-ink">{t('about.heading')}</h2>
        </div>

        <div className="about-layout">
          <Reveal className="about-layout__side">
            <aside className="profile-card" aria-label="Ahmad Naufal Farras">
              <div className="profile-card__media">
                <img
                  src="/portfolio/images/profile/farras.png"
                  alt="Ahmad Naufal Farras"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="profile-card__img"
                />
                <span className="profile-card__loc">
                  <MapPin size={13} aria-hidden="true" />
                  <span>{t('about.location')}</span>
                </span>
              </div>

              <div className="profile-card__body">
                <h3 className="profile-card__name">Ahmad Naufal Farras</h3>
                <p className="profile-card__edu">{t('about.degree')}</p>
                <p className="profile-card__inst">{t('about.education')}</p>

                <ul className="profile-card__tags" aria-label="Roles">
                  {tags.map((tag, i) => (
                    <li key={tag} className={`profile-tag profile-tag--${i + 1}`}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="profile-gpa">
                  <div className="profile-gpa__head">
                    <span>{t('about.gpa_label')}</span>
                    <strong className="tabular-nums">{t('about.gpa_value')}</strong>
                  </div>
                  <div className="profile-gpa__track" aria-hidden="true">
                    <span className="profile-gpa__fill" style={{ width: '85%' }} />
                  </div>
                  <p className="profile-gpa__period">{t('about.period')}</p>
                </div>

                <div className="profile-contacts">
                  <div className="profile-contact-row">
                    <a href={`mailto:${EMAIL}`} className="profile-contact-link">
                      <Mail size={15} aria-hidden="true" />
                      <span className="truncate">{EMAIL}</span>
                    </a>
                    <button
                      type="button"
                      className="profile-copy-btn"
                      onClick={copyEmail}
                      aria-label={copied ? t('about.copied') : t('about.copy_email')}
                    >
                      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      <span>{copied ? t('about.copied') : t('about.copy_email')}</span>
                    </button>
                  </div>

                  <div className="profile-contact-row">
                    <a href="https://wa.me/6281331383599" target="_blank" rel="noreferrer" className="profile-contact-link">
                      <Phone size={15} aria-hidden="true" />
                      <span className="tabular-nums">+62 813-3138-3599</span>
                    </a>
                    <div className="profile-socials">
                      <a
                        href="https://github.com/eycoo"
                        target="_blank"
                        rel="noreferrer"
                        className="profile-social-btn"
                        aria-label="GitHub"
                        title="GitHub"
                      >
                        <FaGithub size={16} aria-hidden="true" />
                      </a>
                      <a
                        href="https://www.linkedin.com/in/ahmad-naufal-farras-182327340/"
                        target="_blank"
                        rel="noreferrer"
                        className="profile-social-btn"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                      >
                        <FaLinkedin size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </Reveal>

          <div className="about-layout__main">
            <Reveal>
              <div className="about-panel about-panel--lead">
                <p className="about-lead">{t('about.body')}</p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="about-block">
                <p className="about-block__title">{t('about.pillars_title')}</p>
                <ul className="about-pillars">
                  {pillars.map((pillar, index) => {
                    const { Icon, tone } = PILLAR_META[index] ?? PILLAR_META[0]
                    return (
                      <li key={pillar.title} className={`about-pillar about-pillar--${tone}`}>
                        <span className="about-pillar__icon" aria-hidden="true">
                          <Icon size={17} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="about-pillar__head">
                            <h3 className="about-pillar__title">{pillar.title}</h3>
                            <span className="about-pillar__org">{pillar.org}</span>
                          </div>
                          <p className="about-pillar__desc">{pillar.desc}</p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="about-panel about-research" role="figure" aria-label={t('about.research_title')}>
                <div className="about-research__head">
                  <h3 className="about-research__title">{t('about.research_title')}</h3>
                  <p className="about-research__sub">{t('about.research_subtitle')}</p>
                </div>

                <div className="about-regimes">
                  <div className="about-regime">
                    <div className="about-regime__row">
                      <span className="about-regime__name">{t('about.research_items.eeg_name')}</span>
                      <span className="about-regime__val about-regime__val--gold tabular-nums">
                        {t('about.research_items.eeg_metric')}
                      </span>
                    </div>
                    <div className="about-regime__track" aria-hidden="true">
                      <span className="about-regime__fill about-regime__fill--gold" style={{ width: '3.85%' }} />
                    </div>
                    <p className="about-regime__note">{t('about.research_items.eeg_note')}</p>
                  </div>

                  <div className="about-regime">
                    <div className="about-regime__row">
                      <span className="about-regime__name">{t('about.research_items.cxr_name')}</span>
                      <span className="about-regime__val about-regime__val--accent tabular-nums">
                        {t('about.research_items.cxr_metric')}
                      </span>
                    </div>
                    <div className="about-regime__track" aria-hidden="true">
                      <span className="about-regime__fill about-regime__fill--accent" style={{ width: '9.09%' }} />
                    </div>
                    <p className="about-regime__note">{t('about.research_items.cxr_note')}</p>
                  </div>

                  <div className="about-regime">
                    <div className="about-regime__row">
                      <span className="about-regime__name">{t('about.research_items.eth_name')}</span>
                      <span className="about-regime__val about-regime__val--violet">
                        {t('about.research_items.eth_metric')}
                      </span>
                    </div>
                    <p className="about-regime__flow">{t('about.research_items.eth_flow')}</p>
                  </div>
                </div>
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
