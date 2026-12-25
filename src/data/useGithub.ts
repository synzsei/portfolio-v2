import { useSyncExternalStore } from 'react'
import snapshot from '../bento/bento-data.json'
import { recentEvents, summarize, type Github } from './github'

const listeners = new Set<() => void>()
let current = summarize(snapshot)
let started = false

async function load(url: string) {
  const response = await fetch(url)
  if (!response.ok) throw Error(url + ' returned ' + response.status)
  return response.json()
}
function update(change: Partial<Github>) {
  current = summarize({ ...current, ...change })
  listeners.forEach((notify) => notify())
}

// Ask once per page load. Each part keeps its saved copy if its request fails.
function sync() {
  const api = 'https://api.github.com/users/' + snapshot.login
  const requests = [
    load('/api/bento/contributions').then((days) => update({ days })),
    load(api).then(({ name, followers }) => update({ name, followers })),
    load(api + '/events/public?per_page=100').then((list) =>
      update({ events: recentEvents(list) }),
    ),
  ]
  void Promise.allSettled(requests)
}
function subscribe(notify: () => void) {
  listeners.add(notify)
  if (!started) {
    started = true
    sync()
  }
  return () => listeners.delete(notify)
}

export function useGithub() {
  return useSyncExternalStore(subscribe, () => current)
}
