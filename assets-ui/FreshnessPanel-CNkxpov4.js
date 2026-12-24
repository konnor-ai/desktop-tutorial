import { D as e, J as t, K as n, V as r, X as i, Y as a, Z as o, _t as s, at as c, ft as l, ht as u, j as d, mt as f, n as p, nt as m, o as h, q as g, s as _, st as v, t as y, u as b, w as x } from "./preferences-Cga1MnI9.js";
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
var C = f(S), w = {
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
var T = f(w), E = /* @__PURE__ */ s(u()), D = p(), O = {
	value: "核对中",
	note: ""
}, k = {
	value: "待核",
	note: "读取失败",
	alert: !0
};
async function A(e, t) {
	let n = await fetch(x + e, {
		cache: "no-store",
		signal: t
	});
	if (!n.ok) throw Error();
	return n;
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
	return a(e, t, n) ? {
		value: r,
		note: "交易日序列与日历不一致",
		alert: !0
	} : o([r], i(e, t));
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
	return !e || e.split(" 至 ").at(-1) > h() ? {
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
	let a = j(async (e) => {
		let t = r(), i = (await (await A("h/", e)).text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!t || r() !== t || !i) throw Error();
		let a = await _(i, t);
		if (r() !== t) throw Error();
		return {
			date: a.snapshotDate,
			confirmed: n(a.holdingsConfirmedAt)
		};
	}, e.checked), s = j(async (e) => {
		let t = r(), i = await (await A("us/portfolio.enc", e)).text();
		if (!t || r() !== t) throw Error();
		let a = await _(i, t);
		if (r() !== t) throw Error();
		return {
			date: a.asOf,
			coverage: a.refreshStatus?.sections?.holdings?.state,
			ib: n(a.positionAsOf?.IBKR),
			lb: n(a.positionAsOf?.Longbridge)
		};
	}, e.checked), c = j(async () => {
		let t = r();
		if (!t) throw Error();
		let n = e.hub || await b(t);
		if (r() !== t || !v(n, e.rows, e.version)) throw Error();
		return {
			rank: n.rankUpdate?.rankDate || n.stamp,
			dates: g(n.stocks.map((e) => e.date)),
			sample: n.stocks.filter((e) => e.pct).length,
			total: n.stocks.length
		};
	}, e.checked), l = (e, t) => e === void 0 ? O : e === null ? k : t, u = s?.coverage === "partial" ? "部分覆盖" : s?.coverage === "success" ? "仅含已连接账户" : "覆盖范围待核";
	return /* @__PURE__ */ (0, D.jsxs)("div", { children: [/* @__PURE__ */ (0, D.jsx)(I, { items: [
		{
			name: "A 股持仓行情",
			...l(a, o([a?.date], i(t, "A")))
		},
		{
			name: "美股持仓行情",
			...l(s, o([s?.date], i(t, "US")))
		},
		{
			name: "A 股持仓确认",
			...l(a, F(a?.confirmed || "", "仅普通账户"))
		},
		{
			name: "盈透持仓读取",
			...l(s, F(s?.ib || "", "北京时间"))
		},
		{
			name: "长桥持仓读取",
			...l(s, F(s?.lb || "", "北京时间"))
		},
		{
			name: "八行业排名",
			...l(c, F(c?.rank || "", "综合排名复核日"))
		},
		{
			name: "样本估值",
			...l(c, F(c?.dates || "", c?.sample + "/" + c?.total + " 家有正 PE 分位"))
		}
	] }), /* @__PURE__ */ (0, D.jsxs)("p", { children: [
		"美股",
		u,
		"。盈透和长桥的读取日期仅对应各自记录，不代表全部账户已核实。"
	] })] });
}
function R({ d: n, outlook: a }) {
	let s = n.checked ?? (n.error ? -1 : 0), u = M(s), [f] = y("privacy"), [p, g] = E.useState(!1), _ = j(async (e) => t(await (await A("industry-data.json", e)).json(), "A"), s), v = j(async (e) => t(await (await A("us/industry-data.json", e)).json(), "US"), s), b = (e, t, n) => t === void 0 || u === void 0 ? {
		name: e,
		...O
	} : t === null ? {
		name: e,
		...k
	} : t ? {
		name: e,
		...N(u, n, t)
	} : {
		name: e,
		value: "待核",
		note: "行业序列缺失或不一致",
		alert: !0
	}, x = !!r() && !f && !n.partial && !!n.version, S = (t, r) => {
		let a = n.rows.filter((e) => (x || e.study) && c(e.symbol) === r);
		if (u === void 0 || !a.length && n.busy) return {
			name: t,
			...O
		};
		let s = d(r), l = i(u, r);
		return s.pending && l === s.expected && a.length && a.every(e) ? {
			name: t,
			value: s.displayDay,
			pending: !0,
			note: "按上一交易日筛选，等待今日收盘更新"
		} : {
			name: t,
			...o(a.map((e) => e.tradeDate), l, a.some((e) => !!e.note && e.note !== "休市"))
		};
	}, w = [
		S("A 股跟踪", "A"),
		S("港股跟踪", "HK"),
		b("A 股行业", _, "A"),
		b("美股行业", v, "US")
	], T = w.filter((e) => e.alert), P = [{
		name: "研究观点",
		...a ? {
			value: a.date,
			note: m(a.validThrough, h()),
			alert: !!a.validThrough && a.validThrough < h()
		} : a === null ? k : O
	}, {
		name: "历史四行业榜",
		...a === void 0 ? O : F(a?.rankingDate || "", "存档日期")
	}], R = w.filter((e) => e.pending), z = T.length ? T.map((e) => e.name).join("、") + "待核" : R.length ? R.map((e) => e.name).join("、") + "等待收盘更新" : w.some((e) => e.value === O.value) ? "正在核对收盘日期" : "跟踪与行业均为最近收盘日";
	return /* @__PURE__ */ (0, D.jsxs)("details", {
		className: "fresh-panel",
		onToggle: (e) => g(e.currentTarget.open),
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
			/* @__PURE__ */ (0, D.jsx)(l, {
				size: 15,
				"aria-hidden": "true"
			})
		] }), p && /* @__PURE__ */ (0, D.jsxs)("div", {
			className: "fresh-contents",
			children: [/* @__PURE__ */ (0, D.jsx)("p", { children: "按各市场最近一次收盘核对。美股按美东交易日。" }), /* @__PURE__ */ (0, D.jsxs)("div", {
				className: "fresh-grid",
				children: [/* @__PURE__ */ (0, D.jsx)(I, { items: [...w, ...P] }), r() ? x ? /* @__PURE__ */ (0, D.jsx)(L, {
					d: n,
					sessions: u
				}) : /* @__PURE__ */ (0, D.jsx)("p", { children: f ? "隐私模式已隐藏持仓和样本估值。" : n.busy ? "正在核对持仓资料。" : "持仓与估值版本待核，请重新检查更新。" }) : null]
			})]
		})]
	});
}
export { C as i, P as n, T as r, R as t };
