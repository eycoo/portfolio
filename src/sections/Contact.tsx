import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'
import SectionHeader from '../components/ui/SectionHeader'
import SpotlightCard from '../components/ui/SpotlightCard'
import Magnetic from '../components/ui/Magnetic'
import Reveal from '../components/ui/Reveal'
import { EMAIL } from '../data/links'

const CHANNELS = [
  { key: 'email', href: `mailto:${EMAIL}`, value: EMAIL, Icon: Mail },
  { key: 'linkedin', href: 'https://www.linkedin.com/in/ahmad-naufal-farras-182327340/', value: 'ahmad-naufal-farras', Icon: FaLinkedin },
  { key: 'github', href: 'https://github.com/eycoo', value: 'github.com/eycoo', Icon: FaGithub },
  { key: 'wa', href: 'https://wa.me/6281331383599', value: '+62 813-3138-3599', Icon: FaWhatsapp },
] as const

export default function Contact() {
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

  return (
    <section id="contact" className="section contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="shell relative">
        <SectionHeader eyebrow={t('contact.eyebrow')} tag={t('contact.tag')} />

        <div className="grid grid-cols-1 gap-10 pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-16">
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <h2 className="t-display max-w-[14ch] text-ink">{t('contact.heading')}</h2>
              <p className="t-lead mt-8 max-w-[470px] text-ink-2">{t('contact.subtitle')}</p>
            </Reveal>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.35}>
                <a className="btn btn--solid btn--lg" href={`mailto:${EMAIL}`}>
                  <Mail aria-hidden="true" size={18} className="mr-2" />
                  {t('contact.email_btn')}
                </a>
              </Magnetic>
              <button type="button" className="btn btn--ghost" onClick={copyEmail}>
                {copied ? <Check aria-hidden="true" size={16} className="mr-2" /> : <Copy aria-hidden="true" size={16} className="mr-2" />}
                {copied ? t('contact.copied') : t('contact.copy')}
              </button>
              <AnimatePresence>
                {copied && (
                  <motion.span
                    role="status"
                    className="toast t-label"
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    {EMAIL}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          <ul className="contact-grid lg:col-span-5">
            {CHANNELS.map(({ key, href, value, Icon }) => (
              <li key={key}>
                <SpotlightCard
                  as="a"
                  href={href}
                  target={key === 'email' ? undefined : '_blank'}
                  rel="noreferrer"
                  className="contact-card"
                >
                  <span className="contact-card__icon" aria-hidden="true"><Icon size={20} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="t-sm block text-ink">{t('contact.' + key + '_btn')}</span>
                    <span className="t-label block break-words text-ink-3">{value}</span>
                  </span>
                  <span className="contact-card__arrow" aria-hidden="true">↗</span>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
