import { Ct as e, St as t, bt as n, n as r, vt as i, xt as a } from "./preferences-CgvvkZe0.js";
import { n as o } from "./client-BMvFZdjU.js";
import { t as s } from "./chevron-up-CXoKcWxV.js";
// node_modules/lucide-react/dist/esm/icons/check.mjs
var c = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
c.node;
var l = n(c), u = /* @__PURE__ */ e(a(), 1), d = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, f = {
	...d,
	position: "fixed",
	margin: 0,
	top: 0,
	left: 0
}, p = {
	...d,
	position: "absolute"
}, m = {};
function h(e, t) {
	let n = u.useRef(m);
	return n.current === m && (n.current = e(t)), n;
}
// node_modules/@base-ui/utils/useMergedRefs.mjs
function g(e, t, n, r) {
	let i = h(v).current;
	return y(i, e, t, n, r) && x(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function _(e) {
	let t = h(v).current;
	return b(t, e) && x(t, e), t.callback;
}
function v() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function y(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function b(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function x(e, t) {
	e.refs = t, e.callback = t.every((e) => e == null) ? null : (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (i != null) switch (typeof i) {
					case "function": {
						let t = i(n);
						typeof t == "function" && (r[e] = t);
						break;
					}
					case "object": i.current = n;
				}
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (n != null) switch (typeof n) {
						case "function": {
							let t = r[e];
							typeof t == "function" ? t() : n(null);
							break;
						}
						case "object": n.current = null;
					}
				}
			};
		}
	};
}
// node_modules/@base-ui/utils/useOnFirstRender.mjs
var S = /* @__PURE__ */ e(o(), 1), C = r();
function w(e) {
	let t = u.useRef(!0);
	t.current && (t.current = !1, e());
}
// node_modules/@base-ui/utils/usePreviousValue.mjs
function T(e) {
	let [t, n] = u.useState({
		current: e,
		previous: null
	});
	return Object.is(e, t.current) || n({
		current: e,
		previous: t.current
	}), t.previous;
}
// node_modules/@base-ui/utils/isElementDisabled.mjs
function E(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// node_modules/@base-ui/utils/useControlled.mjs
function D({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = u.useRef(e !== void 0), [a, o] = u.useState(() => t);
	return [i && e !== void 0 ? e : a, u.useCallback((e) => {
		i || o(e);
	}, [])];
}
var O = typeof document < "u" ? u.useLayoutEffect : () => {}, k = { ...u }, A = k.useInsertionEffect, j = A && A !== k.useLayoutEffect ? A : (e) => e();
function M(e) {
	let t = h(N).current;
	return t.next = e, j(t.effect), t.trampoline;
}
function N() {
	let e = {
		next: void 0,
		callback: P,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function P() {}
// node_modules/@base-ui/utils/useValueAsRef.mjs
function F(e) {
	let t = h(I, e).current;
	return t.next = e, O(t.effect), t;
}
function I(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// node_modules/@base-ui/utils/formatErrorMessage.mjs
function L(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var R = L("https://base-ui.com/production-error", "Base UI"), z = /* @__PURE__ */ t(((e) => {
	var t = a();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, o = t.useEffect, s = t.useLayoutEffect, c = t.useDebugValue;
	function l(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), a = r[0].inst, l = r[1];
		return s(function() {
			a.value = n, a.getSnapshot = t, u(a) && l({ inst: a });
		}, [
			e,
			n,
			t
		]), o(function() {
			return u(a) && l({ inst: a }), e(function() {
				u(a) && l({ inst: a });
			});
		}, [e]), c(n), n;
	}
	function u(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function d(e, t) {
		return t();
	}
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : l;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
})), B = /* @__PURE__ */ t(((e, t) => {
	t.exports = z();
})), V = /* @__PURE__ */ t(((e) => {
	var t = a(), n = B();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, o = n.useSyncExternalStore, s = t.useRef, c = t.useEffect, l = t.useMemo, u = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, a) {
		var d = s(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = l(function() {
			function e(e) {
				if (!o) {
					if (o = !0, s = e, e = r(e), a !== void 0 && f.hasValue) {
						var t = f.value;
						if (a(t, e)) return c = t;
					}
					return c = e;
				}
				if (t = c, i(s, e)) return t;
				var n = r(e);
				return a !== void 0 && a(t, n) ? (s = e, t) : (s = e, c = n);
			}
			var o = !1, s, c, l = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, l === null ? void 0 : function() {
				return e(l());
			}];
		}, [
			t,
			n,
			r,
			a
		]);
		var p = o(e, d[0], d[1]);
		return c(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), u(p), p;
	};
})), H = /* @__PURE__ */ t(((e, t) => {
	t.exports = V();
})), ee = B(), te = H(), U = 19;
function W(e) {
	return U >= e;
}
// node_modules/@base-ui/utils/fastHooks.mjs
var ne = [], re = void 0;
function ie() {
	return re;
}
function ae(e) {
	ne.push(e);
}
// node_modules/@base-ui/utils/store/useStore.mjs
var G = W(19) ? ce : le;
function oe(e, t, n, r, i) {
	return G(e, t, n, r, i);
}
function se(e, t, n, r, i) {
	let a = u.useCallback(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, ee.useSyncExternalStore)(e.subscribe, a, a);
}
ae({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), (0, ee.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function ce(e, t, n, r, i) {
	let a = ie();
	if (!a) return se(e, t, n, r, i);
	let o = a.syncIndex;
	a.syncIndex += 1;
	let s;
	return a.didInitialize ? (s = a.syncHooks[o], s.store === e && s.selector === t && Object.is(s.a1, n) && Object.is(s.a2, r) && Object.is(s.a3, i) || (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i))) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
}
function le(e, t, n, r, i) {
	return (0, te.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// node_modules/@base-ui/utils/store/Store.mjs
var ue = class {
	static create(e) {
		return new this(e);
	}
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return oe(this, e, t, n, r);
	}
};
// node_modules/@base-ui/utils/empty.mjs
function K() {}
var de = Object.freeze([]), fe = Object.freeze({}), pe = class extends ue {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		u.useDebugValue(e);
		let n = this;
		O(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		O(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		O(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		u.useDebugValue(e);
		let n = this, r = t !== void 0;
		O(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]);
	}
	select(e, t, n, r) {
		let i = this.selectors[e];
		return i(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return u.useDebugValue(e), oe(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		u.useDebugValue(e);
		let n = M(t ?? K);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = u.useRef(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
};
// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function me() {
	return typeof window < "u";
}
function he(e) {
	return _e(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function q(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ge(e) {
	return ((_e(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function _e(e) {
	return me() ? e instanceof Node || e instanceof q(e).Node : !1;
}
function ve(e) {
	return me() ? e instanceof Element || e instanceof q(e).Element : !1;
}
function ye(e) {
	return me() ? e instanceof HTMLElement || e instanceof q(e).HTMLElement : !1;
}
function be(e) {
	return !me() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof q(e).ShadowRoot;
}
function xe(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = je(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Se(e) {
	return /^(table|td|th)$/.test(he(e));
}
function Ce(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var we = /transform|translate|scale|rotate|perspective|filter/, Te = /paint|layout|strict|content/, J = (e) => !!e && e !== "none", Ee;
function De(e) {
	let t = ve(e) ? je(e) : e;
	return J(t.transform) || J(t.translate) || J(t.scale) || J(t.rotate) || J(t.perspective) || !ke() && (J(t.backdropFilter) || J(t.filter)) || we.test(t.willChange || "") || Te.test(t.contain || "");
}
function Oe(e) {
	let t = Ne(e);
	for (; ye(t) && !Ae(t);) {
		if (De(t)) return t;
		if (Ce(t)) return null;
		t = Ne(t);
	}
	return null;
}
function ke() {
	return Ee ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), Ee;
}
function Ae(e) {
	return /^(html|body|#document)$/.test(he(e));
}
function je(e) {
	return q(e).getComputedStyle(e);
}
function Me(e) {
	return ve(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Ne(e) {
	if (he(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || be(e) && e.host || ge(e);
	return be(t) ? t.host : t;
}
function Pe(e) {
	let t = Ne(e);
	return Ae(t) ? (e.ownerDocument || e).body : ye(t) && xe(t) ? t : Pe(t);
}
function Fe(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Pe(e), i = r === e.ownerDocument?.body, a = q(r);
	if (i) {
		let e = Ie(a);
		return t.concat(a, a.visualViewport || [], xe(r) ? r : [], e && n ? Fe(e) : []);
	}
	return t.concat(r, Fe(r, [], n));
}
function Ie(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/@base-ui/utils/mergeCleanups.mjs
function Le(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/@base-ui/utils/owner.mjs
function Re(e) {
	return e?.ownerDocument || document;
}
// node_modules/@base-ui/utils/addEventListener.mjs
function Y(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/@base-ui/utils/useForcedRerendering.mjs
function ze() {
	let [, e] = u.useState({});
	return u.useCallback(() => {
		e({});
	}, []);
}
// node_modules/@base-ui/utils/useOnMount.mjs
function Be(e) {
	u.useEffect(e, de);
}
// node_modules/@base-ui/utils/useAnimationFrame.mjs
var Ve = null;
globalThis.requestAnimationFrame;
var He = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled ||= (requestAnimationFrame(this.tick), !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), Ue = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return He.request(e);
	}
	static cancel(e) {
		return He.cancel(e);
	}
	currentId = Ve;
	request(e) {
		this.cancel(), this.currentId = He.request(() => {
			this.currentId = Ve, e();
		});
	}
	cancel = () => {
		this.currentId !== Ve && (He.cancel(this.currentId), this.currentId = Ve);
	};
	disposeEffect = () => this.cancel;
};
function We() {
	let e = h(Ue.create).current;
	return Be(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/useTimeout.mjs
var Ge = 0, Ke = class e {
	static create() {
		return new e();
	}
	currentId = Ge;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = Ge, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== Ge;
	}
	clear = () => {
		this.currentId !== Ge && (clearTimeout(this.currentId), this.currentId = Ge);
	};
	disposeEffect = () => this.clear;
};
function qe() {
	let e = h(Ke.create).current;
	return Be(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/platform/shared.mjs
function Je() {
	return typeof navigator > "u" ? {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	} : {
		userAgent: navigator.userAgent,
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? 0
	};
}
var { userAgent: Ye, platform: Xe, maxTouchPoints: Ze } = Je(), Qe = Ye.toLowerCase(), $e = Xe.toLowerCase(), et = /^i(os$|p)/.test($e) || $e === "macintel" && Ze > 1, tt = "android", nt = $e === tt || Qe.includes(tt), rt = !et && $e.startsWith("mac");
$e.startsWith("win"), !nt && /^(linux|chrome os)/.test($e);
var it = rt || et, at = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!at && Qe.includes("firefox"), !at && Qe.includes("chrom");
// node_modules/@base-ui/utils/platform/screen-reader.mjs
var ot = it, st = /jsdom|happydom/.test(Qe);
// node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function ct(e) {
	e.preventDefault(), e.stopPropagation();
}
function lt(e) {
	return "nativeEvent" in e;
}
function ut(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : nt && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function dt(e) {
	return st ? !1 : !nt && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (nt || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function ft(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function pt(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// node_modules/@base-ui/utils/shadowDom.mjs
function mt(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function X(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && be(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function ht(e, t) {
	let n = e;
	for (; n;) {
		if (ve(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (be(n) ? n.host : null);
	}
	return null;
}
function gt(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var _t = "data-base-ui-focusable", vt = "ArrowLeft", yt = "ArrowRight", bt = "ArrowUp", xt = "ArrowDown", St = "data-starting-style", Ct = "data-ending-style", wt = { [St]: "" }, Tt = { [Ct]: "" }, Et = { transitionStatus(e) {
	return e === "starting" ? wt : e === "ending" ? Tt : null;
} }, Dt = "data-open", Ot = "data-closed", kt = "data-anchor-hidden", At = "data-popup-open", jt = "data-pressed", Mt = { [At]: "" }, Nt = {
	[At]: "",
	[jt]: ""
}, Pt = { [Dt]: "" }, Ft = { [Ot]: "" }, It = { [kt]: "" }, Lt = { open(e) {
	return e ? Mt : null;
} }, Rt = { open(e) {
	return e ? Nt : null;
} }, zt = {
	open(e) {
		return e ? Pt : Ft;
	},
	anchorHidden(e) {
		return e ? It : null;
	}
};
({
	...zt,
	...Et
});
// node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Bt(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function Vt(e) {
	return e.matches("html,body");
}
function Ht(e) {
	return ye(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Ut(e) {
	return e ? e.getAttribute("role") === "combobox" && Ht(e) : !1;
}
function Wt(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function Gt(e, t, n, r) {
	let i = !1, a = !1, o = r ?? fe;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
// node_modules/@base-ui/react/internals/reason-parts.mjs
var Kt = "none", qt = "trigger-press", Jt = "outside-press", Yt = "item-press", Xt = "focus-out", Zt = "escape-key", Qt = "list-navigation", $t = "cancel-open", en = "disabled", tn = "missing", nn = "initial", rn = "imperative-action", an = "window-resize", on = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let [n, r] = u.useState();
	O(() => {
		ot && at && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ (0, C.jsx)("span", {
		...e,
		ref: t,
		style: f,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
}), sn = Math.min, cn = Math.max, ln = Math.round, un = Math.floor, dn = (e) => ({
	x: e,
	y: e
}), fn = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function pn(e, t, n) {
	return cn(e, sn(t, n));
}
function mn(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function hn(e) {
	return e.split("-")[0];
}
function gn(e) {
	return e.split("-")[1];
}
function _n(e) {
	return e === "x" ? "y" : "x";
}
function vn(e) {
	return e === "y" ? "height" : "width";
}
function yn(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function bn(e) {
	return _n(yn(e));
}
function xn(e, t, n) {
	n === void 0 && (n = !1);
	let r = gn(e), i = bn(e), a = vn(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = An(o)), [o, An(o)];
}
function Sn(e) {
	let t = An(e);
	return [
		Cn(e),
		t,
		Cn(t)
	];
}
function Cn(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var wn = ["left", "right"], Tn = ["right", "left"], En = ["top", "bottom"], Dn = ["bottom", "top"];
function On(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Tn : wn : t ? wn : Tn;
		case "left":
		case "right": return t ? En : Dn;
		default: return [];
	}
}
function kn(e, t, n, r) {
	let i = gn(e), a = On(hn(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Cn)))), a;
}
function An(e) {
	let t = hn(e);
	return fn[t] + e.slice(t.length);
}
function jn(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function Mn(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : jn(e);
}
function Nn(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
function Pn(e, t) {
	return t < 0 || t >= e.length;
}
function Fn(e, t) {
	return Rn(e.current, { disabledIndices: t });
}
function In(e, t) {
	return Rn(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function Ln(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => Rn(e, {
		startingIndex: t,
		decrement: r,
		disabledIndices: o
	}), u, d = !1;
	if (!i) u = r ? Math.max(s, l()) : Math.min(c, l());
	else if (r ? t <= s : t >= c) {
		let n = r ? -1 : e.length;
		a && t !== n ? u = -1 : (u = r ? c : s, d = !0);
	} else u = l();
	return {
		index: Pn(e, u) ? -1 : u,
		wrapped: d
	};
}
function Rn(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && zn(e, a, r));
	return a;
}
function zn(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !Vn(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function Bn(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function Vn(e, t = e ? je(e) : null) {
	return !e || !e.isConnected || !t || Bn(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var Hn = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Un(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return be(n) ? n.host : null;
}
function Wn(e) {
	for (let t of Array.from(e.children)) if (he(t) === "summary") return t;
	return null;
}
function Gn(e, t) {
	let n = Wn(t);
	return !!n && (e === n || X(n, e));
}
function Kn(e) {
	let t = e ? he(e) : "";
	return e != null && e.matches(Hn) && (t !== "summary" || e.parentElement != null && he(e.parentElement) === "details" && Wn(e.parentElement) === e) && (t !== "details" || Wn(e) == null) && (t !== "input" || e.type !== "hidden");
}
function qn(e) {
	if (!Kn(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Un(t)) {
		let n = t !== e, r = he(t) === "slot";
		if (t.hasAttribute("inert") || n && he(t) === "details" && !t.open && !Gn(e, t) || t.hasAttribute("hidden") || !r && !Jn(t, n)) return !1;
	}
	return !0;
}
function Jn(e, t) {
	let n = je(e);
	return t ? n.display !== "none" : Vn(e, n);
}
function Yn(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = he(e);
		if (t === "details" || t === "audio" || t === "video" || ye(e) && e.isContentEditable) return 0;
	}
	return t;
}
function Xn(e) {
	if (he(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Zn(e, t) {
	let n = Xn(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = Xn(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = Xn(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function Qn(e) {
	if (ye(e) && he(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return ye(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function $n(e, t) {
	Qn(e).forEach((e) => {
		Kn(e) && t.push(e), $n(e, t);
	});
}
function er(e, t, n) {
	Qn(e).forEach((e) => {
		ye(e) && e.matches(t) && n.push(e), er(e, t, n);
	});
}
function tr(e) {
	return qn(e) && Yn(e) >= 0;
}
function nr(e) {
	let t = [];
	return $n(e, t), t.filter(qn);
}
function rr(e) {
	let t = nr(e);
	return t.filter((e) => Yn(e) >= 0 && Zn(e, t));
}
function ir(e, t) {
	let n = rr(e), r = n.length;
	if (r === 0) return;
	let i = mt(Re(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function ar(e) {
	return ir(Re(e).body, 1) || e;
}
function or(e) {
	return ir(Re(e).body, -1) || e;
}
function sr(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !X(n, r);
}
function cr(e) {
	rr(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function lr(e) {
	let t = [];
	er(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function ur(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...ur(e, t.id, n)]);
}
function dr(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function fr(e) {
	return `data-base-ui-${e}`;
}
// node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var pr = 0;
function mr(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(pr);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), K;
	let o = requestAnimationFrame(a);
	return pr = o, () => {
		pr === o && (cancelAnimationFrame(o), pr = 0);
	};
}
// node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var hr = "data-base-ui-inert", gr = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakSet(), vr = /* @__PURE__ */ new WeakMap(), yr = 0;
function br(e) {
	return e ? be(e) ? e.host : br(e.parentNode) : null;
}
var xr = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = br(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), Sr = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, Cr = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			he(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function wr(e, t, n, { mark: r = !0 }) {
	let i = xr(t, e), a = r ? Cr(t, Sr(i), new Set(i)) : [], o = [], s = [];
	if (n) {
		let e = xr(t, Array.from(t.querySelectorAll("[aria-live]"))), n = i.concat(e);
		Cr(t, Sr(n), new Set(n)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (gr.get(e) || 0) + 1;
			gr.set(e, r), o.push(e), r === 1 && n && _r.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return r && a.forEach((e) => {
		let t = (vr.get(e) || 0) + 1;
		vr.set(e, t), s.push(e), t === 1 && e.setAttribute(hr, "");
	}), yr += 1, () => {
		o.forEach((e) => {
			let t = (gr.get(e) || 0) - 1;
			gr.set(e, t), t || (_r.has(e) || e.removeAttribute("aria-hidden"), _r.delete(e));
		}), r && s.forEach((e) => {
			let t = (vr.get(e) || 0) - 1;
			vr.set(e, t), t || e.removeAttribute(hr);
		}), --yr, yr || (gr = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakSet(), vr = /* @__PURE__ */ new WeakMap());
	};
}
function Tr(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t, i = Re(e[0]).body;
	return wr(e, i, n, { mark: r });
}
// node_modules/@base-ui/utils/useId.mjs
var Er = 0;
function Dr(e, t = "mui") {
	let n = u.useRef(void 0), r = ze(), i = e ?? n.current;
	return u.useEffect(() => {
		n.current ?? (Er += 1, n.current = `${t}-${Er}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var Or = k.useId;
function kr(e, t) {
	if (Or !== void 0) {
		let n = Or();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return Dr(e, t);
}
// node_modules/@base-ui/utils/getReactElementRef.mjs
function Ar(e) {
	if (!/*#__PURE__*/ u.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (W(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/@base-ui/utils/mergeObjects.mjs
function jr(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function Mr(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
		} else i === !0 ? n[`data-${r.toLowerCase()}`] = "" : i && (n[`data-${r.toLowerCase()}`] = i.toString());
	}
	return n;
}
// node_modules/@base-ui/react/utils/resolveClassName.mjs
function Nr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/utils/resolveStyle.mjs
function Pr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/merge-props/mergeProps.mjs
var Fr = {};
function Ir(e, t, n, r, i) {
	if (!n && !r && !i && !e) return Rr(t);
	let a = Rr(e);
	return t && (a = zr(a, t)), n && (a = zr(a, n)), r && (a = zr(a, r)), i && (a = zr(a, i)), a;
}
function Lr(e) {
	if (e.length === 0) return Fr;
	if (e.length === 1) return Rr(e[0]);
	let t = Rr(e[0]);
	for (let n = 1; n < e.length; n += 1) t = zr(t, e[n]);
	return t;
}
function Rr(e) {
	return Ur(e) ? { ...e(Fr) } : Br(e);
}
function zr(e, t) {
	return Ur(t) ? t(e) : Vr(e, t);
}
function Br(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		Hr(e, n) && (t[e] = Gr(n));
	}
	return t;
}
function Vr(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = jr(e.style, r);
				break;
			case "className":
				e[n] = qr(e.className, r);
				break;
			default: e[n] = Hr(n, r) ? Wr(e[n], r) : r;
		}
	}
	return e;
}
function Hr(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function Ur(e) {
	return typeof e == "function";
}
function Wr(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (Jr(r)) {
			let i = r;
			Kr(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : Gr(t) : e;
}
function Gr(e) {
	return e && ((...t) => {
		let n = t[0];
		return Jr(n) && Kr(n), e(...t);
	});
}
function Kr(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function qr(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function Jr(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
// node_modules/@base-ui/react/internals/useRenderElement.mjs
function Yr(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = $r(r));
	let i = Xr(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? fe;
	return ei(e, r, i, a);
}
function Xr(e, t, n) {
	let { className: r, style: i } = e, { state: a = fe, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? Nr(r, a) : void 0, d = l ? Pr(i, a) : void 0, f = l ? Mr(a, c) : fe, p = l && s ? Zr(s) : void 0, m = l ? jr(f, p) ?? {} : fe;
	return typeof document < "u" && (l ? m.ref = Array.isArray(o) ? _([
		m.ref,
		Ar(n),
		...o
	]) : g(m.ref, Ar(n), o) : g(null, null)), l ? (u !== void 0 && (m.className = qr(m.className, u)), d !== void 0 && (m.style = jr(m.style, d)), m) : fe;
}
function Zr(e) {
	return Array.isArray(e) ? Lr(e) : Ir(void 0, e);
}
var Qr = Symbol.for("react.lazy");
function $r(e) {
	if (e?.$$typeof !== Qr) return e;
	let t = u.Children.toArray(e)[0];
	return /*#__PURE__*/ u.isValidElement(t) ? t : e;
}
function ei(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = Ir(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ u.cloneElement(t, e);
	}
	return ti(e, n);
}
function ti(e, t) {
	return e === "button" ? /*#__PURE__*/ (0, u.createElement)("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ (0, u.createElement)("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ u.createElement(e, t);
}
// node_modules/@base-ui/react/internals/constants.mjs
var ni = { style: { transition: "none" } }, ri = { fallbackAxisSide: "none" }, ii = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, ai = /*#__PURE__*/ u.createContext(null), oi = () => u.useContext(ai), si = fr("portal");
function ci(e = {}) {
	let { ref: t, container: n, componentProps: r = fe, elementProps: i } = e, a = kr(), o = oi()?.portalNode, [s, c] = u.useState(null), [l, d] = u.useState(null), f = M((e) => {
		e !== null && d(e);
	}), p = u.useRef(null);
	O(() => {
		if (n === null) {
			p.current && (p.current = null, d(null), c(null));
			return;
		}
		let e = (n && (_e(n) ? n : n.current)) ?? o ?? document.body;
		e == null ? p.current && (p.current = null, d(null), c(null)) : p.current !== e && (p.current = e, d(null), c(e));
	}, [n, o]);
	let m = Yr("div", r, {
		ref: [t, f],
		props: [{
			id: a,
			[si]: ""
		}, i]
	}), h = s && m ? /*#__PURE__*/ S.createPortal(m, s) : null;
	return {
		node: l,
		nodeId: /*#__PURE__*/ u.isValidElement(m) ? m.props.id : void 0,
		subtree: h
	};
}
var li = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: d, subtree: f } = ci({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c
	}), p = u.useRef(null), m = u.useRef(null), h = u.useRef(null), g = u.useRef(null), [_, v] = u.useState(null), y = u.useRef(!1), b = _?.modal, x = _?.open, w = !!_ && !_.modal && _.open && !!l;
	u.useEffect(() => {
		if (!l || b) return;
		function e(e) {
			l && e.relatedTarget && sr(e) && (e.type === "focusin" ? y.current &&= (lr(l), !1) : (cr(l), y.current = !0));
		}
		return Le(Y(l, "focusin", e, !0), Y(l, "focusout", e, !0));
	}, [l, b]), O(() => {
		l && x === !0 && y.current && (lr(l), y.current = !1);
	}, [x, l]);
	let T = u.useMemo(() => ({
		beforeOutsideRef: p,
		afterOutsideRef: m,
		beforeInsideRef: h,
		afterInsideRef: g,
		portalNode: l,
		setFocusManagerState: v
	}), [l]);
	return /*#__PURE__*/ (0, C.jsxs)(u.Fragment, { children: [f, /*#__PURE__*/ (0, C.jsxs)(ai.Provider, {
		value: T,
		children: [
			w && l && /*#__PURE__*/ (0, C.jsx)(on, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					sr(e, l) ? h.current?.focus() : or(_ ? _.domReference : null)?.focus();
				}
			}),
			w && l && /*#__PURE__*/ (0, C.jsx)("span", {
				role: s,
				"aria-owns": d,
				style: ii
			}),
			l && /*#__PURE__*/ S.createPortal(a, l),
			w && l && /*#__PURE__*/ (0, C.jsx)(on, {
				"data-type": "outside",
				ref: m,
				onFocus: (e) => {
					sr(e, l) ? g.current?.focus() : (ar(_ ? _.domReference : null)?.focus(), _?.closeOnFocusOut && _?.onOpenChange(!1, Gt("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
// node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function ui() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			e.get(t)?.forEach((e) => e(n));
		},
		on(t, n) {
			e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
		},
		off(t, n) {
			e.get(t)?.delete(n);
		}
	};
}
// node_modules/@base-ui/react/floating-ui-react/components/FloatingTree.mjs
var di = /*#__PURE__*/ u.createContext(null), fi = /*#__PURE__*/ u.createContext(null), pi = () => u.useContext(di)?.id || null, mi = (e) => {
	let t = u.useContext(fi);
	return e ?? t;
};
// node_modules/@base-ui/react/utils/resolveRef.mjs
function hi(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function gi(e, t) {
	let n = q(gt(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (ut(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var _i = 20, vi = [];
function yi() {
	vi = vi.filter((e) => e.deref()?.isConnected);
}
function bi(e) {
	yi(), e && he(e) !== "body" && (vi.push(new WeakRef(e)), vi.length > _i && (vi = vi.slice(-20)));
}
function xi() {
	return yi(), vi[vi.length - 1]?.deref();
}
function Si(e) {
	return e ? tr(e) ? e : rr(e)[0] || e : null;
}
function Ci(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = nr(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return tr(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function wi(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: d = "", nextFocusableElement: f, previousFocusableElement: p, beforeContentFocusGuardRef: m, externalTree: h, getInsideElements: _ } = e, v = t.useState("open"), y = t.useState("domReferenceElement"), b = t.useState("floatingElement"), { events: x, dataRef: S } = t.context, w = M(() => S.current.floatingContext?.nodeId), T = i === !1, E = Ut(y) && T, D = F(i), k = F(a), A = F(o), j = F(d), N = F(v), P = mi(h), I = oi(), L = u.useRef(!1), R = u.useRef(!1), z = u.useRef(!1), B = u.useRef(null), V = u.useRef(""), H = u.useRef(""), ee = u.useRef(null), te = u.useRef(null), U = g(ee, m, I?.beforeInsideRef), W = g(te, I?.afterInsideRef), ne = qe(), re = qe(), ie = We(), ae = I != null, G = Wt(b), oe = M((e = G) => e ? rr(e) : []), se = M(() => _?.().filter((e) => e != null) ?? []);
	u.useEffect(() => {
		if (r || !c) return;
		function e(e) {
			e.key === "Tab" && X(G, mt(Re(G))) && oe().length === 0 && !E && ct(e);
		}
		return Y(Re(G), "keydown", e);
	}, [
		r,
		G,
		c,
		E,
		oe
	]), u.useEffect(() => {
		if (r || !v) return;
		let e = Re(G);
		function t() {
			z.current = !1;
		}
		function n(e) {
			let t = gt(e), n = se(), r = X(b, t) || X(y, t) || X(I?.portalNode, t) || n.some((e) => e === t || X(e, t));
			z.current = !r, H.current = e.pointerType || "keyboard", ht(t, "[data-base-ui-click-trigger]") && (R.current = !0, re.start(0, () => {
				R.current = !1;
			}));
		}
		function i() {
			H.current = "keyboard";
		}
		return Le(Y(e, "pointerdown", n, !0), Y(e, "pointerup", t, !0), Y(e, "pointercancel", t, !0), Y(e, "keydown", i, !0), t);
	}, [
		r,
		b,
		y,
		G,
		v,
		I,
		re,
		se
	]), u.useEffect(() => {
		if (r || !l) return;
		let e = Re(G);
		function n() {
			R.current = !0, re.start(0, () => {
				R.current = !1;
			});
		}
		function i(e) {
			let t = gt(e);
			tr(t) && (B.current = t);
		}
		function a(n) {
			let r = n.relatedTarget, i = n.currentTarget, a = gt(n);
			c && r == null && a != null && X(b, a) && bi(a), queueMicrotask(() => {
				let o = w(), l = t.context.triggerElements, u = se(), d = r?.hasAttribute(fr("focus-guard")) && [
					ee.current,
					te.current,
					I?.beforeInsideRef.current,
					I?.afterInsideRef.current,
					I?.beforeOutsideRef.current,
					I?.afterOutsideRef.current,
					hi(p),
					hi(f)
				].includes(r), m = !(X(y, r) || X(b, r) || X(r, b) || X(I?.portalNode, r) || u.some((e) => e === r || X(e, r)) || l.hasMatchingElement((e) => X(e, r)) || d || P && (ur(P.nodesRef.current, o).find((e) => X(e.context?.elements.floating, r) || X(e.context?.elements.domReference, r)) || dr(P.nodesRef.current, o).find((e) => [e.context?.elements.floating, Wt(e.context?.elements.floating)].includes(r) || e.context?.elements.domReference === r)));
				if (i === y && G && Ci(G), s && i !== y && !Vn(a) && mt(e) === e.body) {
					if (ye(G) && (G.focus(), s === "popup")) {
						ie.request(() => {
							G.focus();
						});
						return;
					}
					let e = oe(), t = B.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || G;
					ye(n) && n.focus();
				}
				S.current.insideReactTree ? S.current.insideReactTree = !1 : (E || !c) && r && m && !R.current && (E || r !== xi()) && (L.current = !0, t.setOpen(!1, Gt(Xt, n)));
			});
		}
		function o() {
			z.current || (S.current.insideReactTree = !0, ne.start(0, () => {
				S.current.insideReactTree = !1;
			}));
		}
		let u = ye(y) ? y : null;
		if (b || u) return Le(u && Y(u, "focusout", a), u && Y(u, "pointerdown", n), b && Y(b, "focusin", i), b && Y(b, "focusout", a), b && I && Y(b, "focusout", o, !0));
	}, [
		r,
		y,
		b,
		G,
		c,
		P,
		I,
		t,
		l,
		s,
		oe,
		E,
		w,
		S,
		ne,
		re,
		ie,
		f,
		p,
		se
	]), u.useEffect(() => {
		if (r || !b || !v) return;
		let e = Array.from(I?.portalNode?.querySelectorAll(`[${fr("portal")}]`) || []), t = (P ? dr(P.nodesRef.current, w()) : []).find((e) => Ut(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Tr([
			b,
			...e,
			ee.current,
			te.current,
			I?.beforeOutsideRef.current,
			I?.afterOutsideRef.current,
			...se(),
			t,
			hi(p),
			hi(f),
			E ? y : null
		].filter((e) => e != null), {
			ariaHidden: c || E,
			mark: !1
		}), i = Tr([b, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		v,
		r,
		y,
		b,
		c,
		I,
		E,
		P,
		w,
		f,
		p,
		se
	]), O(() => {
		if (!v || r || !ye(G)) return;
		V.current = "", H.current = "";
		let e = Re(G), t = mt(e);
		queueMicrotask(() => {
			let n = D.current, r = typeof n == "function" ? n(j.current || "") : n;
			if (r === void 0 || r === !1 || X(G, t)) return;
			let i = null, a = () => (i ??= oe(G), i[0] || G), o;
			o = r === !0 || r === null ? a() : hi(r), o ||= a();
			let s = X(G, mt(e)), c = S.current.openEvent, l = c?.type === "mousedown" && ut(c);
			mr(o, {
				sync: l,
				preventScroll: o === G,
				shouldFocus() {
					if (!N.current) return !1;
					if (s) return !0;
					let t = mt(e);
					return !(t !== o && X(G, t));
				}
			});
		});
	}, [
		r,
		v,
		G,
		oe,
		D,
		j,
		N,
		S
	]);
	let ce = u.useRef(null);
	O(() => {
		if (r || !G) {
			ce.current = null;
			return;
		}
		ce.current &&= (ce.current.cancelled = !0, null);
		let e = Re(G), t = mt(e), n = j.current == null;
		bi(t);
		function i(e) {
			if (e.open || (V.current = gi(e.nativeEvent, H.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(fr("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (L.current = !0), e.reason === "outside-press") {
				if (e.nested) L.current = !1;
				else if (ut(e.nativeEvent) || dt(e.nativeEvent)) L.current = !1;
				else {
					let e = !1;
					Re(G).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? L.current = !1 : L.current = !0;
				}
			}
		}
		x.on("openchange", i);
		function a(e) {
			let r = k.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = y?.isConnected ? y : null, o = t?.isConnected && he(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= xi() || null, typeof i == "boolean" ? s : hi(i) || s || null;
		}
		return () => {
			x.off("openchange", i);
			let t = mt(e), n = se(), r = X(b, t) || n.some((e) => e === t || X(e, t)) || P && ur(P.nodesRef.current, w(), !1).some((e) => X(e.context?.elements.floating, t)), o = k.current, s = V.current, c = a(s), l = { cancelled: !1 };
			ce.current = l, queueMicrotask(() => {
				ce.current === l && (ce.current = null);
				let n = Si(c), i = A.current ?? typeof o != "boolean";
				if (!l.cancelled && o && !L.current && ye(n) && (i || n === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), n.focus(e);
				}
				L.current = !1;
			});
		};
	}, [
		r,
		b,
		G,
		k,
		A,
		j,
		x,
		P,
		y,
		w,
		se
	]), O(() => {
		if (!at || v || !b) return;
		let e = mt(Re(b));
		ye(e) && Ht(e) && X(b, e) && e.blur();
	}, [v, b]), O(() => {
		if (!r && I) return I.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: v,
			onOpenChange: t.setOpen,
			domReference: y
		}), () => {
			I.setFocusManagerState(null);
		};
	}, [
		r,
		I,
		c,
		v,
		t,
		l,
		y
	]), O(() => {
		if (!r && G) return Ci(G), () => {
			queueMicrotask(yi);
		};
	}, [r, G]);
	let le = !r && (!c || !E) && (ae || c);
	return /*#__PURE__*/ (0, C.jsxs)(u.Fragment, { children: [
		le && /*#__PURE__*/ (0, C.jsx)(on, {
			"data-type": "inside",
			ref: U,
			onFocus: (e) => {
				if (c) {
					let e = oe();
					mr(e[e.length - 1]);
				} else I?.portalNode && (L.current = !1, sr(e, I.portalNode) ? ar(y)?.focus() : hi(p ?? I.beforeOutsideRef)?.focus());
			}
		}),
		n,
		le && /*#__PURE__*/ (0, C.jsx)(on, {
			"data-type": "inside",
			ref: W,
			onFocus: (e) => {
				c ? mr(oe()[0]) : I?.portalNode && (l && (L.current = !0), sr(e, I.portalNode) ? or(y)?.focus() : hi(f ?? I.afterOutsideRef)?.focus());
			}
		})
	] });
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function Ti(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = qt } = t, l = e.context.dataRef, d = u.useRef(void 0), f = We(), p = qe(), m = u.useMemo(() => {
		function t(t, n, r, i) {
			let a = Gt(c, n, r);
			t && i === "touch" && s > 0 ? p.start(s, () => {
				e.setOpen(!0, a);
			}) : e.setOpen(t, a);
		}
		function n(t, n, r) {
			let a = l.current.openEvent, s = e.select("domReferenceElement") !== n;
			return t && s || !t || !i ? !0 : a && (typeof o == "function" ? o() : o) ? !r(a.type) : !1;
		}
		return {
			onPointerDown(e) {
				d.current = ft(e.pointerType, !0) && dt(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = d.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || ft(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), u = gt(s), p = Ht(u);
				if (p || o === "virtual") {
					t(l, s, p ? u : i.currentTarget, o);
					return;
				}
				let m = i.currentTarget;
				f.request(() => {
					t(l, s, m, o);
				});
			},
			onClick(i) {
				if (r === "mousedown-only") return;
				let o = d.current;
				r === "mousedown" && o ? d.current = void 0 : ft(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
			},
			onKeyDown() {
				d.current = void 0;
			}
		};
	}, [
		l,
		r,
		a,
		c,
		e,
		o,
		i,
		f,
		p,
		s
	]);
	return u.useMemo(() => n ? { reference: m } : fe, [n, m]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
function Ei() {
	return !1;
}
function Di(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function Oi(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = Ei, bubbles: s, externalTree: c } = t, l = e.useState("open"), d = e.useState("floatingElement"), { dataRef: f, events: p } = e.context, m = mi(c), h = M(typeof i == "function" ? i : () => !1), g = typeof i == "function" ? h : i, _ = g !== !1, v = M(() => a), { escapeKey: y, outsidePress: b } = Di(s), x = u.useRef(!1), S = u.useRef(!1), C = u.useRef(!1), w = u.useRef(!1), T = u.useRef(!1), E = u.useRef(""), D = u.useRef(null), O = qe(), k = qe(), A = qe(), j = M(() => {
		k.clear(), f.current.insideReactTree = !1;
	}), N = M((e) => {
		let t = f.current.floatingContext?.nodeId;
		return (m ? ur(m.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), P = M((t) => Bt(t, e.select("floatingElement")) || Bt(t, e.select("domReferenceElement"))), F = M((t) => {
		o() && e.setOpen(!1, Gt(qt, t.nativeEvent));
	}), I = M((t) => {
		if (!l || !n || !r || t.key !== "Escape") return;
		let i = lt(t) ? t.nativeEvent : t;
		if (T.current || i.isComposing || !y && N("__escapeKeyBubbles")) return;
		let a = Gt(Zt, i);
		e.setOpen(!1, a), a.isCanceled || t.preventDefault(), !y && !a.isPropagationAllowed && t.stopPropagation();
	}), L = M(() => {
		f.current.insideReactTree = !0, k.start(0, j);
	}), R = M((t) => {
		if (!l || !n || t.button !== 0) return;
		let r = gt(t.nativeEvent);
		X(e.select("floatingElement"), r) && (x.current || (x.current = !0, S.current = !1));
	}), z = M((e) => {
		l && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && x.current && (S.current = !0);
	});
	u.useEffect(() => {
		function e(e) {
			e.open || (w.current = !1);
		}
		return p.on("openchange", e), () => {
			p.off("openchange", e);
		};
	}, [p]), u.useEffect(() => j, [j]), u.useEffect(() => {
		if (!l || !n) return l || (w.current = !1, T.current = !1, E.current = "", D.current = null), j;
		f.current.__escapeKeyBubbles = y, f.current.__outsidePressBubbles = b;
		let t = new Ke(), i = Re(d);
		function a() {
			A.clear(), T.current = !0;
		}
		function o() {
			T.current = !0, A.start(at ? 5 : 0, () => {
				T.current = !1;
			});
		}
		function s() {
			C.current = !0, t.start(0, () => {
				C.current = !1;
			});
		}
		function c() {
			x.current = !1, S.current = !1;
		}
		function u() {
			let e = E.current, t = e === "pen" || !e ? "mouse" : e, n = v(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function p(e) {
			let t = u();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function h(e) {
			let t = f.current.floatingContext?.nodeId, n = m && ur(m.nodesRef.current, t).some((t) => Bt(e, t.context?.elements.floating));
			return P(e) || n;
		}
		function k(n) {
			if (p(n)) {
				n.type !== "click" && !P(n) && (t.clear(), C.current = !1), j();
				return;
			}
			if (f.current.insideReactTree) {
				j();
				return;
			}
			let r = gt(n), i = `[${fr("inert")}]`, a = ve(r) ? r.getRootNode() : null, o = Array.from((be(a) ? a : Re(e.select("floatingElement"))).querySelectorAll(i)), s = e.context.triggerElements;
			if (r && (s.hasElement(r) || s.hasMatchingElement((e) => X(e, r)))) return;
			let c = ve(r) ? r : null;
			for (; c && !Ae(c);) {
				let e = Ne(c);
				if (Ae(e) || !ve(e)) break;
				c = e;
			}
			if (!(o.length && ve(r) && !Vt(r) && !X(r, e.select("floatingElement")) && o.every((e) => !X(c, e)))) {
				if (ye(r) && !("touches" in n)) {
					let e = Ae(r), t = je(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!h(n)) {
					if (u() === "intentional") {
						if (n.detail !== 0 && !ut(n) && !w.current) return;
						if (C.current) {
							t.clear(), C.current = !1;
							return;
						}
					}
					typeof g == "function" && !g(n) || N("__outsidePressBubbles") || (e.setOpen(!1, Gt(Jt, n)), j());
				}
			}
		}
		function M(t) {
			u() === "sloppy" && t.pointerType !== "touch" && e.select("open") && n && !P(t) && k(t);
		}
		function F(t) {
			if (u() !== "sloppy" || !e.select("open") || !n || P(t)) return;
			let r = t.touches[0];
			r && (D.current = {
				startTime: Date.now(),
				startX: r.clientX,
				startY: r.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, O.start(1e3, () => {
				D.current && (D.current.dismissOnTouchEnd = !1, D.current.dismissOnMouseDown = !1);
			}));
		}
		function L(e, t) {
			let n = gt(e);
			if (!n) return;
			let r = Y(n, e.type, () => {
				t(e), r();
			});
		}
		function R(e) {
			E.current = "touch", L(e, F);
		}
		function z(e) {
			O.clear(), e.type === "pointerdown" && (e.button === 0 && (w.current = !0), E.current = e.pointerType), (e.type !== "mousedown" || !D.current || D.current.dismissOnMouseDown) && L(e, (e) => {
				e.type === "pointerdown" ? M(e) : k(e);
			});
		}
		function B(e) {
			if (e.type === "pointercancel" && (w.current = !1), !x.current) return;
			let n = S.current;
			c(), u() === "intentional" && (e.type === "pointercancel" ? n && s() : h(e) || (n ? s() : (typeof g != "function" || g(e)) && (t.clear(), C.current = !0, j())));
		}
		function V(e) {
			if (u() !== "sloppy" || !D.current || P(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - D.current.startX), r = Math.abs(t.clientY - D.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (D.current.dismissOnTouchEnd = !0), i > 10 && (k(e), O.clear(), D.current = null);
		}
		function H(e) {
			L(e, V);
		}
		function ee(e) {
			u() === "sloppy" && D.current && !P(e) && (D.current.dismissOnTouchEnd && k(e), O.clear(), D.current = null);
		}
		function te(e) {
			L(e, ee);
		}
		let U = Le(r && Le(Y(i, "keydown", I), Y(i, "compositionstart", a), Y(i, "compositionend", o)), _ && Le(Y(i, "click", z, !0), Y(i, "pointerdown", z, !0), Y(i, "pointerup", B, !0), Y(i, "pointercancel", B, !0), Y(i, "mousedown", z, !0), Y(i, "mouseup", B, !0), Y(i, "touchstart", R, {
			capture: !0,
			passive: !0
		}), Y(i, "touchmove", H, {
			capture: !0,
			passive: !0
		}), Y(i, "touchend", te, {
			capture: !0,
			passive: !0
		})));
		return () => {
			U(), t.clear(), c(), C.current = !1;
		};
	}, [
		f,
		d,
		r,
		_,
		g,
		l,
		n,
		y,
		b,
		I,
		j,
		v,
		N,
		P,
		m,
		e,
		O,
		A
	]);
	let B = u.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: F,
		onClick: F
	}), [I, F]), V = u.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: z,
		onMouseDown: z,
		onClickCapture: L,
		onMouseDownCapture(e) {
			L(), R(e);
		},
		onPointerDownCapture(e) {
			L(), R(e);
		},
		onMouseUpCapture: L,
		onTouchEndCapture: L,
		onTouchMoveCapture: L
	}), [
		I,
		L,
		R,
		z
	]);
	return u.useMemo(() => n ? {
		reference: B,
		floating: V,
		trigger: B
	} : {}, [
		n,
		B,
		V
	]);
}
// node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function ki(e, t = !1, n = !1, r = !1) {
	let [i, a] = u.useState(e && t ? "idle" : void 0), [o, s] = u.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), O(() => {
		if (!e && o && i !== "ending" && n) {
			let e = Ue.request(() => {
				a("ending");
			});
			return () => {
				Ue.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), O(() => {
		if (!e || t || i === void 0) return;
		let n = Ue.request(() => {
			a(void 0);
		});
		return () => {
			Ue.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), O(() => {
		if (!e || !t) return;
		e && o && i !== "idle" && a("starting");
		let n = Ue.request(() => {
			a("idle");
		});
		return () => {
			Ue.cancel(n);
		};
	}, [
		t,
		e,
		o,
		i
	]), {
		mounted: o,
		setMounted: s,
		transitionStatus: i
	};
}
// node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function Ai(e, t) {
	return e.getAnimations(t).filter((e) => {
		let t = e.effect?.getTiming();
		return t?.duration !== Infinity && t?.iterations !== Infinity;
	});
}
// node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var ji = null;
function Mi(e) {
	if (!ji) {
		let e = [];
		ji = e, queueMicrotask(() => {
			ji = null, S.flushSync(() => {
				for (let t of e) t();
			});
		});
	}
	ji.push(e);
}
function Ni(e, t = !1, n = !1) {
	let r = We();
	return M((i, a = null) => {
		r.cancel();
		let o = hi(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? Mi(() => {
				a?.aborted || i();
			}) : S.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(Ai(s).map((e) => e.finished.then(K))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (Ai(s).some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = St;
			if (!s.hasAttribute(e)) {
				r.request(l);
				return;
			}
			let t = new MutationObserver(() => {
				s.hasAttribute(e) || (t.disconnect(), l());
			});
			t.observe(s, {
				attributes: !0,
				attributeFilter: [e]
			}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
		} else r.request(l);
	});
}
// node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function Pi(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, o = M(a), s = Ni(r, n, i);
	u.useEffect(() => {
		if (!t) return;
		let e = new AbortController();
		return s(o, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		o,
		s
	]);
}
// node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
function Fi(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o } = e, s = M(i), { mounted: c, setMounted: l, transitionStatus: d } = ki(t, !1, !1, o), f = !t && r;
	O(() => {
		t && s(!1);
	}, [t, s]);
	let p = u.useRef(c), m = u.useRef(!1), h = ze(), g = () => {
		p.current = !1, l(!1), a();
	};
	O(() => {
		p.current = c, m.current && (m.current = !1, !t && c && g());
	});
	let _ = M(() => {
		p.current && (t ? (m.current = !0, h()) : g());
	});
	return Pi({
		enabled: c && !t && !f,
		open: t,
		ref: n,
		onComplete() {
			t || _();
		}
	}), {
		mounted: c,
		transitionStatus: d,
		preventUnmountingOnClose: f,
		forceUnmount: _
	};
}
// node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var Ii = {
	tabIndex: -1,
	[_t]: ""
};
function Li(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
// node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var Ri = class {
	idMap = /* @__PURE__ */ new Map();
	add(e, t) {
		this.idMap.set(e, t);
	}
	delete(e) {
		this.idMap.delete(e);
	}
	hasElement(e) {
		for (let t of this.idMap.values()) if (t === e) return !0;
		return !1;
	}
	hasMatchingElement(e) {
		for (let t of this.idMap.values()) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.idMap.values();
	}
	get size() {
		return this.idMap.size;
	}
}, zi = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Bi = class extends pe {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: ui(),
			nested: n,
			triggerElements: i
		}, zi), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && pt(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
	};
	dispatchOpenChange = (e, t) => {
		this.syncOpenEvent(e, t.event);
		let n = {
			open: e,
			reason: t.reason,
			nativeEvent: t.event,
			nested: this.context.nested,
			triggerElement: t.trigger
		};
		this.context.events.emit("openchange", n);
	};
	setOpen = (e, t) => {
		this.syncOnly || this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
	};
};
// node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function Vi(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = kr(), a = pi() != null, o = h(() => new Bi({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new Ri(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return O(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = ve(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
function Hi(e) {
	return at && e.movementX === 0 && e.movementY === 0;
}
function Ui(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function Wi(e, t) {
	return Ui(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function Gi(e, t, n) {
	return Ui(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function Ki(e, t, n) {
	return Ui(t, n ? e === vt : e === yt, e === xt);
}
function qi(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === "Escape" : Ui(t, n ? e === yt : e === vt, e === bt);
}
function Ji(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: d = !1, virtual: f = !1, focusItemOnOpen: p = "auto", focusItemOnHover: m = !0, openOnArrowKeyDown: h = !0, disabledIndices: g = void 0, orientation: _ = "vertical", triggerOrientation: v = _, parentOrientation: y, id: b, resetOnPointerLeave: x = !0, externalTree: S, nestedReturnFocusRef: C, grid: w } = t, T = w != null, E = e.useState("open"), D = e.useState("floatingElement"), k = e.useState("domReferenceElement"), A = e.context.dataRef, j = Wt(D), N = Ut(k), P = F(j), I = pi(), L = mi(S), R = u.useRef(p), z = u.useRef(o ?? -1), B = u.useRef(null), V = u.useRef(!0), H = M((e) => {
		i(z.current === -1 ? null : z.current, e);
	}), ee = u.useRef(!!D), te = u.useRef(E), U = u.useRef(!1), W = u.useRef(!1), ne = u.useRef(null), re = F(g), ie = F(E), ae = F(o), G = F(x), oe = We(), se = We(), ce = M(() => {
		oe.cancel();
		function e(e) {
			f || (ne.current = mr(e, {
				sync: U.current,
				preventScroll: !0
			}));
		}
		let t = n.current[z.current], r = W.current;
		t && e(t), (U.current ? (e) => e() : (e) => oe.request(e))(() => {
			let i = n.current[z.current] || t;
			i && (t || e(i), pe && (r || !V.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	O(() => {
		A.current.orientation = _;
	}, [A, _]), O(() => {
		E || (B.current = null), E && p === "auto" || (R.current = p);
	}, [E, p]), O(() => {
		a && (E && D ? (z.current = o ?? -1, R.current && o != null && (W.current = !0, H())) : ee.current && (z.current = -1, H()));
	}, [
		a,
		E,
		D,
		o,
		H
	]), O(() => {
		if (a) {
			if (!E) U.current = !1;
			else if (D) {
				if (r == null) {
					if (U.current = !1, ae.current != null) return;
					if (ee.current && (z.current = -1, ce()), (!te.current || !ee.current) && R.current && (B.current != null || R.current === !0 && B.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => se.request(e) : queueMicrotask)(t), e += 1) : (z.current = B.current == null || Gi(B.current, v, d) || l ? Fn(n) : In(n), B.current = null, H());
						};
						t();
					}
				} else Pn(n.current, r) || (z.current = r, ce(), W.current = !1);
			}
		}
	}, [
		a,
		E,
		D,
		r,
		ae,
		l,
		n,
		v,
		d,
		H,
		ce,
		se
	]), O(() => {
		if (!a || D || !L || f || !ee.current) return;
		let e = L.nodesRef.current, t = e.find((e) => e.id === I)?.context?.elements.floating, n = mt(Re(k ?? t ?? null)), r = e.some((e) => e.context && X(e.context.elements.floating, n));
		t && !r && V.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		D,
		k,
		L,
		I,
		f
	]), O(() => {
		te.current = E, ee.current = !!D;
	});
	let le = r != null, ue = M((e) => {
		if (!ie.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (z.current !== t || r !== t) && (z.current = t, H(e));
	}), K = M(() => y ?? L?.nodesRef.current.find((e) => e.id === I)?.context?.dataRef?.current.orientation), de = M(() => Fn(n, re.current)), fe = M((t) => {
		if (V.current = !1, U.current = !0, t.which === 229 || !ie.current && t.currentTarget === P.current) return;
		if (l && qi(t.key, _, d, T)) {
			Wi(t.key, K()) || ct(t), e.setOpen(!1, Gt(Qt, t.nativeEvent));
			let n = C?.current ?? k;
			ye(n) && n.focus();
			return;
		}
		r != null && r !== z.current && !Pn(n.current, r) && (z.current = r);
		let i = z.current, a = Fn(n, g), o = In(n, g);
		if (N || (t.key === "Home" && (ct(t), z.current = a, H(t)), t.key === "End" && (ct(t), z.current = o, H(t))), w != null) {
			let e = w(t, z.current, n, _, c, d, g, a, o);
			if (e != null && e !== z.current && (z.current = e, H(t)), _ === "both") return;
		}
		if (Wi(t.key, _)) {
			ct(t);
			let e = mt(t.currentTarget.ownerDocument);
			if (E && !f && X(t.currentTarget, e) && !n.current.some((t) => t != null && X(t, e))) {
				z.current = Gi(t.key, _, d) ? a : o, H(t), r === z.current && ce();
				return;
			}
			let { index: l, wrapped: u } = Ln(n.current, i, {
				decrement: !Gi(t.key, _, d),
				loopFocus: c,
				allowEscape: s,
				disabledIndices: g,
				minIndex: a,
				maxIndex: o
			});
			u && (U.current = !1), z.current = l, H(t);
		}
	}), pe = u.useMemo(() => ({
		onFocus(e) {
			U.current = !0, ue(e);
		},
		onClick({ currentTarget: e }) {
			f || e.focus({ preventScroll: !0 });
		},
		onMouseMove(e) {
			Hi(e) || (U.current = !0, W.current = !1, m && ue(e));
		},
		onPointerLeave(e) {
			if (!ie.current || !V.current || e.pointerType === "touch") return;
			U.current = !0;
			let t = e.relatedTarget;
			if (m && !n.current.includes(t) && G.current && (ne.current?.(), ne.current = null, z.current = -1, H(e), !f)) {
				let e = P.current, t = mt(Re(e));
				e && X(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		ue,
		ie,
		P,
		m,
		n,
		H,
		G,
		f
	]), me = u.useMemo(() => f && E && le && { "aria-activedescendant": `${b}-${r}` }, [
		f,
		E,
		le,
		b,
		r
	]), he = u.useMemo(() => ({
		...N ? {} : me,
		onKeyDown(t) {
			if (t.key === "Tab" && t.shiftKey && E && !f) {
				let n = gt(t.nativeEvent);
				if (n && !X(P.current, n)) return;
				ct(t);
				let r = Gt(Xt, t.nativeEvent);
				e.setOpen(!1, r);
				let i = C?.current ?? k;
				!r.isCanceled && ye(i) && i.focus();
			} else fe(t);
		},
		onPointerMove(e) {
			Hi(e) || (V.current = !0);
		}
	}), [
		me,
		fe,
		P,
		N,
		e,
		E,
		f,
		k,
		C
	]), q = u.useMemo(() => {
		function t(t) {
			e.setOpen(!0, Gt(Qt, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			p === "auto" && ut(e.nativeEvent) && (R.current = !f);
		}
		function r(e) {
			R.current = p, p === "auto" && dt(e.nativeEvent) && (R.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				V.current = !1;
				let i = n.key.startsWith("Arrow"), a = Ki(n.key, K(), d), o = Wi(n.key, r ? _ : v), s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (f && r && (!l || Ht(n.currentTarget))) return fe(n);
				if (r || h || !i) {
					if (s) {
						let e = Wi(n.key, K());
						B.current = l && e ? null : n.key;
					}
					l ? a && (ct(n), r ? (z.current = de(), H(n), f && P.current?.focus()) : t(n)) : o && (ae.current != null && (z.current = ae.current), ct(n), !r && h ? t(n) : fe(n), r && H(n));
				}
			},
			onFocus(t) {
				t.target === t.currentTarget && e.select("open") && !f && (z.current = -1, H(t));
			},
			onPointerDown: r,
			onPointerEnter: r,
			onMouseDown: n,
			onClick: n
		};
	}, [
		fe,
		p,
		de,
		l,
		H,
		e,
		h,
		_,
		v,
		K,
		d,
		ae,
		f,
		P
	]), ge = u.useMemo(() => ({
		...me,
		...q
	}), [me, q]);
	return u.useMemo(() => a ? {
		reference: ge,
		floating: he,
		item: pe,
		trigger: q
	} : {}, [
		a,
		ge,
		he,
		q,
		pe
	]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
function Yi(e, t) {
	let { listRef: n, elementsRef: r, activeIndex: i, onMatch: a, disabledIndices: o, onTyping: s, enabled: c = !0, resetMs: l = 750, selectedIndex: d = null } = t, f = M(s), p = e.useState("open"), m = qe(), h = u.useRef(""), g = u.useRef(d ?? i ?? -1), _ = u.useRef(null), v = M((e) => {
		function t(e) {
			return r?.current[e];
		}
		function s(e) {
			let n = t(e);
			return n && !Vn(n) || n?.matches(":disabled") ? !1 : o == null || !zn(de, e, o);
		}
		function c(e, t, n = 0) {
			if (e.length === 0) return -1;
			let r = (n % e.length + e.length) % e.length, i = t.toLowerCase();
			for (let t = 0; t < e.length; t += 1) {
				let n = (r + t) % e.length;
				if (e[n]?.toLowerCase().startsWith(i) && s(n)) return n;
			}
			return -1;
		}
		let u = n.current;
		if (h.current.length > 0 && e.key === " " && (ct(e), f?.(!0)), h.current.length > 0 && h.current[0] !== " " && c(u, h.current) === -1 && e.key !== " " && f?.(!1), u == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		p && e.key !== " " && (ct(e), f?.(!0));
		let v = h.current === "";
		v && (g.current = d ?? i ?? -1), u.every((e, t) => e && s(t) ? e[0]?.toLowerCase() !== e[1]?.toLowerCase() : !0) && h.current === e.key && (h.current = "", g.current = _.current), h.current += e.key, m.start(l, () => {
			h.current = "", g.current = _.current, f?.(!1);
		});
		let y = ((v ? d ?? i ?? -1 : g.current) ?? 0) + 1, b = c(u, h.current, y);
		b === -1 ? e.key !== " " && (h.current = "", f?.(!1)) : (a?.(b, e), _.current = b);
	}), y = M((t) => {
		let n = t.relatedTarget, r = e.select("domReferenceElement"), i = e.select("floatingElement");
		X(r, n) || X(i, n) || (m.clear(), h.current = "", g.current = _.current, f?.(!1));
	});
	O(() => {
		(p || d === null) && (m.clear(), _.current = null, h.current !== "" && (h.current = "", f?.(!1)));
	}, [
		p,
		d,
		m,
		f
	]);
	let b = u.useMemo(() => ({
		onKeyDown: v,
		onBlur: y
	}), [v, y]);
	return u.useMemo(() => c ? {
		reference: b,
		floating: b
	} : {}, [c, b]);
}
// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Xi(e, t, n) {
	let { reference: r, floating: i } = e, a = yn(t), o = bn(t), s = vn(o), c = hn(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = gn(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Zi(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = mn(t, e), p = Mn(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Nn(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Nn(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Qi = 50, $i = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Zi
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Xi(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Qi && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Xi(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, ea = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = mn(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = hn(r), _ = yn(o), v = hn(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [An(o)] : Sn(o)), x = p !== "none";
			!d && x && b.push(...kn(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = xn(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === yn(t) || T.every((e) => yn(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = yn(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, ta = /*#__PURE__*/ new Set(["left", "top"]);
async function na(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = hn(n), s = gn(n), c = yn(n) === "y", l = ta.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = mn(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var ra = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await na(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, ia = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = mn(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = yn(i), p = _n(f), m = u[p], h = u[f], g = (e, t) => pn(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, aa = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = mn(e, t), u = {
				x: n,
				y: r
			}, d = yn(i), f = _n(d), p = u[f], m = u[d], h = mn(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = ta.has(hn(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, oa = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = mn(e, t), c = await i.detectOverflow(t, s), l = hn(n), u = gn(n), d = yn(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = sn(p - c[m], g), y = sn(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * cn(c.left, c.right) : S = p - 2 * cn(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function sa(e) {
	let t = je(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = ye(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = ln(n) !== a || ln(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function ca(e) {
	return ve(e) ? e : e.contextElement;
}
function la(e) {
	let t = ca(e);
	if (!ye(t)) return dn(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = sa(t), o = (a ? ln(n.width) : n.width) / r, s = (a ? ln(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var ua = /*#__PURE__*/ dn(0);
function da(e) {
	let t = q(e);
	return !ke() || !t.visualViewport ? ua : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function fa(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === q(e);
}
function pa(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = ca(e), o = dn(1);
	t && (r ? ve(r) && (o = la(r)) : o = la(e));
	let s = fa(a, n, r) ? da(a) : dn(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = q(a), t = ve(r) ? q(r) : r, n = e, i = Ie(n);
		for (; i && t !== n;) {
			let e = la(i), t = i.getBoundingClientRect(), r = je(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = q(i), i = Ie(n);
		}
	}
	return Nn({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function ma(e, t) {
	let n = Me(e).scrollLeft;
	return t ? t.left + n : pa(ge(e)).left + n;
}
function ha(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - ma(e, n),
		y: n.top + t.scrollTop
	};
}
function ga(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = ge(r), s = t ? Ce(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = dn(1), u = dn(0), d = ye(r);
	if ((d || !a) && ((he(r) !== "body" || xe(o)) && (c = Me(r)), d)) {
		let e = pa(r);
		l = la(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? ha(o, c) : dn(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function _a(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function va(e) {
	let t = Me(e), n = e.ownerDocument.body, r = cn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = cn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + ma(e), o = -t.scrollTop;
	return je(n).direction === "rtl" && (a += cn(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var ya = 25;
function ba(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = q(e), a = ge(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !ke() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (ma(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= ya && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function xa(e, t) {
	let n = pa(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = la(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Sa(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = ba(e, n, t);
	else if (t === "document") r = va(ge(e));
	else if (ve(t)) r = xa(t, n);
	else {
		let n = da(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Nn(r);
}
function Ca(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Fe(e, [], !1).filter((e) => ve(e) && he(e) !== "body"), i = null, a = je(e).position === "fixed", o = a ? Ne(e) : e;
	for (; ve(o) && !Ae(o);) {
		let e = je(o), t = De(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Ne(o);
	}
	return t.set(e, r), r;
}
function wa(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? Ce(t) ? [] : Ca(t, this._c) : [].concat(n), r], o = Sa(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Sa(t, a[e], i);
		s = cn(n.top, s), c = sn(n.right, c), l = sn(n.bottom, l), u = cn(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Ta(e) {
	let { width: t, height: n } = sa(e);
	return {
		width: t,
		height: n
	};
}
function Ea(e, t, n) {
	let r = ye(t), i = ge(t), a = n === "fixed", o = pa(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = dn(0);
	if ((r || !a) && ((he(t) !== "body" || xe(i)) && (s = Me(t)), r)) {
		let e = pa(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = ma(i));
	let l = i && !r && !a ? ha(i, s) : dn(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Da(e) {
	return je(e).position === "static";
}
function Oa(e, t) {
	if (!ye(e) || je(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return ge(e) === n && (n = n.ownerDocument.body), n;
}
function ka(e, t) {
	let n = q(e);
	if (Ce(e)) return n;
	if (!ye(e)) {
		let t = Ne(e);
		for (; t && !Ae(t);) {
			if (ve(t) && !Da(t)) return t;
			t = Ne(t);
		}
		return n;
	}
	let r = Oa(e, t);
	for (; r && Se(r) && Da(r);) r = Oa(r, t);
	return r && Ae(r) && Da(r) && !De(r) ? n : r || Oe(e) || n;
}
var Aa = async function(e) {
	let t = this.getOffsetParent || ka, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Ea(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function ja(e) {
	return je(e).direction === "rtl";
}
var Ma = {
	convertOffsetParentRelativeRectToViewportRelativeRect: ga,
	getDocumentElement: ge,
	getClippingRect: wa,
	getOffsetParent: ka,
	getElementRects: Aa,
	getClientRects: _a,
	getDimensions: Ta,
	getScale: la,
	isElement: ve,
	isRTL: ja
};
function Na(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Pa(e, t, n) {
	let r = null, i, a = ge(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = un(d), h = un(a.clientWidth - (u + f)), g = un(a.clientHeight - (d + p)), _ = un(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: cn(0, sn(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Na(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = q(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function Fa(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = ca(e), u = i || a ? [...l ? Fe(l) : [], ...t ? Fe(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Pa(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? pa(e) : null;
	c && g();
	function g() {
		let t = pa(e);
		h && !Na(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Ia = ra, La = ia, Ra = ea, za = oa, Ba = aa, Va = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Ma,
		...i.platform,
		_c: r
	};
	return $i(e, t, {
		...i,
		platform: a
	});
}, Ha = typeof document < "u" ? u.useLayoutEffect : function() {};
function Ua(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Ua(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Ua(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function Wa(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ga(e, t) {
	let n = Wa(e);
	return Math.round(t * n) / n;
}
function Ka(e) {
	let t = u.useRef(e);
	return Ha(() => {
		t.current = e;
	}), t;
}
function qa(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [d, f] = u.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [p, m] = u.useState(r);
	Ua(p, r) || m(r);
	let [h, g] = u.useState(null), [_, v] = u.useState(null), y = u.useCallback((e) => {
		e !== w.current && (w.current = e, g(e));
	}, []), b = u.useCallback((e) => {
		e !== T.current && (T.current = e, v(e));
	}, []), x = a || h, C = o || _, w = u.useRef(null), T = u.useRef(null), E = u.useRef(d), D = c != null, O = Ka(c), k = Ka(i), A = Ka(l), j = u.useCallback(() => {
		if (!w.current || !T.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: p
		};
		k.current && (e.platform = k.current), Va(w.current, T.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !Ua(E.current, t) && (E.current = t, S.flushSync(() => {
				f(t);
			}));
		});
	}, [
		p,
		t,
		n,
		k,
		A
	]);
	Ha(() => {
		l === !1 && E.current.isPositioned && (E.current.isPositioned = !1, f((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let M = u.useRef(!1);
	Ha(() => (M.current = !0, () => {
		M.current = !1;
	}), []), Ha(() => {
		if (x && (w.current = x), C && (T.current = C), x && C) {
			if (O.current) return O.current(x, C, j);
			j();
		}
	}, [
		x,
		C,
		j,
		O,
		D
	]);
	let N = u.useMemo(() => ({
		reference: w,
		floating: T,
		setReference: y,
		setFloating: b
	}), [y, b]), P = u.useMemo(() => ({
		reference: x,
		floating: C
	}), [x, C]), F = u.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!P.floating) return e;
		let t = Ga(P.floating, d.x), r = Ga(P.floating, d.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...Wa(P.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		s,
		P.floating,
		d.x,
		d.y
	]);
	return u.useMemo(() => ({
		...d,
		update: j,
		refs: N,
		elements: P,
		floatingStyles: F
	}), [
		d,
		j,
		N,
		P,
		F
	]);
}
var Ja = (e, t) => {
	let n = Ia(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Ya = (e, t) => {
	let n = La(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Xa = (e, t) => ({
	fn: Ba(e).fn,
	options: [e, t]
}), Za = (e, t) => {
	let n = Ra(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Qa = (e, t) => {
	let n = za(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, $a = /*#__PURE__*/ u.createContext(void 0), eo = /*#__PURE__*/ u.createContext(void 0);
function to() {
	let e = u.useContext($a);
	if (e === void 0) throw Error(R(60));
	return e;
}
function no() {
	let e = u.useContext(eo);
	if (e === void 0) throw Error(R(61));
	return e;
}
// node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var ro = "data-valid", io = "data-invalid", ao = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valid: null,
	valueMissing: !1
}, oo = {
	disabled: !1,
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, so = { valid(e) {
	return e === null ? null : e ? { [ro]: "" } : { [io]: "" };
} }, co = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: ao,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: K,
	disabled: void 0,
	setTouched: K,
	setDirty: K,
	setFilled: K,
	setFocused: K,
	focusOwnerRef: { current: void 0 },
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: oo,
	registerFieldControl: K,
	validation: {
		getValidationProps: (e, t = fe) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: K,
		getInputControl: () => null,
		commit: async () => {},
		change: K
	}
}, lo = /*#__PURE__*/ u.createContext(co);
function uo(e = !0) {
	let t = u.useContext(lo);
	if (t.setValidityData === K && !e) throw Error(R(28));
	return t;
}
// node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function fo(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = uo(), s = h(() => Symbol());
	O(() => {
		let c = s.current;
		i ? o(c, {
			controlRef: e,
			getValue: r,
			id: t,
			name: a,
			value: n
		}) : o(c, void 0);
	}, [
		e,
		i,
		r,
		t,
		a,
		o,
		s,
		n
	]), O(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// node_modules/@base-ui/react/internals/useBaseUiId.mjs
function po(e) {
	return kr(e, "base-ui");
}
// node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var mo = /*#__PURE__*/ u.createContext({
	controlId: void 0,
	registerControlId: K,
	resetControlId: K,
	labelId: void 0,
	setLabelId: K,
	messageIds: [],
	setMessageIds: K,
	getDescriptionProps: (e) => e
});
function ho() {
	return u.useContext(mo);
}
// node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function go(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = ho(), o = po(), s = h(() => Symbol()), c = u.useRef(!1), l = u.useRef(!1), d = M(() => {
		c.current && i !== K && (c.current = !1, i(s.current, void 0));
	});
	return O(() => {
		if (!n || i === K) {
			d();
			return;
		}
		let e;
		if (t !== void 0) l.current = !0, e = t;
		else if (l.current) e = o;
		else {
			a();
			return;
		}
		e === void 0 ? d() : (c.current = !0, i(s.current, e));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		d
	]), O(() => d, [d]), (n ? r : void 0) ?? t ?? o;
}
// node_modules/@base-ui/utils/areArraysEqual.mjs
function _o(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// node_modules/@base-ui/react/internals/itemEquality.mjs
var vo = (e, t) => Object.is(e, t);
function yo(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function bo(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !_o(e, t, (e, t) => yo(e, t, n)) : e !== t;
}
function xo(e, t, n) {
	return e ? e.some((e) => e !== void 0 && yo(t, e, n)) : !1;
}
function So(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && yo(e, t, n)) : -1;
}
function Co(e, t) {
	if (t !== vo) return (n) => xo(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function wo(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(Co(t, n)) : So(e, t, n);
	return i === -1 ? null : i;
}
function To(e, t, n, r, i, a) {
	return xo(r, t, i) ? a != null && e > a && xo(r, n[a], i) ? a : e : e === a ? wo(n, r, i, !0) : a;
}
function Eo(e, t, n) {
	return e.filter((e) => !yo(t, e, n));
}
// node_modules/@base-ui/react/internals/serializeValue.mjs
function Do(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function Oo(e) {
	return typeof e == "object" && !!e && Array.isArray(e.items);
}
function ko(e) {
	return Oo(e?.[0]);
}
function Ao(e) {
	return ko(e) ? e.flatMap((e) => e.items) : e;
}
function jo(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (ko(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function Mo(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return Do(e);
}
function No(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? Do(e.value) : Do(e);
}
function Po(e, t, n) {
	function r() {
		return Mo(e, n);
	}
	if (n && e != null) return n(e);
	if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
	if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? r();
	if (Array.isArray(t)) {
		let n = Ao(t);
		if (typeof e != "object" || !e) {
			let t = n.find((t) => t.value === e);
			return t && t.label != null ? t.label : r();
		}
		if ("value" in e) {
			let t = n.find((t) => t && t.value === e.value);
			if (t && t.label != null) return t.label;
		}
	}
	return r();
}
function Fo(e, t, n) {
	return e.reduce((e, r, i) => (i > 0 && e.push(", "), e.push(/*#__PURE__*/ (0, C.jsx)(u.Fragment, { children: Po(r, t, n) }, i)), e), []);
}
// node_modules/@base-ui/react/select/store.mjs
var Io = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	modal: (e) => e.modal,
	multiple: (e) => e.multiple,
	disabled: (e) => e.disabled,
	readOnly: (e) => e.readOnly,
	required: (e) => e.required,
	highlightItemOnHover: (e) => e.highlightItemOnHover,
	items: (e) => e.items,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	value: (e) => e.value,
	hasSelectedValue: (e) => {
		let { value: t, multiple: n, itemToStringValue: r } = e;
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : No(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? jo(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMount: (e) => e.forceMount,
	transitionStatus: (e) => e.transitionStatus,
	openMethod: (e) => e.openMethod,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.value;
		return e.multiple ? Array.isArray(r) && r.some((e) => yo(t, e, n)) : yo(t, r, n);
	},
	isSelectedByFocus: (e, t) => e.selectedIndex === t,
	popupProps: (e) => e.popupProps,
	triggerProps: (e) => e.triggerProps,
	itemRoot: (e) => e.itemRoot,
	triggerElement: (e) => e.triggerElement,
	positionerElement: (e) => e.positionerElement,
	listElement: (e) => e.listElement,
	popupSide: (e) => e.popupSide,
	scrollUpArrowVisible: (e) => e.scrollUpArrowVisible,
	scrollDownArrowVisible: (e) => e.scrollDownArrowVisible,
	hasScrollArrows: (e) => e.hasScrollArrows
}, Lo = /*#__PURE__*/ u.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: K,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
function Ro() {
	return u.useContext(Lo);
}
// node_modules/@base-ui/react/internals/useValueChanged.mjs
function zo(e, t) {
	let n = u.useRef(e), r = M(t);
	O(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
// node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function Bo(e) {
	let t = u.useRef(""), n = u.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: u.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
function Vo(e, t) {
	let { onClick: n, onPointerDown: r } = Bo(M((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (et ? "touch" : ""));
	}));
	return u.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function Ho(e) {
	let [t, n] = u.useState(null), r = Vo(e, n);
	return zo(e, (t) => {
		t && !e && n(null);
	}), u.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/@base-ui/utils/clamp.mjs
function Uo(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function Wo(e, t) {
	return Math.max(0, e - t);
}
function Go(e, t) {
	if (t <= 0) return 0;
	let n = Uo(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// node_modules/@base-ui/react/select/root/SelectRoot.mjs
function Ko(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: c, form: l, autoComplete: d, disabled: m = !1, readOnly: _ = !1, required: v = !1, modal: y = !0, actionsRef: b, inputRef: x, onOpenChangeComplete: S, items: k, multiple: A = !1, itemToStringLabel: j, itemToStringValue: N, isItemEqualToValue: P = vo, highlightItemOnHover: I = !0, children: L } = e, { clearErrors: R } = Ro(), { setDirty: z, setTouched: B, setFocused: V, validityData: H, setFilled: ee, name: te, disabled: U, validation: W, validationMode: ne } = uo(), re = go({ id: t }), ie = U || m, ae = te ?? c, [G, oe] = D({
		controlled: n,
		default: A ? r ?? de : r,
		name: "Select",
		state: "value"
	}), [se, ce] = D({
		controlled: a,
		default: o,
		name: "Select",
		state: "open"
	}), le = u.useRef([]), ue = u.useRef([]), me = u.useRef(null), he = u.useRef(null), q = u.useRef(0), ge = u.useRef(null), _e = u.useRef([]), ve = u.useRef(!1), ye = u.useRef(null), be = u.useRef(null), xe = u.useRef({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), Se = u.useRef(!1), Ce = u.useRef(G), { openMethod: we, triggerProps: Te } = Ho(se), J = h(() => new pe({
		id: re,
		labelId: void 0,
		modal: y,
		multiple: A,
		disabled: ie,
		readOnly: _,
		required: v,
		highlightItemOnHover: I,
		itemToStringLabel: j,
		itemToStringValue: N,
		isItemEqualToValue: P,
		value: G,
		open: se,
		mounted: se,
		transitionStatus: void 0,
		items: k,
		forceMount: !1,
		openMethod: null,
		activeIndex: null,
		selectedIndex: null,
		popupProps: fe,
		triggerProps: fe,
		itemRoot: {
			props: fe,
			multiple: A,
			disabled: ie,
			readOnly: _,
			isItemEqualToValue: P
		},
		triggerElement: null,
		positionerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1
	}, {
		setValue: K,
		setOpen: K,
		handleScrollArrowVisibility: K,
		onOpenChangeComplete: K,
		listRef: le,
		popupRef: me,
		scrollHandlerRef: he,
		scrollArrowsMountedCountRef: q,
		valueRef: ge,
		valuesRef: _e,
		labelsRef: ue,
		typingRef: ve,
		selectionRef: xe,
		firstItemTextRef: ye,
		selectedItemTextRef: be,
		alignItemWithTriggerActiveRef: Se,
		initialValueRef: Ce
	}, Io)).current, [Ee, De] = u.useState(!1), { mounted: Oe, transitionStatus: ke, forceUnmount: Ae } = Fi({
		open: se,
		ref: me,
		preventUnmountOnClose: Ee,
		setPreventUnmountOnClose: De,
		onUnmount() {
			J.update({
				activeIndex: null,
				openMethod: null,
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			}), S?.(!1);
		}
	}), je = J.useState("activeIndex"), Me = J.useState("selectedIndex"), Ne = J.useState("triggerElement"), Pe = J.useState("positionerElement"), Fe = T(we), Ie = we ?? Fe, Le = u.useMemo(() => A ? "" : No(G, N), [
		A,
		G,
		N
	]), Re = u.useMemo(() => A && Array.isArray(G) ? G.map((e) => No(e, N)) : No(G, N), [
		A,
		G,
		N
	]);
	fo(F(Ne), re, G, M(() => Re), !ie, c);
	let Y = A ? Array.isArray(G) && G.length > 0 : G != null && Le !== "";
	O(() => {
		ee(Y);
	}, [Y, ee]), O(function() {
		let e = wo(_e.current, G, P, A);
		e === null && (be.current = null), se || J.set("selectedIndex", e);
	}, [
		A,
		se,
		G,
		P,
		J
	]), zo(G, () => {
		R(ae), z(bo(G, H.initialValue, P)), W.change(G);
	});
	let ze = M((e, t) => {
		let n = t, r = Li(n);
		s?.(e, n), t.isCanceled || (e || De(r()), ce(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (B(!0), V(!1), ne === "onBlur" && W.commit(G)));
	});
	u.useImperativeHandle(b, () => ({
		unmount: Ae,
		close: () => {
			J.state.open && ze(!1, Gt(rn));
		}
	}), [
		Ae,
		ze,
		J
	]);
	let Be = M((e, t) => {
		i?.(e, t), t.isCanceled || oe(e);
	}), Ve = M((e) => {
		let t = Wo(e.scrollHeight, e.clientHeight), n = Go(e.scrollTop, t), r = n > 0, i = n < t;
		J.set("scrollUpArrowVisible", r), J.set("scrollDownArrowVisible", i);
	}), He = Vi({
		open: se,
		onOpenChange: ze,
		elements: {
			reference: Ne,
			floating: Pe
		}
	}), Ue = Ti(He, {
		enabled: !ie,
		event: "mousedown"
	}), We = Oi(He), Ge = Ji(He, {
		enabled: !ie,
		listRef: le,
		activeIndex: je,
		selectedIndex: Me,
		disabledIndices: de,
		onNavigate(e) {
			(e !== null || se) && J.set("activeIndex", e);
		},
		focusItemOnHover: I
	}), Ke = Yi(He, {
		enabled: !ie && (se || !_ && !A),
		listRef: ue,
		activeIndex: je,
		selectedIndex: Me,
		disabledIndices: (e) => E(le.current[e]),
		onMatch(e) {
			se ? J.set("activeIndex", e) : Be(_e.current[e], Gt(Kt));
		},
		onTyping(e) {
			ve.current = e;
		}
	}), qe = u.useMemo(() => Ir(Ke.reference, Ge.reference, We.reference, Ue.reference, Te), [
		Ue.reference,
		Ke.reference,
		Ge.reference,
		We.reference,
		Te
	]), Je = u.useMemo(() => Ir(Ii, Ke.floating, Ge.floating, We.floating), [
		Ke.floating,
		Ge.floating,
		We.floating
	]), Ye = Ge.item ?? fe, Xe = u.useMemo(() => ({
		props: Ye,
		multiple: A,
		disabled: ie,
		readOnly: _,
		isItemEqualToValue: P
	}), [
		Ye,
		A,
		ie,
		_,
		P
	]);
	J.useContextCallback("setValue", Be), J.useContextCallback("setOpen", ze), J.useContextCallback("handleScrollArrowVisibility", Ve), J.useContextCallback("onOpenChangeComplete", S), w(() => {
		J.update({
			popupProps: Je,
			triggerProps: qe,
			itemRoot: Xe
		});
	}), J.useSyncedValues({
		id: re,
		modal: y,
		multiple: A,
		disabled: ie,
		readOnly: _,
		required: v,
		highlightItemOnHover: I,
		value: G,
		open: se,
		mounted: Oe,
		transitionStatus: ke,
		popupProps: Je,
		triggerProps: qe,
		itemRoot: Xe,
		items: k,
		itemToStringLabel: j,
		itemToStringValue: N,
		isItemEqualToValue: P,
		openMethod: Ie
	});
	let Ze = g(x, W.inputRef), Qe = A ? void 0 : ae, $e = u.useMemo(() => !A || !Array.isArray(G) || !ae ? null : G.map((e) => {
		let t = No(e, N);
		return /*#__PURE__*/ (0, C.jsx)("input", {
			type: "hidden",
			form: l,
			name: ae,
			value: t,
			disabled: ie
		}, t);
	}), [
		A,
		G,
		l,
		ae,
		N,
		ie
	]);
	return /*#__PURE__*/ (0, C.jsxs)($a.Provider, {
		value: J,
		children: [
			/*#__PURE__*/ (0, C.jsx)(eo.Provider, {
				value: He,
				children: L
			}),
			/*#__PURE__*/ (0, C.jsx)("input", {
				...W.getValidationProps(ie, {
					onFocus() {
						J.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || ie || _) return;
						let t = e.currentTarget.value, n = Gt(Kt, e.nativeEvent);
						function r() {
							if (A) return;
							let e = t.toLowerCase(), r = _e.current.findIndex((t) => No(t, N).toLowerCase() === e || Mo(t, j).toLowerCase() === e);
							r === -1 && (r = _e.current.findIndex((t, n) => {
								let r = ue.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = _e.current[r];
							i != null && Be(i, n);
						}
						J.set("forceMount", !0), queueMicrotask(r);
					}
				}),
				id: re && Qe == null ? `${re}-hidden-input` : void 0,
				form: l,
				name: Qe,
				autoComplete: d,
				value: Le,
				disabled: ie,
				required: v && !(A && Y),
				readOnly: _,
				ref: Ze,
				style: ae ? p : f,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			$e
		]
	});
}
// node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function qo(e, t) {
	return e ?? t;
}
// node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function Jo(e, t, n) {
	let { setFocused: r, focusOwnerRef: i } = uo(), a = M((t) => {
		(t ? !e : i.current === a) && (i.current = t && a, n?.(t), r(t));
	});
	return O(() => {
		let e = t.current;
		return e?.getRootNode()?.activeElement === e && a(!0), () => a(!1);
	}, [
		e,
		t,
		a
	]), a;
}
// node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var Yo = 5;
function Xo(e, t) {
	let n = Zo(t);
	return e.clientX >= n.left - Yo && e.clientX <= n.right + Yo && e.clientY >= n.top - Yo && e.clientY <= n.bottom + Yo;
}
function Zo(e) {
	let t = e.getBoundingClientRect(), n = q(e);
	if (st) return t;
	let r = n.getComputedStyle(e, "::before"), i = n.getComputedStyle(e, "::after");
	if (r.content === "none" && i.content === "none") return t;
	let a = parseFloat(r.width) || 0, o = parseFloat(r.height) || 0, s = parseFloat(i.width) || 0, c = parseFloat(i.height) || 0, l = Math.max(t.width, a, s), u = Math.max(t.height, o, c), d = l - t.width, f = u - t.height;
	return {
		left: t.left - d / 2,
		right: t.right + d / 2,
		top: t.top - f / 2,
		bottom: t.bottom + f / 2
	};
}
// node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
var Qo = /*#__PURE__*/ u.createContext(void 0);
function $o(e = !1) {
	let t = u.useContext(Qo);
	if (t === void 0 && !e) throw Error(R(16));
	return t;
}
// node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function es(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, o = r && t !== !1, s = r && t === !1;
	return { props: u.useMemo(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && e.preventDefault();
		} };
		return r || (e.tabIndex = i, !a && n && (e.tabIndex = t ? i : -1)), (a && (t || o) || !a && n) && (e["aria-disabled"] = n), a && (!t || s) && (e.disabled = n), e;
	}, [
		r,
		n,
		t,
		o,
		s,
		a,
		i
	]) };
}
// node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function ts(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (q(e)).PointerEvent("click", {
		bubbles: !0,
		cancelable: !0,
		composed: !0,
		detail: n,
		pointerType: r,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		altKey: t.altKey,
		metaKey: t.metaKey
	}));
}
// node_modules/@base-ui/react/internals/use-button/useButton.mjs
function ns(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = u.useRef(null), s = $o(!0), c = a ?? s !== void 0, { props: l } = es({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), d = u.useCallback(() => {
		let e = o.current;
		rs(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return O(d, [d]), {
		getButtonProps: u.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return Ir({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (Kr(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = rs(r), s = !i && is(r), l = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && c && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), ts(r, e));
					} else !l || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), ts(r, e)));
				},
				onKeyUp(e) {
					t || (Kr(e), a?.(e), e.target === e.currentTarget && i && c && rs(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), ts(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, l, u);
		}, [
			t,
			l,
			c,
			i
		]),
		buttonRef: M((e) => {
			o.current = e, d();
		})
	};
}
function rs(e) {
	return ye(e) && e.tagName === "BUTTON";
}
function is(e) {
	return ye(e) && e.tagName === "A" && !!e.href;
}
var as = "data-popup-side", os = 400, ss = {
	...Rt,
	...so,
	popupSide: (e) => e ? { [as]: e } : null,
	value: () => null
}, cs = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, validationMode: d, validation: f, state: p, disabled: m } = uo(), { labelId: h } = ho(), g = to(), _ = g.useState("readOnly"), v = g.useState("required"), y = g.useState("disabled"), b = m || y || a, x = g.useState("open"), S = g.useState("mounted"), C = g.useState("value"), w = g.useState("triggerProps"), T = g.useState("positionerElement"), E = g.useState("listElement"), D = g.useState("popupSide"), O = g.useState("id"), k = g.useState("labelId"), A = g.useState("hasSelectedValue"), j = S && T ? D : null, M = i ?? O, N = qo(h, k);
	go({ id: i });
	let P = F(T), I = u.useRef(null), L = Jo(b, I), { getButtonProps: R, buttonRef: z } = ns({
		disabled: b,
		native: o
	}), B = g.useStateSetter("triggerElement"), V = qe(), H = qe(), ee = qe();
	u.useEffect(() => {
		if (x) return ee.start(os, () => {
			g.context.selectionRef.current.allowUnselectedMouseUp = !0, g.context.selectionRef.current.allowSelectedMouseUp = !0;
		}), () => {
			ee.clear();
		};
		g.context.selectionRef.current = {
			allowSelectedMouseUp: !1,
			allowUnselectedMouseUp: !1,
			dragY: 0
		}, H.clear();
	}, [
		x,
		g,
		H,
		ee
	]);
	let te = Ir(w, {
		id: M,
		role: "combobox",
		"aria-expanded": x,
		"aria-haspopup": "listbox",
		"aria-controls": x ? E?.id ?? Wt(T)?.id : void 0,
		"aria-labelledby": N,
		"aria-readonly": _ || void 0,
		"aria-required": v || void 0,
		tabIndex: b ? -1 : 0,
		onFocus(e) {
			L(!0), x && g.context.alignItemWithTriggerActiveRef.current && g.context.setOpen(!1, Gt(Kt, e.nativeEvent)), V.start(0, () => {
				g.set("forceMount", !0);
			});
		},
		onBlur(e) {
			X(T, e.relatedTarget) || (l(!0), L(!1), d === "onBlur" && f.commit(C));
		},
		onMouseDown(e) {
			if (x) return;
			let t = Re(e.currentTarget);
			function n(e) {
				if (!I.current) return;
				let t = e.target;
				X(I.current, t) || X(P.current, t) || Xo(e, I.current) || g.context.setOpen(!1, Gt($t, e));
			}
			H.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, c, R), U = f.getValidationProps(b, te);
	U.role = "combobox";
	let W = {
		...p,
		open: x,
		disabled: b,
		value: C,
		readOnly: _,
		popupSide: j,
		placeholder: !A
	};
	return Yr("button", e, {
		ref: [
			t,
			I,
			z,
			B
		],
		state: W,
		stateAttributesMapping: ss,
		props: U
	});
}), ls = { value: () => null }, us = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { className: n, render: r, children: i, placeholder: a, style: o, ...s } = e, c = to(), l = c.useState("value"), u = c.useState("items"), d = c.useState("itemToStringLabel"), f = c.useState("hasSelectedValue"), p = !f && a != null && i == null, m = c.useState("hasNullItemLabel", p), h = {
		value: l,
		placeholder: !f
	}, g = null;
	return g = typeof i == "function" ? i(l) : i ?? (p && !m ? a : Array.isArray(l) ? Fo(l, u, d) : Po(l, u, d)), Yr("span", e, {
		state: h,
		ref: [t, c.context.valueRef],
		props: [{ children: g }, s],
		stateAttributesMapping: ls
	});
}), ds = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return Yr("span", e, {
		state: { open: to().useState("open") },
		ref: t,
		props: [{
			"aria-hidden": !0,
			children: "▼"
		}, a],
		stateAttributesMapping: Lt
	});
}), fs = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let n = to(), r = n.useState("mounted"), i = n.useState("forceMount");
	return r || i ? /*#__PURE__*/ (0, C.jsx)(li, {
		ref: t,
		...e
	}) : null;
});
// node_modules/@base-ui/utils/inertValue.mjs
function ps(e) {
	return W(19) ? e : e ? "true" : void 0;
}
// node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var ms = /*#__PURE__*/ u.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
function hs() {
	return u.useContext(ms);
}
// node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function gs(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = M(i), [, o] = u.useState(0), s = h(vs).current, c = h(_s).current, l = u.useRef(0), d = u.useRef(!0), f = u.useRef(null), p = u.useRef(null), m = M(() => {
		d.current || (d.current = !0, o((e) => e + 1));
	}), g = M((e, t) => {
		c.set(e, t), m();
	}), _ = M((e) => {
		c.delete(e), m();
	}), v = M((e) => {
		let t = /* @__PURE__ */ new Map();
		return n.current.length = 0, r && (r.current.length = 0), e.forEach((e) => {
			t.set(e.element, {
				...e.registration.metadata ?? {},
				index: e.index
			}), n.current[e.index] = e.element, r && (r.current[e.index] = e.registration.label === void 0 ? e.registration.textRef?.current?.textContent ?? e.element.textContent : e.registration.label);
		}), l.current = n.current.length, t;
	});
	function y(e) {
		if (p.current?.disconnect(), p.current = null, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((n) => {
			if (!xs(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && Ss(r, n) > 0) {
					t.disconnect(), m();
					return;
				}
				r = n;
			}
		});
		p.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = bs(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let b = M(() => {
		let [e, t] = ys(c), n = v(e), r = f.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		y(t), f.current = e, d.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	O(() => (!d.current && f.current && v(f.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		v
	]), O(() => {
		d.current && b();
	}), O(() => () => {
		p.current?.disconnect(), d.current = !0;
	}, []);
	let x = M((e) => (s.add(e), () => {
		s.delete(e);
	})), S = u.useMemo(() => ({
		register: g,
		unregister: _,
		subscribeMapChange: x,
		nextIndexRef: l
	}), [
		g,
		_,
		x,
		l
	]);
	return /*#__PURE__*/ (0, C.jsx)(ms.Provider, {
		value: S,
		children: t
	});
}
function _s() {
	return /* @__PURE__ */ new Map();
}
function vs() {
	return /* @__PURE__ */ new Set();
}
function ys(e) {
	let t = /* @__PURE__ */ new Set(), n = [], r = [];
	e.forEach((e, i) => {
		if (!i.isConnected) return;
		let a = e.index, o = {
			index: a ?? -1,
			element: i,
			registration: e
		};
		a === null ? r.push(o) : a >= 0 && (t.add(a), n.push(o));
	});
	let i = 0;
	return r.sort((e, t) => Ss(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function bs(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function xs(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function Ss(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function Cs(e) {
	let { nodeId: t, externalTree: n, rootContext: r } = e, i = r.useState("referenceElement"), a = r.useState("floatingElement"), o = r.useState("domReferenceElement"), s = r.useState("open"), c = r.useState("floatingId"), [l, d] = u.useState(null), f = u.useRef(null), p = mi(n), m = u.useMemo(() => ({
		reference: i,
		floating: a,
		domReference: o
	}), [
		i,
		a,
		o
	]), h = qa({
		...e,
		elements: {
			...m,
			...l && { reference: l }
		}
	}), g = u.useCallback((e) => {
		let t = ve(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		d(t), h.refs.setReference(t);
	}, [h.refs]), _ = u.useMemo(() => ({
		...h.refs,
		setPositionReference: g,
		domReference: f
	}), [h.refs, g]), v = u.useMemo(() => ({
		...h.elements,
		domReference: o
	}), [h.elements, o]), y = u.useMemo(() => ({
		...h,
		dataRef: r.context.dataRef,
		open: s,
		onOpenChange: r.setOpen,
		events: r.context.events,
		floatingId: c,
		refs: _,
		elements: v,
		nodeId: t,
		rootStore: r
	}), [
		h,
		_,
		v,
		t,
		r,
		s,
		c
	]);
	return O(() => {
		o && (f.current = o);
	}, [o]), O(() => {
		r.context.dataRef.current.floatingContext = y;
		let e = p?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = y);
	}), u.useMemo(() => ({
		...h,
		context: y,
		refs: _,
		elements: v,
		rootStore: r
	}), [
		h,
		_,
		v,
		y,
		r
	]);
}
// node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
var ws = /*#__PURE__*/ u.createContext(void 0);
function Ts() {
	return u.useContext(ws)?.direction ?? "ltr";
}
// node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var Es = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = mn(e, t) || {};
		if (l == null) return {};
		let d = Mn(u), f = {
			x: n,
			y: r
		}, p = bn(i), m = vn(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = s.floating[y] || a.floating[m], C = b / 2 - x / 2, w = S / 2 - h[m] / 2 - 1, T = Math.min(d[_], w), E = Math.min(d[v], w), D = T, O = S - h[m] - E, k = S / 2 - h[m] / 2 + C, A = pn(D, k, O), j = !c.arrow && gn(i) != null && k !== A && a.reference[m] / 2 - (k < D ? T : E) - h[m] / 2 < 0, M = j ? k < D ? k - D : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), Ds = (e, t) => {
	let { name: n, fn: r } = Es(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, Os = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, ks = {
	sideX: "left",
	sideY: "top"
}, As = "--available-width", js = "--available-height", Ms = "--anchor-width", Ns = "--anchor-height", Ps = "--transform-origin", Fs = As, Is = js;
function Ls(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function Rs(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: Ls(t, hn(i), n),
		align: gn(i) || "center",
		anchor: {
			width: r.reference.width,
			height: r.reference.height
		},
		positioner: {
			width: r.floating.width,
			height: r.floating.height
		}
	};
}
function zs(e) {
	return Bs(e, Cs);
}
function Bs(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, collisionBoundary: c, collisionPadding: l = 5, sticky: d = !1, arrowPadding: f = 5, disableAnchorTracking: p = !1, inline: m, keepMounted: h = !1, floatingRootContext: g, mounted: _, collisionAvoidance: v, shift: y, nodeId: b, adaptiveOrigin: x, lazyFlip: S = !1, externalTree: C } = e, w = v.side || "flip", T = v.align || "flip", E = v.fallbackAxisSide || "end", D = y?.crossAxis ?? !1, k = y?.rootBoundary, A = typeof n == "function" ? n : void 0, j = M(A), N = A ? j : n, P = F(n), I = F(_), L = Ts() === "rtl", [R, z] = u.useState(null);
	!_ && R !== null && z(null);
	let B = S === "placement", V = R ? hn(R) : null, H = R && B ? gn(R) || "center" : null, ee = V || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": L ? "left" : "right",
		"inline-start": L ? "right" : "left"
	}[i], te = H || o, U = te === "center" ? ee : `${ee}-${te}`, W = l;
	typeof W == "number" ? W = {
		top: W,
		right: W,
		bottom: W,
		left: W
	} : W &&= {
		top: W.top || 0,
		right: W.right || 0,
		bottom: W.bottom || 0,
		left: W.left || 0
	};
	let ne = +(i === "bottom"), re = +(i === "top"), ie = +(i === "right"), ae = +(i === "left"), G = {
		boundary: c === "clipping-ancestors" ? "clippingAncestors" : c,
		padding: W
	}, oe = u.useRef(null), se = F(a), ce = F(s), le = typeof a == "function" ? 0 : a, ue = typeof s == "function" ? 0 : s, K = [];
	m && K.push(m), K.push(Ja((e) => {
		let t = Rs(e, i, L), n = typeof se.current == "function" ? se.current(t) : se.current, r = typeof ce.current == "function" ? ce.current(t) : ce.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		le,
		ue,
		L,
		i
	]));
	let de = T === "none" && w !== "shift", fe = !de && (d || D || w === "shift"), pe = w === "none" ? null : Za({
		...G,
		padding: {
			top: W.top + 1 + ne,
			right: W.right + 1 + ae,
			bottom: W.bottom + 1 + re,
			left: W.left + 1 + ie
		},
		mainAxis: !D && w === "flip",
		crossAxis: T === "flip" && "alignment",
		fallbackAxisSideDirection: E
	}), me = de ? null : Ya({
		...G,
		rootBoundary: k,
		mainAxis: T !== "none",
		crossAxis: fe,
		limiter: d || D ? void 0 : Xa((e) => {
			if (!oe.current) return {};
			let { width: t, height: n } = oe.current.getBoundingClientRect(), r = yn(hn(e.placement)), i = r === "y" ? t : n, a = r === "y" ? W.left + W.right : W.top + W.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		G,
		d,
		D,
		k,
		W,
		T
	]);
	w === "shift" || T === "shift" || te === "center" ? K.push(me, pe) : K.push(pe, me), K.push(Qa({
		...G,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!I.current) return;
			let i = e.style;
			i.setProperty(Fs, `${t}px`), i.setProperty(Is, `${n}px`);
			let a = q(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(Ms, `${u}px`), i.setProperty(Ns, `${d}px`);
		}
	}), Ds((e) => ({
		element: oe.current || Re(e.elements.floating).createElement("div"),
		padding: oe.current ? f : 0
	}), [f]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = hn(r), u = gn(r), d = yn(l) === "y", f = oe.current, p = typeof a == "function" ? a(Rs(e, i, L)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return fe && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(Ps, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, Os, x), O(() => {
		!_ && g && g.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [_, g]);
	let he = u.useMemo(() => ({
		ancestorScroll: !p,
		elementResize: !p && typeof ResizeObserver < "u",
		layoutShift: !p && typeof IntersectionObserver < "u"
	}), [p]), { refs: ge, elements: _e, x: ve, y: ye, middlewareData: be, update: xe, placement: Se, context: Ce, isPositioned: we, floatingStyles: Te } = t({
		rootContext: g,
		open: h ? _ : void 0,
		placement: U,
		middleware: K,
		strategy: r,
		whileElementsMounted: h ? void 0 : (...e) => Fa(...e, he),
		nodeId: b,
		externalTree: C
	}), { sideX: J, sideY: Ee } = be.adaptiveOrigin || ks, De = we ? r : "fixed", Oe = u.useMemo(() => {
		let e;
		return e = we ? x ? {
			position: De,
			[J]: ve,
			[Ee]: ye
		} : {
			...Te,
			position: De
		} : {
			position: De,
			top: 0,
			left: 0
		}, e[Fs] = "100vw", e[Is] = "100vh", we || (e.opacity = 0), e;
	}, [
		x,
		De,
		J,
		ve,
		Ee,
		ye,
		Te,
		we
	]), ke = u.useRef(null);
	O(() => {
		if (!_) return;
		let e = P.current, t = typeof e == "function" ? e() : e, n = (Vs(t) ? t.current : t) || null;
		n !== ke.current && (ge.setPositionReference(n), ke.current = n);
	}, [
		_,
		ge,
		N,
		P
	]), u.useEffect(() => {
		if (!_) return;
		let e = P.current;
		typeof e != "function" && Vs(e) && e.current !== ke.current && (ge.setPositionReference(e.current), ke.current = e.current);
	}, [
		_,
		ge,
		N,
		P
	]), u.useEffect(() => {
		if (h && _ && _e.reference && _e.floating) return Fa(_e.reference, _e.floating, xe, he);
	}, [
		h,
		_,
		_e,
		xe,
		he
	]);
	let Ae = hn(Se), je = Ls(i, Ae, L), Me = gn(Se) || "center", Ne = !!be.hide?.referenceHidden;
	O(() => {
		S && _ && we && (Ae !== ee || B && Me !== te) && z(Se);
	}, [
		S,
		B,
		_,
		we,
		Se,
		Ae,
		Me,
		ee,
		te
	]);
	let Pe = u.useMemo(() => ({
		position: "absolute",
		top: be.arrow?.y,
		left: be.arrow?.x
	}), [be.arrow]), Fe = be.arrow?.centerOffset !== 0;
	return u.useMemo(() => ({
		positionerStyles: Oe,
		arrowStyles: Pe,
		arrowRef: oe,
		arrowUncentered: Fe,
		side: je,
		align: Me,
		physicalSide: Ae,
		anchorHidden: Ne,
		refs: ge,
		context: Ce,
		isPositioned: we,
		update: xe
	}), [
		Oe,
		Pe,
		oe,
		Fe,
		je,
		Me,
		Ae,
		Ne,
		ge,
		Ce,
		we,
		xe
	]);
}
function Vs(e) {
	return e != null && "current" in e;
}
// node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
var Hs = /*#__PURE__*/ u.createContext(void 0);
function Us() {
	let e = u.useContext(Hs);
	if (!e) throw Error(R(59));
	return e;
}
// node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var Ws = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ (0, C.jsx)("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
});
// node_modules/@base-ui/react/select/popup/utils.mjs
function Gs(e, t) {
	e && Object.assign(e.style, t);
}
var Ks = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
// node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function qs(e) {
	return e === "starting" ? ni : fe;
}
// node_modules/@base-ui/react/utils/usePositioner.mjs
function Js(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Yr("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			qs(r),
			i
		],
		stateAttributesMapping: zt
	});
}
// node_modules/@base-ui/utils/useScrollLock.mjs
var Ys = {}, Xs = {}, Zs = "";
function Qs(e, t) {
	return xe(e) ? e : t;
}
function $s(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(Qs(t, n)).overflowY);
}
function ec(e) {
	if (typeof document > "u") return !1;
	let t = Re(e);
	return q(t).innerWidth - t.documentElement.clientWidth > 0;
}
function tc(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = Re(e), n = t.documentElement, r = t.body, i = Qs(n, r), a = i.style.overflowY, o = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
	let s = i.offsetWidth;
	i.style.overflowY = "hidden";
	let c = i.offsetWidth;
	return i.style.overflowY = a, n.style.scrollbarGutter = o, s === c;
}
function nc(e) {
	let t = Re(e), n = t.documentElement, r = t.body, i = Qs(n, r), a = {
		overflowY: i.style.overflowY,
		overflowX: i.style.overflowX
	};
	return Object.assign(i.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(i.style, a);
	};
}
function rc(e) {
	let t = Re(e), n = t.documentElement, r = t.body, i = q(n), a = 0, o = 0, s = !1, c = Ue.create();
	if (at && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, Ys = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, Zs = n.style.scrollBehavior, Xs = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = Qs(n, r);
		s = tc(e), s ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
			scrollbarGutter: l,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (u || f) && (n.style.overflowY = "scroll"), (d || p) && (n.style.overflowX = "scroll"), Object.assign(r.style, {
			position: "relative",
			height: g || h ? `calc(100dvh - ${g + h}px)` : "100dvh",
			width: _ || m ? `calc(100vw - ${_ + m}px)` : "100vw",
			boxSizing: "border-box",
			overflowY: "hidden",
			overflowX: "hidden",
			scrollBehavior: "unset"
		}), r.scrollTop = a, r.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset");
	}
	function u() {
		Object.assign(n.style, Ys), Object.assign(r.style, Xs), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = Zs);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = Y(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var ic = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = Ke.create();
	timeoutUnlock = Ke.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = Re(e), n = t.documentElement, r = t.body, i = q(n);
		if ($s(i, n, r)) {
			let t = new i.MutationObserver(() => {
				$s(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = et || !ec(e);
		this.restore = a ? nc(e) : rc(e);
	}
}();
function ac(e = !0, t = null) {
	O(() => {
		if (e) return ic.acquire(t);
	}, [e, t]);
}
// node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var oc = 20;
function sc(e, t, n, r) {
	let [i, a] = u.useState(!1);
	O(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = Re(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - oc);
	}, [
		e,
		t,
		n
	]), ac(e && (!t || i), r);
}
// node_modules/@base-ui/react/select/positioner/SelectPositioner.mjs
var cc = { position: "fixed" }, lc = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: d = "clipping-ancestors", collisionPadding: f, arrowPadding: p, sticky: m, disableAnchorTracking: h, alignItemWithTrigger: g = !0, collisionAvoidance: _ = ri, style: v, ...y } = e, b = to(), x = no(), S = b.useState("open"), w = b.useState("mounted"), T = b.useState("modal"), E = b.useState("value"), D = b.useState("openMethod"), k = b.useState("positionerElement"), A = b.useState("triggerElement"), j = b.useState("isItemEqualToValue"), N = b.useState("transitionStatus"), P = u.useRef(null), F = u.useRef(null), [I, L] = u.useState(g), R = w && I && D !== "touch";
	!w && I !== g && L(g), u.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => R), sc((R || T) && S, D === "touch", k, A);
	let z = zs({
		anchor: n,
		floatingRootContext: x,
		positionMethod: a,
		mounted: w,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: p,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: m,
		disableAnchorTracking: h ?? R,
		collisionAvoidance: _,
		keepMounted: !0
	}), B = R ? "none" : z.side, V = R ? cc : z.positionerStyles, H = {
		open: S,
		side: B,
		align: z.align,
		anchorHidden: z.anchorHidden
	};
	O(() => {
		b.set("popupSide", z.side);
	}, [b, z.side]);
	let ee = Js(e, H, {
		styles: V,
		transitionStatus: N,
		props: y,
		refs: [t, b.useStateSetter("positionerElement")],
		hidden: !w,
		inert: !S
	}), te = u.useRef(0), U = M((e) => {
		if (b.context.valuesRef.current.length === 0) return;
		let t = te.current;
		te.current = e.size;
		let n = Gt(Kt);
		if (t !== 0 && !b.state.multiple && E !== null && So(b.context.valuesRef.current, E, j) === -1) {
			let e = b.context.initialValueRef.current, t = e != null && So(b.context.valuesRef.current, e, j) !== -1 ? e : null;
			b.context.setValue(t, n), t === null && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && b.state.multiple && Array.isArray(E)) {
			let e = E.filter((e) => So(b.context.valuesRef.current, e, j) !== -1);
			e.length !== E.length && (b.context.setValue(e, n), e.length === 0 && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null));
		}
		if (S && R) {
			b.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			Gs(k, e), Gs(b.context.popupRef.current, e);
		}
	}), W = u.useMemo(() => ({
		...z,
		side: B,
		alignItemWithTriggerActive: R,
		setControlledAlignItemWithTrigger: L,
		scrollUpArrowRef: P,
		scrollDownArrowRef: F
	}), [
		z,
		B,
		R,
		L
	]);
	return /*#__PURE__*/ (0, C.jsx)(gs, {
		elementsRef: b.context.listRef,
		labelsRef: b.context.labelsRef,
		onMapChange: U,
		children: /*#__PURE__*/ (0, C.jsxs)(Hs.Provider, {
			value: W,
			children: [w && T && /*#__PURE__*/ (0, C.jsx)(Ws, {
				inert: ps(!S),
				cutout: A
			}), ee]
		})
	});
}), uc = "base-ui-disable-scrollbar", dc = {
	className: uc,
	getElement(e) {
		return /*#__PURE__*/ (0, C.jsx)("style", {
			nonce: e,
			href: uc,
			precedence: "base-ui:low",
			children: `.${uc}{scrollbar-width:none}.${uc}::-webkit-scrollbar{display:none}`
		});
	}
}, fc = /*#__PURE__*/ u.createContext(void 0);
function pc(e) {
	let t = u.useContext(fc);
	if (t === void 0 && !e) throw Error(R(69));
	return t;
}
// node_modules/@base-ui/react/internals/composite/composite.mjs
var mc = "ArrowUp", hc = "ArrowDown", gc = "ArrowLeft", _c = "ArrowRight", vc = "Home", yc = /* @__PURE__ */ new Set([
	mc,
	hc,
	gc,
	_c,
	vc,
	"End"
]), bc = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
];
function xc(e) {
	return ye(e) && e.tagName === "INPUT";
}
function Sc(e) {
	return !!(xc(e) && e.selectionStart != null || ye(e) && e.tagName === "TEXTAREA");
}
function Cc(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = wc(e, t, "left"), a = Tc(e), o = Tc(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = wc(e, t, "top"), r = Tc(e), i = Tc(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function wc(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function Tc(e) {
	let t = getComputedStyle(e);
	return {
		scrollMarginTop: parseFloat(t.scrollMarginTop) || 0,
		scrollMarginRight: parseFloat(t.scrollMarginRight) || 0,
		scrollMarginBottom: parseFloat(t.scrollMarginBottom) || 0,
		scrollMarginLeft: parseFloat(t.scrollMarginLeft) || 0,
		scrollPaddingTop: parseFloat(t.scrollPaddingTop) || 0,
		scrollPaddingRight: parseFloat(t.scrollPaddingRight) || 0,
		scrollPaddingBottom: parseFloat(t.scrollPaddingBottom) || 0,
		scrollPaddingLeft: parseFloat(t.scrollPaddingLeft) || 0
	};
}
// node_modules/@base-ui/react/internals/csp-context/CSPContext.mjs
var Ec = /*#__PURE__*/ u.createContext(void 0), Dc = { disableStyleElements: !1 };
function Oc() {
	return u.useContext(Ec) ?? Dc;
}
// node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var kc = "--transform-origin", Ac = {
	...zt,
	...Et
}, jc = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, s = to(), c = s.useState("multiple"), l = s.useState("readOnly"), d = s.useState("highlightItemOnHover"), f = no(), { side: p, align: m, alignItemWithTriggerActive: h, isPositioned: g, setControlledAlignItemWithTrigger: _ } = Us(), v = pc(!0) != null, y = Ts(), { nonce: b, disableStyleElements: x } = Oc(), S = s.useState("id"), w = s.useState("open"), T = s.useState("openMethod"), E = s.useState("mounted"), D = s.useState("popupProps"), k = s.useState("transitionStatus"), A = s.useState("triggerElement"), j = s.useState("positionerElement"), N = s.useState("listElement"), P = u.useRef(!1), F = u.useRef(!1), I = u.useRef({}), L = We(), R = M((e) => {
		if (!j || !s.context.popupRef.current || !F.current) return;
		let t = j.style.top === "0px", n = j.style.bottom === "0px";
		if (P.current || !h || !t && !n) {
			s.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = Pc(j), i = Fc(j.getBoundingClientRect().height, "y", r), a = Re(j), o = q(j), c = o.getComputedStyle(j), l = parseFloat(c.marginTop), u = parseFloat(c.marginBottom), d = Mc(o.getComputedStyle(s.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, m = Nc(e), g = null, _ = (e) => {
			j.style.height = `${e}px`;
		}, v = t ? m - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = Uo(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? m : 0, f - (i + n) <= 1 && (P.current = !0), s.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? Infinity : 0 : n && p < m && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = Uo(g, 0, Nc(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (P.current = !0), s.context.handleScrollArrowVisibility(e);
	});
	u.useImperativeHandle(s.context.scrollHandlerRef, () => R, [R]), Pi({
		open: w,
		ref: s.context.popupRef,
		onComplete() {
			w && s.context.onOpenChangeComplete(!0);
		}
	});
	let z = {
		open: w,
		transitionStatus: k,
		side: p,
		align: m
	};
	O(() => {
		j && s.context.popupRef.current && !Object.keys(I.current).length && (I.current = {
			top: j.style.top || "0",
			left: j.style.left || "0",
			right: j.style.right,
			height: j.style.height,
			bottom: j.style.bottom,
			minHeight: j.style.minHeight,
			maxHeight: j.style.maxHeight,
			marginTop: j.style.marginTop,
			marginBottom: j.style.marginBottom
		});
	}, [s, j]), O(() => {
		w || h || (F.current = !1, P.current = !1, Gs(j, I.current));
	}, [
		w,
		h,
		j
	]), O(() => {
		let e = s.context.popupRef.current;
		if (!w || !A || !j || !e || h && !g || s.state.transitionStatus === "ending") return;
		if (F.current = !0, e.style.removeProperty(kc), !h) {
			L.request(() => s.context.handleScrollArrowVisibility(N || e));
			return;
		}
		let t = Rc(e);
		try {
			let t = s.context.selectedItemTextRef.current;
			t?.isConnected || (t = !s.select("hasSelectedValue") && s.context.firstItemTextRef.current?.isConnected ? s.context.firstItemTextRef.current : null);
			let n = s.context.valueRef.current, r = q(j), i = r.getComputedStyle(j), a = r.getComputedStyle(e), o = Re(A), c = Pc(A), l = Ic(A.getBoundingClientRect(), c), u = Ic(j.getBoundingClientRect(), c), f = l.height, p = N || e, m = p.scrollHeight, h = parseFloat(a.borderBottomWidth), g = parseFloat(i.marginTop) || 10, v = parseFloat(i.marginBottom) || 10, b = parseFloat(i.minHeight) || 100, x = Mc(a), S = o.documentElement.clientHeight - g - v, C = o.documentElement.clientWidth, w = S - l.bottom + f, T, E = y === "rtl" ? l.right - u.width : l.left, D = 0;
			if (t && n) {
				let e = Ic(n.getBoundingClientRect(), c);
				T = Ic(t.getBoundingClientRect(), c), E = u.left + (y === "rtl" ? e.right - T.right : e.left - T.left);
				let r = e.top - l.top + e.height / 2;
				D = T.top - u.top + T.height / 2 - r;
			}
			let O = w + D + v + h, k = Math.min(S, O), M = S - g - v, F = O - k, L = C - 5;
			j.style.left = `${Uo(E, 5, L - u.width)}px`, j.style.height = `${k}px`, j.style.maxHeight = "none", j.style.marginTop = `${g}px`, j.style.marginBottom = `${v}px`, e.style.height = "100%";
			let R = Nc(p), z = F >= R - 1;
			z && (k = Math.min(S, u.height) - (F - R));
			let B = l.top < 20 || l.bottom > S - 20 || Math.ceil(k) + 1 < Math.min(m, b), V = (r.visualViewport?.scale ?? 1) !== 1 && at;
			if (B || V) {
				Gs(j, I.current), _(!1);
				return;
			}
			let H = Math.max(b, k);
			if (z) {
				let e = Math.max(0, S - O);
				j.style.top = u.height >= M ? "0" : `${e}px`, j.style.height = `${k}px`, p.scrollTop = Nc(p);
			} else j.style.bottom = "0", p.scrollTop = F;
			if (T) {
				let t = u.top, n = u.height, r = T.top + T.height / 2, i = Uo(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(kc, `50% ${i}%`);
			}
			(H === S || k >= x) && (P.current = !0), s.context.handleScrollArrowVisibility(p), d && s.state.selectedIndex === null && s.state.activeIndex === null && s.context.listRef.current[0] != null && s.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		s,
		w,
		j,
		A,
		h,
		_,
		L,
		N,
		d,
		y,
		g
	]), u.useEffect(() => {
		if (!h || !j || !w) return;
		let e = q(j);
		function t(e) {
			s.context.setOpen(!1, Gt(an, e));
		}
		return Y(e, "resize", t);
	}, [
		s,
		h,
		j,
		w
	]);
	let B = {
		...N ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": c || void 0,
			"aria-readonly": l || void 0,
			id: `${S}-list`
		},
		onKeyDown(e) {
			v && yc.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			N || R(e.currentTarget);
		},
		...h && { style: N ? { height: "100%" } : Ks },
		className: !N && h ? dc.className : void 0
	}, V = Yr("div", e, {
		ref: [t, s.context.popupRef],
		state: z,
		stateAttributesMapping: Ac,
		props: [
			D,
			B,
			qs(k),
			o
		]
	});
	return /*#__PURE__*/ (0, C.jsxs)(u.Fragment, { children: [!x && dc.getElement(b), /*#__PURE__*/ (0, C.jsx)(wi, {
		context: f,
		modal: !1,
		disabled: !E,
		openInteractionType: T,
		returnFocus: a,
		restoreFocus: !0,
		children: V
	})] });
});
function Mc(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || Infinity;
}
function Nc(e) {
	return Wo(e.scrollHeight, e.clientHeight);
}
function Pc(e) {
	return Ma.getScale(e);
}
function Fc(e, t, n) {
	return e / n[t];
}
function Ic(e, t) {
	return Nn({
		x: Fc(e.x, "x", t),
		y: Fc(e.y, "y", t),
		width: Fc(e.width, "x", t),
		height: Fc(e.height, "y", t)
	});
}
var Lc = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function Rc(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of Lc) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of Lc) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// node_modules/@base-ui/react/select/list/SelectList.mjs
var zc = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = to(), s = o.useState("multiple"), c = o.useState("readOnly"), { alignItemWithTriggerActive: l } = Us(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: Ks },
		className: u && d !== "touch" ? dc.className : void 0
	};
	return Yr("div", e, {
		ref: [t, o.useStateSetter("listElement")],
		props: [f, a]
	});
});
// node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function Bc(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = hs(), d = u.useRef(-1), [f, p] = u.useState(a == null && t ? () => {
		if (d.current === -1) {
			let e = l.current;
			l.current += 1, d.current = e;
		}
		return d.current;
	} : -1), m = a ?? f, h = u.useRef(null), g = u.useCallback((e) => {
		let t = h.current;
		t && s(t), h.current = e, e && o(e, {
			metadata: r ?? null,
			index: a ?? null,
			label: n,
			textRef: i
		});
	}, [
		a,
		o,
		s,
		r,
		n,
		i
	]);
	return O(() => {
		if (a == null) return c((e) => {
			let t = h.current ? e.get(h.current)?.index : null;
			t != null && p(t);
		});
	}, [a, c]), {
		ref: g,
		index: m
	};
}
// node_modules/@base-ui/react/select/item/SelectItemContext.mjs
var Vc = /*#__PURE__*/ u.createContext(void 0);
function Hc() {
	let e = u.useContext(Vc);
	if (!e) throw Error(R(57));
	return e;
}
// node_modules/@base-ui/react/select/item/SelectItem.mjs
var Uc = /*#__PURE__*/ u.memo(/*#__PURE__*/ u.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, d = u.useRef(null), f = Bc({
		guess: !0,
		label: o,
		textRef: d
	}), p = to(), { props: m, multiple: h, disabled: g, readOnly: _, isItemEqualToValue: v } = p.useState("itemRoot"), y = g || s, b = p.useState("isActive", f.index), x = p.useState("open"), S = p.useState("isSelected", a), w = p.useState("isSelectedByFocus", f.index), T = f.index, E = u.useRef(null);
	O(() => {
		let e = p.context.valuesRef.current;
		return e[T] = a, () => {
			delete e[T];
		};
	}, [
		T,
		a,
		p
	]), O(() => {
		let e = p.state.value, t = p.state.selectedIndex, n = t, r;
		h && Array.isArray(e) ? (n = To(T, a, p.context.valuesRef.current, e, v, t), r = n === T, T === t && !r && (p.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && yo(a, e, v), r && (n = T)), p.set("selectedIndex", n), r && d.current && (p.context.selectedItemTextRef.current = d.current);
	}, [
		T,
		h,
		v,
		p,
		a
	]);
	let D = u.useRef("mouse"), k = u.useRef(!1), { getButtonProps: A, buttonRef: j } = ns({
		disabled: y,
		focusableWhenDisabled: !0,
		native: c,
		composite: !0
	}), M = {
		disabled: y,
		selected: S,
		highlighted: b
	};
	function N(e) {
		if (g || _) return;
		let t = p.state.value;
		if (h) {
			let n = Array.isArray(t) ? t : [], r = S ? Eo(n, a, v) : [...n, a];
			p.context.setValue(r, Gt(Yt, e));
		} else p.context.setValue(a, Gt(Yt, e)), p.context.setOpen(!1, Gt(Yt, e));
	}
	function P() {
		p.context.selectionRef.current.dragY = 0;
	}
	let F = {
		role: "option",
		"aria-selected": S,
		tabIndex: x && b ? 0 : -1,
		onKeyDown(e) {
			p.set("activeIndex", T), e.key === " " && p.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = D.current !== "touch", n = e.nativeEvent.pointerType, r = t && ut(e.nativeEvent) && (n !== void 0 || b), i = t && !r && !k.current;
			k.current = !1, y || i || N(e.nativeEvent);
		},
		onPointerEnter(e) {
			D.current = e.pointerType;
		},
		onPointerMove(e) {
			if (e.pointerType === "mouse" && e.buttons === 1) {
				let t = p.context.selectionRef.current;
				t.dragY += e.movementY, t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0);
			}
		},
		onPointerDown(e) {
			D.current = e.pointerType, k.current = !0, P();
		},
		onMouseUp() {
			if (P(), y || D.current === "touch" || k.current) return;
			let e = !p.context.selectionRef.current.allowSelectedMouseUp && S, t = !p.context.selectionRef.current.allowUnselectedMouseUp && !S;
			e || t || (k.current = !0, E.current?.click(), k.current = !1);
		}
	}, I = Yr("div", e, {
		ref: [
			j,
			t,
			f.ref,
			E
		],
		state: M,
		props: [
			m,
			F,
			l,
			A
		]
	}), L = u.useMemo(() => ({
		selected: S,
		index: T,
		textRef: d,
		selectedByFocus: w
	}), [
		S,
		T,
		d,
		w
	]);
	return /*#__PURE__*/ (0, C.jsx)(Vc.Provider, {
		value: L,
		children: I
	});
})), Wc = /*#__PURE__*/ u.memo(/*#__PURE__*/ u.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a, selected: o, ...s } = e, c = u.useRef(null), { transitionStatus: l, setMounted: d } = ki(o), f = Yr("span", e, {
		ref: [t, c],
		state: {
			selected: o,
			transitionStatus: l
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, s],
		stateAttributesMapping: Et
	});
	return Pi({
		batch: !0,
		enabled: !o,
		open: o,
		ref: c,
		onComplete() {
			o || d(!1);
		}
	}), f;
})), Gc = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { selected: n } = Hc();
	return e.keepMounted || n ? /*#__PURE__*/ (0, C.jsx)(Wc, {
		...e,
		selected: n,
		ref: t
	}) : null;
}), Kc = /*#__PURE__*/ u.memo(/*#__PURE__*/ u.forwardRef(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = Hc(), a = to(), { render: o, className: s, style: c, ...l } = e;
	return Yr("div", e, {
		ref: [
			u.useCallback((e) => {
				e && (n === 0 && (a.context.firstItemTextRef.current = e), i && (a.context.selectedItemTextRef.current = e));
			}, [
				a,
				n,
				i
			]),
			t,
			r
		],
		props: l
	});
})), qc = /*#__PURE__*/ u.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, direction: a, keepMounted: o, ...s } = e, c = a === "up", l = to(), { side: u, scrollDownArrowRef: d, scrollUpArrowRef: f } = Us(), p = c ? "scrollUpArrowVisible" : "scrollDownArrowVisible", m = l.useState(p), h = l.useState("openMethod"), g = m && h !== "touch", _ = qe(), v = c ? f : d, { mounted: y, transitionStatus: b, setMounted: x } = ki(g);
	O(() => (l.context.scrollArrowsMountedCountRef.current += 1, l.set("hasScrollArrows", !0), () => {
		l.context.scrollArrowsMountedCountRef.current = Math.max(0, l.context.scrollArrowsMountedCountRef.current - 1), l.context.scrollArrowsMountedCountRef.current === 0 && l.set("hasScrollArrows", !1);
	}), [l]), Pi({
		open: g,
		ref: v,
		onComplete() {
			g || x(!1);
		}
	});
	let S = Yr("div", e, {
		ref: [t, v],
		state: {
			direction: a,
			visible: g,
			side: u,
			transitionStatus: b
		},
		props: [{
			"aria-hidden": !0,
			children: c ? "▲" : "▼",
			style: { position: "absolute" },
			onMouseMove(e) {
				if (e.movementX === 0 && e.movementY === 0 || _.isStarted()) return;
				l.set("activeIndex", null);
				function t() {
					let e = l.state.listElement ?? l.context.popupRef.current;
					if (!e) return;
					l.set("activeIndex", null), l.context.handleScrollArrowVisibility(e);
					let n = Wo(e.scrollHeight, e.clientHeight), r = Go(e.scrollTop, n), i = r === (c ? 0 : n), a = l.context.listRef.current;
					if (r !== e.scrollTop && (e.scrollTop = r), i) _.clear();
					else {
						if (a.length > 0) {
							let t = v.current?.offsetHeight || 0;
							e.scrollTop = Jc(a, c, r, e.clientHeight, t, n);
						}
						_.start(40, t);
					}
				}
				_.start(40, t);
			},
			onMouseLeave() {
				_.clear();
			}
		}, s],
		stateAttributesMapping: Et
	});
	return y || o ? S : null;
});
function Jc(e, t, n, r, i, a) {
	if (t) {
		let t = 0, r = n + i - 1;
		for (let n = 0; n < e.length; n += 1) {
			let i = e[n];
			if (i && i.offsetTop >= r) {
				t = n;
				break;
			}
		}
		let o = Math.max(0, t - 1), s = e[o];
		return o < t && s ? Go(s.offsetTop - i, a) : 0;
	}
	let o = e.length - 1, s = n + r - i + 1;
	for (let t = 0; t < e.length; t += 1) {
		let n = e[t];
		if (n && n.offsetTop + n.offsetHeight > s) {
			o = Math.max(0, t - 1);
			break;
		}
	}
	let c = Math.min(e.length - 1, o + 1), l = e[c];
	return c > o && l ? Go(l.offsetTop + l.offsetHeight - r + i, a) : a;
}
// node_modules/@base-ui/react/select/scroll-down-arrow/SelectScrollDownArrow.mjs
var Yc = /*#__PURE__*/ u.forwardRef(function(e, t) {
	return /*#__PURE__*/ (0, C.jsx)(qc, {
		...e,
		ref: t,
		direction: "down"
	});
}), Xc = /*#__PURE__*/ u.forwardRef(function(e, t) {
	return /*#__PURE__*/ (0, C.jsx)(qc, {
		...e,
		ref: t,
		direction: "up"
	});
});
// node_modules/clsx/dist/clsx.mjs
function Zc(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Zc(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Qc() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Zc(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/tailwind-merge/dist/bundle-mjs.mjs
var $c = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, el = (e, t) => ({
	classGroupId: e,
	validator: t
}), tl = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), nl = "-", rl = [], il = "arbitrary..", al = (e) => {
	let t = cl(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return sl(e);
			let n = e.split(nl);
			return ol(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? $c(i, t) : t : i || rl;
			}
			return n[e] || rl;
		}
	};
}, ol = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ol(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(nl) : e.slice(t).join(nl), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, sl = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? il + r : void 0;
})(), cl = (e) => {
	let { theme: t, classGroups: n } = e;
	return ll(n, t);
}, ll = (e, t) => {
	let n = tl();
	for (let r in e) {
		let i = e[r];
		ul(i, n, r, t);
	}
	return n;
}, ul = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		dl(i, t, n, r);
	}
}, dl = (e, t, n, r) => {
	typeof e == "string" ? fl(e, t, n) : typeof e == "function" ? pl(e, t, n, r) : ml(e, t, n, r);
}, fl = (e, t, n) => {
	let r = e === "" ? t : hl(t, e);
	r.classGroupId = n;
}, pl = (e, t, n, r) => {
	gl(e) ? ul(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(el(n, e)));
}, ml = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		ul(o, hl(t, a), n, r);
	}
}, hl = (e, t) => {
	let n = e, r = t.split(nl), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = tl(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, gl = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, _l = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, vl = "!", yl = ":", bl = [], xl = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Sl = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === yl) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(vl) ? (c = s.slice(0, -1), l = !0) : s.startsWith(vl) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return xl(t, l, c, u);
	};
	if (t) {
		let e = t + yl, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : xl(bl, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Cl = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, wl = (e) => ({
	cache: _l(e.cacheSize),
	parseClassName: Sl(e),
	sortModifiers: Cl(e),
	postfixLookupClassGroupIds: Tl(e),
	...al(e)
}), Tl = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, El = /\s+/, Dl = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(El), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || (g = r(p), !g)) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + vl : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, Ol = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = kl(n)) && (i && (i += " "), i += r);
	return i;
}, kl = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = kl(e[r])) && (n && (n += " "), n += t);
	return n;
}, Al = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = wl(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Dl(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Ol(...e));
}, jl = [], Ml = (e) => {
	let t = (t) => t[e] || jl;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, Nl = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Pl = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Fl = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Il = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ll = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Rl = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, zl = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Bl = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Vl = (e) => Fl.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), Hl = (e) => !!e && Number.isInteger(Number(e)), Ul = (e) => e.endsWith("%") && Z(e.slice(0, -1)), Wl = (e) => Il.test(e), Gl = () => !0, Kl = (e) => Ll.test(e) && !Rl.test(e), ql = () => !1, Jl = (e) => zl.test(e), Yl = (e) => Bl.test(e), Xl = (e) => !Q(e) && !$(e), Zl = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Ql = (e) => pu(e, _u, ql), Q = (e) => Nl.test(e), $l = (e) => pu(e, vu, Kl), eu = (e) => pu(e, yu, Z), tu = (e) => pu(e, xu, Gl), nu = (e) => pu(e, bu, ql), ru = (e) => pu(e, hu, ql), iu = (e) => pu(e, gu, Yl), au = (e) => pu(e, Su, Jl), $ = (e) => Pl.test(e), ou = (e) => mu(e, vu), su = (e) => mu(e, bu), cu = (e) => mu(e, hu), lu = (e) => mu(e, _u), uu = (e) => mu(e, gu), du = (e) => mu(e, Su, !0), fu = (e) => mu(e, xu, !0), pu = (e, t, n) => {
	let r = Nl.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, mu = (e, t, n = !1) => {
	let r = Pl.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, hu = (e) => e === "position" || e === "percentage", gu = (e) => e === "image" || e === "url", _u = (e) => e === "length" || e === "size" || e === "bg-size", vu = (e) => e === "length", yu = (e) => e === "number", bu = (e) => e === "family-name", xu = (e) => e === "number" || e === "weight", Su = (e) => e === "shadow", Cu = /*#__PURE__*/ Al(() => {
	let e = Ml("color"), t = Ml("font"), n = Ml("text"), r = Ml("font-weight"), i = Ml("tracking"), a = Ml("leading"), o = Ml("breakpoint"), s = Ml("container"), c = Ml("spacing"), l = Ml("radius"), u = Ml("shadow"), d = Ml("inset-shadow"), f = Ml("text-shadow"), p = Ml("drop-shadow"), m = Ml("blur"), h = Ml("perspective"), g = Ml("aspect"), _ = Ml("ease"), v = Ml("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		$,
		Q
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		$,
		Q,
		c
	], T = () => [
		Vl,
		"full",
		"auto",
		...w()
	], E = () => [
		Hl,
		"none",
		"subgrid",
		$,
		Q
	], D = () => [
		"auto",
		{ span: [
			"full",
			Hl,
			$,
			Q
		] },
		Hl,
		$,
		Q
	], O = () => [
		Hl,
		"auto",
		$,
		Q
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		$,
		Q
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		Vl,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		s,
		Vl,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], F = () => [
		Vl,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], I = () => [
		e,
		$,
		Q
	], L = () => [
		...b(),
		cu,
		ru,
		{ position: [$, Q] }
	], R = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], z = () => [
		"auto",
		"cover",
		"contain",
		lu,
		Ql,
		{ size: [$, Q] }
	], B = () => [
		Ul,
		ou,
		$l
	], V = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], H = () => [
		"",
		Z,
		ou,
		$l
	], ee = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], te = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], U = () => [
		Z,
		Ul,
		cu,
		ru
	], W = () => [
		"",
		"none",
		m,
		$,
		Q
	], ne = () => [
		"none",
		Z,
		$,
		Q
	], re = () => [
		"none",
		Z,
		$,
		Q
	], ie = () => [
		Z,
		$,
		Q
	], ae = () => [
		Vl,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Wl],
			breakpoint: [Wl],
			color: [Gl],
			container: [Wl],
			"drop-shadow": [Wl],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Xl],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Wl],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Wl],
			shadow: [Wl],
			spacing: ["px", Z],
			text: [Wl],
			"text-shadow": [Wl],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Vl,
				Q,
				$,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				$,
				Q
			] }],
			"container-named": [Zl],
			columns: [{ columns: [
				Z,
				"auto",
				Q,
				$,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Hl,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Vl,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				Z,
				Vl,
				"auto",
				"initial",
				"none",
				Q
			] }],
			grow: [{ grow: [
				"",
				Z,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Z,
				$,
				Q
			] }],
			order: [{ order: [
				Hl,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...P()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...P()] }],
			"max-inline-size": [{ "max-inline": ["none", ...P()] }],
			"block-size": [{ block: ["auto", ...F()] }],
			"min-block-size": [{ "min-block": ["auto", ...F()] }],
			"max-block-size": [{ "max-block": ["none", ...F()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				ou,
				$l
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				fu,
				tu
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				Ul,
				Q
			] }],
			"font-family": [{ font: [
				su,
				nu,
				t
			] }],
			"font-features": [{ "font-features": [Q] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				$,
				Q
			] }],
			"line-clamp": [{ "line-clamp": [
				Z,
				"none",
				$,
				eu
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				$,
				Q
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				$,
				Q
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: I() }],
			"text-color": [{ text: I() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ee(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				$,
				$l
			] }],
			"text-decoration-color": [{ decoration: I() }],
			"underline-offset": [{ "underline-offset": [
				Z,
				"auto",
				$,
				Q
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				Hl,
				$,
				Q
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				$,
				Q
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				$,
				Q
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: L() }],
			"bg-repeat": [{ bg: R() }],
			"bg-size": [{ bg: z() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Hl,
						$,
						Q
					],
					radial: [
						"",
						$,
						Q
					],
					conic: [
						"",
						Hl,
						$,
						Q
					]
				},
				uu,
				iu
			] }],
			"bg-color": [{ bg: I() }],
			"gradient-from-pos": [{ from: B() }],
			"gradient-via-pos": [{ via: B() }],
			"gradient-to-pos": [{ to: B() }],
			"gradient-from": [{ from: I() }],
			"gradient-via": [{ via: I() }],
			"gradient-to": [{ to: I() }],
			rounded: [{ rounded: V() }],
			"rounded-s": [{ "rounded-s": V() }],
			"rounded-e": [{ "rounded-e": V() }],
			"rounded-t": [{ "rounded-t": V() }],
			"rounded-r": [{ "rounded-r": V() }],
			"rounded-b": [{ "rounded-b": V() }],
			"rounded-l": [{ "rounded-l": V() }],
			"rounded-ss": [{ "rounded-ss": V() }],
			"rounded-se": [{ "rounded-se": V() }],
			"rounded-ee": [{ "rounded-ee": V() }],
			"rounded-es": [{ "rounded-es": V() }],
			"rounded-tl": [{ "rounded-tl": V() }],
			"rounded-tr": [{ "rounded-tr": V() }],
			"rounded-br": [{ "rounded-br": V() }],
			"rounded-bl": [{ "rounded-bl": V() }],
			"border-w": [{ border: H() }],
			"border-w-x": [{ "border-x": H() }],
			"border-w-y": [{ "border-y": H() }],
			"border-w-s": [{ "border-s": H() }],
			"border-w-e": [{ "border-e": H() }],
			"border-w-bs": [{ "border-bs": H() }],
			"border-w-be": [{ "border-be": H() }],
			"border-w-t": [{ "border-t": H() }],
			"border-w-r": [{ "border-r": H() }],
			"border-w-b": [{ "border-b": H() }],
			"border-w-l": [{ "border-l": H() }],
			"divide-x": [{ "divide-x": H() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": H() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ee(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ee(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: I() }],
			"border-color-x": [{ "border-x": I() }],
			"border-color-y": [{ "border-y": I() }],
			"border-color-s": [{ "border-s": I() }],
			"border-color-e": [{ "border-e": I() }],
			"border-color-bs": [{ "border-bs": I() }],
			"border-color-be": [{ "border-be": I() }],
			"border-color-t": [{ "border-t": I() }],
			"border-color-r": [{ "border-r": I() }],
			"border-color-b": [{ "border-b": I() }],
			"border-color-l": [{ "border-l": I() }],
			"divide-color": [{ divide: I() }],
			"outline-style": [{ outline: [
				...ee(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Z,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Z,
				ou,
				$l
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				du,
				au
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				du,
				au
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: H() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [Z, $l] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": H() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				du,
				au
			] }],
			"text-shadow-color": [{ "text-shadow": I() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...te(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": te() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [Z] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": U() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": U() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": I() }],
			"mask-image-t-from-pos": [{ "mask-t-from": U() }],
			"mask-image-t-to-pos": [{ "mask-t-to": U() }],
			"mask-image-t-from-color": [{ "mask-t-from": I() }],
			"mask-image-t-to-color": [{ "mask-t-to": I() }],
			"mask-image-r-from-pos": [{ "mask-r-from": U() }],
			"mask-image-r-to-pos": [{ "mask-r-to": U() }],
			"mask-image-r-from-color": [{ "mask-r-from": I() }],
			"mask-image-r-to-color": [{ "mask-r-to": I() }],
			"mask-image-b-from-pos": [{ "mask-b-from": U() }],
			"mask-image-b-to-pos": [{ "mask-b-to": U() }],
			"mask-image-b-from-color": [{ "mask-b-from": I() }],
			"mask-image-b-to-color": [{ "mask-b-to": I() }],
			"mask-image-l-from-pos": [{ "mask-l-from": U() }],
			"mask-image-l-to-pos": [{ "mask-l-to": U() }],
			"mask-image-l-from-color": [{ "mask-l-from": I() }],
			"mask-image-l-to-color": [{ "mask-l-to": I() }],
			"mask-image-x-from-pos": [{ "mask-x-from": U() }],
			"mask-image-x-to-pos": [{ "mask-x-to": U() }],
			"mask-image-x-from-color": [{ "mask-x-from": I() }],
			"mask-image-x-to-color": [{ "mask-x-to": I() }],
			"mask-image-y-from-pos": [{ "mask-y-from": U() }],
			"mask-image-y-to-pos": [{ "mask-y-to": U() }],
			"mask-image-y-from-color": [{ "mask-y-from": I() }],
			"mask-image-y-to-color": [{ "mask-y-to": I() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": U() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": U() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": I() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [Z] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": U() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": U() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": I() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: L() }],
			"mask-repeat": [{ mask: R() }],
			"mask-size": [{ mask: z() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				$,
				Q
			] }],
			filter: [{ filter: [
				"",
				"none",
				$,
				Q
			] }],
			blur: [{ blur: W() }],
			brightness: [{ brightness: [
				Z,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Z,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				du,
				au
			] }],
			"drop-shadow-color": [{ "drop-shadow": I() }],
			grayscale: [{ grayscale: [
				"",
				Z,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Z,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Z,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Z,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": W() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Z,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Z,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Z,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Z,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Z,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Z,
				$,
				Q
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				$,
				Q
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				Z,
				"initial",
				$,
				Q
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				$,
				Q
			] }],
			delay: [{ delay: [
				Z,
				$,
				Q
			] }],
			animate: [{ animate: [
				"none",
				v,
				$,
				Q
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				$,
				Q
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ne() }],
			"rotate-x": [{ "rotate-x": ne() }],
			"rotate-y": [{ "rotate-y": ne() }],
			"rotate-z": [{ "rotate-z": ne() }],
			scale: [{ scale: re() }],
			"scale-x": [{ "scale-x": re() }],
			"scale-y": [{ "scale-y": re() }],
			"scale-z": [{ "scale-z": re() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: ie() }],
			"skew-x": [{ "skew-x": ie() }],
			"skew-y": [{ "skew-y": ie() }],
			transform: [{ transform: [
				$,
				Q,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ae() }],
			"translate-x": [{ "translate-x": ae() }],
			"translate-y": [{ "translate-y": ae() }],
			"translate-z": [{ "translate-z": ae() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Hl,
				$,
				Q
			] }],
			accent: [{ accent: I() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: I() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				$,
				Q
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": I() }],
			"scrollbar-track-color": [{ "scrollbar-track": I() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				$,
				Q
			] }],
			fill: [{ fill: ["none", ...I()] }],
			"stroke-w": [{ stroke: [
				Z,
				ou,
				$l,
				eu
			] }],
			stroke: [{ stroke: ["none", ...I()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
// src/lib/utils.ts
function wu(...e) {
	return Cu(Qc(e));
}
// src/components/ui/select.tsx
var Tu = Ko;
function Eu({ className: e, ...t }) {
	return /* @__PURE__ */ (0, C.jsx)(us, {
		"data-slot": "select-value",
		className: wu("flex flex-1 text-left", e),
		...t
	});
}
function Du({ className: e, size: t = "default", children: n, ...r }) {
	return /* @__PURE__ */ (0, C.jsxs)(cs, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: wu("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...r,
		children: [n, /* @__PURE__ */ (0, C.jsx)(ds, { render: /* @__PURE__ */ (0, C.jsx)(i, { className: "pointer-events-none size-4 text-muted-foreground" }) })]
	});
}
function Ou({ className: e, children: t, side: n = "bottom", sideOffset: r = 4, align: i = "center", alignOffset: a = 0, alignItemWithTrigger: o = !0, portalContainer: s, positionerClassName: c, ...l }) {
	return /* @__PURE__ */ (0, C.jsx)(fs, {
		container: s,
		children: /* @__PURE__ */ (0, C.jsx)(lc, {
			side: n,
			sideOffset: r,
			align: i,
			alignOffset: a,
			alignItemWithTrigger: o,
			className: wu("isolate z-50", c),
			children: /* @__PURE__ */ (0, C.jsxs)(jc, {
				"data-slot": "select-content",
				"data-align-trigger": o,
				className: wu("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
				...l,
				children: [
					/* @__PURE__ */ (0, C.jsx)(Au, {}),
					/* @__PURE__ */ (0, C.jsx)(zc, { children: t }),
					/* @__PURE__ */ (0, C.jsx)(ju, {})
				]
			})
		})
	});
}
function ku({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, C.jsxs)(Uc, {
		"data-slot": "select-item",
		className: wu("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...n,
		children: [/* @__PURE__ */ (0, C.jsx)(Kc, {
			className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap",
			children: t
		}), /* @__PURE__ */ (0, C.jsx)(Gc, {
			render: /* @__PURE__ */ (0, C.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }),
			children: /* @__PURE__ */ (0, C.jsx)(l, { className: "pointer-events-none" })
		})]
	});
}
function Au({ className: e, ...t }) {
	return /* @__PURE__ */ (0, C.jsx)(Xc, {
		"data-slot": "select-scroll-up-button",
		className: wu("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, C.jsx)(s, {})
	});
}
function ju({ className: e, ...t }) {
	return /* @__PURE__ */ (0, C.jsx)(Yc, {
		"data-slot": "select-scroll-down-button",
		className: wu("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, C.jsx)(i, {})
	});
}
export { en as A, fe as B, po as C, Fn as D, In as E, mt as F, E as G, M as H, X as I, g as K, gt as L, tn as M, Kt as N, Pn as O, Gt as P, Re as R, $o as S, Rn as T, O as U, R as V, D as W, Cc as _, Eu as a, ns as b, Bc as c, _c as d, mc as f, Sc as g, bc as h, Du as i, nn as j, zn as k, hc as l, vc as m, Ou as n, wu as o, yc as p, ku as r, Qc as s, Tu as t, gc as u, Ts as v, Yr as w, Qo as x, gs as y, de as z };
