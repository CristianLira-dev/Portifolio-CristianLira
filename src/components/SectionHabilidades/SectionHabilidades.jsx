import { useTranslation } from 'react-i18next'
import { FiCode, FiLayers, FiDatabase } from 'react-icons/fi'

const areas = [
  [FiCode, 'Front-end', 'React · Vue · Nuxt · JavaScript'],
  [FiLayers, 'UI & UX', 'Figma · CSS · Sass · Bootstrap'],
  [FiDatabase, 'Back-end', 'Node.js · PHP · MySQL · Supabase'],
]

export default function Skills() {
  const { t } = useTranslation()
  return (
    <section id="skills" className="wrap block">
      <h2>
        {t('nav.skills')}
        <span>.</span>
      </h2>
      <div className="skills">
        {areas.map(([Icon, title, tools], i) => (
          <div key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{t('areas.' + i)}</p>
            <strong>{tools}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}
