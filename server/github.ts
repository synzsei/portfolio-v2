export const user = 'synzsei'

export async function get(url: string) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'synz-portfolio' },
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(url + ' returned ' + response.status)
  return response.text()
}

// Each day maps to its contribution count and GitHub's color level.
export function parseCalendar(html: string) {
  const days: Record<string, number[]> = {}
  for (const [, date, level, n] of html.matchAll(
    /data-date="([\d-]+)"[^>]*data-level="(\d)"[^>]*><\/td>\s*<tool-tip [^>]+>(No|[\d,]+) contribution/g,
  )) {
    days[date] = [n === 'No' ? 0 : Number(n.replaceAll(',', '')), Number(level)]
  }
  const dates = Object.keys(days).sort()
  const expected = html.match(/([\d,]+)\s+contributions?\s+in the last year/i)?.[1]
  if (
    dates.length < 360 ||
    dates.length > 373 ||
    dates.reduce((s, d) => s + days[d][0], 0) !== Number(expected?.replaceAll(',', ''))
  )
    throw Error('Unexpected calendar format or contribution total.')
  return Object.fromEntries(dates.map((d) => [d, days[d]]))
}

// GitHub's API has no public calendar, and browsers can't read this page from another site.
export async function contributions() {
  return parseCalendar(await get('https://github.com/users/' + user + '/contributions'))
}
