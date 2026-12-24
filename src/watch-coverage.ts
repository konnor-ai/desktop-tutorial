import type { Row, Study } from './desk-data'

export function validWatchRange({ low, high }: Pick<Study, 'low' | 'high'>) {
  return Number.isFinite(low) && Number.isFinite(high) && low > 0 && low <= high
}

// The feed validates nested, inclusive bounds. Callers also check quote and study freshness.
export function entryMarker(
  row: Pick<Row, 'symbol' | 'plan' | 'study'>,
): row is { symbol:string; study: Study & { entryLow: number; entryHigh: number } } {
  const s = row.study
  if (!/^(?:60\d{4}\.SH|00\d{4}\.SZ)$/.test(row.symbol)) return false
  if (row.plan || s?.eligible !== true || s.permission !== '主板' || !validWatchRange(s)) return false
  const { entryLow, entryHigh } = s
  return entryLow != null && entryHigh != null && Number.isFinite(entryLow) && Number.isFinite(entryHigh) &&
    s.low <= entryLow && entryLow <= entryHigh && entryHigh <= s.high
}

// Count confirmed matches separately from rows that cannot be evaluated.
// A zero is a result only when at least one candidate was checked.
export function watchCoverage<T>(
  candidates: T[],
  reason: (row: T) => string,
  matches: (row: T) => boolean,
) {
  const checked: T[] = []
  const pending: { row: T; reason: string }[] = []
  for (const row of candidates) {
    const why = reason(row)
    if (why) pending.push({ row, reason: why })
    else checked.push(row)
  }
  const hits = checked.filter(matches)
  return {
    checked, pending, hits,
    count: checked.length ? hits.length : '—',
    summary: `已核 ${checked.length} 只 · 待复核 ${pending.length} 只`,
  }
}
