import { useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX, FiMaximize2 } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import { projects, featuredCount } from '../projects'
import './ProjectPage.css'

export default function ProjectPage({ project }) {
  const { t } = useTranslation()
  const [current, setCurrent] = useState(0)
  const dialog = useRef(null)
  const copy = t('projects.' + project.slug, { returnObjects: true })
  const { path, screens, name, cover, code, site, tech, team } = project
  const position = projects.indexOf(project)
  const next = projects[(position + 1) % projects.length]
  const change = (delta) => setCurrent((old) => (old + delta + screens.length) % screens.length)
  const open = (index) => {
    setCurrent(index)
    dialog.current.showModal()
  }
  const slide = copy.screens[screens[current]]

  return (
    <article
      className="case"
      style={{ '--accent': project.accent, '--backdrop': 'url("' + path + cover + '.webp")' }}
    >
      <div className="case-hero">
        <div className="wrap">
          <a
            className="text-link back"
            href={position < featuredCount ? '/#projects' : '/?all=1#projects'}
          >
            <FiArrowLeft />
            {t('nav.projects')}
          </a>
          <div className="case-banner">
            <div>
              <p className="category">{copy.kind}</p>
              <h1>{name}</h1>
              <p className="lead">{copy.summary}</p>
              <div className="actions">
                {site && !project.galleryFirst ? (
                  <a className="btn primary" href={site} target="_blank" rel="noreferrer">
                    {t('visit')} <FiArrowUpRight />
                  </a>
                ) : (
                  <a className="btn primary" href="#gallery">
                    {t('screens')} <FiArrowRight />
                  </a>
                )}
                <a className="btn outline" href={code} target="_blank" rel="noreferrer">
                  <FaGithub />
                  {t('code')}
                </a>
                {site && project.galleryFirst && (
                  <a className="text-link" href={site} target="_blank" rel="noreferrer">
                    {t('visit')} <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
            <button
              className="preview"
              onClick={() => open(screens.indexOf(cover))}
              aria-label={t('expand') + ' · ' + name}
            >
              <img src={path + cover + '.webp'} alt={copy.screens[cover][0]} />
              <FiMaximize2 />
            </button>
          </div>
        </div>
      </div>
      <div className="wrap case-body">
        <section className="case-overview">
          <div>
            <h2>{t('contribution')}</h2>
            <p>{copy.role}</p>
            {team && (
              <p>
                <strong>{t('team')} </strong>
                {team.join(' · ')}
              </p>
            )}
          </div>
          <div>
            <h2>{t('tech')}</h2>
            <ul className="tags">
              {tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
        {project.video && (
          <section className="demo">
            <div>
              <p className="category">{t('demo')}</p>
              <h2>{copy.story}</h2>
              <p>{copy.example}</p>
            </div>
            <video
              controls
              playsInline
              preload="none"
              poster={path + cover + '.webp'}
              aria-label={copy.story}
              src={path + 'demo.mp4'}
            />
          </section>
        )}
        <section id="gallery">
          <h2>
            {t('features')}
            <span>.</span>
          </h2>
          <div className="gallery">
            {screens.map((key, i) => {
              const [title, detail] = copy.screens[key]
              return (
                <figure key={key} className={key.startsWith('celular-') ? 'portrait' : ''}>
                  <button
                    onClick={() => open(i)}
                    className="preview"
                    aria-label={t('expand') + ' · ' + title}
                  >
                    <img src={path + key + '.webp'} alt={title} loading="lazy" />
                    <FiMaximize2 />
                  </button>
                  <figcaption>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </section>
        <a className="next" href={next.path}>
          <span>{t('next')}</span>
          <strong>
            {next.name} <FiArrowRight />
          </strong>
        </a>
      </div>
      <dialog
        className="viewer"
        ref={dialog}
        aria-labelledby="slide-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') change(1)
          if (e.key === 'ArrowLeft') change(-1)
        }}
      >
        <div className="viewer-bar">
          <span>
            {name} · {current + 1} / {screens.length}
          </span>
          <button className="icon" aria-label={t('close')} onClick={() => dialog.current.close()}>
            <FiX />
          </button>
        </div>
        <img src={path + screens[current] + '.webp'} alt={slide[0]} />
        <div className="viewer-bar">
          <button className="icon" aria-label={t('prevScreen')} onClick={() => change(-1)}>
            <FiArrowLeft />
          </button>
          <div aria-live="polite">
            <h3 id="slide-title">{slide[0]}</h3>
            <p>{slide[1]}</p>
          </div>
          <button className="icon" aria-label={t('nextScreen')} onClick={() => change(1)}>
            <FiArrowRight />
          </button>
        </div>
      </dialog>
    </article>
  )
}

ProjectPage.propTypes = {
  project: PropTypes.shape({
    galleryFirst: PropTypes.bool,
    slug: PropTypes.string,
    name: PropTypes.string,
    path: PropTypes.string,
    cover: PropTypes.string,
    team: PropTypes.array,
    code: PropTypes.string,
    site: PropTypes.string,
    tech: PropTypes.array,
    screens: PropTypes.array,
    accent: PropTypes.string,
    video: PropTypes.bool,
  }).isRequired,
}
