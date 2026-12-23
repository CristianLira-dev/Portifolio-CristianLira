import { useRef, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiArrowDown, FiPause, FiPlay } from 'react-icons/fi'
import { Resume, Socials } from '../Links'

function Wave() {
  const { t } = useTranslation()
  const canvas = useRef(null)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const node = canvas.current
    const query = matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 900px)')
    let app,
      timer,
      version = 0,
      visible = false
    const dispose = () => {
      version++
      clearTimeout(timer)
      app?.dispose()
      app = null
      setReady(false)
    }
    async function load(id) {
      try {
        const { Application } = await import('@splinetool/runtime')
        if (version !== id) return
        app = new Application(node)
        await app.load('/media/onda.splinecode')
        if (version === id) setReady(true)
      } catch {
        if (version === id) dispose()
      }
    }
    const update = () => {
      dispose()
      if (visible && query.matches && !navigator.connection?.saveData && !paused && !document.hidden) {
        const id = version
        timer = setTimeout(() => load(id), 1100)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(node)
    query.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      query.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
      dispose()
    }
  }, [paused])

  return (
    <>
      <div className="wave" aria-hidden="true">
        <canvas ref={canvas} className={ready ? 'ready' : ''} />
      </div>
      {(paused || ready) && (
        <button
          className="icon motion"
          onClick={() => setPaused(!paused)}
          aria-label={t(paused ? 'play' : 'pause')}
        >
          {paused ? <FiPlay /> : <FiPause />}
        </button>
      )}
    </>
  )
}

export default function Hero() {
  const { t } = useTranslation()
  return (
    <section id="home" className="hero">
      <Wave />
      <div className="wrap hero-inner">
        <div className="intro">
          <p className="signature">
            <span>&lt;</span> Cristian Lira <span>/&gt;</span>
          </p>
          <h1>
            {t('headline1')} <span>{t('headline2')}.</span>
          </h1>
          <p className="lead">{t('intro')}</p>
          <div className="actions">
            <a href="#projects" className="btn primary">
              {t('seeProjects')} <FiArrowDown />
            </a>
            <Resume />
          </div>
          <Socials />
        </div>
        <img className="hero-photo" width="800" height="1328" src="/media/cristian.webp" alt="" />
      </div>
    </section>
  )
}
