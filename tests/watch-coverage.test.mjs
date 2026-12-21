import test from 'node:test'
import assert from 'node:assert/strict'
import { watchCoverage } from '../src/watch-coverage.ts'

const assess = rows => watchCoverage(rows, row => row.reason || '', row => row.hit)

test('zero matches among checked rows stays zero when some studies are paused', () => {
  const result = assess([{hit:false}, {hit:false}, {hit:true, reason:'区间暂停'}])
  assert.equal(result.count, 0)
  assert.equal(result.summary, '已核 2 只 · 待复核 1 只')
  assert.equal(result.pending[0].reason, '区间暂停')
  assert.deepEqual(result.hits, [])
})

test('no candidates and all pending are distinct from a checked zero', () => {
  const empty = assess([])
  const pending = assess([{reason:'休市'}, {reason:'收盘日期待核'}])
  assert.equal(empty.count, '—')
  assert.equal(empty.pending.length, 0)
  assert.equal(pending.count, '—')
  assert.equal(pending.pending.length, 2)
  assert.equal(assess([{hit:false}]).count, 0)
})

test('checked includes hits and misses, never pending; filtering uses its own pool', () => {
  const rows = [{hit:true}, {hit:false}, {hit:true,reason:'已到期'}]
  const result = assess(rows)
  assert.equal(result.count, 1)
  assert.deepEqual(result.hits, [rows[0]])
  assert.deepEqual(result.checked, rows.slice(0,2))
  assert.deepEqual(result.pending.map(x => x.row), [rows[2]])
  assert.equal(assess(rows.slice(1)).count, 0)
  assert.equal(assess(rows.slice(0,1)).summary, '已核 1 只 · 待复核 0 只')
})
