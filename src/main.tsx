import React from 'react'
import {createRoot} from 'react-dom/client'
import {access} from './access'
import {prepareSpace} from './private-space'
import {root,args} from './desk-data'
import {Monitor} from './monitor'
import {Navigation,home} from './nav'
import './styles.css'
import './desk.css'
import './studio.css'
import './next.css'
import './shell.css'
import './overview.css'
import './markets.css'
import './watch.css'
import './space.css'
import './design.css'

// Button groups retain their native Tab, Space and Enter behavior. Left/right
// moves focus only, so browsing controls never changes the current filters.
function moveInGroup(event: KeyboardEvent) {
 const {key, target} = event
 if (!(target instanceof HTMLButtonElement) || event.defaultPrevented || event.isComposing ||
     event.altKey || event.metaKey || event.ctrlKey || event.shiftKey ||
     !['ArrowLeft','ArrowRight','Home','End'].includes(key)) return
 const group = target.parentElement
 if (!group?.matches('.watch-tabs,.watch-switch,.ds-tabs,.rank-switch,.outlook-switch,.scope-tabs,.daily-nav,.trade-ranges,.event-index')) return
 const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>(':scope > button:enabled'))
   .filter(b => b.getClientRects().length && !b.classList.contains('rank-reset'))
 const i = buttons.indexOf(target)
 if (i < 0 || buttons.length < 2) return
 const dest = key==='Home'?0:key==='End'?buttons.length-1:(i+(key==='ArrowRight'?1:-1)+buttons.length)%buttons.length
 event.preventDefault()
 buttons[dest].focus()
}
document.addEventListener('keydown',moveInGroup)

function retry(target:HTMLElement){
 const button=document.createElement('button')
 button.textContent='加载失败，点此重试'
 button.onclick=()=>location.reload()
 target.replaceChildren(button)
}
async function boot(){
 if(!await prepareSpace(root,args))return
 document.documentElement.classList.add('space-ready')
 const nav=document.querySelector<HTMLElement>('.site-tabs')
 if(nav){
  const mount=document.createElement('div')
  mount.className='navigation-root';nav.before(mount)
  createRoot(mount).render(<Navigation/>)
  nav.hidden=true
 }
 const holdings=document.querySelector<HTMLElement>('#map-import')
 if(holdings)void import('./holdings-app').then(m=>m.holdingsApp()).catch(()=>retry(holdings))
 const frame=document.getElementById('industry-root')
 if(frame){
  if(home){
   document.body.classList.add('ds-home')
   createRoot(frame).render(<Monitor home/>)
  }else{
   frame.textContent='正在核对行业收盘数据…'
   void import('./industry-view').then(m=>m.mount(frame)).catch(()=>retry(frame))
  }
 }
 const us=document.getElementById('us-app')
 if(us){
  void import('./us-app').then(({USApp})=>{
   if(location.pathname.includes('/us/holdings/'))access(us,true,payload=>createRoot(us).render(<USApp payload={payload}/>))
   else createRoot(us).render(<USApp/>)
  }).catch(()=>retry(us))
 }
 const monitor=document.getElementById('monitor-app')
 if(monitor)createRoot(monitor).render(<Monitor/>)
}
void boot()
