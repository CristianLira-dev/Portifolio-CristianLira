import { useTranslation } from 'react-i18next'
import { FiArrowUp } from 'react-icons/fi'
import { Socials } from '../Links'
export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer>
      <div className="wrap foot">
        <span>© {new Date().getFullYear()} Cristian Lira</span>
        <Socials />
        <a className="text-link" href="#main">
          {t('top')}
          <FiArrowUp />
        </a>
      </div>
    </footer>
  )
}
