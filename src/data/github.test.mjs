import assert from 'node:assert/strict'
import test from 'node:test'
import { parseCalendar } from '../../server/github.ts'
import { recentEvents, summarize } from './github.ts'

const date = (n) => new Date(Date.UTC(2026, 0, 1 + n)).toISOString().slice(0, 10)
const page = (counts, total) =>
  '<h2>' + total + '\n contributions\n in the last year</h2>' +
  counts
    .map(
      (n, i) =>
        `<td data-date="${date(i)}" id="d${i}" data-level="${n ? 1 : 0}" class="x"></td>\n` +
        `<tool-tip for="d${i}">${n || 'No'} contributions on a day.</tool-tip>`,
    )
    .join('')
const stats = (counts) =>
  summarize({
    login: 'synzsei',
    name: null,
    followers: 0,
    events: [],
    days: Object.fromEntries(counts.map((n, i) => [date(i), [n, n ? 1 : 0]])),
  })

test('the calendar is read only when it matches the total GitHub shows', () => {
  const counts = Array.from({ length: 365 }, (_, i) => (i === 364 ? 12 : 0))
  assert.deepEqual(parseCalendar(page(counts, 12))[date(364)], [12, 1])
  assert.throws(() => parseCalendar(page(counts, 13)))
  assert.throws(() => parseCalendar('<html></html>'))
})

test('an empty last day keeps the streak and an earlier gap ends it', () => {
  const open = stats([0, 2, 3, 0])
  assert.equal(open.current, 2)
  assert.equal(open.total, 5)
  assert.deepEqual([open.best, open.bestStart, open.bestEnd], [2, date(1), date(2)])
  assert.equal(stats([2, 3, 0, 0]).current, 0)
  assert.equal(stats([2, 0, 1]).current, 1)
})

test('notifications are the six newest supported events', () => {
  const event = (day, type = 'PushEvent') => ({
    id: String(day),
    type,
    repo: { name: 'synzsei/a' },
    created_at: '2026-12-' + String(day).padStart(2, '0') + 'T00:00:00Z',
  })
  const list = recentEvents([3, 9, 1, 8, 5, 7, 6].map((d) => event(d)).concat(event(20, 'IssuesEvent')))
  assert.deepEqual(
    list.map((e) => e.id),
    ['9', '8', '7', '6', '5', '3'],
  )
})
