// Display preferences only. Lock and report credentials live in access.tsx.
import { useSyncExternalStore } from 'react'
const choices = ['night', 'privacy', 'slim', 'plain', 'mono'] as const
type Choice = (typeof choices)[number]
const listeners = new Set<() => void>()
const prefix = 'observation.ui.'
const read = (key: Choice) => {
  try {
    return localStorage.getItem(prefix + key) === 'on'
  } catch {
    return false
  }
}
function apply(key: Choice, on: boolean) {
  document.documentElement.classList.toggle(key, on)
  if (key === 'night')
    document
      .querySelector<HTMLIFrameElement>('#chart-frame')
      ?.contentDocument?.documentElement.classList.toggle('night', on)
  listeners.forEach((f) => f())
}
export const densities = { compact: '紧凑', standard: '标准', comfortable: '舒适' } as const
type Density = keyof typeof densities
const densityKey = prefix + 'density'
function setDensity(value: Density) {
  const el = document.documentElement
  el.dataset.density = value
  el.classList.toggle('roomy', value === 'comfortable')
  try { sessionStorage.setItem(densityKey, value) } catch { /* in-memory only */ }
  listeners.forEach(notify => notify())
}
// A new session or manual reload starts at standard. Link navigation preserves this tab's choice.
function initialDensity(): Density {
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    const saved = sessionStorage.getItem(densityKey)
    if (nav?.type !== 'reload' && saved && Object.hasOwn(densities, saved)) return saved as Density
  } catch { /* blocked storage */ }
  return 'standard'
}
setDensity(initialDensity())
export function useDensity() {
  return [useSyncExternalStore(subscribe, () => document.documentElement.dataset.density as Density), setDensity] as const
}
for (const key of choices) apply(key, read(key))
addEventListener('storage', (e) => {
  for (const k of choices) if (!e.key || e.key === prefix + k) apply(k, read(k))
})
const subscribe = (f: () => void) => {
  listeners.add(f)
  return () => {
    listeners.delete(f)
  }
}
export function useChoice(key: Choice) {
  const value = useSyncExternalStore(subscribe, () => document.documentElement.classList.contains(key))
  return [
    value,
    () => {
      try {
        localStorage.setItem(prefix + key, value ? 'off' : 'on')
      } catch {
        /* Session display only */
      }
      apply(key, !value)
    },
  ] as const
}
