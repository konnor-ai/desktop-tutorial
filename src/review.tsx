import {anchor,disclosure,eventLabel,linked,safeEvent} from './event-version'
import {matchedSnapshot,valuationSource} from './broker-snapshot'
import {confirmationDay} from './freshness'
import React from 'react'
import {ArrowUpRight,RefreshCw} from 'lucide-react'
import {DisplaySettings} from './nav'
import {Hub,Row,root,monitor,jump,localDate,token,decrypt,args} from './desk-data'
type Asset={symbol:string,name:string,group:string,value:number,pnl:number|null,source:string}
const sum=(a:Asset[])=>a.reduce((n,r)=>n+r.value,0)
const fmt=(n:number)=>n.toLocaleString('zh-CN',{maximumFractionDigits:2})
function Assets({rows,title,unit,note}:{rows:Asset[],title:string,unit:string,note?:string}){
 const list=rows.filter(r=>Number.isFinite(r.value)&&r.value!==0)
 const full=sum(list),groups=[...new Set(list.map(r=>r.group))]
 return <section className="ds-panel review-assets">
 <div className="ds-title"><h2>{title}</h2><b>{list.length?fmt(full)+' '+unit:'待核'}</b></div>
 <p className="ds-note">{note||'仅列可估算的证券。占比以本表为基数，浮盈亏按已知成本和快照价估算，不含已实现收益、汇兑和分红。'}</p>
 <div className="ds-facts">{groups.map(g=><span key={g}>{g} {full>0?(sum(list.filter(r=>r.group===g))/full*100).toFixed(1)+'%':'待核'}</span>)}</div>
 <div className="ds-over"><table aria-label={title}><thead><tr><th scope="col">按持仓浮盈亏排序</th><th scope="col">市值<small className="compact-share">占比</small></th><th scope="col">占比</th><th scope="col">浮盈亏</th></tr></thead><tbody>
 {list.sort((a,b)=>(b.pnl??-Infinity)-(a.pnl??-Infinity)).map((x,i)=>{
  const share=full>0?(100*x.value/full).toFixed(1)+'%':'—'
  return <tr key={i}><td><b>{x.name}</b><small>{x.symbol} · {x.source}{list.filter(r=>r.symbol===x.symbol).length>1?' · 多账户重复':''}</small></td>
   <td>{fmt(x.value)}<small className="compact-share">{share}</small></td><td>{share}</td><td>{x.pnl==null?'待核':fmt(x.pnl)}</td></tr>
 })}
 </tbody></table></div></section>
}
function Compare({hub,rows}:{hub:Hub,rows:Row[]}){
 const [a,A]=React.useState(''),[b,B]=React.useState('')
 const left=rows.filter(x=>x.plan),right=hub.stocks
 return <section className="ds-panel"><h2>持仓和候选股对比</h2><div className="ds-split">
 <div><select aria-label="选择持仓" value={a} onChange={e=>A(e.target.value)}><option value="">选择持仓</option>{left.map(r=><option key={r.symbol} value={r.symbol}>{r.name} · {r.symbol}</option>)}</select>
 {left.filter(r=>r.symbol===a).map(r=><div key={a}><p>{r.industry} · {r.tradeDate} 收盘 {r.close} {r.currency}</p><p>{r.plan?.business}</p><p>{r.plan?.cancel}</p><a href={jump(a)}>复核持仓计划 ↗</a></div>)}</div>
 <div><select aria-label="选择候选" value={b} onChange={e=>B(e.target.value)}><option value="">选择候选股</option>{right.map(r=><option key={r.symbol} value={r.symbol}>{r.industry} · {r.name} · {r.symbol}</option>)}</select>
 {right.filter(r=>r.symbol===b).map(r=><div key={b}><p>{r.permission} · {r.date} · PE {r.pe||'—'} · PB {r.pb||'—'}</p><p>{r.thesis}</p><p>{r.next}</p><a href={monitor+'?view=research&q='+b}>复核估值与订单 ↗</a></div>)}</div>
 </div></section>
}
export function Review({rows,hub,version,message}:{rows:Row[],hub?:Hub,version:string,message:string}){
 React.useEffect(()=>{
   if(hub&&location.hash==='#system')document.getElementById('system')?.scrollIntoView()
 },[hub])
 const [active,setActive]=React.useState('')
 const [a,A]=React.useState<any>(),[u,U]=React.useState<any>()
 React.useEffect(()=>{
 const t=token();if(!t||!version)return;let active=true
 const load=async(url:string)=>{const r=await fetch(root+url,{cache:'no-store'});if(!r.ok)throw Error();return r.text()}
 load('h/').then(s=>decrypt(s.match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1]||'',t)).then(x=>{if(active)A(x)}).catch(()=>{if(active)A(null)})
 load('us/portfolio.enc').then(s=>decrypt(s,t)).then(x=>{if(active)U(x)}).catch(()=>{if(active)U(null)})
 return ()=>{active=false}
 },[version])
 const heading=<div className="ds-head"><div><h1>投资复盘</h1></div><div className="desk-tools"><DisplaySettings/></div></div>
 if(!token())return null
 if(!hub||!version||hub.version!==version)return <>{heading}<section className="ds-panel unlock review-access">
  <RefreshCw size={18} aria-hidden="true"/><strong>核对复盘资料</strong>
  <p role="status">{message}</p>
  <button className="retry ds-primary" onClick={()=>location.reload()}>重新检查</button>
 </section></>
 const status=hub.status
 const pos:any[]=a?[...a.stocks,...a.etfs]:[]
 const holdings=rows.filter(r=>r.plan)
 const mismatches=holdings.filter(r=>!r.symbol.endsWith('HK')&&(!a||a.snapshotDate!==r.tradeDate||!pos.some(x=>x.symbol===r.symbol&&x.price===r.close)))
 const holdingsDay=confirmationDay(a?.holdingsConfirmedAt)
 const broker=matchedSnapshot(a,holdingsDay)
 const source=valuationSource(holdingsDay,confirmationDay(a?.snapshotDate),broker)
 const cn:Asset[]=source==='unavailable'?[]:pos.filter(x=>Number.isFinite(x.shares)).map(x=>{
   const mark=source==='broker'?broker?.rows.find(r=>r.symbol===x.symbol):null
   return {symbol:x.symbol,name:x.name,group:holdings.find(r=>r.symbol===x.symbol)?.industry||'未分类',
     value:mark?mark.value:x.shares*x.price,pnl:mark?mark.pnl:Number.isFinite(x.cost)?(x.price-x.cost)*x.shares:null,source:'普通账户'}
 })
 const cnNote=source==='broker'&&broker
   ? '市值和持仓盈亏取自普通账户 '+broker.date+' '+broker.time+' 盘中截图。占比只按截图中的证券计算。'
   :source==='unavailable'?'等待与持仓匹配的行情。':undefined
 const us:Asset[]=[]
 if(u){
 const add=(s:string,q:number,cost:unknown,source:string)=>{
 const symbol=s.replace('.US',''),price=Number(u.quotes.find((r:any)=>r.symbol.replace('.US','')===symbol)?.last_done)
 if(!Number.isFinite(q)||!price)return
 us.push({symbol,name:u.display?.[symbol]||symbol,source,group:u.fundSymbols?.includes(symbol)?'ETF':'股票等',value:q*price,pnl:cost!=null&&Number(cost)>0?(price-Number(cost))*q:null})}
 for(const p of u.ibkr.positions)if(p.currency==='USD'&&p.asset_class==='STK')add(p.contract_description,Number(p.position),p.average_price,'盈透')
 for(const p of u.longbridge.list.flatMap((l:any)=>l.stock_info))if(p.market==='US')add(p.symbol,Number(p.quantity),p.cost_price,'长桥')
 }
 const cash=u?.ibkrBalances?.balances?.find((x:any)=>x.currency==='USD')?.cash_balance
 const target=args.get('stock')
 const focused=target?rows.find(x=>x.symbol===target):null
 const match=(s:string)=>!target||s===target
 const changes=hub.timeline.filter(t=>match(t.symbol)).map(t=>({...t,name:rows.find(r=>r.symbol===t.symbol)?.name}))
 const baseline=hub.stocks.filter(r=>match(r.symbol)&&r.news&&r.newsURL&&rows.some(q=>q.symbol===r.symbol)).map(r=>({symbol:r.symbol,name:r.name,time:r.date,kind:'公告复核快照',note:r.news,url:r.newsURL}))
 const events=[...changes,...baseline].sort((a,b)=>b.time.localeCompare(a.time))
 const trades=[...(a?.trades||[]),...(u?.chartTrades||[])].filter(t=>match(t.symbol)).sort((a,b)=>String(b.date).localeCompare(String(a.date)))
 const event=active||new URLSearchParams(location.hash.slice(1)).get('event')||args.get('event')
 const pinned=(e:Hub['events'][number])=>anchor(e)===event||e.id===event
 const logs=(hub.events||[]).filter(e=>safeEvent(e)&&match(e.symbol)).sort((a,b)=>Number(pinned(b))-Number(pinned(a)))
 const selected=event?logs.find(pinned):logs[0]
 function compareTrade(t:any){
  const sym=String(t.symbol).replace(/\.US$/,'')
  const domestic=pos.find(x=>x.symbol===t.symbol)
  const quote=u?.quotes?.find((q:any)=>q.symbol.replace(/\.US$/,'')===sym)
  const date=domestic?a?.snapshotDate:u?.asOf
  const close=Number(domestic?.price??quote?.last_done)
  if(!t.date||!date||date<=t.date||!(Number(t.price)>0)||!Number.isFinite(close)||!(close>0))return <small className="trade-move">暂无可比的后续收盘</small>
  if(!domestic){
   if(!Number.isFinite(Date.parse(quote?.timestamp)))return <small className="trade-move">行情日期待核</small>
   const eastern=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(quote.timestamp))
   if(eastern!==date)return <small className="trade-move">行情日期待核</small>
  }
  const delta=100*(close/Number(t.price)-1)
  return <small className={'trade-move '+(delta>0?'up':delta<0?'down':'')}>{date} 收盘 {close} {domestic?'元':'美元'} · 较成交价 {delta>0?'+':''}{delta.toFixed(2)}%</small>
 }
 const confirmed=changes.filter(r=>r.kind==='已核实送达'&&logs.some(e=>linked(e,r)))
 const companies=new Set([...events,...logs].map(x=>x.symbol))
 const unlinked=events.filter(r=>!logs.some(e=>linked(e,r)))
 const local=holdings.filter(r=>!r.symbol.endsWith('.HK')).length
 const eventRow=(e:typeof events[number],i:number)=><div key={i}><small>{e.time.includes('T')&&!/(?:Z|[+-]\d\d:\d\d)$/.test(e.time)?'时间待核':localDate(e.time)} · {e.kind==='已核实送达'&&unlinked.includes(e)?'历史提醒已送达，未核实对应版本':e.kind}</small><p>{e.note}</p>{'url' in e&&<a href={String(e.url)} rel="noreferrer" target="_blank">原公告 ↗</a>}</div>
 return <>{heading}<div className="is-personal review-content">
 <section className="ds-panel"><div className="ds-title"><h2>最近变化与待核事项</h2><a href={monitor}>查看跟踪 ↗</a></div>
 {target&&<div className="review-focus"><b>{focused?focused.name+' · '+focused.symbol:'该证券不在跟踪池'}</b>　<a href={monitor+'?view=review'}>全部复盘</a>
 <p>仅显示该股事件、提醒与成交。下方资产概览仍为全账户范围。</p>
 {!logs.length&&<p>该股票没有已关联的编号事件。{changes.length?'请查看下方提醒与复核记录。':'未查到已核实的提醒。'}</p>}
 <a href="#deals">查看该股成交 ↓</a></div>}
 <div className="review-totals" role="group" aria-label="当前复盘范围统计">
  <span><b>{logs.length}</b> 条有编号事件</span>
  <span><b>{companies.size}</b> 只证券有记录</span>
  <span><b>{confirmed.length}</b> 条提醒有同版送达凭证</span>
 </div>
 <small>{hub.eventGap?'首页与复盘修订不一致，事件待核。':event&&!selected?'所选修订不在当前包中，请重新选择。':
  selected&&event===selected.id?'旧链接未指定修订，以下为当前记录。':''}仅关联同版提醒和成交，其他记录见下方。</small>
 {!!logs.length&&<div className="event-desk">
 <div className="event-index" role="group" aria-label="近期事件">{logs.slice(0,4).map(e=><button type="button" key={anchor(e)} aria-pressed={selected===e} onClick={()=>{
 setActive(anchor(e))
 const url=new URL(location.href);url.searchParams.delete('event');url.hash='event='+encodeURIComponent(anchor(e));history.replaceState(history.state,'',url)
 requestAnimationFrame(()=>{
  const group=document.querySelector<HTMLDetailsElement>('.event-desk .event-group')
  if(group)group.open=true
  if(innerWidth<=800)group?.scrollIntoView({block:'start'})
 })
 }}>
 <span><b>{e.title}</b><small>{e.symbol} · {eventLabel(e)}</small></span><span className={'ds-tag '+(e.closed?'quiet':'amber')}>{e.closed?'已结束':'待跟进'}</span>
 </button>)}</div>
 {logs.filter(e=>e===selected).map(e=>{
 const thread=changes.filter(r=>linked(e,r))
 const deals=trades.filter(t=>linked(e,t))
 const name=rows.find(r=>r.symbol===e.symbol)?.name||hub.stocks.find(r=>r.symbol===e.symbol)?.name
 return <details key={anchor(e)} className="event-group" open><summary><div><small>{e.time} · {name}（{e.symbol}） · {e.closed?'已结束':'待跟进'}</small><b>{e.title}</b></div></summary>
 <div className="event-list"><div className="milestone"><b>原判断</b><p>{e.origin||'待核'}</p></div><div className="milestone"><b>本次变化</b><p>{e.result||'暂无新结论'}</p></div>
 {e.verify&&<div className="milestone"><b>下一步核实</b><p>{e.verify}</p></div>}
 <div className="milestone"><b>提醒与成交</b>{thread.map(eventRow)}
 {!thread.some(r=>r.kind==='已核实送达')&&<small>送达未确认</small>}
 {deals.length?deals.map((t,j)=><p key={j}>{t.date} · {t.side==='BUY'?'买入':'卖出'} {t.quantity} × {t.price}{compareTrade(t)}</p>):<small>关联成交未确认</small>}</div>
 <small>{e.id} · {eventLabel(e,true)}</small>{disclosure(e)&&<a href={disclosure(e)} target="_blank" rel="noopener noreferrer">查看原公告 ↗</a>}<a href={jump(e.symbol)}>当前跟踪 ↗</a></div></details>
 })}
 </div>}

 </section>
 <section className="ds-panel"><details><summary>全部事件与公告 · 选股票查看</summary>
 {Array.from(companies).map(s=><details className="event-group" key={s}><summary>{rows.find(r=>r.symbol===s)?.name}（{s}）</summary>
 {logs.filter(e=>e.symbol===s).map(e=><div className="event-list" key={anchor(e)}><small>{e.id} · {eventLabel(e,true)}</small><b>{e.title}</b><p>原判断　{e.origin||'待核'}</p><p>最新记录　{e.result||'待核'}</p>
 {e.verify&&<p>{e.verify}</p>}{changes.filter(r=>linked(e,r)).map(eventRow)}
 <small>{changes.some(r=>r.kind==='已核实送达'&&linked(e,r))?'有送达凭证':'送达未确认'} · {trades.some(t=>linked(e,t))?'已关联成交':'关联成交未确认'}</small></div>)}
 {unlinked.some(x=>x.symbol===s)&&<div className="event-list"><b>独立记录 · 未关联当前修订</b>{unlinked.filter(x=>x.symbol===s).map(eventRow)}</div>}
 <a href={jump(s)}>当前跟踪 ↗</a></details>)}
 </details><details><summary>历史提醒与区间复核 · {changes.length} 条</summary>{!changes.length&&<p>暂无已核实记录。</p>}{changes.map((e,i)=><div key={i}><b>{e.name}（{e.symbol}）</b>{eventRow(e,i)}</div>)}</details></section>

 <div className="ds-flash review-coverage">
  <b>分市场查看，不合计为总资产。其他账户、现金和基金份额未完整确认。</b>
  <span>A 股持仓确认 {a?.holdingsConfirmedAt||'待核'} · 行情 {a?.snapshotDate||'待核'}</span>
  <span>美股收盘 {u?.asOf||'待核'}，盈透美元现金（{localDate(u?.cashAsOf?.IBKR||'')} 读取）{cash!=null?fmt(Number(cash)):'待核'}。</span>
 </div>
 <Assets rows={cn} title="A 股与场内 ETF" unit="元" note={cnNote}/>
 <Assets rows={us} title="美股 · 盈透与长桥已覆盖部分" unit="美元"/>
 <section className="ds-panel"><h2>港股与场外基金</h2>
 {holdings.filter(r=>r.symbol.endsWith('.HK')).map(r=><p key={r.symbol}><a href={jump(r.symbol)}>{r.name}（{r.symbol}）</a>　{r.tradeDate} · {r.close} 港元，数量和市值待核。</p>)}
 <details><summary>场外基金 · {hub.funds.length} 只，单列净值与日期</summary>{hub.funds.map(f=><p key={f['代码']}>{f['名称']}（{f['代码']}） · {f['净值日']} 净值 {f['单位净值']} · {f['复核']}</p>)}</details></section>
 <Compare hub={hub} rows={rows}/>
 <section id="deals" className="ds-panel"><details open={!!target}><summary>已确认日期的成交记录 · {trades.length} 条</summary><p className="ds-note">A 股已确认至 {a?.tradeAsOf||'待核'}，美股成交读取于北京时间 {localDate(u?.chartTradeCheckedAt||'')}。记录按交易所当地日期排列，部分账户未覆盖。后续涨跌仅比较原始成交价和后续收盘，未复权、未扣费用，不代表账户盈亏。</p>
 {target&&!trades.length&&<p>已读取记录里未找到这只股票的成交。</p>}
 {trades.map((t,i)=><p key={i}>{t.date} {t.time?.includes('T')&&Number.isFinite(Date.parse(t.time))?new Intl.DateTimeFormat('zh-CN',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date(t.time))+' 美东':t.time} · {t.symbol} · {t.side==='BUY'?'买入':t.side==='SELL'?'卖出':'方向待核'} {t.quantity} × {t.price}{compareTrade(t)}</p>)}</details></section><details id="system" open={location.hash==='#system'} className="ds-panel system-review"><summary>数据检查、账户覆盖与备份状态</summary><div className="ds-title"><h2>数据与任务状态</h2><small>{version}</small></div>
 <div className="ds-split"><div><p>最近回读核对　{status.checked||'待核'} · {status.coverage??'—'} 只</p>
 <p>持仓与跟踪价　{!a||!local?'暂不可比':mismatches.length||pos.length!==local?'版本或日期不同，待核':'A 股 '+local+' 只一致'}</p>
 <p>最近盘中核验　{localDate(hub.lastQuote)} · 公告有记录 {hub.checked} 只</p><small>按收盘上传的状态显示，盘中消息以 Codex 为准。</small></div>
 <div><p>私人备份　{status.backup||'待核'} · {status.backupVerified?'已验证恢复':'恢复待核'}</p><small>{status.backupFiles} 个文件 · {status.backupId} · 仅表示该版本</small><p>{status.mode}</p><a href={status.backupLink} target="_blank" rel="noreferrer">查看私人备份记录 ↗</a></div></div></details>
</div></>
}
