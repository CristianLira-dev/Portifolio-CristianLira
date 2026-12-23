import { readFile, stat } from 'node:fs/promises'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects, featuredCount, resolveProject } from '../src/projects.js'

test('os destaques aparecem primeiro e cada projeto tem sua própria rota e repositório', () => {
  assert.deepEqual(
    projects.slice(0, featuredCount).map((p) => p.slug),
    ['aura-finance', 'lembrai', 'adote-patas'],
  )
  for (const key of ['slug', 'code', 'path']) {
    assert.equal(new Set(projects.map((p) => p[key])).size, projects.length)
  }
  for (const project of projects) {
    assert.equal(resolveProject(project.path), project)
    assert.equal(resolveProject(project.path.slice(0, -1)), project)
    assert.equal(resolveProject(project.path + 'index.html'), project)
    assert.equal(new URL(project.code).hostname, 'github.com')
    if (project.site) assert.equal(new URL(project.site).protocol, 'https:')
  }
  assert.equal(resolveProject('/'), undefined)
  assert.equal(resolveProject('/projetos/desconhecido/'), undefined)
})

test('cada capa, imagem, vídeo e arquivo para download existe', async () => {
  const assets = [
    '/Cristian-Lira.pdf',
    '/media/portfolio.jpg',
    '/media/cristian.webp',
    '/media/logo.png',
    '/media/onda.splinecode',
    '/media/onda.webp',
    '/media/retrato.webp',
  ]
  for (const p of projects) {
    assert.ok(p.screens.includes(p.cover))
    assert.equal(new Set(p.screens).size, p.screens.length)
    for (const screen of p.screens) assets.push(p.path + screen + '.webp')
    if (p.video) assets.push(p.path + 'demo.mp4')
  }
  for (const file of assets) assert.ok((await stat('public' + file)).size > 0, file)
})

for (const language of ['pt', 'en', 'es']) {
  test(language + ' – todos os projetos, textos e legendas estão disponíveis', async () => {
    const { projects: copy } = JSON.parse(
      await readFile('src/i18n/locales/' + language + '/translation.json', 'utf8'),
    )
    assert.deepEqual(Object.keys(copy).sort(), projects.map((p) => p.slug).sort())
    for (const p of projects) {
      const entry = copy[p.slug]
      const fields = ['kind', 'summary', 'role']
      if (p.video) fields.push('story', 'example')
      for (const key of fields) assert.ok(entry[key]?.trim(), p.slug + '.' + key)
      assert.deepEqual(Object.keys(entry.screens).sort(), [...p.screens].sort())
      for (const screen of p.screens) {
        const [title, description] = entry.screens[screen]
        assert.ok(title?.trim() && description?.trim(), p.slug + '.' + screen)
      }
    }
  })
}
