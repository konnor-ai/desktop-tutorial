import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import test from 'node:test'
import {readPairedOutlook} from '../src/outlook.ts'

const encode=x=>new TextEncoder().encode(JSON.stringify(x)).buffer
const digest=data=>createHash('sha256').update(Buffer.from(data)).digest('hex')
const date='2025-01-01', validThrough='2025-01-03'
const card={title:'示例',detail:'公开测试',date,validThrough,source:'https://example.org/report'}
const pub={date,validThrough,rankingDate:date,summary:'摘要',scenarios:[card],industries:[card],changes:[card],checks:[card]}
const raw=encode(pub),wire=encode('synthetic A')
const pair={publicSha256:digest(raw),contextSha256:digest(wire)}
const note={date,validThrough,publicSha256:pair.publicSha256,authors:[{...card,detail:'synthetic only'}]}
const access={pair,load:async()=>wire,open:async()=>note}

test('locked, incomplete, unpaired and expired views never request restricted material',async()=>{
  assert.equal((await readPairedOutlook(raw,date)).state,'public')
  let calls=0
  const checked={...access,load:async()=>{calls++;return wire}}
  for(const x of [{...pub,changes:[]},{...pub,industries:undefined},{...pub,checks:[{}]},{...pub,scenarios:undefined}]){
    const data=encode(x)
    assert.equal((await readPairedOutlook(data,date,{...checked,pair:{...pair,publicSha256:digest(data)}})).state,'unverified')
  }
  for(const extra of [{authors:[]},{publicSha256:'bad'},{contextSha256:'bad'},{outlookPair:{}}]){
    assert.equal(await readPairedOutlook(encode({...pub,...extra}),date,checked),null)
  }
  assert.equal((await readPairedOutlook(raw,date,{...checked,pair:undefined})).state,'unverified')
  const archived=await readPairedOutlook(raw,'2025-01-04',checked)
  assert.equal(archived.state,'expired')
  assert.ok(archived.sections.every(g=>g.items.every(i=>i.historical&&!i.restricted)))
  assert.equal(calls,0)
})
test('both raw responses must belong to the reviewed version, even on the same day',async()=>{
  let opened=0
  const a={...access,open:async()=>{opened++;return note}}
  assert.equal((await readPairedOutlook(encode({...pub,summary:'同日第二版'}),date,a)).state,'unverified')
  assert.equal((await readPairedOutlook(raw,date,{...a,load:async()=>encode('synthetic B')})).state,'unverified')
  assert.equal(opened,0)
  const ok=await readPairedOutlook(raw,validThrough,a)
  assert.equal(ok.state,'matched')
  assert.equal(opened,1)
  assert.ok(ok.sections[0].items[0].restricted)
  for(const x of [{publicSha256:'bad'},{date:validThrough},{validThrough:date},{source:'file:///not-public'}]){
    assert.equal((await readPairedOutlook(raw,date,{...access,open:async()=>({...note,...x})})).state,'unverified')
  }
})
test('archived supplement does not hide the current public section',async()=>{
  const a={...access,open:async()=>({...note,checks:[{...card,validThrough:date,label:'历史'}]})}
  const result=await readPairedOutlook(raw,validThrough,a)
  assert.deepEqual(result.sections.find(s=>s.key==='checks').items.map(i=>[i.restricted,i.historical]),[[false,false],[true,true]])
  const old=await readPairedOutlook(encode({...pub,checks:[{...card,validThrough:'2025-01-09'}]}),'2025-01-04')
  const row=old.sections.find(s=>s.key==='checks').items[0]
  assert.equal(row.validThrough,validThrough)
  assert.ok(row.historical)
})
