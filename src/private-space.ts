import {reportToken, sealDevice, unseal, unwrapPassword} from './access-crypto'

const saved = 'observation.space.v1', epoch = 'desk.lock', hidden = 'observation.public-mode'
const localName = 'jybd-device-access'
const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('observation.access-change'):null
let active = '', suspended = false, stamp = '', exiting = false
export const token = () => suspended ? '' : active
export const isHidden = () => suspended && !!active
export function remembered() { try { return !!localStorage.getItem(saved) } catch { return false } }
const readStamp = () => [localStorage.getItem(epoch),localStorage.getItem(hidden),localStorage.getItem(saved),sessionStorage.getItem(saved)].join('|')
const scope = () => location.origin + '/observation/device/' + (localStorage.getItem(epoch) || 'initial')

// One non-exportable key per browser. Neither the password nor the report key is
// written in plaintext to browser storage. A session ticket is scoped to one tab.
async function deviceKey(create: boolean) {
  const candidate = create ? await crypto.subtle.generateKey({name:'AES-GCM',length:256}, false, ['encrypt','decrypt']) : undefined
  return new Promise<CryptoKey>((resolve,reject)=>{
    const req = indexedDB.open(localName,1)
    req.onupgradeneeded = () => req.result.createObjectStore('keys')
    req.onerror = req.onblocked = () => reject(Error('storage'))
    req.onsuccess = () => {
      const db=req.result, tx=db.transaction('keys',create?'readwrite':'readonly')
      const store=tx.objectStore('keys'), get=store.get('current')
      let value: CryptoKey | undefined
      get.onsuccess=()=>{
        value=get.result
        if(!value && candidate){value=candidate;store.add(candidate,'current')}
      }
      tx.onabort=tx.onerror=()=>{db.close();reject(Error('storage'))}
      tx.oncomplete=()=>{db.close();if(value)resolve(value);else reject(Error('storage'))}
    }
  })
}

function clearTab(){
  sessionStorage.removeItem(saved)
  for(const k of Object.keys(sessionStorage)) if(k.startsWith('desk.')) sessionStorage.removeItem(k)
}
export function isRestricted(){
  return /\/(?:h|us\/holdings)(?:\/|$)|\/mobile-holdings\.html$/.test(location.pathname) ||
    new URLSearchParams(location.search).get('view')==='review'
}
function leave(base:string,clean:boolean){
  if(exiting)return
  exiting=true;active=''
  document.body.replaceChildren()
  const url=new URL(location.href)
  if(clean && isRestricted()){location.replace(base);return}
  if(clean){
    const view=url.searchParams.get('view')
    url.search=''
    if(view==='research'||view==='today')url.searchParams.set('view',view)
    if(url.hash!=='#industry')url.hash=''
    history.replaceState(null,'',url.href)
  }
  location.reload()
}
function failedLock(){
  active='';exiting=true
  const message=document.createElement('p')
  message.setAttribute('role','alert')
  message.textContent='浏览器存储受限，无法确认授权已清除。请关闭本站所有标签页，并在浏览器设置中清除本站的访问授权。'
  document.body.replaceChildren(message)
}
export function setHidden(base:string,value:boolean){
  if(!active)return
  try {
    if(value)localStorage.setItem(hidden,'1')
    else localStorage.removeItem(hidden)
    leave(base,value)
  } catch {forget(base)}
}
export function forget(base:string){
  active=''
  document.body.replaceChildren()
  let failed=false
  for(const clear of [
    ()=>localStorage.removeItem(saved),
    clearTab,
    ()=>localStorage.setItem(epoch,crypto.randomUUID()),
    ()=>localStorage.removeItem(hidden),
    ()=>indexedDB.deleteDatabase(localName),
    ()=>channel?.postMessage('locked')
  ]){
    try{clear()}catch{failed=true}
  }
  if(failed)failedLock()
  else leave(base,true)
}
export async function prepareSpace(base:string,args:URLSearchParams){
  // Drop legacy access fragments, preserving real report links after authentication.
  const hash=location.hash
  // Strip private links immediately. Restore only a valid, unambiguous anchor
  // after the stored device and current tab state have been verified.
  const reviewPage=args.get('view')==='review' && /\/monitor\/(?:index\.html)?$/.test(location.pathname)
  const requested=reviewPage && (/^#event(?:=|&|$)/.test(hash) || args.has('event'))
  const safeAnchor=/^#event=EV-[0-9]{5,6}-[A-Za-z0-9_-]{1,100}~[1-9][0-9]{0,10}$/.test(hash)
  const invalidLink=requested && ((!!hash && (!safeAnchor || args.has('event'))) ||
    args.getAll('event').length>1 || (!hash && !/^EV-[0-9]{5,6}-[A-Za-z0-9_-]{1,100}$/.test(args.get('event')||'')))
  const business=/^#(portfolio|events|stock-ranking|valuation-detail|trade-detail|funds|stock-detail|deals|system|map-[a-z-]+)$/.test(hash)
  if(hash && hash!=='#industry' && !business)
    history.replaceState(null,'',location.pathname+location.search)
  channel?.addEventListener('message',e=>{
    if(e.data!=='locked'||exiting)return
    try{clearTab();leave(base,true)}catch{failedLock()}
  })
  try {
    const old='jybd-report-key-v1'
    if(localStorage.getItem(old)||sessionStorage.getItem(old)){
      localStorage.removeItem(old);sessionStorage.removeItem(old)
      if(!localStorage.getItem(saved))localStorage.setItem(epoch,crypto.randomUUID())
    }
    localStorage.removeItem('desk.remember')
    if(!localStorage.getItem('observation.pair-retired')){
      try{indexedDB.deleteDatabase('jybd-device-v1');localStorage.setItem('observation.pair-retired','1')}catch{}
    }
    localStorage.removeItem('observation.ui.privacy')
    document.documentElement.classList.remove('privacy')
    if(sessionStorage.getItem('desk.epoch')!==(localStorage.getItem(epoch)||'')){
      clearTab();sessionStorage.setItem('desk.epoch',localStorage.getItem(epoch)||'')
    }
    stamp=readStamp()
    const check=()=>{
      try{if(stamp!==readStamp())leave(base,true)}
      catch{if(active)failedLock()}
    }
    window.addEventListener('storage',check)
    window.addEventListener('pageshow',check)
    window.addEventListener('focus',check)
    document.addEventListener('visibilitychange',check)
    const raw=localStorage.getItem(saved)||sessionStorage.getItem(saved)
    if(raw){
      const key=await deviceKey(false)
      const data=await unseal(JSON.parse(raw),key,scope())
      check()
      if(exiting)return false
      active=reportToken(data)
      suspended=localStorage.getItem(hidden)==='1'
    }
  } catch { active='' }
  if(!token() && isRestricted()){
    document.body.replaceChildren()
    location.replace(base)
    return false
  }
  if(!token()){
    const url=new URL(location.href)
    const blocked=['stock','event','list','back']
    if(args.get('scope')==='held')blocked.push('scope')
    if(args.get('sort')==='risk')blocked.push('sort')
    for(const k of blocked){url.searchParams.delete(k);args.delete(k)}
    if(business)url.hash=''
    if(url.href!==location.href)history.replaceState(null,'',url.href)
  }
  if(token() && !exiting && requested && (invalidLink || safeAnchor)){
    const url=new URL(location.href)
    url.searchParams.delete('event')
    args.delete('event')
    // An invalid link must not silently select the newest event, even on reload.
    url.hash=invalidLink ? 'event=invalid' : hash
    history.replaceState(null,'',url.href)
  }
  if(token())window.dispatchEvent(new Event('private-space-ready'))
  return !exiting
}

export async function unlock(base:string,password:string,persist:boolean,signal:AbortSignal){
  const r=await fetch(base+'private-access.json',{cache:'no-store',signal:AbortSignal.any([signal,AbortSignal.timeout(15000)])})
  if(!r.ok)throw Error('network')
  const raw=await unwrapPassword(password,await r.json())
  try{
    const key=await deviceKey(true)
    const packet=await sealDevice(raw,key,scope())
    if(signal.aborted||exiting)return
    if(!stamp||stamp!==readStamp())throw Error('storage')
    const storage=persist?localStorage:sessionStorage
    storage.setItem(saved,JSON.stringify(packet))
    if(persist)sessionStorage.removeItem(saved)
    else localStorage.removeItem(saved)
    localStorage.removeItem(hidden)
    leave(base,false)
  }catch{ throw Error('storage') }
}
