import { useTranslation } from 'react-i18next'
import CursorEditedText from '../components/ui/CursorEditedText'
import Marquee from '../components/ui/Marquee'
import { skillCategories } from '../data/skills'

const ALL_SKILLS = skillCategories.flatMap((category) => category.skills.map((skill) => ({ skill, color: category.color })))
const HALF = Math.ceil(ALL_SKILLS.length / 2)

export default function Skills({ editText }: { editText: boolean }) {
  const { t } = useTranslation()

  return (
    <section id="skills" className="section">
      <div className="shell">
        <div className="py-6 lg:py-8">
          <h2 className="t-h1 text-ink">
            <CursorEditedText active={editText} draft={t('skills.heading_draft')} text={t('skills.heading')} />
          </h2>
        </div>

        <ul className="sr-only skills-print-list">
          {ALL_SKILLS.map(({ skill }) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>

      <div className="skills-marquee" aria-hidden="true">
        <Marquee speed={56}>
          {ALL_SKILLS.slice(0, HALF).map(({ skill, color }) => (
            <span key={skill} className="marquee-chip" style={{ ['--chip' as string]: color }}>{skill}</span>
          ))}
        </Marquee>
        <Marquee reverse speed={64}>
          {ALL_SKILLS.slice(HALF).map(({ skill, color }) => (
            <span key={skill} className="marquee-chip" style={{ ['--chip' as string]: color }}>{skill}</span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
