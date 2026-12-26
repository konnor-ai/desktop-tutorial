import {matchedSnapshot} from './broker-snapshot'
import {matchesPosition,reviewState} from './position-review'
import {ReviewNote,reviewModes} from './ReviewNote'
import {confirmationDay} from './freshness'
import {Finder} from './finder'
import {useChoice,useDensity,densities} from './preferences'
import React from 'react'
import {createPortal} from 'react-dom'
import {House,ChartNoAxesCombined,Wallet,BookOpen,ScanLine,History,LockKeyhole,Moon,Sun,LockKeyholeOpen,EyeOff,Eye,PanelLeft,Settings2,X,Star,Ellipsis,ChevronDown,ArrowUpRight} from 'lucide-react'
import {root,token,monitor,args,useDesk,inDate,planReady,stalePlan,jump,planLabel} from './desk-data'
import {PasswordForm} from './access'
import {forget,isHidden,remembered,setHidden} from './private-space'
const href=location.pathname
const holdings=/\/(h|us\/holdings)\/|mobile-holdings\.html/.test(href)
const us=href.includes('/us/')
export const industry=!!document.querySelector('#industry-root')&&location.hash==='#industry'
export const home=!!document.querySelector('#industry-root')&&!industry
const view=args.get('view')||'watch'
const code=home?'today':holdings?'hold':industry||us?'sector':['today','research','review'].includes(view)?view:'watch'
const sections = {
 today:['今日关注','今日',root,House],
 watch:['机会跟踪','跟踪',monitor,ScanLine],
 hold:['我的持仓','持仓',root+'h/',Wallet],
 sector:['市场行业','行业',root+'#industry',ChartNoAxesCombined],
 research:['2027 研究','研究',monitor+'?view=research',BookOpen],
 review:['投资复盘','复盘',monitor+'?view=review',History],
} as const
type Page = keyof typeof sections
if(document.querySelector('.site-tabs')){
 document.body.dataset.page=code
 document.title=sections[code as Page][0]+' · 投资观察'
}
if(document.querySelector('#industry-root'))window.addEventListener('hashchange',()=>{if(industry!==(location.hash==='#industry'))location.reload()})

function Popup({label,close,children}:{label:string;close:()=>void;children:React.ReactNode}){
 const ref=React.useRef<HTMLDialogElement>(null)
 React.useEffect(()=>{
  const dlg=ref.current!
  dlg.showModal()
  dlg.querySelector<HTMLInputElement>('#space-password')?.focus()
  return ()=>dlg.close()
 },[])
 return createPortal(<dialog className="os-dialog" aria-label={label} ref={ref} onCancel={close}
   onClick={e=>{if(e.target===e.currentTarget)close()}}>
   <div><header><h2>{label}</h2><button className="os-icon" aria-label="关闭" onClick={close}><X/></button></header>{children}</div>
 </dialog>,document.body)
}

function Appearance({close}:{close:()=>void}){
 const [plain,togglePlain]=useChoice('plain')
 const [night,toggleNight]=useChoice('night')
 const [mono,toggleMono]=useChoice('mono')
 const [density,setDensity]=useDensity()
 const [draft,set]=React.useState({plain,night,mono,density})
 function save(){
  if(draft.plain!==plain)togglePlain()
  if(draft.night!==night)toggleNight()
  if(draft.mono!==mono)toggleMono()
  if(draft.density!==density)setDensity(draft.density)
  close()
 }
 return <Popup label="显示设置" close={close}>
  <fieldset className={'os-swatches'+(draft.night?' dark-sample':'')}>
   <legend>页头背景</legend>
   {['柔和渐变','纯色'].map((t,i)=><label key={t}>
    <span className="os-sample"/><span>{t}<input type="radio" name="wash" checked={draft.plain===!!i} onChange={()=>set({...draft,plain:!!i})}/></span>
   </label>)}
  </fieldset>
  <fieldset className="os-options">
   <legend>外观</legend>
   {['浅色','深色'].map((t,i)=><label key={t}>
    <input type="radio" name="appearance" checked={draft.night===!!i} onChange={()=>set({...draft,night:!!i})}/>
    {i?<Moon/>:<Sun/>}{t}
   </label>)}
  </fieldset>
  <fieldset className="os-options">
   <legend>品牌配色</legend>
   {['荧光黄绿','黑白灰'].map((t,i)=><label key={t} title={i?'OpenAI 黑白灰':'Higgsfield 荧光黄绿'}>
    <input type="radio" name="palette" checked={draft.mono===!!i} onChange={()=>set({...draft,mono:!!i})}/>
    <i className={i?'os-neutral':'os-lime'}/>{t}
   </label>)}
  </fieldset>
  <fieldset className="os-options">
   <legend>列表密度</legend>
   {(Object.keys(densities) as (keyof typeof densities)[]).map(v=><label key={v}>
    <input type="radio" name="density" checked={draft.density===v} onChange={()=>set({...draft,density:v})}/>
    {densities[v]}
   </label>)}
  </fieldset>
  <p className="os-hint">切换栏目时保留密度，刷新后恢复标准。</p>
  <button className="os-apply" type="button" onClick={save}>应用</button>
 </Popup>
}

export function DisplaySettings({rail=false,onDone}:{rail?:boolean;onDone?:()=>void}){
 const [open,setOpen]=React.useState(false)
 return <><button type="button" className={rail?'os-item':'os-display'} title="显示设置" aria-label="显示设置" aria-haspopup="dialog" onClick={()=>setOpen(true)}>
  <Settings2 size={17}/><span>{rail?'显示设置':'显示'}</span>
 </button>{open&&<Appearance close={()=>{setOpen(false);onDone?.()}}/>}</>
}

function PageLink({id,short=false}:{id:Page;short?:boolean}){
 const [title,brief,url,Icon]=sections[id]
 return <a className="os-item" href={url} title={title} aria-current={code===id?'page':undefined}>
   <Icon/><span>{short?brief:title}</span>
 </a>
}
function MarketMenu({id}:{id:'hold'|'sector'}){
 const hold=id==='hold',title=hold?'持仓':'行业'
 const [expanded,set]=React.useState(false)
 return <>
  <div className="os-group"><PageLink id={id}/><button className="os-icon" aria-label={title+'市场'} title={expanded?'收起市场':'展开市场'} aria-expanded={expanded} onClick={()=>set(!expanded)}><ChevronDown/></button></div>
  {expanded&&<div className="os-children">
   <a href={sections[id][2]}>A 股{title}</a>
   <a href={root+'us/'+(hold?'holdings/':'')}>美股{title}</a>
  </div>}
 </>
}
function MarketTabs(){
 const text=holdings?'持仓':'行业'
 return <nav className="ds-sub" aria-label={text+'市场切换'}>
  <a aria-current={!us?'page':undefined} href={sections[holdings?'hold':'sector'][2]}>A 股{text}</a>
  <a aria-current={us?'page':undefined} href={root+'us/'+(holdings?'holdings/':'')}>美股{text}</a>
  {holdings&&<a href={sections.review[2]}>资产与复盘 <ArrowUpRight size={14}/></a>}
 </nav>
}

export function Navigation(){
 const saved=!!token(),hidden=isHidden()
 const [night,theme]=useChoice('night')
 const [slim,fold]=useChoice('slim')
 const [open,setOpen]=React.useState<''|'more'|'space'|'menu'>('')
 const close=()=>setOpen('')
 React.useEffect(()=>{
   const show=()=>setOpen('space')
   window.addEventListener('unlock-request',show)
   return()=>window.removeEventListener('unlock-request',show)
 },[])
 const favorites=saved&&<a className="os-item" href={monitor+'?list=star'} title="我的收藏"><Star/><span>我的收藏</span></a>
 const label=saved?'已解锁':hidden?'公开视图':'解锁私人空间'
 const Icon=saved?LockKeyholeOpen:hidden?EyeOff:LockKeyhole
 const account=<button type="button" onClick={()=>setOpen('space')} aria-label={label} className="os-lock" title={label} aria-haspopup="dialog">
   <Icon/><span>{label}</span></button>
 const phoneMore=saved&&(code==='sector'||code==='review')
 const links:Page[]=saved?['today','watch','hold','research']:['today','watch','sector','research']
 return <>
  <div className="os-rail">
   <div className="os-head"><a className="os-brand" href={root} aria-label="投资观察">
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="1" y="1" width="24" height="24" rx="7" fill="var(--accent)"/><path d="M7.5 17.8V13M13 17.8V7.3M18.5 17.8V10.6" stroke="var(--on-accent)" strokeWidth="2.3" strokeLinecap="round"/></svg>
    <span>投资观察</span></a>
    <button className="os-icon os-fold" aria-label={slim?'展开侧栏':'收起侧栏'} title="切换侧栏" onClick={fold}><PanelLeft/></button>
    <button className="os-icon os-open" aria-label="展开导航" onClick={()=>setOpen('menu')}><PanelLeft/></button>
   </div>
   <div className="os-lookup"><Finder/></div>
   <nav className="os-links" aria-label="网站导航">
    {favorites}
    <div className="os-section">日常</div>
    <PageLink id="today"/><PageLink id="watch"/>{saved&&<MarketMenu id="hold"/>}
    <div className="os-section">{saved?'研究与复盘':'研究'}</div>
    <MarketMenu id="sector"/><PageLink id="research"/>{saved&&<PageLink id="review"/>}
   </nav>
   <div className="os-foot">
    <DisplaySettings rail/>
   </div>
   <div className="os-actions">
    <button type="button" className="os-icon" aria-pressed={night} aria-label="深色模式" title={night?'切换浅色':'切换深色'} onClick={theme}>{night?<Sun/>:<Moon/>}</button>
    {account}
   </div>
  </div>
  <nav className="os-mobile" aria-label="手机导航">
   {links.map(id=><PageLink id={id} key={id} short/>)}
   <button aria-label="更多栏目" aria-expanded={open==='more'} aria-current={phoneMore?'page':undefined} className="os-item" onClick={()=>setOpen('more')}><Ellipsis/><span>{phoneMore?sections[code as 'sector'|'review'][1]:'更多'}</span></button>
  </nav>
  {(open==='menu'||open==='more')&&<Popup label={open==='more'?'更多栏目':'投资观察'} close={close}>
    <nav className="os-more">
     {open==='menu'&&links.map(id=><PageLink key={id} id={id}/>)}
     {saved&&<><PageLink id="sector"/><PageLink id="review"/>{favorites}</>}
     <a className="os-item" href={root+'us/'}>美股行业 <ArrowUpRight/></a>
     {saved&&<a className="os-item" href={root+'us/holdings/'}>美股持仓 <ArrowUpRight/></a>}
     <DisplaySettings rail onDone={close}/>
    </nav>
  </Popup>}
  {open==='space'&&<Popup label={saved||hidden?'私人空间':'解锁私人空间'} close={close}>
    {saved||hidden?<div className="space-controls">
      <p>{remembered()?'已记住此浏览器。':'仅当前标签页已授权。'}临时隐藏后可直接恢复。借给别人使用前，请先锁定。</p>
      <button className="os-item" onClick={()=>setHidden(root,!hidden)}>
        {hidden?<Eye/>:<EyeOff/>}<span>{hidden?'恢复私人内容':'临时隐藏私人内容'}</span>
      </button>
      <button className="os-item" onClick={()=>forget(root)}><LockKeyhole/><span>锁定并忘记此设备</span></button>
    </div>:<PasswordForm/>}
  </Popup>}
  {(code==='sector'||holdings)&&<MarketTabs/>}
 </>
}

export function HeldSummary(){
 const d=useDesk(),t=JSON.parse(document.querySelector('#holdings-map-data')?.textContent||'{}')
 const confirmed=confirmationDay(t.holdingsConfirmedAt)
 const broker=matchedSnapshot(t,confirmed)
 const amount=(n:number)=>n.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2})
 const status=t.updateStatus
 const rows=d.rows.filter(x=>x.plan&&!x.symbol.endsWith('HK')).sort((a,b)=>a.plan!.order-b.plan!.order)
 const mismatch=rows.some(x=>x.tradeDate!==t.snapshotDate||![...t.stocks,...t.etfs].some(s=>s.symbol===x.symbol&&s.price===x.close))
 const [symbol,select]=React.useState('')
 const [mode,choose]=React.useState<''|'reduce'|'cover'|'t'>('')
 const focus=rows.find(r=>r.symbol===symbol)||rows.find(r=>r.symbol===new URLSearchParams(location.search).get('stock'))||rows[0]
 const mark=broker?.rows.find(r=>r.symbol===focus?.symbol)
 const unit=t.etfs?.some((e:{symbol:string})=>e.symbol===focus?.symbol)?'份':'股'
 const plan=focus?.plan
 const ready=!!plan && !mismatch && planReady(focus)
 const outdated=(r:typeof focus)=>!!r.positionReview&&!matchesPosition(r.positionReview,broker,r.symbol)
 const review=focus&&!mismatch&&!outdated(focus)?reviewState(focus):null
 const switchAction=(v:typeof mode)=>{
  choose(v)
  if(innerWidth<=800)requestAnimationFrame(()=>document.querySelector(v?'.hold-action':'.held-picks')?.scrollIntoView({block:'start'}))
 }
 const modes=reviewModes
 return <section className="ds-held">
 <div className="ds-title"><h2>持仓复核</h2><a href={monitor+'?scope=held'}>全部计划 ↗</a></div>
 <p className={'holding-stamps '+(mismatch||status?.state!=='success'?'ds-alert':'ds-note')}>持仓确认 {confirmed||'待核'} {broker?.time}　收盘行情 {t.snapshotDate}　研究 {t.researchDate}。{mismatch?'跟踪页与持仓页日期或价格不同，先核对再操作。':status?.state!=='success'&&status?.reason}{!rows.length&&!d.busy?'跟踪计划未加载。':''}</p>
 {broker&&<div className="ds-facts broker-totals is-personal" aria-label="普通账户截图汇总">
 <small>普通账户 · {broker.date} {broker.time} 盘中截图</small>
 <span>{broker.rows.length} 项市值 <b>{amount(broker.value)} 元</b></span>
 <span>持仓盈亏 <b>{amount(broker.pnl)} 元</b></span>
 <span>截图当日盈亏 <b>{amount(broker.dayPnl)} 元（{broker.dayPct.toFixed(2)}%）</b></span>
 </div>}
 {broker&&confirmed>t.snapshotDate?<p className="ds-note">持仓比收盘行情新。行情和 K 线仍按上次收盘显示。</p>
 :confirmed!==t.snapshotDate&&<aside className="freshness"><b>持仓与行情日期不同</b> 仓位按 {confirmed||'未确认'} 的记录。请先核对此后成交和可用数量。{t.researchDate<t.snapshotDate?'研究日期也早于行情，排名仅供参考。':''}</aside>}
 {plan&&<><div className="ds-tabs" role="group" aria-label="持仓复核类别"><button aria-pressed={!mode} onClick={()=>switchAction('')}>全部持仓</button>{(Object.keys(modes) as (keyof typeof modes)[]).map(k=><button key={k} disabled={!ready&&!review} aria-pressed={mode===k} onClick={()=>switchAction(k)}>{modes[k]}</button>)}</div>
 <div className="hold-layout"><section className="ds-panel"><h3>复核顺序</h3>
 <div className="ds-themes held-picks">{rows.map(r=><a key={r.symbol} href={jump(r.symbol)} aria-current={focus===r?'true':undefined} onClick={e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault();choose('');select(r.symbol)
 if(innerWidth<=800)requestAnimationFrame(()=>document.querySelector('.hold-action')?.scrollIntoView({block:'start'}))
 }}><div><b>{r.name}</b><small>{r.symbol} · {r.industry}</small></div><span className={'ds-tag '+(inDate(r)?'amber':'quiet')}>{mismatch?'行情待核':outdated(r)?'持仓待核':planLabel(r)}</span></a>)}</div></section>
 <section className="ds-panel hold-action" aria-live="polite"><div className="ds-title"><h2>{focus.name}</h2><small>{focus.symbol}</small></div>
 {broker&&mark&&<div className="broker-position is-personal">
 <small>普通账户 · {broker.date} {broker.time} 截图</small>
 <div>持仓 <b>{mark.shares.toLocaleString('zh-CN')} {unit}</b>　可用 {mark.available.toLocaleString('zh-CN')} {unit}　成本 {mark.cost.toFixed(4)} 元</div>
 <div>截图价 {mark.price.toFixed(3)} 元　市值 {amount(mark.value)} 元　持仓盈亏 {amount(mark.pnl)} 元（{mark.pct.toFixed(2)}%）</div>
 </div>}
 <div className="ds-facts"><span>{focus.tradeDate} 收盘 {focus.close} {focus.currency}</span>{!review&&<span>{plan.paused?'原计划暂停':planLabel(focus)} · {plan.validOn}</span>}</div>
 {review?<ReviewNote review={review} mode={mode}/>:!ready?<p className="ds-alert">{mismatch?'持仓与跟踪行情不一致':outdated(focus)?'持仓与复核快照不一致':stalePlan(focus)?'原计划已停用':planLabel(focus)}，暂停操作判断。可在完整计划中查看原记录。</p>:
 <div className="is-personal"><h3>{plan.priority}</h3><p>{plan.trigger}</p>
 {inDate(focus)&&<p className="ds-alert">盘中请看已核实的提醒，收盘快照不能确认是否触发。</p>}
 {(Object.keys(modes) as (keyof typeof modes)[]).filter(k=>!mode||k===mode).map(k=><div key={k} className="hold-line"><b>{modes[k]}</b><span>{plan[k]}</span></div>)}
 <div className="hold-line"><b>取消</b><span>{plan.cancel}</span></div></div>}
 <div className="ds-title"><a href={jump(focus.symbol)}>核对完整计划 ↗</a><a href={monitor+'?view=review&stock='+focus.symbol}>该股复盘 ↗</a><a href={root+'h/?stock='+focus.symbol}>{t.stocks.some((s:{symbol:string})=>s.symbol===focus.symbol)?'个股与 K 线':'基金详情'} ↗</a></div>
 <button className="back-to-hold" onClick={()=>document.querySelector('.ds-held .ds-tabs')?.scrollIntoView({block:'start'})}>↑ 返回持仓和操作选择</button>
 </section></div></>}
 </section>
}
