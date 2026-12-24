import test from 'node:test'
import assert from 'node:assert/strict'
import { entryMarker, validWatchRange, watchCoverage } from '../src/watch-coverage.ts'

const study = { eligible: true, permission: '主板', low: 90, high: 110, entryLow: 95, entryHigh: 100 }
const symbol='600001.SH'
const marker = changes => entryMarker({ symbol,study: { ...study, ...changes } })

test('main-board entry markers allow the feed’s inclusive bounds', () => {
  assert.equal(entryMarker({ symbol,study }), true)
  assert.equal(entryMarker({ symbol:'000001.SZ',study }), true)
  assert.equal(marker({ entryLow: 90, entryHigh: 110 }), true)
  assert.equal(marker({ entryLow: 100, entryHigh: 100 }), true)
})

test('held, reference-only and unconfirmed rows never have an entry marker', () => {
  assert.equal(entryMarker({}), false)
  assert.equal(entryMarker({ symbol,study, plan: {} }), false)
  assert.equal(entryMarker({ symbol,study, plan: { paused: true } }), false)
  for(const bad of ['','688001.SH','300001.SZ','00001.HK','600001.SZ','515000.SH']) {
    assert.equal(entryMarker({symbol:bad,study}),false)
  }
  for (const eligible of [false, null, undefined, 1, 'true']) assert.equal(marker({ eligible }), false)
  for (const permission of ['创业板', '科创板', '港股', '', undefined]) assert.equal(marker({ permission }), false)
  assert.equal(marker({ eligible: false, entryLow: null, entryHigh: null }), false)
})

test('both intervals must be finite, positive, ordered and nested', () => {
  for (const field of ['low', 'high', 'entryLow', 'entryHigh']) {
    for (const value of [undefined, null, NaN, Infinity, -Infinity, 0, -1, String(study[field])]) {
      assert.equal(marker({ [field]: value }), false, field + ' = ' + value)
    }
  }
  assert.equal(marker({ low: 110, high: 90 }), false)
  assert.equal(marker({ entryLow: 101, entryHigh: 100 }), false)
  assert.equal(marker({ entryLow: 89 }), false)
  assert.equal(marker({ entryHigh: 111 }), false)
  assert.equal(validWatchRange({ ...study, entryLow: null, entryHigh: null }), true)
})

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
