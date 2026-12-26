import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {safeEvent, eventLabel, eventHref, disclosure, sameEvents, paired, linked} from '../src/event-version.ts'

function fixture(overrides = {}) {
  const e = {id:'EV-888888-R2', symbol:'888888.SH', title:'合成样例', revision:9, time:'2025-01-06',
    notice_key:'888888_20250106_DEMO', stage:'tail', evidence_at:'2025-01-06T14:10:00+08:00',
    recorded_at:'2025-01-06T14:12:00.123456+08:00', ...overrides}
  e.event_binding=[e.id,e.revision,e.notice_key,e.stage,e.evidence_at,e.recorded_at].join('|')
  return e
}
const e = fixture()
const ack = {kind:'已核实送达', event_id:e.id, symbol:e.symbol, event_revision:e.revision, notice_key:e.notice_key, stage:e.stage, time:e.recorded_at}

test('link to one revision and derive disclosure only from verified fields', () => {
  assert.ok(safeEvent(e))
  assert.equal(eventHref('/demo/',e),'/demo/?view=review&ui=events-v2#event=EV-888888-R2~9')
  assert.ok(eventLabel(e,true).includes('尾盘观察'))
  assert.equal(disclosure(e),'https://www.sse.com.cn/disclosure/fund/announcement/c/new/2025-01-06/888888_20250106_DEMO.pdf#page=1')
  for(const bad of [{...e,revision:10},{...e,event_binding:''},fixture({notice_key:'888888_20250107_DEMO'}),
      fixture({symbol:'888888.SZ'}),fixture({evidence_at:'2025-01-06T12:15:00+08:00'}),fixture({stage:'unknown'})]){
    assert.equal(disclosure(bad),undefined)
    assert.equal(linked(bad,ack),false)
  }
})
test('reject historical, incomplete and unrelated receipts', () => {
  assert.equal(linked(e,ack),true)
  for (const delta of [{event_id:'EV-888888-X'},{symbol:'888888.SZ'},{stage:'weekly'},{event_revision:8},
    {event_revision:'9'},{event_revision:undefined},{notice_key:'888888_20250106_OTHER'}]){
    assert.equal(linked(e,{...ack,...delta}),false)
  }
  const weekly = fixture({stage:'weekly'})
  assert.match(eventLabel(weekly),/周报复核/)
  assert.equal(linked(weekly,{...ack,stage:'weekly'}),false)
})
test('receipt order is compared in microseconds on the validated local clock', () => {
  assert.ok(linked(e,{...ack,time:'2025-01-06T14:12:00.123457+08:00'}))
  for(const time of [undefined,'','2025-01-06T14:12:00.123455+08:00','2025-01-06T14:12:00.123456',
       '2025-01-06T06:12:00.123456Z','2025-02-30T16:00:00+08:00','2025-01-06T24:00:00+08:00']){
    assert.equal(linked(e,{...ack,time}),false)
  }
})
test('all records must be paired, including beyond the summary', async () => {
  const rows=Array.from({length:6},(_,i)=>fixture({id:'EV-888888-A'+i,result:'原记录'}))
  const recent=rows.slice(0,3).map(({result,...row})=>row)
  const digest=createHash('sha256').update(JSON.stringify(rows,Object.keys(rows[0]).sort())).digest('hex')
  assert.ok(await paired(recent,rows,digest))
  assert.equal(await paired(recent,rows),false)
  assert.equal(await paired(recent,rows.slice().reverse(),digest),false)
  assert.equal(sameEvents(recent,[...rows,rows.at(-1)]),false)
  assert.equal(sameEvents(undefined,rows),false)
  rows.at(-1).result='历史更正'
  assert.ok(sameEvents(recent,rows))
  assert.equal(await paired(recent,rows,digest),false)
})
