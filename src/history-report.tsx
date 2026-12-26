import React from 'react'
import {History,ChevronDown} from 'lucide-react'
import {sealed,token} from './desk-data'

type RecordSet = {notes:string[],groups:{title:string;rows:string[][]}[]}
async function readHistory(t:string):Promise<RecordSet>{
  const {history}=await sealed<{history:string}>('history.enc',t)
  // Extract text from the historical report, never inject its markup or execute its scripts.
  const doc=new DOMParser().parseFromString(history,'text/html')
  const groups=Array.from(doc.querySelectorAll('section[id]'),section=>({
    title:section.querySelector('h2')?.textContent||'',
    rows:Array.from(section.querySelectorAll('tr'),tr=>Array.from(tr.cells,td=>
      Array.from(td.childNodes,n=>n.textContent).join(' ')))
  }))
  if(groups.length!==4||!groups.every(g=>g.rows.length>1))throw Error('history')
  const notes=Array.from(doc.querySelectorAll('p'),p=>p.textContent||'')
  return {notes,groups}
}
export function HistoricalResearch(){
  const [record,show]=React.useState<RecordSet|null>()
  const [open,set]=React.useState(false)
  React.useEffect(()=>{
    const t=token()
    if(!t||!open||record)return
    let active=true
    readHistory(t).then(data=>{if(active&&token()===t)show(data)}).catch(()=>{if(active)show(null)})
    return ()=>{active=false}
  },[open])
  if(!token())return null
  return <details className="ds-panel archive-tables" onToggle={e=>set(e.currentTarget.open)}>
    <summary><History size={16} aria-hidden="true"/>历史四行业排名 <time>2026-12-09</time><ChevronDown size={16} aria-hidden="true"/></summary>
    {record===null?<p role="alert">历史报告暂时无法读取，请收起后重试。</p>:!record?<p>读取中…</p>:<>
      {record.notes.map((n,i)=><p key={i}>{n}</p>)}
      {record.groups.map(g=><div key={g.title}><h3>{g.title}</h3><div className="ds-over" role="region" tabIndex={0} aria-label={g.title+'，可横向滚动'}><table>
        <thead><tr>{g.rows[0].map((cell,i)=><th key={i}>{cell}</th>)}</tr></thead>
        <tbody>{g.rows.slice(1).map((row,i)=><tr key={i}>{row.map((cell,k)=><td key={k}>{cell}</td>)}</tr>)}</tbody>
      </table></div></div>)}
    </>}
  </details>
}
