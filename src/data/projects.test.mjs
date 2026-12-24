import assert from 'node:assert/strict'
import test from 'node:test'
import { mergeProjects } from './projects.ts'

const repo = (name, day, extra = {}) => ({
  name,
  html_url: 'https://github.com/synzsei/' + name,
  description: null,
  homepage: null,
  language: null,
  topics: [],
  fork: false,
  created_at: '2026-12-' + day + 'T00:00:00Z',
  ...extra,
})
const entry = (id, extra) => ({ id, name: id, title: id, tools: [], description: 'Written', ...extra })
const written = [entry('older'), entry('hub', { repo: 'synz-hub' })]

test('new repositories come first and earlier work stays last', () => {
  const list = mergeProjects(written, [repo('synz-hub', 23), repo('brand-new_app', 30)])
  assert.deepEqual(
    list.map((p) => p.id),
    ['repo-brand-new_app', 'hub', 'older'],
  )
  assert.equal(list[0].name, 'Brand New App')
  assert.equal(list[1].description, 'Written')
})

test('forks, this site and repositories that are no longer public are left out', () => {
  const list = mergeProjects(written, [repo('portfolio-v2', 24), repo('copied', 25, { fork: true })])
  assert.deepEqual(
    list.map((p) => p.id),
    ['older'],
  )
})

test('GitHub details fill a new entry and unsafe links are dropped', () => {
  const [a, b] = mergeProjects(
    [],
    [
      repo('a', 26, {
        description: 'Hello',
        language: 'TypeScript',
        topics: ['nextjs', 'unknown'],
        homepage: 'https://a.example',
      }),
      repo('b', 25, { homepage: 'javascript:alert(1)' }),
    ],
  )
  assert.deepEqual(a.tools, ['TypeScript', 'Next.js'])
  assert.equal(a.description, 'Hello')
  assert.equal(a.url, 'https://a.example')
  assert.equal(b.url, undefined)
})
