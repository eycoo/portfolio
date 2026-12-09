import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'framer-motion'
import SectionHeader from '../components/ui/SectionHeader'
import CursorEditedText from '../components/ui/CursorEditedText'
import SpotlightCard from '../components/ui/SpotlightCard'
import Marquee from '../components/ui/Marquee'
import Reveal from '../components/ui/Reveal'
import { skillCategories } from '../data/skills'

const ALL_SKILLS = skillCategories.flatMap((category) => category.skills.map((skill) => ({ skill, color: category.color })))
const HALF = Math.ceil(ALL_SKILLS.length / 2)

export default function Skills({ editText }: { editText: boolean }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language as 'en' | 'id'
  const reduce = useReducedMotion()

  return (
    <section id="skills" className="section">
      <div className="shell">
        <SectionHeader eyebrow={t('skills.eyebrow')} tag={t('skills.tag')} />

        <div className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="t-h1 text-ink">
              <CursorEditedText active={editText} draft={t('skills.heading_draft')} text={t('skills.heading')} />
              <span className="t-label ml-4 align-super text-ink-3">({String(skillCategories.length).padStart(2, '0')})</span>
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="t-lead max-w-[470px] text-ink-2">{t('skills.body')}</p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="skills-marquee" aria-hidden="true">
        <Marquee>
          {ALL_SKILLS.slice(0, HALF).map(({ skill, color }) => (
            <span key={skill} className="marquee-chip" style={{ ['--chip' as string]: color }}>{skill}</span>
          ))}
        </Marquee>
        <Marquee reverse speed={44}>
          {ALL_SKILLS.slice(HALF).map(({ skill, color }) => (
            <span key={skill} className="marquee-chip" style={{ ['--chip' as string]: color }}>{skill}</span>
          ))}
        </Marquee>
      </div>

      <div className="shell">
        <ul className="skill-grid">
          {skillCategories.map((category, i) => (
            <motion.li
              key={category.name.en}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="skill-card" style={{ ['--chip' as string]: category.color }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.35rem] leading-snug font-medium tracking-tight text-ink">{category.name[lang]}</h3>
                  <span className="t-label shrink-0 text-ink-3">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-chip t-label">{skill}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
