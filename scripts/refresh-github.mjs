// Run with Node 24 to refresh the saved copy the site falls back to when GitHub can't be reached.
import { writeFile } from 'node:fs/promises'
import { contributions, get, user } from '../server/github.ts'
import { recentEvents } from '../src/data/github.ts'

const api = 'https://api.github.com/users/' + user
const [days, account, activity, list] = await Promise.all([
  contributions(),
  get(api),
  get(api + '/events/public?per_page=100'),
  get(api + '/repos?sort=created&per_page=100'),
])
const { followers, login, name } = JSON.parse(account)
const events = recentEvents(JSON.parse(activity))
await writeFile(
  new URL('../src/bento/bento-data.json', import.meta.url),
  JSON.stringify({ login, name, followers, events, days }, null, 1) + '\n',
)
// The project list to show when a visitor's browser can't reach GitHub.
const saved = JSON.parse(list).map((r) => ({
  name: r.name,
  html_url: r.html_url,
  description: r.description,
  homepage: r.homepage,
  language: r.language,
  topics: r.topics,
  fork: r.fork,
  created_at: r.created_at,
}))
await writeFile(
  new URL('../src/data/repos.json', import.meta.url),
  JSON.stringify(saved, null, 2) + '\n',
)
console.log(login, Object.keys(days).at(-1), Object.values(days).reduce((s, [n]) => s + n, 0))
