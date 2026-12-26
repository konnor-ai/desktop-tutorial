type Part = { text: string; href?: string }
type Entry = { title: string; parts: Part[] }
export type PrivateJournal = { schema: 1; asOf: string; revision: string; source: string; entries: Entry[] }

function exact(value: unknown, keys: string[]): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === keys.length && keys.every(k => Object.hasOwn(value, k))
}

function validDate(value: unknown): value is string {
  return typeof value === 'string' && /^(?!0000)\d{4}-\d\d-\d\d$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value
}

function validLink(value: unknown): value is string {
  if (typeof value !== 'string' || !/^https:\/\/[^/?#@]+(?:[/?#]|$)/i.test(value) ||
      /[\s\\\x00-\x1f\x7f]/.test(value)) return false
  try {
    const url = new URL(value)
    const secret = /token|auth|secret|cookie|key|signature|session|ticket/i
    return url.protocol === 'https:' && !url.username && !url.password &&
      /^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z][a-z0-9-]*$/.test(url.hostname) &&
      !/\.(localhost|local)$/.test(url.hostname) &&
      !Array.from(url.searchParams.keys()).some(key => secret.test(key)) &&
      !secret.test(decodeURIComponent(url.hash))
  } catch {
    return false
  }
}

function validPart(value: unknown): value is Part {
  if (!exact(value, ['text']) && !exact(value, ['text', 'href'])) return false
  return typeof value.text === 'string' && value.text.length > 0 && value.text.length <= 4000 &&
    !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value.text) &&
    (!('href' in value) || (validLink(value.href) && !!value.text.trim()))
}

function validEntry(value: unknown): value is Entry {
  if (!exact(value, ['title', 'parts']) || typeof value.title !== 'string' || !value.title.trim() ||
      value.title.length > 140 || /[\x00-\x1f\x7f]/.test(value.title) ||
      !Array.isArray(value.parts) || !value.parts.length || value.parts.length > 100) return false
  let content = false
  for (const part of value.parts) {
    if (!validPart(part)) return false
    if (part.text.trim()) content = true
  }
  return content
}

// A dated record is independent of the public outlook's review date.
export function readPrivateJournal(value: unknown, today: string): PrivateJournal | null {
  if (!exact(value, ['schema', 'asOf', 'revision', 'source', 'entries']) || value.schema !== 1 ||
      !validDate(value.asOf) || !validDate(today) || value.asOf > today ||
      typeof value.revision !== 'string' || !/^[a-f0-9]{64}$/.test(value.revision) ||
      typeof value.source !== 'string' || !/^https:\/\/app\.notion\.com\/p\/[a-f0-9]{32}$/.test(value.source) ||
      !Array.isArray(value.entries) || !value.entries.length || value.entries.length > 32) return null
  const titles = new Set<string>()
  for (const entry of value.entries) {
    if (!validEntry(entry) || titles.has(entry.title.trim())) return null
    titles.add(entry.title.trim())
  }
  return { schema: 1, asOf: value.asOf, revision: value.revision, source: value.source, entries: value.entries }
}
