import { a as e, c as t, d as n, f as r, g as i, h as a, i as o, l as s, m as c, n as l, p as u, r as d, s as f, t as p, u as m } from "./monitor-Dxi5lFoU.js";
import { A as h, Ct as g, D as _, F as v, I as y, O as b, Tt as x, Y as S, _t as C, a as w, bt as T, c as E, dt as D, ft as O, gt as k, i as A, tt as j, ut as M, vt as N, y as P, yt as F } from "./preferences-B4FqKhuO.js";
import { i as I } from "./FreshnessPanel-B8kilcjI.js";
import { a as L, f as ee, m as te, o as R, p as z, s as B } from "./nav-ANlQcDk6.js";
// src/private-journal.ts
var V = /* @__PURE__ */ x(g());
function H(e, t) {
	return typeof e == "object" && !!e && !Array.isArray(e) && Object.keys(e).length === t.length && t.every((t) => Object.hasOwn(e, t));
}
function U(e) {
	return typeof e == "string" && /^(?!0000)\d{4}-\d\d-\d\d$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
function W(e) {
	if (typeof e != "string" || !/^https:\/\/[^/?#@]+(?:[/?#]|$)/i.test(e) || /[\s\\\x00-\x1f\x7f]/.test(e)) return !1;
	try {
		let t = new URL(e), n = /token|auth|secret|cookie|key|signature|session|ticket/i;
		return t.protocol === "https:" && !t.username && !t.password && /^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z][a-z0-9-]*$/.test(t.hostname) && !/\.(localhost|local)$/.test(t.hostname) && !Array.from(t.searchParams.keys()).some((e) => n.test(e)) && !n.test(decodeURIComponent(t.hash));
	} catch {
		return !1;
	}
}
function G(e) {
	return !H(e, ["text"]) && !H(e, ["text", "href"]) ? !1 : typeof e.text == "string" && e.text.length > 0 && e.text.length <= 4e3 && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(e.text) && (!("href" in e) || W(e.href) && !!e.text.trim());
}
function K(e) {
	if (!H(e, ["title", "parts"]) || typeof e.title != "string" || !e.title.trim() || e.title.length > 140 || /[\x00-\x1f\x7f]/.test(e.title) || !Array.isArray(e.parts) || !e.parts.length || e.parts.length > 100) return !1;
	let t = !1;
	for (let n of e.parts) {
		if (!G(n)) return !1;
		n.text.trim() && (t = !0);
	}
	return t;
}
function q(e, t) {
	if (!H(e, [
		"schema",
		"asOf",
		"revision",
		"source",
		"entries"
	]) || e.schema !== 1 || !U(e.asOf) || !U(t) || e.asOf > t || typeof e.revision != "string" || !/^[a-f0-9]{64}$/.test(e.revision) || typeof e.source != "string" || !/^https:\/\/app\.notion\.com\/p\/[a-f0-9]{32}$/.test(e.source) || !Array.isArray(e.entries) || !e.entries.length || e.entries.length > 32) return null;
	let n = /* @__PURE__ */ new Set();
	for (let t of e.entries) {
		if (!K(t) || n.has(t.title.trim())) return null;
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
var J = A();
async function Y(e) {
	let { history: t } = await _("history.enc", e), n = new DOMParser().parseFromString(t, "text/html"), r = Array.from(n.querySelectorAll("section[id]"), (e) => ({
		title: e.querySelector("h2")?.textContent || "",
		rows: Array.from(e.querySelectorAll("tr"), (e) => Array.from(e.cells, (e) => Array.from(e.childNodes, (e) => e.textContent).join(" ")))
	}));
	if (r.length !== 4 || !r.every((e) => e.rows.length > 1)) throw Error("history");
	return {
		notes: Array.from(n.querySelectorAll("p"), (e) => e.textContent || ""),
		groups: r
	};
}
function X() {
	let [e, t] = V.useState(), [n, r] = V.useState(!1);
	return V.useEffect(() => {
		let r = S();
		if (!r || !n || e) return;
		let i = !0;
		return Y(r).then((e) => {
			i && S() === r && t(e);
		}).catch(() => {
			i && t(null);
		}), () => {
			i = !1;
		};
	}, [n]), S() ? /* @__PURE__ */ (0, J.jsxs)("details", {
		className: "ds-panel archive-tables",
		onToggle: (e) => r(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, J.jsxs)("summary", { children: [
			/* @__PURE__ */ (0, J.jsx)(z, {
				size: 16,
				"aria-hidden": "true"
			}),
			"历史四行业排名 ",
			/* @__PURE__ */ (0, J.jsx)("time", { children: "2026-12-09" }),
			/* @__PURE__ */ (0, J.jsx)(T, {
				size: 16,
				"aria-hidden": "true"
			})
		] }), e === null ? /* @__PURE__ */ (0, J.jsx)("p", {
			role: "alert",
			children: "历史报告暂时无法读取，请收起后重试。"
		}) : e ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [e.notes.map((e, t) => /* @__PURE__ */ (0, J.jsx)("p", { children: e }, t)), e.groups.map((e) => /* @__PURE__ */ (0, J.jsxs)("div", { children: [/* @__PURE__ */ (0, J.jsx)("h3", { children: e.title }), /* @__PURE__ */ (0, J.jsx)("div", {
			className: "ds-over",
			role: "region",
			tabIndex: 0,
			"aria-label": e.title + "，可横向滚动",
			children: /* @__PURE__ */ (0, J.jsxs)("table", { children: [/* @__PURE__ */ (0, J.jsx)("thead", { children: /* @__PURE__ */ (0, J.jsx)("tr", { children: e.rows[0].map((e, t) => /* @__PURE__ */ (0, J.jsx)("th", { children: e }, t)) }) }), /* @__PURE__ */ (0, J.jsx)("tbody", { children: e.rows.slice(1).map((e, t) => /* @__PURE__ */ (0, J.jsx)("tr", { children: e.map((e, t) => /* @__PURE__ */ (0, J.jsx)("td", { children: e }, t)) }, t)) })] })
		})] }, e.title))] }) : /* @__PURE__ */ (0, J.jsx)("p", { children: "读取中…" })]
	}) : null;
}
// src/research.tsx
function Z({ f: e, items: t, tracked: n, excluded: r }) {
	let i = F(e.alt, r);
	if (i) return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "primary-alt",
		children: [/* @__PURE__ */ (0, J.jsx)(p, { name: i }), /* @__PURE__ */ (0, J.jsx)("small", { children: "按本期综合排名顺延，仅供研究。日常跟踪名单单独确认。" })]
	});
	if (e.permission === "主板") return null;
	let a = D(e, t).filter((e) => !r.has(e.symbol)), o = a[0];
	return o ? /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "fallback",
		children: [
			/* @__PURE__ */ (0, J.jsxs)("p", { children: [
				"主板顺延 · ",
				/* @__PURE__ */ (0, J.jsxs)("a", {
					href: P + "?view=research&q=" + o.symbol,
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
			/* @__PURE__ */ (0, J.jsx)("small", { children: n.has(o.symbol) ? "已在日常跟踪，避免重复计入。" : "按行业综合名次顺延，仅供研究，未新增提醒。" }),
			a.length > 1 && /* @__PURE__ */ (0, J.jsxs)("details", { children: [/* @__PURE__ */ (0, J.jsx)("summary", { children: "按综合排名查看其余候补" }), a.filter((e) => e !== o).map((e) => /* @__PURE__ */ (0, J.jsxs)("p", { children: [
				/* @__PURE__ */ (0, J.jsxs)("a", {
					href: P + "?view=research&q=" + e.symbol,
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
	}) : /* @__PURE__ */ (0, J.jsx)("p", {
		className: "fallback-none",
		children: "本行业后续名次没有主板候补。"
	});
}
function ne({ record: e }) {
	let t = q(e, E());
	if (!t) return null;
	let n = t.entries[0];
	return /* @__PURE__ */ (0, J.jsxs)("details", {
		className: "ds-panel private-journal",
		children: [
			/* @__PURE__ */ (0, J.jsxs)("summary", { children: [/* @__PURE__ */ (0, J.jsxs)("span", {
				className: "journal-lead",
				children: [
					/* @__PURE__ */ (0, J.jsxs)("span", {
						className: "journal-meta",
						children: [/* @__PURE__ */ (0, J.jsxs)("b", { children: [/* @__PURE__ */ (0, J.jsx)(te, {
							size: 15,
							"aria-hidden": "true"
						}), "私人分析"] }), /* @__PURE__ */ (0, J.jsxs)("time", {
							dateTime: t.asOf,
							children: [t.asOf, " 记录"]
						})]
					}),
					/* @__PURE__ */ (0, J.jsx)("span", {
						className: "journal-headline",
						children: n.title
					}),
					/* @__PURE__ */ (0, J.jsx)("span", {
						className: "journal-preview",
						children: n.parts.map((e) => e.text).join("")
					})
				]
			}), /* @__PURE__ */ (0, J.jsx)(T, {
				size: 17,
				"aria-hidden": "true"
			})] }),
			t.entries.map((e) => /* @__PURE__ */ (0, J.jsxs)("article", { children: [/* @__PURE__ */ (0, J.jsx)("h3", { children: e.title }), /* @__PURE__ */ (0, J.jsx)("p", { children: e.parts.map((e, t) => e.href ? /* @__PURE__ */ (0, J.jsx)("a", {
				href: e.href,
				target: "_blank",
				rel: "noopener noreferrer",
				referrerPolicy: "no-referrer",
				children: e.text
			}, t) : e.text) })] }, e.title)),
			/* @__PURE__ */ (0, J.jsx)("footer", { children: /* @__PURE__ */ (0, J.jsx)("a", {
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
function re({ busy: e }) {
	let t = v(e), [n, r] = V.useState(""), i = t?.sections.find((e) => e.key === n) ?? t?.sections[0], a = E(), o = !!t?.validThrough && t.validThrough < a;
	return /* @__PURE__ */ (0, J.jsxs)("details", {
		className: "ds-panel research-summary",
		children: [
			/* @__PURE__ */ (0, J.jsxs)("summary", { children: [/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "outlook-lead",
				children: [/* @__PURE__ */ (0, J.jsxs)("div", { children: [/* @__PURE__ */ (0, J.jsx)("b", { children: t?.state === "matched" ? "市场判断与私人补充" : "公开市场判断" }), t && /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsxs)("time", {
					dateTime: t.date,
					children: [t.date, " 更新"]
				}), /* @__PURE__ */ (0, J.jsx)("small", {
					className: o ? "due" : "",
					children: M(t.validThrough, a)
				})] })] }), t ? /* @__PURE__ */ (0, J.jsx)("p", { children: o ? "上期观点已到期。展开可查当时的公开稿和来源。" : t.summary }) : /* @__PURE__ */ (0, J.jsx)("p", {
					role: "status",
					children: t === void 0 ? "正在读取市场观点…" : "市场观点未载入，请点「检查更新」重试。"
				})]
			}), /* @__PURE__ */ (0, J.jsx)(T, {
				size: 17,
				"aria-hidden": "true"
			})] }),
			t && /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
				o && /* @__PURE__ */ (0, J.jsxs)("p", { children: [/* @__PURE__ */ (0, J.jsx)("b", { children: "上期判断　" }), t.summary] }),
				t.state === "unverified" && /* @__PURE__ */ (0, J.jsx)("p", {
					role: "status",
					children: "私人补充版本待核，仅显示公开稿。"
				}),
				t.state === "expired" && /* @__PURE__ */ (0, J.jsx)("p", {
					role: "status",
					children: "本期已到期，仅回看公开稿。"
				}),
				t.impact && /* @__PURE__ */ (0, J.jsxs)("p", {
					className: "outlook-impact",
					children: [
						t.impact,
						" ",
						/* @__PURE__ */ (0, J.jsx)("small", { children: t.privateImpact ? "仅解锁后可见" : "本站公开可见" })
					]
				}),
				i && /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
					/* @__PURE__ */ (0, J.jsx)("div", {
						className: "outlook-switch",
						role: "group",
						"aria-label": "市场研究分类",
						children: t.sections.map((e) => /* @__PURE__ */ (0, J.jsx)("button", {
							type: "button",
							"aria-pressed": i.key === e.key,
							"aria-controls": "outlook-cards",
							onClick: () => r(e.key),
							children: e.key === "changes" && o ? "当期变化" : e.title
						}, e.key))
					}),
					/* @__PURE__ */ (0, J.jsx)("small", { children: "以下标记说明谁能看本站摘要。查看原文可能需要登录来源网站。" }),
					/* @__PURE__ */ (0, J.jsx)("div", {
						id: "outlook-cards",
						className: "outlook-cards",
						children: i.items.map((e, t) => /* @__PURE__ */ (0, J.jsxs)("article", { children: [
							/* @__PURE__ */ (0, J.jsxs)("header", { children: [/* @__PURE__ */ (0, J.jsx)("b", { children: e.title }), e.label && /* @__PURE__ */ (0, J.jsx)("small", { children: e.label })] }),
							/* @__PURE__ */ (0, J.jsx)("p", { children: e.detail }),
							/* @__PURE__ */ (0, J.jsxs)("footer", { children: [
								/* @__PURE__ */ (0, J.jsx)("span", { children: e.restricted ? "仅解锁后可见" : "本站公开可见" }),
								e.date ? /* @__PURE__ */ (0, J.jsx)("time", {
									dateTime: e.date,
									children: e.date
								}) : /* @__PURE__ */ (0, J.jsx)("span", { children: "原文日期待核" }),
								/* @__PURE__ */ (0, J.jsx)("span", {
									className: e.validThrough && e.validThrough < a ? "due" : "",
									children: e.historical ? "仅作历史对照" + (e.validThrough ? " · 截止 " + e.validThrough : "") : e.validThrough ? "有效至 " + e.validThrough + (e.validThrough < a ? " · 已到期，仅作历史对照" : e.validThrough === a ? " · 今日复核" : "") : "期限待核"
								}),
								e.source ? /* @__PURE__ */ (0, J.jsxs)("a", {
									target: "_blank",
									rel: "noreferrer",
									href: e.source,
									"aria-label": e.title + " · 查看来源",
									children: [
										"来源 · ",
										new URL(e.source).hostname,
										" ↗"
									]
								}) : /* @__PURE__ */ (0, J.jsx)("span", { children: "来源待补" })
							] })
						] }, t))
					})
				] })
			] }),
			t?.source && /* @__PURE__ */ (0, J.jsxs)("footer", {
				className: "outlook-links",
				children: [/* @__PURE__ */ (0, J.jsx)("span", { children: t.privateSource ? "仅解锁后可见" : "本站公开可见" }), /* @__PURE__ */ (0, J.jsxs)("a", {
					href: t.source,
					target: "_blank",
					rel: "noreferrer",
					children: [t.sourceLabel || "相关资料", " ↗"]
				})]
			})
		]
	});
}
function ie({ d: t }) {
	let n = S() ? t.hub : void 0;
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
		/* @__PURE__ */ (0, J.jsx)(e, {
			d: t,
			note: "2027　/　市场与公司",
			title: "2027 研究"
		}),
		n && /* @__PURE__ */ (0, J.jsx)(ne, { record: n.privateJournal }),
		/* @__PURE__ */ (0, J.jsx)(re, { busy: t.busy }),
		n ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(X, {}), /* @__PURE__ */ (0, J.jsx)(ce, {
			d: t,
			hub: n
		})] }) : /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [!t.busy && S() && /* @__PURE__ */ (0, J.jsx)("p", {
			className: "ds-alert",
			children: "完整研究版本待核，当前显示独立排名。请检查更新。"
		}), /* @__PURE__ */ (0, J.jsx)(ae, { busy: t.busy })] })
	] });
}
function Q(e, t) {
	let n = w.has("q") || w.has("sector"), r = (e, t = "") => n ? w.get(e) || t : null, [a, o] = y("rq", "", r("q")), [c, l] = y("sector", "", r("sector")), [u, d] = y("kind", "rank", r("order", "rank")), [p, h] = y("rp", "", r("market")), [g, _] = y("rs", "", r("style")), [v, b] = y("rankView", "rank"), [x, S] = V.useState(!1), [C, T] = y("rpending", "", r("verify")), E = e.filter((e) => e.style !== "兑现待验证").map((e) => e.style), D = R(e, {
		sector: c,
		perm: p,
		style: g,
		pending: C,
		q: a
	}), O = !t && D.some((e) => e.star != null), k = t ? ["pe", "pb"].includes(u) ? u : "rank" : u === "star" && !O ? "rank" : u, A = () => {
		for (let e of [
			o,
			l,
			h,
			_,
			T
		]) e("");
		d("rank"), n && location.replace(P + "?view=research");
	};
	return {
		choices: D,
		sort: k,
		perm: p,
		value: v,
		filters: /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
			/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "industry-pick",
				children: [
					/* @__PURE__ */ (0, J.jsx)(f, {
						name: "行业",
						v: c,
						change: l,
						options: s("全部行业", e.map((e) => e.industry))
					}),
					/* @__PURE__ */ (0, J.jsxs)("div", {
						className: "ds-tabs",
						role: "group",
						"aria-label": "按行业筛选",
						children: [/* @__PURE__ */ (0, J.jsx)("button", {
							type: "button",
							"aria-pressed": !c,
							onClick: () => l(""),
							children: "全部行业"
						}), m(e.map((e) => e.industry)).map((e) => /* @__PURE__ */ (0, J.jsx)("button", {
							type: "button",
							"aria-pressed": c === e,
							onClick: () => l(c === e ? "" : e),
							children: e
						}, e))]
					}),
					/* @__PURE__ */ (0, J.jsxs)("button", {
						type: "button",
						className: "only-main",
						"aria-pressed": p === "主板",
						onClick: () => h(p === "主板" ? "" : "主板"),
						children: [/* @__PURE__ */ (0, J.jsx)("i", { "aria-hidden": "true" }), "仅主板"]
					})
				]
			}),
			/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "ds-controls research-tools " + (x ? "show" : ""),
				children: [
					/* @__PURE__ */ (0, J.jsxs)("label", { children: ["排序", /* @__PURE__ */ (0, J.jsx)("select", {
						value: k,
						onChange: (e) => {
							d(e.target.value), t && b(e.target.value === "rank" ? "rank" : "value");
						},
						children: t ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
							/* @__PURE__ */ (0, J.jsx)("option", {
								value: "rank",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, J.jsx)("option", {
								value: "pe",
								children: "PE 从低到高"
							}),
							/* @__PURE__ */ (0, J.jsx)("option", {
								value: "pb",
								children: "PB 从低到高"
							})
						] }) : /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
							/* @__PURE__ */ (0, J.jsx)("option", {
								value: "rank",
								children: "综合排名"
							}),
							/* @__PURE__ */ (0, J.jsx)("option", {
								value: "ind",
								children: "独立排名"
							}),
							/* @__PURE__ */ (0, J.jsx)("option", {
								value: "pen",
								children: "企鹅法则"
							}),
							/* @__PURE__ */ (0, J.jsx)("option", {
								value: "star",
								disabled: !O,
								children: O ? "星球评分" : "星球暂无原分"
							})
						] })
					})] }),
					/* @__PURE__ */ (0, J.jsx)(f, {
						name: "市场",
						v: p,
						change: h,
						options: s("全部市场", e.map((e) => e.permission))
					}),
					/* @__PURE__ */ (0, J.jsx)(f, {
						name: "投资风格",
						v: g,
						change: (e) => {
							_(e), e && T("");
						},
						options: s("全部风格", E)
					}),
					/* @__PURE__ */ (0, J.jsxs)("label", {
						className: "rank-search",
						children: [
							"搜索",
							/* @__PURE__ */ (0, J.jsx)(ee, {
								size: 16,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, J.jsx)("input", {
								type: "search",
								placeholder: "名称、代码或业务",
								value: a,
								onChange: (e) => o(e.target.value)
							})
						]
					}),
					/* @__PURE__ */ (0, J.jsxs)("button", {
						className: "rank-more",
						"aria-label": x ? "收起筛选" : "更多筛选",
						"aria-expanded": x,
						onClick: () => S(!x),
						children: [/* @__PURE__ */ (0, J.jsx)(i, {
							size: 17,
							"aria-hidden": "true"
						}), x ? "收起" : "筛选"]
					}),
					/* @__PURE__ */ (0, J.jsxs)("label", {
						className: "pending",
						children: [/* @__PURE__ */ (0, J.jsx)("input", {
							type: "checkbox",
							checked: !!C,
							onChange: (e) => {
								T(e.target.checked ? "1" : ""), _("");
							}
						}), "仅看业绩待验证"]
					})
				]
			}),
			/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "rank-switch",
				role: "group",
				"aria-label": "排名视图",
				children: [["rank", "value"].map((e) => /* @__PURE__ */ (0, J.jsxs)("button", {
					"aria-pressed": v === e,
					onClick: () => b(e),
					children: [e === "rank" ? t ? "独立研究" : "四榜" : "估值与风格", v === e && /* @__PURE__ */ (0, J.jsxs)("span", {
						"aria-live": "polite",
						children: [D.length, " 家"]
					})]
				}, e)), /* @__PURE__ */ (0, J.jsx)("button", {
					className: "rank-reset",
					onClick: A,
					children: n ? "返回研究榜" : "重置"
				})]
			}),
			(g || p || C || a) && /* @__PURE__ */ (0, J.jsx)("small", {
				className: "rank-applied",
				children: [
					a,
					g,
					p === "主板" ? "仅主板 · 保留原名次" : p,
					C ? "业绩待验证" : ""
				].filter(Boolean).join(" · ")
			}),
			!D.length && /* @__PURE__ */ (0, J.jsxs)("div", {
				className: "rank-empty",
				children: [/* @__PURE__ */ (0, J.jsx)("span", {
					role: "status",
					children: "没有符合这些条件的公司"
				}), /* @__PURE__ */ (0, J.jsx)("button", {
					type: "button",
					onClick: A,
					children: "清空筛选"
				})]
			})
		] })
	};
}
function ae({ busy: e }) {
	let [t, i] = V.useState();
	V.useEffect(() => {
		if (e) return;
		let t = !0;
		return h("public-research.json").then((e) => e.json()).then((e) => {
			t && i(B(e, E()));
		}).catch(() => {
			t && i(null);
		}), () => {
			t = !1;
		};
	}, [e]), n(!!t);
	let a = (t?.stocks ?? []).map((e) => ({
		...e,
		permission: O(e.symbol)
	})), { choices: o, sort: s, value: c, filters: l } = Q(a, !0);
	if (!t) return /* @__PURE__ */ (0, J.jsx)("p", {
		role: "status",
		children: t === void 0 || e ? "正在读取独立研究…" : "独立排名未载入或版本待核，请点「检查更新」重试。"
	});
	let d = c === "value";
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
		/* @__PURE__ */ (0, J.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, J.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, J.jsxs)("small", { children: [
					m(a.map((e) => e.industry)).length,
					" 行业 · ",
					a.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, J.jsxs)("small", { children: [
					"公开存档 · 研究 ",
					t.stamp,
					" · 估值 ",
					t.date
				] })
			]
		}),
		l,
		/* @__PURE__ */ (0, J.jsxs)("div", {
			className: "ds-section-summary",
			children: ["行业内排名依据业务兑现 30%、增长可见度 25%、利润与收现质量 25%、估值余地 20%。", s === "pe" && "亏损公司排在正市盈率公司之后。"]
		}),
		m(o.map((e) => e.industry)).map((e) => {
			let n = o.filter((t) => t.industry === e).sort((e, t) => L(e, t, s));
			return /* @__PURE__ */ (0, J.jsxs)("section", {
				className: "ds-panel ds-ranking public-ranks",
				children: [
					/* @__PURE__ */ (0, J.jsx)("div", {
						className: "ds-title",
						children: /* @__PURE__ */ (0, J.jsxs)("div", { children: [/* @__PURE__ */ (0, J.jsx)("h2", { children: e }), /* @__PURE__ */ (0, J.jsxs)("small", { children: [n.length, " 家"] })] })
					}),
					/* @__PURE__ */ (0, J.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, J.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, J.jsx)("span", { children: "名次" }),
							/* @__PURE__ */ (0, J.jsx)("span", { children: d ? "滚动 PE / PB" : "独立判断" }),
							/* @__PURE__ */ (0, J.jsx)("span", { children: d ? "投资风格" : "业务环节" })
						]
					}),
					n.map((e) => /* @__PURE__ */ (0, J.jsx)(r, {
						stock: e.symbol,
						name: e.name,
						symbol: e.symbol,
						single: o.length === 1,
						summary: /* @__PURE__ */ (0, J.jsxs)("summary", {
							className: "ds-rankrow",
							children: [
								/* @__PURE__ */ (0, J.jsxs)("span", { children: [/* @__PURE__ */ (0, J.jsx)("b", { children: e.name }), /* @__PURE__ */ (0, J.jsxs)("small", {
									className: "ticker",
									children: [/* @__PURE__ */ (0, J.jsx)("span", { children: e.symbol }), /* @__PURE__ */ (0, J.jsx)("span", { children: e.permission })]
								})] }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: /* @__PURE__ */ (0, J.jsx)("b", { children: e.ind }) }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: d ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
									"PE ",
									e.pe,
									" · PB ",
									e.pb,
									/* @__PURE__ */ (0, J.jsx)("small", {
										className: "mobile-style",
										children: e.style
									})
								] }) : e.thesis }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: d ? /* @__PURE__ */ (0, J.jsx)(u, { value: e.style }) : e.role })
							]
						}),
						children: /* @__PURE__ */ (0, J.jsxs)("div", {
							className: "ds-body",
							children: [
								/* @__PURE__ */ (0, J.jsxs)("b", { children: [
									e.industry,
									" · 独立排名第 ",
									e.ind,
									" 名"
								] }),
								/* @__PURE__ */ (0, J.jsxs)("p", { children: [
									e.role,
									" · ",
									e.style
								] }),
								/* @__PURE__ */ (0, J.jsx)("p", { children: e.thesis }),
								/* @__PURE__ */ (0, J.jsxs)("p", { children: [
									t.date,
									" 估值 · 滚动 PE ",
									e.pe,
									" · PB ",
									e.pb
								] }),
								/* @__PURE__ */ (0, J.jsx)("a", {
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
function oe({ update: e }) {
	let t = [
		["估值", C(e.nextValuation, "16:30")],
		["排名复核", C(e.nextRank, "10:00")],
		["候选复筛", C(e.nextScreen, "10:00")]
	];
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "rank-schedule",
		children: [/* @__PURE__ */ (0, J.jsxs)("span", { children: [
			/* @__PURE__ */ (0, J.jsx)(I, {
				size: 15,
				"aria-hidden": "true"
			}),
			"下次更新 ",
			/* @__PURE__ */ (0, J.jsx)("span", { children: "· 北京时间" })
		] }), t.map(([e, t]) => /* @__PURE__ */ (0, J.jsxs)("span", { children: [
			e,
			" ",
			/* @__PURE__ */ (0, J.jsx)("time", {
				dateTime: t.stamp,
				children: t.label
			}),
			t.due && /* @__PURE__ */ (0, J.jsx)("em", { children: "待更新" })
		] }, e))]
	});
}
function $({ change: e }) {
	return e ? /* @__PURE__ */ (0, J.jsxs)("span", {
		className: "rank-delta " + (e.delta > 0 ? "up" : e.delta < 0 ? "down" : "flat"),
		children: [/* @__PURE__ */ (0, J.jsxs)("span", { children: ["上期 ", e.previous] }), /* @__PURE__ */ (0, J.jsx)("em", {
			title: e.label,
			children: e.delta === 0 ? "持平" : (e.delta > 0 ? "↑ " : "↓ ") + Math.abs(e.delta)
		})]
	}) : /* @__PURE__ */ (0, J.jsx)("span", { children: "暂无上期" });
}
function se({ f: e, change: t, update: n }) {
	return /* @__PURE__ */ (0, J.jsxs)("section", {
		className: "rank-detail",
		children: [
			/* @__PURE__ */ (0, J.jsxs)("div", { children: [/* @__PURE__ */ (0, J.jsxs)("b", { children: [
				"行业综合第 ",
				e.rank,
				" 名"
			] }), t && /* @__PURE__ */ (0, J.jsxs)("span", { children: [
				"上期第 ",
				t.previous,
				" 名 · ",
				t.label
			] })] }),
			t && t.delta !== 0 && /* @__PURE__ */ (0, J.jsx)("p", { children: e.rankReason || "排名变化原因待核。" }),
			/* @__PURE__ */ (0, J.jsxs)("small", { children: [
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
function ce({ d: e, hub: i }) {
	let s = i.stocks, f = new Set(e.rows.map((e) => e.symbol)), p = i.rankUpdate, h = new Set(e.rows.filter((e) => e.study && !e.study.eligible && e.study.entryHigh == null).map((e) => e.symbol)), g = a(i);
	n(!0);
	let { choices: _, sort: v, perm: y, value: x, filters: S } = Q(s, !1), C = (e) => v === "star" ? e.star ?? 999 : v === "ind" ? e.ind : v === "pen" ? e.pen : e.rank, w = s.filter((e) => e.star != null).length, T = !!p?.previousDate && s.some((e) => N(e, p)), E = x === "value", D = p?.valuationDate || j(s.map((e) => e.date)) || "待核", O = p?.valuationCoverage;
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
		/* @__PURE__ */ (0, J.jsxs)("div", {
			className: "ds-title ranking-top",
			children: [
				/* @__PURE__ */ (0, J.jsx)("h2", { children: "行业排名" }),
				/* @__PURE__ */ (0, J.jsxs)("small", { children: [
					m(s.map((e) => e.industry)).length,
					" 行业 · ",
					s.length,
					" 家"
				] }),
				/* @__PURE__ */ (0, J.jsxs)("small", {
					className: "rank-dates",
					children: [
						/* @__PURE__ */ (0, J.jsxs)("span", { children: [
							!p || p.rankDate === i.stamp ? "研究与排名" : "研究",
							" ",
							i.stamp
						] }),
						p && p.rankDate !== i.stamp && /* @__PURE__ */ (0, J.jsxs)("span", { children: ["排名 ", p.rankDate] }),
						/* @__PURE__ */ (0, J.jsxs)("span", { children: [
							"估值 ",
							D,
							O != null && O < s.length && " · 估值已核 " + O + "/" + s.length
						] })
					]
				})
			]
		}),
		p && /* @__PURE__ */ (0, J.jsx)(oe, { update: p }),
		S,
		/* @__PURE__ */ (0, J.jsxs)("div", {
			className: "ds-section-summary rank-note",
			children: [/* @__PURE__ */ (0, J.jsx)("span", { children: T ? "较 " + (p.previousDate === p.rankDate ? "同日上一版" : p.previousDate) + " · 全榜 " + p.updatedCount + " 家综合名次有变化" : "暂无上期排名，首次重排后显示升降" }), /* @__PURE__ */ (0, J.jsx)("span", { children: E ? "取最近 120–750 个正市盈率样本，亏损时不计算分位" : "星球原分 " + w + "/" + s.length + " · 其余按两榜综合，缺分不计零" })]
		}),
		m(_.map((e) => e.industry)).map((n) => {
			let a = s.filter((e) => e.industry === n), m = a.filter((e) => e.star != null).length;
			return /* @__PURE__ */ (0, J.jsxs)("section", {
				className: "ds-panel ds-ranking private-ranks " + (E ? "valuation-view" : "blend-view") + (T ? " with-history" : ""),
				children: [
					/* @__PURE__ */ (0, J.jsxs)("div", {
						className: "ds-title",
						children: [/* @__PURE__ */ (0, J.jsxs)("div", { children: [/* @__PURE__ */ (0, J.jsx)("h2", { children: n }), /* @__PURE__ */ (0, J.jsxs)("small", { children: [m ? "星球原分 " + m + " / " + a.length : "无原分 · 采用两榜", !m && v === "star" ? " · 按综合排序" : ""] })] }), /* @__PURE__ */ (0, J.jsx)("a", {
							href: b(n, y === "主板" || y === "港股" ? y : /创业/.test(y) ? "创业板" : /科创/.test(y) ? "科创板" : /港股/.test(y) ? "港股" : ""),
							children: "日常跟踪 ↗"
						})]
					}),
					/* @__PURE__ */ (0, J.jsxs)("div", {
						className: "ds-rankrow ds-headrow",
						children: [
							/* @__PURE__ */ (0, J.jsx)("span", { children: "股票 / 市场" }),
							/* @__PURE__ */ (0, J.jsx)("span", {
								className: "rank-current",
								children: "综合"
							}),
							T && /* @__PURE__ */ (0, J.jsx)("span", {
								className: "rank-history",
								children: "上期 / 升降"
							}),
							E ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
								/* @__PURE__ */ (0, J.jsx)("span", { children: "收盘" }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: "PE / PB" }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: "正 PE 分位" }),
								/* @__PURE__ */ (0, J.jsx)("span", {
									className: "rank-style",
									children: "风格"
								})
							] }) : /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
								/* @__PURE__ */ (0, J.jsx)("span", { children: "独立" }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: "企鹅" }),
								/* @__PURE__ */ (0, J.jsx)("span", { children: "星球 / 分" }),
								/* @__PURE__ */ (0, J.jsx)("span", {
									className: "rank-style",
									children: "估值"
								})
							] })
						]
					}),
					_.filter((e) => e.industry === n).sort((e, t) => C(e) - C(t) || e.rank - t.rank).map((n) => {
						let a = k(n.pe), m = k(n.pb), v = n.style === "兑现待验证" ? "业绩兑现待验证" : n.style, y = n.valuationStatus === "stale" || n.valuationStatus === "missing" ? n.date ? "上次 " + n.date : "收盘待核" : n.date || "日期待核", b = e.rows.find((e) => e.symbol === n.symbol), x = g?.items[n.symbol], S = N(n, p), C = x && n.newsURL && x.news !== n.newsURL, w = /* @__PURE__ */ (0, J.jsx)(se, {
							f: n,
							change: S,
							update: p
						}), O = /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
							/* @__PURE__ */ (0, J.jsxs)("b", { children: [
								n.role,
								" · ",
								v
							] }),
							/* @__PURE__ */ (0, J.jsxs)("p", { children: [
								i.stamp,
								" 研究 · ",
								n.thesis
							] }),
							/* @__PURE__ */ (0, J.jsxs)("p", { children: ["星球原表核对　", n.verified] }),
							/* @__PURE__ */ (0, J.jsx)(Z, {
								f: n,
								items: s,
								tracked: f,
								excluded: h
							})
						] });
						return /* @__PURE__ */ (0, J.jsxs)(r, {
							stock: n.symbol,
							name: n.name,
							symbol: n.symbol,
							single: _.length === 1,
							summary: /* @__PURE__ */ (0, J.jsxs)("summary", {
								className: "ds-rankrow",
								children: [
									/* @__PURE__ */ (0, J.jsxs)("span", {
										className: "rank-firm",
										children: [
											/* @__PURE__ */ (0, J.jsx)("b", { children: n.name }),
											C && /* @__PURE__ */ (0, J.jsx)("em", {
												className: "change-badge",
												title: "对比本机 " + g?.date + " 版本",
												children: "公告有变"
											}),
											b && t(b) && /* @__PURE__ */ (0, J.jsx)("em", {
												className: "change-badge",
												children: "区间有调整"
											}),
											/* @__PURE__ */ (0, J.jsxs)("small", {
												className: "ticker",
												children: [/* @__PURE__ */ (0, J.jsx)("span", { children: n.symbol }), /* @__PURE__ */ (0, J.jsx)("span", {
													className: /创业|科创/.test(n.permission) ? "restricted" : "",
													children: n.permission
												})]
											}),
											E ? /* @__PURE__ */ (0, J.jsxs)("span", {
												className: "rank-mobile",
												children: [
													"综合第 ",
													n.rank,
													" 名"
												]
											}) : T && /* @__PURE__ */ (0, J.jsx)("span", {
												className: "rank-mobile",
												children: /* @__PURE__ */ (0, J.jsx)($, { change: S })
											})
										]
									}),
									/* @__PURE__ */ (0, J.jsxs)("span", {
										className: "rank-current",
										children: [/* @__PURE__ */ (0, J.jsx)("b", { children: n.rank }), /* @__PURE__ */ (0, J.jsxs)("small", { children: [n.score, /* @__PURE__ */ (0, J.jsxs)("span", {
											className: "score-src",
											children: [" · ", n.sourceCount]
										})] })]
									}),
									T && /* @__PURE__ */ (0, J.jsxs)("span", {
										className: "rank-history",
										children: [/* @__PURE__ */ (0, J.jsx)($, { change: S }), !!S?.delta && /* @__PURE__ */ (0, J.jsx)("small", {
											title: n.rankReason,
											children: n.rankReason || "原因待核"
										})]
									}),
									E ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
										/* @__PURE__ */ (0, J.jsxs)("span", { children: [n.price ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [n.currency === "HKD" ? "HK$" : "¥", n.price] }) : "待核", /* @__PURE__ */ (0, J.jsx)("small", { children: y })] }),
										/* @__PURE__ */ (0, J.jsxs)("span", { children: [a, /* @__PURE__ */ (0, J.jsx)("small", { children: m })] }),
										/* @__PURE__ */ (0, J.jsxs)("span", { children: [
											n.pct ? n.pct[0] + "%" : "—",
											/* @__PURE__ */ (0, J.jsx)("small", {
												className: "rank-days",
												children: n.pct ? n.pct[1] + " 天" : Number(n.pe) < 0 ? "亏损不计" : "待核"
											}),
											/* @__PURE__ */ (0, J.jsx)("span", {
												className: "rank-mobile",
												children: /* @__PURE__ */ (0, J.jsx)(u, { value: n.style })
											})
										] }),
										/* @__PURE__ */ (0, J.jsx)("span", {
											className: "rank-style",
											children: /* @__PURE__ */ (0, J.jsx)(u, { value: n.style })
										})
									] }) : /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [
										/* @__PURE__ */ (0, J.jsx)("span", { children: n.ind }),
										/* @__PURE__ */ (0, J.jsx)("span", { children: n.pen }),
										/* @__PURE__ */ (0, J.jsxs)("span", { children: [n.star ?? "—", /* @__PURE__ */ (0, J.jsx)("small", { children: n.raw ?? "无原分" })] }),
										/* @__PURE__ */ (0, J.jsxs)("span", {
											className: "rank-style",
											children: [a === "—" ? m === "—" ? "估值待核" : "PB " + m : "PE " + a, /* @__PURE__ */ (0, J.jsx)("small", { children: n.date === D ? /* @__PURE__ */ (0, J.jsx)(u, { value: n.style }) : y })]
										})
									] })
								]
							}),
							children: [w, b ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(l, {
								r: b,
								f: n,
								extra: O
							}), /* @__PURE__ */ (0, J.jsx)(d, {
								r: b,
								d: e
							})] }) : /* @__PURE__ */ (0, J.jsxs)("div", {
								className: "ds-body",
								children: [
									/* @__PURE__ */ (0, J.jsx)(c, {
										code: n.symbol,
										tracked: !1,
										held: !1,
										canCompare: !0
									}),
									O,
									/* @__PURE__ */ (0, J.jsx)(o, { f: n })
								]
							})]
						}, n.symbol);
					})
				]
			}, n);
		})
	] });
}
export { ie as default };
