import React from 'react'
import {createRoot} from 'react-dom/client'
import {root} from './desk-data'
import {Sectors} from './sectors'
import {industryDates} from './freshness'
import {mountIndustryCharts,type Payload} from './industry-charts'
import template from './industry-template.html?raw'

export async function mount(host:HTMLElement){
 const response=await fetch(root+'industry-data.json',{cache:'no-store',signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error()
 const data:Payload=await response.json()
 if(!industryDates(data,'A')){
  createRoot(host).render(<main className="ds-main"><p className="ds-alert" role="alert">A 股行业数据不完整或日期不一致，已暂停展示排名和图表。</p><button className="retry" onClick={()=>location.reload()}>重新读取</button></main>)
  return
 }
 const box=document.createElement('div'),frame=document.createElement('iframe')
 frame.id='chart-frame'
 frame.title='A 股 20 行业一年走势'
 frame.setAttribute('sandbox','allow-scripts allow-same-origin')
 frame.referrerPolicy='no-referrer'
 frame.addEventListener('load',()=>{
  const doc=frame.contentDocument
  if(!doc?.querySelector('#sector-select'))return
  // The iframe has its own CSS cascade. Share only the display tokens.
  const syncTheme=()=>{
   const theme=getComputedStyle(document.body)
   for(const key of ['--bg','--ink','--fg','--dim','--soft','--hover','--edge','--line','--choice','--rise','--fall','--ui-font','--kd-control','--kd-row','--kd-focus','--kd-border']){
    doc.documentElement.style.setProperty(key,theme.getPropertyValue(key))
   }
   for(const name of ['night','roomy'])doc.documentElement.classList.toggle(name,document.documentElement.classList.contains(name))
  }
  syncTheme()
  const observer=new MutationObserver(syncTheme)
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['class','data-density']})
  window.addEventListener('resize',syncTheme)
  frame.contentWindow?.addEventListener('pagehide',()=>{
   observer.disconnect()
   window.removeEventListener('resize',syncTheme)
  },{once:true})
  mountIndustryCharts(frame,data)
  createRoot(box).render(<div className="ds-main ds-sector-outer"><Sectors data={data.series} snapshot={<span className="industry-status" role="status">{data.asOf} 收盘快照 · 盘中请核对最新行情</span>} onJump={name=>{
 const doc=frame.contentDocument!,select=doc.querySelector('select')!
 select.value=name;select.dispatchEvent(new Event('change',{bubbles:true}));doc.querySelector('.hero-panel')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }}/></div>)
 },{once:true})
 frame.srcdoc=template.replace('__INDUSTRY_SNAPSHOT__',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
 host.replaceChildren(box,frame)
}
