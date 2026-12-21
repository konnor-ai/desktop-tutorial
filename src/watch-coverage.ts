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
