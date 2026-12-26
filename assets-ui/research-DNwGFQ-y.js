import { _ as e, a as t, c as n, d as r, f as i, g as a, h as o, i as s, l as c, m as l, n as u, p as d, r as f, s as p, t as m, u as h } from "./monitor-C0GiSX9E.js";
import { $ as g, Ct as _, E as v, N as y, O as b, P as x, T as S, _ as C, _t as w, ct as T, gt as E, ht as D, lt as O, mt as k, n as A, o as j, q as M, r as N, ut as P, vt as F, xt as I } from "./preferences-CW77rucK.js";
import { i as L } from "./FreshnessPanel-BIfn3752.js";
import { a as R, f as z, o as B, s as V } from "./nav-DSPvGdXN.js";
// src/private-journal.ts
var H = /* @__PURE__ */ _(I());
function U(e, t) {
	return typeof e == "object" && !!e && !Array.isArray(e) && Object.keys(e).length === t.length && t.every((t) => Object.hasOwn(e, t));
}
function W(e) {
	return typeof e == "string" && /^(?!0000)\d{4}-\d\d-\d\d$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
function G(e) {
	if (typeof e != "string" || !/^https:\/\/[^/?#@]+(?:[/?#]|$)/i.test(e) || /[\s\\\x00-\x1f\x7f]/.test(e)) return !1;
	try {
		let t = new URL(e), n = /token|auth|secret|cookie|key|signature|session|ticket/i;
		return t.protocol === "https:" && !t.username && !t.password && /^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z][a-z0-9-]*$/.test(t.hostname) && !/\.(localhost|local)$/.test(t.hostname) && !Array.from(t.searchParams.keys()).some((e) => n.test(e)) && !n.test(decodeURIComponent(t.hash));
	} catch {
		return !1;
	}
}
function K(e) {
	return !U(e, ["text"]) && !U(e, ["text", "href"]) ? !1 : typeof e.text == "string" && e.text.length > 0 && e.text.length <= 4e3 && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(e.text) && (!("href" in e) || G(e.href) && !!e.text.trim());
}
function q(e) {
	if (!U(e, ["title", "parts"]) || typeof e.title != "string" || !e.title.trim() || e.title.length > 140 || /[\x00-\x1f\x7f]/.test(e.title) || !Array.isArray(e.parts) || !e.parts.length || e.parts.length > 100) return !1;
	let t = !1;
	for (let n of e.parts) {
		if (!K(n)) return !1;
		n.text.trim() && (t = !0);
	}
	return t;
}
function J(e, t) {
	if (!U(e, [
		"schema",
		"asOf",
		"revision",
		"source",
		"entries"
	]) || e.schema !== 1 || !W(e.asOf) || !W(t) || e.asOf > t || typeof e.revision != "string" || !/^[a-f0-9]{64}$/.test(e.revision) || typeof e.source != "string" || !/^https:\/\/app\.notion\.com\/p\/[a-f0-9]{32}$/.test(e.source) || !Array.isArray(e.entries) || !e.entries.length || e.entries.length > 32) return null;
	let n = /* @__PURE__ */ new Set();
	for (let t of e.entries) {
		if (!q(t) || n.has(t.title.trim())) return null;
		n.add(t.title.trim());
	}
	return {
		schema: 1,
		asOf: e.asOf,
		revision: e.revision,
		source: e.source,
		entries: e.entries
	};
}
// src/history-report.tsx
var Y = A();
async function X(e) {
	let { history: t } = await S("history.enc", e), n = new DOMParser().parseFromString(t, "text/html"), r = Array.from(n.querySelectorAll("section[id]"), (e) => ({
		title: e.querySelector("h2")?.textContent || "",
		rows: Array.from(e.querySelectorAll("tr"), (e) => Array.from(e.cells, (e) => Array.from(e.childNodes, (e) => e.textContent).join(" ")))
	}));
	if (r.length !== 4 || !r.every((e) => e.rows.length > 1)) throw Error("history");
	return {
		notes: Array.from(n.querySelectorAll("p"), (e) => e.textContent || ""),
		groups: r
	};
}
function Z() {
	let [e, t] = H.useState(), [n, r] = H.useState(!1);
	return H.useEffect(() => {
		let r = M();
		if (!r || !n || e) return;
		let i = !0;
		return X(r).then((e) => {
			i && M() === r && t(e);
		}).catch(() => {
			i && t(null);
		}), () => {
			i = !1;
		};
	}, [n]), M() ? /* @__PURE__ */ (0, Y.jsxs)("details", {
		className: "ds-panel archive-tables",
		onToggle: (e) => r(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, Y.jsx)("summary", { children: "历史四行业排名 · 2026-12-09" }), e === null ? /* @__PURE__ */ (0, Y.jsx)("p", {
			role: "alert",
			children: "历史报告暂时无法读取，请收起后重试。"
		}) : e ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [e.notes.map((e, t) => /* @__PURE__ */ (0, Y.jsx)("p", { children: e }, t)), e.groups.map((e) => /* @__PURE__ */ (0, Y.jsxs)("div", { children: [/* @__PURE__ */ (0, Y.jsx)("h3", { children: e.title }), /* @__PURE__ */ (0, Y.jsx)("div", {
			className: "ds-over",
			children: /* @__PURE__ */ (0, Y.jsxs)("table", { children: [/* @__PURE__ */ (0, Y.jsx)("thead", { children: /* @__PURE__ */ (0, Y.jsx)("tr", { children: e.rows[0].map((e, t) => /* @__PURE__ */ (0, Y.jsx)("th", { children: e }, t)) }) }), /* @__PURE__ */ (0, Y.jsx)("tbody", { children: e.rows.slice(1).map((e, t) => /* @__PURE__ */ (0, Y.jsx)("tr", { children: e.map((e, t) => /* @__PURE__ */ (0, Y.jsx)("td", { children: e }, t)) }, t)) })] })
		})] }, e.title))] }) : /* @__PURE__ */ (0, Y.jsx)("p", { children: "读取中…" })]
	}) : null;
}
// src/research.tsx
function ee({ f: e, items: t, tracked: n, excluded: r }) {
	let i = w(e.alt, r);
	if (i) return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, Y.jsx)(m, { name: i }), /* @__PURE__ */ (0, Y.jsx)("small", { children: "按本期综合排名顺延，仅供研究。日常跟踪名单单独确认。" })]
	});
	if (e.permission === "主板") return null;
	let a = O(e, t).filter((e) => !r.has(e.symbol)), o = a[0];
	return o ? /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, Y.jsxs)("a", {
					href: C + "?view=research&q=" + o.symbol,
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
			/* @__PURE__ */ (0, Y.jsx)("small", { children: n.has(o.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			a.length > 1 && /* @__PURE__ */ (0, Y.jsxs)("details", { children: [/* @__PURE__ */ (0, Y.jsx)("summary", { children: "按综合排名查看其余候补" }), a.filter((e) => e !== o).map((e) => /* @__PURE__ */ (0, Y.jsxs)("p", { children: [
				/* @__PURE__ */ (0, Y.jsxs)("a", {
					href: C + "?view=research&q=" + e.symbol,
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
	}) : /* @__PURE__ */ (0, Y.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function te({ record: e }) {
	let t = J(e, j());
	if (!t) return null;
	let n = t.entries[0];
	return /* @__PURE__ */ (0, Y.jsxs)("details", {
		className: "ds-panel private-journal",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("summary", { children: [/* @__PURE__ */ (0, Y.jsxs)("span", {
				className: "journal-lead",
				children: [
					/* @__PURE__ */ (0, Y.jsxs)("span", {
						className: "journal-meta",
						children: [/* @__PURE__ */ (0, Y.jsxs)("b", { children: [/* @__PURE__ */ (0, Y.jsx)(z, {
							size: 15,
							"aria-hidden": "true"
						}), "私人分析"] }), /* @__PURE__ */ (0, Y.jsxs)("time", {
							dateTime: t.asOf,
							children: [t.asOf, " 记录"]
						})]
					}),
					/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "journal-headline",
						children: n.title
					}),
					/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "journal-preview",
						children: n.parts.map((e) => e.text).join("")
					})
				]
			}), /* @__PURE__ */ (0, Y.jsx)(F, {
				size: 17,
				"aria-hidden": "true"
			})] }),
			t.entries.map((e) => /* @__PURE__ */ (0, Y.jsxs)("article", { children: [/* @__PURE__ */ (0, Y.jsx)("h3", { children: e.title }), /* @__PURE__ */ (0, Y.jsx)("p", { children: e.parts.map((e, t) => e.href ? /* @__PURE__ */ (0, Y.jsx)("a", {
				href: e.href,
				target: "_blank",
				rel: "noopener noreferrer",
				referrerPolicy: "no-referrer",
				children: e.text
			}, t) : e.text) })] }, e.title)),
			/* @__PURE__ */ (0, Y.jsx)("footer", { children: /* @__PURE__ */ (0, Y.jsx)("a", {
				className: "journal-source",
				href: t.source,
				target: "_blank",
				rel: "noopener noreferrer",
				referrerPolicy: "no-referrer",
				children: "查看 Notion 原文 ↗"
			}) })
		]
	});
}
function ne({ busy: e }) {
	let t = y(e), [n, r] = H.useState(""), i = t?.sections.find((e) => e.key === n) ?? t?.sections[0], a = j(), o = !!t?.validThrough && t.validThrough < a;
	return /* @__PURE__ */ (0, Y.jsxs)("details", {
		className: "ds-panel research-summary",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("summary", { children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "outlook-lead",
				children: [/* @__PURE__ */ (0, Y.jsxs)("div", { children: [/* @__PURE__ */ (0, Y.jsx)("b", { children: t?.state === "matched" ? "市场判断与私人补充" : "公开市场判断" }), t && /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsxs)("time", {
					dateTime: t.date,
					children: [t.date, " 更新"]
				}), /* @__PURE__ */ (0, Y.jsx)("small", {
					className: o ? "due" : "",
					children: T(t.validThrough, a)
				})] })] }), t ? /* @__PURE__ */ (0, Y.jsx)("p", { children: o ? "上期观点已到期。展开可查当时的公开稿和来源。" : t.summary }) : /* @__PURE__ */ (0, Y.jsx)("p", {
					role: "status",
					children: t === void 0 ? "正在读取市场观点…" : "市场观点未载入，请点「检查更新」重试。"
				})]
			}), /* @__PURE__ */ (0, Y.jsx)(F, {
				size: 17,
				"aria-hidden": "true"
			})] }),
			t && /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
				o && /* @__PURE__ */ (0, Y.jsxs)("p", { children: [/* @__PURE__ */ (0, Y.jsx)("b", { children: "上期判断　" }), t.summary] }),
				t.state === "unverified" && /* @__PURE__ */ (0, Y.jsx)("p", {
					role: "status",
					children: "私人补充版本待核，仅显示公开稿。"
				}),
				t.state === "expired" && /* @__PURE__ */ (0, Y.jsx)("p", {
					role: "status",
					children: "本期已到期，仅回看公开稿。"
				}),
				t.impact && /* @__PURE__ */ (0, Y.jsxs)("p", {
					className: "outlook-impact",
					children: [
						t.impact,
						" ",
						/* @__PURE__ */ (0, Y.jsx)("small", { children: t.privateImpact ? "仅解锁后可见" : "本站公开可见" })
					]
				}),
				i && /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
					/* @__PURE__ */ (0, Y.jsx)("div", {
						className: "outlook-switch",
						role: "group",
						"aria-label": "市场研究分类",
						children: t.sections.map((e) => /* @__PURE__ */ (0, Y.jsx)("button", {
							type: "button",
							"aria-pressed": i.key === e.key,
							"aria-controls": "outlook-cards",
							onClick: () => r(e.key),
							children: e.key === "changes" && o ? "当期变化" : e.title
						}, e.key))
					}),
					/* @__PURE__ */ (0, Y.jsx)("small", { children: "以下标记说明谁能看本站摘要。查看原文可能需要登录来源网站。" }),
					/* @__PURE__ */ (0, Y.jsx)("div", {
						id: "outlook-cards",
						className: "outlook-cards",
						children: i.items.map((e, t) => /* @__PURE__ */ (0, Y.jsxs)("article", { children: [
							/* @__PURE__ */ (0, Y.jsxs)("header", { children: [/* @__PURE__ */ (0, Y.jsx)("b", { children: e.title }), e.label && /* @__PURE__ */ (0, Y.jsx)("small", { children: e.label })] }),
							/* @__PURE__ */ (0, Y.jsx)("p", { children: e.detail }),
							/* @__PURE__ */ (0, Y.jsxs)("footer", { children: [
								/* @__PURE__ */ (0, Y.jsx)("span", { children: e.restricted ? "仅解锁后可见" : "本站公开可见" }),
								e.date ? /* @__PURE__ */ (0, Y.jsx)("time", {
									dateTime: e.date,
									children: e.date
								}) : /* @__PURE__ */ (0, Y.jsx)("span", { children: "原文日期待核" }),
								/* @__PURE__ */ (0, Y.jsx)("span", {
									className: e.validThrough && e.validThrough < a ? "due" : "",
									children: e.historical ? "仅作历史对照" + (e.validThrough ? " · 截止 " + e.validThrough : "") : e.validThrough ? "有效至 " + e.validThrough + (e.validThrough < a ? " · 已到期，仅作历史对照" : e.validThrough === a ? " · 今日复核" : "") : "期限待核"
								}),
								e.source ? /* @__PURE__ */ (0, Y.jsxs)("a", {
									target: "_blank",
									rel: "noreferrer",
									href: e.source,
									"aria-label": e.title + " · 查看来源",
									children: [
										"来源 · ",
										new URL(e.source).hostname,
										" ↗"
									]
								}) : /* @__PURE__ */ (0, Y.jsx)("span", { children: "来源待补" })
							] })
						] }, t))
					})
				] })
			] }),
			t?.source && /* @__PURE__ */ (0, Y.jsxs)("footer", {
				className: "outlook-links",
				children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: t.privateSource ? "仅解锁后可见" : "本站公开可见" }), /* @__PURE__ */ (0, Y.jsxs)("a", {
					href: t.source,
					target: "_blank",
					rel: "noreferrer",
					children: [t.sourceLabel || "相关资料", " ↗"]
				})]
			})
		]
	});
}
function re({ d: e }) {
	let n = M() ? e.hub : void 0;
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
		/* @__PURE__ */ (0, Y.jsx)(t, {
			d: e,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		n && /* @__PURE__ */ (0, Y.jsx)(te, { record: n.privateJournal }),
		/* @__PURE__ */ (0, Y.jsx)(ne, { busy: e.busy }),
		n ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(Z, {}), /* @__PURE__ */ (0, Y.jsx)(se, {
			d: e,
			hub: n
		})] }) : /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [!e.busy && M() && /* @__PURE__ */ (0, Y.jsx)("p", {
			className: "ds-alert",
			children: "完整研究版本待核，当前显示独立排名。请检查更新。"
		}), /* @__PURE__ */ (0, Y.jsx)(ie, { busy: e.busy })] })
	] });
}
function Q(t, n) {
	let r = N.has("q") || N.has("sector"), i = (e, t = "") => r ? N.get(e) || t : null, [o, s] = x("rq", "", i("q")), [l, u] = x("sector", "", i("sector")), [d, f] = x("kind", "rank", i("order", "rank")), [m, g] = x("rp", "", i("market")), [_, v] = x("rs", "", i("style")), [y, b] = x("rankView", "rank"), [S, w] = H.useState(!1), [T, E] = x("rpending", "", i("verify")), D = t.filter((e) => e.style !== "兑现待验证").map((e) => e.style), O = B(t, {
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
		value: y,
		filters: /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, Y.jsx)(p, {
						name: "行业",
						v: l,
						change: u,
						options: c("全部行业", t.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, Y.jsx)("div", {
						className: "ds-tabs",
						role: "group",
						"aria-label": "按行业筛选",
						children: h(t.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, Y.jsx)("button", {
							type: "button",
							"aria-pressed": l === e,
							onClick: () => u(l === e ? "" : e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, Y.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": m === "主板",
						onClick: () => g(m === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, Y.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "ds-controls research-tools " + (S ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, Y.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, Y.jsx)("select", {
						value: A,
						onChange: (e) => {
							f(e.target.value), n && b(e.target.value === "rank" ? "rank" : "value");
						},
						children: n ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
							/* @__PURE__ */ (0, Y.jsx)("option", {
								value: "rank",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, Y.jsx)("option", {
								value: "pe",
								children: "PE 从低到高"
							}),
							/* @__PURE__ */ (0, Y.jsx)("option", {
								value: "pb",
								children: "PB 从低到高"
							})
						] }) : /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
							/* @__PURE__ */ (0, Y.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, Y.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, Y.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, Y.jsx)("option", {
								value: "star",
								disabled: !k,
								children: k ? "星球评分" : "星球暂无原分"
							})
						] })
					})] }),
					/* @__PURE__ */ (0, Y.jsx)(p, {
						name: "市场",
						v: m,
						change: g,
						options: c("全部市场", t.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, Y.jsx)(p, {
						name: "投资风格",
						v: _,
						change: (e) => {
							v(e), e && E("");
						},
						options: c("全部风格", D)
					}),
					/* @__PURE__ */ (0, Y.jsxs)("label", {
						className: "rank-search",
						children: [
							"搜索",
							/* @__PURE__ */ (0, Y.jsx)(a, {
								size: 16,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, Y.jsx)("input", {
								type: "search",
								placeholder: "名称、代码或业务",
								value: o,
								onChange: (e) => s(e.target.value)
							})
						]
					}),
					/* @__PURE__ */ (0, Y.jsxs)("button", {
						className: "rank-more",
						"aria-label": S ? "收起筛选" : "更多筛选",
						"aria-expanded": S,
						onClick: () => w(!S),
						children: [/* @__PURE__ */ (0, Y.jsx)(e, {
							size: 17,
							"aria-hidden": "true"
						}), S ? "收起" : "筛选"]
					}),
					/* @__PURE__ */ (0, Y.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, Y.jsx)("input", {
							type: "checkbox",
							checked: !!T,
							onChange: (e) => {
								E(e.target.checked ? "1" : ""), v("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "rank-switch",
				role: "group",
				"aria-label": "排名视图",
				children: [["rank", "value"].map((e) => /* @__PURE__ */ (0, Y.jsxs)("button", {
					"aria-pressed": y === e,
					onClick: () => b(e),
					children: [e === "rank" ? n ? "独立研究" : "四榜" : "估值与风格", y === e && /* @__PURE__ */ (0, Y.jsxs)("span", { children: [O.length, " 家"] })]
				}, e)), /* @__PURE__ */ (0, Y.jsx)("button", {
					className: "rank-reset",
					onClick: () => {
						for (let e of [
							s,
							u,
							g,
							v,
							E
						]) e("");
						f("rank"), r && location.replace(C + "?view=research");
					},
					children: r ? "返回研究榜" : "重置"
				})]
			}),
			(_ || m || T || o) && /* @__PURE__ */ (0, Y.jsx)("small", {
				className: "rank-applied",
				children: [
					o,
					_,
					m === "主板" ? "仅主板 · 保留原名次" : m,
					T ? "业绩待验证" : ""
				].filter(Boolean).join(" · ")
			}),
			!O.length && /* @__PURE__ */ (0, Y.jsx)("p", { children: "未找到匹配公司，请重置筛选。" })
		] })
	};
}
function ie({ busy: e }) {
	let [t, n] = H.useState();
	H.useEffect(() => {
		if (e) return;
		let t = !0;
		return b("public-research.json").then((e) => e.json()).then((e) => {
			t && n(V(e, j()));
		}).catch(() => {
			t && n(null);
		}), () => {
			t = !1;
		};
	}, [e]), r(!!t);
	let a = (t?.stocks ?? []).map((e) => ({
		...e,
		permission: P(e.symbol)
	})), { choices: o, sort: s, value: c, filters: l } = Q(a, !0);
	if (!t) return /* @__PURE__ */ (0, Y.jsx)("p", {
		role: "status",
		children: t === void 0 || e ? "正在读取独立研究…" : "独立排名未载入或版本待核，请点「检查更新」重试。"
	});
	let u = c === "value";
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
		/* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, Y.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, Y.jsxs)("small", { children: [
					h(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, Y.jsxs)("small", { children: [
					"公开存档 · 研究 ",
					t.stamp,
					" · 估值 ",
					t.date
				] })
			]
		}),
		l,
		/* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "ds-section-summary",
			children: ["行业内排名依据业务兑现 30%、增长可见度 25%、利润与收现质量 25%、估值余地 20%。", s === "pe" && "亏损公司排在正市盈率公司之后。"]
		}),
		h(o.map((e) => e.industry)).map((e) => {
			let n = o.filter((t) => t.industry === e).sort((e, t) => R(e, t, s));
			return /* @__PURE__ */ (0, Y.jsxs)("section", {
				className: "ds-panel ds-ranking public-ranks",
				children: [
					/* @__PURE__ */ (0, Y.jsx)("div", {
						className: "ds-title",
						children: /* @__PURE__ */ (0, Y.jsxs)("div", { children: [/* @__PURE__ */ (0, Y.jsx)("h2", { children: e }), /* @__PURE__ */ (0, Y.jsxs)("small", { children: [n.length, " 家"] })] })
					}),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, Y.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, Y.jsx)("span", { children: "名次" }),
							/* @__PURE__ */ (0, Y.jsx)("span", { children: u ? "滚动 PE / PB" : "独立判断" }),
							/* @__PURE__ */ (0, Y.jsx)("span", { children: u ? "投资风格" : "业务环节" })
						]
					}),
					n.map((e) => /* @__PURE__ */ (0, Y.jsx)(i, {
						stock: e.symbol,
						name: e.name,
						symbol: e.symbol,
						single: o.length === 1,
						summary: /* @__PURE__ */ (0, Y.jsxs)("summary", {
							className: "ds-rankrow",
							children: [
								/* @__PURE__ */ (0, Y.jsxs)("span", { children: [/* @__PURE__ */ (0, Y.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, Y.jsxs)("small", {
									className: "ticker",
									children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: e.symbol }), /* @__PURE__ */ (0, Y.jsx)("span", { children: e.permission })]
								})] }),
								/* @__PURE__ */ (0, Y.jsx)("span", { children: /* @__PURE__ */ (0, Y.jsx)("b", { children: e.ind }) }),
								/* @__PURE__ */ (0, Y.jsx)("span", { children: u ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
									"PE ",
									e.pe,
									" · PB ",
									e.pb,
									/* @__PURE__ */ (0, Y.jsx)("small", {
										className: "mobile-style",
										children: e.style
									})
								] }) : e.thesis }),
								/* @__PURE__ */ (0, Y.jsx)("span", { children: u ? /* @__PURE__ */ (0, Y.jsx)(d, { value: e.style }) : e.role })
							]
						}),
						children: /* @__PURE__ */ (0, Y.jsxs)("div", {
							className: "ds-body",
							children: [
								/* @__PURE__ */ (0, Y.jsxs)("b", { children: [
									e.industry,
									" · 独立排名第 ",
									e.ind,
									" 名"
								] }),
								/* @__PURE__ */ (0, Y.jsxs)("p", { children: [
									e.role,
									" · ",
									e.style
								] }),
								/* @__PURE__ */ (0, Y.jsx)("p", { children: e.thesis }),
								/* @__PURE__ */ (0, Y.jsxs)("p", { children: [
									t.date,
									" 估值 · 滚动 PE ",
									e.pe,
									" · PB ",
									e.pb
								] }),
								/* @__PURE__ */ (0, Y.jsx)("a", {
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
function ae({ update: e }) {
	let t = [
		["估值", D(e.nextValuation, "16:30")],
		["排名复核", D(e.nextRank, "10:00")],
		["候选复筛", D(e.nextScreen, "10:00")]
	];
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "rank-schedule",
		children: [/* @__PURE__ */ (0, Y.jsxs)("span", { children: [
			/* @__PURE__ */ (0, Y.jsx)(L, {
				size: 15,
				"aria-hidden": "true"
			}),
			"下次更新 ",
			/* @__PURE__ */ (0, Y.jsx)("span", { children: "· 北京时间" })
		] }), t.map(([e, t]) => /* @__PURE__ */ (0, Y.jsxs)("span", { children: [
			e,
			" ",
			/* @__PURE__ */ (0, Y.jsx)("time", {
				dateTime: t.stamp,
				children: t.label
			}),
			t.due && /* @__PURE__ */ (0, Y.jsx)("em", { children: "待更新" })
		] }, e))]
	});
}
function $({ change: e }) {
	return e ? /* @__PURE__ */ (0, Y.jsxs)("span", {
		className: "rank-delta " + (e.delta > 0 ? "up" : e.delta < 0 ? "down" : "flat"),
		children: [/* @__PURE__ */ (0, Y.jsxs)("span", { children: ["上期 ", e.previous] }), /* @__PURE__ */ (0, Y.jsx)("em", {
			title: e.label,
			children: e.delta === 0 ? "持平" : (e.delta > 0 ? "↑ " : "↓ ") + Math.abs(e.delta)
		})]
	}) : /* @__PURE__ */ (0, Y.jsx)("span", { children: "暂无上期" });
}
function oe({ f: e, change: t, update: n }) {
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: "rank-detail",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("div", { children: [/* @__PURE__ */ (0, Y.jsxs)("b", { children: [
				"行业综合第 ",
				e.rank,
				" 名"
			] }), t && /* @__PURE__ */ (0, Y.jsxs)("span", { children: [
				"上期第 ",
				t.previous,
				" 名 · ",
				t.label
			] })] }),
			t && t.delta !== 0 && /* @__PURE__ */ (0, Y.jsx)("p", { children: e.rankReason || "排名变化原因待核。" }),
			/* @__PURE__ */ (0, Y.jsxs)("small", { children: [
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
function se({ d: e, hub: t }) {
	let a = t.stocks, c = new Set(e.rows.map((e) => e.symbol)), p = t.rankUpdate, m = new Set(e.rows.filter((e) => e.study && !e.study.eligible && e.study.entryHigh == null).map((e) => e.symbol)), _ = o(t);
	r(!0);
	let { choices: y, sort: b, perm: x, value: S, filters: C } = Q(a, !1), w = (e) => b === "star" ? e.star ?? 999 : b === "ind" ? e.ind : b === "pen" ? e.pen : e.rank, T = a.filter((e) => e.star != null).length, D = !!p?.previousDate && a.some((e) => E(e, p)), O = S === "value", A = p?.valuationDate || g(a.map((e) => e.date)) || "待核", j = p?.valuationCoverage;
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
		/* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, Y.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, Y.jsxs)("small", { children: [
					h(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, Y.jsxs)("small", {
					className: "rank-dates",
					children: [
						/* @__PURE__ */ (0, Y.jsxs)("span", { children: [
							!p || p.rankDate === t.stamp ? "研究与排名" : "研究",
							" ",
							t.stamp
						] }),
						p && p.rankDate !== t.stamp && /* @__PURE__ */ (0, Y.jsxs)("span", { children: ["排名 ", p.rankDate] }),
						/* @__PURE__ */ (0, Y.jsxs)("span", { children: [
							"估值 ",
							A,
							j != null && j < a.length && " · 估值已核 " + j + "/" + a.length
						] })
					]
				})
			]
		}),
		p && /* @__PURE__ */ (0, Y.jsx)(ae, { update: p }),
		C,
		/* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "ds-section-summary rank-note",
			children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: D ? "较 " + (p.previousDate === p.rankDate ? "同日上一版" : p.previousDate) + " · 全榜 " + p.updatedCount + " 家综合名次有变化" : "暂无上期排名，首次重排后显示升降" }), /* @__PURE__ */ (0, Y.jsx)("span", { children: O ? "取最近 120–750 个正市盈率样本，亏损时不计算分位" : "星球原分 " + T + "/" + a.length + " · 其余按两榜综合，缺分不计零" })]
		}),
		h(y.map((e) => e.industry)).map((r) => {
			let o = a.filter((e) => e.industry === r), h = o.filter((e) => e.star != null).length;
			return /* @__PURE__ */ (0, Y.jsxs)("section", {
				className: "ds-panel ds-ranking private-ranks " + (O ? "valuation-view" : "blend-view") + (D ? " with-history" : ""),
				children: [
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, Y.jsxs)("div", { children: [/* @__PURE__ */ (0, Y.jsx)("h2", { children: r }), /* @__PURE__ */ (0, Y.jsxs)("small", { children: [h ? "星球原分 " + h + " / " + o.length : "无原分 · 采用两榜", !h && b === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, Y.jsx)("a", {
							href: v(r, x === "主板" || x === "港股" ? x : /创业/.test(x) ? "创业板" : /科创/.test(x) ? "科创板" : /港股/.test(x) ? "港股" : ""),
							children: "日常跟踪 ↗"
						})]
					}),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, Y.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, Y.jsx)("span", {
								className: "rank-current",
								children: "综合"
							}),
							D && /* @__PURE__ */ (0, Y.jsx)("span", {
								className: "rank-history",
								children: "上期 / 升降"
							}),
							O ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
								/* @__PURE__ */ (0, Y.jsx)("span", { children: "收盘" }),
								/* @__PURE__ */ (0, Y.jsx)("span", { children: "PE / PB" }),
								/* @__PURE__ */ (0, Y.jsx)("span", { children: "正 PE 分位" }),
								/* @__PURE__ */ (0, Y.jsx)("span", {
									className: "rank-style",
									children: "风格"
								})
							] }) : /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
								/* @__PURE__ */ (0, Y.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, Y.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, Y.jsx)("span", { children: "星球 / 分" }),
								/* @__PURE__ */ (0, Y.jsx)("span", {
									className: "rank-style",
									children: "估值"
								})
							] })
						]
					}),
					y.filter((e) => e.industry === r).sort((e, t) => w(e) - w(t) || e.rank - t.rank).map((r) => {
						let o = k(r.pe), h = k(r.pb), g = r.style === "兑现待验证" ? "业绩兑现待验证" : r.style, v = r.valuationStatus === "stale" || r.valuationStatus === "missing" ? r.date ? "上次 " + r.date : "收盘待核" : r.date || "日期待核", b = e.rows.find((e) => e.symbol === r.symbol), x = _?.items[r.symbol], S = E(r, p), C = x && r.newsURL && x.news !== r.newsURL, w = /* @__PURE__ */ (0, Y.jsx)(oe, {
							f: r,
							change: S,
							update: p
						}), T = /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
							/* @__PURE__ */ (0, Y.jsxs)("b", { children: [
								r.role,
								" · ",
								g
							] }),
							/* @__PURE__ */ (0, Y.jsxs)("p", { children: [
								t.stamp,
								" 研究 · ",
								r.thesis
							] }),
							/* @__PURE__ */ (0, Y.jsxs)("p", { children: ["星球原表核对　", r.verified] }),
							/* @__PURE__ */ (0, Y.jsx)(ee, {
								f: r,
								items: a,
								tracked: c,
								excluded: m
							})
						] });
						return /* @__PURE__ */ (0, Y.jsxs)(i, {
							stock: r.symbol,
							name: r.name,
							symbol: r.symbol,
							single: y.length === 1,
							summary: /* @__PURE__ */ (0, Y.jsxs)("summary", {
								className: "ds-rankrow",
								children: [
									/* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "rank-firm",
										children: [
											/* @__PURE__ */ (0, Y.jsx)("b", { children: r.name }),
											C && /* @__PURE__ */ (0, Y.jsx)("em", {
												className: "change-badge",
												title: "对比本机 " + _?.date + " 版本",
												children: "公告有变"
											}),
											b && n(b) && /* @__PURE__ */ (0, Y.jsx)("em", {
												className: "change-badge",
												children: "区间有调整"
											}),
											/* @__PURE__ */ (0, Y.jsxs)("small", {
												className: "ticker",
												children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: r.symbol }), /* @__PURE__ */ (0, Y.jsx)("span", {
													className: /创业|科创/.test(r.permission) ? "restricted" : "",
													children: r.permission
												})]
											}),
											O ? /* @__PURE__ */ (0, Y.jsxs)("span", {
												className: "rank-mobile",
												children: [
													"综合第 ",
													r.rank,
													" 名"
												]
											}) : D && /* @__PURE__ */ (0, Y.jsx)("span", {
												className: "rank-mobile",
												children: /* @__PURE__ */ (0, Y.jsx)($, { change: S })
											})
										]
									}),
									/* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "rank-current",
										children: [/* @__PURE__ */ (0, Y.jsx)("b", { children: r.rank }), /* @__PURE__ */ (0, Y.jsxs)("small", { children: [r.score, /* @__PURE__ */ (0, Y.jsxs)("span", {
											className: "score-src",
											children: [" · ", r.sourceCount]
										})] })]
									}),
									D && /* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "rank-history",
										children: [/* @__PURE__ */ (0, Y.jsx)($, { change: S }), !!S?.delta && /* @__PURE__ */ (0, Y.jsx)("small", {
											title: r.rankReason,
											children: r.rankReason || "原因待核"
										})]
									}),
									O ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
										/* @__PURE__ */ (0, Y.jsxs)("span", { children: [r.price ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [r.currency === "HKD" ? "HK$" : "¥", r.price] }) : "待核", /* @__PURE__ */ (0, Y.jsx)("small", { children: v })] }),
										/* @__PURE__ */ (0, Y.jsxs)("span", { children: [o, /* @__PURE__ */ (0, Y.jsx)("small", { children: h })] }),
										/* @__PURE__ */ (0, Y.jsxs)("span", { children: [
											r.pct ? r.pct[0] + "%" : "—",
											/* @__PURE__ */ (0, Y.jsx)("small", {
												className: "rank-days",
												children: r.pct ? r.pct[1] + " 天" : Number(r.pe) < 0 ? "亏损不计" : "待核"
											}),
											/* @__PURE__ */ (0, Y.jsx)("span", {
												className: "rank-mobile",
												children: /* @__PURE__ */ (0, Y.jsx)(d, { value: r.style })
											})
										] }),
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "rank-style",
											children: /* @__PURE__ */ (0, Y.jsx)(d, { value: r.style })
										})
									] }) : /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
										/* @__PURE__ */ (0, Y.jsx)("span", { children: r.ind }),
										/* @__PURE__ */ (0, Y.jsx)("span", { children: r.pen }),
										/* @__PURE__ */ (0, Y.jsxs)("span", { children: [r.star ?? "—", /* @__PURE__ */ (0, Y.jsx)("small", { children: r.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, Y.jsxs)("span", {
											className: "rank-style",
											children: [o === "—" ? h === "—" ? "估值待核" : "PB " + h : "PE " + o, /* @__PURE__ */ (0, Y.jsx)("small", { children: r.date === A ? /* @__PURE__ */ (0, Y.jsx)(d, { value: r.style }) : v })]
										})
									] })
								]
							}),
							children: [w, b ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(u, {
								r: b,
								f: r,
								extra: T
							}), /* @__PURE__ */ (0, Y.jsx)(f, {
								r: b,
								d: e
							})] }) : /* @__PURE__ */ (0, Y.jsxs)("div", {
								className: "ds-body",
								children: [
									/* @__PURE__ */ (0, Y.jsx)(l, {
										code: r.symbol,
										tracked: !1,
										held: !1,
										canCompare: !0
									}),
									T,
									/* @__PURE__ */ (0, Y.jsx)(s, { f: r })
								]
							})]
						}, r.symbol);
					})
				]
			}, r);
		})
	] });
}
export { re as default };
