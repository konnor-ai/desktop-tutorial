import { M as e, _ as t, _t as n, ft as r, ht as i, n as a, pt as o, q as s } from "./preferences-Cga1MnI9.js";
import { n as c, r as l } from "./FreshnessPanel-CNkxpov4.js";
// src/sectors.tsx
var u = /* @__PURE__ */ n(i()), d = a(), f = {
	CXO: ["医疗服务", "化学制药"],
	创新药: ["化学制药"],
	电网设备: ["电网设备"],
	"AI 端侧": [
		"半导体",
		"消费电子",
		"元件"
	],
	国产算力: [
		"通信设备",
		"IT服务",
		"半导体"
	],
	智能驾驶: ["汽车", "半导体"],
	黄金股: ["有色金属"],
	商业航天: ["通信设备", "元件"]
}, p = [
	1,
	5,
	20,
	60,
	-1
], m = [
	"当日",
	"5日",
	"20日",
	"60日",
	"年初至今"
], h = (e) => Number.isFinite(e) ? Math.abs(e) < .05 ? "0.0%" : (e > 0 ? "+" : "") + e.toFixed(1) + "%" : "—";
function g(e, t) {
	let n = e.at(-1), r = t < 0 ? e.filter((e) => e[0].slice(0, 4) < n[0].slice(0, 4)).at(-1) : e.at(-1 - t);
	return r ? (n[1] / r[1] - 1) * 100 : NaN;
}
var _ = [
	"var(--ink)",
	"var(--gold)",
	"var(--blue)",
	"var(--violet)",
	"var(--cyan)",
	"var(--fade)"
];
function v({ series: e, benchmark: t, period: n, onJump: r }) {
	let i = p[n], a = e.daily, s = a.at(-1), c = i < 0 ? a.filter((e) => e[0].slice(0, 4) < s[0].slice(0, 4)).length - 1 : a.length - 1 - i, l = c >= 0 ? a.slice(c) : [], u = new Map(t.daily), f = l.length > 1 && l.every(([e]) => u.has(e)) && l[0][0] === t.daily.at(i < 0 ? -l.length : -1 - i)?.[0], _ = g(a, i), v = _ - g(t.daily, i), y = f ? [l.map((e) => e[1]), l.map((e) => u.get(e[0]))].map((e) => e.map((t) => (t / e[0] - 1) * 100)) : [], b = Math.min(...y.flat(), 0), x = Math.max(...y.flat(), 0), S = (e) => 158 - 136 * (e - b) / (x - b || 1);
	return /* @__PURE__ */ (0, d.jsxs)("section", {
		className: "sector-peek",
		"aria-live": "polite",
		children: [
			/* @__PURE__ */ (0, d.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, d.jsx)("h3", { children: e.name }), /* @__PURE__ */ (0, d.jsxs)("small", { children: [m[n], "涨跌幅"] })]
			}),
			/* @__PURE__ */ (0, d.jsx)("strong", {
				className: _ > 0 ? "up" : _ < 0 ? "down" : "",
				children: h(_)
			}),
			/* @__PURE__ */ (0, d.jsxs)("p", { children: [
				"相对",
				t.name,
				" ",
				Number.isFinite(v) ? (v >= .05 ? "+" : "") + v.toFixed(1) + " 个百分点" : "待核"
			] }),
			f && Number.isFinite(v) ? /* @__PURE__ */ (0, d.jsxs)(d.Fragment, { children: [/* @__PURE__ */ (0, d.jsxs)("svg", {
				viewBox: "0 0 310 196",
				role: "img",
				"aria-label": e.name + "与" + t.name + "同起点累计涨跌幅",
				children: [
					[
						22,
						68,
						113,
						158
					].map((e) => /* @__PURE__ */ (0, d.jsx)("path", {
						d: "M12 " + e + "H298",
						stroke: "var(--edge)",
						strokeDasharray: "3 4"
					}, e)),
					y.map((e, t) => /* @__PURE__ */ (0, d.jsxs)("g", {
						stroke: t ? "var(--fade)" : "var(--ink)",
						children: [/* @__PURE__ */ (0, d.jsx)("polyline", {
							fill: "none",
							strokeWidth: "2.5",
							strokeLinejoin: "round",
							strokeDasharray: t ? "5 3" : void 0,
							points: e.map((t, n) => 12 + 286 * n / (e.length - 1) + "," + S(t)).join(" ")
						}), /* @__PURE__ */ (0, d.jsx)("circle", {
							cx: "298",
							cy: S(e.at(-1)),
							r: "3",
							fill: t ? "var(--fade)" : "var(--ink)"
						})]
					}, t)),
					/* @__PURE__ */ (0, d.jsxs)("g", {
						fontSize: "11",
						fill: "var(--fade)",
						children: [/* @__PURE__ */ (0, d.jsx)("text", {
							x: "10",
							y: "185",
							children: l[0][0]
						}), /* @__PURE__ */ (0, d.jsx)("text", {
							x: "298",
							y: "185",
							textAnchor: "end",
							children: s[0]
						})]
					})
				]
			}), /* @__PURE__ */ (0, d.jsxs)("div", {
				className: "trend-label",
				children: [/* @__PURE__ */ (0, d.jsx)("span", { children: e.name }), /* @__PURE__ */ (0, d.jsx)("span", { children: t.name })]
			})] }) : /* @__PURE__ */ (0, d.jsx)("p", { children: "缺少同口径的日期，暂不绘制对比。" }),
			/* @__PURE__ */ (0, d.jsxs)("button", {
				className: "go-chart",
				onClick: r,
				children: ["展开完整走势 ", /* @__PURE__ */ (0, d.jsx)(o, {
					size: 16,
					"aria-hidden": "true"
				})]
			})
		]
	});
}
function y({ data: n, us: i = !1, onJump: a, snapshot: o }) {
	let { hub: y, rows: b } = e(!i, !i), [x, S] = u.useState(2), [C, w] = u.useState(60), T = n.find((e) => e.name === "沪深300" || e.code === "SPY"), E = n.filter((e) => e !== T && e.code !== "QQQ"), [D, O] = u.useState(() => E.slice(0, 2).map((e) => e.name)), k = E.map((e) => {
		let t = e.daily, n = t.at(-1)[1], r = (e) => t.slice(-e).reduce((e, t) => e + t[1], 0) / e, i = p.map((e) => g(t, e)), a = Object.keys(f).filter((t) => f[t].includes(e.name)), o = n > r(20) && r(20) > r(60) ? "上行" : n < r(20) && r(20) < r(60) ? "下行" : i[1] > 0 && i[2] < 0 ? "反弹待核" : "震荡";
		return {
			...e,
			vals: i,
			links: a,
			trend: o,
			rel: i[x] - g(T.daily, p[x])
		};
	}).sort((e, t) => t.rel - e.rel), [A, j] = u.useState(""), M = k.find((e) => e.name === A) || k[0], N = [...E.filter((e) => D.includes(e.name)), T].map((e) => {
		let t = e.daily.slice(-C);
		return {
			name: e.name,
			points: t.map((e) => 100 * e[1] / t[0][1])
		};
	}), P = N.flatMap((e) => e.points), F = Math.min(...P) - 1, I = Math.max(...P) + 1, L = (e) => 14 + 162 * (I - e) / (I - F);
	return /* @__PURE__ */ (0, d.jsxs)("section", {
		className: "ds-panel ds-sector",
		children: [
			/* @__PURE__ */ (0, d.jsxs)("header", {
				className: "market-head",
				children: [/* @__PURE__ */ (0, d.jsx)("h1", { children: "行业强弱与轮动" }), /* @__PURE__ */ (0, d.jsxs)("div", {
					className: "market-snapshot",
					children: [/* @__PURE__ */ (0, d.jsx)(l, {
						size: 14,
						"aria-hidden": "true"
					}), o]
				})]
			}),
			/* @__PURE__ */ (0, d.jsx)(c, {
				us: i,
				dates: T.daily.map((e) => e[0]),
				behind: !i && b.some((e) => /\.(SH|SZ)$/.test(e.symbol) && e.tradeDate > T.daily.at(-1)[0])
			}),
			/* @__PURE__ */ (0, d.jsx)("div", {
				className: "ds-tabs",
				role: "group",
				"aria-label": "行业排名周期",
				children: m.map((e, t) => /* @__PURE__ */ (0, d.jsx)("button", {
					onClick: () => {
						S(t), j("");
					},
					"aria-pressed": t === x,
					children: e
				}, e))
			}),
			/* @__PURE__ */ (0, d.jsxs)("div", {
				className: "market-guide",
				children: [/* @__PURE__ */ (0, d.jsxs)("span", { children: [
					E.length,
					" 个",
					i ? "行业及细分方向" : "行业指数",
					" · 相对",
					T.name,
					i ? "（SPY）" : ""
				] }), /* @__PURE__ */ (0, d.jsx)("span", { children: "红涨绿跌 · 点选行业看走势" })]
			}),
			/* @__PURE__ */ (0, d.jsxs)("div", {
				className: "market-grid",
				children: [/* @__PURE__ */ (0, d.jsx)("div", {
					className: "ds-over ds-heat",
					children: /* @__PURE__ */ (0, d.jsxs)("table", {
						"aria-label": "行业排名 · " + m[x],
						children: [/* @__PURE__ */ (0, d.jsx)("thead", { children: /* @__PURE__ */ (0, d.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, d.jsx)("th", { children: "行业" }),
							m.map((e, t) => /* @__PURE__ */ (0, d.jsx)("th", {
								className: x === t ? "active-period" : "",
								"aria-sort": x === t ? "descending" : void 0,
								children: e
							}, e)),
							/* @__PURE__ */ (0, d.jsx)("th", {
								className: "excess",
								children: "超额百分点"
							}),
							/* @__PURE__ */ (0, d.jsx)("th", { children: "均线趋势" }),
							!i && /* @__PURE__ */ (0, d.jsx)("th", { children: "相关主题" })
						] }) }), /* @__PURE__ */ (0, d.jsx)("tbody", { children: k.map((e, n) => /* @__PURE__ */ (0, d.jsxs)("tr", {
							"aria-selected": e.name === M?.name,
							onClick: (t) => {
								t.target.closest("a") || (j(e.name), matchMedia("(max-width: 800px)").matches && a?.(e.name));
							},
							children: [
								/* @__PURE__ */ (0, d.jsx)("td", { children: /* @__PURE__ */ (0, d.jsxs)("button", {
									type: "button",
									"aria-pressed": e.name === M.name,
									children: [/* @__PURE__ */ (0, d.jsx)("span", {
										className: "market-rank",
										children: n + 1
									}), /* @__PURE__ */ (0, d.jsxs)("span", { children: [e.name, /* @__PURE__ */ (0, d.jsx)("small", {
										className: "market-trend",
										children: e.trend
									})] })]
								}) }),
								e.vals.map((e, t) => /* @__PURE__ */ (0, d.jsx)("td", {
									className: (x === t ? "active-period " : "") + (e > 0 ? "up" : e < 0 ? "down" : ""),
									style: { background: !Number.isFinite(e) || Math.abs(e) < .05 ? "transparent" : "rgba(" + (e > 0 ? "206,77,49" : "17,137,93") + "," + Math.min(.22, .018 + Math.abs(e) / (t === 0 ? 22 : 105)) + ")" },
									children: h(e)
								}, t)),
								/* @__PURE__ */ (0, d.jsx)("td", {
									className: "excess " + (e.rel > 0 ? "up" : e.rel < 0 ? "down" : ""),
									children: Number.isFinite(e.rel) ? (e.rel >= .05 ? "+" : "") + e.rel.toFixed(1) : "—"
								}),
								/* @__PURE__ */ (0, d.jsx)("td", { children: e.trend }),
								!i && /* @__PURE__ */ (0, d.jsx)("td", {
									className: "topic-links",
									children: e.links.map((e) => /* @__PURE__ */ (0, d.jsxs)("a", {
										href: t + "?sector=" + encodeURIComponent(e),
										children: [e, " ↗"]
									}, e))
								})
							]
						}, e.name)) })]
					})
				}, x), M && /* @__PURE__ */ (0, d.jsx)(v, {
					series: M,
					benchmark: T,
					period: x,
					onJump: () => a?.(M.name)
				})]
			}),
			/* @__PURE__ */ (0, d.jsxs)("details", {
				className: "ds-expand",
				children: [
					/* @__PURE__ */ (0, d.jsxs)("summary", { children: ["自选对比 · 最多五个行业和基准 ", /* @__PURE__ */ (0, d.jsx)(r, {
						size: 16,
						"aria-hidden": "true"
					})] }),
					/* @__PURE__ */ (0, d.jsx)("div", {
						className: "ds-tabs",
						children: E.map((e) => /* @__PURE__ */ (0, d.jsx)("button", {
							disabled: D.length >= 5 && !D.includes(e.name),
							"aria-pressed": D.includes(e.name),
							onClick: () => O(D.includes(e.name) ? D.filter((t) => t !== e.name) : [...D, e.name]),
							children: e.name
						}, e.name))
					}),
					/* @__PURE__ */ (0, d.jsxs)("div", {
						className: "ds-tools",
						children: [/* @__PURE__ */ (0, d.jsx)("b", { children: "起点 100" }), [
							20,
							60,
							120,
							250
						].map((e) => /* @__PURE__ */ (0, d.jsx)("button", {
							"aria-pressed": e === C,
							onClick: () => w(e),
							children: e === 250 ? "一年" : e + "日"
						}, e))]
					}),
					/* @__PURE__ */ (0, d.jsxs)("svg", {
						viewBox: "0 0 730 192",
						width: "100%",
						role: "img",
						"aria-label": "行业价格同起点比较",
						children: [[
							F,
							100,
							I
						].map((e) => /* @__PURE__ */ (0, d.jsxs)("g", { children: [/* @__PURE__ */ (0, d.jsx)("text", {
							x: "0",
							y: L(e) + 4,
							fill: "var(--fade)",
							fontSize: 12,
							children: e.toFixed(1)
						}), /* @__PURE__ */ (0, d.jsx)("path", {
							d: "M42 " + L(e) + " H728",
							stroke: "var(--edge)",
							strokeDasharray: "4 4"
						})] }, e)), N.map((e, t) => /* @__PURE__ */ (0, d.jsx)("polyline", {
							points: e.points.map((t, n) => 42 + n * 685 / (e.points.length - 1) + "," + L(t)).join(" "),
							fill: "none",
							stroke: _[t],
							strokeWidth: "2",
							strokeDasharray: t === N.length - 1 ? "5 3" : void 0
						}, e.name))]
					}),
					/* @__PURE__ */ (0, d.jsx)("div", {
						className: "ds-facts",
						children: N.map((e, t) => /* @__PURE__ */ (0, d.jsxs)("b", {
							style: { color: _[t] },
							children: [
								e.name,
								" ",
								h(e.points.at(-1) - 100)
							]
						}, e.name))
					})
				]
			}),
			!i && /* @__PURE__ */ (0, d.jsxs)(d.Fragment, { children: [
				/* @__PURE__ */ (0, d.jsxs)("div", {
					className: "ds-title",
					children: [/* @__PURE__ */ (0, d.jsx)("h2", { children: "2027 研究主题" }), /* @__PURE__ */ (0, d.jsx)("a", {
						href: t + "?view=research",
						children: "完整排名 ↗"
					})]
				}),
				/* @__PURE__ */ (0, d.jsxs)("p", {
					className: "ds-note",
					children: ["下方显示研究样本中个股正 PE 历史分位的中位数，最多 750 个交易日，至少 120 个有效样本。仅用于观察样本估值，不代表整个行业。", y ? "估值日 " + (s(y.stocks.filter((e) => e.pct).map((e) => e.date)) || "待核") : "解锁查看样本估值。"]
				}),
				/* @__PURE__ */ (0, d.jsx)("div", {
					className: "ds-themes",
					children: Object.keys(f).map((e) => {
						let n = y?.stocks.filter((t) => t.industry === e && t.pct).map((e) => e.pct[0]).sort((e, t) => e - t) || [], r = n.length ? (n[Math.floor(n.length / 2)] + n[Math.floor((n.length - 1) / 2)]) / 2 : null, i = b.filter((t) => t.industry === e);
						return /* @__PURE__ */ (0, d.jsxs)("a", {
							href: t + "?sector=" + encodeURIComponent(e),
							children: [
								/* @__PURE__ */ (0, d.jsxs)("b", { children: [e, " ↗"] }),
								/* @__PURE__ */ (0, d.jsxs)("small", { children: [
									"跟踪 ",
									i.length,
									" 只",
									i.some((e) => e.plan) ? " · 已持有" : ""
								] }),
								/* @__PURE__ */ (0, d.jsx)("span", { children: r == null ? "分位待核" : "分位 " + r + "% · " + n.length + " 家" })
							]
						}, e);
					})
				}),
				b.some((e) => e.plan) && /* @__PURE__ */ (0, d.jsxs)("p", {
					className: "ds-note",
					children: ["持仓涉及　", [...new Set(b.filter((e) => e.plan).map((e) => e.industry))].join("、")]
				})
			] })
		]
	});
}
export { y as t };
