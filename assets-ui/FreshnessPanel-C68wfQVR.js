import { $ as e, Ct as t, D as n, Q as r, bt as i, ct as a, dt as o, et as s, j as c, n as l, nt as u, o as d, pt as f, q as p, rt as m, s as h, t as g, tt as _, u as v, vt as y, w as b, xt as x } from "./preferences-CgvvkZe0.js";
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
var C = i(S), w = {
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
var T = i(w), E = /* @__PURE__ */ t(x()), D = l(), O = {
	value: "核对中",
	note: ""
}, k = {
	value: "待核",
	note: "读取失败",
	alert: !0
};
async function A(e, t) {
	let n = await fetch(b + e, {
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
	return _(e, t, n) ? {
		value: r,
		note: "交易日序列与日历不一致",
		alert: !0
	} : m([r], u(e, t));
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
	return !e || e.split(" 至 ").at(-1) > d() ? {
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
function L({ d: t, sessions: n }) {
	let i = j(async (e) => {
		let t = p(), n = (await (await A("h/", e)).text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!t || p() !== t || !n) throw Error();
		let i = await h(n, t);
		if (p() !== t) throw Error();
		return {
			date: i.snapshotDate,
			confirmed: r(i.holdingsConfirmedAt)
		};
	}, t.checked), a = j(async (e) => {
		let t = p(), n = await (await A("us/portfolio.enc", e)).text();
		if (!t || p() !== t) throw Error();
		let i = await h(n, t);
		if (p() !== t) throw Error();
		return {
			date: i.asOf,
			coverage: i.refreshStatus?.sections?.holdings?.state,
			ib: r(i.positionAsOf?.IBKR),
			lb: r(i.positionAsOf?.Longbridge)
		};
	}, t.checked), o = j(async () => {
		let n = p();
		if (!n) throw Error();
		let r = t.hub || await v(n);
		if (p() !== n || !f(r, t.rows, t.version)) throw Error();
		return {
			rank: r.rankUpdate?.rankDate || r.stamp,
			dates: e(r.stocks.map((e) => e.date)),
			sample: r.stocks.filter((e) => e.pct).length,
			total: r.stocks.length
		};
	}, t.checked), s = (e, t) => e === void 0 ? O : e === null ? k : t, c = a?.coverage === "partial" ? "部分覆盖" : a?.coverage === "success" ? "仅含已连接账户" : "覆盖范围待核";
	return /* @__PURE__ */ (0, D.jsxs)("div", { children: [/* @__PURE__ */ (0, D.jsx)(I, { items: [
		{
			name: "A 股持仓行情",
			...s(i, m([i?.date], u(n, "A")))
		},
		{
			name: "美股持仓行情",
			...s(a, m([a?.date], u(n, "US")))
		},
		{
			name: "A 股持仓确认",
			...s(i, F(i?.confirmed || "", "仅普通账户"))
		},
		{
			name: "盈透持仓读取",
			...s(a, F(a?.ib || "", "北京时间"))
		},
		{
			name: "长桥持仓读取",
			...s(a, F(a?.lb || "", "北京时间"))
		},
		{
			name: "八行业排名",
			...s(o, F(o?.rank || "", "综合排名复核日"))
		},
		{
			name: "样本估值",
			...s(o, F(o?.dates || "", o?.sample + "/" + o?.total + " 家有正 PE 分位"))
		}
	] }), /* @__PURE__ */ (0, D.jsxs)("p", { children: [
		"美股",
		c,
		"。盈透和长桥的读取日期仅对应各自记录，不代表全部账户已核实。"
	] })] });
}
function R({ d: e, outlook: t }) {
	let r = e.checked ?? (e.error ? -1 : 0), i = M(r), [l] = g("privacy"), [f, h] = E.useState(!1), _ = j(async (e) => s(await (await A("industry-data.json", e)).json(), "A"), r), v = j(async (e) => s(await (await A("us/industry-data.json", e)).json(), "US"), r), b = (e, t, n) => t === void 0 || i === void 0 ? {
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
	}, x = !!p() && !l && !e.partial && !!e.version, S = (t, r) => {
		let a = e.rows.filter((e) => (x || e.study) && o(e.symbol) === r);
		if (i === void 0 || !a.length && e.busy) return {
			name: t,
			...O
		};
		let s = c(r), l = u(i, r);
		return s.pending && l === s.expected && a.length && a.every(n) ? {
			name: t,
			value: s.displayDay,
			pending: !0,
			note: "按上一交易日筛选，等待今日收盘更新"
		} : {
			name: t,
			...m(a.map((e) => e.tradeDate), l, a.some((e) => !!e.note && e.note !== "休市"))
		};
	}, w = [
		S("A 股跟踪", "A"),
		S("港股跟踪", "HK"),
		b("A 股行业", _, "A"),
		b("美股行业", v, "US")
	], T = w.filter((e) => e.alert), P = [{
		name: "研究观点",
		...t ? {
			value: t.date,
			note: a(t.validThrough, d()),
			alert: !!t.validThrough && t.validThrough < d()
		} : t === null ? k : O
	}, {
		name: "历史四行业榜",
		...t === void 0 ? O : F(t?.rankingDate || "", "存档日期")
	}], R = w.filter((e) => e.pending), z = T.length ? T.map((e) => e.name).join("、") + "待核" : R.length ? R.map((e) => e.name).join("、") + "等待收盘更新" : w.some((e) => e.value === O.value) ? "正在核对收盘日期" : "跟踪与行业均为最近收盘日";
	return /* @__PURE__ */ (0, D.jsxs)("details", {
		className: "fresh-panel",
		onToggle: (e) => h(e.currentTarget.open),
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
			/* @__PURE__ */ (0, D.jsx)(y, {
				size: 15,
				"aria-hidden": "true"
			})
		] }), f && /* @__PURE__ */ (0, D.jsxs)("div", {
			className: "fresh-contents",
			children: [/* @__PURE__ */ (0, D.jsx)("p", { children: "按各市场最近一次收盘核对。美股按美东交易日。" }), /* @__PURE__ */ (0, D.jsxs)("div", {
				className: "fresh-grid",
				children: [/* @__PURE__ */ (0, D.jsx)(I, { items: [...w, ...P] }), p() ? x ? /* @__PURE__ */ (0, D.jsx)(L, {
					d: e,
					sessions: i
				}) : /* @__PURE__ */ (0, D.jsx)("p", { children: l ? "隐私模式已隐藏持仓和样本估值。" : e.busy ? "正在核对持仓资料。" : "持仓与估值版本待核，请重新检查更新。" }) : null]
			})]
		})]
	});
}
export { C as i, P as n, T as r, R as t };
