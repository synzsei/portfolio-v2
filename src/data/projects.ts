export type Project = {
  id: string
  name: string
  // Shorter name for the homepage tiles.
  title: string
  category: string
  art: string
  color: string
  description: string
  tools: string[]
  url?: string
  repoUrl?: string
  // Name of the public repository on the portfolio's GitHub account.
  repo?: string
}
export type Repo = {
  name: string
  html_url: string
  description: string | null
  homepage: string | null
  language: string | null
  topics?: string[]
  fork: boolean
  created_at: string
}

// This site and GitHub's special repositories aren't projects.
const hidden = new Set(['portfolio-v2', 'synzsei', '.github'])
const colors = ['#7760ed', '#1fa7a0', '#e0833a', '#d65bb0', '#4d7cf3', '#7cbd40', '#ff6368']
const topics: Record<string, string> = {
  react: 'React',
  nextjs: 'Next.js',
  'react-native': 'React Native',
  expo: 'Expo',
  nodejs: 'Node.js',
  hono: 'Hono',
  tailwindcss: 'Tailwind CSS',
  postgresql: 'PostgreSQL',
  mongodb: 'MongoDB',
  wordpress: 'WordPress',
  shopify: 'Shopify',
}

function site(homepage: string | null) {
  return homepage && /^https?:\/\//i.test(homepage) ? homepage : undefined
}

function fromRepo(repo: Repo): Project {
  const name = repo.name
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
  const hash = Array.from(repo.name).reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7)
  const tools = [repo.language, ...(repo.topics ?? []).map((t) => topics[t])].filter(
    (t): t is string => !!t,
  )
  return {
    id: 'repo-' + repo.name,
    name,
    title: name,
    category: repo.language ? repo.language + ' project' : 'New project',
    art: '/art/repo.svg',
    color: colors[hash % colors.length],
    description: repo.description || 'A new project. The source code is on GitHub.',
    tools: [...new Set(tools)].slice(0, 5),
    url: site(repo.homepage),
    repoUrl: repo.html_url,
    repo: repo.name,
  }
}

// Public repositories come first, newest to oldest, then the earlier work that isn't on the
// account. Written copy wins over GitHub's fields for repositories that have an entry.
export function mergeProjects(written: Project[], repos: Repo[]): Project[] {
  const synced = repos
    .filter((r) => !r.fork && !hidden.has(r.name.toLowerCase()))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map((r) => {
      const entry = written.find((p) => p.repo === r.name)
      return entry ? { ...entry, url: entry.url ?? site(r.homepage) } : fromRepo(r)
    })
  return [...synced, ...written.filter((p) => !p.repo)]
}
