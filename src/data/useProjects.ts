import { useSyncExternalStore } from 'react'
import { profile, projects as written } from './portfolio'
import { mergeProjects, type Repo } from './projects'
import snapshot from './repos.json'

const account = profile.github.split('/').at(-1)
const listeners = new Set<() => void>()
const state = (repos: Repo[]) => ({ projects: mergeProjects(written, repos), repos: repos.length })
let current = state(snapshot)
let started = false

// Ask GitHub once per page load. The saved list stays up if it can't answer.
async function sync() {
  try {
    const response = await fetch(
      'https://api.github.com/users/' + account + '/repos?sort=created&per_page=100',
    )
    if (!response.ok) return
    const repos: unknown = await response.json()
    if (!Array.isArray(repos)) return
    current = state(repos)
    listeners.forEach((notify) => notify())
  } catch {
    /* Offline, blocked or rate limited. */
  }
}
function subscribe(notify: () => void) {
  listeners.add(notify)
  if (!started) {
    started = true
    void sync()
  }
  return () => listeners.delete(notify)
}

export function useProjects() {
  return useSyncExternalStore(subscribe, () => current)
}
