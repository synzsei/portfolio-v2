export type Activity = { id: string; repo: string; kind: string; date: string }
export type Github = {
  login: string
  name: string | null
  followers: number
  events: Activity[]
  days: Record<string, number[]>
}
type ApiEvent = { id: string; type: string; repo: { name: string }; created_at: string }

const kinds = ['PushEvent', 'WatchEvent', 'ForkEvent', 'PullRequestEvent']

// GitHub doesn't always return events in date order.
export function recentEvents(list: ApiEvent[]): Activity[] {
  return list
    .filter((e) => kinds.includes(e.type))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 6)
    .map((e) => ({ id: e.id, repo: e.repo.name, kind: e.type, date: e.created_at.slice(0, 10) }))
}

export function summarize(data: Github) {
  const { days } = data
  const dates = Object.keys(days).sort()
  const count = (d: string) => days[d]?.[0] ?? 0
  const sum = (list: string[]) => list.reduce((s, d) => s + count(d), 0)
  let best = 0,
    current = 0,
    bestEnd = ''
  for (const d of dates) {
    // The last day isn't over yet, so an empty one doesn't end the streak.
    if (!count(d) && d === dates.at(-1)) break
    current = count(d) ? current + 1 : 0
    if (current > best) {
      best = current
      bestEnd = d
    }
  }
  return {
    ...data,
    dates,
    first: dates[0],
    last: dates.at(-1)!,
    count,
    sum,
    total: sum(dates),
    active: dates.filter((d) => count(d)).length,
    months: Array.from(new Set(dates.map((d) => d.slice(0, 7)))).slice(-12),
    current,
    best,
    bestStart: dates[dates.indexOf(bestEnd) - best + 1],
    bestEnd,
  }
}
