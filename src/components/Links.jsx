import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { FiDownload } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

export function Socials() {
  return (
    <div className="socials">
      <a href="https://github.com/CristianLira-dev" target="_blank" rel="noreferrer" aria-label="GitHub">
        <FaGithub />
      </a>
      <a
        href="https://www.linkedin.com/in/cristian-albertino-de-lira-filho-280b52385/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin />
      </a>
      <a href="https://wa.me/5513996873783" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <FaWhatsapp />
      </a>
    </div>
  )
}

export function Resume() {
  const { t } = useTranslation()
  return (
    <a download="Cristian-Lira.pdf" className="btn outline" href="/Cristian-Lira.pdf">
      {t('cv')} <FiDownload />
    </a>
  )
}
