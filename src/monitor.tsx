import {eventHref,eventLabel,safeEvent} from './event-version'
import {metric} from './rank-update'
import {watchCoverage,entryMarker,validWatchRange} from './watch-coverage'
import {ReviewNote} from './ReviewNote'
import {reviewState} from './position-review'
import {DisplaySettings} from './nav'
import {Controls,useLists,toggle,listsReady} from './organize'
import {FreshnessPanel} from './FreshnessPanel'
import {closeChange,comparable} from './close-change'
import {Daily} from './today'
import {Comparer} from './compare'
import {StyleFlag,Legend,PriceScale,SheetDialog,Lead,Pool,Proximity} from './visual'
import {token,current,planReady,snapshotPrice,marketOf,board,trackingStatus,remaining,planLabel} from './desk-data'
import React from 'react'
import {reviewStatus} from './outlook'
import {pullback} from './session'
import {CircleAlert,RefreshCw,ChevronRight,ArrowUpRight,Table2,LayoutGrid,ArrowRight,FileText,Clock3,ChevronDown,ChevronUp,Search,ListFilter,Star,ArrowUpDown,X,ScanSearch} from 'lucide-react'
import {Row,Firm,root,args,modes,day,stalePlan,staleStudy,monitor,jump,gap,label,inside,enabled,waiting,inDate,planHint,prefKey,usePref,useDesk,useOutlook} from './desk-data'
const Research=React.lazy(()=>import('./research'))
const Review=React.lazy(()=>import('./review').then(m=>({default:m.Review})))
export type Desk=ReturnType<typeof useDesk>
export const unique=(a:string[])=>[...new Set(a.filter(Boolean))]
const who=(r:Row)=>r.plan?planLabel(r):label(r)
function state(r:Row){
 if(!snapshotPrice(r)||r.plan&&stalePlan(r)||!r.plan&&r.study&&staleStudy(r))return 'quiet'
 return r.plan?(inDate(r)?'amber':'quiet'):!r.study?.eligible?'quiet':r.close<(r.study.entryLow||r.study.low)?'red':inside(r,true)?'blue':inside(r)?'jade':near(r)?'amber':'soft'
}
function summary(rows:Row[]){
 const watched=rows.filter(r=>r.study)
 const suspended=watched.filter(staleStudy)
 const missing=rows.filter(r=>!snapshotPrice(r)&&!current(r))
 const shut=watched.filter(r=>r.note==='休市')
 return {suspended,missing,shut,expired:watched.length>0&&suspended.length===watched.length}
}
function reviewReason(r:Row,first:boolean){
 const s=r.study
 if(!s)return '缺少研究区间'
 if(s.paused)return s.review?.trim()||'区间已暂停，等待复核'
 if(staleStudy(r))return '区间已到期或有效期待核'
 if(r.note==='休市')return '市场休市，等待下次收盘'
 if(!snapshotPrice(r))return r.note||'收盘价或交易日期待核'
 const [low,high]=first?[s.entryLow,s.entryHigh]:[s.low,s.high]
 if(!low||!high||low<=0||high<low||!Number.isFinite(high))return first?'首笔区间待核':'观察区间待核'
 return ''
}
const candidate=(r:Row)=>!!r.study?.eligible&&!r.plan
const scoped=(key:string)=>['first','ready','near'].includes(key)
function coverageFor(rows:Row[],key:string){
 const list=rows.filter(r=>scoped(key)||key==='open'?candidate(r):key==='eligible'?r.study?.eligible:
  key==='refIn'?r.study&&!r.study.eligible:r.study)
 return watchCoverage(list,r=>reviewReason(r,key==='first'),filters[key])
}
type Coverage=ReturnType<typeof coverageFor>
function CoverageLine({result,label,partial}:{result:Coverage;label:string;partial?:boolean}){
 const {checked,pending,count}=result
 const line=<span className="coverage-line">
  <strong>{label} {count}{checked.length>0&&' 只'}</strong>
  <span>已核 {checked.length} 只</span><span>待复核 {pending.length} 只</span>
  {partial&&<small>仅统计公开研究，未排除持仓</small>}
 </span>
 return <div className="watch-coverage">
  {pending.length?<details open={!result.hits.length}>
   <summary>{line}<span className="coverage-toggle">复核原因 <ChevronDown size={14}/></span></summary>
   <ul>{pending.map(({row,reason})=><li key={row.symbol}>
    <a href={jump(row.symbol)}><span><b>{row.name}</b> <small>{row.symbol}</small></span>
     <span>{reason}</span><ChevronRight size={14}/></a>
   </li>)}</ul>
  </details>:line}
 </div>
}
function PriorCloses({d}:{d:Desk}){
 if(!d.fallback?.length)return null
 return <section className="prior-closes" aria-label="上次核对的公开收盘价">
 <h2>上次核对的公开收盘价 · {d.fallback.length} 只</h2>
 <p>仅供回看。完整数据更新后，页面会自动恢复筛选。</p>
 <table><thead><tr><th>名称 / 代码</th><th>交易日</th><th>收盘价</th></tr></thead>
 <tbody>{d.fallback.map(r=><tr key={r.symbol}>
 <th scope="row">{r.name}<small>{r.symbol}</small></th>
 <td><time dateTime={r.tradeDate}>{r.tradeDate}</time></td>
 <td>{r.currency==='港元'?'HK$':'¥'}{price(r.close)}</td>
 </tr>)}</tbody></table></section>
}
export function Head({title,note,d}:{title:string;note:string;d:Desk}){
 const {suspended,missing,expired,shut}=summary(d.rows)
 const [expanded,setExpanded]=React.useState(false)
 const markets=(['A','HK'] as const).flatMap(m=>{
  const rows=d.rows.filter(r=>marketOf(r.symbol)===m)
  const dates=unique(rows.map(x=>x.tradeDate)).sort()
  const state=trackingStatus(m)
  return rows.length?[{...state,name:m==='A'?'A 股':'港股',dates,
    waiting:state.pending&&rows.some(snapshotPrice)}]:[]
 })
 const date=markets.map(m=>m.name+' '+(m.dates.length===1?m.dates[0].slice(5).replace('-','/'):'多个日期')).join(' · ')
 const pending=markets.filter(m=>m.waiting)
 const trading=markets.filter(m=>m.live).map(m=>m.name).join('、')
 const closed=pending.map(m=>m.name).join('、')
 const prior=unique(pending.map(m=>m.displayDay))
 const snapshotDay=prior.length===1?prior[0].slice(5).replace('-','/'):'各自上一交易日'
 const locked=!token()
 return <><div className="ds-head"><div><h1 title={note}>{title}</h1></div>
 <div className="desk-tools"><DisplaySettings/>
 {!locked&&title!=='今日关注'&&d.hub&&<Comparer d={d}/>}
 </div></div>
 <div className="ds-meta">
 <button className="meta-dates" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)} title="查看交易日与市场状态"><Clock3 size={14}/><span className="meta-stamp">{date?<>{date} 收盘<span className="meta-kind">快照</span></>:d.error?'更新未完成':'收盘核对中'}</span><ChevronDown size={12}/></button>
 <span className="meta-state">非实时<i/><span role="status">{d.busy?'正在核对':d.error?'等待重试':d.message}</span>
 <button className="ds-refresh" onClick={d.refresh} disabled={d.busy} aria-label="检查更新" title="检查更新"><RefreshCw size={14}/></button></span>
 </div>
 {expanded&&<div className="meta-more">{markets.map(m=>
  <span key={m.name}>{m.name} {m.dates.join(' / ')} · {m.label}{m.waiting&&' · 等待更新'}</span>)}
 {d.checked&&<span>本页核对时间（北京）{new Date(d.checked).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false})}</span>}
 <span>页面在前台时每 5 分钟检查收盘更新</span>
 <span>{d.message}</span><button onClick={d.refresh} disabled={d.busy}>{d.busy?'核对中':'检查更新'}</button></div>}
 {pending.length>0?<div className="session-note" role="status">
  <strong>{closed}已收盘</strong>{trading&&'，'+trading+'交易中'}。{pending.some(m=>m.due)?'今日收盘数据尚未发布':'预计 16:30 开始更新'}，
  {pending.length<markets.length&&!trading?closed:'当前'}仍按 {snapshotDay} 收盘价筛选。
 </div>:trading&&<div className="session-note">{trading}交易中，页面显示上次收盘数据。{!locked&&'盘中触发请看提醒。'}</div>}
 {d.error?<div className="ds-alert" role="alert">{d.message}，已暂停到价判断。<button onClick={d.refresh} disabled={d.busy}>{d.busy?'核对中':'重试'}</button></div>:null}
 {(suspended.length>0||missing.length>0||shut.length>0||d.partial&&!d.error)&&
  <CoverageNotice {...{suspended,missing,shut,expired}} partial={!!d.partial}/>}
 </>
}

// Explain the existing counts without turning an unavailable quote into a signal.
// A row can be both on holiday and outside the validity period. Show it once.
function CoverageNotice({suspended,missing,shut,expired,partial}:ReturnType<typeof summary>&{partial:boolean}){
 const rows=Array.from(new Set([...suspended,...missing,...shut]))
 const message=<span role="status">
  <span className="status-scope">全部跟踪中，</span>{expired?'全部研究区间已到期或暂停，等待复核。':suspended.length>0?suspended.length+' 只研究区间已停用。':''}
  {missing.length>0&&missing.length+' 只收盘或交易日待核。'}
  {shut.length>0&&<span className="status-holiday">{shut.length} 只休市，保留上次收盘。</span>}{partial&&'持仓未核实。'}仅统计可核实项目。
 </span>
 if(!rows.length)return <div className="ds-alert">{message}</div>
 return <details className="status-breakdown">
  <summary><CircleAlert aria-hidden="true" size={17}/>{message}
   <span className="status-action"><span>查看明细</span><span>收起明细</span><ChevronDown aria-hidden="true" size={16}/></span>
  </summary>
  <ul aria-label="全部跟踪中需复核的项目">{rows.map(r=>{
   const notes=[
    suspended.includes(r)&&(r.study?.paused?'区间暂停':'区间已到期或有效期待核'),
    missing.includes(r)&&'收盘或交易日待核',
    shut.includes(r)&&'休市 · 保留上次收盘',
   ].filter(Boolean)
   return <li key={r.symbol}><a href={jump(r.symbol)}>
    <span>{r.name} <small>{r.symbol}</small></span>
    <span>{notes.join(' · ')}
     {token()&&suspended.includes(r)&&r.study?.review&&<small>{r.study.review}</small>}
    </span><ChevronRight size={16} aria-hidden="true"/>
   </a></li>
  })}</ul>
 </details>
}
function Gauge({row:r}:{row:Row}){
 const s=r.study
 if(!s||!validWatchRange(s)||staleStudy(r)||!snapshotPrice(r))return null
 return <div className="detail-scale"><PriceScale r={r} expanded/><Legend entry={entryMarker(r)}/></div>
}
export function Evidence({f}:{f:Firm}){
 return <section className="ds-evidence">
 <div className="ds-facts"><span>{f.date||'日期待核'} 收盘 · {f.price||'—'} {f.currency}</span><span>滚动 PE {metric(f.pe)}</span><span>PB {metric(f.pb)}</span><span>{f.pct?'正 PE 分位 '+f.pct[0]+'% · '+f.pct[1]+' 天':Number(f.pe)<0?'亏损不计市盈率分位':'历史分位待核'}</span></div>
 <p><b>{f.researchedOn} 研究判断</b>2027 预测 PE {f.forward||'—'} · 预期计入 {f.priced||'待核'}</p>
 <p><b>业务与订单</b>{f.evidence||f.thesis}</p>
 <p><b>业绩</b>{f.period} · 营收同比 {f.revenue||'—'} · 归母同比 {f.income||'—'} · 经营现金流 {f.cash||'—'} 亿 {f.unit}</p>
 <p><b>估值判断</b>{f.value}</p><p><b>下次核对</b>{f.next}</p>
 {f.news&&<p><b>公告记录</b>{f.news}</p>}
 {f.url?.startsWith('https://')&&<a target="_blank" rel="noreferrer" href={f.url}>公司披露 ↗</a>}　{f.newsURL&&<a target="_blank" rel="noreferrer" href={f.newsURL}>公告原文 ↗</a>}
 </section>
}
export function Alt({name}:{name?:string}){
 if(!name)return null
 const code=name.match(/[\d]{5,6}\.(?:SZ|SH|HK)/)?.[0]
 return <p>主板候补　{code?<a href={monitor+'?view=research&q='+code}>{name} ↗</a>:name}</p>
}
function HeldPlan({r}:{r:Row}){
 const p=r.plan
 if(!p)return null
 const historical=!planReady(r)
 const review=reviewState(r)
 const title=stalePlan(r)?p.validOn+' 旧计划 · 仅回看':!snapshotPrice(r)?'收盘待核 · 仅回看':day()<p.validOn?'待生效 · 仅 '+p.validOn+' 有效':planLabel(r)+' · 计划日 '+p.validOn
 const details=<>
 {inDate(r)&&<p className="ds-alert">这里只有上次收盘价。盘中是否触发，请以核实过的提醒为准。</p>}<p>{p.priority} · 计划日 {p.validOn}</p><p><b>减仓</b>{p.reduce}</p><p>{p.trigger}</p><p><b>回补</b>{p.cover}</p>
 <p><b>做 T</b>{p.t}</p><p><b>取消</b>{p.cancel}</p><details><summary>加仓限制与经营条件</summary><p>{p.limit}</p><p>{p.business}</p><p>{p.guard}</p></details>
 </>
 return <section className="watch-held is-personal">{review&&<ReviewNote review={review}/>}{historical?<details className="retired"><summary>{title}</summary>{details}</details>:<><b>{title}</b>{details}</>}
 {r.symbol.endsWith('.HK')?null:<a href={root+'h/?stock='+r.symbol}>持仓详情与 K 线 ↗</a>}</section>
}
export function Body({r,f,extra}:{r:Row;f?:Firm;extra?:React.ReactNode}){
 const s=r.study,p=r.plan,liveStudy=!!s&&!staleStudy(r)&&snapshotPrice(r)
 return <div className="ds-body"><div className="stock-quote"><b>{r.currency==='港元'?'HK$':'¥'}{r.close}</b><span className={'ds-tag '+state(r)}>{who(r)}</span></div>
 <div className="ds-facts"><b>{r.industry}</b><span>{r.tradeDate} 收盘 · {r.currency}</span>{s&&<span>{s.permission} · <StyleFlag value={s.style}/> · {s.researchRank?'行业综合':'跟踪表原'}排名第 {s.researchRank??s.rank} 名</span>}</div>
 <p className="ds-note close-change">{closeChange(r,snapshotPrice(r),!!liveStudy)}</p>
 <Controls code={r.symbol} tracked held={!!p} canCompare={!!f}/>
 {r.note&&<p>保留原收盘 · {r.note}</p>}
 {p&&<HeldPlan r={r}/>}
 {s&&!liveStudy&&<details className="retired"><summary>{staleStudy(r)?'区间到期或暂停 · 查看历史观察区间':'收盘待核 · 查看历史区间'}</summary>
 <p>{r.tradeDate} 快照，仅供回看。原观察 {s.watch}，原首笔 {s.entry}。</p><p>原有效期至 {s.validThrough} · {s.review}</p><p>{s.check}</p>{!extra&&<Alt name={s.alternative}/>}</details>}
 {s&&liveStudy&&<><Gauge row={r}/><p><b>观察区间</b>{s.watch}　{s.distanceText}</p>
 <p><b>{r.plan?'原首笔模型 · 已持有':s.eligible?'首笔建仓':'首笔模型 · 仅研究'}</b>{s.entry}　{s.entryHigh!==null?s.entryDistanceText:''}</p>
 {!p&&s.eligible&&<p><b>从收盘价算</b>{remaining(r)}</p>}<p><b>还需核实</b>{s.check}</p>{!extra&&<Alt name={s.alternative}/>}
 <p>有效至 {s.validThrough} · 经营核对 {s.businessDate}　<a href={s.businessEvidence} target="_blank" rel="noreferrer">核验依据 ↗</a></p><p>{s.review}</p></>}
 {extra}
 {f&&<details open={!!extra}><summary>订单、业绩与估值</summary><Evidence f={f}/></details>}
 </div>
}
export function Connections({r,d}:{r:Row,d:Desk}){
 const unlocked=!!token()
 const events=unlocked&&d.hub?.events?.filter(e=>safeEvent(e)&&e.symbol===r.symbol).slice(0,4)||[]
 return <div className="stock-links">
 {unlocked&&d.hub?.eventGap&&<small>事件修订待核</small>}
 {events.length>0&&<><b className="is-personal">相关记录</b>{events.map(e=><a className="is-personal" key={e.id} href={eventHref(monitor,e)}>{e.title} · {eventLabel(e)} ↗</a>)}</>}
 {r.study&&<a href={monitor+'?view=research&q='+encodeURIComponent(r.symbol)}>{unlocked?'查行业排名、订单与估值':'查看行业研究'} ↗</a>}
 {unlocked&&r.plan&&<a href={monitor+'?view=review&stock='+r.symbol}>核对提醒与成交记录 ↗</a>}
 </div>
}
function Mini({r}:{r:Row}){
 return <a className="ds-mini" href={jump(r.symbol)}><div><b>{r.name}</b><small>{r.symbol} · {r.industry}</small></div><div><b>{r.plan?who(r):remaining(r)}</b><small>收盘 {r.close} {r.currency}{!r.plan&&r.study?.entryHigh?' · 上沿 '+r.study.entryHigh:''}</small></div><ChevronRight size={16}/></a>
}
const priority=(r:Row)=>r.plan?(!planReady(r)?85:r.plan.order):!r.study?.eligible?100:!snapshotPrice(r)||staleStudy(r)?80:r.close<(r.study.entryLow||r.study.low)?10:inside(r,true)?11:inside(r)?12:gap(r,false)<=.0300001?13:14
export function intervalChanged(r:Row){
 const a=r.previous,s=r.study
 return !!(a?.low&&a.high&&s&&snapshotPrice(r)&&!staleStudy(r)&&comparable(r,true)&&(a.low!==s.low||a.high!==s.high||a.entryLow!==s.entryLow||a.entryHigh!==s.entryHigh))
}
function Headlines({rows}:{rows:Row[]}){
 const list=rows.filter(r=>r.study&&(comparable(r)||intervalChanged(r))&&snapshotPrice(r)&&!staleStudy(r))
 const changes=list.flatMap(r=>{
  const a=r.previous!,s=r.study!
  if(!a.low||!a.high)return []
  const kind=intervalChanged(r)?'区间有调整':
   r.close<s.low&&a.close>=a.low?'跌破观察下沿':
   inside(r,true)&&a.entryLow&&a.entryHigh&&(a.close<a.entryLow||a.close>a.entryHigh)?(s.eligible&&!r.plan?'进入首笔区间 · 待核':'进入参考区间'):
   inside(r)&&(a.close<a.low||a.close>a.high)?'已回到观察区间':!inside(r)&&a.close>=a.low&&a.close<=a.high?'离开观察区间':''
  return kind?[{r,kind}]:[]
 })
 return <section className="ds-panel latest"><div className="ds-title"><h2>与上次收盘相比</h2>{!!token()&&<a href={monitor+'?view=review'}>公告与复盘 ↗</a>}</div>
 {!list.length?<p className="ds-note">暂无可比的上次收盘。下一次有效更新后显示变化。</p>:<>
 <small>可比较 {list.length} 只 · {changes.length} 只变化</small>
 {changes.map(({r,kind})=><a className="ds-mini" key={r.symbol} href={jump(r.symbol)}><b>{r.name} · {r.symbol}</b><span>{kind} ↗</span></a>)}</>}
 </section>
}
const near=(r:Row)=>!!(r.study&&waiting(r)&&r.close>r.study.high&&gap(r,false)<=.0300001)
function Snapshot({d}:{d:Desk}){
 const unlocked=!!token()
 const held=d.rows.filter(r=>r.plan)
 const first=coverageFor(d.rows,'first'),ready=coverageFor(d.rows,'ready'),closeBy=coverageFor(d.rows,'near'),ref=coverageFor(d.rows,'refIn')
 const open=first.checked
 const toplist=(xs:Row[])=>[...xs].sort((a,b)=>gap(a,true)-gap(b,true)||priority(a)-priority(b)||a.symbol.localeCompare(b.symbol))
 const risks=open.filter(atRisk)
 const active=held.filter(inDate)
 const incomplete=!!(first.pending.length||d.partial)
 const coverage=d.partial?'未排除持仓':unlocked&&held.length?'不含已持有':''
 const stats=[
 unlocked?['持仓计划',held.length||'—',held.length?active.length+' 条处于交易时段':d.partial?'读取待核':'暂无计划','held']:
 ['全部跟踪',d.rows.length,'A 股与港股','all'],
 ['接近观察',closeBy.count,closeBy.pending.length?closeBy.summary:'上沿外 3% 以内','near'],
 ['主板观察区间内',ready.count,ready.pending.length?ready.summary:coverage||'按收盘价统计','ready'],
 ['主板首笔区间内',first.count,first.summary,'first'],
 ['仅研究到价',ref.count,ref.pending.length?ref.summary:'受限或仅参考','refIn']] as const
 const out=useOutlook(d.busy)
 const work=[...toplist(risks),...toplist(open.filter(r=>!risks.includes(r)&&(inside(r)||near(r))))]
 const heldRows=held.slice().sort((a,b)=>Number(inDate(b))-Number(inDate(a))||a.plan!.order-b.plan!.order)
 const verified=first.hits.length
 const justWatching=open.filter(r=>inside(r)&&!inside(r,true)).length
 const nearby=open.filter(r=>near(r)&&!inside(r,true)).length
 const title=d.partial?'持仓读取不完整':risks.length?risks.length+' 只跌破下沿，先核风险':
  !open.length?(incomplete?'主板首笔区间待复核':'暂无主板样本'):'主板首笔到价 '+verified+' 只'
 const [link,action]=d.partial?[undefined,'重新读取']:risks.length?[monitor+'?scope=all','复核跟踪']:
  verified||incomplete?[monitor+'?scope=first',verified?'查看首笔条件':'查看复核原因']:unlocked&&held.length?[root+'h/','查看持仓']:[monitor+'?scope=all','查看全部跟踪']
 const note=d.partial?'持仓未核实，暂时无法排除已持有的股票。':unlocked&&held.length?(active.length?'盘中条件和送达状态请查看实际提醒。':'当前为收盘复核。'):''
 const news=unlocked&&d.recent?.filter(safeEvent)||[]
 const emphasis=risks.length?'低于下沿需先排查风险':verified?'先核订单兑现和止跌条件':incomplete?'部分区间或行情待复核':justWatching||nearby?'仅观察 '+justWatching+' 只　接近观察 '+nearby+' 只':'暂无接近观察位的主板候选'
 return <><Head d={d} title="今日关注" note="投资观察　/　收盘速览"/>
 {d.error?<PriorCloses d={d}/>:<FreshnessPanel d={d} outlook={out}/>}
 {!!d.rows.length&&<>
 <div className="day-grid">
 <Lead title={title} emphasis={emphasis} note={note+'到价后仍需核实。'} link={link} retry={d.refresh} action={action}/>
 <Pool counts={[verified,justWatching,nearby,open.length-verified-justWatching-nearby]} total={open.length+first.pending.length} coverage={coverage}/>
 </div>
 <Daily d={d}/>
 <div className="day-grid">
 <Proximity risk={risks.length>0} rows={work.slice(0,5)} incomplete={incomplete} coverage={coverage}/>
 {!unlocked?<Headlines rows={d.rows}/>:news.length?<section className="ds-panel today-news"><div className="ds-title"><h2>最近变化</h2><a href={monitor+'?view=review'}>查看复盘 <ArrowRight size={15}/></a></div>
 <div className="bulletins">{news.slice(0,4).map(e=><a className="ds-mini" key={e.id} href={eventHref(monitor,e)}><i><FileText size={17}/></i><div><b>{e.title}</b><small>{d.rows.find(r=>r.symbol===e.symbol)?.name} · {e.symbol}</small><small>{eventLabel(e)}</small></div><ChevronRight size={15}/></a>)}</div></section>:<section className="ds-panel bulletin-empty"><h2>公告与持仓变化</h2><p>{d.hub?.eventGap?'事件修订待核':d.partial?'读取失败，请重新检查。':'暂无可核对的近期事件。'}</p></section>}
 </div>
 <section className="ds-metrics">{stats.map(([t,n,info,v])=><a key={v} href={monitor+'?scope='+v}><span>{t}<ArrowUpRight size={14}/></span><b>{n}</b><small>{info}</small></a>)}</section>
 <div className={unlocked?'ds-split more-today':'more-today'}>{unlocked&&<section className="ds-panel"><div className="ds-title"><h2>持仓风险与计划</h2><a href={monitor+'?scope=held'}>全部持仓 ↗</a></div>
 {held.length?heldRows.slice(0,5).map(r=><Mini key={r.symbol} r={r}/>):<p>{d.partial?'读取持仓失败，请检查更新后重试。':'暂无持仓计划。'}</p>}</section>}
 <div>{unlocked&&<Headlines rows={d.rows}/>}
 <section className="ds-panel"><div className="ds-title"><h2>市场判断</h2><a href={monitor+'?view=research'}>观点与行业排名 ↗</a></div>
 {out?<><small>{out.date} 更新 · {reviewStatus(out.validThrough,day())}</small><p>{out.validThrough&&out.validThrough<day()?'上期判断已到期，可在研究页查看历史依据。':out.summary}</p></>:<p>{out===undefined?'正在读取观点…':'观点未载入，请检查更新。'}</p>}
 <a href={root+'#industry'}>行业强弱与轮动 →</a></section></div></div>
 </>}</>
}

function savedBoard(){try{return sessionStorage.getItem(prefKey('rp'))==='主板'?'主板':''}catch{return ''}}
export function Select({name,v,change,options}:{name:string;v:string;change:(v:string)=>void;options:Record<string,string>}){
 return <label>{name}<select value={v} onChange={e=>change(e.target.value)}>{Object.entries(options).map(([k,t])=><option key={k} value={k}>{t}</option>)}</select></label>
}
export const opts=(all:string,xs:string[])=>Object.fromEntries([['',all],...unique(xs).map(s=>[s,s])])
const filters:Record<string,(r:Row)=>boolean>={
 held:r=>!!r.plan,eligible:enabled,open:waiting,research:r=>!!r.study,
 inside:r=>inside(r),ready:r=>waiting(r)&&inside(r),first:r=>waiting(r)&&inside(r,true),
 refIn:r=>!r.study?.eligible&&inside(r),near,only:r=>!!r.study&&!r.study.eligible
}
const scopes:Record<string,string>={'':'全部',held:'持仓复核',open:'主板首笔候选',eligible:'主板有首笔区间',research:'行业研究',inside:'收盘在观察区间',near:'接近观察上沿',ready:'主板观察',first:'主板首笔到价',refIn:'仅研究到价',only:'仅研究或压力测试'}
const watchTabs:Record<string,string>={'':'全部',ready:'主板观察',first:'首笔到价',near:'接近观察',only:'仅研究',held:'持仓'}
const watchSorts:Record<string,string>={...modes,entry:'距首笔最近',far:'距首笔最远',high:'收盘价从高到低',low:'收盘价从低到高'}
const omitOptions=(options:Record<string,string>,...keys:string[])=>Object.fromEntries(Object.entries(options).filter(([k])=>!keys.includes(k)))
// The combined rank belongs to the private view. Public research has its own ranking.
const publicScopes=omitOptions(scopes,'held'),publicTabs=omitOptions(watchTabs,'held'),publicSorts=omitOptions(watchSorts,'risk','rank')
const groups={star:'我的收藏',pin:'置顶',hide:'已隐藏'} as const
type ListName=keyof typeof groups
const unit=(r:Row)=>r.currency==='人民币'?'元':r.currency
const price=(n:number)=>n.toFixed(Math.abs(n*100-Math.round(n*100))>1e-7?3:2)
function watchGap(r:Row){
 const s=r.study
 if(!waiting(r)||!s?.entryLow||!s.entryHigh||r.close<=s.entryHigh)return null
 return {amount:price(r.close-s.entryHigh),pct:pullback(r.close,s.entryHigh)}
}
const atRisk=(r:Row)=>waiting(r)&&r.close<(r.study!.entryLow||r.study!.low)
function compareRows(mode:string,pins:string[]){
 const sort=(r:Row)=>mode==='rank'?r.study?.researchRank??r.study?.rank??99:mode==='risk'?r.plan?.order??99:
  mode==='priority'?priority(r):mode==='low'?r.close:mode==='high'?-r.close:
  mode==='far'?(waiting(r)&&Number.isFinite(gap(r,true))?-gap(r,true):Infinity):gap(r,mode==='entry')
 return (a:Row,b:Row)=>
  (mode==='priority'?Number(pins.includes(b.symbol))-Number(pins.includes(a.symbol)):0)||
  (mode==='rank'?a.industry.localeCompare(b.industry,'zh'):0)||
  (mode==='entry'||mode==='far'?Number(waiting(b))-Number(waiting(a)):0)||
  sort(a)-sort(b)||priority(a)-priority(b)||gap(a,true)-gap(b,true)||a.symbol.localeCompare(b.symbol)
}

// Scale the verified range and close together. Reference-only rows have no actionable entry marker.
function WatchRange({r}:{r:Row}){
 const s=r.study
 if(!s||!validWatchRange(s)||r.plan||!snapshotPrice(r)||staleStudy(r))return null
 const entry=entryMarker(r)
 const min=Math.min(s.low,r.close,entry?s.entryLow!:s.low),max=Math.max(s.high,r.close,entry?s.entryHigh!:s.high)
 if(!(max>min))return null
 const x=(n:number)=>(n-min)/(max-min)*100
 const band=(l:number,h:number)=>({left:x(l)+'%',width:(x(h)-x(l))+'%'})
 const description='观察 '+s.watch+(entry?' · 首笔 '+s.entry:' · 仅研究')+' · 收盘 '+r.close+' '+r.currency
 return <span className="watch-range" role="img" aria-label={description} title={description}>
 <i style={band(s.low,s.high)}/>{entry&&<i className="inner" style={band(s.entryLow!,s.entryHigh!)}/>}<b style={{left:x(r.close)+'%'}}/>
 </span>
}

function WatchDetail({r,d}:{r:Row,d:Desk}){
 const s=r.study,f=d.hub?.stocks.find(v=>v.symbol===r.symbol),lists=useLists()
 const starred=lists.star.includes(r.symbol)
 const live=s&&snapshotPrice(r)&&!staleStudy(r)
 const entry=entryMarker(r)
 const distance=watchGap(r)
 const change=closeChange(r,snapshotPrice(r),!!live)
 const [review,...rest]=s?.review.split('，')||[]
 return <div className="watch-detail">
 <div className="watch-name"><h2>{r.name}</h2>
 {!!token()&&<button aria-label={starred?'取消收藏':'收藏股票'} aria-pressed={starred} disabled={!listsReady()} onClick={()=>toggle(r.symbol,'star')}><Star size={17} fill={starred?'currentColor':'none'}/></button>}</div>
 <div className="watch-code">{r.symbol} <i/> {s?.permission||board(r.symbol)} <i/> {r.industry}</div>
 <div className="watch-price"><div><span><i className="watch-mark close"/>{r.tradeDate.slice(5).replace('-','/')} 收盘价</span>
 <strong>{price(r.close)}<small>{unit(r)}</small></strong></div><em className={state(r)}>{who(r)}</em></div>
 {r.note&&<p>保留原收盘 · {r.note}</p>}
 {snapshotPrice(r)&&!current(r)&&<p className="ds-note">今日收盘待更新，以下为上一交易日的结果。</p>}
 <p className="ds-note close-change">{change}</p>
 <HeldPlan r={r}/>
 {s&&(!live?<details className="retired">
 <summary>{staleStudy(r)?'区间到期或暂停 · 查看历史观察区间':'收盘待核 · 查看历史区间'}<ChevronRight size={16}/></summary>
 <p>{r.tradeDate} 快照，仅供回看。原观察 {s.watch}，原首笔 {s.entry}。</p><p>原有效期至 {s.validThrough} · {s.review}</p><p>{s.check}</p><Alt name={s.alternative}/>
 </details>:<>
 {!r.plan&&<WatchRange r={r}/>}
 <div className="watch-info"><span><i className="watch-mark"/>观察区间</span><b>{s.watch}</b></div>
 <div className="watch-info"><span>{entry&&<i className="watch-mark inner"/>}{r.plan?'原首笔模型 · 已持有':entry?'首笔区间':'跟踪用途'}</span><b>{r.plan||entry?s.entry:s.entryHigh?'仅研究，参考 '+s.entry:'仅压力测试'}</b></div>
 {entry&&<div className="watch-info watch-amount"><span>{distance?'距首笔上沿':'首笔区间位置'}</span>
 <b>{distance?<>还需回落 {distance.amount} {unit(r)}<span>（{distance.pct}）</span></>:remaining(r)}</b></div>}
 <Alt name={s.alternative}/>
 <hr/><h3>下一步核实什么</h3><p>{s.check}</p>
 <div className="watch-review"><b><Clock3 size={15}/>{review||'有效至 '+s.validThrough}</b>{!!rest.length&&<p>{rest.join('，')}</p>}</div>
 <hr/><details><summary>区间依据与有效期<ChevronRight size={16}/></summary>
 <p>有效至 {s.validThrough} · 经营核对 {s.businessDate}</p>
 <p>{s.style}{!!token()&&' · '+(s.researchRank?'行业综合':'跟踪表原')+'排名第 '+(s.researchRank??s.rank)+' 名'}</p>
 <p>观察区间 {s.watch}　{s.distanceText}</p>
 <p>{r.plan?'原首笔模型 · 已持有':entry?'首笔区间':'首笔模型 · 仅研究'} {s.entry}　{s.entryHigh!==null?s.entryDistanceText:''}</p>
 <p>还需回落按收盘价计算，高于上沿的幅度按上沿计算。</p>
 </details>
 {s.businessEvidence?.startsWith('https://')&&<a className="watch-link" href={s.businessEvidence} target="_blank" rel="noreferrer">查看公司披露<ArrowUpRight size={15}/></a>}
 </>)}
 {f&&<details><summary>订单、业绩与估值<ChevronRight size={16}/></summary><Evidence f={f}/></details>}
 <Connections r={r} d={d}/>
 <Controls code={r.symbol} tracked held={!!r.plan} canCompare={!!f}/>
 {live&&!r.plan&&<small>{entry?'进入观察区间后，仍需核实业绩、走势和预算。':'仅作研究，不计入首笔到价统计。'}</small>}
 </div>
}

function WatchRow({r,grid,star,pinned}:{r:Row,grid:boolean,star:boolean,pinned:boolean}){
 const s=r.study,p=r.plan,live=s&&!staleStudy(r)&&snapshotPrice(r)
 const text=remaining(r),gapText=watchGap(r)?.pct||(inside(r,true)&&s?.eligible?'区间内 · 待核':text)
 const industry=<span className="wr-sector">{r.industry}<small>{s?.style||board(r.symbol)}</small></span>
 const interval=p?<span className="private-note">{planHint(r)}</span>:!live?'待核实':s.eligible?s.entry:s.permission
 return <>
 <span className="wr-name"><strong>{r.name}</strong>{pinned?<i>顶</i>:star?<Star size={12} fill="currentColor"/>:null}
 <small>{r.symbol}{grid&&' · '+r.industry}</small>{intervalChanged(r)&&<small>区间有调整</small>}</span>
 {!grid&&industry}
 <span className="wr-price">{r.currency==='港元'?'HK$':''}{price(r.close)}
 <time dateTime={r.tradeDate} title={r.tradeDate+' 收盘'}>{r.tradeDate.slice(5).replace('-','/')} {snapshotPrice(r)?'收盘':'旧价'}</time>
 <small>{grid?who(r):r.industry}</small></span>
 <span className="wr-band">{interval}</span>
 <span className={'wr-gap'+(p||!live||!s.eligible?' muted':'')}>{p?planLabel(r):gapText}<small>{interval}</small></span>
 <span className="wr-plot">{p?<span className="private-note">减仓 / 回补</span>:live?<WatchRange r={r}/>:who(r)}</span>
 {grid&&<span className="wr-card-note">{p?<span className="private-note">{planReady(r)?p.priority+' · ':''}{planHint(r)}</span>:live?<>{s.style} · {s.eligible?'观察 '+s.watch+' · 首笔 '+s.entry+' · '+text:s.permission+' · '+text}</>:who(r)}</span>}
 </>
}

function WatchHeader({scope,mode,choose}:{scope:string,mode:string,choose:(s:string)=>void}){
 const label=scope==='only'?'市场与权限':scope==='held'?'计划状态':'首笔区间'
 const sorter=(title:string,sub:string,up:string,down:string)=>{
  const dir=mode===up?'asc':mode===down?'desc':''
  const next=mode===up?down:up
  return <button onClick={()=>choose(next)} aria-label={title+'，点击按'+watchSorts[next]+'排序'} title={watchSorts[next]}>
  <i className={'watch-sortmark '+dir}/><span>{title}<small>{sub}</small></span></button>
 }
 return <div className="watch-row watch-columns">
 <span>股票<span className="wr-wide"> / 代码</span><small>代码</small></span><span className="wr-sector">行业 / 风格</span>
 {sorter('收盘价','行业','low','high')}<span className="wr-band">{label}</span>
 {scope==='only'||scope==='held'?<span className="wr-gap">{scope==='only'?'跟踪用途':'持仓复核'}<small>{label}</small></span>:sorter('还需回落',label,'entry','far')}
 <span className="wr-plot">{scope==='held'?'计划详情':'区间位置'}</span>
 </div>
}

function WatchResults({rows,d,grid,mode,choose,scope}:{rows:Row[],d:Desk,grid:boolean,mode:string,choose:(v:string)=>void,scope:string}){
 const lists=useLists()
 const [drawer,setDrawer]=React.useState(()=>matchMedia('(max-width:1050px)').matches)
 const [selection,select]=React.useState<string|null>(()=>history.state?.watch?.open===false?null:
  drawer&&!(rows.length===1&&args.get('q'))&&!history.state?.watch?.open?null:rows[history.state?.watch?.row||0]?.symbol||'')
 const aside=React.useRef<HTMLElement>(null),dialog=React.useRef<HTMLDialogElement>(null)
 const list=React.useRef<HTMLDivElement>(null)
 const index=rows.findIndex(r=>r.symbol===selection)
 const active=selection!==null?rows[Math.max(0,index)]:undefined
 const go=(idx:number,focus=false)=>{
  if(!rows[idx])return
  select(rows[idx].symbol)
  if(!drawer)requestAnimationFrame(()=>{
   const el=list.current?.querySelectorAll<HTMLButtonElement>('button[data-stock]')[idx]
   el?.scrollIntoView({block:'nearest'})
   if(focus)el?.focus({preventScroll:true})
  })
 }
 const close=()=>{
  if(dialog.current?.open)dialog.current.close()
  select(null)
  if(aside.current?.contains(document.activeElement))list.current?.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus()
 }
 React.useEffect(()=>{
  const media=matchMedia('(max-width:1050px)')
  const update=()=>{setDrawer(media.matches);select(media.matches?null:'')}
  media.addEventListener('change',update)
  return ()=>media.removeEventListener('change',update)
 },[])
 React.useLayoutEffect(()=>{
  if(active&&active.symbol!==selection)select(active.symbol)
  if(active&&drawer&&!dialog.current?.open)dialog.current?.showModal()
  if(aside.current)aside.current.scrollTop=0
  if(dialog.current)dialog.current.scrollTop=0
 },[active?.symbol,drawer])
 React.useEffect(()=>{
  // Keep the existing per-entry scroll restore free of stock identifiers and prices.
  if(rows.length)history.replaceState({...history.state,watch:{row:Math.max(0,index),open:!!active}},'')
 },[index,!!active,rows.length])
 React.useEffect(()=>{
  const key=(e:KeyboardEvent)=>{
   if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.isComposing)return
   const target=e.target as HTMLElement
   if(target.closest('input,textarea,select,[contenteditable=true]')||document.querySelector('dialog[open]:not(.watch-page .stock-sheet)'))return
   if(e.key==='Escape'&&!drawer&&active){close();return}
   if(!['ArrowDown','ArrowUp'].includes(e.key)||(!target.closest('.watch-page')&&target!==document.body))return
   if(drawer&&!active&&!target.closest('[data-stock]'))return
   e.preventDefault()
   go(active?Math.max(0,index)+(e.key==='ArrowDown'?1:-1):0,!drawer)
  }
  document.addEventListener('keydown',key)
  return ()=>document.removeEventListener('keydown',key)
 })
 const current=Math.max(0,index)
 const header=<div className="watch-detail-head"><h2>个股详情</h2>
 <small>{current+1} / {rows.length}</small>
 <button aria-label="上一只" disabled={!current} onClick={()=>go(current-1)}><ChevronUp size={16}/></button>
 <button aria-label="下一只" disabled={current>=rows.length-1} onClick={()=>go(current+1)}><ChevronDown size={16}/></button>
 <button aria-label="关闭详情" onClick={close}><X size={17}/></button></div>
 const content=active&&<WatchDetail key={active.symbol} r={active} d={d}/>
 return <>
 <div className={grid?'watch-tiles':'watch-list'} ref={list}>
 {!grid&&rows.length>0&&<WatchHeader scope={scope} mode={mode} choose={choose}/>}
 {rows.map((r,i)=><button key={r.symbol} data-stock={r.symbol} data-code={r.symbol} className={grid?'watch-tile':'watch-row'} aria-pressed={r===active}
 title={r.tradeDate+' 收盘 · '+who(r)} onClick={()=>go(i)}>
 <WatchRow r={r} grid={grid} star={lists.star.includes(r.symbol)} pinned={lists.pin.includes(r.symbol)}/>
 </button>)}</div>
 {active&&(drawer?<SheetDialog dialog={dialog} name={active.name} symbol={active.symbol} close={close} header={header}>{content}</SheetDialog>:
 <aside className="watch-aside" aria-label="个股详情" ref={aside}>{header}{content}</aside>)}
 </>
}

function Track({d}:{d:Desk}){
 const all=d.rows,lists=useLists()
 const locked=!token()
 const ranges=locked?publicScopes:scopes,tabs=locked?publicTabs:watchTabs,sorts=locked?publicSorts:watchSorts
 const list=locked?'':args.get('list')||''
 const [personal,focusList]=React.useState(Object.hasOwn(groups,list)?list:'')
 const canHide=(r:Row)=>!r.plan&&!!r.study&&!staleStudy(r)&&snapshotPrice(r)&&r.close>=(r.study.entryLow||r.study.low)
 const direct=['q','sector','scope','sort','perm','list','style','verify'].some(k=>args.has(k))
 const pref=(k:string)=>direct?args.get(k)||'':null
 const [sortKey,choose]=usePref('sort','auto',direct?args.get('sort')||'priority':null)
 const [scopeKey,setScope]=usePref('scope','auto',args.get('scope')==='all'?'':pref('scope')),[industry,setI]=usePref('industry','',pref('sector')),[q,setQ]=usePref('q','',pref('q'))
 const [style,setS]=usePref('style','',pref('style')),[perm,setP]=usePref('board',savedBoard(),pref('perm')),[view,setV]=usePref('view','list')
 const [verify,setVerify]=usePref('tVerify','',pref('verify'))
 const filter=React.useRef<HTMLDialogElement>(null)
 const held=all.some(r=>r.plan)
 const issue=summary(all)
 const pending=!!(issue.missing.length||issue.suspended.length||issue.shut.length||d.partial)
 const showReady=!held&&!pending&&!all.some(atRisk)&&all.some(filters.ready)
 const scope=Object.hasOwn(ranges,scopeKey)?scopeKey:showReady&&!personal&&!q&&!industry&&!perm&&!style&&!verify?'ready':''
 const mode=Object.hasOwn(sorts,sortKey)?sortKey:showReady&&scope==='ready'?'entry':'priority'
 // Count each tab with the same filters that will apply after selecting it.
 const poolFor=(tab:string)=>all.filter(r=>(personal==='star'||personal==='pin'||personal==='hide'?!!token()&&lists[personal].includes(r.symbol):personal==='all'||direct||!!q||!!tab||!!industry||!!perm||!!style||!!verify||!canHide(r)||!lists.hide.includes(r.symbol))&&
 (!industry||r.industry===industry)&&(tab==='held'||((!style||r.study?.style===style)&&(!verify||r.study?.style==='兑现待验证')))&&(!perm||board(r.symbol)===perm)&&(r.name+r.symbol).toLowerCase().includes(q.trim().toLowerCase()))
 const pool=poolFor(scope)
 const allMatches=scope?poolFor('').length:pool.length
 const resultFor=(key:string)=>coverageFor(poolFor(key),key)
 const result=scoped(scope)||['refIn','inside','eligible','open'].includes(scope)?coverageFor(pool,scope):null
 const rows=(result?result.hits:pool.filter(r=>!scope||filters[scope]?.(r))).sort(compareRows(mode,lists.pin))
 const clear=()=>{
  focusList('all')
  for(const f of [setS,setP,setQ,setI,setScope,setVerify])f('')
  choose('priority')
  try{sessionStorage.removeItem(prefKey('rp'))}catch{}
  if(direct){
   try{for(const k of ['scope','industry','q','style','board','sort','tVerify'])sessionStorage.removeItem(prefKey(k))}catch{}
   location.replace(location.pathname+'?scope=all')
  }
 }
 const grid=view==='grid'
 const chooseScope=(v:string)=>{
  setScope(v)
  if(v==='held'){setS('');setVerify('')}
 }
 const tags:[string,()=>void][]=[
  [groups[personal as ListName]||'',()=>focusList('')],
  [Object.hasOwn(tabs,scope)?'':ranges[scope],()=>setScope('')],
  [industry,()=>setI('')],[perm,()=>setP('')],[style,()=>setS('')],[verify?'业绩待验证':'',()=>setVerify('')]
 ]
 const applied=tags.filter(([t])=>t)
 const industries:Record<string,string>=opts('全部行业',all.map(r=>r.industry))
 const count=(key:string)=>{
  if(key==='held'&&!held)return '—'
  const pool=poolFor(key)
  return key?pool.filter(filters[key]).length:pool.length
 }
 const empty=scope==='held'&&!held?(d.partial?'持仓未能加载，请重新检查。':'暂无持仓计划。'):
  result?.checked.length?'已核的 '+result.checked.length+' 只中，'+(scope==='first'?'暂无股票进入首笔区间':'暂无符合条件的股票'):
  result?.pending.length?'当前范围内的股票均待复核，暂时无法判断。':
  (q||applied.length||scope)&&allMatches?'当前分类没有匹配项':'没有符合条件的股票'
 return <div className="ds-page watch-center">
 <Head title="机会跟踪" note="A 股与港股　/　机会跟踪" d={d}/>
 {d.error&&<PriorCloses d={d}/>}
 {all.length>0&&<>
 <nav className="watch-tabs" aria-label="列表范围">
 {Object.entries(tabs).map(([k,v])=>{
  const stats=scoped(k)?(k===scope?result:resultFor(k)):null
  return <button key={k} title={stats?.summary} aria-pressed={k===scope} onClick={()=>chooseScope(k)}>
   {v}<span>{stats?.count??count(k)}</span></button>
 })}
 </nav>
 <div className="watch-filters">
 <label className="watch-search"><Search size={17}/><input type="search" aria-label="搜索股票" autoComplete="off" value={q} onChange={e=>setQ(e.target.value)} placeholder="名称或代码"/></label>
 <label className="watch-pick watch-industry"><span>{industry||'全部行业'}</span><ChevronDown size={14}/>
 <select aria-label="行业" value={industry} onChange={e=>setI(e.target.value)}>{Object.entries(industries).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></label>
 <button className="watch-filter-btn" aria-label="更多筛选" onClick={()=>filter.current?.showModal()}><ListFilter size={17}/><span>筛选</span>{applied.length||null}</button>
 <label className="watch-pick watch-sort"><ArrowUpDown size={16}/><span>{sorts[mode]}</span><ChevronDown size={14}/>
 <select aria-label="排序" value={mode} onChange={e=>choose(e.target.value)}>{Object.entries(sorts).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></label>
 <div className="watch-switch"><button aria-label="列表" title="列表" aria-pressed={!grid} onClick={()=>setV('list')}><Table2 size={16}/></button><button aria-label="卡片" title="卡片" aria-pressed={grid} onClick={()=>setV('grid')}><LayoutGrid size={16}/></button></div>
 </div>
 <dialog className="watch-filter-dialog" aria-label="筛选股票" ref={filter} onClick={e=>{if(e.target===filter.current)filter.current?.close()}}>
 <div><div><h2>筛选股票</h2><button aria-label="关闭筛选" onClick={()=>filter.current?.close()}><X size={18}/></button></div>
 <Select name="范围" v={scope} change={chooseScope} options={ranges}/>
 <Select name="行业" v={industry} change={setI} options={industries}/>
 <Select name="市场与类型" v={perm} change={setP} options={opts('全部市场',all.map(r=>board(r.symbol)))}/>
 {scope!=='held'&&<><Select name="投资风格" v={style} change={v=>{setS(v);if(v)setVerify('')}} options={opts('全部风格',all.map(r=>r.study?.style||'').filter(v=>v!=='兑现待验证'))}/>
 <label><input type="checkbox" checked={!!verify} onChange={e=>{setVerify(e.target.checked?'1':'');setS('')}}/>仅看业绩待验证</label></>}
 {!locked&&<Select name="个人列表" v={personal==='all'?'':personal} change={focusList} options={{'':'全部',...Object.fromEntries((Object.keys(groups) as ListName[]).map(id=>[id,groups[id]+' · '+lists[id].length]))}}/>}
 <Select name="布局" v={view} change={setV} options={{list:'列表',grid:'卡片'}}/>
 <div><button onClick={()=>{filter.current?.close();clear()}}>清空筛选</button><button onClick={()=>filter.current?.close()}>查看 {rows.length} 只</button></div>
 </div></dialog>
 {(!!applied.length||!!q)&&<div className="watch-applied">{applied.map(([text,reset],i)=><button key={i} onClick={reset}>{text}<X size={13}/></button>)}<button onClick={clear}>清空筛选</button></div>}
 {result&&<CoverageLine key={scope} label={tabs[scope]||ranges[scope]} result={result} partial={d.partial}/>}
 {!rows.length&&!d.busy&&<div className="watch-empty">{!result&&<ScanSearch size={28}/>}<h2>{empty}</h2>
 {d.partial&&scope==='held'?<button onClick={d.refresh}>重新检查</button>:allMatches&&scope?<button onClick={()=>chooseScope('')}>查看全部匹配 · {allMatches} 只</button>:<button onClick={clear}>清空筛选</button>}
 </div>}
 <WatchResults rows={rows} grid={grid} d={d} mode={mode} choose={choose} scope={scope}/>
 {!!rows.length&&<div className="watch-foot"><span>共 {rows.length} 只 · {scope==='only'?'仅作研究，不计入首笔到价':scope==='held'?'持仓计划请按有效期复核':'按收盘价计算到首笔上沿的回落幅度'}</span>
 <span><i className="watch-mark"/>观察区间<i className="watch-mark inner"/>首笔区间<i className="watch-mark close"/>收盘价</span></div>}
 <details className="watch-rules"><summary>查看跟踪规则与研究排名</summary>
 <p>按当前筛选条件，主板观察 {resultFor('ready').count}　首笔到价 {resultFor('first').count}　接近观察 {resultFor('near').count}　仅研究到价 {resultFor('refIn').count}{!locked&&<>　持仓 {count('held')}</>}</p>
 <p>已核指收盘价、交易日期和对应区间可用于统计。待复核的股票单独列出，不计入到价数量。没有可核实的样本时显示「—」。</p>
 <p>{!locked&&'主板到价排除已解锁的持仓。'}等待更新时按各市场上一交易日收盘价筛选。行情异常、休市和停用的区间不参与统计。回落幅度以收盘价为基数，高于上沿的幅度以上沿为基数。到价后仍要核对经营、止跌、公告和预算。{!locked&&'回补须有同账户减仓记录。'}</p><a href={monitor+'?view=research'}>{locked?'查看行业研究':'四榜对照'} ↗</a></details>
 </>}</div>
}

// Store only presentation state on the current history entry, never symbols or prices.
export function useReturnPosition(ready:boolean){
 const restored=React.useRef(false)
 React.useLayoutEffect(()=>{
  if(!ready||restored.current)return
  restored.current=true
  const state=history.state?.desk
  if(state&&Array.isArray(state.open)&&Number.isFinite(state.top)){
   const details=document.querySelectorAll<HTMLDetailsElement>('main details')
   if(state.count===details.length){
    for(const i of state.open)if(details[i])details[i].open=true
    requestAnimationFrame(()=>window.scrollTo({top:state.top,behavior:'instant'}))
   }
  }
 },[ready])
 React.useEffect(()=>{
  const save=()=>{
   const details=Array.from(document.querySelectorAll<HTMLDetailsElement>('main details'))
   const open=details.flatMap((item,i)=>item.open?[i]:[])
   history.replaceState({...history.state,desk:{open,count:details.length,top:scrollY}},'')
  }
  let timer:number
  const delayed=()=>{clearTimeout(timer);timer=window.setTimeout(save,70)}
  const departing=(e:MouseEvent)=>{if((e.target as HTMLElement)?.closest?.('a[href]'))save()}
  document.addEventListener('click',departing,true)
  document.addEventListener('toggle',delayed,true)
  addEventListener('scroll',delayed,{passive:true})
  return ()=>{
   clearTimeout(timer)
   document.removeEventListener('click',departing,true)
   document.removeEventListener('toggle',delayed,true)
   removeEventListener('scroll',delayed)
  }
 },[])
}
export function Monitor({home=false}:{home?:boolean}){
 const requested=args.get('view')
 const view=requested==='review'&&!token()?'today':requested
 const d=useDesk(!!token())
 useReturnPosition(d.rows.length>0&&view!=='review'&&view!=='research')
 return <main className={'ds-main '+(home?'today-page':view==='review'?'review-page':view==='research'?'research-page':'watch-page')}>{home||view==='today'?<Snapshot d={d}/>:view==='research'?<React.Suspense fallback={<p>正在打开研究榜…</p>}><Research d={d}/></React.Suspense>:view==='review'?<React.Suspense fallback={<p>正在打开复盘…</p>}><Review {...d}/></React.Suspense>:<Track d={d}/>}</main>
}
