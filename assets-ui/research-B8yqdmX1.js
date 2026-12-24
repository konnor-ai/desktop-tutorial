import { _ as e, a as t, c as n, d as r, f as i, g as a, h as o, i as s, l as c, m as l, n as u, p as d, r as f, s as p, t as m, u as h } from "./monitor-DEowOVWd.js";
import { E as g, N as _, O as v, P as y, T as b, V as x, _ as S, _t as C, ct as w, dt as T, ft as E, ht as D, it as O, lt as k, n as A, nt as j, o as M, q as N, r as P, rt as F, ut as I } from "./preferences-Cga1MnI9.js";
import { i as L } from "./FreshnessPanel-CNkxpov4.js";
import { a as R, o as z, s as B } from "./nav-CaB5KHxc.js";
// src/history-report.tsx
var V = /* @__PURE__ */ C(D()), H = A();
async function U(e) {
	let { history: t } = await b("history.enc", e), n = new DOMParser().parseFromString(t, "text/html"), r = Array.from(n.querySelectorAll("section[id]"), (e) => ({
		title: e.querySelector("h2")?.textContent || "",
		rows: Array.from(e.querySelectorAll("tr"), (e) => Array.from(e.cells, (e) => Array.from(e.childNodes, (e) => e.textContent).join(" ")))
	}));
	if (r.length !== 4 || !r.every((e) => e.rows.length > 1)) throw Error("history");
	return {
		notes: Array.from(n.querySelectorAll("p"), (e) => e.textContent || ""),
		groups: r
	};
}
function W() {
	let [e, t] = V.useState(), [n, r] = V.useState(!1);
	return V.useEffect(() => {
		let r = x();
		if (!r || !n || e) return;
		let i = !0;
		return U(r).then((e) => {
			i && x() === r && t(e);
		}).catch(() => {
			i && t(null);
		}), () => {
			i = !1;
		};
	}, [n]), x() ? /* @__PURE__ */ (0, H.jsxs)("details", {
		className: "ds-panel archive-tables",
		onToggle: (e) => r(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, H.jsx)("summary", { children: "历史四行业排名 · 2026-12-09" }), e === null ? /* @__PURE__ */ (0, H.jsx)("p", {
			role: "alert",
			children: "历史报告暂时无法读取，请收起后重试。"
		}) : e ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [e.notes.map((e, t) => /* @__PURE__ */ (0, H.jsx)("p", { children: e }, t)), e.groups.map((e) => /* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("h3", { children: e.title }), /* @__PURE__ */ (0, H.jsx)("div", {
			className: "ds-over",
			children: /* @__PURE__ */ (0, H.jsxs)("table", { children: [/* @__PURE__ */ (0, H.jsx)("thead", { children: /* @__PURE__ */ (0, H.jsx)("tr", { children: e.rows[0].map((e, t) => /* @__PURE__ */ (0, H.jsx)("th", { children: e }, t)) }) }), /* @__PURE__ */ (0, H.jsx)("tbody", { children: e.rows.slice(1).map((e, t) => /* @__PURE__ */ (0, H.jsx)("tr", { children: e.map((e, t) => /* @__PURE__ */ (0, H.jsx)("td", { children: e }, t)) }, t)) })] })
		})] }, e.title))] }) : /* @__PURE__ */ (0, H.jsx)("p", { children: "读取中…" })]
	}) : null;
}
// src/research.tsx
function G({ f: e, items: t, tracked: n, excluded: r }) {
	let i = T(e.alt, r);
	if (i) return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, H.jsx)(m, { name: i }), /* @__PURE__ */ (0, H.jsx)("small", { children: "按本期综合排名顺延，仅供研究。日常跟踪名单单独确认。" })]
	});
	if (e.permission === "主板") return null;
	let a = F(e, t).filter((e) => !r.has(e.symbol)), o = a[0];
	return o ? /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, H.jsxs)("a", {
					href: S + "?view=research&q=" + o.symbol,
					children: [
						o.name,
						"（",
						o.symbol,
						"）↗"
					]
				}),
				" · 第 ",
				o.rank,
				" 名"
			] }),
			/* @__PURE__ */ (0, H.jsx)("small", { children: n.has(o.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			a.length > 1 && /* @__PURE__ */ (0, H.jsxs)("details", { children: [/* @__PURE__ */ (0, H.jsx)("summary", { children: "按综合排名查看其余候补" }), a.filter((e) => e !== o).map((e) => /* @__PURE__ */ (0, H.jsxs)("p", { children: [
				/* @__PURE__ */ (0, H.jsxs)("a", {
					href: S + "?view=research&q=" + e.symbol,
					children: [
						"第 ",
						e.rank,
						" 名　",
						e.name,
						"（",
						e.symbol,
						"）↗"
					]
				}),
				"　",
				n.has(e.symbol) ? "已跟踪" : "仅研究"
			] }, e.symbol))] })
		]
	}) : /* @__PURE__ */ (0, H.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function K({ busy: e }) {
	let t = _(e), [n, r] = V.useState(""), i = t?.sections.find((e) => e.key === n) ?? t?.sections[0], a = M(), o = !!t?.validThrough && t.validThrough < a;
	return /* @__PURE__ */ (0, H.jsxs)("details", {
		className: "ds-panel research-summary",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("summary", { children: [/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "outlook-lead",
				children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: "市场判断" }), t && /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsxs)("time", {
					dateTime: t.date,
					children: [t.date, " 更新"]
				}), /* @__PURE__ */ (0, H.jsx)("small", {
					className: o ? "due" : "",
					children: j(t.validThrough, a)
				})] })] }), t ? /* @__PURE__ */ (0, H.jsx)("p", { children: o ? "上期观点已到期，展开查看当时的判断和依据。" : t.summary }) : /* @__PURE__ */ (0, H.jsx)("p", {
					role: "status",
					children: t === void 0 ? "正在读取市场观点…" : "市场观点未载入，请点「检查更新」重试。"
				})]
			}), /* @__PURE__ */ (0, H.jsx)(E, {
				size: 17,
				"aria-hidden": "true"
			})] }),
			t && /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
				o && /* @__PURE__ */ (0, H.jsxs)("p", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: "上期判断　" }), t.summary] }),
				t.impact && /* @__PURE__ */ (0, H.jsx)("p", {
					className: "outlook-impact",
					children: t.impact
				}),
				i && /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)("div", {
					className: "outlook-switch",
					role: "group",
					"aria-label": "市场研究分类",
					children: t.sections.map((e) => /* @__PURE__ */ (0, H.jsx)("button", {
						type: "button",
						"aria-pressed": i.key === e.key,
						"aria-controls": "outlook-cards",
						onClick: () => r(e.key),
						children: e.key === "changes" && o ? "当期变化" : e.title
					}, e.key))
				}), /* @__PURE__ */ (0, H.jsx)("div", {
					id: "outlook-cards",
					className: "outlook-cards",
					children: i.items.map((e, t) => /* @__PURE__ */ (0, H.jsxs)("article", { children: [
						/* @__PURE__ */ (0, H.jsxs)("header", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: e.title }), e.label && /* @__PURE__ */ (0, H.jsx)("small", { children: e.label })] }),
						/* @__PURE__ */ (0, H.jsx)("p", { children: e.detail }),
						/* @__PURE__ */ (0, H.jsxs)("footer", { children: [
							e.date && /* @__PURE__ */ (0, H.jsx)("time", {
								dateTime: e.date,
								children: e.date
							}),
							e.validThrough && /* @__PURE__ */ (0, H.jsx)("span", {
								className: e.validThrough < a ? "due" : "",
								children: j(e.validThrough, a)
							}),
							e.source ? /* @__PURE__ */ (0, H.jsx)("a", {
								target: "_blank",
								rel: "noreferrer",
								href: e.source,
								"aria-label": e.title + " · 查看来源",
								children: "来源 ↗"
							}) : i.key === "authors" && /* @__PURE__ */ (0, H.jsx)("span", { children: "未附原文链接" })
						] })
					] }, t))
				})] })
			] }),
			t?.source && /* @__PURE__ */ (0, H.jsx)("footer", {
				className: "outlook-links",
				children: /* @__PURE__ */ (0, H.jsxs)("a", {
					href: t.source,
					target: "_blank",
					rel: "noreferrer",
					children: [t.sourceLabel || "相关资料", " ↗"]
				})
			})
		]
	});
}
function q({ d: e }) {
	let n = x() ? e.hub : void 0;
	return /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
		/* @__PURE__ */ (0, H.jsx)(t, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		/* @__PURE__ */ (0, H.jsx)(K, { busy: e.busy }),
		n ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)(W, {}), /* @__PURE__ */ (0, H.jsx)($, {
			d: e,
			hub: n
		})] }) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [!e.busy && x() && /* @__PURE__ */ (0, H.jsx)("p", {
			className: "ds-alert",
			children: "完整研究版本待核，当前显示独立排名。请检查更新。"
		}), /* @__PURE__ */ (0, H.jsx)(Y, { busy: e.busy })] })
	] });
}
function J(t, n) {
	let r = P.has("q") || P.has("sector"), i = (e, t = "") => r ? P.get(e) || t : null, [o, s] = y("rq", "", i("q")), [l, u] = y("sector", "", i("sector")), [d, f] = y("kind", "rank", i("order", "rank")), [m, g] = y("rp", "", i("market")), [_, v] = y("rs", "", i("style")), [b, x] = y("rankView", "rank"), [C, w] = V.useState(!1), [T, E] = y("rpending", "", i("verify")), D = t.filter((e) => e.style !== "兑现待验证").map((e) => e.style), O = z(t, {
		sector: l,
		perm: m,
		style: _,
		pending: T,
		q: o
	}), k = !n && O.some((e) => e.star != null), A = n ? ["pe", "pb"].includes(d) ? d : "rank" : d === "star" && !k ? "rank" : d;
	return {
		choices: O,
		sort: A,
		perm: m,
		value: b,
		filters: /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, H.jsx)(p, {
						name: "行业",
						v: l,
						change: u,
						options: c("全部行业", t.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, H.jsx)("div", {
						className: "ds-tabs",
						role: "group",
						"aria-label": "按行业筛选",
						children: h(t.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, H.jsx)("button", {
							type: "button",
							"aria-pressed": l === e,
							onClick: () => u(l === e ? "" : e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, H.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": m === "主板",
						onClick: () => g(m === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, H.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "ds-controls research-tools " + (C ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, H.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, H.jsx)("select", {
						value: A,
						onChange: (e) => {
							f(e.target.value), n && x(e.target.value === "rank" ? "rank" : "value");
						},
						children: n ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
							/* @__PURE__ */ (0, H.jsx)("option", {
								value: "rank",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, H.jsx)("option", {
								value: "pe",
								children: "PE 从低到高"
							}),
							/* @__PURE__ */ (0, H.jsx)("option", {
								value: "pb",
								children: "PB 从低到高"
							})
						] }) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
							/* @__PURE__ */ (0, H.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, H.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, H.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, H.jsx)("option", {
								value: "star",
								disabled: !k,
								children: k ? "星球评分" : "星球暂无原分"
							})
						] })
					})] }),
					/* @__PURE__ */ (0, H.jsx)(p, {
						name: "市场",
						v: m,
						change: g,
						options: c("全部市场", t.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, H.jsx)(p, {
						name: "投资风格",
						v: _,
						change: (e) => {
							v(e), e && E("");
						},
						options: c("全部风格", D)
					}),
					/* @__PURE__ */ (0, H.jsxs)("label", {
						className: "rank-search",
						children: [
							"搜索",
							/* @__PURE__ */ (0, H.jsx)(a, {
								size: 16,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, H.jsx)("input", {
								type: "search",
								placeholder: "名称、代码或业务",
								value: o,
								onChange: (e) => s(e.target.value)
							})
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("button", {
						className: "rank-more",
						"aria-label": C ? "收起筛选" : "更多筛选",
						"aria-expanded": C,
						onClick: () => w(!C),
						children: [/* @__PURE__ */ (0, H.jsx)(e, {
							size: 17,
							"aria-hidden": "true"
						}), C ? "收起" : "筛选"]
					}),
					/* @__PURE__ */ (0, H.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, H.jsx)("input", {
							type: "checkbox",
							checked: !!T,
							onChange: (e) => {
								E(e.target.checked ? "1" : ""), v("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "rank-switch",
				role: "group",
				"aria-label": "排名视图",
				children: [["rank", "value"].map((e) => /* @__PURE__ */ (0, H.jsxs)("button", {
					"aria-pressed": b === e,
					onClick: () => x(e),
					children: [e === "rank" ? n ? "独立研究" : "四榜" : "估值与风格", b === e && /* @__PURE__ */ (0, H.jsxs)("span", { children: [O.length, " 家"] })]
				}, e)), /* @__PURE__ */ (0, H.jsx)("button", {
					className: "rank-reset",
					onClick: () => {
						for (let e of [
							s,
							u,
							g,
							v,
							E
						]) e("");
						f("rank"), r && location.replace(S + "?view=research");
					},
					children: r ? "返回研究榜" : "重置"
				})]
			}),
			(_ || m || T || o) && /* @__PURE__ */ (0, H.jsx)("small", {
				className: "rank-applied",
				children: [
					o,
					_,
					m === "主板" ? "仅主板 · 保留原名次" : m,
					T ? "业绩待验证" : ""
				].filter(Boolean).join(" · ")
			}),
			!O.length && /* @__PURE__ */ (0, H.jsx)("p", { children: "未找到匹配公司，请重置筛选。" })
		] })
	};
}
function Y({ busy: e }) {
	let [t, n] = V.useState();
	V.useEffect(() => {
		if (e) return;
		let t = !0;
		return v("public-research.json").then((e) => e.json()).then((e) => {
			t && n(B(e, M()));
		}).catch(() => {
			t && n(null);
		}), () => {
			t = !1;
		};
	}, [e]), r(!!t);
	let a = (t?.stocks ?? []).map((e) => ({
		...e,
		permission: O(e.symbol)
	})), { choices: o, sort: s, value: c, filters: l } = J(a, !0);
	if (!t) return /* @__PURE__ */ (0, H.jsx)("p", {
		role: "status",
		children: t === void 0 || e ? "正在读取独立研究…" : "独立排名未载入或版本待核，请点「检查更新」重试。"
	});
	let u = c === "value";
	return /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, H.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, H.jsxs)("small", { children: [
					h(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, H.jsxs)("small", { children: [
					"公开存档 · 研究 ",
					t.stamp,
					" · 估值 ",
					t.date
				] })
			]
		}),
		l,
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "ds-section-summary",
			children: ["行业内排名依据业务兑现 30%、增长可见度 25%、利润与收现质量 25%、估值余地 20%。", s === "pe" && "亏损公司排在正市盈率公司之后。"]
		}),
		h(o.map((e) => e.industry)).map((e) => {
			let n = o.filter((t) => t.industry === e).sort((e, t) => R(e, t, s));
			return /* @__PURE__ */ (0, H.jsxs)("section", {
				className: "ds-panel ds-ranking public-ranks",
				children: [
					/* @__PURE__ */ (0, H.jsx)("div", {
						className: "ds-title",
						children: /* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("h2", { children: e }), /* @__PURE__ */ (0, H.jsxs)("small", { children: [n.length, " 家"] })] })
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, H.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: "名次" }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: u ? "滚动 PE / PB" : "独立判断" }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: u ? "投资风格" : "业务环节" })
						]
					}),
					n.map((e) => /* @__PURE__ */ (0, H.jsx)(i, {
						stock: e.symbol,
						name: e.name,
						symbol: e.symbol,
						single: o.length === 1,
						summary: /* @__PURE__ */ (0, H.jsxs)("summary", {
							className: "ds-rankrow",
							children: [
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, H.jsxs)("small", {
									className: "ticker",
									children: [/* @__PURE__ */ (0, H.jsx)("span", { children: e.symbol }), /* @__PURE__ */ (0, H.jsx)("span", { children: e.permission })]
								})] }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: /* @__PURE__ */ (0, H.jsx)("b", { children: e.ind }) }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: u ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
									"PE ",
									e.pe,
									" · PB ",
									e.pb,
									/* @__PURE__ */ (0, H.jsx)("small", {
										className: "mobile-style",
										children: e.style
									})
								] }) : e.thesis }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: u ? /* @__PURE__ */ (0, H.jsx)(d, { value: e.style }) : e.role })
							]
						}),
						children: /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "ds-body",
							children: [
								/* @__PURE__ */ (0, H.jsxs)("b", { children: [
									e.industry,
									" · 独立排名第 ",
									e.ind,
									" 名"
								] }),
								/* @__PURE__ */ (0, H.jsxs)("p", { children: [
									e.role,
									" · ",
									e.style
								] }),
								/* @__PURE__ */ (0, H.jsx)("p", { children: e.thesis }),
								/* @__PURE__ */ (0, H.jsxs)("p", { children: [
									t.date,
									" 估值 · 滚动 PE ",
									e.pe,
									" · PB ",
									e.pb
								] }),
								/* @__PURE__ */ (0, H.jsx)("a", {
									href: e.url,
									target: "_blank",
									rel: "noreferrer",
									children: "查看业务依据 ↗"
								})
							]
						})
					}, e.symbol))
				]
			}, e);
		})
	] });
}
function X({ update: e }) {
	let t = [
		["估值", k(e.nextValuation, "16:30")],
		["排名复核", k(e.nextRank, "10:00")],
		["候选复筛", k(e.nextScreen, "10:00")]
	];
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "rank-schedule",
		children: [/* @__PURE__ */ (0, H.jsxs)("span", { children: [
			/* @__PURE__ */ (0, H.jsx)(L, {
				size: 15,
				"aria-hidden": "true"
			}),
			"下次更新 ",
			/* @__PURE__ */ (0, H.jsx)("span", { children: "· 北京时间" })
		] }), t.map(([e, t]) => /* @__PURE__ */ (0, H.jsxs)("span", { children: [
			e,
			" ",
			/* @__PURE__ */ (0, H.jsx)("time", {
				dateTime: t.stamp,
				children: t.label
			}),
			t.due && /* @__PURE__ */ (0, H.jsx)("em", { children: "待更新" })
		] }, e))]
	});
}
function Z({ change: e }) {
	return e ? /* @__PURE__ */ (0, H.jsxs)("span", {
		className: "rank-delta " + (e.delta > 0 ? "up" : e.delta < 0 ? "down" : "flat"),
		children: [/* @__PURE__ */ (0, H.jsxs)("span", { children: ["上期 ", e.previous] }), /* @__PURE__ */ (0, H.jsx)("em", {
			title: e.label,
			children: e.delta === 0 ? "持平" : (e.delta > 0 ? "↑ " : "↓ ") + Math.abs(e.delta)
		})]
	}) : /* @__PURE__ */ (0, H.jsx)("span", { children: "暂无上期" });
}
function Q({ f: e, change: t, update: n }) {
	return /* @__PURE__ */ (0, H.jsxs)("section", {
		className: "rank-detail",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsxs)("b", { children: [
				"行业综合第 ",
				e.rank,
				" 名"
			] }), t && /* @__PURE__ */ (0, H.jsxs)("span", { children: [
				"上期第 ",
				t.previous,
				" 名 · ",
				t.label
			] })] }),
			t && t.delta !== 0 && /* @__PURE__ */ (0, H.jsx)("p", { children: e.rankReason || "排名变化原因待核。" }),
			/* @__PURE__ */ (0, H.jsxs)("small", { children: [
				t && (n?.previousDate === n?.rankDate ? "同日上一版" : n?.previousDate) + " → ",
				n?.rankDate || e.researchedOn,
				" · ",
				e.score,
				" 分 · ",
				e.sourceCount
			] })
		]
	});
}
function $({ d: e, hub: t }) {
	let a = t.stocks, c = new Set(e.rows.map((e) => e.symbol)), p = t.rankUpdate, m = new Set(e.rows.filter((e) => e.study && !e.study.eligible && e.study.entryHigh == null).map((e) => e.symbol)), _ = o(t);
	r(!0);
	let { choices: v, sort: y, perm: b, value: x, filters: S } = J(a, !1), C = (e) => y === "star" ? e.star ?? 999 : y === "ind" ? e.ind : y === "pen" ? e.pen : e.rank, T = a.filter((e) => e.star != null).length, E = !!p?.previousDate && a.some((e) => I(e, p)), D = x === "value", O = p?.valuationDate || N(a.map((e) => e.date)) || "待核", k = p?.valuationCoverage;
	return /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, H.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, H.jsxs)("small", { children: [
					h(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, H.jsxs)("small", {
					className: "rank-dates",
					children: [
						/* @__PURE__ */ (0, H.jsxs)("span", { children: [
							!p || p.rankDate === t.stamp ? "研究与排名" : "研究",
							" ",
							t.stamp
						] }),
						p && p.rankDate !== t.stamp && /* @__PURE__ */ (0, H.jsxs)("span", { children: ["排名 ", p.rankDate] }),
						/* @__PURE__ */ (0, H.jsxs)("span", { children: [
							"估值 ",
							O,
							k != null && k < a.length && " · 估值已核 " + k + "/" + a.length
						] })
					]
				})
			]
		}),
		p && /* @__PURE__ */ (0, H.jsx)(X, { update: p }),
		S,
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "ds-section-summary rank-note",
			children: [/* @__PURE__ */ (0, H.jsx)("span", { children: E ? "较 " + (p.previousDate === p.rankDate ? "同日上一版" : p.previousDate) + " · 全榜 " + p.updatedCount + " 家综合名次有变化" : "暂无上期排名，首次重排后显示升降" }), /* @__PURE__ */ (0, H.jsx)("span", { children: D ? "取最近 120–750 个正市盈率样本，亏损时不计算分位" : "星球原分 " + T + "/" + a.length + " · 其余按两榜综合，缺分不计零" })]
		}),
		h(v.map((e) => e.industry)).map((r) => {
			let o = a.filter((e) => e.industry === r), h = o.filter((e) => e.star != null).length;
			return /* @__PURE__ */ (0, H.jsxs)("section", {
				className: "ds-panel ds-ranking private-ranks " + (D ? "valuation-view" : "blend-view") + (E ? " with-history" : ""),
				children: [
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("h2", { children: r }), /* @__PURE__ */ (0, H.jsxs)("small", { children: [h ? "星球原分 " + h + " / " + o.length : "无原分 · 采用两榜", !h && y === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, H.jsx)("a", {
							href: g(r, b === "主板" || b === "港股" ? b : /创业/.test(b) ? "创业板" : /科创/.test(b) ? "科创板" : /港股/.test(b) ? "港股" : ""),
							children: "日常跟踪 ↗"
						})]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, H.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, H.jsx)("span", {
								className: "rank-current",
								children: "综合"
							}),
							E && /* @__PURE__ */ (0, H.jsx)("span", {
								className: "rank-history",
								children: "上期 / 升降"
							}),
							D ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
								/* @__PURE__ */ (0, H.jsx)("span", { children: "收盘" }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: "PE / PB" }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: "正 PE 分位" }),
								/* @__PURE__ */ (0, H.jsx)("span", {
									className: "rank-style",
									children: "风格"
								})
							] }) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
								/* @__PURE__ */ (0, H.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: "星球 / 分" }),
								/* @__PURE__ */ (0, H.jsx)("span", {
									className: "rank-style",
									children: "估值"
								})
							] })
						]
					}),
					v.filter((e) => e.industry === r).sort((e, t) => C(e) - C(t) || e.rank - t.rank).map((r) => {
						let o = w(r.pe), h = w(r.pb), g = r.style === "兑现待验证" ? "业绩兑现待验证" : r.style, y = r.valuationStatus === "stale" || r.valuationStatus === "missing" ? r.date ? "上次 " + r.date : "收盘待核" : r.date || "日期待核", b = e.rows.find((e) => e.symbol === r.symbol), x = _?.items[r.symbol], S = I(r, p), C = x && r.newsURL && x.news !== r.newsURL, T = /* @__PURE__ */ (0, H.jsx)(Q, {
							f: r,
							change: S,
							update: p
						}), k = /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
							/* @__PURE__ */ (0, H.jsxs)("b", { children: [
								r.role,
								" · ",
								g
							] }),
							/* @__PURE__ */ (0, H.jsxs)("p", { children: [
								t.stamp,
								" 研究 · ",
								r.thesis
							] }),
							/* @__PURE__ */ (0, H.jsxs)("p", { children: ["星球原表核对　", r.verified] }),
							/* @__PURE__ */ (0, H.jsx)(G, {
								f: r,
								items: a,
								tracked: c,
								excluded: m
							})
						] });
						return /* @__PURE__ */ (0, H.jsxs)(i, {
							stock: r.symbol,
							name: r.name,
							symbol: r.symbol,
							single: v.length === 1,
							summary: /* @__PURE__ */ (0, H.jsxs)("summary", {
								className: "ds-rankrow",
								children: [
									/* @__PURE__ */ (0, H.jsxs)("span", {
										className: "rank-firm",
										children: [
											/* @__PURE__ */ (0, H.jsx)("b", { children: r.name }),
											C && /* @__PURE__ */ (0, H.jsx)("em", {
												className: "change-badge",
												title: "对比本机 " + _?.date + " 版本",
												children: "公告有变"
											}),
											b && n(b) && /* @__PURE__ */ (0, H.jsx)("em", {
												className: "change-badge",
												children: "区间有调整"
											}),
											/* @__PURE__ */ (0, H.jsxs)("small", {
												className: "ticker",
												children: [/* @__PURE__ */ (0, H.jsx)("span", { children: r.symbol }), /* @__PURE__ */ (0, H.jsx)("span", {
													className: /创业|科创/.test(r.permission) ? "restricted" : "",
													children: r.permission
												})]
											}),
											D ? /* @__PURE__ */ (0, H.jsxs)("span", {
												className: "rank-mobile",
												children: [
													"综合第 ",
													r.rank,
													" 名"
												]
											}) : E && /* @__PURE__ */ (0, H.jsx)("span", {
												className: "rank-mobile",
												children: /* @__PURE__ */ (0, H.jsx)(Z, { change: S })
											})
										]
									}),
									/* @__PURE__ */ (0, H.jsxs)("span", {
										className: "rank-current",
										children: [/* @__PURE__ */ (0, H.jsx)("b", { children: r.rank }), /* @__PURE__ */ (0, H.jsxs)("small", { children: [r.score, /* @__PURE__ */ (0, H.jsxs)("span", {
											className: "score-src",
											children: [" · ", r.sourceCount]
										})] })]
									}),
									E && /* @__PURE__ */ (0, H.jsxs)("span", {
										className: "rank-history",
										children: [/* @__PURE__ */ (0, H.jsx)(Z, { change: S }), !!S?.delta && /* @__PURE__ */ (0, H.jsx)("small", {
											title: r.rankReason,
											children: r.rankReason || "原因待核"
										})]
									}),
									D ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
										/* @__PURE__ */ (0, H.jsxs)("span", { children: [r.price ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [r.currency === "HKD" ? "HK$" : "¥", r.price] }) : "待核", /* @__PURE__ */ (0, H.jsx)("small", { children: y })] }),
										/* @__PURE__ */ (0, H.jsxs)("span", { children: [o, /* @__PURE__ */ (0, H.jsx)("small", { children: h })] }),
										/* @__PURE__ */ (0, H.jsxs)("span", { children: [
											r.pct ? r.pct[0] + "%" : "—",
											/* @__PURE__ */ (0, H.jsx)("small", {
												className: "rank-days",
												children: r.pct ? r.pct[1] + " 天" : Number(r.pe) < 0 ? "亏损不计" : "待核"
											}),
											/* @__PURE__ */ (0, H.jsx)("span", {
												className: "rank-mobile",
												children: /* @__PURE__ */ (0, H.jsx)(d, { value: r.style })
											})
										] }),
										/* @__PURE__ */ (0, H.jsx)("span", {
											className: "rank-style",
											children: /* @__PURE__ */ (0, H.jsx)(d, { value: r.style })
										})
									] }) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
										/* @__PURE__ */ (0, H.jsx)("span", { children: r.ind }),
										/* @__PURE__ */ (0, H.jsx)("span", { children: r.pen }),
										/* @__PURE__ */ (0, H.jsxs)("span", { children: [r.star ?? "—", /* @__PURE__ */ (0, H.jsx)("small", { children: r.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, H.jsxs)("span", {
											className: "rank-style",
											children: [o === "—" ? h === "—" ? "估值待核" : "PB " + h : "PE " + o, /* @__PURE__ */ (0, H.jsx)("small", { children: r.date === O ? /* @__PURE__ */ (0, H.jsx)(d, { value: r.style }) : y })]
										})
									] })
								]
							}),
							children: [T, b ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)(u, {
								r: b,
								f: r,
								extra: k
							}), /* @__PURE__ */ (0, H.jsx)(f, {
								r: b,
								d: e
							})] }) : /* @__PURE__ */ (0, H.jsxs)("div", {
								className: "ds-body",
								children: [
									/* @__PURE__ */ (0, H.jsx)(l, {
										code: r.symbol,
										tracked: !1,
										held: !1,
										canCompare: !0
									}),
									k,
									/* @__PURE__ */ (0, H.jsx)(s, { f: r })
								]
							})]
						}, r.symbol);
					})
				]
			}, r);
		})
	] });
}
export { q as default };
