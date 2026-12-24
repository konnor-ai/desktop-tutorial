// Exchange-local dates only. Missing dates never imply a holiday or an open session.
export type Market='A'|'HK'
export type Calendar=Record<Market,Record<string,number>>
export const localDay=(now=new Date())=>new Date(now.getTime()+8*3600000).toISOString().slice(0,10)
export const marketOf=(symbol:string):Market=>symbol.endsWith('.HK')?'HK':'A'
export function board(symbol:string){
 if(symbol.endsWith('.HK'))return '港股'
 if(/^(5|15|16|18)/.test(symbol))return '场内 ETF'
 if(/^30/.test(symbol))return '创业板'
 if(/^68/.test(symbol))return '科创板'
 return /^(60|00)/.test(symbol)?'主板':'其他'
}
const minutesInChina=(now:Date)=>((now.getUTCHours()+8)%24)*60+now.getUTCMinutes()
const knownClose=(n:number)=>Number.isInteger(n)&&n>=0&&n<1440
function previousSession(m:Market,sessions:Calendar,now:Date){
 for(let i=1;i<=15;i++){
  const prior=localDay(new Date(now.getTime()-86400000*i))
  const end=sessions[m]?.[prior]
  if(!knownClose(end))break
  if(end>0)return prior
 }
 return ''
}
function exchangeDay(m:Market,day:string,sessions:Calendar){
 if(!/^\d{4}-\d\d-\d\d$/.test(day))return
 const date=new Date(day+'T00:00:00+08:00'),end=sessions[m]?.[day]
 if(Number.isFinite(date.getTime())&&localDay(date)===day&&knownClose(end)&&end>0)return date
}
// Same-day revisions can change the range, never imply an intervening price move.
export function verifiedPrevious<T extends {tradeDate:string;close:number}>(
 symbol:string,day:string,previous:T|undefined,sessions:Calendar
):T|undefined{
 if(!previous||!Number.isFinite(previous.close)||previous.close<=0||!previous.tradeDate)return
 const market=marketOf(symbol),date=exchangeDay(market,day,sessions)
 if(date&&(previous.tradeDate===day||previous.tradeDate===previousSession(market,sessions,date)))return previous
}
type CloseRecord={symbol:string;name:string;currency:string;tradeDate:string;close:number}
// Project from the public feed before combining it with any private positions.
export function publicCloseRows(rows:(CloseRecord & {note?:string})[],sessions:Calendar):CloseRecord[]{
 return rows.filter(r=>(!r.note||r.note==='休市')&&Number.isFinite(r.close)&&r.close>0&&
   r.currency===(marketOf(r.symbol)==='A'?'人民币':'港元')&&exchangeDay(marketOf(r.symbol),r.tradeDate,sessions))
  .map(({symbol,name,currency,tradeDate,close})=>({symbol,name,currency,tradeDate,close}))
}
export function phase(m:Market,sessions:Calendar,now=new Date()){
 const d=localDay(now),time=minutesInChina(now)
 const close=sessions[m]?.[d]
 if(!knownClose(close))return {label:'日历待核',live:false,expected:''}
 const label=!close?'休市':time<570?'盘前':time>=close?'已收盘':time>=(m==='A'?690:720)&&time<780?'午休':'盘中'
 const expected=close&&time>=close?d:previousSession(m,sessions,now)
 return {label,live:label==='盘中',expected}
}

// A market can finish trading before its daily batch is published. The previous
// session is for browsing only. Never change the strict close used by plans.
export function trackingPhase(m:Market,sessions:Calendar,latest:string,now=new Date()){
 const state=phase(m,sessions,now)
 const pending=state.label==='已收盘' && !!latest && latest<state.expected &&
   latest===previousSession(m,sessions,now)
 return {...state,displayDay:pending?latest:state.expected,pending,
   due:pending && minutesInChina(now)>=16*60+30}
}
export function pullback(close:number,bound:number){
 const pct=(close-bound)*100/close
 return pct>0&&pct<0.05?'不足 0.1%':(Math.round((pct+1e-10)*10)/10).toFixed(1)+'%'
}
export function matching(approved:string[],actual:string[]){
 if(!Array.isArray(approved)||!Array.isArray(actual)||approved.length!==actual.length)return false
 const set=new Set(actual)
 return set.size===actual.length&&new Set(approved).size===set.size&&approved.every(k=>set.has(k))
}
export function alternatives<T extends {symbol:string,industry:string,permission:string,rank:number}>(f:T,all:T[]){
 return all.filter(x=>x.industry===f.industry&&x.permission==='主板'&&x.rank>f.rank).sort((a,b)=>a.rank-b.rank)
}
