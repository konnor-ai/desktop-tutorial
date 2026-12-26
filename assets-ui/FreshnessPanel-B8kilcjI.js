import { Ct as e, E as t, N as n, St as r, Tt as i, Y as a, at as o, bt as s, c, et as l, f as u, ht as d, i as f, it as p, k as m, l as h, n as g, nt as _, pt as v, rt as y, tt as b, ut as x } from "./preferences-B4FqKhuO.js";
// node_modules/lucide-react/dist/esm/icons/calendar-clock.mjs
var S = {
	name: "calendar-clock",
	size: 24,
	node: [
		["path", {
			d: "M16 14v2.2l1.6 1",
			key: "fo4ql5"
		}],
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["path", {
			d: "M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338",
			key: "7hb8p4"
		}],
		["path", {
			d: "M3 9h5.859",
			key: "numkqi"
		}],
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}],
		["circle", {
			cx: "16",
			cy: "16",
			r: "6",
			key: "qoo3c4"
		}]
	]
};
S.node;
var C = r(S), w = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M12 6v6h4",
		key: "135r8i"
	}]]
};
w.node;
var T = r(w), E = /* @__PURE__ */ i(e()), D = f(), O = {
	value: "核对中",
	note: ""
}, k = {
	value: "待核",
	note: "读取失败",
	alert: !0
};
async function A(e, n) {
	let r = await fetch(t + e, {
		cache: "no-store",
		signal: n
	});
	if (!r.ok) throw Error();
	return r;
}
function j(e, t) {
	let [n, r] = E.useState();
	return E.useEffect(() => {
		if (t === 0) return;
		let n = new AbortController();
		return e(AbortSignal.any([n.signal, AbortSignal.timeout(15e3)])).then((e) => {
			n.signal.aborted || r(e);
		}).catch(() => {
			n.signal.aborted || r(null);
		}), () => n.abort();
	}, [t]), n;
}
function M(e) {
	return j(async (e) => (await A("market-sessions.json", e)).json(), e);
}
function N(e, t, n) {
	let r = n.at(-1);
	return y(e, t, n) ? {
		value: r,
		note: "交易日序列与日历不一致",
		alert: !0
	} : o([r], p(e, t));
}
function P({ us: e, dates: t, behind: n }) {
	let r = M(), [, i] = E.useReducer((e) => e + 1, 0);
	E.useEffect(() => {
		let e = window.setInterval(i, 3e4);
		return window.addEventListener("focus", i), () => {
			clearInterval(e), window.removeEventListener("focus", i);
		};
	}, []);
	let a = N(r, e ? "US" : "A", t);
	return !n && (r === void 0 || !a.alert) ? null : /* @__PURE__ */ (0, D.jsxs)("p", {
		className: "ds-alert",
		role: "status",
		children: [
			n ? "行业数据落后于 A 股跟踪页。" : "",
			a.alert && r !== void 0 && (e ? "美股行业（美东）" : "A 股行业") + a.note + "。",
			"仅供历史回看，请勿当作最新行情。"
		]
	});
}
function F(e, t) {
	return !e || e.split(" 至 ").at(-1) > c() ? {
		value: "待核",
		note: t,
		alert: !0
	} : {
		value: e,
		note: t
	};
}
function I({ items: e }) {
	return /* @__PURE__ */ (0, D.jsx)("dl", {
		className: "fresh-rows",
		children: e.map((e) => /* @__PURE__ */ (0, D.jsxs)("div", {
			className: e.alert ? "fresh-warning" : "",
			children: [
				/* @__PURE__ */ (0, D.jsx)("dt", { children: e.name }),
				/* @__PURE__ */ (0, D.jsx)("dd", { children: e.value }),
				/* @__PURE__ */ (0, D.jsx)("dd", { children: e.note })
			]
		}, e.name))
	});
}
function L({ d: e, sessions: t }) {
	let n = j(async (e) => {
		let t = a(), n = (await (await A("h/", e)).text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!t || a() !== t || !n) throw Error();
		let r = await h(n, t);
		if (a() !== t) throw Error();
		return {
			date: r.snapshotDate,
			confirmed: l(r.holdingsConfirmedAt)
		};
	}, e.checked), r = j(async (e) => {
		let t = a(), n = await (await A("us/portfolio.enc", e)).text();
		if (!t || a() !== t) throw Error();
		let r = await h(n, t);
		if (a() !== t) throw Error();
		return {
			date: r.asOf,
			coverage: r.refreshStatus?.sections?.holdings?.state,
			ib: l(r.positionAsOf?.IBKR),
			lb: l(r.positionAsOf?.Longbridge)
		};
	}, e.checked), i = j(async () => {
		let t = a();
		if (!t) throw Error();
		let n = e.hub || await u(t);
		if (a() !== t || !d(n, e.rows, e.version)) throw Error();
		return {
			rank: n.rankUpdate?.rankDate || n.stamp,
			dates: b(n.stocks.map((e) => e.date)),
			sample: n.stocks.filter((e) => e.pct).length,
			total: n.stocks.length
		};
	}, e.checked), s = (e, t) => e === void 0 ? O : e === null ? k : t, c = r?.coverage === "partial" ? "部分覆盖" : r?.coverage === "success" ? "仅含已连接账户" : "覆盖范围待核";
	return /* @__PURE__ */ (0, D.jsxs)("div", { children: [/* @__PURE__ */ (0, D.jsx)(I, { items: [
		{
			name: "A 股持仓行情",
			...s(n, o([n?.date], p(t, "A")))
		},
		{
			name: "美股持仓行情",
			...s(r, o([r?.date], p(t, "US")))
		},
		{
			name: "A 股持仓确认",
			...s(n, F(n?.confirmed || "", "仅普通账户"))
		},
		{
			name: "盈透持仓读取",
			...s(r, F(r?.ib || "", "北京时间"))
		},
		{
			name: "长桥持仓读取",
			...s(r, F(r?.lb || "", "北京时间"))
		},
		{
			name: "八行业排名",
			...s(i, F(i?.rank || "", "综合排名复核日"))
		},
		{
			name: "样本估值",
			...s(i, F(i?.dates || "", i?.sample + "/" + i?.total + " 家有正 PE 分位"))
		}
	] }), /* @__PURE__ */ (0, D.jsxs)("p", { children: [
		"美股",
		c,
		"。盈透和长桥的读取日期仅对应各自记录，不代表全部账户已核实。"
	] })] });
}
function R({ d: e, outlook: t }) {
	let r = e.checked ?? (e.error ? -1 : 0), i = M(r), [l] = g("privacy"), [u, d] = E.useState(!1), f = j(async (e) => _(await (await A("industry-data.json", e)).json(), "A"), r), h = j(async (e) => _(await (await A("us/industry-data.json", e)).json(), "US"), r), y = (e, t, n) => t === void 0 || i === void 0 ? {
		name: e,
		...O
	} : t === null ? {
		name: e,
		...k
	} : t ? {
		name: e,
		...N(i, n, t)
	} : {
		name: e,
		value: "待核",
		note: "行业序列缺失或不一致",
		alert: !0
	}, b = !!a() && !l && !e.partial && !!e.version, S = (t, r) => {
		let a = e.rows.filter((e) => (b || e.study) && v(e.symbol) === r);
		if (i === void 0 || !a.length && e.busy) return {
			name: t,
			...O
		};
		let s = n(r), c = p(i, r);
		return s.pending && c === s.expected && a.length && a.every(m) ? {
			name: t,
			value: s.displayDay,
			pending: !0,
			note: "按上一交易日筛选，等待今日收盘更新"
		} : {
			name: t,
			...o(a.map((e) => e.tradeDate), c, a.some((e) => !!e.note && e.note !== "休市"))
		};
	}, w = [
		S("A 股跟踪", "A"),
		S("港股跟踪", "HK"),
		y("A 股行业", f, "A"),
		y("美股行业", h, "US")
	], T = w.filter((e) => e.alert), P = [{
		name: "研究观点",
		...t ? {
			value: t.date,
			note: x(t.validThrough, c()),
			alert: !!t.validThrough && t.validThrough < c()
		} : t === null ? k : O
	}, {
		name: "历史四行业榜",
		...t === void 0 ? O : F(t?.rankingDate || "", "存档日期")
	}], R = w.filter((e) => e.pending), z = T.length ? T.map((e) => e.name).join("、") + "待核" : R.length ? R.map((e) => e.name).join("、") + "等待收盘更新" : w.some((e) => e.value === O.value) ? "正在核对收盘日期" : "跟踪与行业均为最近收盘日";
	return /* @__PURE__ */ (0, D.jsxs)("details", {
		className: "fresh-panel",
		onToggle: (e) => d(e.currentTarget.open),
		children: [/* @__PURE__ */ (0, D.jsxs)("summary", { children: [
			/* @__PURE__ */ (0, D.jsx)(C, {
				size: 16,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, D.jsx)("strong", { children: "数据日期" }),
			/* @__PURE__ */ (0, D.jsx)("span", {
				className: T.length ? "fresh-warning" : "",
				children: z
			}),
			/* @__PURE__ */ (0, D.jsx)(s, {
				size: 15,
				"aria-hidden": "true"
			})
		] }), u && /* @__PURE__ */ (0, D.jsxs)("div", {
			className: "fresh-contents",
			children: [/* @__PURE__ */ (0, D.jsx)("p", { children: "按各市场最近一次收盘核对。美股按美东交易日。" }), /* @__PURE__ */ (0, D.jsxs)("div", {
				className: "fresh-grid",
				children: [/* @__PURE__ */ (0, D.jsx)(I, { items: [...w, ...P] }), a() ? b ? /* @__PURE__ */ (0, D.jsx)(L, {
					d: e,
					sessions: i
				}) : /* @__PURE__ */ (0, D.jsx)("p", { children: l ? "隐私模式已隐藏持仓和样本估值。" : e.busy ? "正在核对持仓资料。" : "持仓与估值版本待核，请重新检查更新。" }) : null]
			})]
		})]
	});
}
export { C as i, P as n, T as r, R as t };
