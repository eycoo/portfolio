import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa6'
import { ArrowUpRight, Trophy } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import CursorEditedText from '../components/ui/CursorEditedText'
import SpotlightCard from '../components/ui/SpotlightCard'
import ProjectVisual from '../components/ui/ProjectVisual'
import Reveal from '../components/ui/Reveal'
import { projects } from '../data/projects'

const ALL = '__all__'
const TAG_COUNTS = projects
  .flatMap((project) => project.tags)
  .reduce<Record<string, number>>((counts, tag) => ({ ...counts, [tag]: (counts[tag] ?? 0) + 1 }), {})
// Only topics shared by two or more projects become filters; one-off tags stay on the cards.
const TOPICS = Object.entries(TAG_COUNTS)
  .filter(([, n]) => n > 1)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([tag]) => tag)

export default function Projects({ editText }: { editText: boolean }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'en' | 'id'
  const reduce = useReducedMotion()
  const [activeTag, setActiveTag] = useState(ALL)
  const [open, setOpen] = useState<string | null>(null)

  const filtered = activeTag === ALL ? projects : projects.filter((p) => p.tags.includes(activeTag))

  return (
    <section id="projects" className="section">
      <div className="shell">
        <SectionHeader eyebrow={t('projects.eyebrow')} tag={t('projects.tag')} />

        <div className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-10">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="t-h1 text-ink">
              <CursorEditedText active={editText} draft={t('projects.heading_draft')} text={t('projects.heading')} />
              <span className="t-label ml-4 align-super text-ink-3">({String(filtered.length).padStart(2, '0')})</span>
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="t-lead max-w-[470px] text-ink-2">{t('projects.body')}</p>
            </Reveal>
          </div>
        </div>

        <LayoutGroup>
          <div className="chips pb-6" role="group" aria-label={t('projects.filter_label')}>
            {[ALL, ...TOPICS].map((tag) => {
              const selected = activeTag === tag
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selected}
                  className={`chip t-label ${selected ? 'chip--on' : ''}`}
                  onClick={() => {
                    setActiveTag(tag)
                    setOpen(null)
                  }}
                >
                  {selected && <motion.span layoutId="chip-pill" className="chip__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span className="relative">{tag === ALL ? t('projects.filter_all') : tag}</span>
                </button>
              )
            })}
          </div>

          <motion.ul layout={!reduce} className="project-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((project, i) => {
                const isOpen = open === project.id
                const panelId = `project-${project.id}`
                return (
                  <motion.li
                    key={project.id}
                    layout={!reduce}
                    initial={{ opacity: 0, scale: 0.94, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, delay: Math.min(i, 6) * 0.03, ease: [0.22, 1, 0.36, 1] }}
                    className={project.award ? 'project-grid__wide' : undefined}
                  >
                    <SpotlightCard as="article" className={`project-card ${project.award ? 'project-card--award' : ''}`} aria-labelledby={`${panelId}-title`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="t-label text-ink-3">
                          {project.year}
                          <span className="mx-2 opacity-40">/</span>
                          {project.tags[0]}
                        </p>
                        {project.award && (
                          <span className="badge badge--gold t-label">
                            <Trophy aria-hidden="true" size={13} /> {project.award}
                          </span>
                        )}
                      </div>

                      <h3 id={`${panelId}-title`} className="t-h3 row__title mt-2.5 text-ink">{project.title}</h3>

                      <ProjectVisual projectId={project.id} lang={lang} />

                      <p className="t-sm mt-3 text-ink-2">{project.summary[lang]}</p>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 space-y-3 border-t border-line pt-4">
                              {project.bullets.map((bullet, bi) => (
                                <li key={bi} className="flex gap-3">
                                  <span className="t-label shrink-0 pt-1 text-accent">{String(bi + 1).padStart(2, '0')}</span>
                                  <p className="t-sm min-w-0 text-ink-2">{bullet[lang]}</p>
                                </li>
                              ))}
                            </ul>
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {project.tags.map((tag) => (
                                <li key={tag} className="tag t-label">{tag}</li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="project-card__foot">
                        {project.bullets.length > 0 ? (
                          <button
                            type="button"
                            className="link-btn t-label"
                            aria-expanded={isOpen}
                            aria-controls={isOpen ? panelId : undefined}
                            onClick={() => setOpen(isOpen ? null : project.id)}
                          >
                            {isOpen ? t('projects.close') : t('projects.detail')}
                            <span className={`chevron ${isOpen ? 'chevron--open' : ''}`} aria-hidden="true" />
                          </button>
                        ) : <span />}

                        <div className="flex items-center gap-1">
                          {project.links.github && (
                            <a className="icon-link" href={project.links.github} target="_blank" rel="noreferrer" aria-label={`${t('projects.view_github')}: ${project.title}`} title={t('projects.view_github')}>
                              <FaGithub aria-hidden="true" size={18} />
                            </a>
                          )}
                          {project.links.demo && (
                            <a className="icon-link" href={project.links.demo} target="_blank" rel="noreferrer" aria-label={`${t('projects.view_demo')}: ${project.title}`} title={t('projects.view_demo')}>
                              <ArrowUpRight aria-hidden="true" size={18} />
                            </a>
                          )}
                          {project.links.paper && (
                            <a className="icon-link t-label" href={project.links.paper} target="_blank" rel="noreferrer" aria-label={`${t('projects.view_paper')}: ${project.title}`}>
                              PDF
                            </a>
                          )}
                          {!project.links.github && !project.links.demo && !project.links.paper && (
                            <span className="t-label text-ink-3">{t('projects.no_link')}</span>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  )
}
