import {followTheme} from './plot-theme'
import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { createChart, LineSeries, ColorType, CrosshairMode, LineStyle, type ISeriesApi, type IChartApi } from 'lightweight-charts'

type Point=[string,number]
type Series={group:string;name:string;start:string;end:string;current:number;high:number;highDate:string;drawdown:number;return1y:number;daily:Point[]}
export type Payload={start:string;asOf:string;series:Series[]}
const color=['#517cc8','#ad751e','#259779','#c2658d','#9072db','#808080']
const number=(n:number)=>n.toLocaleString('zh-CN',{maximumFractionDigits:2})
const pct=(n:number)=>(n>0?'+':'')+n.toFixed(1)+'%'
const chartOptions={layout:{background:{type:ColorType.Solid,color:'#ffffff'},textColor:'#84958b',fontSize:12,attributionLogo:true},grid:{vertLines:{color:'#f4f7f3'},horzLines:{color:'#edf2ed'}},crosshair:{mode:CrosshairMode.Normal},rightPriceScale:{minimumWidth:66,borderVisible:false,scaleMargins:{top:.15,bottom:.12}},timeScale:{borderVisible:false,rightOffset:2,lockVisibleTimeRangeOnResize:true},handleScroll:{mouseWheel:false,pressedMouseMove:true,horzTouchDrag:true,vertTouchDrag:false},handleScale:{mouseWheel:true,pinch:true,axisPressedMouseMove:true}} as const
function average(rows:Point[],size=20):Point[]{let sum=0;return rows.map(([d,v],i)=>{sum+=v;if(i>=size)sum-=rows[i-size][1];return [d,sum/Math.min(size,i+1)]})}
// industryDates verifies that all series have the same ordered trading dates.
// Logical indices still address the original records when zoomed or panned.
function bindReadout(element:HTMLElement,chart:IChartApi,line:ISeriesApi<'Line'>,rows:Point[],select:(index:number|null)=>void){
  let cursor:number|null=null
  let pending=0,keyboard=false
  function release(){
    keyboard=false
    cancelAnimationFrame(pending)
  }
  function move(event:PointerEvent){
    if(event.movementX||event.movementY||event.pointerType==='touch')release()
  }
  function read(index:number|null){
    cursor=index
    select(index)
  }
  chart.subscribeCrosshairMove(({logical,time})=>{
    // Scrolling a focused iframe can fire a pointer event at its old viewport
    // coordinates. Keep the crosshair on the selected trading day until direct input.
    if(keyboard && cursor!==null){
      if(logical!==cursor){
        cancelAnimationFrame(pending)
        pending=requestAnimationFrame(()=>{
          if(!keyboard||cursor===null)return
          const [date,value]=rows[cursor]
          chart.setCrosshairPosition(value,date,line)
        })
      }
      return
    }
    read(time!==undefined && logical!==undefined && rows[logical] ? logical : null)
  })
  function clear(){
    release()
    chart.clearCrosshairPosition()
    read(null)
  }
  function onKey(event:KeyboardEvent){
    if(event.altKey||event.ctrlKey||event.metaKey)return
    if(event.key==='Escape'){clear();return}
    if(!['Home','End','ArrowLeft','ArrowRight'].includes(event.key))return
    const range=chart.timeScale().getVisibleLogicalRange()
    if(!range)return
    event.preventDefault()
    // Floating point error after fitContent can leave the first index just above zero.
    const start=Math.max(0,Math.ceil(range.from-1e-6))
    const end=Math.min(rows.length-1,Math.floor(range.to+1e-6))
    if(end<start)return
    const next=event.key==='Home'?start:event.key==='End'?end:
      (cursor??end)+(event.key==='ArrowLeft'?-1:1)
    const index=Math.max(start,Math.min(end,next))
    const [date,value]=rows[index]
    keyboard=true
    read(index)
    chart.setCrosshairPosition(value,date,line)
  }
  element.addEventListener('pointerdown',release,true)
  element.addEventListener('pointermove',move,true)
  element.addEventListener('wheel',release,true)
  element.addEventListener('keydown',onKey)
  element.addEventListener('blur',clear)
  return ()=>{
    release()
    element.removeEventListener('pointerdown',release,true)
    element.removeEventListener('pointermove',move,true)
    element.removeEventListener('wheel',release,true)
    element.removeEventListener('keydown',onKey)
    element.removeEventListener('blur',clear)
  }
}
const readKeys='左右键逐日查看，Home 和 End 跳至可见区间首尾，Esc 恢复最新读数'
function Credit(){return <a className="ic-credit" href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">TradingView Lightweight Charts™ · © 2025 TradingView, Inc. ↗</a>}
function Range({value,onChange}:{value:string;onChange:(x:string)=>void}){return <div className="ic-range" role="group" aria-label="图表时间范围">{[['60','60日'],['120','120日'],['all','一年']].map(([v,label])=><button type="button" key={v} aria-pressed={value===v} onClick={()=>onChange(v)}>{label}</button>)}</div>}
function IndustrySelect({selector,doc,series}:{selector:HTMLSelectElement;doc:Document;series:Series[]}){
 const [value,setValue]=React.useState(selector.value)
 const [query,setQuery]=React.useState('')
 React.useEffect(()=>{const sync=()=>setValue(selector.value);selector.addEventListener('industry-selected',sync);return ()=>selector.removeEventListener('industry-selected',sync)},[selector])
 const [placement,setPlacement]=React.useState<{side:'top'|'bottom';height:number}>({side:'bottom',height:320})
 const onOpenChange=(open:boolean)=>{
  if(!open)return
  const trigger=doc.querySelector<HTMLElement>('.ic-selector-trigger')
  const frame=doc.defaultView?.frameElement
  if(!trigger||!frame)return
  const outer=frame.getBoundingClientRect(),inner=trigger.getBoundingClientRect()
  const top=outer.top+inner.top,bottom=outer.top+inner.bottom
  const footer=document.querySelector('.os-mobile')?.getBoundingClientRect().height||0
  const above=Math.max(0,top-12),below=Math.max(0,window.innerHeight-footer-bottom-12)
  const side=below<240&&above>below?'top':'bottom'
  setPlacement({side,height:Math.max(80,Math.min(320,(side==='top'?above:below)-8))})
 }
 const options=Array.from(selector.options).map(option=>({value:option.value,label:option.text}))
 React.useEffect(()=>{selector.hidden=true;selector.setAttribute('aria-hidden','true');selector.tabIndex=-1;return ()=>{selector.hidden=false;selector.removeAttribute('aria-hidden');selector.tabIndex=0}},[selector])
 const visible=options.filter(o=>!query || (o.label + ' ' + (series.find(s=>s.name===o.value)?.group??'')).toLowerCase().includes(query.toLowerCase()))
 return <><input className="ic-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索行业或分类" aria-label="搜索行业"/><Select value={value} items={options} onOpenChange={onOpenChange} onValueChange={next=>{if(!next||next===selector.value)return;setValue(String(next));selector.value=String(next);selector.dispatchEvent(new Event('change',{bubbles:true}))}}><SelectTrigger aria-label="选择行业查看日线明细" className="ic-selector-trigger"><SelectValue/></SelectTrigger><SelectContent className="ic-selector-menu" positionerClassName="ic-selector-positioner" portalContainer={doc.body} align="start" side={placement.side} style={{maxHeight:placement.height}} alignItemWithTrigger={false}>{visible.map(option=><SelectItem className="ic-selector-option" key={option.value} value={option.value}>{option.label} <small>{series.find(s=>s.name===option.value)?.group}</small></SelectItem>)}{!visible.length&&<div className="ic-empty">没有匹配的行业</div>}</SelectContent></Select></>
}
function Detail({item,asOf}:{item:Series;asOf:string}){
  const [range,setRange]=React.useState('all')
  const [cursor,setCursor]=React.useState<number|null>(null)
  const el=React.useRef<HTMLDivElement>(null)
  const chartRef=React.useRef<IChartApi|null>(null)
  const bars=React.useMemo(()=>range==='all'?item.daily:item.daily.slice(-Number(range)),[item,range])
  // Keep the full history for the moving average even at the start of a short range.
  const available=React.useMemo(()=>average(item.daily).slice(-bars.length),[item,bars])
  React.useEffect(()=>{
    if(!el.current)return
    const chart=createChart(el.current,{...chartOptions,autoSize:true,height:310})
    const stopTheme=followTheme(chart)
    chartRef.current=chart
    const line=chart.addSeries(LineSeries,{color:color[0],lineWidth:2,lastValueVisible:true,priceLineVisible:false,title:'收盘',crosshairMarkerVisible:true})
    const ma=chart.addSeries(LineSeries,{color:color[1],lineWidth:2,lineStyle:LineStyle.Dashed,lastValueVisible:false,priceLineVisible:false,crosshairMarkerVisible:true})
    line.setData(bars.map(([time,value])=>({time,value})))
    ma.setData(available.map(([time,value])=>({time,value})))
    chart.timeScale().fitContent()
    const stopReading=bindReadout(el.current,chart,line,bars,setCursor)
    return ()=>{stopReading();chartRef.current=null;stopTheme();chart.remove()}
  },[bars,available])
  const index=cursor!==null && bars[cursor]?cursor:bars.length-1
  const [date,value]=bars[index]
  return <div className="ic-detail">
    <div className="ic-detail-head">
      <h3>{item.name} <span>{range==='all'?'一年日线':`近 ${range} 个交易日`}</span></h3>
      <div>
        <Range value={range} onChange={value=>{setCursor(null);setRange(value)}}/>
        <button className="ic-reset" type="button" onClick={()=>chartRef.current?.timeScale().fitContent()}>恢复图表范围</button>
      </div>
    </div>
    <div className="ic-summary">
      <div><small>最新收盘</small><strong>{number(item.current)}</strong></div>
      <div><small>一年最高收盘</small><strong>{number(item.high)}</strong><span>{item.highDate}</span></div>
      <div><small>距一年高点</small><strong className="ic-loss">{pct(item.drawdown)}</strong></div>
      <div><small>一年涨跌</small><strong className={item.return1y>=0?'ic-up':'ic-loss'}>{pct(item.return1y)}</strong></div>
    </div>
    <div className="ic-selected ic-key" role="status" aria-atomic="true">
      <time>{date}</time>
      <span><i style={{color:color[0]}}/>收盘 <b>{number(value)}</b></span>
      <span><i className="ic-dashed" style={{color:color[1]}}/>20日均线 <b>{number(available[index][1])}</b></span>
    </div>
    <div className="ic-plot" ref={el} tabIndex={0} role="group" aria-label={`${item.name}日收盘和20日均线图，${readKeys}`}/>
    <div className="ic-footer">
      <span>拖动或缩放 · 左右键逐日查看 · 数据截至 {asOf}</span>
      <Credit/>
    </div>
  </div>
}
function Group({group,items,benchmark,asOf}:{group:string;items:Series[];benchmark:Series;asOf:string}){
  const [hidden,setHidden]=React.useState<string[]>([])
  const [cursor,setCursor]=React.useState<number|null>(null)
  const el=React.useRef<HTMLDivElement>(null)
  const chartRef=React.useRef<IChartApi|null>(null)
  const savedRange=React.useRef<{from:number;to:number}|null>(null)
  const series=React.useMemo(()=>[...items,benchmark].map((item,i)=>({
    item,color:color[i],
    rows:item.daily.map(([date,value]):Point=>[date,value/item.daily[0][1]*100])
  })),[items,benchmark])
  const visible=React.useMemo(()=>series.filter(({item})=>!hidden.includes(item.name)),[series,hidden])
  React.useEffect(()=>{
    if(!el.current||!visible.length)return
    const chart=createChart(el.current,{...chartOptions,autoSize:true,height:220,rightPriceScale:{...chartOptions.rightPriceScale,minimumWidth:54,scaleMargins:{top:.12,bottom:.1}}})
    const stopTheme=followTheme(chart)
    chartRef.current=chart
    const lines=visible.map(({item,color,rows})=>{
      const base=item===benchmark
      const line=chart.addSeries(LineSeries,{color,lineWidth:base?1:2,lineStyle:base?LineStyle.Dashed:LineStyle.Solid,lastValueVisible:false,priceLineVisible:false,crosshairMarkerVisible:true,priceFormat:{type:'price',precision:1,minMove:.1}})
      line.setData(rows.map(([time,value])=>({time,value})))
      return line
    })
    if(savedRange.current)chart.timeScale().setVisibleLogicalRange(savedRange.current)
    else chart.timeScale().fitContent()
    const stopReading=bindReadout(el.current,chart,lines[0],visible[0].rows,setCursor)
    return ()=>{
      savedRange.current=chart.timeScale().getVisibleLogicalRange()
      chartRef.current=null
      stopReading()
      stopTheme()
      chart.remove()
    }
  },[visible,benchmark])
  const toggle=(name:string)=>{
    setCursor(null)
    setHidden(h=>h.includes(name)?h.filter(x=>x!==name):[...h,name])
  }
  const index=cursor??benchmark.daily.length-1
  return <section className="ic-group">
    <div className="ic-group-head">
      <div><h3>{group}</h3><p>起点 = 100 · 同期比较</p></div>
      <button type="button" className="ic-reset" onClick={()=>{if(visible.length)chartRef.current?.timeScale().fitContent();else setHidden([])}}>{visible.length?'恢复范围':'显示全部'}</button>
    </div>
    {visible.length?<><div className="ic-group-readout" role="status" aria-atomic="true">
      <time>{benchmark.daily[index][0]}</time>
      <div className="ic-values">{visible.map(({item,rows})=><span key={item.name}>{item.name} <b>{rows[index][1].toFixed(1)}</b></span>)}</div>
    </div>
    <div className="ic-group-plot" ref={el} tabIndex={0} role="group" aria-label={`${group}近一年标准化走势，${readKeys}`}/></>:
    <div className="ic-empty-plot" role="status">全部曲线已隐藏，点击图例重新显示。</div>}
    <div className="ic-legend">{series.map(({item,color})=>
      <button key={item.name} type="button" className={hidden.includes(item.name)?'is-muted':''} aria-pressed={!hidden.includes(item.name)} onClick={()=>toggle(item.name)}>
        <i className={item===benchmark?'ic-dashed':''} style={{color}}/><span>{item.name}</span><b>{pct(item.return1y)}</b>
      </button>
    )}</div>
    <div className="ic-group-foot"><span>图例为一年涨跌 · {asOf} 收盘</span><Credit/></div>
  </section>
}
export function mountIndustryCharts(frame:HTMLIFrameElement,payload:Payload){
 const doc=frame.contentDocument;if(!doc)return
 const selector=doc.querySelector<HTMLSelectElement>('#sector-select'),detail=doc.querySelector<HTMLElement>('#detail-chart'),grid=doc.querySelector<HTMLElement>('#trend-grid'),benchmark=payload.series.find(s=>s.group==='基准')
 if(!selector||!detail||!grid||!benchmark||!payload.series.length)return
 let detailRoot:Root|undefined
 function updateDetail(){const item=payload.series.find(s=>s.name===selector!.value);if(!item)return;detailRoot?.unmount();detail!.replaceChildren();detailRoot=createRoot(detail!);detailRoot.render(<Detail key={item.name} item={item} asOf={payload.asOf}/>)}
 updateDetail();selector.addEventListener('change',event=>{event.stopImmediatePropagation();updateDetail();selector.dispatchEvent(new Event('industry-selected'))},true)
 const selectMount=doc.createElement('div');selectMount.className='ic-selector-root';selector.after(selectMount);createRoot(selectMount).render(<IndustrySelect selector={selector} doc={doc} series={payload.series}/>)
 function goTo(target:string){
  const section=doc?.querySelector<HTMLElement>(target)
  if(!section)return
  const heading=section.querySelector('h2')
  if(heading){
   heading.tabIndex=-1
   heading.focus({preventScroll:true})
  }
  section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})
 }
 const jump=(name:string)=>{selector.value=name;selector.dispatchEvent(new Event('change',{bubbles:true}));goTo('.hero-panel')}
 const bindRows=()=>{doc.querySelectorAll<HTMLElement>('.drawdown-row, #sector-table tbody tr').forEach(row=>{const name=row.querySelector('.drawdown-name strong, .drawdown-name b')?.textContent?.trim()||row.querySelector('td')?.textContent?.trim()||Array.from(selector.options).find(o=>row.textContent?.includes(o.value))?.value;if(!name||!Array.from(selector.options).some(o=>o.value===name))return;row.dataset.jump=name;row.setAttribute('tabindex','0');row.setAttribute('role','button');row.setAttribute('aria-label',`${name}，查看日线趋势`);row.addEventListener('click',()=>jump(name));row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();jump(name)}})})};bindRows()
 const header=doc.querySelector('.dashboard-header');if(header){const n=doc.createElement('nav');n.className='ic-jump';n.setAttribute('aria-label','页面快速导航');[['日线趋势','.hero-panel'],['回撤排行','[aria-label=回撤排序]'],['行业对比','[aria-label=行业分组走势]'],['行业明细','[aria-label=行业明细表]']].forEach(([label,target])=>{const a=doc.createElement('a');a.href='#';a.textContent=label;a.addEventListener('click',e=>{e.preventDefault();goTo(target)});n.append(a)});header.after(n)}
 const groups=['科技','先进制造','消费医药','资源金融'];grid.replaceChildren();const groupRoot=createRoot(grid);groupRoot.render(<>{groups.map(group=><Group key={group} group={group} items={payload.series.filter(s=>s.group===group)} benchmark={benchmark} asOf={payload.asOf}/>)}</>)
 const main=doc.getElementById('industry-drawdown-vis');if(main){const resize=()=>{if(frame.isConnected)frame.style.height=`${Math.ceil(main.getBoundingClientRect().height)}px`};const observer=new ResizeObserver(resize);observer.observe(main);resize()}
}
