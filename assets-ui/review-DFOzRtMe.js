import { $ as e, K as t, Q as n, V as r, _ as i, _t as a, h as o, ht as s, n as c, p as l, r as u, s as d, w as f } from "./preferences-Cga1MnI9.js";
import { t as p } from "./refresh-cw-OFihpBw-.js";
import { t as m } from "./nav-CaB5KHxc.js";
// src/review.tsx
var h = /* @__PURE__ */ a(s()), g = c(), _ = (e) => e.reduce((e, t) => e + t.value, 0), v = (e) => e.toLocaleString("zh-CN", { maximumFractionDigits: 2 });
function y({ rows: e, title: t, unit: n, note: r }) {
	let i = e.filter((e) => Number.isFinite(e.value) && e.value !== 0), a = _(i), o = [...new Set(i.map((e) => e.group))];
	return /* @__PURE__ */ (0, g.jsxs)("section", {
		className: "ds-panel review-assets",
		children: [
			/* @__PURE__ */ (0, g.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, g.jsx)("h2", { children: t }), /* @__PURE__ */ (0, g.jsx)("b", { children: i.length ? v(a) + " " + n : "待核" })]
			}),
			/* @__PURE__ */ (0, g.jsx)("p", {
				className: "ds-note",
				children: r || "仅列可估算的证券。占比以本表为基数，浮盈亏按已知成本和快照价估算，不含已实现收益、汇兑和分红。"
			}),
			/* @__PURE__ */ (0, g.jsx)("div", {
				className: "ds-facts",
				children: o.map((e) => /* @__PURE__ */ (0, g.jsxs)("span", { children: [
					e,
					" ",
					a > 0 ? (_(i.filter((t) => t.group === e)) / a * 100).toFixed(1) + "%" : "待核"
				] }, e))
			}),
			/* @__PURE__ */ (0, g.jsx)("div", {
				className: "ds-over",
				children: /* @__PURE__ */ (0, g.jsxs)("table", {
					"aria-label": t,
					children: [/* @__PURE__ */ (0, g.jsx)("thead", { children: /* @__PURE__ */ (0, g.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, g.jsx)("th", {
							scope: "col",
							children: "按持仓浮盈亏排序"
						}),
						/* @__PURE__ */ (0, g.jsxs)("th", {
							scope: "col",
							children: ["市值", /* @__PURE__ */ (0, g.jsx)("small", {
								className: "compact-share",
								children: "占比"
							})]
						}),
						/* @__PURE__ */ (0, g.jsx)("th", {
							scope: "col",
							children: "占比"
						}),
						/* @__PURE__ */ (0, g.jsx)("th", {
							scope: "col",
							children: "浮盈亏"
						})
					] }) }), /* @__PURE__ */ (0, g.jsx)("tbody", { children: i.sort((e, t) => (t.pnl ?? -Infinity) - (e.pnl ?? -Infinity)).map((e, t) => {
						let n = a > 0 ? (100 * e.value / a).toFixed(1) + "%" : "—";
						return /* @__PURE__ */ (0, g.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, g.jsxs)("td", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, g.jsxs)("small", { children: [
								e.symbol,
								" · ",
								e.source,
								i.filter((t) => t.symbol === e.symbol).length > 1 ? " · 多账户重复" : ""
							] })] }),
							/* @__PURE__ */ (0, g.jsxs)("td", { children: [v(e.value), /* @__PURE__ */ (0, g.jsx)("small", {
								className: "compact-share",
								children: n
							})] }),
							/* @__PURE__ */ (0, g.jsx)("td", { children: n }),
							/* @__PURE__ */ (0, g.jsx)("td", { children: e.pnl == null ? "待核" : v(e.pnl) })
						] }, t);
					}) })]
				})
			})
		]
	});
}
function ee({ hub: e, rows: t }) {
	let [n, r] = h.useState(""), [a, o] = h.useState(""), s = t.filter((e) => e.plan), c = e.stocks;
	return /* @__PURE__ */ (0, g.jsxs)("section", {
		className: "ds-panel",
		children: [/* @__PURE__ */ (0, g.jsx)("h2", { children: "持仓和候选股对比" }), /* @__PURE__ */ (0, g.jsxs)("div", {
			className: "ds-split",
			children: [/* @__PURE__ */ (0, g.jsxs)("div", { children: [/* @__PURE__ */ (0, g.jsxs)("select", {
				"aria-label": "选择持仓",
				value: n,
				onChange: (e) => r(e.target.value),
				children: [/* @__PURE__ */ (0, g.jsx)("option", {
					value: "",
					children: "选择持仓"
				}), s.map((e) => /* @__PURE__ */ (0, g.jsxs)("option", {
					value: e.symbol,
					children: [
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), s.filter((e) => e.symbol === n).map((e) => /* @__PURE__ */ (0, g.jsxs)("div", { children: [
				/* @__PURE__ */ (0, g.jsxs)("p", { children: [
					e.industry,
					" · ",
					e.tradeDate,
					" 收盘 ",
					e.close,
					" ",
					e.currency
				] }),
				/* @__PURE__ */ (0, g.jsx)("p", { children: e.plan?.business }),
				/* @__PURE__ */ (0, g.jsx)("p", { children: e.plan?.cancel }),
				/* @__PURE__ */ (0, g.jsx)("a", {
					href: l(n),
					children: "复核持仓计划 ↗"
				})
			] }, n))] }), /* @__PURE__ */ (0, g.jsxs)("div", { children: [/* @__PURE__ */ (0, g.jsxs)("select", {
				"aria-label": "选择候选",
				value: a,
				onChange: (e) => o(e.target.value),
				children: [/* @__PURE__ */ (0, g.jsx)("option", {
					value: "",
					children: "选择候选股"
				}), c.map((e) => /* @__PURE__ */ (0, g.jsxs)("option", {
					value: e.symbol,
					children: [
						e.industry,
						" · ",
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), c.filter((e) => e.symbol === a).map((e) => /* @__PURE__ */ (0, g.jsxs)("div", { children: [
				/* @__PURE__ */ (0, g.jsxs)("p", { children: [
					e.permission,
					" · ",
					e.date,
					" · PE ",
					e.pe || "—",
					" · PB ",
					e.pb || "—"
				] }),
				/* @__PURE__ */ (0, g.jsx)("p", { children: e.thesis }),
				/* @__PURE__ */ (0, g.jsx)("p", { children: e.next }),
				/* @__PURE__ */ (0, g.jsx)("a", {
					href: i + "?view=research&q=" + a,
					children: "复核估值与订单 ↗"
				})
			] }, a))] })]
		})]
	});
}
function b({ rows: a, hub: s, version: c, message: _ }) {
	h.useEffect(() => {
		s && location.hash === "#system" && document.getElementById("system")?.scrollIntoView();
	}, [s]);
	let [b, x] = h.useState(""), [S, C] = h.useState(), [w, T] = h.useState();
	h.useEffect(() => {
		let e = r();
		if (!e || !c) return;
		let t = !0, n = async (e) => {
			let t = await fetch(f + e, { cache: "no-store" });
			if (!t.ok) throw Error();
			return t.text();
		};
		return n("h/").then((t) => d(t.match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1] || "", e)).then((e) => {
			t && C(e);
		}).catch(() => {
			t && C(null);
		}), n("us/portfolio.enc").then((t) => d(t, e)).then((e) => {
			t && T(e);
		}).catch(() => {
			t && T(null);
		}), () => {
			t = !1;
		};
	}, [c]);
	let E = /* @__PURE__ */ (0, g.jsxs)("div", {
		className: "ds-head",
		children: [/* @__PURE__ */ (0, g.jsx)("div", { children: /* @__PURE__ */ (0, g.jsx)("h1", { children: "投资复盘" }) }), /* @__PURE__ */ (0, g.jsx)("div", {
			className: "desk-tools",
			children: /* @__PURE__ */ (0, g.jsx)(m, {})
		})]
	});
	if (!r()) return null;
	if (!s) return /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [E, /* @__PURE__ */ (0, g.jsxs)("section", {
		className: "ds-panel unlock review-access",
		children: [
			/* @__PURE__ */ (0, g.jsx)(p, {
				size: 18,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, g.jsx)("strong", { children: "核对复盘资料" }),
			/* @__PURE__ */ (0, g.jsx)("p", {
				role: "status",
				children: _
			}),
			/* @__PURE__ */ (0, g.jsx)("button", {
				className: "retry ds-primary",
				onClick: () => location.reload(),
				children: "重新检查"
			})
		]
	})] });
	let D = s.status, O = S ? [...S.stocks, ...S.etfs] : [], k = a.filter((e) => e.plan), A = k.filter((e) => !e.symbol.endsWith("HK") && (!S || S.snapshotDate !== e.tradeDate || !O.some((t) => t.symbol === e.symbol && t.price === e.close))), j = t(S?.holdingsConfirmedAt), M = n(S, j), N = e(j, t(S?.snapshotDate), M), P = N === "unavailable" ? [] : O.filter((e) => Number.isFinite(e.shares)).map((e) => {
		let t = N === "broker" ? M?.rows.find((t) => t.symbol === e.symbol) : null;
		return {
			symbol: e.symbol,
			name: e.name,
			group: k.find((t) => t.symbol === e.symbol)?.industry || "未分类",
			value: t ? t.value : e.shares * e.price,
			pnl: t ? t.pnl : Number.isFinite(e.cost) ? (e.price - e.cost) * e.shares : null,
			source: "普通账户"
		};
	}), F = N === "broker" && M ? "市值和持仓盈亏取自普通账户 " + M.date + " " + M.time + " 盘中截图。占比只按截图中的证券计算。" : N === "unavailable" ? "等待与持仓匹配的行情。" : void 0, I = [];
	if (w) {
		let e = (e, t, n, r) => {
			let i = e.replace(".US", ""), a = Number(w.quotes.find((e) => e.symbol.replace(".US", "") === i)?.last_done);
			Number.isFinite(t) && a && I.push({
				symbol: i,
				name: w.display?.[i] || i,
				source: r,
				group: w.fundSymbols?.includes(i) ? "ETF" : "股票等",
				value: t * a,
				pnl: n != null && Number(n) > 0 ? (a - Number(n)) * t : null
			});
		};
		for (let t of w.ibkr.positions) t.currency === "USD" && t.asset_class === "STK" && e(t.contract_description, Number(t.position), t.average_price, "盈透");
		for (let t of w.longbridge.list.flatMap((e) => e.stock_info)) t.market === "US" && e(t.symbol, Number(t.quantity), t.cost_price, "长桥");
	}
	let L = w?.ibkrBalances?.balances?.find((e) => e.currency === "USD")?.cash_balance, R = u.get("stock"), z = R ? a.find((e) => e.symbol === R) : null, B = (e) => !R || e === R, V = s.timeline.filter((e) => B(e.symbol)).map((e) => ({
		...e,
		name: a.find((t) => t.symbol === e.symbol)?.name
	})), H = s.stocks.filter((e) => B(e.symbol) && e.news && e.newsURL && a.some((t) => t.symbol === e.symbol)).map((e) => ({
		symbol: e.symbol,
		name: e.name,
		time: e.date,
		kind: "公告复核快照",
		note: e.news,
		url: e.newsURL
	})), U = [...V, ...H].sort((e, t) => t.time.localeCompare(e.time)), W = [...S?.trades || [], ...w?.chartTrades || []].filter((e) => B(e.symbol)).sort((e, t) => String(t.date).localeCompare(String(e.date))), G = u.get("event"), K = [...s.events || []].filter((e) => B(e.symbol)).sort((e, t) => Number(t.id === G) - Number(e.id === G)), q = K.slice(0, 4).find((e) => e.id === b)?.id || K[0]?.id;
	function J(e) {
		let t = String(e.symbol).replace(/\.US$/, ""), n = O.find((t) => t.symbol === e.symbol), r = w?.quotes?.find((e) => e.symbol.replace(/\.US$/, "") === t), i = n ? S?.snapshotDate : w?.asOf, a = Number(n?.price ?? r?.last_done);
		if (!e.date || !i || i <= e.date || !(Number(e.price) > 0) || !Number.isFinite(a) || !(a > 0)) return /* @__PURE__ */ (0, g.jsx)("small", {
			className: "trade-move",
			children: "暂无可比的后续收盘"
		});
		if (!n && (!Number.isFinite(Date.parse(r?.timestamp)) || new Intl.DateTimeFormat("sv-SE", {
			timeZone: "America/New_York",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(new Date(r.timestamp)) !== i)) return /* @__PURE__ */ (0, g.jsx)("small", {
			className: "trade-move",
			children: "行情日期待核"
		});
		let o = 100 * (a / Number(e.price) - 1);
		return /* @__PURE__ */ (0, g.jsxs)("small", {
			className: "trade-move " + (o > 0 ? "up" : o < 0 ? "down" : ""),
			children: [
				i,
				" 收盘 ",
				a,
				" ",
				n ? "元" : "美元",
				" · 较成交价 ",
				o > 0 ? "+" : "",
				o.toFixed(2),
				"%"
			]
		});
	}
	let Y = V.filter((e) => e.kind === "已核实送达"), X = new Set([...U, ...K].map((e) => e.symbol)), te = new Set(K.map((e) => e.symbol + "|" + e.id)), Z = U.filter((e) => !("event_id" in e) || !te.has(e.symbol + "|" + e.event_id)), Q = k.filter((e) => !e.symbol.endsWith(".HK")).length, $ = (e, t) => /* @__PURE__ */ (0, g.jsxs)("div", { children: [
		/* @__PURE__ */ (0, g.jsxs)("small", { children: [
			o(e.time),
			" · ",
			e.kind
		] }),
		/* @__PURE__ */ (0, g.jsx)("p", { children: e.note }),
		"url" in e && /* @__PURE__ */ (0, g.jsx)("a", {
			href: String(e.url),
			rel: "noreferrer",
			target: "_blank",
			children: "原公告 ↗"
		})
	] }, t);
	return /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [E, /* @__PURE__ */ (0, g.jsxs)("div", {
		className: "is-personal review-content",
		children: [
			/* @__PURE__ */ (0, g.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, g.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, g.jsx)("h2", { children: "最近变化与待核事项" }), /* @__PURE__ */ (0, g.jsx)("a", {
							href: i,
							children: "查看跟踪 ↗"
						})]
					}),
					R && /* @__PURE__ */ (0, g.jsxs)("div", {
						className: "review-focus",
						children: [
							/* @__PURE__ */ (0, g.jsx)("b", { children: z ? z.name + " · " + z.symbol : "该证券不在跟踪池" }),
							"　",
							/* @__PURE__ */ (0, g.jsx)("a", {
								href: i + "?view=review",
								children: "全部复盘"
							}),
							/* @__PURE__ */ (0, g.jsx)("p", { children: "仅显示该股事件、提醒与成交。下方资产概览仍为全账户范围。" }),
							!K.length && /* @__PURE__ */ (0, g.jsxs)("p", { children: ["该股票没有已关联的编号事件。", V.length ? "请查看下方提醒与复核记录。" : "未查到已核实的提醒。"] }),
							/* @__PURE__ */ (0, g.jsx)("a", {
								href: "#deals",
								children: "查看该股成交 ↓"
							})
						]
					}),
					/* @__PURE__ */ (0, g.jsxs)("div", {
						className: "review-totals",
						children: [
							/* @__PURE__ */ (0, g.jsxs)("span", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: K.length }), " 条有编号事件"] }),
							/* @__PURE__ */ (0, g.jsxs)("span", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: X.size }), " 只证券有记录"] }),
							/* @__PURE__ */ (0, g.jsxs)("span", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: Y.length }), " 条提醒有送达凭证"] })
						]
					}),
					/* @__PURE__ */ (0, g.jsxs)("small", { children: [G && K[0]?.id === G ? "已打开所选事件，其余按最近记录排序。" : "按最近记录时间排列。", "只按同一证券和事件编号关联，缺少凭证时不推断已成交。"] }),
					!!K.length && /* @__PURE__ */ (0, g.jsxs)("div", {
						className: "event-desk",
						children: [/* @__PURE__ */ (0, g.jsx)("div", {
							className: "event-index",
							role: "group",
							"aria-label": "近期事件",
							children: K.slice(0, 4).map((e) => /* @__PURE__ */ (0, g.jsxs)("button", {
								type: "button",
								"aria-pressed": q === e.id,
								onClick: () => {
									x(e.id);
									let t = new URL(location.href);
									t.searchParams.set("event", e.id), history.replaceState(history.state, "", t), requestAnimationFrame(() => {
										let e = document.querySelector(".event-desk .event-group");
										e && (e.open = !0), innerWidth <= 800 && e?.scrollIntoView({ block: "start" });
									});
								},
								children: [/* @__PURE__ */ (0, g.jsxs)("span", { children: [/* @__PURE__ */ (0, g.jsx)("b", { children: e.title }), /* @__PURE__ */ (0, g.jsxs)("small", { children: [
									e.time,
									" · ",
									e.symbol
								] })] }), /* @__PURE__ */ (0, g.jsx)("span", {
									className: "ds-tag " + (e.closed ? "quiet" : "amber"),
									children: e.closed ? "已结束" : "待跟进"
								})]
							}, e.id))
						}), K.filter((e) => e.id === q).map((e) => {
							let t = V.filter((t) => t.event_id === e.id && t.symbol === e.symbol), n = W.filter((t) => t.symbol === e.symbol && t.event_id === e.id), r = a.find((t) => t.symbol === e.symbol)?.name || s.stocks.find((t) => t.symbol === e.symbol)?.name;
							return /* @__PURE__ */ (0, g.jsxs)("details", {
								className: "event-group",
								open: !0,
								children: [/* @__PURE__ */ (0, g.jsx)("summary", { children: /* @__PURE__ */ (0, g.jsxs)("div", { children: [/* @__PURE__ */ (0, g.jsxs)("small", { children: [
									e.time,
									" · ",
									r,
									"（",
									e.symbol,
									"） · ",
									e.closed ? "已结束" : "待跟进"
								] }), /* @__PURE__ */ (0, g.jsx)("b", { children: e.title })] }) }), /* @__PURE__ */ (0, g.jsxs)("div", {
									className: "event-list",
									children: [
										/* @__PURE__ */ (0, g.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, g.jsx)("b", { children: "原判断" }), /* @__PURE__ */ (0, g.jsx)("p", { children: e.origin || "待核" })]
										}),
										/* @__PURE__ */ (0, g.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, g.jsx)("b", { children: "本次变化" }), /* @__PURE__ */ (0, g.jsx)("p", { children: e.result || "暂无新结论" })]
										}),
										e.verify && /* @__PURE__ */ (0, g.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, g.jsx)("b", { children: "下一步核实" }), /* @__PURE__ */ (0, g.jsx)("p", { children: e.verify })]
										}),
										/* @__PURE__ */ (0, g.jsxs)("div", {
											className: "milestone",
											children: [
												/* @__PURE__ */ (0, g.jsx)("b", { children: "提醒与成交" }),
												t.map($),
												!t.some((e) => e.kind === "已核实送达") && /* @__PURE__ */ (0, g.jsx)("small", { children: "送达未确认" }),
												n.length ? n.map((e, t) => /* @__PURE__ */ (0, g.jsxs)("p", { children: [
													e.date,
													" · ",
													e.side === "BUY" ? "买入" : "卖出",
													" ",
													e.quantity,
													" × ",
													e.price,
													J(e)
												] }, t)) : /* @__PURE__ */ (0, g.jsx)("small", { children: "关联成交未确认" })
											]
										}),
										/* @__PURE__ */ (0, g.jsxs)("small", { children: [
											e.id,
											" · 第 ",
											e.revision,
											" 版"
										] }),
										/* @__PURE__ */ (0, g.jsx)("a", {
											href: l(e.symbol),
											children: "当前跟踪 ↗"
										})
									]
								})]
							}, e.id);
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, g.jsxs)("section", {
				className: "ds-panel",
				children: [/* @__PURE__ */ (0, g.jsxs)("details", { children: [/* @__PURE__ */ (0, g.jsx)("summary", { children: "全部事件与公告 · 选股票查看" }), Array.from(X).map((e) => /* @__PURE__ */ (0, g.jsxs)("details", {
					className: "event-group",
					children: [
						/* @__PURE__ */ (0, g.jsxs)("summary", { children: [
							a.find((t) => t.symbol === e)?.name,
							"（",
							e,
							"）"
						] }),
						K.filter((t) => t.symbol === e).map((t) => /* @__PURE__ */ (0, g.jsxs)("div", {
							className: "event-list",
							children: [
								/* @__PURE__ */ (0, g.jsxs)("small", { children: [
									t.time,
									" · ",
									t.id,
									" · 第 ",
									t.revision,
									" 版"
								] }),
								/* @__PURE__ */ (0, g.jsx)("b", { children: t.title }),
								/* @__PURE__ */ (0, g.jsxs)("p", { children: ["原判断　", t.origin || "待核"] }),
								/* @__PURE__ */ (0, g.jsxs)("p", { children: ["最新记录　", t.result || "待核"] }),
								t.verify && /* @__PURE__ */ (0, g.jsx)("p", { children: t.verify }),
								V.filter((n) => n.event_id === t.id && n.symbol === e).map($),
								/* @__PURE__ */ (0, g.jsxs)("small", { children: [
									V.some((n) => n.event_id === t.id && n.symbol === e && n.kind === "已核实送达") ? "有送达凭证" : "送达未确认",
									" · ",
									W.some((n) => n.event_id === t.id && n.symbol === e) ? "已关联成交" : "关联成交未确认"
								] })
							]
						}, t.id)),
						Z.some((t) => t.symbol === e) && /* @__PURE__ */ (0, g.jsxs)("div", {
							className: "event-list",
							children: [/* @__PURE__ */ (0, g.jsx)("b", { children: "独立记录 · 未关联事件" }), Z.filter((t) => t.symbol === e).map($)]
						}),
						/* @__PURE__ */ (0, g.jsx)("a", {
							href: l(e),
							children: "当前跟踪 ↗"
						})
					]
				}, e))] }), /* @__PURE__ */ (0, g.jsxs)("details", { children: [
					/* @__PURE__ */ (0, g.jsxs)("summary", { children: [
						"已送达提醒与区间复核 · ",
						V.length,
						" 条"
					] }),
					!V.length && /* @__PURE__ */ (0, g.jsx)("p", { children: "暂无已核实记录。" }),
					V.map((e, t) => /* @__PURE__ */ (0, g.jsxs)("div", { children: [/* @__PURE__ */ (0, g.jsxs)("b", { children: [
						e.name,
						"（",
						e.symbol,
						"）"
					] }), $(e, t)] }, t))
				] })]
			}),
			/* @__PURE__ */ (0, g.jsxs)("div", {
				className: "ds-flash review-coverage",
				children: [
					/* @__PURE__ */ (0, g.jsx)("b", { children: "分市场查看，不合计为总资产。其他账户、现金和基金份额未完整确认。" }),
					/* @__PURE__ */ (0, g.jsxs)("span", { children: [
						"A 股持仓确认 ",
						S?.holdingsConfirmedAt || "待核",
						" · 行情 ",
						S?.snapshotDate || "待核"
					] }),
					/* @__PURE__ */ (0, g.jsxs)("span", { children: [
						"美股收盘 ",
						w?.asOf || "待核",
						"，盈透美元现金（",
						o(w?.cashAsOf?.IBKR || ""),
						" 读取）",
						L == null ? "待核" : v(Number(L)),
						"。"
					] })
				]
			}),
			/* @__PURE__ */ (0, g.jsx)(y, {
				rows: P,
				title: "A 股与场内 ETF",
				unit: "元",
				note: F
			}),
			/* @__PURE__ */ (0, g.jsx)(y, {
				rows: I,
				title: "美股 · 盈透与长桥已覆盖部分",
				unit: "美元"
			}),
			/* @__PURE__ */ (0, g.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, g.jsx)("h2", { children: "港股与场外基金" }),
					k.filter((e) => e.symbol.endsWith(".HK")).map((e) => /* @__PURE__ */ (0, g.jsxs)("p", { children: [
						/* @__PURE__ */ (0, g.jsxs)("a", {
							href: l(e.symbol),
							children: [
								e.name,
								"（",
								e.symbol,
								"）"
							]
						}),
						"　",
						e.tradeDate,
						" · ",
						e.close,
						" 港元，数量和市值待核。"
					] }, e.symbol)),
					/* @__PURE__ */ (0, g.jsxs)("details", { children: [/* @__PURE__ */ (0, g.jsxs)("summary", { children: [
						"场外基金 · ",
						s.funds.length,
						" 只，单列净值与日期"
					] }), s.funds.map((e) => /* @__PURE__ */ (0, g.jsxs)("p", { children: [
						e.名称,
						"（",
						e.代码,
						"） · ",
						e.净值日,
						" 净值 ",
						e.单位净值,
						" · ",
						e.复核
					] }, e.代码))] })
				]
			}),
			/* @__PURE__ */ (0, g.jsx)(ee, {
				hub: s,
				rows: a
			}),
			/* @__PURE__ */ (0, g.jsx)("section", {
				id: "deals",
				className: "ds-panel",
				children: /* @__PURE__ */ (0, g.jsxs)("details", {
					open: !!R,
					children: [
						/* @__PURE__ */ (0, g.jsxs)("summary", { children: [
							"已确认日期的成交记录 · ",
							W.length,
							" 条"
						] }),
						/* @__PURE__ */ (0, g.jsxs)("p", {
							className: "ds-note",
							children: [
								"A 股已确认至 ",
								S?.tradeAsOf || "待核",
								"，美股成交读取于北京时间 ",
								o(w?.chartTradeCheckedAt || ""),
								"。记录按交易所当地日期排列，部分账户未覆盖。后续涨跌仅比较原始成交价和后续收盘，未复权、未扣费用，不代表账户盈亏。"
							]
						}),
						R && !W.length && /* @__PURE__ */ (0, g.jsx)("p", { children: "已读取记录里未找到这只股票的成交。" }),
						W.map((e, t) => /* @__PURE__ */ (0, g.jsxs)("p", { children: [
							e.date,
							" ",
							e.time?.includes("T") && Number.isFinite(Date.parse(e.time)) ? new Intl.DateTimeFormat("zh-CN", {
								timeZone: "America/New_York",
								hour: "2-digit",
								minute: "2-digit",
								second: "2-digit",
								hour12: !1
							}).format(new Date(e.time)) + " 美东" : e.time,
							" · ",
							e.symbol,
							" · ",
							e.side === "BUY" ? "买入" : e.side === "SELL" ? "卖出" : "方向待核",
							" ",
							e.quantity,
							" × ",
							e.price,
							J(e)
						] }, t))
					]
				})
			}),
			/* @__PURE__ */ (0, g.jsxs)("details", {
				id: "system",
				open: location.hash === "#system",
				className: "ds-panel system-review",
				children: [
					/* @__PURE__ */ (0, g.jsx)("summary", { children: "数据检查、账户覆盖与备份状态" }),
					/* @__PURE__ */ (0, g.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, g.jsx)("h2", { children: "数据与任务状态" }), /* @__PURE__ */ (0, g.jsx)("small", { children: c })]
					}),
					/* @__PURE__ */ (0, g.jsxs)("div", {
						className: "ds-split",
						children: [/* @__PURE__ */ (0, g.jsxs)("div", { children: [
							/* @__PURE__ */ (0, g.jsxs)("p", { children: [
								"最近回读核对　",
								D.checked || "待核",
								" · ",
								D.coverage ?? "—",
								" 只"
							] }),
							/* @__PURE__ */ (0, g.jsxs)("p", { children: ["持仓与跟踪价　", !S || !Q ? "暂不可比" : A.length || O.length !== Q ? "版本或日期不同，待核" : "A 股 " + Q + " 只一致"] }),
							/* @__PURE__ */ (0, g.jsxs)("p", { children: [
								"最近盘中核验　",
								o(s.lastQuote),
								" · 公告有记录 ",
								s.checked,
								" 只"
							] }),
							/* @__PURE__ */ (0, g.jsx)("small", { children: "按收盘上传的状态显示，盘中消息以 Codex 为准。" })
						] }), /* @__PURE__ */ (0, g.jsxs)("div", { children: [
							/* @__PURE__ */ (0, g.jsxs)("p", { children: [
								"私人备份　",
								D.backup || "待核",
								" · ",
								D.backupVerified ? "已验证恢复" : "恢复待核"
							] }),
							/* @__PURE__ */ (0, g.jsxs)("small", { children: [
								D.backupFiles,
								" 个文件 · ",
								D.backupId,
								" · 仅表示该版本"
							] }),
							/* @__PURE__ */ (0, g.jsx)("p", { children: D.mode }),
							/* @__PURE__ */ (0, g.jsx)("a", {
								href: D.backupLink,
								target: "_blank",
								rel: "noreferrer",
								children: "查看私人备份记录 ↗"
							})
						] })]
					})
				]
			})
		]
	})] });
}
export { b as Review };
