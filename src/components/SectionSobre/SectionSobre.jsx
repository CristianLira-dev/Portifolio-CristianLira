import { useTranslation } from 'react-i18next'
import { Resume } from '../Links'
export default function About() {
  const { t } = useTranslation()
  return (
    <section id="about" className="block about">
      <div className="wrap bio">
        <div className="portrait-frame">
          <img src="/media/retrato.webp" width="560" height="649" loading="lazy" alt="Cristian Lira" />
        </div>
        <div>
          <p className="category">Praia Grande, SP · {t('country')}</p>
          <h2>
            {t('aboutTitle')}
            <span>.</span>
          </h2>
          <p>{t('bio')}</p>
          <p>{t('experience')}</p>
          <Resume />
        </div>
      </div>
    </section>
  )
}
