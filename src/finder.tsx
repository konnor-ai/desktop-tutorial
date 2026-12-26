import React from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { root, useDesk, token, jump, researchLink, decrypt, source, day, board } from './desk-data'
import { readPublicResearch, type PublicResearch } from './public-research'
import './finder.css'

function Checkmark() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l4 4L19 6" />
  </svg>
}

type Hit = { name: string; symbol: string; note: string; href: string; research?: boolean }
export function Finder() {
  const [open, set] = React.useState(false)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const opener = React.useRef<HTMLElement | null>(null)
  const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
  React.useEffect(() => {
    const keyboard = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.keyCode === 229 || document.querySelector('dialog[open]')) return
      if (
        (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey &&
          !(e.target instanceof Element && e.target.closest('input,select,textarea,[contenteditable]'))) ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')
      ) {
        e.preventDefault()
        opener.current = e.target instanceof HTMLElement && e.target !== document.body ? e.target : trigger.current
        set(true)
      }
    }
    document.addEventListener('keydown', keyboard)
    return () => document.removeEventListener('keydown', keyboard)
  }, [])
  return (
    <>
      <button
        ref={trigger}
        className="toolbar-icon find-trigger"
        title={'搜索股票  ' + shortcut}
        aria-label="全站搜索"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k /"
        onClick={() => { opener.current = trigger.current; set(true) }}
      >
        <Search aria-hidden="true"/><span>搜索股票</span><kbd>{shortcut}</kbd>
      </button>
      {open && <Lookup close={() => {
        set(false)
        const target = opener.current?.isConnected ? opener.current : trigger.current
        target?.focus({ preventScroll: true })
      }} />}
    </>
  )
}
function Lookup({ close }: { close: () => void }) {
  const dialog = React.useRef<HTMLDialogElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const composing = React.useRef(false)
  const listId = React.useId()
  const [q, set] = React.useState('')
  const [active, setActive] = React.useState('')
  const [attempt, retry] = React.useState(0)
  const [us, select] = React.useState(false)
  const [foreign, fill] = React.useState<Hit[]>()
  const [error, fail] = React.useState(false)
  const unlocked = !!token()
  const d = useDesk(unlocked)
  const [research, setResearch] = React.useState<PublicResearch | null>()
  React.useEffect(() => {
    const modal = dialog.current!
    modal.showModal()
    input.current?.focus()
    if (token() && !d.hub) void d.refresh()
    // A software keyboard can cover part of the layout viewport.
    const viewport = window.visualViewport
    if (!viewport) return
    const resize = () => modal.style.setProperty('--find-height', viewport.height + 'px')
    resize()
    viewport.addEventListener('resize', resize)
    return () => viewport.removeEventListener('resize', resize)
  }, [])
  React.useEffect(() => {
    if (unlocked || research !== undefined) return
    let active = true
    source('public-research.json')
      .then((r) => r.json())
      .then((raw) => {
        if (active) setResearch(readPublicResearch(raw, day()))
      })
      .catch(() => {
        if (active) setResearch(null)
      })
    return () => { active = false }
  }, [unlocked, research])
  React.useEffect(() => {
    const t = token()
    if (!us || !t || foreign) return
    const ctl = new AbortController()
    fail(false)
    fetch(root + 'us/portfolio.enc', { cache: 'no-store', signal: AbortSignal.any([ctl.signal, AbortSignal.timeout(15000)]) })
      .then((r) => {
        if (!r.ok) throw Error()
        return r.text()
      })
      .then((raw) => decrypt(raw, t))
      .then((obj) => {
        if (ctl.signal.aborted || token() !== t) return
        const names = new Map<string, string>()
        const add = (code: string, n?: string) => {
          if (!code) return
          const s = code.replace(/\.US$/, '')
          names.set(s, obj.display?.[s] || n || s)
        }
        for (const x of obj.ibkr.positions) if (x.currency === 'USD') add(x.contract_description)
        for (const x of obj.longbridge.list.flatMap((z: any) => z.stock_info))
          if (x.market === 'US') add(x.symbol, x.symbol_name)
        for (const x of obj.extraHoldings || []) add(x.symbol)
        fill(
          [...names].map(([symbol, name]) => ({
            symbol,
            name,
            note: '美股持仓报告',
            href:
              root +
              'us/holdings/?stock=' +
              encodeURIComponent(symbol) +
              (obj.fundSymbols?.includes(symbol) ? '#funds' : '#stock-detail'),
          })),
        )
      })
      .catch(() => {
        if (!ctl.signal.aborted) fail(true)
      })
    return () => ctl.abort()
  }, [us, foreign, attempt])
  const hits = new Map<string, Hit>()
  if (unlocked && us) {
    for (const x of foreign || []) hits.set(x.symbol, x)
  } else {
    const companies = unlocked ? d.hub?.stocks : research?.stocks
    for (const x of companies || [])
      hits.set(x.symbol, {
        name: x.name,
        symbol: x.symbol,
        note: x.industry + ' · ' + ('permission' in x ? x.permission : board(x.symbol)),
        href: researchLink(x.symbol),
      })
    for (const r of d.rows) {
      if (!unlocked && !r.study) continue
      hits.set(r.symbol, {
        symbol: r.symbol,
        name: r.name,
        href: jump(r.symbol),
        note: r.industry + (unlocked && r.plan ? ' · 持仓' : ' · 跟踪'),
        research: hits.has(r.symbol),
      })
    }
  }
  const term = q.trim().toUpperCase()
  const result = [...hits.values()].filter((x) =>
    (x.name + ' ' + x.symbol + ' ' + x.note).toUpperCase().includes(term),
  )
  const loading = us ? !foreign && !error : d.busy || (!unlocked && research === undefined)
  const failed = us ? error : d.error && (unlocked || research === null)
  const partial = !us && !loading && !failed && (
    (unlocked ? !d.hub : research === null) ? '研究榜暂未载入，搜索仅覆盖机会跟踪。'
      : d.error ? '跟踪数据暂未载入，搜索仅覆盖研究榜。' : ''
  )
  const selected = result.findIndex(x => x.symbol === active)
  React.useLayoutEffect(() => {
    if (selected < 0) {
      if (list.current) list.current.scrollTop = 0
    } else {
      list.current?.children[selected]?.scrollIntoView({ block: 'nearest' })
    }
  }, [selected, term, us])
  function clear() {
    set('')
    setActive('')
    input.current?.focus()
  }
  function chooseMarket(next: boolean) {
    setActive('')
    select(next)
    input.current?.focus()
  }
  function reload() {
    if (loading) return
    if (us) {
      fail(false)
      retry(n => n + 1)
    } else {
      if (!unlocked && research === null) setResearch(undefined)
      if (d.error || (unlocked && !d.hub)) void d.refresh()
    }
    input.current?.focus()
  }
  function navigate(e: React.KeyboardEvent<HTMLInputElement>) {
    // WebKit may end composition before dispatching the candidate-confirming Enter.
    if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229 || !result.length) return
    if (e.key === 'Enter') {
      e.preventDefault()
      location.assign(result[Math.max(0, selected)].href)
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const last = result.length - 1
      const next = e.key === 'ArrowDown' ? Math.min(last, selected + 1) : selected < 0 ? last : selected - 1
      setActive(result[next]?.symbol || '')
    }
  }
  return (
    <dialog
      ref={dialog}
      className="finder"
      aria-label="查找股票"
      onClose={close}
      onCancel={(e) => { if (composing.current) e.preventDefault() }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div>
        <div className="find-bar">
          <div className="find-field">
            <Search aria-hidden="true"/>
            <input
              autoComplete="off"
              spellCheck={false}
              ref={input}
              placeholder="搜索名称、代码或行业"
              aria-label="名称、代码或行业"
              role="combobox"
              aria-haspopup="grid"
              aria-autocomplete="list"
              aria-expanded={!!result.length}
              aria-controls={listId}
              aria-activedescendant={selected >= 0 ? listId + '-' + selected : undefined}
              value={q}
              onCompositionStart={() => { composing.current = true }}
              onCompositionEnd={() => { composing.current = false }}
              onChange={(e) => { set(e.target.value); setActive('') }}
              onKeyDown={navigate}
            />
            {q && <button className="find-clear" aria-label="清除搜索" title="清除搜索" onClick={clear}>
              <X aria-hidden="true"/>
            </button>}
          </div>
          <button onClick={() => dialog.current?.close()}>取消</button>
        </div>
        <div className="choices">
          {unlocked ? <>
            <button aria-pressed={!us} onClick={() => chooseMarket(false)}>
              {!us && <Checkmark/>}A 股与港股
            </button>
            <button aria-pressed={us} onClick={() => chooseMarket(true)}>
              {us && <Checkmark/>}美股持仓
            </button>
          </> : <span>A 股与港股</span>}
          <small role="status">{loading ? '正在读取…' : !failed && result.length ? result.length + ' 个结果' : ''}</small>
        </div>
        {(failed || partial) && !loading && <p role="status">
          {partial || '搜索数据读取失败。'}<button onClick={reload}>重试</button>
        </p>}
        <div className="find-list" ref={list} id={listId} role="grid" aria-label="搜索结果" aria-busy={loading}>
          {result.map((x, index) => (
            <div key={x.symbol} role="row" id={listId + '-' + index} aria-selected={selected === index}>
              <div role="gridcell">
                <a href={x.href}>
                  <b>{x.name}</b> <span>{x.symbol}</span>
                  <small>{x.note}</small>
                </a>
              </div>
              {x.research && <div role="gridcell">
                <a href={researchLink(x.symbol)} aria-label={'查看' + x.name + '研究'}>研究<ArrowUpRight aria-hidden="true"/></a>
              </div>}
            </div>
          ))}
        </div>
        {!result.length && !failed && !loading && <p className="find-empty" role="status">
          {term ? '没有匹配结果' : '暂无可搜索的股票'}
          {term && <button onClick={clear}>清除关键词</button>}
        </p>}
        {!!result.length && <div className="find-keys" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span><kbd>Enter</kbd> 打开</span><span><kbd>Esc</kbd> 关闭</span>
        </div>}
      </div>
    </dialog>
  )
}
