import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeader from '../components/ui/SectionHeader'
import CursorEditedText from '../components/ui/CursorEditedText'
import { projects } from '../data/projects'

const ALL = '__all__'
const TAGS = Array.from(new Set(projects.flatMap((project) => project.tags))).sort()

export default function Projects({ editText }: { editText: boolean }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'en' | 'id'
  const [activeTag, setActiveTag] = useState(ALL)
  const [open, setOpen] = useState<string | null>(null)

  const filtered =
    activeTag === ALL ? projects : projects.filter((p) => p.tags.includes(activeTag))

  return (
    <section id="projects" className="section">
      <div className="shell">
        <SectionHeader
          eyebrow={t('projects.eyebrow')}
          tag={t('projects.tag')}
        />

        <div className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-10">
          <div className="min-w-0 lg:col-span-6">
              <h2 className="t-h1 text-ink">
                <CursorEditedText active={editText} draft={t('projects.heading_draft')} text={t('projects.heading')} />
                <span className="t-label ml-4 align-super text-ink-3">
                  ({String(projects.length).padStart(2, '0')})
                </span>
              </h2>
          </div>

          <div className="min-w-0 lg:col-span-6">
              <p className="t-lead max-w-[470px] text-ink-2">{t('projects.body')}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pb-5">
          <label htmlFor="project-filter" className="t-label text-ink-2">
            {t('projects.filter_label')}
          </label>
          <select
            id="project-filter"
            className="project-filter t-label"
            value={activeTag}
            onChange={(event) => {
              setActiveTag(event.target.value)
              setOpen(null)
            }}
          >
            <option value={ALL}>{t('projects.filter_all')}</option>
            {TAGS.map((tag) => <option key={tag}>{tag}</option>)}
          </select>
        </div>

        <ul className="project-index">
            {filtered.map((project, i) => {
              const isOpen = open === project.id
              return (
                <li key={project.id} className="hair row">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : project.id)}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? `project-${project.id}` : undefined}
                    className="grid w-full cursor-pointer grid-cols-1 items-baseline gap-2 py-4 text-left lg:grid-cols-12 lg:gap-6 lg:py-5"
                  >
                    <div className="min-w-0 lg:col-span-9">
                      <p className="t-label mb-1.5 text-ink-3">
                        {project.year}
                        <span className="mx-2 opacity-40">/</span>
                        {project.tags[0]}
                        {project.award && (
                          <>
                            <span className="mx-2 opacity-40">/</span>
                            <span className="text-ink-2">{project.award}</span>
                          </>
                        )}
                      </p>
                      <h3 className="t-h3 row__title break-words text-ink-2">{project.title}</h3>
                    </div>

                    <div className="flex items-baseline justify-between gap-6 lg:col-span-3 lg:justify-end">
                      <span className="t-label text-ink-3">
                        {isOpen ? t('projects.close') : t('projects.detail')}
                      </span>
                      <span className="t-label text-ink-3">
                        ({String(i + 1).padStart(2, '0')})
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`project-${project.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:gap-6">
                          <div className="min-w-0 lg:col-span-9">
                            <ul className="max-w-[870px] space-y-4">
                              {project.bullets.map((bullet, bi) => (
                                <li key={bi} className="flex gap-4">
                                  <span className="t-label shrink-0 pt-1.5 text-ink-3">
                                    {String(bi + 1).padStart(2, '0')}
                                  </span>
                                  <p className="t-sm min-w-0 break-words text-ink-2">{bullet[lang]}</p>
                                </li>
                              ))}
                            </ul>

                            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                              {project.tags.map((tag) => (
                                <li key={tag} className="t-label text-ink-3">
                                  {tag}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="min-w-0 lg:col-span-3">
                            {project.links.github || project.links.demo || project.links.paper ? (
                              <ul className="space-y-3 lg:text-right">
                                {project.links.github && (
                                  <li>
                                    <a
                                      href={project.links.github}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="t-sm inline-flex min-h-11 items-center text-ink-2 transition-colors duration-500 hover:text-ink"
                                    >
                                      {t('projects.view_github')}
                                    </a>
                                  </li>
                                )}
                                {project.links.demo && (
                                  <li>
                                    <a
                                      href={project.links.demo}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="t-sm inline-flex min-h-11 items-center text-ink-2 transition-colors duration-500 hover:text-ink"
                                    >
                                      {t('projects.view_demo')}
                                    </a>
                                  </li>
                                )}
                                {project.links.paper && (
                                  <li>
                                    <a
                                      href={project.links.paper}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="t-sm inline-flex min-h-11 items-center text-ink-2 transition-colors duration-500 hover:text-ink"
                                    >
                                      {t('projects.view_paper')}
                                    </a>
                                  </li>
                                )}
                              </ul>
                            ) : (
                              <p className="t-label text-ink-3 lg:text-right">
                                {t('projects.no_link')}
                              </p>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
        </ul>
      </div>
    </section>
  )
}
