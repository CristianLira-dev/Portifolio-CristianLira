import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiArrowUpRight, FiPlus, FiMinus } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import { projects, featuredCount } from '../../projects'

export default function Projects() {
  const { t } = useTranslation()
  const [all, setAll] = useState(new URLSearchParams(location.search).get('all') === '1')
  const extra = useRef(null)
  function toggle() {
    setAll(!all)
    const url = new URL(location.href)
    if (all) url.searchParams.delete('all')
    else url.searchParams.set('all', '1')
    history.replaceState(null, '', url)
    if (!all) requestAnimationFrame(() => extra.current?.focus())
    else document.getElementById('projects').scrollIntoView()
  }
  return (
    <section className="wrap block projects" id="projects">
      <div className="section-heading">
        <h2>
          {t('nav.projects')}
          <span>.</span>
        </h2>
        <a
          className="text-link"
          href="https://github.com/CristianLira-dev"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <FiArrowUpRight />
        </a>
      </div>
      <div id="catalog" className="catalog">
        {projects.slice(0, all ? projects.length : featuredCount).map((p, index) => (
          <article key={p.slug} style={{ '--accent': p.accent }} className="project">
            <div className="project-art">
              <img src={p.path + p.cover + '.webp'} loading="lazy" alt="" />
            </div>
            <div className="project-info">
              <p className="category">{t('projects.' + p.slug + '.kind')}</p>
              <h3>{p.name}</h3>
              <p>{t('projects.' + p.slug + '.summary')}</p>
              <div className="actions">
                <a
                  className="btn primary"
                  href={p.path}
                  ref={index === featuredCount ? extra : null}
                  aria-label={t('view') + ' · ' + p.name}
                >
                  {t('view')} <FiArrowUpRight />
                </a>
                <a
                  className="text-link"
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('code') + ' · ' + p.name}
                >
                  <FaGithub />
                  {t('code')}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      {projects.length > featuredCount && (
        <button className="btn outline more" aria-expanded={all} aria-controls="catalog" onClick={toggle}>
          {all ? t('less') : t('more')}
          {all ? <FiMinus /> : <FiPlus />}
        </button>
      )}
    </section>
  )
}
