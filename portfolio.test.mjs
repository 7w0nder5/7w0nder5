import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const sources = JSON.parse(read('sources.json'))
const code = read('catalog.js')
const {projects, experimentUrl} = runInNewContext(code + '\n;({projects, experimentUrl})')
const site = 'https://7w0nder5.github.io/7w0nder5/'

test('every catalog entry refers to one archived revision and its own bundled files', () => {
  assert.equal(projects.length, 20)
  assert.deepEqual(new Set(projects.map(p => p.repo)), new Set(Object.keys(sources)))
  assert.deepEqual(new Set(projects.map(p => p.id)), new Set(Array.from({length:20}, (_,i) => i+1)))
  for (const p of projects) {
    const {files, commit} = sources[p.repo]
    assert.match(commit, /^[0-9a-f]{40}$/)
    if (p.local) assert.ok(Object.hasOwn(files, p.local), p.local)
    if (!p.experiments) continue
    const slugs = new Set(p.experiments.map(e => e[0]))
    assert.equal(slugs.size, p.experiments.length)
    if (p.probe) assert.ok(slugs.has(p.probe))
    for (const [slug, zh, en] of p.experiments) {
      assert.ok(zh && en)
      for (const query of ['', '?lang=en']) {
        const local = experimentUrl(p, slug, query, false)
        const online = new URL(experimentUrl(p, slug, query, true))
        assert.equal(online.origin, new URL(site).origin)
        assert.equal(online.search, query)
        assert.equal(new URL(local, site).search, query)
        if (slug === 'comparison') {
          assert.ok(p.comparison)
          assert.equal(online.hash, '#comparison-' + String(p.id).padStart(3, '0'))
          assert.equal(local, 'index.html' + query + online.hash)
        } else {
          const [path] = local.split(/[?#]/)
          assert.ok(Object.hasOwn(files, path), local)
          assert.equal(online.hash, p.pages?.[slug] ? '' : '#' + slug)
          if (p.pages?.[slug]) assert.equal(online.href, site + local)
        }
      }
    }
  }
})

test('the three static entry points match the local experiments', () => {
  const demos = [...read('index.html').matchAll(/data-demo="([0-9]+)" href="([^"]+)"/g)]
  assert.equal(demos.length,3)
  for (const [,id,url] of demos) {
    const project = projects.find(p => p.id === Number(id))
    assert.equal(url, experimentUrl(project,project.probe,'',false))
  }
})

test('all comparison choices carry a value for every displayed row', () => {
  const cards = projects.filter(p => p.comparison)
  assert.equal(cards.length, 5)
  for (const {comparison: c} of cards) {
    assert.ok(c.rows.length && c.values.length >= 2)
    for (const [label, ...stats] of c.values) {
      assert.equal(label.length, 2)
      assert.equal(stats.length, c.rows.length)
      assert.ok(stats.every(x => x !== '' && x != null))
    }
  }
})

for (const query of ['', '?lang=en']) {
  test('render project sheet and check all five experiment links ' + query, () => {
    const urls = []
    const sections = []
    function element() {
      return {
        append(){}, insertRow: element, createCaption: element,
        set href(url) { this.address = url; if (url.startsWith('https://')) urls.push(url) },
        get href() { return this.address || '' }
      }
    }
    const document = {
      documentElement: {}, createElement: element,
      getElementById(id) {
        return id === 'studies' ? {append: section => sections.push(section)} : element()
      }
    }
    const studies = runInNewContext(code + '\n;' + read('projects.js') + '\n;studies',
      {document, location: {search: query}, URLSearchParams})
    assert.equal(sections.length, 5)
    assert.deepEqual(new Set(studies.map(x => x.id)), new Set([16,17,18,19,20]))
    for (const study of studies) {
      const p = projects.find(p => p.id === study.id)
      assert.ok(p.experiments.some(([slug]) => slug === study.lab))
      assert.ok(urls.includes(experimentUrl(p, study.lab, query, true)))
    }
    assert.ok(urls.includes(site + 'labs/020-uniform.html' + query))
    assert.ok(urls.includes(site + 'labs/019-telemetry.html' + query))
  })
}
