import { B as e, Ct as t, I as n, L as r, Q as i, V as a, _ as o, at as s, h as c, it as l, n as u, p as d, q as f, r as p, s as m, w as h, xt as g, z as _ } from "./preferences-CgvvkZe0.js";
import { t as v } from "./refresh-cw-nc1OABcQ.js";
import { t as ee } from "./nav-DB31ZFYm.js";
// src/review.tsx
var y = /* @__PURE__ */ t(g()), b = u(), x = (e) => e.reduce((e, t) => e + t.value, 0), S = (e) => e.toLocaleString("zh-CN", { maximumFractionDigits: 2 });
function C({ rows: e, title: t, unit: n, note: r }) {
	let i = e.filter((e) => Number.isFinite(e.value) && e.value !== 0), a = x(i), o = [...new Set(i.map((e) => e.group))];
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "ds-panel review-assets",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ds-title",
				children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: t }), /* @__PURE__ */ (0, b.jsx)("b", { children: i.length ? S(a) + " " + n : "待核" })]
			}),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "ds-note",
				children: r || "仅列可估算的证券。占比以本表为基数，浮盈亏按已知成本和快照价估算，不含已实现收益、汇兑和分红。"
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "ds-facts",
				children: o.map((e) => /* @__PURE__ */ (0, b.jsxs)("span", { children: [
					e,
					" ",
					a > 0 ? (x(i.filter((t) => t.group === e)) / a * 100).toFixed(1) + "%" : "待核"
				] }, e))
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "ds-over",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					"aria-label": t,
					children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", {
							scope: "col",
							children: "按持仓浮盈亏排序"
						}),
						/* @__PURE__ */ (0, b.jsxs)("th", {
							scope: "col",
							children: ["市值", /* @__PURE__ */ (0, b.jsx)("small", {
								className: "compact-share",
								children: "占比"
							})]
						}),
						/* @__PURE__ */ (0, b.jsx)("th", {
							scope: "col",
							children: "占比"
						}),
						/* @__PURE__ */ (0, b.jsx)("th", {
							scope: "col",
							children: "浮盈亏"
						})
					] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: i.sort((e, t) => (t.pnl ?? -Infinity) - (e.pnl ?? -Infinity)).map((e, t) => {
						let n = a > 0 ? (100 * e.value / a).toFixed(1) + "%" : "—";
						return /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsxs)("td", { children: [/* @__PURE__ */ (0, b.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, b.jsxs)("small", { children: [
								e.symbol,
								" · ",
								e.source,
								i.filter((t) => t.symbol === e.symbol).length > 1 ? " · 多账户重复" : ""
							] })] }),
							/* @__PURE__ */ (0, b.jsxs)("td", { children: [S(e.value), /* @__PURE__ */ (0, b.jsx)("small", {
								className: "compact-share",
								children: n
							})] }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: n }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: e.pnl == null ? "待核" : S(e.pnl) })
						] }, t);
					}) })]
				})
			})
		]
	});
}
function te({ hub: e, rows: t }) {
	let [n, r] = y.useState(""), [i, a] = y.useState(""), s = t.filter((e) => e.plan), c = e.stocks;
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "ds-panel",
		children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: "持仓和候选股对比" }), /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "ds-split",
			children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsxs)("select", {
				"aria-label": "选择持仓",
				value: n,
				onChange: (e) => r(e.target.value),
				children: [/* @__PURE__ */ (0, b.jsx)("option", {
					value: "",
					children: "选择持仓"
				}), s.map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
					value: e.symbol,
					children: [
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), s.filter((e) => e.symbol === n).map((e) => /* @__PURE__ */ (0, b.jsxs)("div", { children: [
				/* @__PURE__ */ (0, b.jsxs)("p", { children: [
					e.industry,
					" · ",
					e.tradeDate,
					" 收盘 ",
					e.close,
					" ",
					e.currency
				] }),
				/* @__PURE__ */ (0, b.jsx)("p", { children: e.plan?.business }),
				/* @__PURE__ */ (0, b.jsx)("p", { children: e.plan?.cancel }),
				/* @__PURE__ */ (0, b.jsx)("a", {
					href: d(n),
					children: "复核持仓计划 ↗"
				})
			] }, n))] }), /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsxs)("select", {
				"aria-label": "选择候选",
				value: i,
				onChange: (e) => a(e.target.value),
				children: [/* @__PURE__ */ (0, b.jsx)("option", {
					value: "",
					children: "选择候选股"
				}), c.map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
					value: e.symbol,
					children: [
						e.industry,
						" · ",
						e.name,
						" · ",
						e.symbol
					]
				}, e.symbol))]
			}), c.filter((e) => e.symbol === i).map((e) => /* @__PURE__ */ (0, b.jsxs)("div", { children: [
				/* @__PURE__ */ (0, b.jsxs)("p", { children: [
					e.permission,
					" · ",
					e.date,
					" · PE ",
					e.pe || "—",
					" · PB ",
					e.pb || "—"
				] }),
				/* @__PURE__ */ (0, b.jsx)("p", { children: e.thesis }),
				/* @__PURE__ */ (0, b.jsx)("p", { children: e.next }),
				/* @__PURE__ */ (0, b.jsx)("a", {
					href: o + "?view=research&q=" + i,
					children: "复核估值与订单 ↗"
				})
			] }, i))] })]
		})]
	});
}
function w({ rows: t, hub: u, version: g, message: x }) {
	y.useEffect(() => {
		u && location.hash === "#system" && document.getElementById("system")?.scrollIntoView();
	}, [u]);
	let [w, ne] = y.useState(""), [T, E] = y.useState(), [D, O] = y.useState();
	y.useEffect(() => {
		let e = f();
		if (!e || !g) return;
		let t = !0, n = async (e) => {
			let t = await fetch(h + e, { cache: "no-store" });
			if (!t.ok) throw Error();
			return t.text();
		};
		return n("h/").then((t) => m(t.match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1] || "", e)).then((e) => {
			t && E(e);
		}).catch(() => {
			t && E(null);
		}), n("us/portfolio.enc").then((t) => m(t, e)).then((e) => {
			t && O(e);
		}).catch(() => {
			t && O(null);
		}), () => {
			t = !1;
		};
	}, [g]);
	let k = /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "ds-head",
		children: [/* @__PURE__ */ (0, b.jsx)("div", { children: /* @__PURE__ */ (0, b.jsx)("h1", { children: "投资复盘" }) }), /* @__PURE__ */ (0, b.jsx)("div", {
			className: "desk-tools",
			children: /* @__PURE__ */ (0, b.jsx)(ee, {})
		})]
	});
	if (!f()) return null;
	if (!u || !g || u.version !== g) return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [k, /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "ds-panel unlock review-access",
		children: [
			/* @__PURE__ */ (0, b.jsx)(v, {
				size: 18,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, b.jsx)("strong", { children: "核对复盘资料" }),
			/* @__PURE__ */ (0, b.jsx)("p", {
				role: "status",
				children: x
			}),
			/* @__PURE__ */ (0, b.jsx)("button", {
				className: "retry ds-primary",
				onClick: () => location.reload(),
				children: "重新检查"
			})
		]
	})] });
	let A = u.status, j = T ? [...T.stocks, ...T.etfs] : [], M = t.filter((e) => e.plan), N = M.filter((e) => !e.symbol.endsWith("HK") && (!T || T.snapshotDate !== e.tradeDate || !j.some((t) => t.symbol === e.symbol && t.price === e.close))), P = i(T?.holdingsConfirmedAt), F = l(T, P), I = s(P, i(T?.snapshotDate), F), re = I === "unavailable" ? [] : j.filter((e) => Number.isFinite(e.shares)).map((e) => {
		let t = I === "broker" ? F?.rows.find((t) => t.symbol === e.symbol) : null;
		return {
			symbol: e.symbol,
			name: e.name,
			group: M.find((t) => t.symbol === e.symbol)?.industry || "未分类",
			value: t ? t.value : e.shares * e.price,
			pnl: t ? t.pnl : Number.isFinite(e.cost) ? (e.price - e.cost) * e.shares : null,
			source: "普通账户"
		};
	}), ie = I === "broker" && F ? "市值和持仓盈亏取自普通账户 " + F.date + " " + F.time + " 盘中截图。占比只按截图中的证券计算。" : I === "unavailable" ? "等待与持仓匹配的行情。" : void 0, L = [];
	if (D) {
		let e = (e, t, n, r) => {
			let i = e.replace(".US", ""), a = Number(D.quotes.find((e) => e.symbol.replace(".US", "") === i)?.last_done);
			Number.isFinite(t) && a && L.push({
				symbol: i,
				name: D.display?.[i] || i,
				source: r,
				group: D.fundSymbols?.includes(i) ? "ETF" : "股票等",
				value: t * a,
				pnl: n != null && Number(n) > 0 ? (a - Number(n)) * t : null
			});
		};
		for (let t of D.ibkr.positions) t.currency === "USD" && t.asset_class === "STK" && e(t.contract_description, Number(t.position), t.average_price, "盈透");
		for (let t of D.longbridge.list.flatMap((e) => e.stock_info)) t.market === "US" && e(t.symbol, Number(t.quantity), t.cost_price, "长桥");
	}
	let R = D?.ibkrBalances?.balances?.find((e) => e.currency === "USD")?.cash_balance, z = p.get("stock"), B = z ? t.find((e) => e.symbol === z) : null, V = (e) => !z || e === z, H = u.timeline.filter((e) => V(e.symbol)).map((e) => ({
		...e,
		name: t.find((t) => t.symbol === e.symbol)?.name
	})), ae = u.stocks.filter((e) => V(e.symbol) && e.news && e.newsURL && t.some((t) => t.symbol === e.symbol)).map((e) => ({
		symbol: e.symbol,
		name: e.name,
		time: e.date,
		kind: "公告复核快照",
		note: e.news,
		url: e.newsURL
	})), U = [...H, ...ae].sort((e, t) => t.time.localeCompare(e.time)), W = [...T?.trades || [], ...D?.chartTrades || []].filter((e) => V(e.symbol)).sort((e, t) => String(t.date).localeCompare(String(e.date))), G = w || new URLSearchParams(location.hash.slice(1)).get("event") || p.get("event"), K = (e) => n(e) === G || e.id === G, q = (u.events || []).filter((e) => a(e) && V(e.symbol)).sort((e, t) => Number(K(t)) - Number(K(e))), J = G ? q.find(K) : q[0];
	function Y(e) {
		let t = String(e.symbol).replace(/\.US$/, ""), n = j.find((t) => t.symbol === e.symbol), r = D?.quotes?.find((e) => e.symbol.replace(/\.US$/, "") === t), i = n ? T?.snapshotDate : D?.asOf, a = Number(n?.price ?? r?.last_done);
		if (!e.date || !i || i <= e.date || !(Number(e.price) > 0) || !Number.isFinite(a) || !(a > 0)) return /* @__PURE__ */ (0, b.jsx)("small", {
			className: "trade-move",
			children: "暂无可比的后续收盘"
		});
		if (!n && (!Number.isFinite(Date.parse(r?.timestamp)) || new Intl.DateTimeFormat("sv-SE", {
			timeZone: "America/New_York",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(new Date(r.timestamp)) !== i)) return /* @__PURE__ */ (0, b.jsx)("small", {
			className: "trade-move",
			children: "行情日期待核"
		});
		let o = 100 * (a / Number(e.price) - 1);
		return /* @__PURE__ */ (0, b.jsxs)("small", {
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
	let oe = H.filter((t) => t.kind === "已核实送达" && q.some((n) => e(n, t))), X = new Set([...U, ...q].map((e) => e.symbol)), Z = U.filter((t) => !q.some((n) => e(n, t))), Q = M.filter((e) => !e.symbol.endsWith(".HK")).length, $ = (e, t) => /* @__PURE__ */ (0, b.jsxs)("div", { children: [
		/* @__PURE__ */ (0, b.jsxs)("small", { children: [
			e.time.includes("T") && !/(?:Z|[+-]\d\d:\d\d)$/.test(e.time) ? "时间待核" : c(e.time),
			" · ",
			e.kind === "已核实送达" && Z.includes(e) ? "历史提醒已送达，未核实对应版本" : e.kind
		] }),
		/* @__PURE__ */ (0, b.jsx)("p", { children: e.note }),
		"url" in e && /* @__PURE__ */ (0, b.jsx)("a", {
			href: String(e.url),
			rel: "noreferrer",
			target: "_blank",
			children: "原公告 ↗"
		})
	] }, t);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [k, /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "is-personal review-content",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: "最近变化与待核事项" }), /* @__PURE__ */ (0, b.jsx)("a", {
							href: o,
							children: "查看跟踪 ↗"
						})]
					}),
					z && /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "review-focus",
						children: [
							/* @__PURE__ */ (0, b.jsx)("b", { children: B ? B.name + " · " + B.symbol : "该证券不在跟踪池" }),
							"　",
							/* @__PURE__ */ (0, b.jsx)("a", {
								href: o + "?view=review",
								children: "全部复盘"
							}),
							/* @__PURE__ */ (0, b.jsx)("p", { children: "仅显示该股事件、提醒与成交。下方资产概览仍为全账户范围。" }),
							!q.length && /* @__PURE__ */ (0, b.jsxs)("p", { children: ["该股票没有已关联的编号事件。", H.length ? "请查看下方提醒与复核记录。" : "未查到已核实的提醒。"] }),
							/* @__PURE__ */ (0, b.jsx)("a", {
								href: "#deals",
								children: "查看该股成交 ↓"
							})
						]
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "review-totals",
						children: [
							/* @__PURE__ */ (0, b.jsxs)("span", { children: [/* @__PURE__ */ (0, b.jsx)("b", { children: q.length }), " 条有编号事件"] }),
							/* @__PURE__ */ (0, b.jsxs)("span", { children: [/* @__PURE__ */ (0, b.jsx)("b", { children: X.size }), " 只证券有记录"] }),
							/* @__PURE__ */ (0, b.jsxs)("span", { children: [/* @__PURE__ */ (0, b.jsx)("b", { children: oe.length }), " 条提醒有同版送达凭证"] })
						]
					}),
					/* @__PURE__ */ (0, b.jsxs)("small", { children: [u.eventGap ? "首页与复盘修订不一致，事件待核。" : G && !J ? "所选修订不在当前包中，请重新选择。" : J && G === J.id ? "旧链接未指定修订，以下为当前记录。" : "按修订查看。", "仅关联同一版的提醒和成交，其他记录可在下方查看。"] }),
					!!q.length && /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "event-desk",
						children: [/* @__PURE__ */ (0, b.jsx)("div", {
							className: "event-index",
							role: "group",
							"aria-label": "近期事件",
							children: q.slice(0, 4).map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
								type: "button",
								"aria-pressed": J === e,
								onClick: () => {
									ne(n(e));
									let t = new URL(location.href);
									t.searchParams.delete("event"), t.hash = "event=" + encodeURIComponent(n(e)), history.replaceState(history.state, "", t), requestAnimationFrame(() => {
										let e = document.querySelector(".event-desk .event-group");
										e && (e.open = !0), innerWidth <= 800 && e?.scrollIntoView({ block: "start" });
									});
								},
								children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: [/* @__PURE__ */ (0, b.jsx)("b", { children: e.title }), /* @__PURE__ */ (0, b.jsxs)("small", { children: [
									e.symbol,
									" · ",
									_(e)
								] })] }), /* @__PURE__ */ (0, b.jsx)("span", {
									className: "ds-tag " + (e.closed ? "quiet" : "amber"),
									children: e.closed ? "已结束" : "待跟进"
								})]
							}, n(e)))
						}), q.filter((e) => e === J).map((i) => {
							let a = H.filter((t) => e(i, t)), o = W.filter((t) => e(i, t)), s = t.find((e) => e.symbol === i.symbol)?.name || u.stocks.find((e) => e.symbol === i.symbol)?.name;
							return /* @__PURE__ */ (0, b.jsxs)("details", {
								className: "event-group",
								open: !0,
								children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsxs)("small", { children: [
									i.time,
									" · ",
									s,
									"（",
									i.symbol,
									"） · ",
									i.closed ? "已结束" : "待跟进"
								] }), /* @__PURE__ */ (0, b.jsx)("b", { children: i.title })] }) }), /* @__PURE__ */ (0, b.jsxs)("div", {
									className: "event-list",
									children: [
										/* @__PURE__ */ (0, b.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, b.jsx)("b", { children: "原判断" }), /* @__PURE__ */ (0, b.jsx)("p", { children: i.origin || "待核" })]
										}),
										/* @__PURE__ */ (0, b.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, b.jsx)("b", { children: "本次变化" }), /* @__PURE__ */ (0, b.jsx)("p", { children: i.result || "暂无新结论" })]
										}),
										i.verify && /* @__PURE__ */ (0, b.jsxs)("div", {
											className: "milestone",
											children: [/* @__PURE__ */ (0, b.jsx)("b", { children: "下一步核实" }), /* @__PURE__ */ (0, b.jsx)("p", { children: i.verify })]
										}),
										/* @__PURE__ */ (0, b.jsxs)("div", {
											className: "milestone",
											children: [
												/* @__PURE__ */ (0, b.jsx)("b", { children: "提醒与成交" }),
												a.map($),
												!a.some((e) => e.kind === "已核实送达") && /* @__PURE__ */ (0, b.jsx)("small", { children: "送达未确认" }),
												o.length ? o.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("p", { children: [
													e.date,
													" · ",
													e.side === "BUY" ? "买入" : "卖出",
													" ",
													e.quantity,
													" × ",
													e.price,
													Y(e)
												] }, t)) : /* @__PURE__ */ (0, b.jsx)("small", { children: "关联成交未确认" })
											]
										}),
										/* @__PURE__ */ (0, b.jsxs)("small", { children: [
											i.id,
											" · ",
											_(i, !0)
										] }),
										r(i) && /* @__PURE__ */ (0, b.jsx)("a", {
											href: r(i),
											target: "_blank",
											rel: "noopener noreferrer",
											children: "查看原公告 ↗"
										}),
										/* @__PURE__ */ (0, b.jsx)("a", {
											href: d(i.symbol),
											children: "当前跟踪 ↗"
										})
									]
								})]
							}, n(i));
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("section", {
				className: "ds-panel",
				children: [/* @__PURE__ */ (0, b.jsxs)("details", { children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: "全部事件与公告 · 选股票查看" }), Array.from(X).map((r) => /* @__PURE__ */ (0, b.jsxs)("details", {
					className: "event-group",
					children: [
						/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
							t.find((e) => e.symbol === r)?.name,
							"（",
							r,
							"）"
						] }),
						q.filter((e) => e.symbol === r).map((t) => /* @__PURE__ */ (0, b.jsxs)("div", {
							className: "event-list",
							children: [
								/* @__PURE__ */ (0, b.jsxs)("small", { children: [
									t.id,
									" · ",
									_(t, !0)
								] }),
								/* @__PURE__ */ (0, b.jsx)("b", { children: t.title }),
								/* @__PURE__ */ (0, b.jsxs)("p", { children: ["原判断　", t.origin || "待核"] }),
								/* @__PURE__ */ (0, b.jsxs)("p", { children: ["最新记录　", t.result || "待核"] }),
								t.verify && /* @__PURE__ */ (0, b.jsx)("p", { children: t.verify }),
								H.filter((n) => e(t, n)).map($),
								/* @__PURE__ */ (0, b.jsxs)("small", { children: [
									H.some((n) => n.kind === "已核实送达" && e(t, n)) ? "有送达凭证" : "送达未确认",
									" · ",
									W.some((n) => e(t, n)) ? "已关联成交" : "关联成交未确认"
								] })
							]
						}, n(t))),
						Z.some((e) => e.symbol === r) && /* @__PURE__ */ (0, b.jsxs)("div", {
							className: "event-list",
							children: [/* @__PURE__ */ (0, b.jsx)("b", { children: "独立记录 · 未关联当前修订" }), Z.filter((e) => e.symbol === r).map($)]
						}),
						/* @__PURE__ */ (0, b.jsx)("a", {
							href: d(r),
							children: "当前跟踪 ↗"
						})
					]
				}, r))] }), /* @__PURE__ */ (0, b.jsxs)("details", { children: [
					/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
						"历史提醒与区间复核 · ",
						H.length,
						" 条"
					] }),
					!H.length && /* @__PURE__ */ (0, b.jsx)("p", { children: "暂无已核实记录。" }),
					H.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsxs)("b", { children: [
						e.name,
						"（",
						e.symbol,
						"）"
					] }), $(e, t)] }, t))
				] })]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ds-flash review-coverage",
				children: [
					/* @__PURE__ */ (0, b.jsx)("b", { children: "分市场查看，不合计为总资产。其他账户、现金和基金份额未完整确认。" }),
					/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						"A 股持仓确认 ",
						T?.holdingsConfirmedAt || "待核",
						" · 行情 ",
						T?.snapshotDate || "待核"
					] }),
					/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						"美股收盘 ",
						D?.asOf || "待核",
						"，盈透美元现金（",
						c(D?.cashAsOf?.IBKR || ""),
						" 读取）",
						R == null ? "待核" : S(Number(R)),
						"。"
					] })
				]
			}),
			/* @__PURE__ */ (0, b.jsx)(C, {
				rows: re,
				title: "A 股与场内 ETF",
				unit: "元",
				note: ie
			}),
			/* @__PURE__ */ (0, b.jsx)(C, {
				rows: L,
				title: "美股 · 盈透与长桥已覆盖部分",
				unit: "美元"
			}),
			/* @__PURE__ */ (0, b.jsxs)("section", {
				className: "ds-panel",
				children: [
					/* @__PURE__ */ (0, b.jsx)("h2", { children: "港股与场外基金" }),
					M.filter((e) => e.symbol.endsWith(".HK")).map((e) => /* @__PURE__ */ (0, b.jsxs)("p", { children: [
						/* @__PURE__ */ (0, b.jsxs)("a", {
							href: d(e.symbol),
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
					/* @__PURE__ */ (0, b.jsxs)("details", { children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
						"场外基金 · ",
						u.funds.length,
						" 只，单列净值与日期"
					] }), u.funds.map((e) => /* @__PURE__ */ (0, b.jsxs)("p", { children: [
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
			/* @__PURE__ */ (0, b.jsx)(te, {
				hub: u,
				rows: t
			}),
			/* @__PURE__ */ (0, b.jsx)("section", {
				id: "deals",
				className: "ds-panel",
				children: /* @__PURE__ */ (0, b.jsxs)("details", {
					open: !!z,
					children: [
						/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
							"已确认日期的成交记录 · ",
							W.length,
							" 条"
						] }),
						/* @__PURE__ */ (0, b.jsxs)("p", {
							className: "ds-note",
							children: [
								"A 股已确认至 ",
								T?.tradeAsOf || "待核",
								"，美股成交读取于北京时间 ",
								c(D?.chartTradeCheckedAt || ""),
								"。记录按交易所当地日期排列，部分账户未覆盖。后续涨跌仅比较原始成交价和后续收盘，未复权、未扣费用，不代表账户盈亏。"
							]
						}),
						z && !W.length && /* @__PURE__ */ (0, b.jsx)("p", { children: "已读取记录里未找到这只股票的成交。" }),
						W.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("p", { children: [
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
							Y(e)
						] }, t))
					]
				})
			}),
			/* @__PURE__ */ (0, b.jsxs)("details", {
				id: "system",
				open: location.hash === "#system",
				className: "ds-panel system-review",
				children: [
					/* @__PURE__ */ (0, b.jsx)("summary", { children: "数据检查、账户覆盖与备份状态" }),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: "数据与任务状态" }), /* @__PURE__ */ (0, b.jsx)("small", { children: g })]
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "ds-split",
						children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [
							/* @__PURE__ */ (0, b.jsxs)("p", { children: [
								"最近回读核对　",
								A.checked || "待核",
								" · ",
								A.coverage ?? "—",
								" 只"
							] }),
							/* @__PURE__ */ (0, b.jsxs)("p", { children: ["持仓与跟踪价　", !T || !Q ? "暂不可比" : N.length || j.length !== Q ? "版本或日期不同，待核" : "A 股 " + Q + " 只一致"] }),
							/* @__PURE__ */ (0, b.jsxs)("p", { children: [
								"最近盘中核验　",
								c(u.lastQuote),
								" · 公告有记录 ",
								u.checked,
								" 只"
							] }),
							/* @__PURE__ */ (0, b.jsx)("small", { children: "按收盘上传的状态显示，盘中消息以 Codex 为准。" })
						] }), /* @__PURE__ */ (0, b.jsxs)("div", { children: [
							/* @__PURE__ */ (0, b.jsxs)("p", { children: [
								"私人备份　",
								A.backup || "待核",
								" · ",
								A.backupVerified ? "已验证恢复" : "恢复待核"
							] }),
							/* @__PURE__ */ (0, b.jsxs)("small", { children: [
								A.backupFiles,
								" 个文件 · ",
								A.backupId,
								" · 仅表示该版本"
							] }),
							/* @__PURE__ */ (0, b.jsx)("p", { children: A.mode }),
							/* @__PURE__ */ (0, b.jsx)("a", {
								href: A.backupLink,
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
export { w as Review };
