import {matchesTracking,displayResearch,type RankUpdate} from './rank-update'
import {Calendar,Market,board,phase,trackingPhase,localDay,marketOf,pullback,matching,verifiedPrevious,publicCloseRows} from './session'
export {board,marketOf,matching}
let calendar:Calendar={A:{},HK:{}}
let latest:Record<Market,string>={A:'',HK:''}
type Previous={close:number;tradeDate:string;low?:number;high?:number;entryLow?:number;entryHigh?:number}
import React from 'react'
import {readPairedOutlook} from './outlook'
import {matchesPosition,reviewState,type PositionReview} from './position-review'
import {matchedSnapshot} from './broker-snapshot'
import {confirmationDay} from './freshness'
import {entryMarker,validWatchRange} from './watch-coverage'

export type Quote = {planExpiresAt?:string;symbol:string;tradeDate:string;close:number;note:string;name:string;industry:string;currency:string}
export type Plan = {paused?:boolean;guard?:string;order:number;priority:string;reduce:string;trigger:string;cover:string;t:string;limit:string;cancel:string;business:string;validOn:string}
export type Study = {researchRank?:number;paused?:boolean;studyExpiresAt:string;permission:string;style:string;rank:number;watch:string;entry:string;eligible:boolean;low:number;high:number;entryLow:number|null;entryHigh:number|null;check:string;businessDate:string;businessEvidence:string;validThrough:string;review:string;alternative:string;distanceText:string;entryDistanceText:string;version:string;atr:number}
export type Row = Quote & {previous?:Previous;study?:Study;plan?:Plan;positionReview?:PositionReview}
export type PublicRow = Quote & Study
export const modes = {priority:'先看需要复核的',entry:'离首笔区间最近',watch:'离观察区间最近',risk:'持仓风险优先',rank:'行业内综合排名'}
export type Mode=keyof typeof modes
export const day=()=>localDay()
export function staleStudy(r:Row){
 return !r.study||r.study.paused||!(Date.parse(r.study.studyExpiresAt)>Date.now())
}
export function stalePlan(r:Row){
 return !r.plan||r.plan.paused||!(Date.parse(r.planExpiresAt||'')>Date.now())
}
export async function source(path:string){
 const response=await fetch(root+'monitor/'+path,{cache:'no-store',signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error()
 return response
}
import {token} from './private-space'
export {token} from './private-space'
async function reviewSnapshot(key:string){
 // The same ordinary-account evidence must back the encrypted notes on every page.
 // A stale or unavailable copy must not block the other plans.
 try {
  const local=document.querySelector('#holdings-map-data')?.textContent
  if(local){
   const report=JSON.parse(local)
   return matchedSnapshot(report,confirmationDay(report.holdingsConfirmedAt))
  }
  const res=await fetch(root+'h/',{cache:'no-store',signal:AbortSignal.timeout(5000)})
  if(!res.ok||token()!==key)return null
  const cipher=(await res.text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1]
  if(!cipher)return null
  const report=await decrypt(cipher,key)
  return matchedSnapshot(report,confirmationDay(report.holdingsConfirmedAt))
 }catch{return null}
}
export async function openPlans(token:string,version:string,rows:Row[]){
 const data=await sealed<{eventsDigest?:string,recent?:Brief[],symbols:string[],overlap:string[],universe:number,previous?:Record<string,Previous>,version:string;guard:string;positions:(Quote&{plan:Plan})[];positionReviews?:Record<string,PositionReview>}>('strategies.enc',token)
 if(!data.guard||data.version!==version||!matching(data.symbols,data.positions.map(p=>p.symbol))||!matching(data.overlap,rows.filter(r=>data.symbols.includes(r.symbol)).map(r=>r.symbol)))throw Error()
 const map=new Map(rows.map(r=>[r.symbol,r]))
 const snapshot=data.positionReviews?await reviewSnapshot(token):null
 for(const p of data.positions){
  const r=map.get(p.symbol)
  if(!p.planExpiresAt||!p.plan||!p.plan.validOn||!p.plan.t||!p.plan.cover||!p.plan.reduce||!Number.isFinite(p.close)||!(p.close>0)||!p.tradeDate)throw Error()
  if(r&&(r.close!==p.close||r.tradeDate!==p.tradeDate||r.name!==p.name||r.currency!==p.currency))throw Error()
  p.plan.guard=data.guard
  const candidate=data.positionReviews?.[p.symbol]
  const positionReview=candidate&&matchesPosition(candidate,snapshot,p.symbol)?candidate:undefined
  map.set(p.symbol,r?{...r,plan:p.plan,planExpiresAt:p.planExpiresAt,positionReview}:{...p,previous:data.previous?.[p.symbol],positionReview})
 }
 if(map.size!==data.universe)throw Error()
 return {rows:Array.from(map.values()),recent:data.recent,eventsDigest:data.eventsDigest}
}
export async function studies(){
 const [data,closes]=await Promise.all([
  source('confirmed.json').then(r=>r.json() as Promise<{stocks:PublicRow[];symbols:string[];sessions:Calendar;previous?:Record<string,Previous>;version:string;schema:number}>),
  source('closes.json').then(r=>r.json() as Promise<PublicRow[]>)
 ])
 if(data.schema!==6||!data.version||!data.stocks.length||!data.sessions.A||!data.sessions.HK||!matching(data.symbols,data.stocks.map(s=>s.symbol))||!matching(data.symbols,closes.map(c=>c.symbol)))throw Error()
 const rows:Row[]=data.stocks.map(s=>{
  const c=closes.find(c=>c.symbol===s.symbol)
  if(!s.studyExpiresAt||!c||c.version!==data.version||c.low!==s.low||c.high!==s.high||s.entryLow!==c.entryLow||s.entryHigh!==c.entryHigh||!Number.isFinite(c.close)||!(c.close>0)||!c.tradeDate||!s.watch||!s.entry)throw Error()
  if(typeof c.tradeDate!=='string'||!/^\d{4}-\d\d-\d\d$/.test(c.tradeDate))throw Error()
  const study={...s,...c}
  if(!validWatchRange(study)||typeof study.eligible!=='boolean'||(study.eligible&&!entryMarker({symbol:s.symbol,study})))throw Error()
  return {...s,...c,previous:data.previous?.[s.symbol],study}
 })
 return {rows,version:data.version,sessions:data.sessions}
}
export function gap(r:Row,first:boolean){
 const s=r.study
 if(!s||!snapshotPrice(r)||staleStudy(r))return Infinity
 const [l,h]=first?[s.entryLow,s.entryHigh]:[s.low,s.high]
 if(l==null||h==null)return Infinity
 return Math.max(0,r.close/h-1,1-r.close/l)
}
export function label(r:Row){
 const s=r.study
 if(r.note)return r.note
 if(r.plan)return stalePlan(r)?planLabel(r):day()<r.plan.validOn?'下个有效日复核':r.plan.priority
 if(!snapshotPrice(r))return "收盘待核"
 if(!s||staleStudy(r))return '区间待复核'
 if(!s.eligible)return s.entryLow===null?'仅压力测试':'仅研究'
 if(r.close<s.low)return '跌破观察下沿'
 if(gap(r,true)===0)return '首笔待核'
 if(s.entryLow&&r.close<s.entryLow)return '低于首笔 · 先核风险'
 if(gap(r,false)===0)return '观察区间内'
 return gap(r,false)<=0.0300001?'接近观察位':'等价格'
}

export const root = new URL(/\/us\/holdings\//.test(location.pathname)?'../../':/\/(h|us|monitor|pair)\//.test(location.pathname)?'../':'./', location.href).href
export const args=new URLSearchParams(location.search)
export const monitor=root+'monitor/'
export const jump=(code:string)=>monitor+'?q='+encodeURIComponent(code)

export type Firm={valuationStatus?:string;trackingRank?:number;previousRank?:number|null;rankReason?:string;researchedOn?:string;symbol:string;name:string;industry:string;rank:number;ind:number;pen:number;star:number|null;raw:number|null;verified:string;sourceCount:string;score:number;price:string|number|null;date:string;currency:string;style:string;permission:string;role:string;pe:string|number|null;pb:string|number|null;forward:string;priced:string;pct:[number,number]|null;next:string;evidence:string;value:string;url:string;alt:string;news:string;newsURL:string;thesis:string;period:string;cash:string;unit:string;income:string;revenue:string}
import {paired,type EventBrief as Brief} from './event-version'
export type Hub={privateJournal?:unknown;rankUpdate?:RankUpdate;agenda?:import('./agenda').Appointment[];events:(Brief&{origin:string;result:string;verify:string;closed:boolean})[];eventGap?:boolean;ranks:Record<string,string[]>;version:string;stocks:Firm[];stamp:string;timeline:{event_id?:string;symbol:string;kind:string;time:string;note:string}[];status:Record<string,any>;lastCheck:string;lastQuote:string;checked:number;funds:Record<string,string>[]}
export async function decrypt(text:string,t:string){
 const bytes=(v:string)=>Uint8Array.from(atob(v),x=>x.charCodeAt(0))
 const buf=bytes(text.trim()),k=await crypto.subtle.importKey('raw',bytes(t.replace(/-/g,'+').replace(/_/g,'/')),'AES-GCM',false,['decrypt'])
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},k,buf.slice(12))))
}
const cache=new Map<string,{raw:string,key:string,value:any}>()
let cacheEpoch=0
export async function sealed<T>(name:string,t:string):Promise<T>{
 const epoch=cacheEpoch
 const raw=(await (await source(name)).text()).trim(),prior=cache.get(name)
 if(prior?.raw===raw&&prior.key===t)return prior.value
 const value=await decrypt(raw,t)
 if(epoch===cacheEpoch&&token()===t)cache.set(name,{raw,key:t,value})
 return value
}
export async function getHub(t:string):Promise<Hub>{
 const o=await sealed<Hub>('hub.enc',t)
 if(!o.version||!o.stocks?.length||!o.ranks||!matching(Object.values(o.ranks).flat(),o.stocks.map(x=>x.symbol))||o.stocks.some(f=>o.ranks[f.industry]?.[f.rank-1]!==f.symbol))throw Error('研究版本')
 return {...o,stocks:o.stocks.map(f=>({...f,researchedOn:o.stamp}))}
}
type Snapshot={recent?:Brief[],rows:Row[],version:string,hub?:Hub,message:string,busy:boolean,partial?:boolean,error?:boolean,checked?:number,fallback?:ReturnType<typeof publicCloseRows>}
let lastPublic:Snapshot['fallback']
let snapshot:Snapshot={rows:[],version:'',message:'正在核对收盘与区间版本',busy:true}
const listeners=new Set<()=>void>()
const notify=(s:Snapshot)=>{snapshot=s;listeners.forEach(f=>f())}
let inflight:Promise<void>|undefined
let needHub=false
let generation=0
function suspend(message:string,partial=false){
 calendar={A:{},HK:{}}
 latest={A:'',HK:''}
 cacheEpoch++
 cache.clear()
 notify({rows:[],version:'',message,busy:false,error:true,partial,fallback:lastPublic})
}
function disconnect(){
 // A response started before the connection dropped cannot restore the desk.
 generation++
 inflight=undefined
 suspend('网络已断开')
}
const start=()=> {
 if(inflight)return inflight
 if(!navigator.onLine){disconnect();return Promise.resolve()}
 const request=++generation
 notify({...snapshot,busy:true})
 inflight=(async()=>{
 try{
  const {rows,version,sessions}=await studies()
  if(request!==generation)return
  const publicPrices=publicCloseRows(rows,sessions)
  const t=token()
  let recent:Brief[]|undefined
  let message='公开研究',shown=rows,hub:Hub|undefined
  if(t){
   const [v,b]=await Promise.allSettled([openPlans(t,version,rows),needHub?getHub(t):Promise.resolve(undefined)])
   if(request!==generation||token()!==t)return
   if(b.status==='fulfilled'&&b.value&&matchesTracking(b.value,rows,version))hub=b.value
   if(v.status==='fulfilled'){
    shown=v.value.rows;recent=v.value.recent;message='持仓已解锁'+(needHub&&!hub?' · 研究版本待核':'')
    if(!hub)recent=[]
    if(hub&&!await paired(recent,hub.events||[],v.value.eventsDigest)){
     hub={...hub,events:[],eventGap:true};recent=[];message+=' · 事件修订待核'
    }
   }else return suspend('持仓文件加载失败或版本不一致',true)
  }
  if(request===generation&&token()===t){
   shown=displayResearch(shown,hub).map(r=>({...r,previous:verifiedPrevious(r.symbol,r.tradeDate,r.previous,sessions)}))
   lastPublic=publicPrices
   calendar=sessions
   latest={A:'',HK:''}
   for(const r of shown){
    const m=marketOf(r.symbol)
    if(r.tradeDate>latest[m])latest[m]=r.tradeDate
   }
   notify({rows:shown,version,recent,hub,message,busy:false,checked:Date.now()})
  }
 }catch{
  if(request===generation)suspend('收盘数据加载失败或版本不一致')
 }
 })().finally(()=>{if(request===generation)inflight=undefined})
 return inflight
}
let stop:()=>void
function subscribe(f:()=>void){
 listeners.add(f)
 if(listeners.size===1){
  const refresh=()=>{if(!document.hidden)void start()}
  let debounce:number
  const wake=()=>{clearTimeout(debounce);debounce=window.setTimeout(refresh,180)}
  const poll=window.setInterval(refresh,300000)
  const tick=window.setInterval(()=>notify({...snapshot}),15000)
  window.addEventListener('focus',wake);document.addEventListener('visibilitychange',wake)
  window.addEventListener('offline',disconnect);window.addEventListener('online',wake)
  stop=()=>{clearTimeout(debounce);clearInterval(poll);clearInterval(tick);window.removeEventListener('focus',wake);document.removeEventListener('visibilitychange',wake);window.removeEventListener('offline',disconnect);window.removeEventListener('online',wake)}
  if(!navigator.onLine||!snapshot.checked||Date.now()-snapshot.checked>60000)void start()
 }
 return ()=>{listeners.delete(f);if(!listeners.size)stop()}
}
const inactive=()=>()=>{}
const readSnapshot=()=>snapshot
export function useDesk(full=false,enabled=true){
 if(full)needHub=true
 const value=React.useSyncExternalStore(enabled?subscribe:inactive,readSnapshot)
 return {...value,refresh:start}
}
export const status=(m:Market)=>phase(m,calendar)
export function current(r:Row){
 return (!r.note||r.note==='休市')&&r.tradeDate===status(marketOf(r.symbol)).expected
}
export const trackingStatus=(m:Market)=>trackingPhase(m,calendar,latest[m])
export const snapshotPrice=(r:Row)=>!r.note&&r.close>0&&Number.isFinite(r.close)&&
 !!r.tradeDate&&r.tradeDate===trackingStatus(marketOf(r.symbol)).displayDay
export function remaining(r:Row){
 if(staleStudy(r)||!r.study)return '区间待复核'
 if(!snapshotPrice(r))return r.note||'收盘待核'
 const s=r.study
 if(!s.entryLow||!s.entryHigh)return '仅压力测试'
 if(!s.eligible)return '仅研究'
 if(r.close<s.entryLow)return '低于下沿 · 核风险'
 if(r.close<=s.entryHigh)return '首笔区间内 · 待核'
 return '还需回落 '+pullback(r.close,s.entryHigh)
}
export function planLabel(r:Row){
 const review=reviewState(r)
 if(review)return review.historical?review.date.slice(5)+' 复核':review.data.label
 if(r.plan?.paused)return '旧计划暂停'
 if(!r.plan||stalePlan(r))return '计划到期'
 if(r.note)return r.note
 if(!current(r)||r.note)return snapshotPrice(r)?'等待收盘更新':'收盘待核'
 if(day()<r.plan.validOn)return r.plan.validOn.slice(5)+' 待复核'
 const x=status(marketOf(r.symbol))
 return !x.live?x.label+' · 待核':!current(r)?'收盘待核':'盘中待核'
}

export const inside=(r:Row,first=false)=>gap(r,first)===0
export const enabled=(r:Row)=>!!r.study?.eligible&&snapshotPrice(r)&&!staleStudy(r)
export const waiting=(r:Row)=>enabled(r)&&!r.plan
export const planReady=(r:Row)=>!!r.plan&&day()===r.plan.validOn&&!stalePlan(r)&&current(r)&&!r.note
export const inDate=(r:Row)=>planReady(r)&&status(marketOf(r.symbol)).live
export function band(text=''){const m=text.match(/(\d+\.?\d*)\s*[–—~-]\s*(\d+\.?\d*)/);return m?[+m[1],+m[2]]:null}
// A verified close is historical during the next session. Never compute a live trade distance from it.
export const planHint=(r:Row)=>{
 const review=reviewState(r)
 if(review)return review.historical?'仅回看':review.date.slice(5)+' 盘中复核'
 return stalePlan(r)?'仅回看':inDate(r)?'盘中看提醒':!current(r)?(snapshotPrice(r)?'等待收盘更新':'收盘待核'):'计划日 '+r.plan!.validOn.slice(5)
}
export const researchLink=(symbol:string)=>monitor+'?view=research&q='+encodeURIComponent(symbol)
export const sectorLink=(sector:string,permission='')=>monitor+'?sector='+encodeURIComponent(sector)+(permission?'&perm='+encodeURIComponent(permission):'')
export const localDate=(date:string)=>!date?'尚无记录':date.length===10?date:isNaN(Date.parse(date))?'待核':new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(date))
export const prefKey=(k:string)=>(token()?'desk.v3.':'public.v1.')+k
export function usePref(k:string,first:string,force?:string|null){
 const key=prefKey(k)
 const [v,sv]=React.useState(()=>{try{return force??sessionStorage.getItem(key)??first}catch{return first}})
 const change=(next:string)=>{sv(next);try{if(force==null)sessionStorage.setItem(key,next)}catch{}}
 return [v,change] as const
}
export function useOutlook(busy:boolean){
 const t=token(), today=day()
 // openPlans already checked the tracking edition. No extra request for account data.
 const plan=t?cache.get('strategies.enc'):undefined
 const pair=plan&&plan.key===t&&!snapshot.busy&&snapshot.version&&plan.value?.version===snapshot.version
  ?plan.value.outlookPair:undefined
 // A lock, day change or refresh invalidates the prior result even before effect cleanup.
 const view=React.useMemo(()=>({}),[t,today,busy,pair])
 type Outlook=Awaited<ReturnType<typeof readPairedOutlook>>
 const [out,set]=React.useState<{view:object,value:Outlook}>()
 React.useEffect(()=>{
  if(busy)return
  let active=true
  const current=()=>active&&token()===t&&day()===today
  const access=t?{
   pair,
   async load(){
    if(!current())throw Error()
    return (await source('context.enc')).arrayBuffer()
   },
   async open(text:string){return current()?decrypt(text,t):null}
  }:undefined
  source('outlook.json').then(r=>r.arrayBuffer())
   .then(bytes=>readPairedOutlook(bytes,today,access))
   .then(value=>{if(current())set({view,value})})
   .catch(()=>{if(current())set({view,value:null})})
  return ()=>{active=false}
 },[view,t,today,busy,pair])
 return out?.view===view?out.value:undefined
}
