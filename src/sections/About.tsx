import { useTranslation } from 'react-i18next'
import SectionHeader from '../components/ui/SectionHeader'
import ActionLink from '../components/ui/ActionLink'
import SpotlightCard from '../components/ui/SpotlightCard'
import CursorGlyph from '../components/ui/CursorGlyph'
import Reveal from '../components/ui/Reveal'
import Magnetic from '../components/ui/Magnetic'
import { CV_URL, EMAIL } from '../data/links'

export default function About() {
  const { t } = useTranslation()

  const details = [
    { label: t('about.education_label'), value: t('about.education') },
    { label: t('about.degree_label'), value: t('about.degree') },
    { label: t('about.period_label'), value: t('about.period') },
    { label: t('about.location_label'), value: t('about.location') },
    { label: t('about.email_label'), value: EMAIL },
    { label: t('about.phone_label'), value: '+62 813-3138-3599' },
  ]

  const tags = t('about.photo_tags', { returnObjects: true }) as string[]

  return (
    <section id="about" className="section">
      <div className="shell">
        <SectionHeader eyebrow={t('about.eyebrow')} tag={t('about.tag')} />

        <div className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <Reveal className="lg:col-span-5">
            <div className="portrait">
              <SpotlightCard className="portrait__card">
                <img
                  src="/portfolio/images/profile/farras.png"
                  alt="Ahmad Naufal Farras"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="portrait__img"
                />
              </SpotlightCard>
              {tags.map((tag, i) => (
                <span key={tag} className={`portrait__tag portrait__tag--${i + 1}`} aria-hidden="true">
                  <CursorGlyph />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="t-h3 max-w-[870px] text-ink">{t('about.body')}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="detail-list mt-12">
                {details.map((detail) => (
                  <div key={detail.label} className="detail-list__row grid grid-cols-1 gap-1 py-4 md:grid-cols-12 md:gap-6">
                    <dt className="t-label text-ink-3 md:col-span-4">{detail.label}</dt>
                    <dd className="t-sm m-0 min-w-0 break-words text-ink-2 md:col-span-8">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <div className="mt-10 flex flex-wrap gap-3">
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
