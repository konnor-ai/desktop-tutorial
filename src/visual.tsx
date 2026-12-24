import React from 'react'
import { Activity, ArrowRight, ChevronRight, X } from 'lucide-react'
import { type Row, monitor, jump, remaining, snapshotPrice, staleStudy } from './desk-data'
import { entryMarker, validWatchRange } from './watch-coverage'

export function Lead({
  title,
  note,
  link,
  retry,
  emphasis,
  action,
}: {
  title: string
  note: string
  link?: string
  retry: () =>void
  emphasis: string
  action: string
}) {
  return (
    <div className="feature">
      <span className="lead-caption">
        <Activity size={17} />
        收盘摘要
      </span>
      <h2>{title}</h2>
      <p>{note}</p><span className="lead-next">{emphasis}</span>
      {link?<a href={link}>
        {action}
        <ArrowRight size={15} />
      </a>:<button onClick={retry}>{action}</button>}
    </div>
  )
}
export function Pool({ counts, total, coverage }: { counts: number[]; total: number; coverage: string }) {
  const used = counts.reduce((a, b) => a + b, 0)
  const groups = ['首笔区间', '仅观察', '接近观察', '其他']
  return (
    <section className="ds-panel summary-pool">
      <div className="ds-title">
        <h2>主板观察池</h2>
        {coverage && <small>{coverage}</small>}
      </div>
      <div className="pool-total">
        已核 <b>{used}</b> 只 {used < total && <small> · 待复核 {total - used} 只</small>}
      </div>
      <div className="segments" aria-hidden="true">
        {counts.map((n, i) =>
          Array.from({ length: n }, (_, j) => <i key={i + '-' + j} className={'c' + i} />),
        )}
      </div>
      <div className="pool-keys">
        {groups.map((s, i) => (
          <span key={s}>
            <i className={'c' + i} />
            {s}
            <b>{used ? counts[i] : '—'}</b>
          </span>
        ))}
      </div>
    </section>
  )
}
export function StyleFlag({value}:{value:string}){
 if(!value)return null
 return <span className="style-flag" data-style={value}>{value}</span>
}
export function PriceScale({ r,expanded=false }: { r: Row,expanded?:boolean }) {
  const s = r.study
  if (!s || !snapshotPrice(r) || staleStudy(r) || !validWatchRange(s)) return null
  const marker = entryMarker(r) ? r.study : null
  // Use the same relative scale around the entry ceiling where possible. Expand to fit outliers.
  const anchor = marker?.entryHigh ?? s.high
  const floor = Math.min(anchor * 0.785, s.low, r.close),
    ceiling = Math.max(anchor * 1.125, s.high, r.close)
  if (ceiling <= floor) return null
  const pos = (v: number) => 4 + (92 * (v - floor)) / (ceiling - floor)
  const area = (l: number, h: number) => ({ left: pos(l) + '%', width: pos(h) - pos(l) + '%' })
  const hint = '观察 ' + s.watch + '　' + (marker ? '首笔 ' + marker.entry + '　' : '') + '收盘 ' + r.close + ' ' + r.currency
  return (<>
    <span
      className="price-scale" title={hint}
      role="img"
      aria-label={hint}
    >
      <i style={area(s.low, s.high)} />
      {marker && <i className="entry" style={area(marker.entryLow, marker.entryHigh)} />}
      <b style={{ left: pos(r.close) + '%' }} />
    </span>
    {expanded && <span className="scale-values">
      <span>观察 {s.watch}</span>
      {marker && <span>首笔 {marker.entry}</span>}
      <span>收盘 {r.close}</span>
    </span>}</>
  )
}
export function Legend({ entry }: { entry: boolean }) {
  return (
    <div className="scale-key">
      <span>观察区间</span>
      {entry && <span className="entry">首笔区间</span>}
      <span className="close">收盘价</span>
      <small>回落幅度按收盘价计算</small>
    </div>
  )
}
export function Proximity({
  rows,
  incomplete,
  coverage,
  risk,
}: {
  rows: Row[]
  incomplete: boolean
  coverage: string
  risk: boolean
}) {
  return (
    <section className="ds-panel proximity">
      <div className="ds-title">
        <h2>
          {risk ? '优先核对下沿风险' : '距首笔最近'}{' '}
          <small>主板{coverage && ' · ' + coverage}</small>
        </h2>
        <a href={monitor+'?scope=all'}>
          全部跟踪 <ArrowRight size={15} />
        </a>
      </div>
      {rows.length ? (
        <>
          <div className="range-row range-columns">
            <span>股票 / 行业</span>
            <span>收盘价</span>
            <span>区间位置</span>
            <span>距首笔</span>
          </div>
          {rows.map((r) => (
            <a className="ds-mini range-row" key={r.symbol} href={jump(r.symbol)}>
              <span>
                <b>{r.name}</b>
                <small>
                  {r.industry} · {r.symbol}
                </small>
              </span>
              <b>¥{r.close}</b>
              <PriceScale r={r} />
              <b className={remaining(r).startsWith('还需') ? '' : 'review-needed'}>{remaining(r)}</b>
              <ChevronRight size={15} />
            </a>
          ))}
          <Legend entry={rows.some(r => entryMarker(r) && snapshotPrice(r) && !staleStudy(r))} />
        </>
      ) : (
        <p>{incomplete ? '完整判断需等待数据复核。' : '暂无接近观察区间的主板股。'}</p>
      )}
    </section>
  )
}
type SheetProps = {
  name: string
  symbol: string
  children: React.ReactNode
  summary: React.ReactNode
  single: boolean
  inline?: boolean
  stock?: string
}
export function Sheet({ name, symbol, children, summary, single, inline, stock }: SheetProps) {
  const dialog = React.useRef<HTMLDialogElement>(null)
  const item = React.useRef<HTMLDetailsElement>(null)
  const close = () => {
    if (item.current) item.current.open = false
  }
  const sync = () => {
    const el = dialog.current
    if (!el || !item.current) return
    if (item.current.open && !el.open) el.showModal()
    else if (!item.current.open && el.open) el.close()
  }
  React.useLayoutEffect(() => {
    sync()
  }, [single])
  return (
    <details
      ref={item}
      data-stock={stock}
      open={single || undefined}
      onToggle={(e) => {
        if (e.target === e.currentTarget) sync()
      }}
      onClick={(e) => {
        if (!dialog.current || (e.target as Element).closest('summary') !== e.currentTarget.firstElementChild)
          return
        e.preventDefault()
        e.currentTarget.open = true
        sync()
      }}
    >
      {summary}
      {single || inline ? (
        <section className="one-stock">{children}</section>
      ) : (
        <SheetDialog dialog={dialog} name={name} symbol={symbol} close={close}>
          {children}
        </SheetDialog>
      )}
    </details>
  )
}

// A list with previous/next controls keeps one native modal open as the selection changes.
export function SheetDialog({ dialog, name, symbol, close, children, header }: {
  dialog: React.RefObject<HTMLDialogElement | null>
  name: string
  symbol: string
  close: () => void
  children: React.ReactNode
  header?: React.ReactNode
}) {
  return (
    <dialog
      ref={dialog}
      className="stock-sheet"
      aria-label={name + '详情'}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div>
        {header ?? (
          <div className="sheet-top">
            <h2>{name} <small>{symbol}</small></h2>
            <button aria-label="关闭详情" onClick={() => dialog.current?.close()}>
              <X size={19} />
            </button>
          </div>
        )}
        {children}
      </div>
    </dialog>
  )
}
