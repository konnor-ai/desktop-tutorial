import { a as e, c as t, i as n, n as r, o as i, r as a, s as o, t as s } from "./plot-theme-mRBv3Wig.js";
import { t as c } from "./sectors-DGXBtSCy.js";
import { Ct as l, et as u, h as d, n as f, q as p, xt as m } from "./preferences-CuFioREr.js";
// src/trade-import.ts
function h(e) {
	let t = [], n = [], r = "", i = !1, a = !1;
	if (e = e.replace(/^\uFEFF/, ""), e.length > 2e6) throw Error("文件超过 2 MB");
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if (i) s === "\"" && e[o + 1] === "\"" ? (r += "\"", o++) : s === "\"" ? (i = !1, a = !0) : r += s;
		else {
			if (a && s !== "," && s !== "\n" && s !== "\r" && s !== " " && s !== "	") throw Error("CSV 引号格式有误");
			if (s === "\"") {
				if (r.trim()) throw Error("CSV 引号格式有误");
				r = "", i = !0, a = !1;
			} else s === "," ? (n.push(r.trim()), r = "", a = !1) : s === "\n" || s === "\r" ? (s === "\r" && e[o + 1] === "\n" && o++, n.push(r.trim()), n.some((e) => e) && t.push(n), n = [], r = "", a = !1) : a || (r += s);
		}
	}
	if (i) throw Error("CSV 引号未闭合");
	if (n.push(r.trim()), n.some((e) => e) && t.push(n), t.length < 2) throw Error("文件需要表头和至少一条成交");
	if (t.length > 20001) throw Error("文件超过 2 万条记录");
	return t;
}
var g = {
	symbol: [
		"symbol",
		"ticker",
		"股票代码",
		"证券代码",
		"代码",
		"标的代码"
	],
	side: [
		"side",
		"action",
		"direction",
		"买卖方向",
		"交易方向",
		"方向",
		"买卖"
	],
	quantity: [
		"quantity",
		"qty",
		"shares",
		"成交数量",
		"成交股数",
		"数量"
	],
	price: [
		"price",
		"fill price",
		"成交价格",
		"成交价",
		"价格"
	],
	time: [
		"time",
		"datetime",
		"execution time",
		"trade time",
		"成交时间",
		"成交日期时间",
		"交易时间"
	],
	id: [
		"id",
		"trade id",
		"execution id",
		"成交编号",
		"成交号",
		"交易编号"
	]
};
function _(e) {
	let t = (t) => e.findIndex((e) => g[t].includes(e.trim().toLowerCase()));
	return {
		symbol: t("symbol"),
		side: t("side"),
		quantity: t("quantity"),
		price: t("price"),
		time: t("time"),
		id: t("id")
	};
}
function v(e) {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "America/New_York",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(new Date(e));
}
function y(e, t, n) {
	if (!n.trim()) throw Error("请选择账户");
	let r = [
		"symbol",
		"side",
		"quantity",
		"price",
		"time"
	];
	if (r.some((e) => t[e] < 0)) throw Error("请指定全部必需字段");
	if (new Set(r.map((e) => t[e])).size !== r.length) throw Error("必需字段不能共用一列");
	return e.slice(1).map((e, r) => {
		let i = (n) => e[t[n]]?.trim() || "", a = i("symbol").toUpperCase().replace(/\.US$/, ""), o = {
			BUY: "BUY",
			B: "BUY",
			买入: "BUY",
			买: "BUY",
			SELL: "SELL",
			S: "SELL",
			卖出: "SELL",
			卖: "SELL"
		}[i("side").toUpperCase()], s = Number(i("quantity").replace(/,/g, "")), c = Number(i("price").replace(/[$,]/g, "")), l = i("time").replace(" ", "T");
		if (!/(Z|[+-]\d\d:\d\d)$/i.test(l)) throw Error(`第 ${r + 2} 行时间须带时区，例如 2026-11-27T10:30:00-05:00`);
		let u = Date.parse(l);
		if (!/^[A-Z][A-Z0-9.\-]{0,14}$/.test(a) || !o || !Number.isFinite(s) || s <= 0 || !Number.isFinite(c) || c <= 0 || !Number.isFinite(u)) throw Error(`第 ${r + 2} 行的代码、方向、数量、价格或时间无效`);
		l = new Date(u).toISOString();
		let d = i("id");
		return {
			id: d ? `import:${n}:${d}` : `import:${n}:${a}:${o}:${s}:${c}:${l}`,
			symbol: a,
			side: o,
			quantity: s,
			price: c,
			time: l,
			date: v(l),
			source: n
		};
	});
}
function b(e, t) {
	let n = new Map(e.map((e) => [e.id, e])), r = 0;
	for (let e of t) {
		let t = n.get(e.id);
		if (t) {
			if (JSON.stringify(t) !== JSON.stringify(e)) throw Error("相同成交编号对应不同数据，请核对文件");
			r++;
		} else n.set(e.id, e);
	}
	return {
		trades: [...n.values()],
		duplicates: r
	};
}
async function x(e, t) {
	let n = Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/") + "="), (e) => e.charCodeAt(0)), r = await crypto.subtle.importKey("raw", n, "AES-GCM", !1, ["encrypt"]), i = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), a = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: i,
		additionalData: new TextEncoder().encode("jybd-trades-v1")
	}, r, new TextEncoder().encode(JSON.stringify(e))), o = new Uint8Array(i.length + a.byteLength);
	return o.set(i), o.set(new Uint8Array(a), 12), btoa(Array.from(o, (e) => String.fromCharCode(e)).join(""));
}
async function S(e, t) {
	let n = Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/") + "="), (e) => e.charCodeAt(0)), r = await crypto.subtle.importKey("raw", n, "AES-GCM", !1, ["decrypt"]), i = Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), a = await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: i.slice(0, 12),
		additionalData: new TextEncoder().encode("jybd-trades-v1")
	}, r, i.slice(12)), o = JSON.parse(new TextDecoder().decode(a));
	if (!Array.isArray(o)) throw Error("本机记录格式错误");
	return o;
}
function C(e, t) {
	let n = new Map(e.map((e) => [`${e.source}:${e.id}`, e])), r = [...e], i = 0, a = 0;
	for (let e of t) {
		let t = e.id.startsWith("import:") ? e.id.slice(7) : "", o = t ? n.get(`${e.source}:${t}`) : void 0;
		o ? o.symbol === e.symbol && o.side === e.side && o.quantity === e.quantity && o.price === e.price && Date.parse(o.time) === Date.parse(e.time) ? i++ : a++ : r.push(e);
	}
	return {
		trades: r,
		duplicates: i,
		conflicts: a
	};
}
// src/TradeImport.tsx
var w = /* @__PURE__ */ l(m()), T = f(), E = "jybd-imported-trades-v1", D = {
	symbol: "股票代码",
	side: "买卖方向",
	quantity: "成交数量",
	price: "成交价格",
	time: "成交时间（含时区）",
	id: "成交编号（可选）"
};
function O({ brokerTrades: e, onChange: t }) {
	let [n, r] = w.useState([]), [i, a] = w.useState([]), [o, s] = w.useState({
		symbol: -1,
		side: -1,
		quantity: -1,
		price: -1,
		time: -1,
		id: -1
	}), [c, l] = w.useState(""), [u, d] = w.useState(""), [f, m] = w.useState(!1), [g, v] = w.useState(null), [C, O] = w.useState("");
	w.useEffect(() => {
		let e = !1;
		return (async () => {
			try {
				let n = localStorage.getItem(E), i = p();
				if (n && !i) throw Error("本机成交记录密钥不可用");
				let a = n ? await S(n, i) : [];
				e || (r(a), t(a), m(!0));
			} catch {
				e || d("本机成交记录解密失败；已保留原数据，请检查解锁密钥。");
			}
		})(), () => {
			e = !0;
		};
	}, [t]);
	let k = async (e) => {
		d(""), O(""), v(null);
		try {
			let t = e.target.files?.[0];
			if (!t) return;
			if (t.size > 2e6) throw Error("文件超过 2 MB");
			let n = h(new TextDecoder("utf-8", { fatal: !0 }).decode(await t.arrayBuffer()));
			a(n), s(_(n[0]));
		} catch (e) {
			a([]), d(e instanceof Error ? e.message : "读取失败，请使用 UTF-8 CSV 文件");
		}
		e.target.value = "";
	}, A = () => {
		try {
			d("");
			let t = y(i, o, c), r = b(n, t), a = t.filter((t) => e.some((e) => e.source === t.source && e.symbol === t.symbol && e.side === t.side && e.quantity === t.quantity && e.price === t.price && Date.parse(e.time) === Date.parse(t.time)));
			if (a.length) throw Error(`发现 ${a.length} 笔与已读取券商记录完全相同，请移除重复行后重试；不同来源不会自动合并。`);
			v(t), O(`共 ${t.length} 笔，其中 ${r.duplicates} 笔与本机记录重复；保存后新增 ${t.length - r.duplicates} 笔。没有成交编号时，同账户、代码、方向、数量、价格及时间完全相同会视为重复，请核对。`);
		} catch (e) {
			v(null), d(e instanceof Error ? e.message : "校验失败");
		}
	}, j = async () => {
		if (g && f) try {
			let e = p();
			if (!e) throw Error("请先解锁报告");
			let i = b(n, g), o = await x(i.trades, e);
			localStorage.setItem(E, o), r(i.trades), t(i.trades), v(null), a([]), d(""), O(`已加密保存到当前浏览器，共 ${i.trades.length} 笔。`);
		} catch (e) {
			d(e instanceof Error ? e.message : "加密保存失败，原记录未变");
		}
	};
	return /* @__PURE__ */ (0, T.jsxs)("details", {
		className: "trade-import",
		children: [
			/* @__PURE__ */ (0, T.jsxs)("summary", { children: ["导入其他账户成交记录 ", /* @__PURE__ */ (0, T.jsxs)("small", { children: [
				"本机加密 · ",
				n.length,
				" 笔"
			] })] }),
			/* @__PURE__ */ (0, T.jsx)("p", { children: "选择券商导出的 UTF-8 CSV，确认列对应关系后预览。记录只在此浏览器加密保存，不上传、不同步到其他设备；清除浏览器数据会丢失。" }),
			/* @__PURE__ */ (0, T.jsxs)("p", { children: [
				"仅导入已成交的美股记录；只有网站已有个股可在其图表中显示。时间需包含时区，例如 ",
				/* @__PURE__ */ (0, T.jsx)("code", { children: "2026-11-27T10:30:00-05:00" }),
				"；导出文件若不含时区，请先核对并补上。支持中英文列名，也可手动对应。原始券商格式和编码可能不同。"
			] }),
			/* @__PURE__ */ (0, T.jsxs)("div", {
				className: "import-controls",
				children: [/* @__PURE__ */ (0, T.jsxs)("label", { children: ["账户 ", /* @__PURE__ */ (0, T.jsxs)("select", {
					value: c,
					onChange: (e) => {
						l(e.target.value), v(null);
					},
					children: [
						/* @__PURE__ */ (0, T.jsx)("option", {
							value: "",
							children: "请选择账户"
						}),
						/* @__PURE__ */ (0, T.jsx)("option", { children: "富途" }),
						/* @__PURE__ */ (0, T.jsx)("option", { children: "BBAE" }),
						/* @__PURE__ */ (0, T.jsx)("option", { children: "盈透" }),
						/* @__PURE__ */ (0, T.jsx)("option", { children: "长桥" })
					]
				})] }), /* @__PURE__ */ (0, T.jsxs)("label", {
					className: "import-file",
					children: ["选择 CSV ", /* @__PURE__ */ (0, T.jsx)("input", {
						type: "file",
						accept: ".csv,text/csv",
						onChange: (e) => void k(e),
						disabled: !f
					})]
				})]
			}),
			i.length > 0 && /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [/* @__PURE__ */ (0, T.jsx)("div", {
				className: "import-map",
				children: Object.keys(D).map((e) => /* @__PURE__ */ (0, T.jsxs)("label", { children: [D[e], /* @__PURE__ */ (0, T.jsxs)("select", {
					value: o[e],
					onChange: (t) => {
						s({
							...o,
							[e]: Number(t.target.value)
						}), v(null);
					},
					children: [/* @__PURE__ */ (0, T.jsx)("option", {
						value: -1,
						children: "请选择"
					}), i[0].map((e, t) => /* @__PURE__ */ (0, T.jsx)("option", {
						value: t,
						children: e || `第 ${t + 1} 列`
					}, t))]
				})] }, e))
			}), /* @__PURE__ */ (0, T.jsx)("button", {
				type: "button",
				className: "us-primary",
				onClick: A,
				children: "校验并预览"
			})] }),
			C && /* @__PURE__ */ (0, T.jsx)("p", {
				className: "import-message",
				role: "status",
				children: C
			}),
			u && /* @__PURE__ */ (0, T.jsx)("p", {
				className: "import-error",
				role: "alert",
				children: u
			}),
			g && /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [
				/* @__PURE__ */ (0, T.jsx)("div", {
					className: "us-table-wrap",
					children: /* @__PURE__ */ (0, T.jsxs)("table", { children: [/* @__PURE__ */ (0, T.jsx)("thead", { children: /* @__PURE__ */ (0, T.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, T.jsx)("th", { children: "代码" }),
						/* @__PURE__ */ (0, T.jsx)("th", { children: "方向" }),
						/* @__PURE__ */ (0, T.jsx)("th", { children: "数量" }),
						/* @__PURE__ */ (0, T.jsx)("th", { children: "价格" }),
						/* @__PURE__ */ (0, T.jsx)("th", { children: "美东时间" })
					] }) }), /* @__PURE__ */ (0, T.jsx)("tbody", { children: g.slice(0, 5).map((e, t) => /* @__PURE__ */ (0, T.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, T.jsx)("td", { children: e.symbol }),
						/* @__PURE__ */ (0, T.jsx)("td", { children: e.side === "BUY" ? "买入" : "卖出" }),
						/* @__PURE__ */ (0, T.jsx)("td", { children: e.quantity }),
						/* @__PURE__ */ (0, T.jsxs)("td", { children: ["$", e.price] }),
						/* @__PURE__ */ (0, T.jsx)("td", { children: new Date(e.time).toLocaleString("zh-CN", {
							timeZone: "America/New_York",
							hour12: !1
						}) })
					] }, t)) })] })
				}),
				/* @__PURE__ */ (0, T.jsx)("p", { children: "仅预览前 5 笔；保存前请核对账户、方向与价格。" }),
				/* @__PURE__ */ (0, T.jsx)("button", {
					type: "button",
					className: "us-primary",
					onClick: () => void j(),
					children: "加密保存到本机"
				})
			] })
		]
	});
}
// src/us-app.tsx
var k = {
	SPY: "标普 500",
	QQQ: "纳斯达克 100",
	XLK: "科技",
	XLC: "通信服务",
	XLY: "可选消费",
	XLP: "必需消费",
	XLF: "金融",
	XLV: "医疗",
	XLI: "工业",
	XLE: "能源",
	XLB: "原材料",
	XLU: "公用事业",
	XLRE: "房地产",
	SMH: "半导体",
	IGV: "软件"
};
function A(e) {
	return `${e >= 0 ? "+" : ""}${e.toFixed(1)}%`;
}
function j({ series: t }) {
	let r = w.useRef(null);
	return w.useEffect(() => {
		if (!r.current || t.length < 2) return;
		let o = e(r.current, {
			autoSize: !0,
			height: 300,
			layout: {
				background: {
					type: n.Solid,
					color: "#ffffff"
				},
				textColor: "#84958b",
				fontSize: 11,
				attributionLogo: !0
			},
			grid: {
				vertLines: { color: "#f4f7f3" },
				horzLines: { color: "#edf2ed" }
			},
			rightPriceScale: { borderVisible: !1 },
			timeScale: { borderVisible: !1 },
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
		});
		o.addSeries(a, {
			color: "#517cc8",
			lineWidth: 2,
			priceLineVisible: !1,
			title: "收盘"
		}).setData(t.map(([e, t]) => ({
			time: e,
			value: t
		}))), o.addSeries(a, {
			color: "#c9944a",
			lineWidth: 1,
			lineStyle: i.Dashed,
			priceLineVisible: !1,
			lastValueVisible: !1,
			title: "20 日均线"
		}).setData(t.flatMap(([e], n) => n < 19 ? [] : [{
			time: e,
			value: t.slice(n - 19, n + 1).reduce((e, t) => e + t[1], 0) / 20
		}])), o.timeScale().fitContent();
		let c = s(o);
		return () => {
			c(), o.remove();
		};
	}, [t]), t.length < 2 ? /* @__PURE__ */ (0, T.jsx)("p", { children: "暂无足够数据" }) : /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [/* @__PURE__ */ (0, T.jsx)("div", {
		ref: r,
		className: "us-chart",
		role: "img",
		"aria-label": "收盘与 20 日均线走势图，可缩放"
	}), /* @__PURE__ */ (0, T.jsxs)("div", {
		className: "us-chart-legend",
		children: ["收盘价 · 20 日均线（当前展示区间内计算） ", /* @__PURE__ */ (0, T.jsx)("a", {
			href: "https://www.tradingview.com/",
			target: "_blank",
			rel: "noreferrer",
			children: "TradingView Lightweight Charts™ ↗"
		})]
	})] });
}
function M() {
	let [e, t] = w.useState(""), [n, r] = w.useState(), [i, a] = w.useState("XLK"), [o, s] = w.useState(250);
	if (w.useEffect(() => {
		fetch("./industry-data.json", {
			cache: "no-store",
			signal: AbortSignal.timeout(15e3)
		}).then((e) => {
			if (!e.ok) throw Error();
			return e.json();
		}).then((e) => {
			if (!u(e, "US")) return t("美股行业数据不完整或日期不一致，已暂停展示排名和图表。");
			r({
				...e,
				series: Object.fromEntries(Object.entries(e.series).map(([e, t]) => [e, t.slice(-250)]))
			});
		}).catch(() => t("行业数据加载失败，请稍后重试。"));
	}, []), e) return /* @__PURE__ */ (0, T.jsxs)("main", {
		className: "us-main",
		children: [/* @__PURE__ */ (0, T.jsx)("p", {
			role: "alert",
			children: e
		}), /* @__PURE__ */ (0, T.jsx)("button", {
			className: "retry",
			onClick: () => location.reload(),
			children: "重试"
		})]
	});
	if (!n) return /* @__PURE__ */ (0, T.jsxs)("main", {
		className: "us-main",
		children: [/* @__PURE__ */ (0, T.jsx)("h1", { children: "美股行业走势" }), /* @__PURE__ */ (0, T.jsx)("p", { children: "正在加载数据；若持续无法加载，请稍后重试。" })]
	});
	let l = Object.entries(n.series).filter(([e]) => e !== "SPY" && e !== "QQQ").map(([e, t]) => {
		let n = t.at(-1)[1];
		return {
			s: e,
			last: n,
			draw: (n / Math.max(...t.map((e) => e[1])) - 1) * 100,
			ret: (n / t[0][1] - 1) * 100
		};
	}).sort((e, t) => e.draw - t.draw);
	return /* @__PURE__ */ (0, T.jsxs)("main", {
		className: "us-main us-industry",
		children: [
			/* @__PURE__ */ (0, T.jsx)(c, {
				us: !0,
				snapshot: /* @__PURE__ */ (0, T.jsxs)("details", {
					className: "market-date",
					children: [/* @__PURE__ */ (0, T.jsxs)("summary", { children: [n.date, " 美东收盘快照 · 数据说明"] }), /* @__PURE__ */ (0, T.jsxs)("p", { children: [
						"11 个主要行业及半导体、软件细分方向，以 ETF 作为行业代理。",
						n.source,
						" · 历史快照，非实时。ETF 包含费用和成分差异，前复权走势不等于含分红总回报。"
					] })]
				}),
				data: Object.entries(n.series).map(([e, t]) => ({
					code: e,
					daily: t,
					name: k[e] || e
				})),
				onJump: (e) => {
					a(Object.keys(k).find((t) => k[t] === e) || "XLK"), document.querySelector(".us-main .us-panel")?.scrollIntoView({ behavior: "smooth" });
				}
			}),
			/* @__PURE__ */ (0, T.jsxs)("div", {
				className: "us-cards",
				children: [
					/* @__PURE__ */ (0, T.jsxs)("article", { children: [
						/* @__PURE__ */ (0, T.jsx)("small", { children: "距离一年高点最远" }),
						/* @__PURE__ */ (0, T.jsx)("h3", { children: k[l[0].s] }),
						/* @__PURE__ */ (0, T.jsx)("b", { children: A(l[0].draw) })
					] }),
					/* @__PURE__ */ (0, T.jsxs)("article", { children: [
						/* @__PURE__ */ (0, T.jsx)("small", { children: "距离一年高点最近" }),
						/* @__PURE__ */ (0, T.jsx)("h3", { children: k[l.at(-1).s] }),
						/* @__PURE__ */ (0, T.jsx)("b", { children: A(l.at(-1).draw) })
					] }),
					/* @__PURE__ */ (0, T.jsxs)("article", { children: [
						/* @__PURE__ */ (0, T.jsx)("small", { children: "对照基准" }),
						/* @__PURE__ */ (0, T.jsx)("h3", { children: "标普 500（SPY）" }),
						/* @__PURE__ */ (0, T.jsx)("b", { children: A((n.series.SPY.at(-1)[1] / Math.max(...n.series.SPY.map((e) => e[1])) - 1) * 100) })
					] })
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("section", {
				className: "us-panel",
				children: [
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-heading",
						children: [/* @__PURE__ */ (0, T.jsxs)("div", { children: [
							/* @__PURE__ */ (0, T.jsx)("p", {
								className: "us-kicker",
								children: "INDUSTRY TREND"
							}),
							/* @__PURE__ */ (0, T.jsx)("h2", { children: "行业日线趋势" }),
							/* @__PURE__ */ (0, T.jsxs)("p", {
								className: "us-muted",
								children: [
									k[i],
									" · ",
									i,
									" · 美元"
								]
							})
						] }), /* @__PURE__ */ (0, T.jsxs)("label", { children: ["行业 ", /* @__PURE__ */ (0, T.jsx)("select", {
							value: i,
							onChange: (e) => a(e.target.value),
							children: Object.keys(n.series).map((e) => /* @__PURE__ */ (0, T.jsxs)("option", {
								value: e,
								children: [
									k[e],
									"（",
									e,
									"）"
								]
							}, e))
						})] })]
					}),
					/* @__PURE__ */ (0, T.jsx)("div", {
						className: "us-buttons",
						children: [
							60,
							120,
							250
						].map((e) => /* @__PURE__ */ (0, T.jsx)("button", {
							"aria-pressed": o === e,
							onClick: () => s(e),
							children: e === 250 ? "一年" : `${e} 日`
						}, e))
					}),
					/* @__PURE__ */ (0, T.jsx)(j, { series: n.series[i].slice(-o) }),
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-meta",
						children: [
							n.series[i].slice(-o)[0][0],
							" — ",
							n.date,
							"　收盘 ",
							n.series[i].at(-1)[1].toFixed(2),
							" 美元"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("section", {
				className: "us-panel",
				children: [
					/* @__PURE__ */ (0, T.jsx)("h2", { children: "行业与基准对比" }),
					/* @__PURE__ */ (0, T.jsxs)("p", {
						className: "us-muted",
						children: [
							"ETF 代理 · 基准 SPY · ",
							n.series.SPY[0][0],
							" 至 ",
							n.date,
							" · 前复权价格涨跌，非含分红总回报。行业及细分主题重叠，不能直接相加。"
						]
					}),
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-compare",
						children: [[...l].sort((e, t) => t.ret - e.ret).map((e) => /* @__PURE__ */ (0, T.jsxs)("div", { children: [/* @__PURE__ */ (0, T.jsxs)("span", { children: [
							k[e.s],
							"（",
							e.s,
							"）"
						] }), /* @__PURE__ */ (0, T.jsx)("b", { children: A(e.ret) })] }, e.s)), /* @__PURE__ */ (0, T.jsxs)("div", { children: [/* @__PURE__ */ (0, T.jsx)("span", { children: "标普 500（SPY）" }), /* @__PURE__ */ (0, T.jsx)("b", { children: A((n.series.SPY.at(-1)[1] / n.series.SPY[0][1] - 1) * 100) })] })]
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("section", {
				className: "us-panel",
				children: [
					/* @__PURE__ */ (0, T.jsx)("h2", { children: "距近一年收盘高点回撤" }),
					/* @__PURE__ */ (0, T.jsx)("p", {
						className: "us-muted",
						children: "ETF 代理 · 近 250 个交易日 · 前复权收盘价：最新收盘 ÷ 区间最高收盘 − 1；这是距高点下跌，并非历史最大回撤。"
					}),
					/* @__PURE__ */ (0, T.jsx)("div", {
						className: "us-ranks",
						children: l.map((e) => /* @__PURE__ */ (0, T.jsxs)("div", { children: [
							/* @__PURE__ */ (0, T.jsxs)("span", { children: [
								k[e.s],
								" ",
								/* @__PURE__ */ (0, T.jsx)("small", { children: e.s })
							] }),
							/* @__PURE__ */ (0, T.jsx)("div", {
								className: "us-rail",
								children: /* @__PURE__ */ (0, T.jsx)("i", { style: { width: `${Math.min(100, Math.abs(e.draw) * 2)}%` } })
							}),
							/* @__PURE__ */ (0, T.jsx)("b", { children: A(e.draw) }),
							/* @__PURE__ */ (0, T.jsxs)("small", { children: ["区间 ", A(e.ret)] })
						] }, e.s))
					})
				]
			})
		]
	});
}
function N(e) {
	let t = new Intl.DateTimeFormat("en-US", {
		timeZone: "America/New_York",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).formatToParts(new Date(e)), n = Number(t.find((e) => e.type === "hour")?.value), r = Number(t.find((e) => e.type === "minute")?.value), i = n * 60 + r;
	return i < 570 ? "常规日盘前" : i >= 960 ? "常规日盘后" : i >= 780 ? "需核对提前收盘" : "常规时段参考";
}
function P({ symbol: i, bars: c, trades: l, asOf: u, session: d, coverage: f, checkedAt: p }) {
	let m = w.useRef(null), [h, g] = w.useState(90), [_, v] = w.useState(!1), [y, b] = w.useState("all"), [x, S] = w.useState("all"), [C, E] = w.useState(""), [D, O] = w.useState(null), k = w.useMemo(() => l.filter((e) => e.symbol === i && (y === "all" || e.source === y) && (x === "all" || e.side === x)).sort((e, t) => t.time.localeCompare(e.time)), [
		l,
		i,
		y,
		x
	]);
	w.useEffect(() => {
		v(!1), E(""), O(null);
	}, [i]), w.useEffect(() => {
		if (!m.current || c.length < 2) return;
		let i = c.filter((e) => e.length === 5 && e.slice(1).every(Number.isFinite));
		if (i.length < 2) return;
		let l = e(m.current, {
			autoSize: !0,
			height: 360,
			layout: {
				background: {
					type: n.Solid,
					color: "#fff"
				},
				textColor: "#758c80",
				fontSize: 11,
				attributionLogo: !0
			},
			grid: {
				vertLines: { color: "#f4f7f4" },
				horzLines: { color: "#ecf2ed" }
			},
			rightPriceScale: {
				borderVisible: !1,
				scaleMargins: {
					top: .13,
					bottom: .12
				}
			},
			timeScale: {
				borderVisible: !1,
				rightOffset: 4
			},
			crosshair: { mode: r.Normal },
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
		}), u = l.addSeries(t, {
			upColor: "#d8665f",
			downColor: "#25936e",
			borderUpColor: "#d8665f",
			borderDownColor: "#25936e",
			wickUpColor: "#d8665f",
			wickDownColor: "#25936e",
			priceLineVisible: !1,
			title: "日K"
		});
		u.setData(i.map(([e, t, n, r, i]) => ({
			time: e,
			open: t,
			high: n,
			low: r,
			close: i
		}))), l.addSeries(a, {
			color: "#d09a47",
			lineWidth: 2,
			priceLineVisible: !1,
			lastValueVisible: !1,
			title: "MA20"
		}).setData(i.flatMap(([e], t) => t < 19 ? [] : [{
			time: e,
			value: i.slice(t - 19, t + 1).reduce((e, t) => e + t[4], 0) / 20
		}]));
		let d = new Set(i.map((e) => e[0])), f = /* @__PURE__ */ new Map();
		for (let e of k) {
			if (!d.has(e.date)) continue;
			let t = e.date + ":" + e.side, n = f.get(t) || {
				date: e.date,
				side: e.side,
				quantity: 0,
				amount: 0,
				count: 0
			};
			n.quantity += e.quantity, n.amount += e.quantity * e.price, n.count++, f.set(t, n);
		}
		let p = [...f.values()].sort((e, t) => e.date.localeCompare(t.date) || e.side.localeCompare(t.side)).map((e) => ({
			id: e.date + ":" + e.side,
			time: e.date,
			position: "atPriceMiddle",
			price: e.amount / e.quantity,
			color: e.side === "BUY" ? "#155be3" : "#823dc7",
			shape: e.side === "BUY" ? "arrowUp" : "arrowDown",
			text: `${e.side === "BUY" ? "买" : "卖"}${e.count > 1 ? e.count : ""}`
		}));
		o(u, p);
		let g = (e, t) => {
			let n = typeof e == "string" ? f.get(e) : void 0;
			if (!n || !t || !m.current) {
				O(null);
				return;
			}
			let r = m.current.clientWidth;
			O({
				x: Math.max(4, Math.min(t.x + 14, r - 252)),
				y: Math.max(4, Math.min(t.y + 14, m.current.clientHeight - 165)),
				side: n.side,
				date: n.date,
				quantity: n.quantity,
				average: n.amount / n.quantity,
				items: k.filter((e) => e.date === n.date && e.side === n.side)
			});
		};
		l.subscribeCrosshairMove((e) => {
			g(e.hoveredInfo?.objectId ?? e.hoveredObjectId, e.point);
			let t = i.find((t) => t[0] === e.time);
			E(t ? `${t[0]}  开 ${t[1].toFixed(2)}  高 ${t[2].toFixed(2)}  低 ${t[3].toFixed(2)}  收 ${t[4].toFixed(2)}` : "");
		}), l.subscribeClick((e) => g(e.hoveredInfo?.objectId ?? e.hoveredObjectId, e.point));
		let _ = i[Math.max(0, i.length - h)][0], v = i[i.length - 1][0];
		l.timeScale().setVisibleRange({
			from: _,
			to: v
		});
		let y = s(l);
		return () => {
			y(), l.remove();
		};
	}, [
		i,
		c,
		k,
		h
	]);
	let A = _ ? k : k.slice(0, 8), j = new Set(c.map((e) => e[0])), M = k.filter((e) => !j.has(e.date)).length;
	return /* @__PURE__ */ (0, T.jsxs)("div", {
		className: "trade-chart",
		children: [
			/* @__PURE__ */ (0, T.jsxs)("div", {
				className: "trade-chart-head",
				children: [/* @__PURE__ */ (0, T.jsxs)("div", { children: [/* @__PURE__ */ (0, T.jsx)("strong", { children: "日 K 与成交记录" }), /* @__PURE__ */ (0, T.jsxs)("p", { children: [
					"未复权 · 美东交易日 · ",
					u || "日期未知",
					" ",
					d || ""
				] })] }), /* @__PURE__ */ (0, T.jsx)("div", {
					className: "trade-ranges",
					"aria-label": "图表时间范围",
					children: [
						[30, "30个交易日"],
						[90, "90个交易日"],
						[260, "一年"]
					].map(([e, t]) => /* @__PURE__ */ (0, T.jsx)("button", {
						type: "button",
						"aria-pressed": h === e,
						onClick: () => g(e),
						children: t
					}, e))
				})]
			}),
			/* @__PURE__ */ (0, T.jsxs)("div", {
				className: "trade-filters",
				children: [/* @__PURE__ */ (0, T.jsxs)("label", { children: ["账户 ", /* @__PURE__ */ (0, T.jsxs)("select", {
					value: y,
					onChange: (e) => b(e.target.value),
					children: [/* @__PURE__ */ (0, T.jsx)("option", {
						value: "all",
						children: "全部来源"
					}), Array.from(new Set(l.filter((e) => e.symbol === i).map((e) => e.source))).map((e) => /* @__PURE__ */ (0, T.jsx)("option", {
						value: e,
						children: e
					}, e))]
				})] }), /* @__PURE__ */ (0, T.jsxs)("label", { children: ["方向 ", /* @__PURE__ */ (0, T.jsxs)("select", {
					value: x,
					onChange: (e) => S(e.target.value),
					children: [
						/* @__PURE__ */ (0, T.jsx)("option", {
							value: "all",
							children: "全部"
						}),
						/* @__PURE__ */ (0, T.jsx)("option", {
							value: "BUY",
							children: "买入"
						}),
						/* @__PURE__ */ (0, T.jsx)("option", {
							value: "SELL",
							children: "卖出"
						})
					]
				})] })]
			}),
			/* @__PURE__ */ (0, T.jsx)("div", {
				className: "trade-ohlc",
				children: C || "移动鼠标或触摸 K 线查看行情，悬停或点击买卖标记查看成交价"
			}),
			c.length >= 2 ? /* @__PURE__ */ (0, T.jsxs)("div", {
				className: "trade-candle-wrap",
				children: [/* @__PURE__ */ (0, T.jsx)("div", {
					ref: m,
					className: "trade-candles",
					role: "img",
					"aria-label": `${i} 日K线及成交价格标记，可缩放`
				}), D && /* @__PURE__ */ (0, T.jsxs)("div", {
					className: "trade-tooltip",
					style: {
						left: D.x,
						top: D.y
					},
					role: "tooltip",
					children: [
						/* @__PURE__ */ (0, T.jsxs)("div", {
							className: "trade-tooltip-title",
							children: [/* @__PURE__ */ (0, T.jsx)("b", { children: D.side === "BUY" ? "买入" : "卖出" }), /* @__PURE__ */ (0, T.jsxs)("span", { children: [D.date, " · 美东"] })]
						}),
						/* @__PURE__ */ (0, T.jsxs)("div", {
							className: "trade-tooltip-price",
							children: [
								"$",
								D.average.toLocaleString("en-US", {
									minimumFractionDigits: 2,
									maximumFractionDigits: 4
								}),
								" ",
								/* @__PURE__ */ (0, T.jsx)("small", { children: D.items.length > 1 ? "成交均价" : "成交价格" })
							]
						}),
						/* @__PURE__ */ (0, T.jsxs)("div", {
							className: "trade-tooltip-meta",
							children: [
								D.quantity,
								" 股 · ",
								D.items.length,
								" 笔"
							]
						}),
						D.items.length > 1 && /* @__PURE__ */ (0, T.jsx)("div", {
							className: "trade-tooltip-items",
							children: D.items.map((e) => /* @__PURE__ */ (0, T.jsxs)("div", { children: [/* @__PURE__ */ (0, T.jsxs)("span", { children: [
								e.source,
								" · ",
								e.quantity,
								" 股"
							] }), /* @__PURE__ */ (0, T.jsxs)("b", { children: ["$", e.price.toLocaleString("en-US", {
								minimumFractionDigits: 2,
								maximumFractionDigits: 4
							})] })] }, e.id))
						}),
						D.items.length === 1 && /* @__PURE__ */ (0, T.jsx)("div", {
							className: "trade-tooltip-meta",
							children: D.items[0].source
						})
					]
				})]
			}) : /* @__PURE__ */ (0, T.jsx)("p", { children: "暂无足够的 K 线数据" }),
			/* @__PURE__ */ (0, T.jsxs)("div", {
				className: "trade-chart-legend",
				children: [
					/* @__PURE__ */ (0, T.jsxs)("span", { children: [/* @__PURE__ */ (0, T.jsx)("i", { className: "legend-buy" }), "买入"] }),
					/* @__PURE__ */ (0, T.jsxs)("span", { children: [/* @__PURE__ */ (0, T.jsx)("i", { className: "legend-sell" }), "卖出"] }),
					/* @__PURE__ */ (0, T.jsxs)("span", { children: [/* @__PURE__ */ (0, T.jsx)("i", { className: "legend-ma" }), "20 日均线"] }),
					/* @__PURE__ */ (0, T.jsx)("span", { children: "红涨绿跌" }),
					/* @__PURE__ */ (0, T.jsx)("a", {
						href: "https://www.tradingview.com/",
						target: "_blank",
						rel: "noreferrer",
						children: "TradingView Lightweight Charts™ ↗"
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsx)("p", {
				className: "trade-chart-note",
				children: "标记位置为当日同方向成交的数量加权均价；数字表示成交笔数。图表使用未复权价格以对应成交价，拆股会造成历史价格跳变；盘前盘后成交可能超出当日日 K 高低范围。"
			}),
			/* @__PURE__ */ (0, T.jsxs)("div", {
				className: "trade-history",
				children: [
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "trade-history-head",
						children: [/* @__PURE__ */ (0, T.jsxs)("div", { children: [/* @__PURE__ */ (0, T.jsx)("strong", { children: "实际成交明细" }), /* @__PURE__ */ (0, T.jsxs)("span", { children: [
							k.length,
							" 笔 · ",
							i
						] })] }), k.length > 8 && /* @__PURE__ */ (0, T.jsx)("button", {
							type: "button",
							onClick: () => v(!_),
							children: _ ? "收起" : "查看全部"
						})]
					}),
					/* @__PURE__ */ (0, T.jsxs)("p", {
						className: "trade-chart-note",
						children: [
							f || "尚未取得成交数据。",
							" ",
							p && `读取：${p}。`,
							M > 0 && ` ${M} 笔在当前图表日期范围以外，仅在明细显示。`
						]
					}),
					A.length ? /* @__PURE__ */ (0, T.jsx)("div", {
						className: "us-table-wrap",
						children: /* @__PURE__ */ (0, T.jsxs)("table", { children: [/* @__PURE__ */ (0, T.jsx)("thead", { children: /* @__PURE__ */ (0, T.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, T.jsx)("th", { children: "美东成交时间" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "方向" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "数量" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "成交价" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "账户来源" })
						] }) }), /* @__PURE__ */ (0, T.jsx)("tbody", { children: A.map((e) => /* @__PURE__ */ (0, T.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, T.jsxs)("td", { children: [
								new Date(e.time).toLocaleString("zh-CN", {
									timeZone: "America/New_York",
									hour12: !1
								}),
								" ",
								/* @__PURE__ */ (0, T.jsx)("small", {
									className: "trade-time-hint",
									children: N(e.time)
								})
							] }),
							/* @__PURE__ */ (0, T.jsx)("td", { children: /* @__PURE__ */ (0, T.jsx)("span", {
								className: e.side === "BUY" ? "trade-buy" : "trade-sell",
								children: e.side === "BUY" ? "买入" : "卖出"
							}) }),
							/* @__PURE__ */ (0, T.jsx)("td", { children: e.quantity }),
							/* @__PURE__ */ (0, T.jsxs)("td", { children: ["$", e.price.toFixed(2)] }),
							/* @__PURE__ */ (0, T.jsx)("td", { children: e.source })
						] }, e.id)) })] })
					}) : /* @__PURE__ */ (0, T.jsx)("p", {
						className: "trade-empty",
						children: "当前筛选范围内暂无成交记录；其他账户或更早记录可能未覆盖。"
					})
				]
			})
		]
	});
}
function F({ payload: e }) {
	let [t, n] = w.useState(new URLSearchParams(location.search).get("stock") || "");
	w.useEffect(() => {
		t && ["#funds", "#stock-detail"].includes(location.hash) && requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
	}, []);
	let [r, i] = w.useState("rank"), [a, o] = w.useState("holdings"), [s, c] = w.useState([]), l = e.display || {}, u = e.research || {}, f = Object.fromEntries(e.quotes.map((e) => [e.symbol.replace(".US", ""), e])), p = [
		...e.ibkr.positions.filter((e) => e.currency === "USD").map((e) => ({
			symbol: e.contract_description,
			name: l[e.contract_description] || e.contract_description,
			quantity: Number(e.position),
			account: "盈透"
		})),
		...e.longbridge.list.flatMap((e) => e.stock_info).filter((e) => e.market === "US").map((e) => ({
			symbol: e.symbol.replace(".US", ""),
			name: l[e.symbol.replace(".US", "")] || e.symbol_name,
			quantity: Number(e.quantity),
			account: "长桥"
		})),
		...(e.extraHoldings || []).map((e) => ({
			...e,
			name: l[e.symbol] || e.symbol
		}))
	].map((e) => ({
		...e,
		price: Number(f[e.symbol]?.last_done) || void 0,
		timestamp: f[e.symbol]?.timestamp
	})), m = Object.values(p.reduce((e, t) => {
		let n = e[t.symbol] || {
			...t,
			quantity: 0,
			account: ""
		};
		return n.quantity = n.quantity === null || t.quantity === null ? null : n.quantity + t.quantity, n.account += (n.account ? " / " : "") + t.account, e[t.symbol] = n, e;
	}, {})), h = m.filter((t) => !(e.fundSymbols || []).includes(t.symbol));
	for (let t of Object.keys(f)) !m.some((e) => e.symbol === t) && !e.fundSymbols?.includes(t) && h.push({
		symbol: t,
		name: l[t] || t,
		quantity: null,
		account: "观察",
		price: Number(f[t]?.last_done) || void 0
	});
	let g = (e) => {
		let t = l[e.symbol] || e.name || "";
		return /倍|leverag|[2-9]x|做多|做空/i.test(t) ? "杠杆基金" : /债|treasury|bond/i.test(t) ? "债券 ETF" : "其他 ETF";
	}, _ = (t) => {
		let n = e.sortResearch?.[t.symbol]?.[r];
		if ([
			"buy",
			"add",
			"risk",
			"support"
		].includes(r)) {
			if (!n || !Number.isFinite(n.value) || !n.asOf || !n.basis) return null;
			if (r === "support") {
				if (!t.price || n.value <= 0) return null;
				let e = (t.price - n.value) / t.price * 100;
				return {
					value: Math.abs(e),
					label: `$${n.value.toFixed(2)} · ${e >= 0 ? "距观察位" : "已跌破观察位"} ${Math.abs(e).toFixed(1)}% · ${n.asOf} · ${n.basis}`
				};
			}
			return {
				value: n.value,
				label: `第 ${n.value} 位 · ${n.asOf} · ${n.basis}`
			};
		}
		if (r === "drawdown") {
			let n = e.oneYear?.[t.symbol];
			if (!n || n.count < 200 || Date.parse(n.last.slice(0, 10)) - Date.parse(n.first.slice(0, 10)) < 30672e6 || n.last.slice(0, 10) !== e.historyAsOf || !Number(n.high) || !Number(n.close)) return null;
			let r = (Number(n.close) / Number(n.high) - 1) * 100;
			return {
				value: r,
				label: `${r.toFixed(1)}% · 高点 $${Number(n.high).toFixed(2)}（${n.highDate.slice(0, 10)}） · ${n.last.slice(0, 10)} 收盘`
			};
		}
		if (r === "pnl") {
			if (t.account === "观察" || t.quantity === null || !t.price) return null;
			let n = [...e.ibkr.positions.filter((e) => e.currency === "USD" && e.contract_description === t.symbol).map((e) => ({
				qty: Number(e.position),
				cost: Number(e.average_price)
			})), ...e.longbridge.list.flatMap((e) => e.stock_info).filter((e) => e.market === "US" && e.symbol.replace(".US", "") === t.symbol).map((e) => ({
				qty: Number(e.quantity),
				cost: Number(e.cost_price)
			}))];
			if ((e.extraHoldings || []).some((e) => e.symbol === t.symbol) || !n.length || n.some((e) => !Number.isFinite(e.cost) || e.cost <= 0 || !Number.isFinite(e.qty) || e.qty <= 0) || n.reduce((e, t) => e + t.qty, 0) !== t.quantity) return null;
			let r = n.reduce((e, t) => e + t.qty * t.cost, 0) / t.quantity;
			return {
				value: (t.price / r - 1) * 100,
				label: `${((t.price / r - 1) * 100).toFixed(1)}% · 加权成本 $${r.toFixed(2)} · 快照 ${e.asOf}（费用和税务口径待核验）`
			};
		}
		return null;
	}, v = [
		"buy",
		"add",
		"risk",
		"support",
		"drawdown",
		"pnl"
	];
	r === "rank" ? h.sort((t, n) => (e.comparison?.[t.symbol]?.rank || 999) - (e.comparison?.[n.symbol]?.rank || 999)) : r === "value" ? h.sort((e, t) => {
		let n = e.price && e.quantity !== null ? e.price * e.quantity : null, r = t.price && t.quantity !== null ? t.price * t.quantity : null;
		return n === null ? r === null ? 0 : 1 : r === null ? -1 : r - n;
	}) : v.includes(r) ? h.sort((e, t) => {
		let n = _(e), i = _(t);
		return !n && !i ? e.name.localeCompare(t.name, "zh") : n ? i ? r === "pnl" ? i.value - n.value : n.value - i.value : -1 : 1;
	}) : h.sort((e, t) => e.name.localeCompare(t.name, "zh"));
	let y = h.some((e) => e.symbol === t) ? t : h[0]?.symbol || "", b = C(e.chartTrades || [], s), x = e.history[y] || [], S = f[y], E = e.valuationData?.[y], D = (e) => E?.cash?.fields.find((t) => t.field === e)?.value, k = e.financialReports?.[y], j = (e) => k?.indicators.find((t) => t.field_name === e), M = x.slice(-20), N = M.length >= 20 ? Math.min(...M.map((e) => e[3])) : null, F = M.length >= 20 ? Math.max(...M.map((e) => e[2])) : null, I = e.ibkrBalances.balances.find((e) => e.currency === "USD");
	return /* @__PURE__ */ (0, T.jsxs)("main", {
		className: "us-main us-holdings",
		children: [
			/* @__PURE__ */ (0, T.jsx)("p", {
				className: "us-kicker",
				children: "美国市场 / 加密持仓报告"
			}),
			/* @__PURE__ */ (0, T.jsx)("h1", { children: "美股持仓地图" }),
			/* @__PURE__ */ (0, T.jsx)("p", {
				className: "us-muted",
				children: "持仓、风险与研究线索 · 不含未确认账户"
			}),
			/* @__PURE__ */ (0, T.jsxs)("div", {
				className: "data-status",
				"aria-label": "数据状态",
				children: [
					/* @__PURE__ */ (0, T.jsxs)("div", { children: [
						/* @__PURE__ */ (0, T.jsx)("small", { children: "美股收盘" }),
						/* @__PURE__ */ (0, T.jsx)("b", { children: e.asOf || "待核验" }),
						/* @__PURE__ */ (0, T.jsx)("span", { children: "美东交易日 · 非实时" })
					] }),
					/* @__PURE__ */ (0, T.jsxs)("div", { children: [
						/* @__PURE__ */ (0, T.jsx)("small", { children: "持仓读取 · 北京时间" }),
						/* @__PURE__ */ (0, T.jsxs)("b", { children: ["盈透 ", d(e.positionAsOf?.IBKR || "")] }),
						/* @__PURE__ */ (0, T.jsxs)("span", { children: ["长桥 ", d(e.positionAsOf?.Longbridge || "")] })
					] }),
					/* @__PURE__ */ (0, T.jsxs)("div", { children: [
						/* @__PURE__ */ (0, T.jsx)("small", { children: "K 线" }),
						/* @__PURE__ */ (0, T.jsx)("b", { children: e.chartHistoryAsOf || e.historyAsOf || "待核验" }),
						/* @__PURE__ */ (0, T.jsx)("span", { children: e.chartHistorySession || "历史记录" })
					] }),
					/* @__PURE__ */ (0, T.jsxs)("div", { children: [
						/* @__PURE__ */ (0, T.jsx)("small", { children: "成交读取" }),
						/* @__PURE__ */ (0, T.jsx)("b", { children: d(e.chartTradeCheckedAt || "") }),
						/* @__PURE__ */ (0, T.jsx)("span", { children: "详见成交覆盖" })
					] }),
					/* @__PURE__ */ (0, T.jsxs)("div", { children: [
						/* @__PURE__ */ (0, T.jsx)("small", { children: "研究排行" }),
						/* @__PURE__ */ (0, T.jsx)("b", { children: e.rankAsOf || "待核验" }),
						/* @__PURE__ */ (0, T.jsx)("span", { children: e.rankStatus === "complete" ? "已复核" : "部分复核" })
					] })
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("details", {
				className: "compact-details",
				children: [
					/* @__PURE__ */ (0, T.jsx)("summary", { children: "数据来源与更新状态" }),
					/* @__PURE__ */ (0, T.jsx)("p", { children: e.coverage }),
					/* @__PURE__ */ (0, T.jsx)("p", { children: "行情、持仓、成交和研究独立更新。状态记录可能滞后：若发布本身失败，网页无法显示该次失败，请结合自动化失败通知。" }),
					e.refreshStatus ? /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [/* @__PURE__ */ (0, T.jsxs)("p", { children: ["状态记录时间：", e.refreshStatus.checkedAt] }), /* @__PURE__ */ (0, T.jsx)("div", {
						className: "run-status-list",
						children: [
							["industry", "行业"],
							["holdings", "持仓"],
							["quotes", "行情"],
							["trades", "成交"],
							["research", "研究"]
						].map(([t, n]) => {
							let r = e.refreshStatus?.sections[t];
							return /* @__PURE__ */ (0, T.jsxs)("p", { children: [
								/* @__PURE__ */ (0, T.jsx)("b", { children: n }),
								" · ",
								r ? {
									success: "成功",
									partial: "部分完成",
									failed: "失败",
									skipped: "跳过",
									unknown: "未核实"
								}[r.state] || "未核实" : "未记录",
								r && /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [
									" · 检查 ",
									r.attemptedAt,
									" · 上次成功 ",
									r.lastSuccessDate || "未知",
									r.reason && ` · ${r.reason}`
								] })
							] }, t);
						})
					})] }) : /* @__PURE__ */ (0, T.jsx)("p", { children: "尚无自动运行状态记录，不能据此判断最近一次更新成功。" })
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("nav", {
				className: "us-quick",
				"aria-label": "页面导航",
				children: [
					/* @__PURE__ */ (0, T.jsx)("a", {
						href: "#portfolio",
						children: "组合"
					}),
					/* @__PURE__ */ (0, T.jsx)("a", {
						href: "#stock-ranking",
						children: "排行"
					}),
					/* @__PURE__ */ (0, T.jsx)("a", {
						href: "#stock-detail",
						children: "个股"
					}),
					/* @__PURE__ */ (0, T.jsx)("a", {
						href: "#funds",
						children: "基金"
					}),
					/* @__PURE__ */ (0, T.jsx)("a", {
						href: "#events",
						children: "事件"
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("section", {
				className: "us-panel",
				id: "portfolio",
				children: [
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-heading",
						children: [/* @__PURE__ */ (0, T.jsxs)("div", { children: [/* @__PURE__ */ (0, T.jsx)("h2", { children: "组合概览" }), /* @__PURE__ */ (0, T.jsx)("p", {
							className: "us-muted",
							children: "持仓、现金和成交分别核对。"
						})] }), /* @__PURE__ */ (0, T.jsx)("span", {
							className: "status-pill",
							children: e.refreshStatus?.sections.holdings?.state === "partial" ? "部分覆盖" : "查看覆盖范围"
						})]
					}),
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "summary-grid",
						children: [
							/* @__PURE__ */ (0, T.jsxs)("div", { children: [
								/* @__PURE__ */ (0, T.jsxs)("small", { children: ["盈透美元现金 · ", d(e.cashAsOf?.IBKR || "")] }),
								/* @__PURE__ */ (0, T.jsx)("strong", { children: I ? `$${Number(I.cash_balance).toFixed(2)}` : "待核验" }),
								/* @__PURE__ */ (0, T.jsx)("span", { children: I && Number(I.cash_balance) < 0 ? "现金为负，需核对融资" : "以账户实际状态为准" })
							] }),
							/* @__PURE__ */ (0, T.jsxs)("div", { children: [
								/* @__PURE__ */ (0, T.jsx)("small", { children: "账户覆盖" }),
								/* @__PURE__ */ (0, T.jsx)("strong", { children: "见账户说明" }),
								/* @__PURE__ */ (0, T.jsx)("span", { children: "各账户分别标记日期" })
							] }),
							/* @__PURE__ */ (0, T.jsxs)("div", { children: [
								/* @__PURE__ */ (0, T.jsx)("small", { children: "现金目标" }),
								/* @__PURE__ */ (0, T.jsx)("strong", { children: "待核验" }),
								/* @__PURE__ */ (0, T.jsx)("span", { children: "先核实全部账户余额" })
							] })
						]
					}),
					/* @__PURE__ */ (0, T.jsxs)("details", {
						className: "compact-details",
						children: [
							/* @__PURE__ */ (0, T.jsx)("summary", { children: "查看账户覆盖" }),
							/* @__PURE__ */ (0, T.jsxs)("p", { children: [
								"本次仅含连接账户。盈透持仓读取于 ",
								d(e.positionAsOf?.IBKR || ""),
								"，长桥持仓读取于 ",
								d(e.positionAsOf?.Longbridge || ""),
								"，均为北京时间。"
							] }),
							/* @__PURE__ */ (0, T.jsx)("p", { children: "未连接账户请按最近一次有效记录核对，数量、现金与融资缺失时不计为零。" })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("section", {
				className: "us-panel attention-panel",
				children: [
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-heading",
						children: [/* @__PURE__ */ (0, T.jsx)("h2", { children: "需要关注" }), /* @__PURE__ */ (0, T.jsx)("a", {
							href: "#events",
							children: "查看事件与来源 →"
						})]
					}),
					/* @__PURE__ */ (0, T.jsxs)("p", {
						className: "us-muted",
						children: [
							"事件检查：",
							e.reviewStatus?.status === "complete" ? "已完成" : "部分复核",
							" · ",
							e.reviewStatus?.checkedAt || "日期待核验"
						]
					}),
					/* @__PURE__ */ (0, T.jsx)("div", {
						className: "attention-list",
						children: e.reviewStatus?.events?.slice(0, 3).map((e, t) => /* @__PURE__ */ (0, T.jsxs)("p", { children: [
							/* @__PURE__ */ (0, T.jsxs)("b", { children: [
								l[e.symbol] || e.symbol,
								"（",
								e.symbol,
								"）"
							] }),
							" · ",
							e.date,
							" ",
							/* @__PURE__ */ (0, T.jsx)("span", { children: e.summary })
						] }, t)) || /* @__PURE__ */ (0, T.jsx)("p", { children: "暂无已记录线索；不代表没有重大事件。" })
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("section", {
				className: "us-panel",
				id: "stock-ranking",
				children: [
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-heading",
						children: [/* @__PURE__ */ (0, T.jsxs)("div", { children: [
							/* @__PURE__ */ (0, T.jsx)("h2", { children: "股票持仓比较" }),
							/* @__PURE__ */ (0, T.jsxs)("p", {
								className: "us-muted",
								children: [
									"研究排行：",
									e.rankStatus === "complete" ? "已复核" : "部分复核",
									" · 研究名次含观察标的，筛选后可能不连续"
								]
							}),
							/* @__PURE__ */ (0, T.jsxs)("details", {
								className: "compact-details",
								children: [/* @__PURE__ */ (0, T.jsx)("summary", { children: "查看排序依据与数据缺口" }), /* @__PURE__ */ (0, T.jsx)("p", { children: e.rankCoverage || "综合研究尚未完成，排序待复核。" })]
							}),
							/* @__PURE__ */ (0, T.jsxs)("p", {
								className: "us-muted",
								children: [
									"排行复核日期：",
									e.rankAsOf || "未完成",
									e.rankStatus === "partial" ? "（部分复核，存在数据缺口）" : e.rankStatus === "complete" ? "（完整覆盖）" : "（历史记录）",
									" · 每周复核；重大事件另行复核。行情与持仓更新不代表排行已复核。"
								]
							})
						] }), /* @__PURE__ */ (0, T.jsxs)("label", { children: ["排序 ", /* @__PURE__ */ (0, T.jsxs)("select", {
							value: r,
							onChange: (e) => i(e.target.value),
							children: [
								/* @__PURE__ */ (0, T.jsx)("option", {
									value: "rank",
									children: "最值得持有（初步综合）"
								}),
								/* @__PURE__ */ (0, T.jsx)("option", {
									value: "value",
									children: "已知持仓市值"
								}),
								/* @__PURE__ */ (0, T.jsx)("option", {
									value: "buy",
									children: "当前买入性价比"
								}),
								/* @__PURE__ */ (0, T.jsx)("option", {
									value: "add",
									children: "加仓优先级"
								}),
								/* @__PURE__ */ (0, T.jsx)("option", {
									value: "risk",
									children: "风险复核优先级"
								}),
								/* @__PURE__ */ (0, T.jsx)("option", {
									value: "support",
									children: "距离近期支撑位"
								}),
								/* @__PURE__ */ (0, T.jsx)("option", {
									value: "drawdown",
									children: "距一年高点回撤"
								}),
								/* @__PURE__ */ (0, T.jsx)("option", {
									value: "pnl",
									children: "持仓盈亏比例"
								})
							]
						})] })]
					}),
					v.includes(r) && /* @__PURE__ */ (0, T.jsx)("p", {
						className: "us-muted",
						children: r === "drawdown" ? "按前复权日线计算：（截至日收盘价 ÷ 近一年盘中最高价 − 1）；数据不足一年则待核验，日期和高点见逐项依据。" : r === "pnl" ? "按已知账户成本加权计算，仅覆盖已核验成本的完整持仓，费用及税务口径待核验；未覆盖账户不参与。" : r === "support" ? "各股观察位的窗口与复权方式见逐项依据；距离＝（参考价−观察位）÷参考价，跌破不等于卖出信号。" : r === "add" ? "按研究记录排序。加仓前请核实各账户可用资金和融资情况。" : r === "risk" ? "优先检查经营、估值、已知集中度及融资风险；数据不完整时仅标记“优先检查”，不能据此确定减仓数量或直接归类为减仓候选。" : "依据最近财报、估值参考与下行风险的主观比较；数据及估值口径仍有缺口，不能等同交易指令。"
					}),
					/* @__PURE__ */ (0, T.jsx)("div", {
						className: "scope-tabs",
						"aria-label": "持仓范围",
						children: [
							["holdings", "持仓"],
							["watch", "观察"],
							["all", "全部"]
						].map(([e, t]) => /* @__PURE__ */ (0, T.jsx)("button", {
							type: "button",
							"aria-pressed": a === e,
							onClick: () => o(e),
							children: t
						}, e))
					}),
					/* @__PURE__ */ (0, T.jsx)("div", {
						className: "us-table-wrap ranking-table",
						children: /* @__PURE__ */ (0, T.jsxs)("table", { children: [/* @__PURE__ */ (0, T.jsx)("thead", { children: /* @__PURE__ */ (0, T.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, T.jsx)("th", { children: "排名" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "股票" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "账户" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "数量" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "参考价" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "市值参考" }),
							/* @__PURE__ */ (0, T.jsx)("th", { children: "研究建议" }),
							v.includes(r) && /* @__PURE__ */ (0, T.jsx)("th", { children: "排序依据" })
						] }) }), /* @__PURE__ */ (0, T.jsx)("tbody", { children: h.filter((e) => a === "all" || (a === "watch" ? e.account === "观察" : e.account !== "观察")).map((t, i) => /* @__PURE__ */ (0, T.jsxs)("tr", {
							"aria-selected": t.symbol === y,
							children: [
								/* @__PURE__ */ (0, T.jsx)("td", { children: r === "rank" ? e.comparison?.[t.symbol]?.rank || "—" : v.includes(r) ? _(t) ? [
									"buy",
									"add",
									"risk"
								].includes(r) ? e.sortResearch?.[t.symbol]?.[r]?.value : i + 1 : "—" : i + 1 }),
								/* @__PURE__ */ (0, T.jsx)("td", { children: /* @__PURE__ */ (0, T.jsxs)("button", {
									className: "us-link",
									"aria-pressed": t.symbol === y,
									onClick: () => {
										n(t.symbol), document.getElementById("stock-detail")?.scrollIntoView({
											behavior: "smooth",
											block: "start"
										});
									},
									children: [
										t.name,
										" ",
										/* @__PURE__ */ (0, T.jsx)("small", { children: t.symbol })
									]
								}) }),
								/* @__PURE__ */ (0, T.jsx)("td", {
									"data-label": "账户",
									children: t.account
								}),
								/* @__PURE__ */ (0, T.jsx)("td", {
									"data-label": "数量",
									children: t.quantity === null ? t.account === "观察" ? "—" : "未知" : t.quantity
								}),
								/* @__PURE__ */ (0, T.jsx)("td", {
									"data-label": "参考价",
									children: t.price ? `$${t.price.toFixed(2)}` : "待核验"
								}),
								/* @__PURE__ */ (0, T.jsx)("td", {
									"data-label": "市值参考",
									children: t.price && t.quantity !== null ? `$${(t.price * t.quantity).toFixed(2)}` : t.account === "观察" ? "—" : "待核验"
								}),
								/* @__PURE__ */ (0, T.jsx)("td", {
									"data-label": "研究建议",
									children: e.comparison?.[t.symbol]?.action || "待复核"
								}),
								v.includes(r) && /* @__PURE__ */ (0, T.jsx)("td", {
									"data-label": "排序依据",
									children: _(t) ? /* @__PURE__ */ (0, T.jsxs)("details", {
										className: "row-evidence",
										children: [
											/* @__PURE__ */ (0, T.jsx)("summary", { children: "查看依据" }),
											/* @__PURE__ */ (0, T.jsx)("p", { children: _(t)?.label }),
											e.sortResearch?.[t.symbol]?.[r]?.url && /* @__PURE__ */ (0, T.jsx)("a", {
												href: e.sortResearch[t.symbol][r].url,
												target: "_blank",
												rel: "noreferrer",
												children: "资料来源 ↗"
											})
										]
									}) : "待核验"
								})
							]
						}, t.symbol)) })] })
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("section", {
				className: "us-panel",
				id: "stock-detail",
				children: [
					/* @__PURE__ */ (0, T.jsx)("a", {
						className: "us-back",
						href: "#stock-ranking",
						children: "← 返回排行"
					}),
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-heading",
						children: [/* @__PURE__ */ (0, T.jsxs)("div", { children: [
							/* @__PURE__ */ (0, T.jsx)("p", {
								className: "us-kicker",
								children: "STOCK DETAIL"
							}),
							/* @__PURE__ */ (0, T.jsxs)("h2", { children: [
								l[y] || y,
								"（",
								y,
								"）"
							] }),
							/* @__PURE__ */ (0, T.jsx)("p", {
								className: "us-muted",
								children: h.some((e) => e.symbol === y && e.account === "观察") ? "观察标的，非持仓" : "选择上方股票查看"
							})
						] }), /* @__PURE__ */ (0, T.jsxs)("label", { children: ["个股 ", /* @__PURE__ */ (0, T.jsx)("select", {
							value: y,
							onChange: (e) => n(e.target.value),
							children: h.map((e) => e.symbol).map((e) => /* @__PURE__ */ (0, T.jsxs)("option", {
								value: e,
								children: [
									l[e] || e,
									"（",
									e,
									"）"
								]
							}, e))
						})] })]
					}),
					/* @__PURE__ */ (0, T.jsxs)("nav", {
						className: "us-quick",
						"aria-label": "个股快捷导航",
						children: [
							/* @__PURE__ */ (0, T.jsx)("a", {
								href: "#trade-detail",
								children: "K 线与成交"
							}),
							/* @__PURE__ */ (0, T.jsx)("a", {
								href: "#valuation-detail",
								children: "估值情景"
							}),
							/* @__PURE__ */ (0, T.jsx)("a", {
								href: "#events",
								children: "事件与来源"
							})
						]
					}),
					/* @__PURE__ */ (0, T.jsxs)("p", { children: ["参考价：", S ? `$${Number(S.last_done).toFixed(2)} · ${S.timestamp}（美东，${S.session === "regular_close" ? "收盘" : "盘中"}）` : "待核验"] }),
					/* @__PURE__ */ (0, T.jsx)("div", { id: "trade-detail" }),
					b.conflicts > 0 && /* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-note",
						children: [b.conflicts, " 笔本机成交与券商记录的编号相同但内容不一致，暂不叠加显示；请核对原始记录。"]
					}),
					/* @__PURE__ */ (0, T.jsx)(P, {
						symbol: y,
						bars: e.chartHistory?.[y] || x,
						trades: b.trades,
						asOf: e.chartHistoryAsOf || e.historyAsOf,
						session: e.chartHistorySession,
						coverage: e.chartTradeCoverage,
						checkedAt: e.chartTradeCheckedAt
					}),
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-cards",
						children: [
							/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsx)("small", { children: "过去 20 个交易日最低价" }), /* @__PURE__ */ (0, T.jsx)("h3", { children: N === null ? "待核验" : `$${N.toFixed(2)}` })] }),
							/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsx)("small", { children: "过去 20 个交易日最高价" }), /* @__PURE__ */ (0, T.jsx)("h3", { children: F === null ? "待核验" : `$${F.toFixed(2)}` })] }),
							/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsx)("small", { children: "估值情景" }), /* @__PURE__ */ (0, T.jsx)("h3", { children: "待研究" })] })
						]
					}),
					/* @__PURE__ */ (0, T.jsxs)("p", {
						className: "us-muted",
						children: [
							"历史高低点截至 ",
							e.historyAsOf,
							"，是观察参考，不保证构成支撑或压力；盘中价格可能已突破。具体加减仓需要估值、账户风险与持仓数据共同验证。"
						]
					}),
					e.valuationIssues?.[y] && /* @__PURE__ */ (0, T.jsxs)("div", {
						className: "us-note",
						children: [/* @__PURE__ */ (0, T.jsx)("b", { children: "估值数据待核验：" }), e.valuationIssues[y]]
					}),
					e.institution?.[y] && /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [
						/* @__PURE__ */ (0, T.jsx)("h3", { children: "机构持仓线索" }),
						/* @__PURE__ */ (0, T.jsx)("p", { children: e.institution[y].text }),
						/* @__PURE__ */ (0, T.jsx)("a", {
							href: e.institution[y].url,
							target: "_blank",
							rel: "noreferrer",
							children: "查看第三方申报整理 ↗"
						})
					] }),
					/* @__PURE__ */ (0, T.jsx)("div", { id: "valuation-detail" }),
					e.comparison?.[y] && /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [
						/* @__PURE__ */ (0, T.jsxs)("div", {
							className: "us-note",
							children: [/* @__PURE__ */ (0, T.jsxs)("b", { children: [e.comparison[y].action, "："] }), e.comparison[y].reason]
						}),
						/* @__PURE__ */ (0, T.jsx)("h3", { children: "经营与估值情景" }),
						/* @__PURE__ */ (0, T.jsx)("p", {
							className: "us-muted",
							children: "以下为条件性研究情景，并非目标价或收益预测。历史估值口径、增长和现金流尚须进一步复核；数值价格区间暂不发布。"
						}),
						/* @__PURE__ */ (0, T.jsx)("div", {
							className: "us-cards",
							children: [
								["保守", e.comparison[y].bear],
								["基准", e.comparison[y].base],
								["乐观", e.comparison[y].bull]
							].map(([e, t]) => /* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsx)("small", { children: e }), /* @__PURE__ */ (0, T.jsx)("p", { children: t })] }, e))
						})
					] }),
					/* @__PURE__ */ (0, T.jsx)(O, {
						brokerTrades: e.chartTrades || [],
						onChange: c
					}),
					/* @__PURE__ */ (0, T.jsxs)("details", {
						className: "research-details",
						children: [
							/* @__PURE__ */ (0, T.jsx)("summary", { children: "估值、财报与研究依据" }),
							/* @__PURE__ */ (0, T.jsx)("h3", { children: "估值与现金流参考" }),
							/* @__PURE__ */ (0, T.jsxs)("p", {
								className: "us-muted",
								children: [
									"估值数据日期：",
									e.valuationAsOf || "2026-11-19（历史快照）",
									"，不一定是当前估值。历史分位按最多 36 个逐月正市盈率样本计算，口径、利润变动及异常值会影响比较；不直接转成目标价。"
								]
							}),
							E ? /* @__PURE__ */ (0, T.jsxs)("div", {
								className: "us-cards",
								children: [
									/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsx)("small", { children: "收盘市盈率参考" }), /* @__PURE__ */ (0, T.jsx)("h3", { children: E.pe !== null && E.pe > 0 ? `${E.pe.toFixed(1)} 倍` : "亏损或不适用" })] }),
									/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsxs)("small", { children: [
										"历史中位数 · ",
										E.historical?.count || 0,
										" 个有效样本"
									] }), /* @__PURE__ */ (0, T.jsx)("h3", { children: E.historical ? `${E.historical.median.toFixed(1)} 倍` : "样本不足或不适用" })] }),
									/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsxs)("small", { children: ["最近财年经营现金流 · ", E.cash?.fp_end || "日期未知"] }), /* @__PURE__ */ (0, T.jsx)("h3", { children: D("cash_oper") ? `$${(Number(D("cash_oper")) / 1e9).toFixed(2)} 十亿` : "待核验" })] })
								]
							}) : /* @__PURE__ */ (0, T.jsx)("p", { children: "估值数据待核验。" }),
							/* @__PURE__ */ (0, T.jsx)("p", {
								className: "us-muted",
								children: "历史估值与利润口径未全部逐项复核，部分接口存在冲突；经营现金流不等于自由现金流，未单独覆盖资本化软件或税收异常，不作为排序唯一依据。"
							}),
							D("stock_based_cf") && /* @__PURE__ */ (0, T.jsxs)("p", {
								className: "us-muted",
								children: [
									"同财年现金流量表中的股权激励费用：$",
									(Number(D("stock_based_cf")) / 1e9).toFixed(2),
									" 十亿美元；它是非现金调整，不应简单视为当期现金支出，但需评估股本稀释与回购成本。"
								]
							}),
							e.cashWarnings?.[y] && /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [/* @__PURE__ */ (0, T.jsx)("p", { children: e.cashWarnings[y].text }), /* @__PURE__ */ (0, T.jsx)("a", {
								href: e.cashWarnings[y].url,
								target: "_blank",
								rel: "noreferrer",
								children: "核对公司现金流披露 ↗"
							})] }),
							/* @__PURE__ */ (0, T.jsx)("h3", { children: "财报数据" }),
							k ? /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [/* @__PURE__ */ (0, T.jsxs)("p", {
								className: "us-muted",
								children: [k.report_txt, " · 长桥财务摘要，部分为财年累计数据；以下为研究线索，重要指标须回查公司财报。"]
							}), /* @__PURE__ */ (0, T.jsxs)("div", {
								className: "us-cards",
								children: [
									/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsx)("small", { children: "营业收入（美元）" }), /* @__PURE__ */ (0, T.jsx)("h3", { children: j("operating_revenue") ? Number(j("operating_revenue").indicator_value).toLocaleString("en-US") : "待核验" })] }),
									/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsx)("small", { children: "净利润（美元）" }), /* @__PURE__ */ (0, T.jsx)("h3", { children: j("net_profit") ? Number(j("net_profit").indicator_value).toLocaleString("en-US") : "待核验" })] }),
									/* @__PURE__ */ (0, T.jsxs)("article", { children: [/* @__PURE__ */ (0, T.jsx)("small", { children: "营业收入同比" }), /* @__PURE__ */ (0, T.jsx)("h3", { children: j("operating_revenue")?.yoy ? A(Number(j("operating_revenue").yoy) * 100) : "待核验" })] })
								]
							})] }) : /* @__PURE__ */ (0, T.jsx)("p", { children: "财报摘要待核验。" }),
							/* @__PURE__ */ (0, T.jsx)("h3", { children: "历史估值、同行与事件复核" }),
							e.audit?.[y] ? /* @__PURE__ */ (0, T.jsxs)("div", {
								className: "us-note",
								children: [
									/* @__PURE__ */ (0, T.jsx)("p", { children: e.audit[y].history }),
									e.audit[y].calc && /* @__PURE__ */ (0, T.jsx)("p", { children: e.audit[y].calc }),
									/* @__PURE__ */ (0, T.jsx)("p", { children: e.audit[y].peers }),
									/* @__PURE__ */ (0, T.jsxs)("p", { children: [
										e.audit[y].event,
										" ",
										e.audit[y].eventUrl && /* @__PURE__ */ (0, T.jsx)("a", {
											href: e.audit[y].eventUrl,
											target: "_blank",
											rel: "noreferrer",
											children: "查看披露 ↗"
										})
									] })
								]
							}) : /* @__PURE__ */ (0, T.jsx)("p", { children: "逐项核验待完成。" }),
							/* @__PURE__ */ (0, T.jsx)("h3", { children: "研究线索" }),
							/* @__PURE__ */ (0, T.jsx)("p", { children: u[y]?.text || "当前尚未完成最新财报、历史估值及同行比较，暂不提供个股结论。" }),
							u[y]?.url && /* @__PURE__ */ (0, T.jsx)("a", {
								href: u[y].url,
								target: "_blank",
								rel: "noreferrer",
								children: "查看公司财报 ↗"
							}),
							/* @__PURE__ */ (0, T.jsxs)("p", {
								className: "us-muted",
								children: [
									"个股研究上次复核：",
									e.researchAsOf?.[y] || (u[y] ? "2026-11-20（历史记录）" : "尚无研究记录"),
									"；行情刷新不等同于重新研究。"
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsxs)("section", {
				className: "us-panel",
				id: "funds",
				children: [
					/* @__PURE__ */ (0, T.jsx)("h2", { children: "ETF 与杠杆工具" }),
					/* @__PURE__ */ (0, T.jsx)("p", {
						className: "us-muted",
						children: "分开列示，不与普通股票做同一套持有价值排行；杠杆 ETF 有每日重置和路径风险。"
					}),
					/* @__PURE__ */ (0, T.jsx)("div", {
						className: "fund-groups",
						children: [
							["其他 ETF", (e) => g(e) === "其他 ETF"],
							["债券 ETF", (e) => g(e) === "债券 ETF"],
							["杠杆基金", (e) => g(e) === "杠杆基金"]
						].map(([t, n]) => {
							let r = m.filter((t) => (e.fundSymbols || []).includes(t.symbol) && n(t));
							return /* @__PURE__ */ (0, T.jsxs)("div", { children: [/* @__PURE__ */ (0, T.jsx)("h3", { children: t }), r.length ? r.map((e) => /* @__PURE__ */ (0, T.jsxs)("p", { children: [
								e.name,
								"（",
								e.symbol,
								"） · ",
								e.account,
								" · ",
								e.quantity === null ? "数量待核验" : `${e.quantity} 份`,
								" · ",
								e.price ? `$${e.price.toFixed(2)}` : "价格待核验"
							] }, e.symbol)) : /* @__PURE__ */ (0, T.jsx)("p", { children: "暂无已确认记录" })] }, t);
						})
					}),
					/* @__PURE__ */ (0, T.jsx)("p", {
						className: "us-muted",
						children: "基金可能与个股或其他基金重复持有同一公司；具体重叠比例需核对最新基金成分及完整账户。基金按名称初分，请核对基金资料和杠杆倍数。"
					})
				]
			}),
			/* @__PURE__ */ (0, T.jsx)("section", {
				className: "us-panel event-panel",
				id: "events",
				children: /* @__PURE__ */ (0, T.jsxs)("details", { children: [
					/* @__PURE__ */ (0, T.jsxs)("summary", { children: [/* @__PURE__ */ (0, T.jsx)("span", { children: "重大变化检查" }), /* @__PURE__ */ (0, T.jsxs)("small", { children: [
						e.reviewStatus?.status === "complete" ? "已检查" : "部分复核",
						" · ",
						e.reviewStatus?.events?.length || 0,
						" 条线索"
					] })] }),
					/* @__PURE__ */ (0, T.jsx)("p", {
						className: "us-muted",
						children: e.reviewStatus?.checkedAt ? `上次检查：${e.reviewStatus.checkedAt} · ${e.reviewStatus.status === "complete" ? "已完成" : e.reviewStatus.status === "partial" ? "部分完成" : "未完成"}` : "尚未完成新版事件检查，不能据此判断没有重大变化。"
					}),
					e.reviewStatus?.summary && /* @__PURE__ */ (0, T.jsx)("p", { children: e.reviewStatus.summary }),
					e.reviewStatus?.events?.map((e, t) => /* @__PURE__ */ (0, T.jsxs)("p", { children: [
						e.symbol,
						" · ",
						e.date,
						" · ",
						e.summary,
						" ",
						/* @__PURE__ */ (0, T.jsx)("a", {
							href: e.url,
							target: "_blank",
							rel: "noreferrer",
							children: "查看来源 ↗"
						})
					] }, `${e.symbol}-${t}`))
				] })
			}),
			/* @__PURE__ */ (0, T.jsx)("section", {
				className: "us-panel",
				children: /* @__PURE__ */ (0, T.jsxs)("details", {
					className: "research-details",
					children: [
						/* @__PURE__ */ (0, T.jsx)("summary", { children: "机构持仓线索" }),
						/* @__PURE__ */ (0, T.jsx)("p", { children: "13F 为季度末快照，不能代表机构实时交易。重要持仓变动需逐项核对 SEC 原始申报，不依据网站估算成本或收益直接交易。" }),
						/* @__PURE__ */ (0, T.jsx)("a", {
							href: "https://aiyuan.ai/gurus",
							target: "_blank",
							rel: "noreferrer",
							children: "查看机构追踪资料 ↗"
						})
					]
				})
			})
		]
	});
}
function I({ payload: e }) {
	return e ? /* @__PURE__ */ (0, T.jsx)(F, { payload: e }) : /* @__PURE__ */ (0, T.jsx)(M, {});
}
export { I as USApp };
