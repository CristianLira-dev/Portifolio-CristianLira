import { writeFile, readFile, mkdir } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { projects } from '../src/projects.js'

// Static entry points also work on hosts without SPA rewrite rules.
const env = loadEnv('production', process.cwd())
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const origin = (env.VITE_SITE_URL || (host ? 'https://' + host : '')).replace(/\/$/, '')
const base = await readFile('dist/index.html', 'utf8')
const pt = JSON.parse(await readFile('src/i18n/locales/pt/translation.json', 'utf8'))
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

for (const project of [null, ...projects]) {
  const path = project?.path ?? '/'
  const title = escape(project ? project.name + ' | Cristian Lira' : pt.metaTitle)
  const summary = escape(project ? pt.projects[project.slug].summary : pt.intro)
  const image = project ? path + project.cover + '.webp' : '/media/portfolio.jpg'
  let page = base
    .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/(property="og:title" content=")[^"]*/, '$1' + title)
    .replace(/((?:name="description"|property="og:description") content=")[^"]*/g, '$1' + summary)
    .replace(/(property="og:image" content=")[^"]*/, '$1' + origin + image)
  if (origin) {
    const url = escape(origin + path)
    page = page.replace(
      '</head>',
      '<link rel="canonical" href="' +
        url +
        '" />\n    <meta property="og:url" content="' +
        url +
        '" />\n  </head>',
    )
  }
  await mkdir('dist' + path, { recursive: true })
  await writeFile('dist' + path + 'index.html', page)
}
