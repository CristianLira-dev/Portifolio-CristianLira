import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiArrowUpRight, FiChevronDown, FiGlobe, FiMenu, FiX } from 'react-icons/fi'

const languages = { pt: 'Português', en: 'English', es: 'Español' }

export default function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(null)
  const [active, setActive] = useState(location.pathname.startsWith('/projetos/') ? 'projects' : 'home')
  const header = useRef(null)
  const menuButton = useRef(null)
  const langButton = useRef(null)

  useEffect(() => {
    const element = header.current
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--header', element.offsetHeight + 'px')
    })
    observer.observe(element)
    const outside = (event) => {
      if (!element.contains(event.target)) setOpen(null)
    }
    const scroll = () => {
      const current = [...document.querySelectorAll('main > section[id]')]
        .filter((node) => node.getBoundingClientRect().top <= element.offsetHeight + 75)
        .pop()
      if (!current) return
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'contact' : current.id)
    }
    scroll()
    document.addEventListener('pointerdown', outside)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      observer.disconnect()
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('scroll', scroll)
    }
  }, [])

  const close = () => {
    if (open) (open === 'lang' ? langButton : menuButton).current.focus()
    setOpen(null)
  }

  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape') close()
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null)
      }}
    >
      <div className="wrap bar">
        <a href="/#home" className="brand" onClick={() => setOpen(null)}>
          <img src="/media/logo.png" width="39" height="36" alt="" />
          Cristian Lira
        </a>
        <button
          className="icon mobile-toggle"
          aria-controls="navigation"
          aria-expanded={open === 'menu'}
          aria-label={t('menu')}
          ref={menuButton}
          onClick={() => setOpen(open === 'menu' ? null : 'menu')}
        >
          {open === 'menu' ? <FiX /> : <FiMenu />}
        </button>
        <nav id="navigation" className={open === 'menu' ? 'expanded' : ''} aria-label={t('menu')}>
          {['home', 'projects', 'about', 'skills', 'contact'].map((id) => (
            <a
              key={id}
              href={(location.pathname === '/' ? '#' : '/#') + id}
              aria-current={id === active ? 'location' : undefined}
              onClick={() => setOpen(null)}
            >
              {t('nav.' + id)}
              {id === 'contact' && <FiArrowUpRight />}
            </a>
          ))}
        </nav>
        <div className="locale">
          <button
            ref={langButton}
            className="locale-button"
            aria-label={
              i18n.resolvedLanguage.toUpperCase() +
              ' · ' +
              t('language') +
              ' · ' +
              languages[i18n.resolvedLanguage]
            }
            aria-expanded={open === 'lang'}
            aria-controls="language-options"
            onClick={() => setOpen(open === 'lang' ? null : 'lang')}
          >
            <FiGlobe />
            {i18n.resolvedLanguage.toUpperCase()} <FiChevronDown />
          </button>
          <div id="language-options" hidden={open !== 'lang'}>
            {Object.entries(languages).map(([lang, name]) => (
              <button
                key={lang}
                lang={lang}
                aria-pressed={i18n.resolvedLanguage === lang}
                onClick={() => {
                  i18n.changeLanguage(lang)
                  close()
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
