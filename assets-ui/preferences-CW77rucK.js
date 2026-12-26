// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), te = Symbol.for("react.view_transition"), f = Symbol.iterator;
	function ne(e) {
		return typeof e != "object" || !e ? null : (e = f && e[f] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var p = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, m = Object.assign, h = {};
	function g(e, t, n) {
		this.props = e, this.context = t, this.refs = h, this.updater = n || p;
	}
	g.prototype.isReactComponent = {}, g.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, g.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function re() {}
	re.prototype = g.prototype;
	function ie(e, t, n) {
		this.props = e, this.context = t, this.refs = h, this.updater = n || p;
	}
	var _ = ie.prototype = new re();
	_.constructor = ie, m(_, g.prototype), _.isPureReactComponent = !0;
	var ae = Array.isArray;
	function v() {}
	var y = {
		H: null,
		A: null,
		T: null,
		S: null
	}, b = Object.prototype.hasOwnProperty;
	function x(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function oe(e, t) {
		return x(e.type, t, e.props);
	}
	function se(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ce(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var S = /\/+/g;
	function le(e, t) {
		return typeof e == "object" && e && e.key != null ? ce("" + e.key) : t.toString(36);
	}
	function ue(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(v, v) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function C(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, C(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + le(e, 0) : a, ae(o) ? (i = "", c != null && (i = c.replace(S, "$&/") + "/"), C(o, r, i, "", function(e) {
			return e;
		})) : o != null && (se(o) && (o = oe(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(S, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ae(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + le(a, u), c += C(a, r, i, s, o);
		else if (u = ne(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + le(a, u++), c += C(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return C(ue(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function w(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return C(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function de(e) {
		if (e._status === -1) {
			var t = e._result, n = t();
			n.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t, n.status === void 0 && (n.status = "fulfilled", n.value = t));
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t, n.status === void 0 && (n.status = "rejected", n.reason = t));
			}), e._status === -1 && (e._status = 0, e._result = n);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var T = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function E(e) {
		var t = y.T, n = {};
		n.types = t === null ? null : t.types, y.T = n;
		try {
			var r = e(), i = y.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(v, T);
		} catch (e) {
			T(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), y.T = t;
		}
	}
	function fe(e) {
		var t = y.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else E(fe.bind(null, e));
	}
	var pe = {
		map: w,
		forEach: function(e, t, n) {
			w(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return w(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return w(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!se(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = ee, e.Children = pe, e.Component = g, e.Fragment = r, e.Profiler = a, e.PureComponent = ie, e.StrictMode = i, e.Suspense = l, e.ViewTransition = te, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = y, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return y.H.useMemoCache(e);
		}
	}, e.addTransitionType = fe, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = m({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !b.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return x(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) b.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return x(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = se, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: de
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = E, e.unstable_useCacheRefresh = function() {
		return y.H.useCacheRefresh();
	}, e.use = function(e) {
		return y.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return y.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return y.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return y.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return y.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return y.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return y.H.useEffectEvent(e);
	}, e.useId = function() {
		return y.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return y.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return y.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return y.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return y.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return y.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return y.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return y.H.useRef(e);
	}, e.useState = function(e) {
		return y.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return y.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return y.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ c(u(), 1), ee = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function te(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: ee(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var f = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, ne = (e) => {
	let t = f(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, p = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), m = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function h(e) {
	return e != null;
}
function g(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? m.width, a = e.size ?? e.height ?? m.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? p(...c) : p("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? m["stroke-width"]) * Number(e.size ?? e.width ?? m.width) / Number(t.size ?? t.width ?? m.width) : t.strokeWidth ?? m["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(m).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && h(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && h(t.width) && { [r("width")]: t.width },
			..."height" in t && h(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function re(e, t = {}) {
	return g(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var ie = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, _ = (0, d.createContext)({}), ae = () => (0, d.useContext)(_), v = (0, d.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...ee }, te) => {
	let { size: f = 24, strokeWidth: ne = 2, absoluteStrokeWidth: m = !1, nonScalingStroke: h = !1, color: g = "currentColor", className: _ = "" } = ae() ?? {}, v = !!c || ie(ee), [y, b, x = []] = re(u, {
		color: e ?? g,
		width: n ?? t ?? f,
		height: r ?? t ?? f,
		strokeWidth: i ?? ne,
		absoluteStrokeWidth: a ?? m,
		nonScalingStroke: o ?? h,
		className: p(_, s),
		hasA11yProp: v,
		attributes: ee
	});
	return (0, d.createElement)(y, {
		ref: te,
		...b
	}, [...x.map(([e, t]) => (0, d.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function y(e, t = [], n = []) {
	let r = typeof e == "string" ? te(e, t, n) : e, i = (0, d.forwardRef)(({ className: e, ...t }, n) => (0, d.createElement)(v, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = ne(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var b = {
	name: "arrow-up-right",
	size: 24,
	node: [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]]
};
b.node;
var x = y(b), oe = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
oe.node;
var se = y(oe);
// src/rank-update.ts
function ce(e, t, n) {
	if (e.version !== n) return !1;
	let r = new Map(e.stocks.map((e) => [e.symbol, e]));
	return t.every(({ symbol: t, industry: n, study: i }) => {
		if (!i) return !0;
		let a = r.get(t);
		return !!a && a.industry === n && Number.isInteger(i.rank) && (e.rankUpdate ? a.trackingRank : a.rank) === i.rank;
	});
}
function S(e) {
	return !!e && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
function le(e, t) {
	let n = e.previousRank;
	if (!t || !S(t.previousDate) || !S(t.rankDate) || t.previousDate > t.rankDate || t.previousDate === t.rankDate && !(Number.isInteger(t.revision) && (t.revision ?? 0) >= 2) || !Number.isInteger(n) || n == null || n < 1 || n > 10 || !Number.isInteger(e.rank) || e.rank < 1 || e.rank > 10) return null;
	let r = n - e.rank;
	return {
		previous: n,
		delta: r,
		label: r ? (r > 0 ? "升 " : "降 ") + Math.abs(r) + " 名" : "持平"
	};
}
function ue(e, t, n = Date.now()) {
	if (!S(e)) return {
		label: "时间待核",
		due: !1
	};
	let r = e + "T" + t + ":00+08:00", i = n >= Date.parse(r), a = new Date(n + 288e5).getUTCFullYear();
	return {
		stamp: r,
		due: i,
		label: (Number(e.slice(0, 4)) === a ? e.slice(5) : e).replaceAll("-", "/") + " " + t
	};
}
function C(e) {
	return e != null && String(e).trim() && Number.isFinite(Number(e)) ? Number(e).toFixed(2) : "—";
}
function w(e, t) {
	let n = e?.match(/[0-9]{5,6}\.(?:SH|SZ|HK)/)?.[0];
	return n && t.has(n) ? "" : e || "";
}
function de(e, t) {
	let n = new Set(e.filter((e) => e.study && !e.study.eligible && e.study.entryHigh == null).map((e) => e.symbol)), r = new Map(t?.stocks.map((e) => [e.symbol, e]));
	return e.map((e) => {
		if (!e.study) return e;
		let i = r.get(e.symbol), a = e.study.alternative || "";
		if (i && t?.rankUpdate && (a = w(i.alt, n), !a && i.permission !== "主板")) {
			let e = t.stocks.filter((e) => e.industry === i.industry && e.permission === "主板" && e.rank > i.rank && !n.has(e.symbol)).sort((e, t) => e.rank - t.rank)[0];
			e && (a = e.name + "（" + e.symbol + "）");
		}
		return a = w(a, n), {
			...e,
			study: {
				...e.study,
				alternative: a,
				researchRank: i?.rank
			}
		};
	});
}
// src/session.ts
var T = (e = /* @__PURE__ */ new Date()) => new Date(e.getTime() + 288e5).toISOString().slice(0, 10), E = (e) => e.endsWith(".HK") ? "HK" : "A";
function fe(e) {
	return e.endsWith(".HK") ? "港股" : /^(5|15|16|18)/.test(e) ? "场内 ETF" : /^30/.test(e) ? "创业板" : /^68/.test(e) ? "科创板" : /^(60|00)/.test(e) ? "主板" : "其他";
}
var pe = (e) => (e.getUTCHours() + 8) % 24 * 60 + e.getUTCMinutes(), me = (e) => Number.isInteger(e) && e >= 0 && e < 1440;
function he(e, t, n) {
	for (let r = 1; r <= 15; r++) {
		let i = T(/* @__PURE__ */ new Date(n.getTime() - 864e5 * r)), a = t[e]?.[i];
		if (!me(a)) break;
		if (a > 0) return i;
	}
	return "";
}
function ge(e, t, n) {
	if (!/^\d{4}-\d\d-\d\d$/.test(t)) return;
	let r = /* @__PURE__ */ new Date(t + "T00:00:00+08:00"), i = n[e]?.[t];
	if (Number.isFinite(r.getTime()) && T(r) === t && me(i) && i > 0) return r;
}
function _e(e, t, n, r) {
	if (!n || !Number.isFinite(n.close) || n.close <= 0 || !n.tradeDate) return;
	let i = E(e), a = ge(i, t, r);
	if (a && (n.tradeDate === t || n.tradeDate === he(i, r, a))) return n;
}
function ve(e, t) {
	return e.filter((e) => (!e.note || e.note === "休市") && Number.isFinite(e.close) && e.close > 0 && e.currency === (E(e.symbol) === "A" ? "人民币" : "港元") && ge(E(e.symbol), e.tradeDate, t)).map(({ symbol: e, name: t, currency: n, tradeDate: r, close: i }) => ({
		symbol: e,
		name: t,
		currency: n,
		tradeDate: r,
		close: i
	}));
}
function ye(e, t, n = /* @__PURE__ */ new Date()) {
	let r = T(n), i = pe(n), a = t[e]?.[r];
	if (!me(a)) return {
		label: "日历待核",
		live: !1,
		expected: ""
	};
	let o = a ? i < 570 ? "盘前" : i >= a ? "已收盘" : i >= (e === "A" ? 690 : 720) && i < 780 ? "午休" : "盘中" : "休市", s = a && i >= a ? r : he(e, t, n);
	return {
		label: o,
		live: o === "盘中",
		expected: s
	};
}
function be(e, t, n, r = /* @__PURE__ */ new Date()) {
	let i = ye(e, t, r), a = i.label === "已收盘" && !!n && n < i.expected && n === he(e, t, r);
	return {
		...i,
		displayDay: a ? n : i.expected,
		pending: a,
		due: a && pe(r) >= 990
	};
}
function xe(e, t) {
	let n = (e - t) * 100 / e;
	return n > 0 && n < .05 ? "不足 0.1%" : (Math.round((n + 1e-10) * 10) / 10).toFixed(1) + "%";
}
function D(e, t) {
	if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
	let n = new Set(t);
	return n.size === t.length && new Set(e).size === n.size && e.every((e) => n.has(e));
}
function Se(e, t) {
	return t.filter((t) => t.industry === e.industry && t.permission === "主板" && t.rank > e.rank).sort((e, t) => e.rank - t.rank);
}
// src/outlook.ts
var O = [
	["authors", "作者对比"],
	["scenarios", "行情推演"],
	["industries", "行业机会"],
	["changes", "本周变化"],
	["checks", "观点验证"]
];
function k(e) {
	return typeof e == "string" ? e.trim() : "";
}
function A(e) {
	let t = k(e);
	return /^\d{4}-\d\d-\d\d$/.test(t) && Number.isFinite(Date.parse(t)) && new Date(t).toISOString().slice(0, 10) === t ? t : "";
}
function j(e) {
	try {
		let t = new URL(k(e)), n = /token|auth|secret|cookie|key|signature|session|ticket/i;
		if (t.protocol === "https:" && !t.username && !t.password && !/^(?:localhost|127[.]|\[::1\])/.test(t.hostname) && !n.test(t.hash) && !Array.from(t.searchParams.keys()).some((e) => n.test(e))) return t.href;
	} catch {}
	return "";
}
function Ce(e, t) {
	if (!e || typeof e != "object") return [];
	let n = e, r = k(n.title), i = k(n.detail);
	return !r || !i || n.date !== void 0 && (!A(n.date) || A(n.date) > t) || n.validThrough !== void 0 && !A(n.validThrough) ? [] : [{
		title: r,
		detail: i,
		label: k(n.label),
		date: A(n.date),
		validThrough: A(n.validThrough),
		source: j(n.source)
	}];
}
function we(e, t) {
	if (!e || typeof e != "object") return null;
	let n = e, r = A(n.date), i = k(n.summary);
	if (!r || r > t || !i || n.validThrough !== void 0 && !A(n.validThrough)) return null;
	let a = O.flatMap(([e, t]) => {
		let i = n[e], a = Array.isArray(i) ? i.flatMap((e) => Ce(e, r)) : [];
		return a.length ? [{
			key: e,
			title: t,
			items: a
		}] : [];
	});
	return {
		date: r,
		summary: i,
		impact: k(n.impact),
		source: j(n.source),
		sourceLabel: k(n.sourceLabel),
		validThrough: A(n.validThrough),
		rankingDate: A(n.rankingDate),
		sections: a
	};
}
function Te(e, t) {
	return e ? e < t ? e + " 已到期 · 待复核" : e === t ? "今日复核" : e + " 复核" : "复核日待定";
}
var Ee = /历史|已到期|已失效/, De = (e) => typeof e == "string" && /^[0-9a-f]{64}$/.test(e);
async function Oe(e) {
	let t = await crypto.subtle.digest("SHA-256", e);
	return Array.from(new Uint8Array(t), (e) => e.toString(16).padStart(2, "0")).join("");
}
function ke(e, t, n, r) {
	return Array.isArray(e) && e.length > 0 && e.length <= 30 && e.every((e) => {
		if (!e || typeof e != "object" || Array.isArray(e) || !k(e.title) || !k(e.detail)) return !1;
		let i = [
			"title",
			"detail",
			"label",
			"date",
			"validThrough",
			"source"
		];
		if (Object.entries(e).some(([e, t]) => !i.includes(e) || typeof t != "string" || r && t.length > 420)) return !1;
		let a = "date" in e ? e.date : t.date, o = "validThrough" in e ? e.validThrough : t.validThrough;
		if (!a || !o || A(a) !== a || A(o) !== o || a > t.date || o < a || o < n && !Ee.test(k(e.label))) return !1;
		if ("source" in e) {
			let t = j(e.source);
			if (!t || r && /zsxq\.com$|notion\./i.test(new URL(t).hostname)) return !1;
		}
		return !0;
	});
}
function Ae(e, t, n) {
	if (!t.validThrough || !t.rankingDate || t.rankingDate > t.date || e.date !== t.date || e.validThrough !== t.validThrough || e.rankingDate !== t.rankingDate) return !1;
	let r = [
		"date",
		"validThrough",
		"rankingDate",
		"source",
		"sourceLabel",
		"summary",
		"impact"
	], i = O.map(([e]) => String(e)).filter((e) => e !== "authors");
	return Object.entries(e).some(([e, t]) => !i.includes(e) && (!r.includes(e) || typeof t != "string" || t.length > 420)) || "source" in e && (!t.source || /zsxq\.com$|notion\./i.test(new URL(t.source).hostname)) ? !1 : i.every((r) => ke(e[r], t, n, !0));
}
function M(e, t, n, r) {
	let i = O.flatMap(([t]) => {
		let i = r?.sections.find((e) => e.key === t), a = e.sections.find((e) => e.key === t), o = i ?? a;
		if (!o) return [];
		let s = (t, r) => (t?.items ?? []).flatMap((t) => {
			let i = t.validThrough || e.validThrough;
			if (i && i < (t.date || e.date)) return [];
			let a = Ee.test(t.label) || !!(i && i < n) || !!(e.validThrough && e.validThrough < n);
			return [{
				...t,
				restricted: r,
				historical: a,
				validThrough: e.validThrough && i > e.validThrough ? e.validThrough : i
			}];
		}), c = s(i, !0), l = c.some((e) => !e.historical) ? c : [...s(a, !1), ...c];
		return l.length ? [{
			...o,
			items: l
		}] : [];
	});
	return {
		...e,
		state: t,
		sections: i,
		impact: r?.impact || e.impact,
		privateImpact: !!r?.impact,
		source: r?.source || e.source,
		privateSource: !!r?.source,
		sourceLabel: r?.source ? r.sourceLabel : e.sourceLabel
	};
}
function je(e, t, n, r) {
	if (!e || typeof e != "object" || Array.isArray(e)) return;
	let i = e;
	if (!(i.date !== t.date || i.validThrough !== t.validThrough || i.publicSha256 !== n || "rankingDate" in i && i.rankingDate !== t.rankingDate || !Array.isArray(i.authors)) && !("source" in i && i.source !== void 0 && !j(i.source))) {
		for (let [e] of O) if (e in i && !ke(i[e], t, r, !1)) return;
		return we({
			...i,
			summary: t.summary
		}, t.date);
	}
}
async function Me(e, t, n) {
	let r = new TextDecoder("utf-8", { fatal: !0 }), i = JSON.parse(r.decode(e)), a = we(i, t);
	if (!a || [
		"authors",
		"publicSha256",
		"contextSha256",
		"outlookPair"
	].some((e) => e in i) || a.validThrough && a.validThrough < a.date) return null;
	if (!n) return M(a, "public", t);
	if (a.validThrough && a.validThrough < t) return M(a, "expired", t);
	let o = () => M(a, "unverified", t);
	if (!Ae(i, a, t)) return o();
	try {
		let i = n.pair, s = i?.publicSha256, c = i?.contextSha256;
		if (!De(s) || !De(c) || await Oe(e) !== s) return o();
		let l = (await n.load()).slice(0);
		if (await Oe(l) !== c) return o();
		let u = je(await n.open(r.decode(l)), a, s, t);
		if (u) return M(a, "matched", t, u);
	} catch {}
	return o();
}
// src/position-review.ts
function Ne(e, t = Date.now()) {
	let n = e.positionReview;
	if (!e.plan?.paused || !n || n.forPlan !== e.plan.validOn || [
		n.label,
		n.summary,
		n.reduce,
		n.cover,
		n.t,
		n.cancel
	].some((e) => typeof e != "string" || !e.trim())) return null;
	let r = [
		n.sourceAt,
		n.asOf,
		n.until
	];
	if (r.some((e) => typeof e != "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+08:00$/.test(e))) return null;
	let [i, a, o] = r.map((e) => Date.parse(e)), s = n.asOf.slice(0, 10);
	return !r.every((e) => e.startsWith(s)) || s < n.forPlan || !(i <= a && a <= t && a < o) ? null : {
		data: n,
		historical: t >= o || e.tradeDate >= s || !!e.note,
		date: s,
		stamp: s + " " + n.asOf.slice(11, 16)
	};
}
function Pe(e, t, n) {
	let r = t?.rows.find((e) => e.symbol === n);
	return !!t && !!r && /^[a-f0-9]{64}$/.test(e.sourceId) && t.sourceId === e.sourceId && t.date + "T" + t.time === e.sourceAt.slice(0, 16) && r.shares === e.shares && r.available === e.available && r.cost === e.cost;
}
// src/broker-snapshot.ts
function Fe(e, t) {
	let n = e?.brokerSnapshot;
	if (!e || !n || !t || n.date !== t || !/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time)) return null;
	let r = [...e.stocks, ...e.etfs];
	if (!Array.isArray(n.rows) || !n.rows.length || n.rows.length !== r.length || ![
		n.value,
		n.pnl,
		n.dayPnl,
		n.dayPct
	].every(Number.isFinite)) return null;
	let i = new Map(n.rows.map((e) => [e.symbol, e]));
	if (i.size !== r.length || new Set(r.map((e) => e.symbol)).size !== r.length) return null;
	for (let e of r) {
		let n = i.get(e.symbol);
		if (!n || e.positionDate !== t || !["ordinary", "ordinary_partial"].includes(e.quantityScope) || n.shares !== e.shares || n.cost !== e.cost || !Number.isSafeInteger(n.shares) || n.shares <= 0 || !Number.isSafeInteger(n.available) || n.available < 0 || n.available > n.shares || ![
			n.price,
			n.value,
			n.cost,
			n.pnl,
			n.pct
		].every(Number.isFinite) || n.price <= 0 || Math.abs(n.shares * n.price - n.value) > .005) return null;
	}
	for (let e of ["value", "pnl"]) if (Math.abs(n.rows.reduce((t, n) => t + n[e], 0) - n[e]) > .005) return null;
	return n;
}
function Ie(e, t, n) {
	return e ? t && t >= e ? "close" : n?.date === e ? "broker" : "unavailable" : "unavailable";
}
// src/freshness.ts
function N(e) {
	return typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
}
var Le = (e) => new Intl.DateTimeFormat("en-US", {
	timeZone: e,
	hourCycle: "h23",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
}), Re = Le("America/New_York"), ze = Le("Asia/Shanghai");
function Be(e, t, n = /* @__PURE__ */ new Date()) {
	let r = e?.[t];
	if (!r || !Number.isFinite(n.getTime())) return "";
	let i = (t === "US" ? Re : ze).formatToParts(n), a = (e) => i.find((t) => t.type === e)?.value, o = Date.parse([
		a("year"),
		a("month"),
		a("day")
	].join("-")), s = Number(a("hour")) * 60 + Number(a("minute"));
	for (let e = 0; e <= 15; e++) {
		let t = (/* @__PURE__ */ new Date(o - e * 864e5)).toISOString().slice(0, 10), n = r[t];
		if (!Number.isInteger(n) || n < 0 || n >= 1440) return "";
		if (n && (e || s >= n)) return t;
	}
	return "";
}
function Ve(e) {
	if (!e.length || !e.every(N)) return "";
	let t = [...e].sort();
	return t[0] === t.at(-1) ? t[0] : t[0] + " 至 " + t.at(-1);
}
function He(e, t, n = !1) {
	let r = Ve(e), i = (e) => ({
		value: r || "待核",
		note: e,
		alert: !0
	});
	return r ? N(t) ? r.includes(" 至 ") ? i("日期不一，应为 " + t) : r < t ? i("滞后，应为 " + t) : r > t ? i("早于收盘或日期有误") : n ? i("部分报价待核") : {
		value: r,
		note: "与最近收盘日一致"
	} : i("交易日历待核") : i("日期缺失或有误");
}
function Ue(e) {
	if (N(e)) return e;
	if (typeof e != "string" || !N(e.slice(0, 10)) || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(e)) return "";
	let t = e.replace(" ", "T"), n = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(e) ? t : t + "+08:00");
	return Number.isFinite(n) ? new Date(n + 288e5).toISOString().slice(0, 10) : "";
}
var We = [
	"SPY",
	"QQQ",
	"XLK",
	"XLC",
	"XLY",
	"XLP",
	"XLF",
	"XLV",
	"XLI",
	"XLE",
	"XLB",
	"XLU",
	"XLRE",
	"SMH",
	"IGV"
];
function Ge(e, t) {
	if (!e || typeof e != "object") return "";
	let { asOf: n, date: r, series: i } = e, a = t === "A" ? n : r;
	if (!N(a) || !i || typeof i != "object") return "";
	let o;
	if (t === "A") {
		if (!Array.isArray(i) || i.length !== 21) return "";
		let e = i;
		if (e.some((e) => !e || !e.name || typeof e.name != "string" || e.end !== a || !Array.isArray(e.daily) || e.current !== e.daily.at(-1)?.[1])) return "";
		let t = new Set(e.map((e) => e.name));
		if (t.size !== e.length || !t.has("沪深300")) return "";
		o = e.map((e) => e.daily);
	} else {
		if (Object.keys(i).length !== We.length) return "";
		o = We.map((e) => i[e]);
	}
	let s = o[0];
	return !Array.isArray(s) || s.length < 61 || s.at(-1)?.[0] !== a || s.some((e, t) => !Array.isArray(e) || !N(e[0]) || t && e[0] <= s[t - 1][0]) || o.some((e) => !Array.isArray(e) || e.length !== s.length || e.some((e, t) => !Array.isArray(e) || e[0] !== s[t][0] || !Number.isFinite(e[1]) || e[1] <= 0)) ? "" : s.map((e) => e[0]);
}
function Ke(e, t, n) {
	let r = new Set(n);
	return Object.entries(e?.[t] || {}).some(([e, t]) => e >= n[0] && e <= n.at(-1) && t > 0 !== r.has(e));
}
// src/watch-coverage.ts
function qe({ low: e, high: t }) {
	return Number.isFinite(e) && Number.isFinite(t) && e > 0 && e <= t;
}
function Je(e) {
	let t = e.study;
	if (!/^(?:60\d{4}\.SH|00\d{4}\.SZ)$/.test(e.symbol) || e.plan || t?.eligible !== !0 || t.permission !== "主板" || !qe(t)) return !1;
	let { entryLow: n, entryHigh: r } = t;
	return n != null && r != null && Number.isFinite(n) && Number.isFinite(r) && t.low <= n && n <= r && r <= t.high;
}
function Ye(e, t, n) {
	let r = [], i = [];
	for (let n of e) {
		let e = t(n);
		e ? i.push({
			row: n,
			reason: e
		}) : r.push(n);
	}
	let a = r.filter(n);
	return {
		checked: r,
		pending: i,
		hits: a,
		count: r.length ? a.length : "—",
		summary: `已核 ${r.length} 只 · 待复核 ${i.length} 只`
	};
}
// src/access-crypto.ts
var Xe = "investment-observation/private-space/v1", P = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), Ze = (e) => btoa(String.fromCharCode(...new Uint8Array(e))), Qe = (e) => new TextEncoder().encode(e);
async function $e(e, t) {
	if (t.v !== 1 || t.iterations !== 12e5 || P(t.salt).length !== 24 || P(t.iv).length !== 12 || P(t.wrapped).length !== 48) throw Error("format");
	let n = await crypto.subtle.importKey("raw", Qe(e.normalize("NFC")), "PBKDF2", !1, ["deriveKey"]), r = await crypto.subtle.deriveKey({
		name: "PBKDF2",
		iterations: t.iterations,
		hash: "SHA-256",
		salt: P(t.salt)
	}, n, {
		name: "AES-GCM",
		length: 256
	}, !1, ["decrypt"]);
	try {
		return await tt(t, r, Xe);
	} catch {
		throw Error("password");
	}
}
async function et(e, t, n) {
	let r = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), i = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: r,
		additionalData: Qe(n)
	}, t, e);
	return {
		iv: Ze(r.buffer),
		wrapped: Ze(i)
	};
}
async function tt(e, t, n) {
	return crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: P(e.iv),
		additionalData: Qe(n)
	}, t, P(e.wrapped));
}
var nt = (e) => {
	if (e.byteLength !== 32) throw Error("length");
	return Ze(e).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}, F = "observation.space.v1", I = "desk.lock", L = "observation.public-mode", rt = "jybd-device-access", it = typeof BroadcastChannel == "function" ? new BroadcastChannel("observation.access-change") : null, R = "", at = !1, ot = "", z = !1, B = () => at ? "" : R, st = () => at && !!R;
function ct() {
	try {
		return !!localStorage.getItem(F);
	} catch {
		return !1;
	}
}
var lt = () => [
	localStorage.getItem(I),
	localStorage.getItem(L),
	localStorage.getItem(F),
	sessionStorage.getItem(F)
].join("|"), ut = () => location.origin + "/observation/device/" + (localStorage.getItem(I) || "initial");
async function dt(e) {
	let t = e ? await crypto.subtle.generateKey({
		name: "AES-GCM",
		length: 256
	}, !1, ["encrypt", "decrypt"]) : void 0;
	return new Promise((n, r) => {
		let i = indexedDB.open(rt, 1);
		i.onupgradeneeded = () => i.result.createObjectStore("keys"), i.onerror = i.onblocked = () => r(Error("storage")), i.onsuccess = () => {
			let a = i.result, o = a.transaction("keys", e ? "readwrite" : "readonly"), s = o.objectStore("keys"), c = s.get("current"), l;
			c.onsuccess = () => {
				l = c.result, !l && t && (l = t, s.add(t, "current"));
			}, o.onabort = o.onerror = () => {
				a.close(), r(Error("storage"));
			}, o.oncomplete = () => {
				a.close(), l ? n(l) : r(Error("storage"));
			};
		};
	});
}
function ft() {
	sessionStorage.removeItem(F);
	for (let e of Object.keys(sessionStorage)) e.startsWith("desk.") && sessionStorage.removeItem(e);
}
function pt() {
	return /\/(?:h|us\/holdings)(?:\/|$)|\/mobile-holdings\.html$/.test(location.pathname) || new URLSearchParams(location.search).get("view") === "review";
}
function V(e, t) {
	if (z) return;
	z = !0, R = "", document.body.replaceChildren();
	let n = new URL(location.href);
	if (t && pt()) location.replace(e);
	else {
		if (t) {
			let e = n.searchParams.get("view");
			n.search = "", (e === "research" || e === "today") && n.searchParams.set("view", e), n.hash !== "#industry" && (n.hash = ""), history.replaceState(null, "", n.href);
		}
		location.reload();
	}
}
function mt() {
	R = "", z = !0;
	let e = document.createElement("p");
	e.setAttribute("role", "alert"), e.textContent = "浏览器存储受限，无法确认授权已清除。请关闭本站所有标签页，并在浏览器设置中清除本站的访问授权。", document.body.replaceChildren(e);
}
function ht(e, t) {
	if (R) try {
		t ? localStorage.setItem(L, "1") : localStorage.removeItem(L), V(e, t);
	} catch {
		gt(e);
	}
}
function gt(e) {
	R = "", document.body.replaceChildren();
	let t = !1;
	for (let e of [
		() => localStorage.removeItem(F),
		ft,
		() => localStorage.setItem(I, crypto.randomUUID()),
		() => localStorage.removeItem(L),
		() => indexedDB.deleteDatabase(rt),
		() => it?.postMessage("locked")
	]) try {
		e();
	} catch {
		t = !0;
	}
	t ? mt() : V(e, !0);
}
async function _t(e, t) {
	let n = location.hash, r = t.get("view") === "review" && /\/monitor\/(?:index\.html)?$/.test(location.pathname) && (/^#event(?:=|&|$)/.test(n) || t.has("event")), i = /^#event=EV-[0-9]{5,6}-[A-Za-z0-9_-]{1,100}~[1-9][0-9]{0,10}$/.test(n), a = r && (!!n && (!i || t.has("event")) || t.getAll("event").length > 1 || !n && !/^EV-[0-9]{5,6}-[A-Za-z0-9_-]{1,100}$/.test(t.get("event") || "")), o = /^#(portfolio|events|stock-ranking|valuation-detail|trade-detail|funds|stock-detail|deals|system|map-[a-z-]+)$/.test(n);
	n && n !== "#industry" && !o && history.replaceState(null, "", location.pathname + location.search), it?.addEventListener("message", (t) => {
		if (!(t.data !== "locked" || z)) try {
			ft(), V(e, !0);
		} catch {
			mt();
		}
	});
	try {
		let t = "jybd-report-key-v1";
		if ((localStorage.getItem(t) || sessionStorage.getItem(t)) && (localStorage.removeItem(t), sessionStorage.removeItem(t), localStorage.getItem(F) || localStorage.setItem(I, crypto.randomUUID())), localStorage.removeItem("desk.remember"), !localStorage.getItem("observation.pair-retired")) try {
			indexedDB.deleteDatabase("jybd-device-v1"), localStorage.setItem("observation.pair-retired", "1");
		} catch {}
		localStorage.removeItem("observation.ui.privacy"), document.documentElement.classList.remove("privacy"), sessionStorage.getItem("desk.epoch") !== (localStorage.getItem(I) || "") && (ft(), sessionStorage.setItem("desk.epoch", localStorage.getItem(I) || "")), ot = lt();
		let n = () => {
			try {
				ot !== lt() && V(e, !0);
			} catch {
				R && mt();
			}
		};
		window.addEventListener("storage", n), window.addEventListener("pageshow", n), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
		let r = localStorage.getItem(F) || sessionStorage.getItem(F);
		if (r) {
			let e = await dt(!1), t = await tt(JSON.parse(r), e, ut());
			if (n(), z) return !1;
			R = nt(t), at = localStorage.getItem(L) === "1";
		}
	} catch {
		R = "";
	}
	if (!B() && pt()) return document.body.replaceChildren(), location.replace(e), !1;
	if (!B()) {
		let e = new URL(location.href), n = [
			"stock",
			"event",
			"list",
			"back"
		];
		t.get("scope") === "held" && n.push("scope"), t.get("sort") === "risk" && n.push("sort");
		for (let r of n) e.searchParams.delete(r), t.delete(r);
		o && (e.hash = ""), e.href !== location.href && history.replaceState(null, "", e.href);
	}
	if (B() && !z && r && (a || i)) {
		let e = new URL(location.href);
		e.searchParams.delete("event"), t.delete("event"), e.hash = a ? "event=invalid" : n, history.replaceState(null, "", e.href);
	}
	return B() && window.dispatchEvent(new Event("private-space-ready")), !z;
}
async function vt(e, t, n, r) {
	let i = await fetch(e + "private-access.json", {
		cache: "no-store",
		signal: AbortSignal.any([r, AbortSignal.timeout(15e3)])
	});
	if (!i.ok) throw Error("network");
	let a = await $e(t, await i.json());
	try {
		let t = await et(a, await dt(!0), ut());
		if (r.aborted || z) return;
		if (!ot || ot !== lt()) throw Error("storage");
		(n ? localStorage : sessionStorage).setItem(F, JSON.stringify(t)), n ? sessionStorage.removeItem(F) : localStorage.removeItem(F), localStorage.removeItem(L), V(e, !1);
	} catch {
		throw Error("storage");
	}
}
// src/event-version.ts
var yt = /* @__PURE__ */ new Map([
	["开盘观察", "开盘观察"],
	["tail", "尾盘观察"],
	["weekly", "周报复核"]
]), bt = (e) => /^\d{4}-\d{2}-\d{2}$/.test(e) && Number.isFinite(Date.parse(e)) && new Date(e).toISOString().slice(0, 10) === e;
function xt(e) {
	return typeof e != "string" || !/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,6})?\+08:00$/.test(e) || !bt(e.slice(0, 10)) ? "" : e.slice(0, 19) + (e.slice(19, -6) || ".").padEnd(7, "0");
}
function St(e) {
	return !!e && Number.isSafeInteger(e.revision) && e.revision > 0 && typeof e.id == "string" && typeof e.symbol == "string" && /^EV-\d{5,6}-[A-Za-z0-9_-]+$/.test(e.id) && e.id.split("-")[1] === e.symbol.split(".")[0] && typeof e.time == "string" && (bt(e.time) || e.time === "待核") && typeof e.title == "string" && !!e.title.trim() && !/[:\\\/@]|\.(?:pdf|json|md)\b/i.test(e.title);
}
function Ct(e) {
	let t = typeof e.notice_key == "string" && /^(\d{5,6})_(\d{4})(\d{2})(\d{2})_[A-Z0-9]{1,16}$/.exec(e.notice_key), n = xt(e.evidence_at), r = xt(e.recorded_at);
	if (!St(e) || !t || t[1] !== e.symbol.split(".")[0] || !yt.has(e.stage || "") || !n || !r || n > r || r.slice(0, 10) !== e.time) return !1;
	let i = t.slice(2, 5).join("-"), a = n.slice(11), o = e.stage === "开盘观察" ? a >= "09:30:00" && a < "11:30:00" : a >= "13:00:00" && a <= "15:00:00.000000";
	return (e.stage === "weekly" ? bt(i) && i <= n.slice(0, 10) : o && i === n.slice(0, 10)) && e.symbol === t[1] + ".SH" && e.event_binding === [
		e.id,
		e.revision,
		e.notice_key,
		e.stage,
		e.evidence_at,
		e.recorded_at
	].join("|");
}
function wt(e, t = !1) {
	let n = "第 " + e.revision + " 版";
	if (!Ct(e)) return n + " · " + e.time + (t ? " · 公告或复核时间未核实" : "");
	let r = (e) => e.slice(0, 19).replace("T", " ");
	return n + " · " + yt.get(e.stage) + " · 证据 " + r(e.evidence_at) + " 北京时间" + (t ? " · 入档 " + r(e.recorded_at) + " 北京时间" : "");
}
var Tt = (e) => e.id + "~" + e.revision, Et = (e, t) => e + "?view=review&ui=events-v2#event=" + encodeURIComponent(Tt(t));
function Dt(e, t) {
	if (!Array.isArray(t) || t.some((e) => !e) || new Set(t.map((e) => e.id)).size !== t.length || !e || !Array.isArray(e) || e.some((e) => !e)) return !1;
	let n = [
		"id",
		"symbol",
		"time",
		"title",
		"revision",
		"notice_key",
		"stage",
		"evidence_at",
		"recorded_at",
		"event_binding"
	];
	return e.length === Math.min(3, t.length) && e.every((e, r) => n.every((n) => e[n] === t[r][n]));
}
function Ot(e) {
	if (!Ct(e)) return;
	let t = e.notice_key.split("_")[1];
	return "https://www.sse.com.cn/disclosure/fund/announcement/c/new/" + t.slice(0, 4) + "-" + t.slice(4, 6) + "-" + t.slice(6) + "/" + e.notice_key + ".pdf#page=1";
}
async function kt(e, t, n) {
	try {
		if (!n || !/^[a-f0-9]{64}$/.test(n) || !Dt(e, t) || !t.every(St)) return !1;
		let r = t.map((e) => Object.fromEntries(Object.keys(e).sort().map((t) => [t, e[t]]))), i = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(r)));
		return Array.from(new Uint8Array(i), (e) => e.toString(16).padStart(2, "0")).join("") === n;
	} catch {
		return !1;
	}
}
function At(e, t) {
	if (!Ct(e) || t.symbol !== e.symbol || t.event_id !== e.id || t.event_revision !== e.revision || t.notice_key !== e.notice_key || t.stage !== e.stage) return !1;
	if (t.kind !== "已核实送达") return !0;
	if (e.stage === "weekly") return !1;
	let n = xt(t.time);
	return !!n && n >= xt(e.recorded_at);
}
// src/desk-data.ts
var jt = {
	A: {},
	HK: {}
}, H = {
	A: "",
	HK: ""
}, Mt = {
	priority: "先看需要复核的",
	entry: "离首笔区间最近",
	watch: "离观察区间最近",
	risk: "持仓风险优先",
	rank: "行业内综合排名"
}, U = () => T();
function W(e) {
	return !e.study || e.study.paused || !(Date.parse(e.study.studyExpiresAt) > Date.now());
}
function G(e) {
	return !e.plan || e.plan.paused || !(Date.parse(e.planExpiresAt || "") > Date.now());
}
async function K(e) {
	let t = await fetch(Lt + "monitor/" + e, {
		cache: "no-store",
		signal: AbortSignal.timeout(15e3)
	});
	if (!t.ok) throw Error();
	return t;
}
async function Nt(e) {
	try {
		let t = document.querySelector("#holdings-map-data")?.textContent;
		if (t) {
			let e = JSON.parse(t);
			return Fe(e, Ue(e.holdingsConfirmedAt));
		}
		let n = await fetch(Lt + "h/", {
			cache: "no-store",
			signal: AbortSignal.timeout(5e3)
		});
		if (!n.ok || B() !== e) return null;
		let r = (await n.text()).match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1];
		if (!r) return null;
		let i = await Vt(r, e);
		return Fe(i, Ue(i.holdingsConfirmedAt));
	} catch {
		return null;
	}
}
async function Pt(e, t, n) {
	let r = await Wt("strategies.enc", e);
	if (!r.guard || r.version !== t || !D(r.symbols, r.positions.map((e) => e.symbol)) || !D(r.overlap, n.filter((e) => r.symbols.includes(e.symbol)).map((e) => e.symbol))) throw Error();
	let i = new Map(n.map((e) => [e.symbol, e])), a = r.positionReviews ? await Nt(e) : null;
	for (let e of r.positions) {
		let t = i.get(e.symbol);
		if (!e.planExpiresAt || !e.plan || !e.plan.validOn || !e.plan.t || !e.plan.cover || !e.plan.reduce || !Number.isFinite(e.close) || !(e.close > 0) || !e.tradeDate || t && (t.close !== e.close || t.tradeDate !== e.tradeDate || t.name !== e.name || t.currency !== e.currency)) throw Error();
		e.plan.guard = r.guard;
		let n = r.positionReviews?.[e.symbol], o = n && Pe(n, a, e.symbol) ? n : void 0;
		i.set(e.symbol, t ? {
			...t,
			plan: e.plan,
			planExpiresAt: e.planExpiresAt,
			positionReview: o
		} : {
			...e,
			previous: r.previous?.[e.symbol],
			positionReview: o
		});
	}
	if (i.size !== r.universe) throw Error();
	return {
		rows: Array.from(i.values()),
		recent: r.recent,
		eventsDigest: r.eventsDigest
	};
}
async function Ft() {
	let [e, t] = await Promise.all([K("confirmed.json").then((e) => e.json()), K("closes.json").then((e) => e.json())]);
	if (e.schema !== 6 || !e.version || !e.stocks.length || !e.sessions.A || !e.sessions.HK || !D(e.symbols, e.stocks.map((e) => e.symbol)) || !D(e.symbols, t.map((e) => e.symbol))) throw Error();
	return {
		rows: e.stocks.map((n) => {
			let r = t.find((e) => e.symbol === n.symbol);
			if (!n.studyExpiresAt || !r || r.version !== e.version || r.low !== n.low || r.high !== n.high || n.entryLow !== r.entryLow || n.entryHigh !== r.entryHigh || !Number.isFinite(r.close) || !(r.close > 0) || !r.tradeDate || !n.watch || !n.entry || typeof r.tradeDate != "string" || !/^\d{4}-\d\d-\d\d$/.test(r.tradeDate)) throw Error();
			let i = {
				...n,
				...r
			};
			if (!qe(i) || typeof i.eligible != "boolean" || i.eligible && !Je({
				symbol: n.symbol,
				study: i
			})) throw Error();
			return {
				...n,
				...r,
				previous: e.previous?.[n.symbol],
				study: i
			};
		}),
		version: e.version,
		sessions: e.sessions
	};
}
function q(e, t) {
	let n = e.study;
	if (!n || !$(e) || W(e)) return Infinity;
	let [r, i] = t ? [n.entryLow, n.entryHigh] : [n.low, n.high];
	return r == null || i == null ? Infinity : Math.max(0, e.close / i - 1, 1 - e.close / r);
}
function It(e) {
	let t = e.study;
	return e.note ? e.note : e.plan ? G(e) ? sn(e) : U() < e.plan.validOn ? "下个有效日复核" : e.plan.priority : $(e) ? !t || W(e) ? "区间待复核" : t.eligible ? e.close < t.low ? "跌破观察下沿" : q(e, !0) === 0 ? "首笔待核" : t.entryLow && e.close < t.entryLow ? "低于首笔 · 先核风险" : q(e, !1) === 0 ? "观察区间内" : q(e, !1) <= .0300001 ? "接近观察位" : "等价格" : t.entryLow === null ? "仅压力测试" : "仅研究" : "收盘待核";
}
var Lt = new URL(/\/us\/holdings\//.test(location.pathname) ? "../../" : /\/(h|us|monitor|pair)\//.test(location.pathname) ? "../" : "./", location.href).href, Rt = new URLSearchParams(location.search), zt = Lt + "monitor/", Bt = (e) => zt + "?q=" + encodeURIComponent(e);
async function Vt(e, t) {
	let n = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), r = n(e.trim()), i = await crypto.subtle.importKey("raw", n(t.replace(/-/g, "+").replace(/_/g, "/")), "AES-GCM", !1, ["decrypt"]);
	return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: r.slice(0, 12)
	}, i, r.slice(12))));
}
var Ht = /* @__PURE__ */ new Map(), Ut = 0;
async function Wt(e, t) {
	let n = Ut, r = (await (await K(e)).text()).trim(), i = Ht.get(e);
	if (i?.raw === r && i.key === t) return i.value;
	let a = await Vt(r, t);
	return n === Ut && B() === t && Ht.set(e, {
		raw: r,
		key: t,
		value: a
	}), a;
}
async function Gt(e) {
	let t = await Wt("hub.enc", e);
	if (!t.version || !t.stocks?.length || !t.ranks || !D(Object.values(t.ranks).flat(), t.stocks.map((e) => e.symbol)) || t.stocks.some((e) => t.ranks[e.industry]?.[e.rank - 1] !== e.symbol)) throw Error("研究版本");
	return {
		...t,
		stocks: t.stocks.map((e) => ({
			...e,
			researchedOn: t.stamp
		}))
	};
}
var Kt, J = {
	rows: [],
	version: "",
	message: "正在核对收盘与区间版本",
	busy: !0
}, Y = /* @__PURE__ */ new Set(), qt = (e) => {
	J = e, Y.forEach((e) => e());
}, X, Jt = !1, Z = 0;
function Yt(e, t = !1) {
	jt = {
		A: {},
		HK: {}
	}, H = {
		A: "",
		HK: ""
	}, Ut++, Ht.clear(), qt({
		rows: [],
		version: "",
		message: e,
		busy: !1,
		error: !0,
		partial: t,
		fallback: Kt
	});
}
function Xt() {
	Z++, X = void 0, Yt("网络已断开");
}
var Zt = () => {
	if (X) return X;
	if (!navigator.onLine) return Xt(), Promise.resolve();
	let e = ++Z;
	return qt({
		...J,
		busy: !0
	}), X = (async () => {
		try {
			let { rows: t, version: n, sessions: r } = await Ft();
			if (e !== Z) return;
			let i = ve(t, r), a = B(), o, s = "公开研究", c = t, l;
			if (a) {
				let [r, i] = await Promise.allSettled([Pt(a, n, t), Jt ? Gt(a) : Promise.resolve(void 0)]);
				if (e !== Z || B() !== a) return;
				if (i.status === "fulfilled" && i.value && ce(i.value, t, n) && (l = i.value), r.status === "fulfilled") c = r.value.rows, o = r.value.recent, s = "持仓已解锁" + (Jt && !l ? " · 研究版本待核" : ""), l || (o = []), l && !await kt(o, l.events || [], r.value.eventsDigest) && (l = {
					...l,
					events: [],
					eventGap: !0
				}, o = [], s += " · 事件修订待核");
				else return Yt("持仓文件加载失败或版本不一致", !0);
			}
			if (e === Z && B() === a) {
				c = de(c, l).map((e) => ({
					...e,
					previous: _e(e.symbol, e.tradeDate, e.previous, r)
				})), Kt = i, jt = r, H = {
					A: "",
					HK: ""
				};
				for (let e of c) {
					let t = E(e.symbol);
					e.tradeDate > H[t] && (H[t] = e.tradeDate);
				}
				qt({
					rows: c,
					version: n,
					recent: o,
					hub: l,
					message: s,
					busy: !1,
					checked: Date.now()
				});
			}
		} catch {
			e === Z && Yt("收盘数据加载失败或版本不一致");
		}
	})().finally(() => {
		e === Z && (X = void 0);
	}), X;
}, Qt;
function $t(e) {
	if (Y.add(e), Y.size === 1) {
		let e = () => {
			document.hidden || Zt();
		}, t, n = () => {
			clearTimeout(t), t = window.setTimeout(e, 180);
		}, r = window.setInterval(e, 3e5), i = window.setInterval(() => qt({ ...J }), 15e3);
		window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), window.addEventListener("offline", Xt), window.addEventListener("online", n), Qt = () => {
			clearTimeout(t), clearInterval(r), clearInterval(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n), window.removeEventListener("offline", Xt), window.removeEventListener("online", n);
		}, (!navigator.onLine || !J.checked || Date.now() - J.checked > 6e4) && Zt();
	}
	return () => {
		Y.delete(e), Y.size || Qt();
	};
}
var en = () => () => {}, tn = () => J;
function nn(e = !1, t = !0) {
	return e && (Jt = !0), {
		...d.useSyncExternalStore(t ? $t : en, tn),
		refresh: Zt
	};
}
var rn = (e) => ye(e, jt);
function Q(e) {
	return (!e.note || e.note === "休市") && e.tradeDate === rn(E(e.symbol)).expected;
}
var an = (e) => be(e, jt, H[e]), $ = (e) => !e.note && e.close > 0 && Number.isFinite(e.close) && !!e.tradeDate && e.tradeDate === an(E(e.symbol)).displayDay;
function on(e) {
	if (W(e) || !e.study) return "区间待复核";
	if (!$(e)) return e.note || "收盘待核";
	let t = e.study;
	return !t.entryLow || !t.entryHigh ? "仅压力测试" : t.eligible ? e.close < t.entryLow ? "低于下沿 · 核风险" : e.close <= t.entryHigh ? "首笔区间内 · 待核" : "还需回落 " + xe(e.close, t.entryHigh) : "仅研究";
}
function sn(e) {
	let t = Ne(e);
	if (t) return t.historical ? t.date.slice(5) + " 复核" : t.data.label;
	if (e.plan?.paused) return "旧计划暂停";
	if (!e.plan || G(e)) return "计划到期";
	if (e.note) return e.note;
	if (!Q(e) || e.note) return $(e) ? "等待收盘更新" : "收盘待核";
	if (U() < e.plan.validOn) return e.plan.validOn.slice(5) + " 待复核";
	let n = rn(E(e.symbol));
	return n.live ? Q(e) ? "盘中待核" : "收盘待核" : n.label + " · 待核";
}
var cn = (e, t = !1) => q(e, t) === 0, ln = (e) => !!e.study?.eligible && $(e) && !W(e), un = (e) => ln(e) && !e.plan, dn = (e) => !!e.plan && U() === e.plan.validOn && !G(e) && Q(e) && !e.note, fn = (e) => dn(e) && rn(E(e.symbol)).live;
function pn(e = "") {
	let t = e.match(/(\d+\.?\d*)\s*[–—~-]\s*(\d+\.?\d*)/);
	return t ? [+t[1], +t[2]] : null;
}
var mn = (e) => {
	let t = Ne(e);
	return t ? t.historical ? "仅回看" : t.date.slice(5) + " 盘中复核" : G(e) ? "仅回看" : fn(e) ? "盘中看提醒" : Q(e) ? "计划日 " + e.plan.validOn.slice(5) : $(e) ? "等待收盘更新" : "收盘待核";
}, hn = (e) => zt + "?view=research&q=" + encodeURIComponent(e), gn = (e, t = "") => zt + "?sector=" + encodeURIComponent(e) + (t ? "&perm=" + encodeURIComponent(t) : ""), _n = (e) => e ? e.length === 10 ? e : isNaN(Date.parse(e)) ? "待核" : new Intl.DateTimeFormat("zh-CN", {
	timeZone: "Asia/Shanghai",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	hour12: !1
}).format(new Date(e)) : "尚无记录", vn = (e) => (B() ? "desk.v3." : "public.v1.") + e;
function yn(e, t, n) {
	let r = vn(e), [i, a] = d.useState(() => {
		try {
			return n ?? sessionStorage.getItem(r) ?? t;
		} catch {
			return t;
		}
	});
	return [i, (e) => {
		a(e);
		try {
			n ?? sessionStorage.setItem(r, e);
		} catch {}
	}];
}
function bn(e) {
	let t = B(), n = U(), r = t ? Ht.get("strategies.enc") : void 0, i = r && r.key === t && !J.busy && J.version && r.value?.version === J.version ? r.value.outlookPair : void 0, a = d.useMemo(() => ({}), [
		t,
		n,
		e,
		i
	]), [o, s] = d.useState();
	return d.useEffect(() => {
		if (e) return;
		let r = !0, o = () => r && B() === t && U() === n, c = t ? {
			pair: i,
			async load() {
				if (!o()) throw Error();
				return (await K("context.enc")).arrayBuffer();
			},
			async open(e) {
				return o() ? Vt(e, t) : null;
			}
		} : void 0;
		return K("outlook.json").then((e) => e.arrayBuffer()).then((e) => Me(e, n, c)).then((e) => {
			o() && s({
				view: a,
				value: e
			});
		}).catch(() => {
			o() && s({
				view: a,
				value: null
			});
		}), () => {
			r = !1;
		};
	}, [
		a,
		t,
		n,
		e,
		i
	]), o?.view === a ? o.value : void 0;
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var xn = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), Sn = /* @__PURE__ */ o(((e, t) => {
	t.exports = xn();
})), Cn = [
	"night",
	"privacy",
	"slim",
	"plain",
	"mono",
	"roomy"
], wn = /* @__PURE__ */ new Set(), Tn = "observation.ui.", En = (e) => {
	try {
		return localStorage.getItem(Tn + e) === "on";
	} catch {
		return !1;
	}
};
function Dn(e, t) {
	document.documentElement.classList.toggle(e, t), e === "night" && document.querySelector("#chart-frame")?.contentDocument?.documentElement.classList.toggle("night", t), wn.forEach((e) => e());
}
for (let e of Cn) Dn(e, En(e));
addEventListener("storage", (e) => {
	for (let t of Cn) e.key && e.key !== Tn + t || Dn(t, En(t));
});
var On = (e) => (wn.add(e), () => {
	wn.delete(e);
});
function kn(e) {
	let t = (0, d.useSyncExternalStore)(On, () => document.documentElement.classList.contains(e));
	return [t, () => {
		try {
			localStorage.setItem(Tn + e, t ? "off" : "on");
		} catch {}
		Dn(e, !t);
	}];
}
export { Ve as $, W as A, At as B, hn as C, c as Ct, $ as D, gn as E, un as F, ct as G, gt as H, Tt as I, vt as J, ht as K, Ot as L, nn as M, bn as N, K as O, yn as P, Ue as Q, Et as R, on as S, o as St, Wt as T, st as U, St as V, _t as W, qe as X, Je as Y, Ye as Z, zt as _, w as _t, Q as a, Ie as at, dn as b, y as bt, ln as c, Te as ct, fn as d, E as dt, Ge as et, cn as f, xe as ft, Mt as g, le as gt, _n as h, ue as ht, pn as i, Fe as it, an as j, G as k, q as l, Se as lt, It as m, C as mt, Sn as n, Be as nt, U as o, Pe as ot, Bt as p, ce as pt, B as q, Rt as r, He as rt, Vt as s, Ne as st, kn as t, Ke as tt, Gt as u, fe as ut, mn as v, se as vt, Lt as w, vn as x, u as xt, sn as y, x as yt, wt as z };
