import React from 'react'
import { ArrowUpRight, ChevronDown, ChevronRight, RefreshCw } from 'lucide-react'
import {
  useDesk,
  day,
  token,
  marketOf,
  jump,
  monitor,
  remaining,
  snapshotPrice,
  staleStudy,
  stalePlan,
  planReady,
  inside,
  gap,
  localDate,
  current,
} from './desk-data'
import {eventHref,eventLabel,safeEvent} from './event-version'
import { appointments } from './agenda'
import {reviewState} from './position-review'
import type { Desk } from './monitor'
import { useChoice } from './preferences'
type Task = { name: string; code: string; title: string; reason: string; url: string }
const kinds = ['优先核风险', '复核持仓', '接近或进入首笔区间', '研究与数据复核', '暂时观察']
function tasks(d: Desk, privateView: boolean) {
  const buckets: Task[][] = kinds.map(() => [])
  const recent = new Map<string, NonNullable<Desk['recent']>[number]>()
  if (token() && !privateView) for (const e of d.recent || []) if (safeEvent(e) && !recent.has(e.symbol)) recent.set(e.symbol, e)
  for (const r of d.rows) {
    const s = r.study,
      p = r.plan,
      old = r.previous,
      ev = recent.get(r.symbol)
    if (p && privateView) continue
    const add = (i: number, title: string, reason: string, url = jump(r.symbol)) =>
      buckets[i].push({ name: r.name, code: r.symbol, title, reason, url })
    if (p) {
      const review = reviewState(r)
      if (review && !review.historical && current(r)) {
        add(1, review.stamp.slice(5) + ' · ' + review.data.label, review.data.summary)
        continue
      }
      if (stalePlan(r) || !current(r) || r.note) {
        add(
          0,
          '先核对原仓',
          r.note || (review ? review.stamp+' 有复核记录，旧价已停用。' : stalePlan(r) ? '旧计划已停用，需重新复核。' : '收盘未更新，先核对行情。'),
        )
        continue
      }
      if (planReady(r)) add(1, p.validOn.slice(5) + ' · ' + p.priority, p.trigger)
      else add(3, '计划日期待核', '仅在 ' + p.validOn + ' 按当日数据复核。')
      continue
    }
    if (!s) {
      add(3, '数据待核', '缺少研究记录。')
      continue
    }
    if (d.partial) {
      add(3, '持仓信息待核', '先重试持仓读取，再判断是否属于首笔候选。')
      continue
    }
    if (staleStudy(r) || !snapshotPrice(r)) {
      add(3, '暂不判断价格', staleStudy(r) ? '区间到期或暂停，先核对经营变化。' : '等待有效收盘数据。')
      continue
    }
    if (s.eligible && r.close < (s.entryLow || s.low)) {
      add(0, '收盘低于下沿', s.check)
      continue
    }
    if (
      old?.low &&
      old.high &&
      old.tradeDate <= r.tradeDate &&
      (old.low !== s.low ||
        old.high !== s.high ||
        old.entryLow !== s.entryLow ||
        old.entryHigh !== s.entryHigh)
    ) {
      add(3, '区间有调整', '前次观察 ' + old.low + '–' + old.high + '，本次 ' + s.watch + '。核对调整依据。')
      continue
    }
    if (
      s.eligible &&
      s.entryHigh &&
      inside(r) &&
      (inside(r, true) || (r.close - s.entryHigh) / r.close <= 0.05 || r.close - s.entryHigh <= s.atr)
    ) {
      add(2, remaining(r), s.check)
      continue
    }
    if (ev) {
      add(3, eventLabel(ev), ev.title, eventHref(monitor,ev))
      continue
    }
    if (!s.eligible) {
      add(4, s.permission + ' · 仅研究', s.alternative ? '主板候补 ' + s.alternative : s.check)
      continue
    }
    add(
      4,
      inside(r) ? '仅到观察位' : gap(r, false) <= 0.0300001 ? '接近观察位' : '等待回落',
      remaining(r) + '。' + s.check,
    )
  }
  return buckets
}
function Queue({ d, privateView }: { d: Desk; privateView: boolean }) {
  const groups = tasks(d, privateView)
  const first = groups.findIndex((items) => items.length > 0)
  return (
    <div className="agenda-block queue">
      <p>
        {privateView && '持仓计划已隐藏。'}
        盘中复核单独标注时间，其余按已核实的收盘快照分组。接近首笔指进入观察区间后，距首笔上沿不超过 5% 或一倍
        ATR。仍需核对经营、止跌和预算。
      </p>
      {groups.map(
        (list, i) =>
          !!list.length && (
            <details key={i} open={i === first}>
              <summary>
                {kinds[i]}
                <b>{list.length}</b>
                <ChevronDown size={16} aria-hidden="true" />
              </summary>
              {i === 1 && (
                <p>按计划日期复核减仓、回补和做 T。可卖数量和同账户减仓记录需单独确认，盘中信号看提醒。</p>
              )}
              {list.map((x) => (
                <a key={x.code} href={x.url}>
                  <span>
                    <b>{x.name}</b>
                    <small>{x.code}</small>
                  </span>
                  <span>
                    <b>{x.title}</b>
                    <small>{x.reason}</small>
                  </span>
                  <ChevronRight size={15} aria-hidden="true" />
                </a>
              ))}
            </details>
          ),
      )}
    </div>
  )
}
type DateItem = { date: string; label: string; note: string; href: string; category: string }
function Calendar({ d, privateView }: { d: Desk; privateView: boolean }) {
  const [scope, filter] = React.useState('全部')
  const unlocked = !!token()
  const today = day(),
    dates: DateItem[] = []
  const listing = new Set(d.rows.map((x) => x.symbol))
  const external = appointments((unlocked && d.hub?.agenda) || [], today, listing)
  for (const x of external)
    dates.push({
      date: x.start,
      label: (x.symbol ? x.symbol + ' · ' : '') + x.title + (x.end ? ' · 至 ' + x.end.slice(5) : ''),
      note: x.note,
      href: x.source,
      category: x.kind,
    })
  for (const r of d.rows) {
    const s = r.study,
      p = r.plan
    if (p && unlocked && !privateView && !stalePlan(r) && p.validOn >= today)
      dates.push({
        date: p.validOn,
        label: r.name + ' · ' + r.symbol,
        note: (planReady(r) ? p.priority + '。' : '') + '先核实仓位、成交和计划状态。',
        href: jump(r.symbol),
        category: '持仓计划',
      })
    if (s && !staleStudy(r) && s.validThrough >= today)
      dates.push({
        date: s.validThrough,
        label: r.name + ' · ' + r.symbol,
        note: (marketOf(r.symbol) === 'HK' ? '港股' : 'A 股') + '收盘到期 · ' + s.check,
        href: jump(r.symbol),
        category: '区间复核',
      })
  }
  const visible = dates
    .filter((r) => scope === '全部' || scope === r.category)
    .sort((a, b) => a.date.localeCompare(b.date))
  return (
    <div className="agenda-block calendar">
      {unlocked && <div className="choices" role="group" aria-label="日历类型">
        {['全部', '持仓计划', '区间复核', '财报', '会议']
          .filter((k) => k !== '持仓计划' || !privateView)
          .map((k) => (
            <button key={k} aria-pressed={k === scope} onClick={() => filter(k)}>
              {k}
            </button>
          ))}
      </div>}
      {unlocked && scope === '财报' && !external.some((x) => x.kind === '财报') ? (
        <p>
          {!d.hub ? '研究资料未载入，财报日期待核。' : '当前跟踪名单没有已核实的未来财报日期。'}
          可查{' '}
          <a href="https://www.sse.com.cn/disclosure/listedinfo/periodic/" target="_blank" rel="noreferrer">
            上交所预约披露表 ↗
          </a>
        </p>
      ) : !visible.length ? (
        <p>暂无已确认的安排。</p>
      ) : null}
      {[...new Set(visible.map((r) => r.date))].map((date, i) => {
        const items = visible.filter((r) => r.date === date)
        return (
          <details key={date + scope} open={i === 0 && items.length <= 4}>
            <summary>
              <time dateTime={date}>{date}</time>
              <span>{[...new Set(items.map((r) => r.category))].join(' · ')}</span>
              <small>{items.length} 项</small>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            {items.map((x) => (
              <a
                key={x.href + x.category + x.label}
                href={x.href}
                {...(x.href.startsWith('https://') && !x.href.startsWith(location.origin)
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
              >
                <span>{x.label}</span>
                <small>{x.note}</small>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </details>
        )
      })}
    </div>
  )
}
function Operations({ d, privateView }: { d: Desk; privateView: boolean }) {
  const [page, set] = React.useState('')
  const [reload, setReload] = React.useState(0)
  React.useEffect(() => {
    let active = true
    set('')
    fetch(monitor, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(8000) })
      .then((r) => {
        const date = r.ok ? r.headers.get('last-modified') : ''
        if (active) set(date && Number.isFinite(Date.parse(date)) ? localDate(date) : '待核')
      })
      .catch(() => {
        if (active) set('待核')
      })
    return () => {
      active = false
    }
  }, [reload])
  const hub = privateView || !token() ? undefined : d.hub,
    stat = hub?.status,
    days = [...new Set(d.rows.map((r) => marketOf(r.symbol) + ' ' + r.tradeDate))].map((x) =>
      x.replace(/^A /, 'A 股 ').replace(/^HK /, '港股 '),
    )
  const old = d.rows.filter((x) => !snapshotPrice(x))
  const dates = days.join(' · ')
  const coverage = stat?.coverage
  const mismatch = coverage != null && coverage !== d.rows.length
  const facts = [
    [
      '收盘快照',
      dates || '待核',
      old.length
        ? old.length + ' 只行情待核或休市'
        : d.partial
          ? '仅公开研究 · 持仓未核实'
          : '交易日期 · 非实时',
      !!old.length || !dates || d.partial,
    ],
    ['网站发布', page || '核对中', '服务器文件更新时间 · 北京时间', page === '待核'],
    ...(hub
      ? [
          [
            '盘中行情检查',
            hub.lastQuote ? localDate(hub.lastQuote) : '待核',
            hub.lastQuote ? '最近一笔行情记录，不代表提醒已送达' : '暂无已核实记录',
            !hub.lastQuote,
          ],
          ['公告检查', localDate(hub.lastCheck), hub.checked + ' 只留有记录 · 最近一次', !hub.lastCheck],
          [
            'Notion 同步',
            stat?.checked || '待核',
            mismatch ? '上次核对数量和本期不符' : '上次三端回读 · ' + (coverage ?? '—') + ' 只',
            mismatch || !stat?.checked || !coverage,
          ],
          [
            '私人备份',
            stat?.backup || '待核',
            (stat?.backupVerified ? '该版恢复已验证' : '恢复待核') +
              ' · ' +
              (stat?.backupFiles ?? '—') +
              ' 个文件',
            !stat?.backupVerified,
          ],
        ]
      : []),
  ]
  return (
    <div className="agenda-block operations">
      <div className="op-grid">
        {facts.map(([title, value, info, warning]) => (
          <div key={String(title)} className={warning ? 'op-check' : ''}>
            <small>{title}</small>
            <b>{value}</b>
            <small>{info}</small>
          </div>
        ))}
      </div>
      {!!token() && <p>
        {hub
          ? '显示上次上传的记录。同步与备份时间不代表当前任务已经运行。'
          : d.busy
            ? '核对中…'
            : privateView
              ? '私人运行记录已隐藏。'
              : '私人记录未能读取，请重试。'}
      </p>}
      <div className="choices">
        <button
          disabled={d.busy}
          onClick={() => {
            d.refresh()
            setReload(reload + 1)
          }}
        >
          <RefreshCw size={14} aria-hidden="true" /> 重新核对
        </button>
        {hub && <a href={monitor + '?view=review#system'}>查看核对明细 ↗</a>}
      </div>
    </div>
  )
}
function Extras({ tab, privateView }: { tab: number; privateView: boolean }) {
  const d = useDesk(!!token() && !privateView)
  React.useEffect(() => {
    if (token() && !privateView && !d.hub) void d.refresh()
  }, [privateView])
  return tab === 1 ? (
    <Calendar privateView={privateView} d={d} />
  ) : (
    <Operations privateView={privateView} d={d} />
  )
}
export function Daily({ d }: { d: Desk }) {
  const [tab, set] = React.useState(-1)
  const [masked] = useChoice('privacy')
  const privateView = masked && !!token()
  const groups = tasks(d, privateView)
  const next = d.rows
    .flatMap((r) => [
      (!privateView && r.plan && !stalePlan(r) && r.plan.validOn) || '',
      (r.study && !staleStudy(r) && r.study.validThrough) || '',
    ])
    .filter((x) => x >= day())
    .sort()[0]
  const pending = d.rows.filter(
    (r) =>
      !(privateView && r.plan) && (!snapshotPrice(r) || (r.study && staleStudy(r)) || (r.plan && stalePlan(r))),
  ).length
  const keys = [
    [
      '今日清单',
      groups[0].length
        ? groups[0].length + ' 项风险待核'
        : groups[1].length
          ? groups[1].length + ' 份持仓计划'
          : groups[2].length
            ? groups[2].length + ' 只临近首笔'
            : '查看分组',
    ],
    ['机会日历', next ? '最近 ' + next.slice(5) : '查看安排'],
    [token() ? '运行状态' : '数据更新', d.partial ? '持仓待核' : pending ? pending + ' 只待核' : '核对记录'],
  ]
  return (
    <section className="daily ds-panel">
      <div className="daily-nav" role="group" aria-label="今日安排">
        {keys.map(([label, short], i) => (
          <button key={i} aria-expanded={i === tab} onClick={() => set(i === tab ? -1 : i)}>
            <b>{label}</b>
            <small>{short}</small>
            <ChevronDown size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
      {tab === 0 ? (
        <Queue d={d} privateView={privateView} />
      ) : tab > 0 ? (
        <Extras tab={tab} privateView={privateView} />
      ) : null}
    </section>
  )
}
