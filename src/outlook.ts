// The public outlook is independent of the encrypted research and quote snapshots.
const groups = [
  ['authors', '作者对比'],
  ['scenarios', '行情推演'],
  ['industries', '行业机会'],
  ['changes', '本周变化'],
  ['checks', '观点验证'],
] as const

function text(x: unknown) {
  return typeof x === 'string' ? x.trim() : ''
}

function date(x: unknown) {
  const s = text(x)
  return /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s ? s : ''
}

function publicLink(x: unknown) {
  try {
    const url = new URL(text(x))
    const secret = /token|auth|secret|cookie|key|signature|session|ticket/i
    if (url.protocol === 'https:' && !url.username && !url.password &&
        !/^(?:localhost|127[.]|\[::1\])/.test(url.hostname) && !secret.test(url.hash) &&
        !Array.from(url.searchParams.keys()).some(key => secret.test(key))) return url.href
  } catch { /* No public source. */ }
  return ''
}

function card(row: unknown, today: string) {
  if (!row || typeof row !== 'object') return []
  const r = row as Record<string, unknown>
  const title = text(r.title), detail = text(r.detail)
  if (!title || !detail || (r.date !== undefined && (!date(r.date) || date(r.date)>today))
    || (r.validThrough !== undefined && !date(r.validThrough))) return []
  return [{ title, detail, label: text(r.label), date: date(r.date),
    validThrough: date(r.validThrough), source: publicLink(r.source) }]
}

export function readOutlook(raw: unknown, today: string) {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const stamp = date(r.date), summary = text(r.summary)
  if (!stamp || stamp > today || !summary ||
    (r.validThrough !== undefined && !date(r.validThrough))) return null
  const sections = groups.flatMap(([key, title]) => {
    const rows = r[key]
    const items = Array.isArray(rows) ? rows.flatMap(row=>card(row,stamp)) : []
    return items.length ? [{ key, title, items }] : []
  })
  return { date: stamp, summary, impact: text(r.impact), source: publicLink(r.source), sourceLabel:text(r.sourceLabel),
    validThrough: date(r.validThrough), rankingDate: date(r.rankingDate), sections }
}

export function reviewStatus(until: string, today: string) {
  if (!until) return '复核日待定'
  if (until < today) return until + ' 已到期 · 待复核'
  return until === today ? '今日复核' : until + ' 复核'
}

// Match check_outlook_handoff.py against the response bytes, before merging any fields.
type RecordJSON = Record<string, unknown>
type Outlook = NonNullable<ReturnType<typeof readOutlook>>
type Pair = 'public' | 'matched' | 'unverified' | 'expired'

type PrivateAccess = {pair: unknown; load: () => Promise<ArrayBuffer>; open: (text: string) => Promise<unknown>}
const historyLabel = /历史|已到期|已失效/
const hex = (value: unknown): value is string => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value)
async function digest(bytes: ArrayBuffer) {
  const hash = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('')
}

function validGroup(rows: unknown, base: Outlook, today: string, isPublic: boolean) {
  return Array.isArray(rows) && rows.length > 0 && rows.length <= 30 && rows.every(row => {
    if (!row || typeof row !== 'object' || Array.isArray(row) || !text(row.title) || !text(row.detail)) return false
    const allowed = ['title','detail','label','date','validThrough','source']
    if (Object.entries(row).some(([k,v]) => !allowed.includes(k) || typeof v !== 'string' || (isPublic && v.length > 420))) return false
    const start = 'date' in row ? row.date : base.date
    const until = 'validThrough' in row ? row.validThrough : base.validThrough
    if (!start || !until || date(start) !== start || date(until) !== until ||
        start > base.date || until < start || (until < today && !historyLabel.test(text(row.label)))) return false
    if ('source' in row) {
      const link = publicLink(row.source)
      if (!link || (isPublic && /zsxq\.com$|notion\./i.test(new URL(link).hostname))) return false
    }
    return true
  })
}

function completePublic(raw: RecordJSON, base: Outlook, today: string) {
  if (!base.validThrough || !base.rankingDate || base.rankingDate > base.date ||
      raw.date !== base.date || raw.validThrough !== base.validThrough || raw.rankingDate !== base.rankingDate) return false
  const metadata = ['date','validThrough','rankingDate','source','sourceLabel','summary','impact']
  const sections = groups.map(([key]) => String(key)).filter(key => key !== 'authors')
  if (Object.entries(raw).some(([k,v]) => !sections.includes(k) &&
      (!metadata.includes(k) || typeof v !== 'string' || v.length > 420))) return false
  if ('source' in raw && (!base.source || /zsxq\.com$|notion\./i.test(new URL(base.source).hostname))) return false
  return sections.every(key => validGroup(raw[key], base, today, true))
}

function visible(base: Outlook, state: Pair, today: string, supplement?: Outlook) {
  const sections = groups.flatMap(([key]) => {
    const extra = supplement?.sections.find(section => section.key === key)
    const original = base.sections.find(section => section.key === key)
    const section = extra ?? original
    if (!section) return []
    const project = (src: typeof original, restricted: boolean) => (src?.items ?? []).flatMap(item => {
      const until = item.validThrough || base.validThrough
      if (until && until < (item.date || base.date)) return []
      const historical = historyLabel.test(item.label) || !!(until && until < today) || !!(base.validThrough && base.validThrough < today)
      return [{ ...item, restricted, historical,
        validThrough: base.validThrough && until > base.validThrough ? base.validThrough : until }]
    })
    const privateItems = project(extra, true)
    const items = privateItems.some(item => !item.historical) ? privateItems :
      [...project(original, false), ...privateItems]
    return items.length ? [{ ...section, items }] : []
  })
  return { ...base, state, sections,
    impact: supplement?.impact || base.impact, privateImpact: !!supplement?.impact,
    source: supplement?.source || base.source, privateSource: !!supplement?.source,
    sourceLabel: supplement?.source ? supplement.sourceLabel : base.sourceLabel }
}

function supplementFor(note: unknown, base: Outlook, expected: string, today: string) {
  if (!note || typeof note !== 'object' || Array.isArray(note)) return
  const n = note as RecordJSON
  if (n.date !== base.date || n.validThrough !== base.validThrough || n.publicSha256 !== expected ||
      ('rankingDate' in n && n.rankingDate !== base.rankingDate) || !Array.isArray(n.authors)) return
  if ('source' in n && n.source !== undefined && !publicLink(n.source)) return
  for (const [key] of groups) {
    if (key in n && !validGroup(n[key], base, today, false)) return
  }
  return readOutlook({ ...n, summary: base.summary }, base.date)
}

export async function readPairedOutlook(bytes: ArrayBuffer, today: string, access?: PrivateAccess) {
  const decoder = new TextDecoder('utf-8', { fatal: true })
  const raw = JSON.parse(decoder.decode(bytes))
  const base = readOutlook(raw, today)
  if (!base || ['authors','publicSha256','contextSha256','outlookPair'].some(k => k in raw) ||
      (base.validThrough && base.validThrough < base.date)) return null
  if (!access) return visible(base, 'public', today)
  if (base.validThrough && base.validThrough < today) return visible(base, 'expired', today)
  const fallback = () => visible(base, 'unverified', today)
  if (!completePublic(raw, base, today)) return fallback()
  try {
    const pair = access.pair as RecordJSON | undefined
    const pub = pair?.publicSha256, context = pair?.contextSha256
    if (!hex(pub) || !hex(context) || await digest(bytes) !== pub) return fallback()
    // Verify a private copy of exactly one response, then open that copy. No second fetch or cached plaintext.
    const wire = (await access.load()).slice(0)
    if (await digest(wire) !== context) return fallback()
    const supplement = supplementFor(await access.open(decoder.decode(wire)), base, pub, today)
    if (supplement) return visible(base, 'matched', today, supplement)
  } catch { /* A research failure must not affect prices, plans or the independent public view. */ }
  return fallback()
}
