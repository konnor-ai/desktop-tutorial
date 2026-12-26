import { Ct as e, E as t, Tt as n, i as r, nt as i } from "./preferences-B4FqKhuO.js";
import { t as a } from "./client-De3LTl-B.js";
import { t as o } from "./sectors-xRaN9EUZ.js";
import { a as s, i as c, n as l, o as u, r as d, t as f } from "./plot-theme-8q6JyMKi.js";
import { a as p, i as m, n as h, r as g, t as _ } from "./select-C292TDqy.js";
// src/industry-charts.tsx
var v = /* @__PURE__ */ n(e()), y = a(), b = r(), x = [
	"#517cc8",
	"#ad751e",
	"#259779",
	"#c2658d",
	"#9072db",
	"#808080"
], S = (e) => e.toLocaleString("zh-CN", { maximumFractionDigits: 2 }), C = (e) => (e > 0 ? "+" : "") + e.toFixed(1) + "%", w = {
	layout: {
		background: {
			type: c.Solid,
			color: "#ffffff"
		},
		textColor: "#84958b",
		fontSize: 12,
		attributionLogo: !0
	},
	grid: {
		vertLines: { color: "#f4f7f3" },
		horzLines: { color: "#edf2ed" }
	},
	crosshair: { mode: l.Normal },
	rightPriceScale: {
		minimumWidth: 66,
		borderVisible: !1,
		scaleMargins: {
			top: .15,
			bottom: .12
		}
	},
	timeScale: {
		borderVisible: !1,
		rightOffset: 2,
		lockVisibleTimeRangeOnResize: !0
	},
	handleScroll: {
		mouseWheel: !1,
		pressedMouseMove: !0,
		horzTouchDrag: !0,
		vertTouchDrag: !1
	},
	handleScale: {
		mouseWheel: !0,
		pinch: !0,
		axisPressedMouseMove: !0
	}
};
function T(e, t = 20) {
	let n = 0;
	return e.map(([r, i], a) => (n += i, a >= t && (n -= e[a - t][1]), [r, n / Math.min(t, a + 1)]));
}
function E(e, t, n, r, i) {
	let a = null, o = 0, s = !1;
	function c() {
		s = !1, cancelAnimationFrame(o);
	}
	function l(e) {
		(e.movementX || e.movementY || e.pointerType === "touch") && c();
	}
	function u(e) {
		a = e, i(e);
	}
	t.subscribeCrosshairMove(({ logical: e, time: i }) => {
		s && a !== null ? e !== a && (cancelAnimationFrame(o), o = requestAnimationFrame(() => {
			if (!s || a === null) return;
			let [e, i] = r[a];
			t.setCrosshairPosition(i, e, n);
		})) : u(i !== void 0 && e !== void 0 && r[e] ? e : null);
	});
	function d() {
		c(), t.clearCrosshairPosition(), u(null);
	}
	function f(e) {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		if (e.key === "Escape") {
			d();
			return;
		}
		if (![
			"Home",
			"End",
			"ArrowLeft",
			"ArrowRight"
		].includes(e.key)) return;
		let i = t.timeScale().getVisibleLogicalRange();
		if (!i) return;
		e.preventDefault();
		let o = Math.max(0, Math.ceil(i.from - 1e-6)), c = Math.min(r.length - 1, Math.floor(i.to + 1e-6));
		if (c < o) return;
		let l = e.key === "Home" ? o : e.key === "End" ? c : (a ?? c) + (e.key === "ArrowLeft" ? -1 : 1), f = Math.max(o, Math.min(c, l)), [p, m] = r[f];
		s = !0, u(f), t.setCrosshairPosition(m, p, n);
	}
	return e.addEventListener("pointerdown", c, !0), e.addEventListener("pointermove", l, !0), e.addEventListener("wheel", c, !0), e.addEventListener("keydown", f), e.addEventListener("blur", d), () => {
		c(), e.removeEventListener("pointerdown", c, !0), e.removeEventListener("pointermove", l, !0), e.removeEventListener("wheel", c, !0), e.removeEventListener("keydown", f), e.removeEventListener("blur", d);
	};
}
var D = "左右键逐日查看，Home 和 End 跳至可见区间首尾，Esc 恢复最新读数";
function O() {
	return /* @__PURE__ */ (0, b.jsx)("a", {
		className: "ic-credit",
		href: "https://www.tradingview.com/",
		target: "_blank",
		rel: "noopener noreferrer",
		children: "TradingView Lightweight Charts™ · © 2025 TradingView, Inc. ↗"
	});
}
function k({ value: e, onChange: t }) {
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "ic-range",
		role: "group",
		"aria-label": "图表时间范围",
		children: [
			["60", "60日"],
			["120", "120日"],
			["all", "一年"]
		].map(([n, r]) => /* @__PURE__ */ (0, b.jsx)("button", {
			type: "button",
			"aria-pressed": e === n,
			onClick: () => t(n),
			children: r
		}, n))
	});
}
function A({ selector: e, doc: t, series: n }) {
	let [r, i] = v.useState(e.value), [a, o] = v.useState("");
	v.useEffect(() => {
		let t = () => i(e.value);
		return e.addEventListener("industry-selected", t), () => e.removeEventListener("industry-selected", t);
	}, [e]);
	let [s, c] = v.useState({
		side: "bottom",
		height: 320
	}), l = (e) => {
		if (!e) return;
		let n = t.querySelector(".ic-selector-trigger"), r = t.defaultView?.frameElement;
		if (!n || !r) return;
		let i = r.getBoundingClientRect(), a = n.getBoundingClientRect(), o = i.top + a.top, s = i.top + a.bottom, l = document.querySelector(".os-mobile")?.getBoundingClientRect().height || 0, u = Math.max(0, o - 12), d = Math.max(0, window.innerHeight - l - s - 12), f = d < 240 && u > d ? "top" : "bottom";
		c({
			side: f,
			height: Math.max(80, Math.min(320, (f === "top" ? u : d) - 8))
		});
	}, u = Array.from(e.options).map((e) => ({
		value: e.value,
		label: e.text
	}));
	v.useEffect(() => (e.hidden = !0, e.setAttribute("aria-hidden", "true"), e.tabIndex = -1, () => {
		e.hidden = !1, e.removeAttribute("aria-hidden"), e.tabIndex = 0;
	}), [e]);
	let d = u.filter((e) => !a || (e.label + " " + (n.find((t) => t.name === e.value)?.group ?? "")).toLowerCase().includes(a.toLowerCase()));
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("input", {
		className: "ic-search",
		value: a,
		onChange: (e) => o(e.target.value),
		placeholder: "搜索行业或分类",
		"aria-label": "搜索行业"
	}), /* @__PURE__ */ (0, b.jsxs)(_, {
		value: r,
		items: u,
		onOpenChange: l,
		onValueChange: (t) => {
			t && t !== e.value && (i(String(t)), e.value = String(t), e.dispatchEvent(new Event("change", { bubbles: !0 })));
		},
		children: [/* @__PURE__ */ (0, b.jsx)(m, {
			"aria-label": "选择行业查看日线明细",
			className: "ic-selector-trigger",
			children: /* @__PURE__ */ (0, b.jsx)(p, {})
		}), /* @__PURE__ */ (0, b.jsxs)(h, {
			className: "ic-selector-menu",
			positionerClassName: "ic-selector-positioner",
			portalContainer: t.body,
			align: "start",
			side: s.side,
			style: { maxHeight: s.height },
			alignItemWithTrigger: !1,
			children: [d.map((e) => /* @__PURE__ */ (0, b.jsxs)(g, {
				className: "ic-selector-option",
				value: e.value,
				children: [
					e.label,
					" ",
					/* @__PURE__ */ (0, b.jsx)("small", { children: n.find((t) => t.name === e.value)?.group })
				]
			}, e.value)), !d.length && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "ic-empty",
				children: "没有匹配的行业"
			})]
		})]
	})] });
}
function j({ item: e, asOf: t }) {
	let [n, r] = v.useState("all"), [i, a] = v.useState(null), o = v.useRef(null), c = v.useRef(null), l = v.useMemo(() => n === "all" ? e.daily : e.daily.slice(-Number(n)), [e, n]), p = v.useMemo(() => T(e.daily).slice(-l.length), [e, l]);
	v.useEffect(() => {
		if (!o.current) return;
		let e = s(o.current, {
			...w,
			autoSize: !0,
			height: 310
		}), t = f(e);
		c.current = e;
		let n = e.addSeries(d, {
			color: x[0],
			lineWidth: 2,
			lastValueVisible: !0,
			priceLineVisible: !1,
			title: "收盘",
			crosshairMarkerVisible: !0
		}), r = e.addSeries(d, {
			color: x[1],
			lineWidth: 2,
			lineStyle: u.Dashed,
			lastValueVisible: !1,
			priceLineVisible: !1,
			crosshairMarkerVisible: !0
		});
		n.setData(l.map(([e, t]) => ({
			time: e,
			value: t
		}))), r.setData(p.map(([e, t]) => ({
			time: e,
			value: t
		}))), e.timeScale().fitContent();
		let i = E(o.current, e, n, l, a);
		return () => {
			i(), c.current = null, t(), e.remove();
		};
	}, [l, p]);
	let m = i !== null && l[i] ? i : l.length - 1, [h, g] = l[m];
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "ic-detail",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ic-detail-head",
				children: [/* @__PURE__ */ (0, b.jsxs)("h3", { children: [
					e.name,
					" ",
					/* @__PURE__ */ (0, b.jsx)("span", { children: n === "all" ? "一年日线" : `近 ${n} 个交易日` })
				] }), /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)(k, {
					value: n,
					onChange: (e) => {
						a(null), r(e);
					}
				}), /* @__PURE__ */ (0, b.jsx)("button", {
					className: "ic-reset",
					type: "button",
					onClick: () => c.current?.timeScale().fitContent(),
					children: "恢复图表范围"
				})] })]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ic-summary",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("small", { children: "最新收盘" }), /* @__PURE__ */ (0, b.jsx)("strong", { children: S(e.current) })] }),
					/* @__PURE__ */ (0, b.jsxs)("div", { children: [
						/* @__PURE__ */ (0, b.jsx)("small", { children: "一年最高收盘" }),
						/* @__PURE__ */ (0, b.jsx)("strong", { children: S(e.high) }),
						/* @__PURE__ */ (0, b.jsx)("span", { children: e.highDate })
					] }),
					/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("small", { children: "距一年高点" }), /* @__PURE__ */ (0, b.jsx)("strong", {
						className: "ic-loss",
						children: C(e.drawdown)
					})] }),
					/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("small", { children: "一年涨跌" }), /* @__PURE__ */ (0, b.jsx)("strong", {
						className: e.return1y >= 0 ? "ic-up" : "ic-loss",
						children: C(e.return1y)
					})] })
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ic-selected ic-key",
				role: "status",
				"aria-atomic": "true",
				children: [
					/* @__PURE__ */ (0, b.jsx)("time", { children: h }),
					/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						/* @__PURE__ */ (0, b.jsx)("i", { style: { color: x[0] } }),
						"收盘 ",
						/* @__PURE__ */ (0, b.jsx)("b", { children: S(g) })
					] }),
					/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						/* @__PURE__ */ (0, b.jsx)("i", {
							className: "ic-dashed",
							style: { color: x[1] }
						}),
						"20日均线 ",
						/* @__PURE__ */ (0, b.jsx)("b", { children: S(p[m][1]) })
					] })
				]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "ic-plot",
				ref: o,
				tabIndex: 0,
				role: "group",
				"aria-label": `${e.name}日收盘和20日均线图，${D}`
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ic-footer",
				children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: ["拖动或缩放 · 左右键逐日查看 · 数据截至 ", t] }), /* @__PURE__ */ (0, b.jsx)(O, {})]
			})
		]
	});
}
function M({ group: e, items: t, benchmark: n, asOf: r }) {
	let [i, a] = v.useState([]), [o, c] = v.useState(null), l = v.useRef(null), p = v.useRef(null), m = v.useRef(null), h = v.useMemo(() => [...t, n].map((e, t) => ({
		item: e,
		color: x[t],
		rows: e.daily.map(([t, n]) => [t, n / e.daily[0][1] * 100])
	})), [t, n]), g = v.useMemo(() => h.filter(({ item: e }) => !i.includes(e.name)), [h, i]);
	v.useEffect(() => {
		if (!l.current || !g.length) return;
		let e = s(l.current, {
			...w,
			autoSize: !0,
			height: 220,
			rightPriceScale: {
				...w.rightPriceScale,
				minimumWidth: 54,
				scaleMargins: {
					top: .12,
					bottom: .1
				}
			}
		}), t = f(e);
		p.current = e;
		let r = g.map(({ item: t, color: r, rows: i }) => {
			let a = t === n, o = e.addSeries(d, {
				color: r,
				lineWidth: a ? 1 : 2,
				lineStyle: a ? u.Dashed : u.Solid,
				lastValueVisible: !1,
				priceLineVisible: !1,
				crosshairMarkerVisible: !0,
				priceFormat: {
					type: "price",
					precision: 1,
					minMove: .1
				}
			});
			return o.setData(i.map(([e, t]) => ({
				time: e,
				value: t
			}))), o;
		});
		m.current ? e.timeScale().setVisibleLogicalRange(m.current) : e.timeScale().fitContent();
		let i = E(l.current, e, r[0], g[0].rows, c);
		return () => {
			m.current = e.timeScale().getVisibleLogicalRange(), p.current = null, i(), t(), e.remove();
		};
	}, [g, n]);
	let _ = (e) => {
		c(null), a((t) => t.includes(e) ? t.filter((t) => t !== e) : [...t, e]);
	}, y = o ?? n.daily.length - 1;
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "ic-group",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ic-group-head",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: e }), /* @__PURE__ */ (0, b.jsx)("p", { children: "起点 = 100 · 同期比较" })] }), /* @__PURE__ */ (0, b.jsx)("button", {
					type: "button",
					className: "ic-reset",
					onClick: () => {
						g.length ? p.current?.timeScale().fitContent() : a([]);
					},
					children: g.length ? "恢复范围" : "显示全部"
				})]
			}),
			g.length ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ic-group-readout",
				role: "status",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ (0, b.jsx)("time", { children: n.daily[y][0] }), /* @__PURE__ */ (0, b.jsx)("div", {
					className: "ic-values",
					children: g.map(({ item: e, rows: t }) => /* @__PURE__ */ (0, b.jsxs)("span", { children: [
						e.name,
						" ",
						/* @__PURE__ */ (0, b.jsx)("b", { children: t[y][1].toFixed(1) })
					] }, e.name))
				})]
			}), /* @__PURE__ */ (0, b.jsx)("div", {
				className: "ic-group-plot",
				ref: l,
				tabIndex: 0,
				role: "group",
				"aria-label": `${e}近一年标准化走势，${D}`
			})] }) : /* @__PURE__ */ (0, b.jsx)("div", {
				className: "ic-empty-plot",
				role: "status",
				children: "全部曲线已隐藏，点击图例重新显示。"
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "ic-legend",
				children: h.map(({ item: e, color: t }) => /* @__PURE__ */ (0, b.jsxs)("button", {
					type: "button",
					className: i.includes(e.name) ? "is-muted" : "",
					"aria-pressed": !i.includes(e.name),
					onClick: () => _(e.name),
					children: [
						/* @__PURE__ */ (0, b.jsx)("i", {
							className: e === n ? "ic-dashed" : "",
							style: { color: t }
						}),
						/* @__PURE__ */ (0, b.jsx)("span", { children: e.name }),
						/* @__PURE__ */ (0, b.jsx)("b", { children: C(e.return1y) })
					]
				}, e.name))
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "ic-group-foot",
				children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: [
					"图例为一年涨跌 · ",
					r,
					" 收盘"
				] }), /* @__PURE__ */ (0, b.jsx)(O, {})]
			})
		]
	});
}
function N(e, t) {
	let n = e.contentDocument;
	if (!n) return;
	let r = n.querySelector("#sector-select"), i = n.querySelector("#detail-chart"), a = n.querySelector("#trend-grid"), o = t.series.find((e) => e.group === "基准");
	if (!r || !i || !a || !o || !t.series.length) return;
	let s;
	function c() {
		let e = t.series.find((e) => e.name === r.value);
		e && (s?.unmount(), i.replaceChildren(), s = (0, y.createRoot)(i), s.render(/* @__PURE__ */ (0, b.jsx)(j, {
			item: e,
			asOf: t.asOf
		}, e.name)));
	}
	c(), r.addEventListener("change", (e) => {
		e.stopImmediatePropagation(), c(), r.dispatchEvent(new Event("industry-selected"));
	}, !0);
	let l = n.createElement("div");
	l.className = "ic-selector-root", r.after(l), (0, y.createRoot)(l).render(/* @__PURE__ */ (0, b.jsx)(A, {
		selector: r,
		doc: n,
		series: t.series
	}));
	function u(e) {
		let t = n?.querySelector(e);
		if (!t) return;
		let r = t.querySelector("h2");
		r && (r.tabIndex = -1, r.focus({ preventScroll: !0 })), t.scrollIntoView({
			behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
			block: "start"
		});
	}
	let d = (e) => {
		r.value = e, r.dispatchEvent(new Event("change", { bubbles: !0 })), u(".hero-panel");
	};
	n.querySelectorAll(".drawdown-row, #sector-table tbody tr").forEach((e) => {
		let t = e.querySelector(".drawdown-name strong, .drawdown-name b")?.textContent?.trim() || e.querySelector("td")?.textContent?.trim() || Array.from(r.options).find((t) => e.textContent?.includes(t.value))?.value;
		t && Array.from(r.options).some((e) => e.value === t) && (e.dataset.jump = t, e.setAttribute("tabindex", "0"), e.setAttribute("role", "button"), e.setAttribute("aria-label", `${t}，查看日线趋势`), e.addEventListener("click", () => d(t)), e.addEventListener("keydown", (e) => {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), d(t));
		}));
	});
	let f = n.querySelector(".dashboard-header");
	if (f) {
		let e = n.createElement("nav");
		e.className = "ic-jump", e.setAttribute("aria-label", "页面快速导航"), [
			["日线趋势", ".hero-panel"],
			["回撤排行", "[aria-label=回撤排序]"],
			["行业对比", "[aria-label=行业分组走势]"],
			["行业明细", "[aria-label=行业明细表]"]
		].forEach(([t, r]) => {
			let i = n.createElement("a");
			i.href = "#", i.textContent = t, i.addEventListener("click", (e) => {
				e.preventDefault(), u(r);
			}), e.append(i);
		}), f.after(e);
	}
	a.replaceChildren(), (0, y.createRoot)(a).render(/* @__PURE__ */ (0, b.jsx)(b.Fragment, { children: [
		"科技",
		"先进制造",
		"消费医药",
		"资源金融"
	].map((e) => /* @__PURE__ */ (0, b.jsx)(M, {
		group: e,
		items: t.series.filter((t) => t.group === e),
		benchmark: o,
		asOf: t.asOf
	}, e)) }));
	let p = n.getElementById("industry-drawdown-vis");
	if (p) {
		let t = () => {
			e.isConnected && (e.style.height = `${Math.ceil(p.getBoundingClientRect().height)}px`);
		};
		new ResizeObserver(t).observe(p), t();
	}
}
// src/industry-template.html?raw
var P = "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"referrer\" content=\"no-referrer\">\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'\">\n<title>A Share Industry One Year</title>\n<style>:root {\n  color-scheme: light dark;\n  background-color: var(\n    --background,\n    var(--color-background-primary, light-dark(rgb(255 255 255), rgb(24 24 24)))\n  ) !important;\n\n  /* Agent-facing contract; keep in sync with SKILL.md. */\n  --background: var(\n    --color-background-primary,\n    light-dark(rgb(255 255 255), rgb(24 24 24))\n  );\n  --foreground: var(\n    --color-text-primary,\n    light-dark(rgb(26 28 31), rgb(255 255 255))\n  );\n  --card: color-mix(in oklab, var(--foreground) 5%, transparent);\n  --card-foreground: var(\n    --color-text-primary,\n    light-dark(rgb(26 28 31), rgb(255 255 255))\n  );\n  --popover: var(\n    --color-background-secondary,\n    light-dark(rgb(255 255 255), rgb(45 45 45))\n  );\n  --popover-foreground: var(\n    --color-text-primary,\n    light-dark(rgb(26 28 31), rgb(255 255 255))\n  );\n  --primary: var(\n    --color-text-info,\n    light-dark(rgb(51 156 255), rgb(131 195 255))\n  );\n  --primary-foreground: var(\n    --color-text-inverse,\n    light-dark(rgb(255 255 255), rgb(13 13 13))\n  );\n  --secondary: var(\n    --color-background-secondary,\n    light-dark(rgb(255 255 255 / 96%), rgb(54 54 54 / 96%))\n  );\n  --secondary-foreground: var(\n    --color-text-primary,\n    light-dark(rgb(26 28 31), rgb(255 255 255))\n  );\n  --muted: color-mix(in srgb, var(--foreground) 10%, transparent);\n  --muted-foreground: var(\n    --color-text-secondary,\n    light-dark(rgb(26 28 31 / 49.4%), rgb(255 255 255 / 49.8%))\n  );\n  --accent: var(\n    --color-background-info,\n    light-dark(rgb(229 242 255), rgb(13 39 63))\n  );\n  --accent-foreground: var(\n    --color-text-info,\n    light-dark(rgb(51 156 255), rgb(131 195 255))\n  );\n  --destructive: var(\n    --color-text-warning,\n    light-dark(rgb(226 85 7), rgb(255 133 73))\n  );\n  --border: var(\n    --color-border-secondary,\n    light-dark(rgb(26 28 31 / 8%), rgb(255 255 255 / 8.2%))\n  );\n  --input: var(\n    --color-border-primary,\n    light-dark(\n      rgb(26 28 31 / 11.8%),\n      color-mix(in oklab, rgb(0 0 0) 10%, transparent)\n    )\n  );\n  --ring: var(\n    --color-ring-primary,\n    light-dark(rgb(51 156 255), rgb(131 195 255 / 76%))\n  );\n  --font-size-base: var(--font-text-md-size, 14px);\n  --red: light-dark(rgb(186 38 35), rgb(250 66 62));\n  --green: light-dark(rgb(0 162 64), rgb(64 201 119));\n  --viz-series-1: var(--primary);\n  --viz-series-2: light-dark(rgb(243 136 59), rgb(245 154 86));\n  --viz-series-3: light-dark(rgb(93 201 119), rgb(116 213 139));\n  --viz-series-4: light-dark(rgb(235 119 177), rgb(240 143 192));\n  --viz-series-5: light-dark(rgb(155 121 236), rgb(170 145 239));\n  --viz-series-6: light-dark(rgb(58 185 177), rgb(90 203 194));\n\n  /* Internal implementation variables; not part of the agent contract. */\n  --font-sans: -apple-system, system-ui, \"Segoe UI\", sans-serif;\n  --font-mono:\n    ui-monospace, SFMono-Regular, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\",\n    monospace;\n  --font-size-normal: max(11px, var(--font-size-base));\n  --font-size-tooltip: calc(var(--font-size-base) - 1px);\n  --font-size-small: max(11px, calc(var(--font-size-base) - 2px));\n  --font-size-h1: calc(var(--font-size-normal) * 1.7142857143);\n  --font-size-h2: calc(var(--font-size-normal) * 1.4285714286);\n  --font-size-h3: calc(var(--font-size-normal) * 1.2857142857);\n  --font-weight-normal: 430;\n  --font-weight-medium: 500;\n  --line-height-normal: calc(var(--font-size-normal) * 1.5);\n  --line-height-tooltip: calc(var(--font-size-tooltip) * 1.4285714286);\n  --line-height-small: calc(var(--font-size-small) + 4px);\n  --radius: var(--border-radius-lg, 12.5px);\n  --radius-sm: calc(var(--radius) * 0.6);\n  --radius-md: calc(var(--radius) * 0.8);\n  --radius-lg: var(--radius);\n  --radius-2xl: calc(var(--radius) * 1.6);\n  --radius-full: 9999px;\n  --shadow-sm: 0 1px 2px -1px rgb(0 0 0 / 8%);\n  --checkmark-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 17 17'%3E%3Cpath d='M12.8961 3.64101C13.1297 3.41418 13.4984 3.37523 13.7779 3.56581C14.0571 3.75635 14.1554 4.11331 14.0299 4.41347L13.9615 4.53847L7.71151 13.7045C7.59411 13.8767 7.4063 13.9877 7.19881 14.0072C6.99136 14.0267 6.78564 13.9533 6.63826 13.806L2.88826 10.056L2.79842 9.9457C2.6192 9.67407 2.64927 9.30496 2.88826 9.06581C3.12738 8.82669 3.49647 8.79676 3.76815 8.97597L3.8785 9.06581L7.03084 12.2182L12.8053 3.74941L12.8961 3.64101Z'/%3E%3C/svg%3E\");\n\n  /* Legacy aliases; not part of the current agent contract. */\n  --viz-bg: transparent;\n  --viz-panel: var(--card);\n  --viz-border: var(--border);\n  --viz-text: var(--foreground);\n  --viz-muted: var(--muted-foreground);\n  --viz-accent: var(--primary);\n  --viz-accent-text: var(--primary-foreground);\n  --viz-accent-bg: var(--accent);\n  --viz-font-size: var(--font-size-base);\n  --viz-warning: var(--destructive);\n}\n\n:root[data-theme=\"light\"] {\n  color-scheme: light;\n}\n\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n}\n\n* {\n  box-sizing: border-box;\n}\n\nhtml > body {\n  /* Preserve MCP aliases for older inline renderers without creating :root cycles. */\n  --color-background-primary: var(\n    --background,\n    light-dark(rgb(255 255 255), rgb(24 24 24))\n  );\n  --color-text-primary: var(\n    --foreground,\n    light-dark(rgb(26 28 31), rgb(255 255 255))\n  );\n  --color-border-secondary: var(\n    --border,\n    light-dark(rgb(26 28 31 / 8%), rgb(255 255 255 / 8.2%))\n  );\n\n  margin: 0;\n  padding: 5px;\n  color: var(--foreground);\n  background: transparent !important;\n  font-family: var(--font-sans);\n  font-size: var(--font-size-normal);\n  font-weight: var(--font-weight-normal);\n  line-height: var(--line-height-normal);\n}\n\na {\n  color: color-mix(in srgb, var(--viz-accent) 80%, var(--viz-text) 20%);\n  cursor: pointer;\n  font-weight: var(--font-weight-medium, 500);\n  text-decoration: none;\n  text-underline-offset: 2px;\n}\n\na:is(:hover, :focus-visible) {\n  text-decoration-line: underline;\n  text-decoration-style: dashed;\n  text-decoration-thickness: 0.5px;\n}\n\nh1,\nh2,\nh3,\nh4,\nh5,\nh6,\np {\n  margin-block: 0;\n}\n\nh1 {\n  font-size: var(--font-size-h1);\n  font-weight: var(--font-weight-medium);\n  line-height: 1.25;\n}\n\nh2 {\n  font-size: var(--font-size-h2);\n  font-weight: var(--font-weight-medium);\n  line-height: 1.25;\n}\n\nh3,\nh4,\nh5,\nh6 {\n  font-size: var(--font-size-h3);\n  font-weight: var(--font-weight-medium);\n  line-height: 1.3;\n}\n\nb,\nstrong,\nth {\n  font-weight: var(--font-weight-medium);\n}\n\ncode:not(pre code) {\n  display: inline;\n  padding: 1px 6px;\n  border-radius: var(--radius-sm);\n  corner-shape: superellipse(1.5);\n  background: var(--muted);\n  font-family: var(--font-mono);\n  font-size: 0.92em;\n  overflow-wrap: anywhere;\n  -webkit-box-decoration-break: clone;\n  box-decoration-break: clone;\n  word-break: break-word;\n}\n\n.table-responsive {\n  width: 100%;\n  overflow-x: auto;\n  scrollbar-width: thin;\n}\n\n.table {\n  width: 100%;\n  border-collapse: collapse;\n  color: var(--foreground);\n  font: inherit;\n  text-align: start;\n}\n\n.table :is(th, td) {\n  padding-block: 10px;\n  padding-inline: 0 24px;\n  overflow-wrap: anywhere;\n  border-bottom: 1px solid var(--border);\n  text-align: start;\n  vertical-align: top;\n}\n\n.table-responsive > .table :is(th, td) {\n  overflow-wrap: break-word;\n}\n\n.table :is(th, td):last-child {\n  padding-inline-end: 0;\n}\n\n.table :is(caption, thead th) {\n  font-weight: 600;\n}\n\n.table thead th {\n  padding-block: 8px;\n  border-bottom-color: color-mix(in srgb, var(--foreground) 16%, transparent);\n}\n\n.table tbody tr:last-child :is(th, td) {\n  border-bottom: 0;\n}\n\n.table.table-sm :is(th, td) {\n  padding-block: 6px;\n}\n\n.table.table-sm :is(th, td):not(:last-child) {\n  padding-inline-end: 16px;\n}\n\n.table :is(.text-end, [align=\"right\"]) {\n  text-align: end;\n  font-variant-numeric: tabular-nums;\n}\n\n.table :is(.text-center, [align=\"center\"]) {\n  text-align: center;\n}\n\n.table .text-nowrap {\n  white-space: nowrap;\n}\n\n#widget {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n  padding: 0;\n  background: transparent !important;\n}\n\n.card {\n  min-width: 0;\n  padding: 12px;\n  overflow: hidden;\n  overflow-wrap: break-word;\n  border-radius: var(--radius-2xl);\n  corner-shape: superellipse(1.5);\n  color: var(--card-foreground);\n  background: var(--card);\n}\n\n#widget > :not(.card) {\n  width: 100% !important;\n  max-width: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\n\n.tooltip {\n  position: fixed;\n  z-index: 50;\n  top: 0;\n  left: 0;\n  width: max-content;\n  max-width: min(\n    20rem,\n    var(--tooltip-available-width, calc(100vw - 10px)),\n    calc(100vw - 10px)\n  );\n  max-height: min(\n    var(--tooltip-available-height, calc(100vh - 10px)),\n    calc(100vh - 10px)\n  );\n  padding: 4px 8px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-lg);\n  corner-shape: superellipse(1.5);\n  color: var(--popover-foreground);\n  background: var(--popover);\n  box-shadow: none;\n  font-size: var(--font-size-tooltip);\n  line-height: var(--line-height-tooltip);\n  overflow-wrap: break-word;\n  white-space: normal;\n  pointer-events: none;\n  user-select: none;\n}\n\n.viz-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(max(180px, 24%), 1fr));\n  gap: 10px;\n}\n\n.viz-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.viz-stat-value {\n  font-size: var(--font-size-h2);\n  font-weight: var(--font-weight-medium);\n  line-height: 1.25;\n}\n\n.viz-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px;\n}\n\n.viz-badge {\n  padding: 3px 8px;\n  border-radius: var(--radius-full);\n  color: var(--accent-foreground);\n  background: var(--accent);\n  font-weight: var(--font-weight-medium);\n}\n\nsmall,\n.text-small,\n.viz-badge {\n  font-size: var(--font-size-small);\n  line-height: var(--line-height-small);\n}\n\n.text-muted {\n  color: var(--muted-foreground);\n}\n\n.sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n.viz-controls {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n\n.viz-controls > .form-label {\n  display: grid;\n  min-width: min(100%, 260px);\n  flex: 1 1 280px;\n  grid-template-columns: minmax(0, 1fr) auto;\n  align-items: baseline;\n  gap: 2px 12px;\n  margin-bottom: 0;\n}\n\n.viz-controls > .form-label > :is(.form-control, .form-range, .form-select) {\n  grid-column: 1 / -1;\n}\n\n.btn,\n.form-check-input,\n.form-control,\n.form-range,\n.form-select {\n  font: inherit;\n}\n\n.btn {\n  appearance: button;\n  display: inline-flex;\n  inline-size: fit-content;\n  max-inline-size: 100%;\n  min-height: 28px;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  margin: 0;\n  padding: 0 8px;\n  -webkit-app-region: no-drag;\n  border: 1px solid var(--input);\n  border-radius: var(--radius-lg);\n  corner-shape: superellipse(1.5);\n  color: var(--secondary-foreground);\n  background: var(--secondary);\n  cursor: var(--cursor-interaction, pointer);\n  text-align: center;\n  text-decoration: none;\n  white-space: nowrap;\n  user-select: none;\n  -webkit-font-smoothing: antialiased;\n}\n\n.btn:is(.btn-block, .viz-tile) {\n  inline-size: 100%;\n}\n\n.btn.viz-tile {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  white-space: normal;\n}\n\na.btn {\n  cursor: pointer;\n  text-decoration: none;\n}\n\n.btn:not(:disabled):hover {\n  background: color-mix(in srgb, var(--foreground) 6%, var(--secondary));\n}\n\n.btn-primary {\n  border-color: transparent;\n  color: var(--primary-foreground);\n  background: var(--foreground);\n  background-clip: padding-box;\n}\n\n.btn-primary .text-muted {\n  color: color-mix(in srgb, var(--primary-foreground) 50%, transparent);\n}\n\n.btn-primary:not(:disabled):hover {\n  background: color-mix(in srgb, var(--foreground) 80%, transparent);\n  background-clip: padding-box;\n}\n\n.btn-ghost {\n  border-color: transparent;\n  color: var(--muted-foreground);\n  background: transparent;\n}\n\n.btn-ghost:not(:disabled):hover {\n  color: var(--foreground);\n  background: color-mix(in srgb, var(--foreground) 6%, var(--secondary));\n}\n\n.btn:disabled {\n  cursor: not-allowed;\n  opacity: 0.4;\n}\n\n[data-lucide] {\n  stroke-width: 1.6;\n}\n\n.form-label {\n  display: block;\n  margin-bottom: 6px;\n  color: var(--foreground);\n}\n\n.form-control {\n  display: block;\n  width: 100%;\n  min-height: 28px;\n  padding: 0 8px;\n  outline: none;\n  border: 1px solid var(--input);\n  border-radius: var(--radius-lg);\n  corner-shape: superellipse(1.5);\n  color: var(--foreground);\n  background: var(--secondary);\n}\n\n.form-control::placeholder {\n  color: var(--muted-foreground);\n}\n\n.form-control[type=\"file\"] {\n  padding: 0;\n  overflow: hidden;\n  cursor: var(--cursor-interaction, pointer);\n}\n\n.form-control[type=\"file\"]::file-selector-button {\n  min-height: 26px;\n  margin-right: 8px;\n  padding: 0 8px;\n  border: 0;\n  border-right: 1px solid var(--input);\n  color: var(--secondary-foreground);\n  background: var(--secondary);\n  cursor: inherit;\n  font: inherit;\n}\n\n.form-control[type=\"file\"]:not(:disabled):hover::file-selector-button {\n  background: color-mix(in srgb, var(--foreground) 6%, var(--secondary));\n}\n\n.form-control-color[type=\"color\"] {\n  width: 40px;\n  height: 28px;\n  padding: 3px;\n  cursor: var(--cursor-interaction, pointer);\n}\n\n.form-control-color[type=\"color\"]::-webkit-color-swatch-wrapper {\n  padding: 0;\n}\n\n.form-control-color[type=\"color\"]::-webkit-color-swatch {\n  border: 0;\n  border-radius: calc(var(--radius-lg) - 4px);\n  corner-shape: superellipse(1.5);\n}\n\ntextarea.form-control {\n  height: auto;\n  min-height: 72px;\n  padding: 8px 10px;\n  resize: vertical;\n}\n\n.form-control:focus-visible {\n  border-color: var(--ring);\n  box-shadow: inset 0 0 0 1px var(--ring);\n}\n\n.form-control:disabled,\n.form-select:disabled {\n  cursor: not-allowed;\n  opacity: 0.4;\n}\n\n.form-select {\n  appearance: none;\n  display: block;\n  width: 100%;\n  min-height: 28px;\n  margin: 0;\n  padding: 0 32px 0 8px;\n  outline: none;\n  border: 1px solid var(--input);\n  border-radius: var(--radius-lg);\n  corner-shape: superellipse(1.5);\n  color: var(--foreground);\n  background-color: var(--secondary);\n  background-image:\n    linear-gradient(45deg, transparent 50%, var(--muted-foreground) 50%),\n    linear-gradient(135deg, var(--muted-foreground) 50%, transparent 50%);\n  background-position:\n    calc(100% - 14px) 50%,\n    calc(100% - 10px) 50%;\n  background-repeat: no-repeat;\n  background-size: 4px 4px;\n  cursor: var(--cursor-interaction, default);\n}\n\n.form-select:not(:disabled):hover {\n  background-color: color-mix(in srgb, var(--foreground) 6%, var(--secondary));\n}\n\n.form-select:focus-visible {\n  border-color: var(--ring);\n  box-shadow: inset 0 0 0 1px var(--ring);\n}\n\n.form-check {\n  display: flex;\n  min-height: 20px;\n  align-items: center;\n  gap: 6px;\n}\n\n.form-check-input {\n  appearance: none;\n  width: 14px;\n  height: 14px;\n  flex: 0 0 auto;\n  margin: 0;\n  border: 1px solid var(--input);\n  color: var(--primary-foreground);\n  background-color: transparent;\n  cursor: var(--cursor-interaction, default);\n  transition:\n    background-color 150ms,\n    border-color 150ms,\n    box-shadow 150ms;\n}\n\n.form-check:not(.form-switch) .form-check-input[type=\"checkbox\"] {\n  border-color: var(--input);\n  border-radius: var(--radius-sm);\n  corner-shape: superellipse(1.5);\n  background-color: var(--secondary);\n  box-shadow: var(--shadow-sm);\n}\n\n.form-check:not(.form-switch)\n  .form-check-input:not(:disabled):not(:checked):hover {\n  background-color: var(--card);\n}\n\n.form-check:not(.form-switch) .form-check-input[type=\"checkbox\"]:checked {\n  border-color: var(--primary);\n  background-color: var(--primary);\n}\n\n.form-check:not(.form-switch)\n  .form-check-input[type=\"checkbox\"]:checked::before {\n  display: block;\n  width: 100%;\n  height: 100%;\n  background: var(--primary-foreground);\n  content: \"\";\n  mask: var(--checkmark-image) center / 12px 12px no-repeat;\n}\n\n.form-check-input[type=\"radio\"] {\n  width: 14px;\n  height: 14px;\n  border-radius: var(--radius-full);\n}\n\n.form-check-input[type=\"radio\"]:checked {\n  border: 2px solid var(--primary);\n  background:\n    radial-gradient(circle, var(--primary-foreground) 0 2.5px, transparent 3px),\n    var(--primary);\n}\n\n.form-check:not(.form-switch) .form-check-input:focus-visible {\n  outline: 2px solid var(--ring);\n  outline-offset: 2px;\n}\n\n.form-check:not(.form-switch) .form-check-input:disabled {\n  cursor: not-allowed;\n  pointer-events: none;\n}\n\n.form-check:not(.form-switch) .form-check-input:disabled + .form-check-label {\n  cursor: not-allowed;\n}\n\n.form-switch .form-check-input:disabled,\n.form-switch .form-check-input:disabled + .form-check-label {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n\n.form-check-label {\n  color: var(--foreground);\n  cursor: var(--cursor-interaction, default);\n}\n\n.form-switch .form-check-input {\n  position: relative;\n  width: 32px;\n  height: 20px;\n  border: 0;\n  border-radius: var(--radius-full);\n  background: var(--muted);\n  box-shadow: none;\n  transition: background-color 200ms cubic-bezier(0, 0, 0.2, 1);\n}\n\n.form-switch .form-check-input::before {\n  position: absolute;\n  top: 50%;\n  left: 0;\n  width: 16px;\n  height: 16px;\n  box-sizing: border-box;\n  border: 1px solid light-dark(var(--primary-foreground), var(--foreground));\n  border-radius: var(--radius-full);\n  background: light-dark(var(--primary-foreground), var(--foreground));\n  box-shadow: var(--shadow-sm);\n  content: \"\";\n  transform: translate(2px, -50%);\n  transition: transform 200ms cubic-bezier(0, 0, 0.2, 1);\n}\n\n.form-switch .form-check-input:checked {\n  background: var(--primary);\n}\n\n.form-switch .form-check-input:checked::before {\n  transform: translate(14px, -50%);\n}\n\n.form-switch .form-check-input:focus-visible {\n  box-shadow: 0 0 0 2px var(--ring);\n}\n\n.form-range {\n  appearance: none;\n  display: block;\n  width: 100%;\n  height: 28px;\n  flex: 1;\n  margin: 0;\n  padding: 0;\n  outline: none;\n  border: 0;\n  accent-color: var(--primary);\n  background: linear-gradient(\n      color-mix(in srgb, var(--foreground) 7%, transparent),\n      color-mix(in srgb, var(--foreground) 7%, transparent)\n    )\n    center / 100% 2px no-repeat;\n}\n\n.form-range::-webkit-slider-runnable-track {\n  height: 28px;\n  background: transparent;\n}\n\n.form-range::-webkit-slider-thumb {\n  appearance: none;\n  width: 20px;\n  height: 20px;\n  margin-top: 4px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-full);\n  background: light-dark(var(--primary-foreground), var(--foreground));\n}\n\n.form-range:focus-visible::-webkit-slider-thumb {\n  border-color: var(--ring);\n  box-shadow: inset 0 0 0 1px var(--ring);\n}\n\n.form-range::-moz-range-track {\n  height: 28px;\n  background: transparent;\n}\n\n.form-range::-moz-range-thumb {\n  width: 20px;\n  height: 20px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-full);\n  background: light-dark(var(--primary-foreground), var(--foreground));\n}\n\n.form-range:focus-visible::-moz-range-thumb {\n  border-color: var(--ring);\n  box-shadow: inset 0 0 0 1px var(--ring);\n}\n\n.form-range:disabled {\n  cursor: not-allowed;\n  opacity: 0.4;\n}\n\n.btn:not(.btn-primary, .viz-tile):is(\n    [aria-pressed=\"true\"],\n    [aria-selected=\"true\"],\n    .is-selected\n  ) {\n  border-color: var(--primary);\n  color: var(--primary-foreground);\n  background: var(--primary);\n}\n\n.btn.viz-tile:is([aria-pressed=\"true\"], [aria-selected=\"true\"], .is-selected) {\n  border-color: var(--primary);\n  box-shadow: inset 0 0 0 1px var(--primary);\n}\n\n.btn:focus-visible {\n  outline: 2px solid var(--ring);\n  outline-offset: 2px;\n}\n\nsvg {\n  display: block;\n  max-width: 100%;\n  height: auto;\n}\n\n#widget > svg {\n  width: 100%;\n}\n\n.text-warning,\n.text-destructive {\n  color: var(--destructive);\n}\n\nhtml>body{padding:0}\n/* Parent page mirrors theme tokens. Keep a legible standalone SVG fallback. */\n:root {\n  color-scheme: light;\n  --bg: #fff;\n  --ink: #151515;\n  --fg: #292929;\n  --dim: #646464;\n  --line: #ececec;\n  --edge: #ddd;\n  --soft: #f6f6f6;\n  --hover: #eee;\n  --background: var(--bg);\n  --foreground: var(--fg);\n  --border: var(--line);\n  --muted-foreground: var(--dim);\n}\nhtml.night { color-scheme: dark; }\nhtml > body {\n  padding: 0;\n  font: 14px/1.6 var(--ui-font, system-ui, sans-serif);\n  --ic-control: var(--kd-control, 40px);\n  --ic-row: var(--kd-row, 48px);\n  font-variant-numeric: tabular-nums;\n}\n#industry-drawdown-vis { padding: 24px 0 54px; }\n.dashboard-header, .section-heading, .panel-topline {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\nh1, h2, h3 { color: var(--ink); font-size: 19px; font-weight: 640; }\nh1 { font-size: 23px; }\n.eyebrow, .section-kicker { display: none; }\n.lede, .section-heading p, .asof-card { color: var(--dim); font-size: 13px; }\n.lede { margin-top: 5px; }\n.asof-card strong { color: var(--fg); margin-left: 8px; }\n.snapshot-strip { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 10px; }\n.snapshot-card { border-radius: 11px; padding: 18px; background: var(--soft); }\n.snapshot-card span { color: var(--dim); font-size: 12px; }\n.snapshot-card strong, .snapshot-card b { display: block; color: var(--ink); font-weight: 620; }\n.snapshot-card strong { margin-top: 6px; font-size: 15px; }\n.snapshot-card b { font-size: 24px; letter-spacing: -.025em; }\n.hero-panel, .section-block {\n  margin-top: 26px;\n  padding: 22px 0 0;\n  border-top: 1px solid var(--line);\n}\n.select-wrap { min-width: 0; }\n.select-wrap label { display: none; }\n.select-wrap select { padding: 8px 12px; border: 1px solid var(--edge); border-radius: 9px; }\n.detail-heading, .viz-row { display: flex; gap: 10px; align-items: baseline; justify-content: space-between; }\n.detail-note, .trend-note, .text-small { color: var(--dim); font-size: 12px; }\n.trend-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 20px; }\n.trend-grid > section { min-width: 0; }\n.drawdown-scale, .drawdown-row { display: grid; grid-template-columns: 130px minmax(0,1fr) 70px; align-items: center; gap: 14px; padding: 8px 10px; }\n.drawdown-scale, .drawdown-rank, .drawdown-footnote { font-size: 12px; color: var(--dim); }\n.drawdown-scale > span:last-child, .drawdown-value { text-align: right; }\n.drawdown-axis { display: flex; justify-content: space-between; gap: 5px; }\n.drawdown-row { min-height: var(--ic-row); border-top: 1px solid var(--line); }\n\n.drawdown-name { display: flex; gap: 9px; align-items: center; }\n.drawdown-rail { position: relative; overflow: hidden; border-radius: 8px; height: 7px; background: var(--line); }\n.drawdown-bar { position: absolute; right: 0; height: 100%; border-radius: 8px; background: var(--dim); }\n.drawdown-value, .drawdown-name strong { color: var(--ink); font-weight: 600; }\n.drawdown-footnote { margin-top: 10px; }\n.table-responsive { overflow-x: auto; }\n#sector-table { min-width: 650px; font-size: 13px; }\n#sector-table :is(th,td) { height: var(--ic-row); padding: 6px 9px; vertical-align: middle; border-color: var(--line); }\n#sector-table th { color: var(--dim); font-weight: 500; }\n#sector-table :is(th,td):first-child { position: sticky; left: 0; background: var(--bg); font-weight: 600; }\n#sector-table tr:hover > td:first-child { background: var(--soft); }\n@media (max-width: 760px) {\n  #industry-drawdown-vis { padding-top: 12px; }\n  .dashboard-header, .section-heading, .panel-topline { align-items: stretch; flex-direction: column; gap: 7px; }\n  h1 { font-size: 20px; }\n  h2 { font-size: 17px; }\n  .trend-grid, .snapshot-strip { grid-template-columns: minmax(0,1fr); }\n  .snapshot-card { display: grid; grid-template-columns: 1fr auto; padding: 10px 14px; }\n  .snapshot-card strong { margin-top: 0; }\n  .snapshot-card b { grid-column: 2; grid-row: 1 / 3; align-self: center; font-size: 21px; }\n  .drawdown-scale, .drawdown-row { grid-template-columns: 91px minmax(0,1fr) 55px; padding-inline: 2px; gap: 7px; }\n  .drawdown-name { gap: 6px; font-size: 13px; }\n  .drawdown-value { font-size: 13px; }\n  .drawdown-axis span:nth-child(2) { display: none; }\n}\n\n/* Controls, selector portal and charts mounted by industry-charts.tsx. */\nbutton, input { font: inherit; color: inherit; }\nbutton { cursor: pointer; border: 0; background: none; }\n:is(input, button, a, .ic-plot, .ic-group-plot, .table-responsive):focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }\n:is(.ic-plot, .ic-group-plot, .table-responsive, .ic-jump a):focus-visible { outline-offset: -2px; }\n.ic-jump a, .ic-legend button, .ic-reset, .ic-range button, .ic-credit { min-height: var(--ic-control); }\n.ic-jump a, .ic-credit { display: inline-flex; align-items: center; justify-content: center; }\n.ic-credit { overflow-wrap: anywhere; }\n@media (max-width: 760px), (pointer: coarse) {\n  html > body {\n    --ic-control: max(44px, var(--kd-control, 40px));\n    --ic-row: max(44px, var(--kd-row, 48px));\n  }\n}\n.ic-jump, .ic-legend, .ic-key, .ic-selected, .ic-footer, .ic-group-foot { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }\n.ic-jump { margin-bottom: 18px; }\n.ic-jump a, .ic-legend button, .ic-reset {\n  padding: 7px 11px;\n  border: 1px solid var(--edge);\n  border-radius: 9px;\n  color: var(--fg);\n  font-size: 13px;\n}\n.ic-jump a:hover, .ic-legend button:hover, .ic-reset:hover, .ic-selector-trigger:hover { background: var(--soft); text-decoration: none; }\n[data-jump] { cursor: pointer; }\n[data-jump]:hover { background: var(--soft); }\n[data-jump]:focus-visible { outline: 2px solid var(--ink); outline-offset: -2px; }\n.ic-selector-root { display: grid; grid-template-columns: 170px 175px; gap: 8px; }\n.ic-search, .ic-selector-trigger {\n  min-width: 0;\n  min-height: var(--ic-control);\n  padding: 0 11px;\n  border: 1px solid var(--edge);\n  border-radius: 9px;\n  background: var(--bg);\n  color: var(--fg);\n  font-size: 13px;\n}\n.ic-search::placeholder { color: var(--dim); }\n.ic-selector-trigger { display: flex; justify-content: space-between; align-items: center; gap: 8px; }\n.ic-selector-trigger svg { width: 16px; height: 16px; }\n.ic-selector-positioner { z-index: 1000; isolation: isolate; }\n.ic-selector-menu {\n  width: var(--anchor-width);\n  min-width: min(230px, calc(100vw - 12px));\n  max-height: 320px;\n  padding: 5px;\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  background: var(--bg);\n  box-shadow: 0 8px 22px #0002;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.ic-selector-option { display: flex; align-items: center; position: relative; min-height: var(--ic-control); padding: 7px 30px 7px 10px; cursor: pointer; border-radius: 8px; }\n.ic-selector-option[data-highlighted] { background: var(--soft); }\n.ic-selector-option[data-selected] { background: var(--choice); font-weight: 600; }\n.ic-selector-option small { color: var(--dim); font-size: 12px; margin-left: auto; }\n.ic-selector-option svg { position: absolute; right: 10px; width: 14px; height: 14px; }\n.ic-selector-menu [data-slot^=select-scroll] { display: none; }\n.ic-empty { padding: 12px; color: var(--dim); }\n.ic-detail-head, .ic-group-head { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; }\n.ic-caption { display: none; }\n.ic-detail-head h3, .ic-group-head h3 { font-size: 17px; margin-bottom: 4px; }\n.ic-detail-head h3 span, .ic-selected, .ic-group-head p, .ic-group-readout { font-size: 12px; color: var(--dim); font-weight: 450; }\n.ic-selected { margin-bottom: 8px; column-gap: 16px; row-gap: 4px; }\n.ic-selected span, .ic-values b { white-space: nowrap; }\n.ic-selected b { display: inline-block; min-width: 8ch; text-align: end; }\n.ic-selected b, .ic-values b { color: var(--ink); font-weight: 600; }\n.ic-detail-head { align-items: center; flex-wrap: wrap; }\n.ic-detail-head > div:last-child { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n.ic-range { display: flex; background: var(--soft); border-radius: 9px; gap: 3px; padding: 3px; }\n.ic-range button { padding: 6px 11px; font-size: 13px; border-radius: 7px; color: var(--dim); }\n.ic-range button[aria-pressed=true] { background: var(--bg); color: var(--ink); box-shadow: 0 1px 4px #0002; }\n.ic-reset { display: block; font-size: 12px; padding: 6px 10px; }\n.ic-detail-head .ic-reset { color: var(--dim); }\n.ic-summary { margin: 12px 0; display: grid; grid-template-columns: repeat(4,1fr); padding: 16px 0; border-block: 1px solid var(--line); }\n.ic-summary > div { padding-left: 18px; border-left: 1px solid var(--line); }\n.ic-summary > div:first-child { padding-left: 0; border: 0; }\n.ic-summary small, .ic-summary span { color: var(--dim); font-size: 12px; }\n.ic-summary strong { font-size: 19px; color: var(--ink); display: block; font-weight: 620; }\n.ic-summary .ic-loss { color: var(--fall); }\n.ic-summary .ic-up { color: var(--rise); }\n.ic-plot, .ic-group-plot { height: 310px; min-width: 0; width: 100%; }\n.ic-group-plot { height: 220px; }\n:is(.ic-group-plot,.ic-plot) { position:relative }\n:is(.ic-group-plot,.ic-plot):focus-visible::after {\n  content:\"\"; position:absolute; inset:0; z-index:3; pointer-events:none;\n  border:2px solid var(--kd-focus,var(--ink)); border-radius:4px;\n}\n:is(.ic-group-plot,.ic-plot):focus-visible { outline:none }\n.ic-footer, .ic-group-foot { margin-top: 10px; justify-content: space-between; color: var(--dim); font-size: 12px; }\n.ic-credit { color: var(--dim); font-size: 11px; }\n.ic-key i, .ic-legend i { display: inline-block; width: 16px; border-top: 2px solid; margin: 0 5px 3px 0; }\n.ic-key .ic-dashed, .ic-legend .ic-dashed { border-top-style: dashed; }\n.ic-group { border: 1px solid var(--line); border-radius: 14px; padding: 16px; }\n.ic-group-readout { padding: 8px 0; }\n.ic-values { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 126px), 1fr)); gap: 4px 12px; margin-top: 4px; }\n.ic-values span { display: flex; justify-content: space-between; gap: 4px; }\n.ic-empty-plot { min-height: 300px; display: grid; place-items: center; color: var(--dim); }\n.ic-legend { gap: 6px; margin-top: 10px; }\n.ic-legend button { font-size: 12px; padding: 6px 8px; }\n.ic-legend b { margin-left: 6px; }\n.ic-legend button.is-muted { color: var(--dim); text-decoration: line-through; background: var(--soft); }\n.ic-group-foot { border-top: 1px solid var(--line); padding-top: 10px; }\n@media(max-width:760px) {\n  .ic-selected time { flex-basis: 100%; }\n  .ic-detail-head > div:last-child { justify-content: space-between; width: 100%; }\n  .ic-range button { padding-inline: 8px; }\n  .ic-summary { grid-template-columns: 1fr 1fr; row-gap: 12px; }\n  .ic-summary > div:nth-child(3) { padding-left: 0; border: none; }\n  .ic-summary strong { font-size: 17px; }\n  .ic-selector-root { grid-template-columns: 1.15fr 1fr; }\n  .ic-search { font-size: 16px; padding: 0 8px; }\n  .ic-selector-trigger { padding: 0 7px; }\n  .ic-jump { gap: 6px; }\n  .ic-jump a { padding-inline: 6px; font-size: 12px; flex: auto; text-align: center; }\n  .ic-group { padding: 14px 0 0; border: none; border-top: 1px solid var(--line); border-radius: 0; }\n}\n</style>\n</head>\n<body>\n<div id=\"industry-drawdown-vis\">\n  <header class=\"dashboard-header\">\n    <div>\n      <p class=\"eyebrow\">市场结构 · 一年回看</p>\n      <h1>A股 20 个核心行业</h1>\n      <p class=\"lede\">用统一基准查看趋势、相对高点距离与行业分化。</p>\n    </div>\n    <div class=\"asof-card\"><span>数据截止</span><strong id=\"as-of-date\">—</strong></div>\n  </header>\n  <section class=\"snapshot-strip\" aria-label=\"市场摘要\">\n    <div class=\"snapshot-card\"><span>回撤最深</span><strong id=\"worst-name\">—</strong><b id=\"worst-value\">—</b></div>\n    <div class=\"snapshot-card\"><span>最接近一年高点</span><strong id=\"closest-name\">—</strong><b id=\"closest-value\">—</b></div>\n    <div class=\"snapshot-card\"><span>沪深300距高点</span><strong>沪深300</strong><b id=\"benchmark-value\">—</b></div>\n  </section>\n  <section class=\"hero-panel\" aria-label=\"行业明细日线\">\n    <div class=\"panel-topline\">\n      <div><p class=\"section-kicker\">选择一个行业</p><h2>日线趋势</h2></div>\n      <div class=\"select-wrap\"><label for=\"sector-select\">行业</label><select id=\"sector-select\" aria-label=\"选择行业查看日线明细\"></select></div>\n    </div>\n    <div id=\"detail-chart\"></div>\n  </section>\n  <section class=\"section-block\" aria-label=\"回撤排序\">\n    <div class=\"section-heading\"><div><p class=\"section-kicker\">相对位置</p><h2>距一年高点回撤</h2></div><p>越靠左代表当前离过去一年最高收盘点越远。</p></div>\n    <div id=\"drawdown-chart\"></div>\n  </section>\n  <section class=\"section-block\" aria-label=\"行业分组走势\">\n    <div class=\"section-heading\"><div><p class=\"section-kicker\">趋势对比</p><h2>四组行业走势</h2></div><p>起点统一为 100。用左右键逐日查看，点击图例显示或隐藏曲线。</p></div>\n    <div id=\"trend-grid\" class=\"trend-grid\"></div>\n  </section>\n  <section class=\"section-block table-section\" aria-label=\"行业明细表\">\n    <div class=\"section-heading\"><div><p class=\"section-kicker\">完整数据</p><h2>行业明细</h2></div><p>最新收盘与过去一年相对位置。</p></div>\n    <div class=\"table-responsive\" tabindex=\"0\" role=\"region\" aria-label=\"行业明细，可横向滚动\">\n      <table class=\"table table-sm\" id=\"sector-table\">\n        <thead><tr><th scope=\"col\">行业</th><th scope=\"col\" class=\"text-end\">最新收盘</th><th scope=\"col\" class=\"text-end\">一年高收盘</th><th scope=\"col\">高点日期</th><th scope=\"col\" class=\"text-end\">距高点</th><th scope=\"col\" class=\"text-end\">一年涨跌</th></tr></thead>\n        <tbody></tbody>\n      </table>\n    </div>\n  </section>\n</div>\n\n<script>\n(() => {\n  const root = document.getElementById('industry-drawdown-vis');\n  const selector = document.getElementById('sector-select');\n  const detailHost = document.getElementById('detail-chart');\n  const drawdownHost = document.getElementById('drawdown-chart');\n  const trendGrid = document.getElementById('trend-grid');\n  const tableBody = document.querySelector('#sector-table tbody');\n  const asOfDate = document.getElementById('as-of-date');\n  const worstName = document.getElementById('worst-name');\n  const worstValue = document.getElementById('worst-value');\n  const closestName = document.getElementById('closest-name');\n  const closestValue = document.getElementById('closest-value');\n  const benchmarkValue = document.getElementById('benchmark-value');\n  const payload = __INDUSTRY_SNAPSHOT__;\n  const rows = payload.series.filter(item => item.group !== '基准');\n  const benchmark = payload.series.find(item => item.group === '基准');\n  const groups = ['科技', '先进制造', '消费医药', '资源金融'];\n  const seriesColors = ['var(--viz-series-1)', 'var(--viz-series-2)', 'var(--viz-series-3)', 'var(--viz-series-4)', 'var(--viz-series-5)'];\n\n  function renderSummary() {\n    const worst = [...rows].sort((a, b) => a.drawdown - b.drawdown)[0];\n    const closest = [...rows].sort((a, b) => b.drawdown - a.drawdown)[0];\n    asOfDate.textContent = payload.asOf;\n    worstName.textContent = worst.name;\n    worstValue.textContent = `${worst.drawdown.toFixed(1)}%`;\n    closestName.textContent = closest.name;\n    closestValue.textContent = `${closest.drawdown.toFixed(1)}%`;\n    benchmarkValue.textContent = `${benchmark.drawdown.toFixed(1)}%`;\n  }\n  const svgNS = 'http://www.w3.org/2000/svg';\n\n  function make(tag, attrs = {}, content) {\n    const node = document.createElementNS(svgNS, tag);\n    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));\n    if (content !== undefined) node.textContent = content;\n    return node;\n  }\n\n  function html(tag, attrs = {}, content) {\n    const node = document.createElement(tag);\n    Object.entries(attrs).forEach(([key, value]) => {\n      if (key === 'class') node.className = value;\n      else node.setAttribute(key, String(value));\n    });\n    if (content !== undefined) node.textContent = content;\n    return node;\n  }\n\n  function addText(svg, x, y, text, attrs = {}) {\n    svg.appendChild(make('text', {\n      x, y, fill: 'var(--muted-foreground)', 'font-size': 11, 'font-family': 'system-ui, sans-serif', ...attrs\n    }, text));\n  }\n\n  function format(value) {\n    return Number(value).toLocaleString('zh-CN', { maximumFractionDigits: 2 });\n  }\n\n  function pct(value) {\n    return `${value >= 0 ? '+' : ''}${Number(value).toFixed(1)}%`;\n  }\n\n  function points(series, x, y, normalize = false) {\n    const base = series.daily[0][1];\n    return series.daily.map(([date, close]) => `${x(date).toFixed(1)},${y(normalize ? close / base * 100 : close).toFixed(1)}`).join(' ');\n  }\n\n  function movingAverage(series, size = 20) {\n    return series.daily.map(([date], index) => {\n      const from = Math.max(0, index - size + 1);\n      const values = series.daily.slice(from, index + 1).map(row => row[1]);\n      return [date, values.reduce((sum, value) => sum + value, 0) / values.length];\n    });\n  }\n\n  function renderDetail(item) {\n    detailHost.replaceChildren();\n    const heading = html('div', { class: 'detail-heading' });\n    heading.appendChild(html('h3', {}, item.name));\n    heading.appendChild(html('p', { class: 'detail-note' }, `近一年日收盘 · 20日均线 · 距高点 ${item.drawdown.toFixed(1)}%`));\n    detailHost.appendChild(heading);\n    const width = 720;\n    const height = 320;\n    const left = 55;\n    const right = 18;\n    const top = 16;\n    const bottom = 38;\n    const averages = movingAverage(item);\n    const values = [...item.daily.map(row => row[1]), ...averages.map(row => row[1])];\n    const rawMin = Math.min(...values);\n    const rawMax = Math.max(...values);\n    const padding = Math.max((rawMax - rawMin) * 0.12, rawMax * 0.02);\n    const yMin = rawMin - padding;\n    const yMax = rawMax + padding;\n    const start = Date.parse(item.start);\n    const end = Date.parse(item.end);\n    const x = date => left + ((Date.parse(date) - start) / (end - start)) * (width - left - right);\n    const y = value => top + (yMax - value) / (yMax - yMin) * (height - top - bottom);\n    const svg = make('svg', {\n      viewBox: `0 0 ${width} ${height}`, width: '100%', role: 'img',\n      'aria-labelledby': 'detail-svg-title detail-svg-desc'\n    });\n    svg.appendChild(make('title', { id: 'detail-svg-title' }, `${item.name}最近一年日线收盘与20日均线`));\n    svg.appendChild(make('desc', { id: 'detail-svg-desc' }, `截至${item.end}收盘${format(item.current)}；一年最高收盘${format(item.high)}，出现在${item.highDate}，当前距高点${item.drawdown.toFixed(1)}%。`));\n    const ticks = 5;\n    for (let i = 0; i < ticks; i += 1) {\n      const value = yMin + (yMax - yMin) * i / (ticks - 1);\n      const yy = y(value);\n      svg.appendChild(make('line', { x1: left, y1: yy, x2: width - right, y2: yy, stroke: 'var(--border)', 'stroke-width': 1 }));\n      addText(svg, left - 7, yy + 4, format(value), { 'text-anchor': 'end' });\n    }\n    [item.start, ...['2026-01-01', '2026-04-01', '2026-07-01'].filter(date => date > item.start && date < item.end), item.end].forEach((date, index, dates) => {\n      const xx = x(date);\n      svg.appendChild(make('line', { x1: xx, y1: top, x2: xx, y2: height - bottom, stroke: 'var(--border)', 'stroke-width': 1 }));\n      addText(svg, xx, height - 11, date.slice(2), { 'text-anchor': index === 0 ? 'start' : index === dates.length - 1 ? 'end' : 'middle' });\n    });\n    svg.appendChild(make('polyline', { points: points(item, x, y), fill: 'none', stroke: 'var(--viz-series-1)', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));\n    const maPoints = averages.map(([date, value]) => `${x(date).toFixed(1)},${y(value).toFixed(1)}`).join(' ');\n    svg.appendChild(make('polyline', { points: maPoints, fill: 'none', stroke: 'var(--viz-series-2)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));\n    const highX = x(item.highDate);\n    const highY = y(item.high);\n    svg.appendChild(make('line', { x1: highX, y1: top, x2: highX, y2: height - bottom, stroke: 'var(--muted-foreground)', 'stroke-width': 1, 'stroke-dasharray': '3 3' }));\n    svg.appendChild(make('circle', { cx: highX, cy: highY, r: 4, fill: 'var(--viz-series-1)' }));\n    addText(svg, Math.max(110, Math.min(width - 110, highX)), Math.max(top + 11, highY - 8), `高 ${format(item.high)} · ${item.highDate.slice(5)}`, { 'text-anchor': 'middle', fill: 'var(--foreground)', 'font-weight': 500 });\n    const currentX = x(item.end);\n    const currentY = y(item.current);\n    svg.appendChild(make('circle', { cx: currentX, cy: currentY, r: 4, fill: 'var(--viz-series-1)' }));\n    addText(svg, currentX - 3, Math.max(top + 24, currentY - 8), `现 ${format(item.current)} · ${item.drawdown.toFixed(1)}%`, { 'text-anchor': 'end', fill: 'var(--foreground)', 'font-weight': 500 });\n    detailHost.appendChild(svg);\n    const legend = html('div', { class: 'viz-row', 'aria-label': '日线图例' });\n    legend.appendChild(html('span', { class: 'text-small' }, `实线：日收盘｜虚线：20日均线｜一年涨跌：${pct(item.return1y)}`));\n    detailHost.appendChild(legend);\n  }\n\n  function renderDrawdown() {\n    const ranked = [...rows].sort((a, b) => a.drawdown - b.drawdown);\n    const maxMagnitude = Math.max(1, Math.ceil(Math.max(...ranked.map(item => Math.abs(item.drawdown))) / 10) * 10);\n    const scale = html('div', { class: 'drawdown-scale', 'aria-hidden': 'true' });\n    scale.appendChild(html('span', {}, '行业'));\n    const axis = html('div', { class: 'drawdown-axis' });\n    axis.append(html('span', {}, `−${maxMagnitude}%`), html('span', {}, '距一年高点'), html('span', {}, '0%'));\n    scale.append(axis, html('span', {}, '回撤'));\n    const list = html('div', { class: 'drawdown-list', role: 'list', 'aria-label': `20 个核心行业距一年最高收盘点的回撤，截至 ${payload.asOf}` });\n    ranked.forEach((item, index) => {\n      const row = html('div', { class: 'drawdown-row', role: 'listitem', 'aria-label': `${item.name}，回撤 ${item.drawdown.toFixed(1)}%` });\n      const name = html('div', { class: 'drawdown-name' });\n      name.append(html('span', { class: 'drawdown-rank', 'aria-hidden': 'true' }, String(index + 1).padStart(2, '0')), html('strong', {}, item.name));\n      const rail = html('div', { class: 'drawdown-rail', 'aria-hidden': 'true' });\n      const bar = html('span', { class: 'drawdown-bar' });\n      bar.style.width = `${Math.min(100, Math.abs(item.drawdown) / maxMagnitude * 100)}%`;\n      rail.appendChild(bar);\n      const value = html('strong', { class: 'drawdown-value' }, `${item.drawdown.toFixed(1)}%`);\n      row.append(name, rail, value);\n      list.appendChild(row);\n    });\n    drawdownHost.replaceChildren(scale, list, html('p', { class: 'drawdown-footnote' }, `按距一年最高收盘点从大到小排列 · 数据截至 ${payload.asOf} 收盘`));\n  }\n\n  function renderTrend(groupName, groupIndex) {\n    const groupRows = rows.filter(item => item.group === groupName);\n    const wrap = html('section', { 'aria-label': `${groupName}一年走势` });\n    wrap.appendChild(html('h3', {}, groupName));\n    wrap.appendChild(html('p', { class: 'trend-note' }, '五个行业，起点=100'));\n    const width = 640;\n    const height = 270;\n    const left = 42;\n    const right = 15;\n    const top = 12;\n    const bottom = 32;\n    const normalized = [...groupRows, benchmark].flatMap(item => item.daily.map(([, value]) => value / item.daily[0][1] * 100));\n    const yMin = Math.floor((Math.min(...normalized) - 5) / 20) * 20;\n    const yMax = Math.ceil((Math.max(...normalized) + 5) / 20) * 20;\n    const start = Date.parse(payload.start);\n    const end = Date.parse(payload.asOf);\n    const x = date => left + ((Date.parse(date) - start) / (end - start)) * (width - left - right);\n    const y = value => top + (yMax - value) / (yMax - yMin) * (height - top - bottom);\n    const svg = make('svg', { viewBox: `0 0 ${width} ${height}`, width: '100%', role: 'img', 'aria-labelledby': `trend-title-${groupIndex} trend-desc-${groupIndex}` });\n    svg.appendChild(make('title', { id: `trend-title-${groupIndex}` }, `${groupName}五个行业的近一年日线标准化走势`));\n    svg.appendChild(make('desc', { id: `trend-desc-${groupIndex}` }, `${groupRows.map(item => item.name).join('、')}，另以虚线显示沪深300。纵轴为起始收盘价归一后的指数。`));\n    Array.from({ length: 5 }, (_, i) => yMin + (yMax - yMin) * i / 4).forEach(tick => {\n      const yy = y(tick);\n      svg.appendChild(make('line', { x1: left, y1: yy, x2: width - right, y2: yy, stroke: 'var(--border)', 'stroke-width': 1 }));\n      addText(svg, left - 6, yy + 4, tick, { 'text-anchor': 'end' });\n    });\n    [payload.start, ...['2026-01-01'].filter(date => date > payload.start && date < payload.asOf), payload.asOf].forEach((date, index, dates) => {\n      const xx = x(date);\n      svg.appendChild(make('line', { x1: xx, y1: top, x2: xx, y2: height - bottom, stroke: 'var(--border)', 'stroke-width': 1 }));\n      addText(svg, xx, height - 10, date.slice(2), { 'text-anchor': index === 0 ? 'start' : index === dates.length - 1 ? 'end' : 'middle' });\n    });\n    svg.appendChild(make('polyline', { points: points(benchmark, x, y, true), fill: 'none', stroke: 'var(--muted-foreground)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4', opacity: 0.9 }));\n    groupRows.forEach((item, index) => svg.appendChild(make('polyline', { points: points(item, x, y, true), fill: 'none', stroke: seriesColors[index], 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })));\n    wrap.appendChild(svg);\n    const legend = html('div', { class: 'viz-row', 'aria-label': `${groupName}图例` });\n    groupRows.forEach((item, index) => {\n      const label = html('span', { class: 'text-small' }, `${item.name} ${pct(item.return1y)}`);\n      const swatch = document.createElement('span');\n      swatch.setAttribute('aria-hidden', 'true');\n      swatch.style.display = 'inline-block';\n      swatch.style.width = '10px';\n      swatch.style.height = '3px';\n      swatch.style.marginRight = '4px';\n      swatch.style.verticalAlign = 'middle';\n      swatch.style.background = seriesColors[index];\n      label.prepend(swatch);\n      legend.appendChild(label);\n    });\n    legend.appendChild(html('span', { class: 'text-small' }, '虚线：沪深300'));\n    wrap.appendChild(legend);\n    trendGrid.appendChild(wrap);\n  }\n\n  function renderTable() {\n    [...rows].sort((a, b) => a.drawdown - b.drawdown).forEach(item => {\n      const tr = document.createElement('tr');\n      [item.name, format(item.current), format(item.high), item.highDate, `${item.drawdown.toFixed(1)}%`, pct(item.return1y)].forEach((value, index) => {\n        const cell = document.createElement('td');\n        cell.textContent = value;\n        if (index === 1 || index === 2 || index === 4 || index === 5) cell.className = 'text-end text-nowrap';\n        tr.appendChild(cell);\n      });\n      tableBody.appendChild(tr);\n    });\n  }\n\n  rows.forEach(item => selector.appendChild(html('option', { value: item.name }, item.name)));\n  selector.value = '半导体';\n  selector.addEventListener('change', event => renderDetail(rows.find(item => item.name === event.target.value)));\n  renderSummary();\n  renderDetail(rows.find(item => item.name === selector.value));\n  renderDrawdown();\n  groups.forEach(renderTrend);\n  renderTable();\n})();\n<\/script>\n\n\n\n<script>\n(() => {\n  if (window.FloatingUIDOM == null) {\n    return;\n  }\n  const { autoUpdate, computePosition, flip, offset, shift, size } =\n    window.FloatingUIDOM;\n  const tooltipPlacements = new Set([\"top\", \"right\", \"bottom\", \"left\"]);\n  const tooltipId = `codex-visualization-tooltip-${\n    window.crypto?.randomUUID?.() ?? Date.now().toString(36)\n  }`;\n  const tooltipGap = 5;\n  const hoverDelay = 700;\n  const skipDelay = 300;\n  let activeTrigger = null;\n  let pendingTrigger = null;\n  let tooltip = null;\n  let openTimeout = null;\n  let autoUpdateCleanup = null;\n  let positionRequest = 0;\n  let skipDelayUntil = 0;\n\n  const getTrigger = (target) =>\n    target?.nodeType === Node.ELEMENT_NODE\n      ? target.closest(\"[data-tooltip]\")\n      : null;\n  const containsTarget = (trigger, target) =>\n    target?.nodeType != null && trigger.contains(target);\n  const getContent = (trigger) =>\n    trigger.getAttribute(\"data-tooltip\")?.trim() ?? \"\";\n  const getPlacement = (trigger) => {\n    const placement = trigger.getAttribute(\"data-tooltip-placement\");\n    return tooltipPlacements.has(placement) ? placement : \"top\";\n  };\n  const getTooltip = () => {\n    if (tooltip == null) {\n      tooltip = document.createElement(\"div\");\n      tooltip.id = tooltipId;\n      tooltip.className = \"tooltip\";\n      tooltip.setAttribute(\"role\", \"tooltip\");\n    }\n    return tooltip;\n  };\n  const setDescribedBy = (trigger, described) => {\n    const ids = new Set(\n      (trigger.getAttribute(\"aria-describedby\") ?? \"\")\n        .split(/\\s+/)\n        .filter(Boolean),\n    );\n    if (described) {\n      ids.add(tooltipId);\n    } else {\n      ids.delete(tooltipId);\n    }\n    if (ids.size === 0) {\n      trigger.removeAttribute(\"aria-describedby\");\n    } else {\n      trigger.setAttribute(\"aria-describedby\", [...ids].join(\" \"));\n    }\n  };\n  const clearOpenTimeout = () => {\n    if (openTimeout != null) {\n      window.clearTimeout(openTimeout);\n      openTimeout = null;\n    }\n    pendingTrigger = null;\n  };\n  const closeTooltip = (activateSkipDelay = true) => {\n    clearOpenTimeout();\n    positionRequest += 1;\n    autoUpdateCleanup?.();\n    autoUpdateCleanup = null;\n    if (activeTrigger == null) {\n      return;\n    }\n    setDescribedBy(activeTrigger, false);\n    activeTrigger = null;\n    tooltip?.remove();\n    if (activateSkipDelay) {\n      skipDelayUntil = Date.now() + skipDelay;\n    }\n  };\n  const updatePosition = (trigger, floating) => {\n    const request = ++positionRequest;\n    void computePosition(trigger, floating, {\n      middleware: [\n        offset(tooltipGap),\n        flip({ padding: tooltipGap }),\n        shift({ padding: tooltipGap }),\n        size({\n          padding: tooltipGap,\n          apply({ availableHeight, availableWidth, elements }) {\n            elements.floating.style.setProperty(\n              \"--tooltip-available-width\",\n              `${Math.max(0, availableWidth)}px`,\n            );\n            elements.floating.style.setProperty(\n              \"--tooltip-available-height\",\n              `${Math.max(0, availableHeight)}px`,\n            );\n          },\n        }),\n      ],\n      placement: getPlacement(trigger),\n      strategy: \"fixed\",\n    })\n      .then(({ x, y }) => {\n        if (activeTrigger !== trigger || request !== positionRequest) {\n          return;\n        }\n        const scale = window.devicePixelRatio || 1;\n        floating.style.transform = `translate(${Math.round(x * scale) / scale}px, ${Math.round(y * scale) / scale}px)`;\n        floating.style.visibility = \"visible\";\n      })\n      .catch(() => {\n        if (activeTrigger === trigger && request === positionRequest) {\n          closeTooltip(false);\n        }\n      });\n  };\n  const openTooltip = (trigger) => {\n    const content = getContent(trigger);\n    if (!trigger.isConnected || content.length === 0) {\n      return;\n    }\n    clearOpenTimeout();\n    if (activeTrigger === trigger) {\n      return;\n    }\n    closeTooltip();\n    const floating = getTooltip();\n    floating.textContent = content;\n    floating.style.visibility = \"hidden\";\n    floating.style.transform = \"translate(0, 0)\";\n    document.body.appendChild(floating);\n    activeTrigger = trigger;\n    setDescribedBy(trigger, true);\n    autoUpdateCleanup = autoUpdate(trigger, floating, () => {\n      updatePosition(trigger, floating);\n    });\n  };\n  const requestOpen = (trigger, immediate = false) => {\n    if (\n      getContent(trigger).length === 0 ||\n      activeTrigger === trigger ||\n      pendingTrigger === trigger\n    ) {\n      return;\n    }\n    clearOpenTimeout();\n    pendingTrigger = trigger;\n    const delay =\n      immediate || activeTrigger != null || Date.now() < skipDelayUntil\n        ? 0\n        : hoverDelay;\n    if (delay === 0) {\n      openTooltip(trigger);\n      return;\n    }\n    openTimeout = window.setTimeout(() => {\n      openTimeout = null;\n      pendingTrigger = null;\n      openTooltip(trigger);\n    }, delay);\n  };\n  const handlePointerOpen = (event) => {\n    if (event.pointerType === \"touch\") {\n      return;\n    }\n    const trigger = getTrigger(event.target);\n    if (trigger == null || containsTarget(trigger, event.relatedTarget)) {\n      return;\n    }\n    requestOpen(trigger);\n  };\n  const handleLeave = (event) => {\n    const trigger = getTrigger(event.target);\n    if (trigger == null || containsTarget(trigger, event.relatedTarget)) {\n      return;\n    }\n    if (activeTrigger === trigger || pendingTrigger === trigger) {\n      closeTooltip();\n    }\n  };\n  const handleFocusIn = (event) => {\n    const trigger = getTrigger(event.target);\n    if (trigger?.matches(\":focus-visible\")) {\n      requestOpen(trigger, true);\n    }\n  };\n  const handleKeyDown = (event) => {\n    if (event.key === \"Escape\") {\n      closeTooltip();\n    }\n  };\n  const handleContextMenu = (event) => {\n    const trigger = getTrigger(event.target);\n    if (activeTrigger === trigger || pendingTrigger === trigger) {\n      closeTooltip();\n    }\n  };\n  const destroy = () => {\n    closeTooltip(false);\n    document.removeEventListener(\"pointerover\", handlePointerOpen);\n    document.removeEventListener(\"pointerout\", handleLeave);\n    document.removeEventListener(\"focusin\", handleFocusIn);\n    document.removeEventListener(\"focusout\", handleLeave);\n    document.removeEventListener(\"keydown\", handleKeyDown);\n    document.removeEventListener(\"contextmenu\", handleContextMenu);\n    tooltip = null;\n  };\n\n  document.addEventListener(\"pointerover\", handlePointerOpen);\n  document.addEventListener(\"pointerout\", handleLeave);\n  document.addEventListener(\"focusin\", handleFocusIn);\n  document.addEventListener(\"focusout\", handleLeave);\n  document.addEventListener(\"keydown\", handleKeyDown);\n  document.addEventListener(\"contextmenu\", handleContextMenu);\n  window.addEventListener(\"pagehide\", destroy, { once: true });\n})();\n<\/script>\n<script>\n(() => {\n  const initialize = () => {\n    globalThis.lucide?.createIcons({ attrs: { width: 16, height: 16 } });\n  };\n  if (globalThis.lucide != null) {\n    initialize();\n    return;\n  }\n  document\n    .getElementById(\"codex-visualization-lucide\")\n    ?.addEventListener(\"load\", initialize, { once: true });\n})();\n<\/script>\n\n</body>\n</html>\n";
// src/industry-view.tsx
async function F(e) {
	let n = await fetch(t + "industry-data.json", {
		cache: "no-store",
		signal: AbortSignal.timeout(15e3)
	});
	if (!n.ok) throw Error();
	let r = await n.json();
	if (!i(r, "A")) {
		(0, y.createRoot)(e).render(/* @__PURE__ */ (0, b.jsxs)("main", {
			className: "ds-main",
			children: [/* @__PURE__ */ (0, b.jsx)("p", {
				className: "ds-alert",
				role: "alert",
				children: "A 股行业数据不完整或日期不一致，已暂停展示排名和图表。"
			}), /* @__PURE__ */ (0, b.jsx)("button", {
				className: "retry",
				onClick: () => location.reload(),
				children: "重新读取"
			})]
		}));
		return;
	}
	let a = document.createElement("div"), s = document.createElement("iframe");
	s.id = "chart-frame", s.title = "A 股 20 行业一年走势", s.setAttribute("sandbox", "allow-scripts allow-same-origin"), s.referrerPolicy = "no-referrer", s.addEventListener("load", () => {
		let e = s.contentDocument;
		if (!e?.querySelector("#sector-select")) return;
		let t = () => {
			let t = getComputedStyle(document.body);
			for (let n of [
				"--bg",
				"--ink",
				"--fg",
				"--dim",
				"--soft",
				"--hover",
				"--edge",
				"--line",
				"--choice",
				"--rise",
				"--fall",
				"--ui-font",
				"--kd-control",
				"--kd-row",
				"--kd-focus",
				"--kd-border"
			]) e.documentElement.style.setProperty(n, t.getPropertyValue(n));
			for (let t of ["night", "roomy"]) e.documentElement.classList.toggle(t, document.documentElement.classList.contains(t));
		};
		t();
		let n = new MutationObserver(t);
		n.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["class", "data-density"]
		}), window.addEventListener("resize", t), s.contentWindow?.addEventListener("pagehide", () => {
			n.disconnect(), window.removeEventListener("resize", t);
		}, { once: !0 }), N(s, r), (0, y.createRoot)(a).render(/* @__PURE__ */ (0, b.jsx)("div", {
			className: "ds-main ds-sector-outer",
			children: /* @__PURE__ */ (0, b.jsx)(o, {
				data: r.series,
				snapshot: /* @__PURE__ */ (0, b.jsxs)("span", {
					className: "industry-status",
					role: "status",
					children: [r.asOf, " 收盘快照 · 盘中请核对最新行情"]
				}),
				onJump: (e) => {
					let t = s.contentDocument, n = t.querySelector("select");
					n.value = e, n.dispatchEvent(new Event("change", { bubbles: !0 })), t.querySelector(".hero-panel")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
				}
			})
		}));
	}, { once: !0 }), s.srcdoc = P.replace("__INDUSTRY_SNAPSHOT__", () => JSON.stringify(r).replaceAll("<", "\\u003c")), e.replaceChildren(a, s);
}
export { F as mount };
