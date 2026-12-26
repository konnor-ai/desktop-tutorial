// Private projections only. Never derive an alert's revision from the latest event.
export type EventBrief = {
  id:string; symbol:string; time:string; revision:number; title:string
  notice_key?:string; stage?:string; evidence_at?:string; recorded_at?:string; event_binding?:string
}
type Link = {symbol:string; event_id?:string; event_revision?:number; notice_key?:string; stage?:string; kind?:string; time?:string}
const phases = new Map([['开盘观察','开盘观察'],['tail','尾盘观察'],['weekly','周报复核']])
const day = (s:string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) &&
  new Date(s).toISOString().slice(0,10)===s
function clock(v?:string) {
  if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,6})?\+08:00$/.test(v)||!day(v.slice(0,10)))return ''
  return v.slice(0,19)+(v.slice(19,-6)||'.').padEnd(7,'0')
}
export function safeEvent(e:EventBrief){
  return !!e && Number.isSafeInteger(e.revision) && e.revision>0 && typeof e.id==='string' && typeof e.symbol==='string' &&
    /^EV-\d{5,6}-[A-Za-z0-9_-]+$/.test(e.id) && e.id.split('-')[1]===e.symbol.split('.')[0] &&
    typeof e.time==='string' && (day(e.time)||e.time==='待核') && typeof e.title==='string' && !!e.title.trim() && !/[:\\\/@]|\.(?:pdf|json|md)\b/i.test(e.title)
}
function proof(e:EventBrief){
  const key=typeof e.notice_key==='string'&&/^(\d{5,6})_(\d{4})(\d{2})(\d{2})_[A-Z0-9]{1,16}$/.exec(e.notice_key)
  const at=clock(e.evidence_at), recorded=clock(e.recorded_at)
  if(!safeEvent(e)||!key||key[1]!==e.symbol.split('.')[0]||!phases.has(e.stage||'')||
     !at||!recorded||at>recorded||recorded.slice(0,10)!==e.time)return false
  const notice=key.slice(2,5).join('-')
  const local=at.slice(11)
  const inPhase=e.stage==='开盘观察'?local>='09:30:00'&&local<'11:30:00':local>='13:00:00'&&local<='15:00:00.000000'
  const dateOK=e.stage==='weekly'?day(notice)&&notice<=at.slice(0,10):inPhase&&notice===at.slice(0,10)
  return dateOK&&e.symbol===key[1]+'.SH'&&
    e.event_binding===[e.id,e.revision,e.notice_key,e.stage,e.evidence_at,e.recorded_at].join('|')
}
export function eventLabel(e:EventBrief,detail=false){
  const rev='第 '+e.revision+' 版'
  if(!proof(e))return rev+' · '+e.time+(detail?' · 公告或复核时间未核实':'')
  const show=(v:string)=>v.slice(0,19).replace('T',' ')
  return rev+' · '+phases.get(e.stage!)+' · 证据 '+show(e.evidence_at!)+' 北京时间'+
    (detail?' · 入档 '+show(e.recorded_at!)+' 北京时间':'')
}
export const anchor=(e:EventBrief)=>e.id+'~'+e.revision
// A fragment alone can reuse cached HTML from before revision-aware navigation.
// Keep the UI marker public and all event details in the browser fragment.
export const eventHref=(base:string,e:EventBrief)=>base+'?view=review&ui=events-v2#event='+encodeURIComponent(anchor(e))
export function sameEvents(recent:EventBrief[]|undefined,events:EventBrief[]){
  if(!Array.isArray(events)||events.some(e=>!e))return false
  // This view includes exactly one latest revision per event. An ambiguous
  // event outside the three-row digest must not pick up a different receipt.
  if(new Set(events.map(e=>e.id)).size!==events.length)return false
  if(!recent)return false
  if(!Array.isArray(recent)||recent.some(e=>!e))return false
  const fields=['id','symbol','time','title','revision','notice_key','stage','evidence_at','recorded_at','event_binding'] as const
  return recent.length===Math.min(3,events.length)&&recent.every((a,i)=>fields.every(k=>a[k]===events[i][k]))
}
// The registry publishes only a verified public exchange identifier, never a URL supplied by a post.
export function disclosure(e:EventBrief){
  if(!proof(e))return undefined
  const date=e.notice_key!.split('_')[1]
  return 'https://www.sse.com.cn/disclosure/fund/announcement/c/new/'+date.slice(0,4)+'-'+date.slice(4,6)+'-'+date.slice(6)+'/'+e.notice_key+'.pdf#page=1'
}
// Compare the complete flat projection, not just the first three summaries.
export async function paired(recent:EventBrief[]|undefined,events:EventBrief[],expected?:string){
  try{
    if(!expected||!/^[a-f0-9]{64}$/.test(expected)||!sameEvents(recent,events)||!events.every(safeEvent))return false
    const ordered=events.map(e=>Object.fromEntries(Object.keys(e).sort().map(k=>[k,e[k as keyof EventBrief]])))
    const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(ordered)))
    return Array.from(new Uint8Array(d),n=>n.toString(16).padStart(2,'0')).join('')===expected
  }catch{return false}
}
export function linked(e:EventBrief,row:Link){
  if(!proof(e)||row.symbol!==e.symbol||row.event_id!==e.id||row.event_revision!==e.revision||
     row.notice_key!==e.notice_key||row.stage!==e.stage)return false
  if(row.kind!=='已核实送达')return true
  if(e.stage==='weekly')return false
  // Projection uses +08:00. Preserve microseconds rather than rounding to milliseconds.
  const receipt=clock(row.time)
  return !!receipt&&receipt>=clock(e.recorded_at)
}
