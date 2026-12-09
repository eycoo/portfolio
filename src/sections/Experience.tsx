import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import SectionHeader from '../components/ui/SectionHeader'
import SpotlightCard from '../components/ui/SpotlightCard'
import Reveal from '../components/ui/Reveal'
import { experiences } from '../data/experience'

export default function Experience() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'en' | 'id'
  const [open, setOpen] = useState<string | null>(experiences[0].id)
  const track = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })

  return (
    <section id="experience" className="section">
      <div className="shell">
        <SectionHeader eyebrow={t('experience.eyebrow')} tag={t('experience.tag')} />

        <div className="grid grid-cols-1 gap-7 pt-8 lg:grid-cols-12 lg:gap-8 lg:pt-10">
          <div className="min-w-0 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.6rem)] leading-tight font-semibold text-ink">{t('experience.word')}</h2>
                <p className="t-label mt-3 text-ink-3">{t('experience.count', { n: experiences.length })}</p>
                <p className="t-label mt-6 hidden text-ink-3 lg:block">{t('experience.hint')}</p>
              </Reveal>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <div className="timeline">
              <span className="timeline__rail" aria-hidden="true">
                <motion.span className="timeline__fill" style={{ scaleY: fill }} />
              </span>
              <ol ref={track} className="timeline__list">
              {experiences.map((exp) => {
                const isOpen = open === exp.id
                const panelId = `experience-${exp.id}`
                return (
                  <li key={exp.id} className="timeline__item">
                    <span className={`timeline__dot ${exp.current ? 'timeline__dot--live' : ''}`} aria-hidden="true" />
                    <SpotlightCard tilt={false} className={`timeline__card ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : exp.id)}
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? panelId : undefined}
                        className="grid w-full cursor-pointer grid-cols-1 items-baseline gap-1 p-4 text-left sm:p-5 lg:grid-cols-12 lg:gap-4"
                      >
                        <div className="min-w-0 lg:col-span-7">
                          <h3 className="t-h3 row__title break-words text-ink">{exp.company}</h3>
                          <p className="t-sm mt-1 break-words text-ink-2">{exp.role[lang]}</p>
                        </div>
                        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 lg:col-span-5 lg:justify-end">
                          {exp.current && <span className="badge badge--live t-label">{t('experience.current')}</span>}
                          <span className="t-label text-ink-3">{exp.period[lang]}</span>
                          <span className="t-label text-ink-3">· {exp.location}</span>
                          <span className={`chevron ${isOpen ? 'chevron--open' : ''}`} aria-hidden="true" />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="max-w-[870px] space-y-3 px-4 pb-5 sm:px-5">
                              {exp.bullets.map((bullet, bi) => (
                                <motion.li
                                  key={bi}
                                  className="flex gap-4"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.08 + bi * 0.07 }}
                                >
                                  <span className="t-label shrink-0 pt-1 text-accent">{String(bi + 1).padStart(2, '0')}</span>
                                  <p className="t-sm min-w-0 break-words text-ink-2">{bullet[lang]}</p>
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </SpotlightCard>
                  </li>
                )
              })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
