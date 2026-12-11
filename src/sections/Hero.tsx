import { useEffect, useRef, type CSSProperties, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Award, Briefcase, Layers, Trophy } from 'lucide-react'
import ActionLink from '../components/ui/ActionLink'
import CursorEditedText from '../components/ui/CursorEditedText'
import NeuralField from '../components/fx/NeuralField'
import Magnetic from '../components/ui/Magnetic'
import CountUp from '../components/ui/CountUp'
import TypeCycle from '../components/ui/TypeCycle'
import SpotlightCard from '../components/ui/SpotlightCard'
import { HeroSpotlightChart } from '../components/ui/ProjectVisual'
import { projects } from '../data/projects'
import { awards } from '../data/awards'
import { experiences } from '../data/experience'
import { CV_URL } from '../data/links'

const NAME = 'Ahmad Naufal Farras'

export default function Hero({ editText }: { editText: boolean }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'en' | 'id'
  const spotlight = useRef<HTMLDivElement>(null)
  const percent = new Intl.NumberFormat(i18n.resolvedLanguage, {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const focus = t('hero.focus', { returnObjects: true }) as string[]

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

  const publicRepos = projects.filter((project) => Boolean(project.links.github)).length
  const topFinishes = awards.filter((award) => /gold|1st/i.test(award.result.en)).length
  const activeRoles = experiences.filter((experience) => experience.current).length

  const stats = [
    {
      id: 'projects',
      href: '#projects',
      value: projects.length,
      label: t('hero.stats.projects'),
      meta: t('hero.stats.projects_meta', { count: publicRepos }),
      ratio: publicRepos / projects.length,
      tone: 'accent' as const,
      Icon: Layers,
    },
    {
      id: 'awards',
      href: '#awards',
      value: awards.length,
      label: t('hero.stats.awards'),
      meta: t('hero.stats.awards_meta', { count: topFinishes }),
      ratio: topFinishes / awards.length,
      tone: 'violet' as const,
      Icon: Award,
    },
    {
      id: 'experience',
      href: '#experience',
      value: experiences.length,
      label: t('hero.stats.roles'),
      meta: t('hero.stats.roles_meta', { count: activeRoles }),
      ratio: activeRoles / experiences.length,
      tone: 'green' as const,
      live: true,
      Icon: Briefcase,
    },
  ]

  const onStatPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section id="top" className="hero" aria-labelledby="portfolio-title">
      <NeuralField className="hero__field" />
      <div className="hero__glow" aria-hidden="true" />
      <div className="shell relative">
        <div className="hero__intro">
          <p className="status-pill t-label">
            <span className="status-pill__dot" aria-hidden="true" />
            {t('hero.available')}
          </p>
          <h1 id="portfolio-title" className="t-display hero-name text-ink" aria-label={NAME}>
            {NAME.split(' ').map((word, wi) => (
              <span key={wi} className="hero-name__word" aria-hidden="true">
                {Array.from(word).map((letter, li) => (
                  <span key={li} className="hero-name__letter" style={{ ['--i' as string]: wi * 6 + li }}>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero__focus t-h3 text-ink-2">
            {t('hero.builds')} <TypeCycle words={focus} label={t('cursor.typing')} />
          </p>
          <p className="t-lead max-w-[58ch] text-ink-2">{t('hero.subtitle')}</p>
          <div className="hero__actions">
            <Magnetic>
              <ActionLink label={t('hero.cta_projects')} href="#projects" />
            </Magnetic>
            <Magnetic>
              <ActionLink label={t('hero.cta_cv')} variant="ghost" href={CV_URL} target="_blank" rel="noreferrer" />
            </Magnetic>
          </div>

          <ul className="hero-stats" aria-label={t('hero.stats.nav_label')}>
            {stats.map((stat, idx) => {
              const Icon = stat.Icon
              return (
                <li key={stat.id} style={{ ['--stat-i' as string]: idx } as CSSProperties}>
                  <a
                    href={stat.href}
                    className={`hero-stat hero-stat--${stat.tone}`}
                    onPointerMove={onStatPointerMove}
                  >
                    <div className="hero-stat__top">
                      <span className="hero-stat__icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <ArrowUpRight className="hero-stat__arrow" size={15} aria-hidden="true" />
                    </div>
                    <p className="hero-stat__value tabular-nums">
                      <CountUp value={stat.value} />
                    </p>
                    <p className="hero-stat__label">{stat.label}</p>
                    <div className="hero-stat__meter" aria-hidden="true">
                      <span className="hero-stat__meter-fill" style={{ width: `${Math.round(stat.ratio * 100)}%` }} />
                    </div>
                    <p className="hero-stat__meta">
                      {stat.live && <span className="hero-stat__dot" aria-hidden="true" />}
                      <span>{stat.meta}</span>
                    </p>
                  </a>
                </li>
              )
            })}
            <li style={{ ['--stat-i' as string]: 3 } as CSSProperties}>
              <a
                href="#awards"
                className="hero-stat hero-stat--gold"
                onPointerMove={onStatPointerMove}
              >
                <div className="hero-stat__top">
                  <span className="hero-stat__icon" aria-hidden="true">
                    <Trophy size={16} />
                  </span>
                  <ArrowUpRight className="hero-stat__arrow" size={15} aria-hidden="true" />
                </div>
                <p className="hero-stat__value">{t('hero.stats.gold_value')}</p>
                <p className="hero-stat__label">Gemastik XVIII</p>
                <div className="hero-stat__meter" aria-hidden="true">
                  <span className="hero-stat__meter-fill" style={{ width: '100%' }} />
                </div>
                <p className="hero-stat__meta">
                  <span>{t('hero.stats.gold_meta')}</span>
                </p>
              </a>
            </li>
          </ul>
        </div>

        <div ref={spotlight} className="spotlight-wrap">
          <SpotlightCard as="article" className="spotlight" aria-labelledby="spotlight-title">
            <div className="spotlight__header t-label text-ink-3">
              <span className="flex items-center gap-2">
                <span className="live-dot" aria-hidden="true" />
                {t('hero.spotlight.label')}
              </span>
              <span>2026 / Computer Vision</span>
            </div>
            <div className="spotlight__body">
              <div>
                <h2 id="spotlight-title" className="t-h2 text-ink">
                  <CursorEditedText active={editText} draft={t('hero.spotlight.title_draft')} text={t('hero.spotlight.title')} />
                </h2>
                <p className="t-sm mt-3 max-w-[55ch] text-ink-2">{t('hero.spotlight.method')}</p>
                <a
                  className="spotlight__link t-label"
                  href="https://github.com/eycoo/ChestX-Ray"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('hero.spotlight.code')} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="spotlight__results">
                <dl className="spotlight__metrics">
                  <div>
                    <dt className="t-label text-ink-3">Macro F1</dt>
                    <dd><CountUp value={0.4517} format={(n) => percent.format(n)} /></dd>
                  </div>
                  <div>
                    <dt className="t-label text-ink-3">AUC (OvR)</dt>
                    <dd><CountUp value={0.7747} format={(n) => percent.format(n)} /></dd>
                  </div>
                </dl>
                <p className="t-label mt-3 text-ink-3">{t('hero.spotlight.test')}</p>
                <HeroSpotlightChart lang={lang} />
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
