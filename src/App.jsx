import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './i18n'
import { resolveProject } from './projects'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Hero from './components/SectionHero/SectionHero'
import Projects from './components/SectionProjetos/SectionProjetos'
import About from './components/SectionSobre/SectionSobre'
import Skills from './components/SectionHabilidades/SectionHabilidades'
import Contact from './components/SectionContato/SectionContato'
import ProjectPage from './components/ProjectPage'

const project = resolveProject(location.pathname)
const home = ['/', '/index.html'].includes(location.pathname)

export default function App() {
  const { t, i18n } = useTranslation()
  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage === 'pt' ? 'pt-BR' : i18n.resolvedLanguage
    document.title = project ? project.name + ' | Cristian Lira' : t('metaTitle')
    const description = project ? t('projects.' + project.slug + '.summary') : t('intro')
    document.querySelector('meta[name="description"]').content = description
    document.querySelector('meta[property="og:description"]').content = description
    document.querySelector('meta[property="og:title"]').content = document.title
  }, [t, i18n.resolvedLanguage])

  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        {t('skip')}
      </a>
      <Header />
      <main id="main">
        {home ? (
          <>
            <Hero />
            <Projects />
            <About />
            <Skills />
            <Contact />
          </>
        ) : project ? (
          <ProjectPage project={project} />
        ) : (
          <div className="wrap missing">
            <h1>{t('missing')}</h1>
            <a href="/">{t('nav.home')}</a>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
