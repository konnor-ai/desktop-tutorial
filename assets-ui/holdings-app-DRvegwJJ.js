import { M as e, _t as t, d as n, ft as r, ht as i, i as a, mt as o, n as s, pt as c } from "./preferences-Cga1MnI9.js";
import { l, n as u } from "./nav-CaB5KHxc.js";
import { t as d } from "./client-BnZaxuDw.js";
import { A as f, B as p, C as m, D as h, E as g, F as _, G as v, H as y, I as b, K as x, L as S, M as C, N as w, O as T, P as E, R as D, S as O, T as k, U as A, V as j, W as M, _ as N, a as P, b as F, c as I, d as L, f as R, g as z, h as B, i as V, j as H, k as U, l as W, n as G, o as K, p as q, r as ee, s as te, t as ne, u as re, v as ie, w as ae, x as oe, y as se, z as J } from "./select-4axr_ejU.js";
import { a as ce, c as le, i as ue, n as de, o as Y, s as fe, t as pe } from "./plot-theme-mRBv3Wig.js";
// node_modules/lucide-react/dist/esm/icons/arrow-down-right.mjs
var me = {
	name: "arrow-down-right",
	size: 24,
	node: [["path", {
		d: "m7 7 10 10",
		key: "1fmybs"
	}], ["path", {
		d: "M17 7v10H7",
		key: "6fjiku"
	}]]
};
me.node;
var he = o(me), ge = {
	name: "circle-question-mark",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5",
			key: "1awbb0"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["help-circle", "circle-help"]
};
ge.node;
var _e = o(ge), ve = {
	name: "external-link",
	size: 24,
	node: [
		["path", {
			d: "M15 3h6v6",
			key: "1q9fwt"
		}],
		["path", {
			d: "M10 14 21 3",
			key: "gplh6r"
		}],
		["path", {
			d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
			key: "a6xqqp"
		}]
	]
};
ve.node;
var ye = o(ve), be = {
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
};
be.node;
var xe = o(be), X = /* @__PURE__ */ t(i(), 1), Se = /*#__PURE__*/ X.createContext(void 0);
function Ce() {
	let e = X.useContext(Se);
	if (e === void 0) throw Error(j(64));
	return e;
}
// node_modules/@base-ui/react/tabs/root/TabsRootDataAttributes.mjs
var we = "data-activation-direction", Te = { tabActivationDirection: (e) => ({ [we]: e }) }, Z = s(), Ee = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { className: n, defaultValue: r = 0, onValueChange: i, orientation: a = "horizontal", render: o, value: s, style: c, ...l } = e, u = e.defaultValue !== void 0, d = X.useRef([]), [p, m] = X.useState(() => /* @__PURE__ */ new Map()), [h, g] = M({
		controlled: s,
		default: r,
		name: "Tabs",
		state: "value"
	}), _ = s !== void 0, [v, b] = X.useState(() => /* @__PURE__ */ new Map()), x = X.useRef(void 0), S = X.useCallback((e) => De(v, e), [v]), [w, T] = X.useState(() => ({
		previousValue: h,
		tabActivationDirection: "none"
	})), { previousValue: D, tabActivationDirection: O } = w, k = O, j = !1;
	D !== h && (k = Oe(D, h, a, v), j = D != null && h != null && S(h) == null);
	let N = j ? D : h, P = D !== N || O !== k;
	A(() => {
		P && T({
			previousValue: N,
			tabActivationDirection: k
		});
	}, [
		N,
		P,
		k
	]);
	let F = y((e, t) => {
		t.activationDirection = Oe(h, e, a, v), i?.(e, t), t.isCanceled || g(() => e);
	}), I = y((e, t) => {
		i?.(e, E(t, void 0, void 0, { activationDirection: "none" }));
	}), L = y((e, t) => (m((n) => {
		let r = new Map(n);
		return r.set(e, t), r;
	}), () => {
		m((n) => {
			if (n.get(e) !== t) return n;
			let r = new Map(n);
			return r.delete(e), r;
		});
	})), R = X.useCallback((e) => p.get(e), [p]), z = X.useCallback((e) => {
		for (let t of v.values()) if (e === t.value) return t.id;
	}, [v]), B = X.useMemo(() => ({
		getTabElementBySelectedValue: S,
		getTabIdByPanelValue: z,
		getTabPanelIdByValue: R,
		onValueChange: F,
		orientation: a,
		registerMountedTabPanel: L,
		setTabMap: b,
		tabActivationDirection: k,
		value: h
	}), [
		S,
		z,
		R,
		F,
		a,
		L,
		b,
		k,
		h
	]), V = X.useMemo(() => {
		for (let e of v.values()) if (e.value === h) return e;
	}, [v, h]), U = X.useMemo(() => {
		for (let e of v.values()) if (!e.disabled) return e.value;
	}, [v]), W = X.useRef(!u), G = X.useRef(r), K = X.useRef(u), q = X.useRef(!1);
	A(() => {
		if (_) return;
		function e(e, t) {
			g(() => e), T({
				previousValue: e,
				tabActivationDirection: "none"
			}), I(e, t), W.current = !1;
		}
		if (v.size === 0) {
			q.current && h !== null && !x.current?.isConnected && e(null, C);
			return;
		}
		q.current = !0, x.current = v.keys().next().value;
		let t = V?.disabled, n = V == null && h !== null;
		if (!t && h === G.current && (K.current = !1), K.current && t && h === G.current) return;
		let r = W.current;
		if (t || n) {
			let n = U ?? null;
			if (h === n) {
				W.current = !1;
				return;
			}
			let i = C;
			r ? i = H : t && (i = f), e(n, i);
		} else r && V != null && (I(h, H), W.current = !1);
	}, [
		U,
		_,
		I,
		V,
		g,
		v,
		h
	]);
	let ee = ae("div", e, {
		state: {
			orientation: a,
			tabActivationDirection: k
		},
		ref: t,
		props: l,
		stateAttributesMapping: Te
	});
	return /*#__PURE__*/ (0, Z.jsx)(Se.Provider, {
		value: B,
		children: /*#__PURE__*/ (0, Z.jsx)(se, {
			elementsRef: d,
			children: ee
		})
	});
});
function De(e, t) {
	for (let [n, r] of e.entries()) if (t === r.value) return n;
	return null;
}
function Oe(e, t, n, r) {
	if (e == null || t == null) return "none";
	let [i, a, o] = n === "horizontal" ? [
		"left",
		"left",
		"right"
	] : [
		"top",
		"up",
		"down"
	], s = De(r, e), c = De(r, t);
	if (s == null || c == null) return s !== c && (typeof e == "number" || typeof e == "string") && typeof e == typeof t ? t > e ? o : a : "none";
	let l = s.getBoundingClientRect()[i], u = c.getBoundingClientRect()[i];
	return u < l ? a : u > l ? o : "none";
}
// node_modules/@base-ui/react/internals/composite/constants.mjs
var ke = "data-composite-item-active";
// node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
function Ae(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = O(), { ref: i, index: a } = I(e), o = n === a, s = X.useRef(null), c = x(i, s);
	return {
		compositeProps: {
			tabIndex: o ? 0 : -1,
			onFocus() {
				r(a);
			},
			onMouseMove() {
				let e = s.current;
				if (!t || !e) return;
				let n = e.hasAttribute("disabled") || e.ariaDisabled === "true";
				!o && !n && e.focus();
			}
		},
		compositeRef: c,
		index: a
	};
}
// node_modules/@base-ui/react/tabs/list/TabsListContext.mjs
var je = /*#__PURE__*/ X.createContext(void 0);
function Me() {
	let e = X.useContext(je);
	if (e === void 0) throw Error(j(65));
	return e;
}
// node_modules/@base-ui/react/tabs/tab/TabsTab.mjs
var Ne = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { className: n, disabled: r = !1, render: i, value: a, id: o, nativeButton: s = !0, style: c, ...l } = e, { value: u, getTabPanelIdByValue: d, onValueChange: f, orientation: p, tabActivationDirection: h } = Ce(), { activateOnFocus: g, registerTabResizeObserverElement: v, tabsListElement: x } = Me(), { highlightedIndex: S, onHighlightedIndexChange: C } = O(), T = m(o), { compositeProps: k, compositeRef: j, index: M } = Ae({ metadata: X.useMemo(() => ({
		disabled: r,
		id: T,
		value: a
	}), [
		r,
		T,
		a
	]) }), N = a === u, P = X.useRef(!1), I = X.useRef(null), L = y((e) => {
		I.current?.(), I.current = e ? v(e) : null;
	});
	A(() => {
		if (P.current) {
			P.current = !1;
			return;
		}
		if (!(N && M > -1 && S !== M)) return;
		let e = x;
		if (e != null) {
			let t = _(D(e));
			if (t && b(e, t)) return;
		}
		r || C(M);
	}, [
		N,
		M,
		S,
		C,
		r,
		x
	]);
	let { getButtonProps: R, buttonRef: z } = F({
		disabled: r,
		native: s,
		focusableWhenDisabled: !0
	}), B = d(a), V = X.useRef(!1), H = X.useRef(!1);
	function U(e) {
		f(a, E(w, e.nativeEvent, void 0, { activationDirection: "none" }));
	}
	function W(e) {
		N || r || U(e);
	}
	function G(e) {
		N || r || g && (!V.current || H.current) && U(e);
	}
	function K(e) {
		if (N || r) return;
		V.current = !0, H.current = e.button === 0;
		let t = D(e.currentTarget);
		function n() {
			V.current = !1, H.current = !1, t.removeEventListener("pointerup", n), t.removeEventListener("pointercancel", n);
		}
		t.addEventListener("pointerup", n), t.addEventListener("pointercancel", n);
	}
	return ae("button", e, {
		state: {
			disabled: r,
			active: N,
			orientation: p,
			tabActivationDirection: h
		},
		ref: [
			t,
			z,
			j,
			L
		],
		props: [
			k,
			{
				role: "tab",
				"aria-controls": B,
				"aria-selected": N,
				id: T,
				onClick: W,
				onFocus: G,
				onPointerDown: K,
				[ke]: N ? "" : void 0,
				onKeyDownCapture() {
					P.current = !0;
				}
			},
			l,
			R
		],
		stateAttributesMapping: Te
	});
});
// node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
function Pe(e) {
	let { loopFocus: t = !0, orientation: n = "both", grid: r, onLoop: i, direction: a, highlightedIndex: o, onHighlightedIndexChange: s, rootRef: c, enableHomeAndEndKeys: l = !1, stopEventPropagation: u, disabledIndices: d, modifierKeys: f = J } = e, [p, m] = X.useState(0), _ = r != null, b = X.useRef(null), C = x(b, c), w = X.useRef([]), E = X.useRef(!1), D = X.useRef(null), O = o ?? p, j = y((e, t = !1) => {
		if (D.current = w.current[e] ?? null, (s ?? m)(e), t) {
			let t = w.current[e];
			N(b.current, t, a, n);
		}
	}), M = y((e) => {
		if (e.size === 0) return;
		if (E.current) {
			let e = w.current, t = e.indexOf(D.current);
			if (t === -1) {
				let t = e[O];
				!t || U(e, O, d) ? j(Fe(e, d)) : D.current = t;
			} else t !== O && j(t);
			return;
		}
		E.current = !0;
		let t = Array.from(e.keys()), r = t.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, i = r ? e.get(r)?.index ?? -1 : -1;
		if (i !== -1) j(i);
		else if (U(t, O, d)) {
			let e = k(t, { disabledIndices: d });
			T(t, e) || j(e);
		}
		N(b.current, r, a, n);
	});
	A(() => {
		if (d == null || o != null || !E.current) return;
		let e = w.current;
		if (U(e, O, d)) {
			let t = k(e, { disabledIndices: d });
			T(e, t) || j(t);
		}
	}, [
		d,
		o,
		O,
		w,
		j
	]);
	let P = y((e, t, n) => i ? i(e, t, n, w) : n), F = y((e) => {
		let o = e.key === "Home" || e.key === "End";
		if (!q.has(e.key) || !l && o || Ie(e, f) || !b.current) return;
		let s = a === "rtl", c = s ? re : L, p = s ? L : re, m = n === "vertical" ? W : c, y = n === "vertical" ? R : p, x = S(e.nativeEvent);
		if (x != null && z(x) && !v(x)) {
			let t = x.selectionStart, n = x.selectionEnd, r = x.value;
			if (t == null || e.shiftKey || t !== n || e.key !== y && t < r.length || e.key !== m && t > 0) return;
		}
		let C = O, E = h(w, d), D = g(w, d);
		r != null && (C = r({
			disabledIndices: d,
			elementsRef: w,
			event: e,
			highlightedIndex: O,
			loopFocus: t,
			maxIndex: D,
			minIndex: E,
			onLoop: P,
			orientation: n,
			rtl: s
		}));
		let A = n !== "vertical" && e.key === c || n !== "horizontal" && e.key === "ArrowDown", M = n !== "vertical" && e.key === p || n !== "horizontal" && e.key === "ArrowUp";
		l && (e.key === "Home" ? C = E : e.key === "End" && (C = D)), C === O && (A || M) && (t && C === D && A ? (C = E, i && (C = i(e, O, C, w))) : t && C === E && M ? (C = D, i && (C = i(e, O, C, w))) : C = k(w.current, {
			startingIndex: C,
			decrement: M,
			disabledIndices: d
		})), C !== O && !T(w.current, C) && (u && e.stopPropagation(), (_ || o || A || M) && e.preventDefault(), j(C, !0), queueMicrotask(() => {
			w.current[C]?.focus();
		}));
	});
	return {
		props: {
			ref: C,
			onFocus(e) {
				let t = b.current, n = S(e.nativeEvent);
				t && n != null && z(n) && n.setSelectionRange(0, n.value.length);
			},
			onKeyDown: F
		},
		highlightedIndex: O,
		onHighlightedIndexChange: j,
		elementsRef: w,
		onMapChange: M,
		relayKeyboardEvent: F
	};
}
function Fe(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i && !U(e, r, t)) {
			if (i.hasAttribute("data-composite-item-active")) return r;
			n === -1 && (n = r);
		}
	}
	return Math.max(n, 0);
}
function Ie(e, t) {
	for (let n of B) if (!t.includes(n) && e.getModifierState(n)) return !0;
	return !1;
}
// node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
function Le(e) {
	let { render: t, className: n, style: r, refs: i = J, props: a = J, state: o = p, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: l, orientation: u, grid: d, loopFocus: f, onLoop: m, enableHomeAndEndKeys: h, onMapChange: g, stopEventPropagation: _ = !0, rootRef: v, disabledIndices: y, modifierKeys: b, highlightItemOnHover: x = !1, tag: S = "div", ...C } = e, { props: w, highlightedIndex: T, onHighlightedIndexChange: E, elementsRef: D, onMapChange: O, relayKeyboardEvent: k } = Pe({
		grid: d,
		loopFocus: f,
		onLoop: m,
		orientation: u,
		highlightedIndex: c,
		onHighlightedIndexChange: l,
		rootRef: v,
		stopEventPropagation: _,
		enableHomeAndEndKeys: h,
		direction: ie(),
		disabledIndices: y,
		modifierKeys: b
	}), A = ae(S, e, {
		state: o,
		ref: i,
		props: [
			w,
			...a,
			C
		],
		stateAttributesMapping: s
	}), j = X.useMemo(() => ({
		highlightedIndex: T,
		onHighlightedIndexChange: E,
		highlightItemOnHover: x,
		relayKeyboardEvent: k
	}), [
		T,
		E,
		x,
		k
	]);
	return /*#__PURE__*/ (0, Z.jsx)(oe.Provider, {
		value: j,
		children: /*#__PURE__*/ (0, Z.jsx)(se, {
			elementsRef: D,
			onMapChange: (e) => {
				g?.(e), O(e);
			},
			children: A
		})
	});
}
// node_modules/@base-ui/react/tabs/list/TabsList.mjs
var Re = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { activateOnFocus: n = !1, className: r, loopFocus: i = !0, render: a, style: o, ...s } = e, { orientation: c, setTabMap: l, tabActivationDirection: u } = Ce(), [d, f] = X.useState(0), [p, m] = X.useState(null), h = X.useRef(/* @__PURE__ */ new Set()), g = X.useRef(/* @__PURE__ */ new Set()), _ = X.useRef(null);
	A(() => {
		if (typeof ResizeObserver > "u") return;
		let e = new ResizeObserver(() => {
			h.current.forEach((e) => {
				e();
			});
		});
		return _.current = e, p && e.observe(p), g.current.forEach((t) => {
			e.observe(t);
		}), () => {
			e.disconnect(), _.current = null;
		};
	}, [p]);
	let v = y((e) => (h.current.add(e), () => {
		h.current.delete(e);
	})), b = y((e) => (g.current.add(e), _.current?.observe(e), () => {
		g.current.delete(e), _.current?.unobserve(e);
	})), x = {
		orientation: c,
		tabActivationDirection: u
	}, S = {
		"aria-orientation": c === "vertical" ? "vertical" : void 0,
		role: "tablist"
	}, C = X.useMemo(() => ({
		activateOnFocus: n,
		registerIndicatorUpdateListener: v,
		registerTabResizeObserverElement: b,
		tabsListElement: p
	}), [
		n,
		v,
		b,
		p
	]);
	return /*#__PURE__*/ (0, Z.jsx)(je.Provider, {
		value: C,
		children: /*#__PURE__*/ (0, Z.jsx)(Le, {
			render: a,
			className: r,
			style: o,
			state: x,
			refs: [t, m],
			props: [S, s],
			stateAttributesMapping: Te,
			highlightedIndex: d,
			enableHomeAndEndKeys: !0,
			loopFocus: i,
			orientation: c,
			onHighlightedIndexChange: f,
			onMapChange: l,
			disabledIndices: J
		})
	});
}), ze = d(), Be = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Ve = te, He = (e, t) => (n) => {
	if (t?.variants == null) return Ve(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = Be(t) || Be(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return Ve(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
};
// src/components/ui/tabs.tsx
function Ue({ className: e, orientation: t = "horizontal", ...n }) {
	return /* @__PURE__ */ (0, Z.jsx)(Ee, {
		"data-slot": "tabs",
		"data-orientation": t,
		className: K("group/tabs flex gap-2 data-horizontal:flex-col", e),
		...n
	});
}
var We = He("group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none", {
	variants: { variant: {
		default: "bg-muted",
		line: "gap-1 bg-transparent"
	} },
	defaultVariants: { variant: "default" }
});
function Ge({ className: e, variant: t = "default", ...n }) {
	return /* @__PURE__ */ (0, Z.jsx)(Re, {
		"data-slot": "tabs-list",
		"data-variant": t,
		className: K(We({ variant: t }), e),
		...n
	});
}
function Ke({ className: e, ...t }) {
	return /* @__PURE__ */ (0, Z.jsx)(Ne, {
		"data-slot": "tabs-trigger",
		className: K("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", e),
		...t
	});
}
// src/stock-detail.tsx
var Q = (e) => e.toFixed(2), $ = (e) => (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
function qe({ stock: t, bars: r, days: i, trades: o, snapshotDate: s }) {
	let c = X.useRef(null), l = X.useRef(null), u = e().rows.find((e) => e.symbol === t.symbol && e.plan && n(e)), [d, f] = X.useState(null), [p, m] = X.useState("");
	X.useEffect(() => {
		if (!c.current) return;
		let e = c.current, n = ce(e, {
			height: 300,
			autoSize: !0,
			layout: {
				background: {
					type: ue.Solid,
					color: "#ffffff"
				},
				textColor: "#7c8984",
				fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, sans-serif",
				fontSize: 11,
				attributionLogo: !0
			},
			grid: {
				vertLines: { color: "#f4f6f3" },
				horzLines: { color: "#edf1ed" }
			},
			crosshair: { mode: de.Normal },
			rightPriceScale: {
				borderVisible: !1,
				scaleMargins: {
					top: .15,
					bottom: .12
				}
			},
			timeScale: {
				borderVisible: !1,
				timeVisible: !1,
				rightOffset: 3
			},
			handleScale: {
				mouseWheel: !0,
				pinch: !0,
				axisPressedMouseMove: !0
			},
			handleScroll: {
				mouseWheel: !1,
				pressedMouseMove: !0,
				horzTouchDrag: !0,
				vertTouchDrag: !1
			}
		}), d = pe(n);
		l.current = n;
		let p = n.addSeries(le, {
			upColor: "#d55b54",
			downColor: "#15936e",
			borderUpColor: "#d55b54",
			borderDownColor: "#15936e",
			wickUpColor: "#d55b54",
			wickDownColor: "#15936e",
			priceLineVisible: !0,
			lastValueVisible: !0
		}), h = r.slice(-i);
		p.setData(h.map(([e, t, n, r, i]) => ({
			time: e,
			open: t,
			high: n,
			low: r,
			close: i
		})));
		let g = o.filter((e) => h.some((t) => t[0] === e.date)), _ = /* @__PURE__ */ new Map();
		for (let e of g) {
			let t = e.date + ":" + e.side;
			_.set(t, [..._.get(t) || [], e]);
		}
		let v = [..._.entries()].map(([e, t]) => {
			let n = t.reduce((e, t) => e + t.quantity, 0);
			return t.reduce((e, t) => e + t.price * t.quantity, 0) / n, {
				id: e,
				time: t[0].date,
				position: t[0].side === "BUY" ? "belowBar" : "aboveBar",
				color: t[0].side === "BUY" ? "#286dd8" : "#9b51c3",
				shape: t[0].side === "BUY" ? "arrowUp" : "arrowDown",
				text: t[0].side === "BUY" ? "买" : "卖"
			};
		});
		if (fe(p, v), n.subscribeCrosshairMove((e) => {
			let t = String(e.hoveredInfo?.objectId ?? e.hoveredObjectId ?? ""), n = _.get(t);
			m(n ? n.map((e) => `${e.time} ${e.side === "BUY" ? "买入" : "卖出"} ${e.quantity}股 @ ${Q(e.price)}元`).join("；") : "");
		}), t.cost && t.cost > 0 && p.createPriceLine({
			price: t.cost,
			color: "#726599",
			lineWidth: 1,
			lineStyle: Y.Dashed,
			axisLabelVisible: !0,
			title: "成本"
		}), u?.plan && u.tradeDate === s) for (let [e, t, n] of [[
			"减仓复核",
			u.plan.reduce,
			"#ba7143"
		], [
			"回补复核",
			u.plan.cover,
			"#347d68"
		]]) for (let r of a(t) || []) p.createPriceLine({
			price: r,
			color: n,
			lineWidth: 1,
			lineStyle: Y.Dotted,
			title: e,
			axisLabelVisible: !1
		});
		t.technical && (p.createPriceLine({
			price: t.technical.low,
			color: "#219b79",
			lineWidth: 1,
			lineStyle: Y.Dashed,
			axisLabelVisible: !0,
			title: "20日低"
		}), p.createPriceLine({
			price: t.technical.high,
			color: "#c2934b",
			lineWidth: 1,
			lineStyle: Y.Dashed,
			axisLabelVisible: !0,
			title: "5日高"
		})), n.timeScale().fitContent();
		let y = new Map(h.map((e) => [e[0], e]));
		n.subscribeCrosshairMove((e) => {
			let t = typeof e.time == "string" ? e.time : "";
			f(y.get(t) ?? null);
		});
		let b = -1, x = 0, S = new ResizeObserver((e) => {
			let t = Math.round(e[0].contentRect.width);
			t === b || t <= 0 || (b = t, cancelAnimationFrame(x), x = requestAnimationFrame(() => {}));
		});
		return S.observe(e), () => {
			S.disconnect(), cancelAnimationFrame(x), l.current = null, d(), n.remove();
		};
	}, [
		t,
		r,
		i,
		o,
		s,
		u?.plan?.reduce,
		u?.plan?.cover
	]);
	let h = d ?? r.at(-1);
	return /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
		/* @__PURE__ */ (0, Z.jsxs)("div", {
			className: "sd-ohlc",
			"aria-live": "off",
			children: [
				/* @__PURE__ */ (0, Z.jsx)("span", { children: h[0] }),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["开 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(h[1]) })] }),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["高 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(h[2]) })] }),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["低 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(h[3]) })] }),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["收 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(h[4]) })] })
			]
		}),
		p && /* @__PURE__ */ (0, Z.jsx)("div", {
			className: "sd-trade-note",
			role: "status",
			children: p
		}),
		/* @__PURE__ */ (0, Z.jsx)("div", {
			className: "sd-chart",
			ref: c,
			"aria-label": `${t.name}前复权日K线，可拖动和缩放`,
			role: "img"
		}),
		/* @__PURE__ */ (0, Z.jsxs)("div", {
			className: "sd-chart-footer",
			children: [
				/* @__PURE__ */ (0, Z.jsx)("button", {
					type: "button",
					className: "sd-reset",
					onClick: () => l.current?.timeScale().fitContent(),
					children: "恢复图表范围"
				}),
				/* @__PURE__ */ (0, Z.jsxs)("span", { children: [
					/* @__PURE__ */ (0, Z.jsx)("i", { className: "sd-legend-support" }),
					"近20日低 ",
					/* @__PURE__ */ (0, Z.jsx)("i", { className: "sd-legend-pressure" }),
					"近5日高 ",
					/* @__PURE__ */ (0, Z.jsx)("span", {
						className: "sd-subtle",
						children: "· 红涨绿跌 · 拖动或缩放查看"
					})
				] }),
				/* @__PURE__ */ (0, Z.jsx)("a", {
					href: "https://www.tradingview.com/",
					target: "_blank",
					rel: "noopener noreferrer",
					children: "TradingView Lightweight Charts™ · © 2025 TradingView, Inc. ↗"
				})
			]
		})
	] });
}
function Je({ stock: e, snapshotDate: t, researchDate: n }) {
	let i = e.bookCases?.map((t) => ({
		name: t.name,
		low: e.bps * (t.bpsFactor ?? 1) * t.lo,
		high: e.bps * (t.bpsFactor ?? 1) * t.hi,
		formula: `每股净资产约 ${Q(e.bps)} 元 × ${((t.bpsFactor ?? 1) * 100).toFixed(0)}% × PB ${t.lo}–${t.hi} 倍（计算使用未取整数据）`,
		basis: t.basis
	})) ?? e.scenarios?.map(([t, n, r], i) => ({
		name: [
			"保守",
			"基准",
			"乐观"
		][i],
		low: t * n,
		high: t * r,
		formula: `EPS 约 ${Q(t)} 元 × PE ${n}–${r} 倍（计算使用未取整数据）`,
		basis: e.scenarioNotes?.[i] ?? ""
	})) ?? [], a = Math.max(e.price, ...i.map((e) => e.high)) * 1.08;
	return /* @__PURE__ */ (0, Z.jsxs)("section", {
		className: "sd-panel sd-valuation",
		"aria-labelledby": "sd-valuation-title",
		children: [
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-section-heading",
				children: [/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
					/* @__PURE__ */ (0, Z.jsx)("div", {
						className: "sd-overline",
						children: "SCENARIO ANALYSIS"
					}),
					/* @__PURE__ */ (0, Z.jsx)("h3", {
						id: "sd-valuation-title",
						children: "估值情景"
					}),
					/* @__PURE__ */ (0, Z.jsx)("p", { children: "2027年末压力测试 · 假设情景，不是目标价" })
				] }), /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "sd-method",
					children: e.bookCases ? "PB 压力测试" : "EPS × PE 情景"
				})]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("p", {
				className: "sd-case-note",
				children: [
					"研究复核：",
					n || "未记录",
					"；行情：",
					t,
					"。收入、利润率和估值倍数是研究假设，依据仍需补充，不能视为可靠预测或买卖价格；区间未计股息、概率及资金时间价值。"
				]
			}),
			e.bookCases && /* @__PURE__ */ (0, Z.jsxs)("p", {
				className: "sd-case-note",
				children: [
					e.caseBasis,
					" 以研究时每股净资产估算的快照 PB 约 ",
					Q(e.price / e.bps),
					" 倍；净资产及股本时点见估值依据。"
				]
			}),
			e.valuationContext && /* @__PURE__ */ (0, Z.jsxs)("details", {
				className: "sd-disclosure",
				children: [/* @__PURE__ */ (0, Z.jsx)("summary", { children: "查看历史估值、同行与经营依据" }), /* @__PURE__ */ (0, Z.jsx)("div", {
					className: "sd-evidence-grid",
					children: e.valuationContext.map((e) => /* @__PURE__ */ (0, Z.jsxs)("article", { children: [/* @__PURE__ */ (0, Z.jsx)("b", { children: e.label }), /* @__PURE__ */ (0, Z.jsx)("p", { children: e.text })] }, e.label))
				})]
			}),
			/* @__PURE__ */ (0, Z.jsx)("div", {
				className: "sd-scenario-grid",
				children: i.map((n, r) => /* @__PURE__ */ (0, Z.jsxs)("article", {
					className: `sd-scenario sd-scenario-${r}`,
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-case-title",
							children: [/* @__PURE__ */ (0, Z.jsxs)("span", {
								className: "sd-case-index",
								children: ["0", r + 1]
							}), /* @__PURE__ */ (0, Z.jsx)("b", { children: n.name })]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-case-price",
							children: [
								Q(n.low),
								" ",
								/* @__PURE__ */ (0, Z.jsx)("span", { children: "—" }),
								" ",
								Q(n.high),
								" ",
								/* @__PURE__ */ (0, Z.jsx)("small", { children: "元" })
							]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-case-relative",
							children: [
								"相对 ",
								t,
								" 收盘价 ",
								$((n.low / e.price - 1) * 100),
								" ~ ",
								$((n.high / e.price - 1) * 100)
							]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-case-rail",
							children: [/* @__PURE__ */ (0, Z.jsx)("span", { style: {
								left: `${n.low / a * 100}%`,
								width: `${(n.high - n.low) / a * 100}%`
							} }), /* @__PURE__ */ (0, Z.jsx)("i", {
								style: { left: `${e.price / a * 100}%` },
								title: `收盘价 ${Q(e.price)} 元`
							})]
						}),
						/* @__PURE__ */ (0, Z.jsx)("p", { children: n.formula }),
						n.basis && /* @__PURE__ */ (0, Z.jsx)("p", { children: n.basis })
					]
				}, n.name))
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-case-key",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: [/* @__PURE__ */ (0, Z.jsx)("i", {}), " 区间"] }),
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: [
						/* @__PURE__ */ (0, Z.jsx)("b", {}),
						" 收盘价 ",
						Q(e.price),
						" 元"
					] }),
					/* @__PURE__ */ (0, Z.jsx)("span", { children: "竖线及区间使用同一比例尺" })
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("details", {
				className: "sd-disclosure",
				children: [/* @__PURE__ */ (0, Z.jsxs)("summary", { children: [/* @__PURE__ */ (0, Z.jsxs)("span", { children: [/* @__PURE__ */ (0, Z.jsx)(_e, { size: 16 }), " 查看估值依据与限制"] }), /* @__PURE__ */ (0, Z.jsx)(r, { size: 16 })] }), /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "sd-disclosure-body",
					children: [
						/* @__PURE__ */ (0, Z.jsx)("p", { children: e.assumptions }),
						/* @__PURE__ */ (0, Z.jsx)("p", { children: e.evidenceNote }),
						/* @__PURE__ */ (0, Z.jsxs)("p", { children: [
							"近 20 日收盘区间 ",
							Q(e.recent20[0]),
							"–",
							Q(e.recent20[1]),
							" 元；近 60 日 ",
							Q(e.recent60[0]),
							"–",
							Q(e.recent60[1]),
							" 元。历史区间不是支撑或预测。"
						] }),
						e.bookCases && /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [/* @__PURE__ */ (0, Z.jsx)("p", { children: "以上是静态压力测试，每股净资产调整幅度及 PB 均为根据历史、同行和经营状况设定的情景假设，不代表合理估值或发生概率。亏损、减值、分红和股本变化均会改变结果。" }), /* @__PURE__ */ (0, Z.jsxs)("p", { children: [
							"按当前快照估算市值 ",
							Q(e.price * e.shareCapital / 1e8),
							" 亿元；按 20 倍市盈率反推需全年归母利润约 ",
							Q(e.price * e.shareCapital / 1e8 / 20),
							" 亿元，并非利润预测。"
						] })] })
					]
				})]
			})
		]
	});
}
function Ye({ stock: e, snapshotDate: t }) {
	let n = e.technical;
	if (!n) return null;
	let r = [
		{
			name: "近期支撑",
			value: n.low,
			date: n.lowDate,
			note: "前20日最低",
			tone: "support"
		},
		{
			name: "关键支撑",
			value: n.low60,
			date: n.low60Date,
			note: "前60日最低",
			tone: "support"
		},
		{
			name: e.price > n.high ? "已突破近期高点" : "近期压力",
			value: n.high,
			date: n.highDate,
			note: "前5日最高",
			tone: "pressure"
		},
		{
			name: e.price > n.high20 ? "已突破20日高点" : "更远压力",
			value: n.high20,
			date: n.high20Date,
			note: "前20日最高",
			tone: "pressure"
		}
	];
	return /* @__PURE__ */ (0, Z.jsxs)("section", {
		className: "sd-panel",
		children: [
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-section-heading",
				children: [/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
					/* @__PURE__ */ (0, Z.jsx)("div", {
						className: "sd-overline",
						children: "PRICE LEVELS"
					}),
					/* @__PURE__ */ (0, Z.jsx)("h3", { children: "近期支撑与压力" }),
					/* @__PURE__ */ (0, Z.jsx)("p", { children: "基于收盘前历史高低点的观察位" })
				] }), /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "sd-method",
					children: "前复权 · 元"
				})]
			}),
			/* @__PURE__ */ (0, Z.jsx)("div", {
				className: "sd-level-grid",
				children: r.map((t, n) => /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "sd-level",
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-level-top",
							children: [/* @__PURE__ */ (0, Z.jsxs)("span", { children: [/* @__PURE__ */ (0, Z.jsx)("i", { className: `sd-dot ${t.tone}` }), t.name] }), /* @__PURE__ */ (0, Z.jsx)("small", { children: t.note })]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-level-number",
							children: [
								Q(t.value),
								" ",
								/* @__PURE__ */ (0, Z.jsx)("small", { children: "元" })
							]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-level-bottom",
							children: [
								t.date,
								" · 相对收盘 ",
								$((t.value / e.price - 1) * 100)
							]
						})
					]
				}, n))
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-level-context",
				children: [/* @__PURE__ */ (0, Z.jsx)("b", { children: "当前观察" }), /* @__PURE__ */ (0, Z.jsxs)("span", { children: [e.price < n.low ? "收盘已跌破近期低点，观察能否收复并连续站稳。" : "收盘在近期低点上方，观察回踩后能否止跌并收回该价。", " 反弹受阻时结合仓位复核；突破后观察能否站稳。"] })]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-indicators",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["20 日均线 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(n.ma20) })] }),
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["60 日均线 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(n.ma60) })] }),
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["20 日量加权收盘均价 ", /* @__PURE__ */ (0, Z.jsx)("b", { children: Q(n.vwapClose) })] }),
					/* @__PURE__ */ (0, Z.jsxs)("span", { children: ["当日量 / 前20日均量 ", /* @__PURE__ */ (0, Z.jsxs)("b", { children: [Q(n.volumeRatio), " 倍"] })] })
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("p", {
				className: "sd-fineprint",
				children: [
					"数据截至 ",
					t,
					" 收盘；高低点排除当日，均线与量价均价含当日。量加权收盘均价不是逐笔成交密集区或持仓成本；观察位并非保证支撑或自动交易信号。"
				]
			})
		]
	});
}
function Xe({ stock: e, bars: t, payload: n, onReady: r }) {
	let [i, a] = X.useState("60");
	X.useEffect(r, []);
	let o = (e.price / e.prev - 1) * 100, s = X.useMemo(() => (n.trades || []).filter((t) => t.symbol === e.symbol), [n.trades, e.symbol]), l = [
		...e.report ? [["公司季报", e.report]] : [],
		...e.annual ? [["公司年报", e.annual]] : [],
		...e.extra ? [e.extra] : [],
		...e.sources ?? []
	];
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		className: "stock-workspace",
		children: [
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-hero",
				children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "sd-identity",
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-overline",
							children: [
								"STOCK RESEARCH ",
								/* @__PURE__ */ (0, Z.jsx)("span", { children: " / " }),
								" ",
								e.symbol
							]
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: "sd-name",
							children: [/* @__PURE__ */ (0, Z.jsx)("h2", { children: e.name }), /* @__PURE__ */ (0, Z.jsx)("span", { children: e.tag })]
						}),
						/* @__PURE__ */ (0, Z.jsx)("p", { children: e.role })
					]
				}), /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "sd-quote",
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("small", { children: ["收盘价格 · ", n.snapshotDate] }),
						/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
							/* @__PURE__ */ (0, Z.jsx)("strong", { children: Q(e.price) }),
							/* @__PURE__ */ (0, Z.jsx)("span", { children: " CNY" }),
							/* @__PURE__ */ (0, Z.jsxs)("b", {
								className: o >= 0 ? "up" : "down",
								children: [
									o >= 0 ? /* @__PURE__ */ (0, Z.jsx)(c, { size: 15 }) : /* @__PURE__ */ (0, Z.jsx)(he, { size: 15 }),
									" ",
									$(o)
								]
							})
						] }),
						/* @__PURE__ */ (0, Z.jsxs)("small", { children: [
							"收盘 ",
							e.time,
							" · 前复权"
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-metrics",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, Z.jsx)("small", { children: "综合持有排序" }),
						/* @__PURE__ */ (0, Z.jsxs)("strong", { children: [
							/* @__PURE__ */ (0, Z.jsxs)("em", { children: ["#", e.holdingRank] }),
							" / ",
							n.stocks.length
						] }),
						/* @__PURE__ */ (0, Z.jsx)("span", { children: "2–3 年持有视角" })
					] }),
					/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, Z.jsx)("small", { children: e.quantityScope === "ordinary_partial" ? "普通账户股数" : "持有股数" }),
						/* @__PURE__ */ (0, Z.jsxs)("strong", { children: [
							e.shares === null ? "待核验" : e.shares.toLocaleString(),
							" ",
							e.shares !== null && /* @__PURE__ */ (0, Z.jsx)("em", {
								className: "sd-unit",
								children: "股"
							})
						] }),
						/* @__PURE__ */ (0, Z.jsxs)("span", { children: [e.positionNote || "数量以记录为准", e.positionDate && ` · ${e.positionDate}`] })
					] }),
					/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, Z.jsx)("small", { children: "证券占比" }),
						/* @__PURE__ */ (0, Z.jsx)("strong", { children: e.weight === null ? "待核" : Q(e.weight) + "%" }),
						/* @__PURE__ */ (0, Z.jsx)("span", { children: "账户不完整，暂不计算" })
					] }),
					/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, Z.jsx)("small", { children: "券商显示成本" }),
						/* @__PURE__ */ (0, Z.jsx)("strong", { children: e.cost === null ? "待核验" : e.cost.toFixed(4) + " 元" }),
						/* @__PURE__ */ (0, Z.jsx)("span", { children: "不影响持有价值排序" })
					] })
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "sd-thesis",
				children: [/* @__PURE__ */ (0, Z.jsx)("div", {
					className: "sd-thesis-mark",
					children: /* @__PURE__ */ (0, Z.jsx)(xe, { size: 19 })
				}), /* @__PURE__ */ (0, Z.jsxs)("div", { children: [
					/* @__PURE__ */ (0, Z.jsx)("span", { children: "持有判断" }),
					/* @__PURE__ */ (0, Z.jsx)("p", { children: e.holdingReason }),
					/* @__PURE__ */ (0, Z.jsxs)("p", {
						className: "sd-thesis-meta",
						children: [
							"研究复核：",
							n.researchDate || n.snapshotDate,
							" · 综合经营质量、盈利与现金流、成长、估值和风险；历史估值及同行比较证据有限。以下复核条件变化时重新判断。"
						]
					})
				] })]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("section", {
				className: "sd-panel sd-chart-panel",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "sd-section-heading sd-chart-heading",
						children: [/* @__PURE__ */ (0, Z.jsxs)("div", { children: [
							/* @__PURE__ */ (0, Z.jsx)("div", {
								className: "sd-overline",
								children: "PRICE HISTORY"
							}),
							/* @__PURE__ */ (0, Z.jsxs)("h3", { children: ["价格走势 ", /* @__PURE__ */ (0, Z.jsx)("span", { children: "日 K 线" })] }),
							/* @__PURE__ */ (0, Z.jsxs)("p", { children: [
								"长桥前复权 · ",
								t.slice(-Number(i))[0][0],
								" 至 ",
								n.snapshotDate
							] })
						] }), /* @__PURE__ */ (0, Z.jsx)(Ue, {
							value: i,
							onValueChange: (e) => {
								e && a(String(e));
							},
							children: /* @__PURE__ */ (0, Z.jsx)(Ge, {
								className: "sd-range-list",
								"aria-label": "K 线时间范围",
								children: [
									"30",
									"60",
									"120"
								].map((e) => /* @__PURE__ */ (0, Z.jsxs)(Ke, {
									value: e,
									className: "sd-range-tab",
									children: [e, " 日"]
								}, e))
							})
						})]
					}),
					/* @__PURE__ */ (0, Z.jsx)(qe, {
						stock: e,
						bars: t,
						days: Number(i),
						trades: s,
						snapshotDate: n.snapshotDate
					}),
					/* @__PURE__ */ (0, Z.jsxs)("details", {
						className: "sd-trades",
						children: [
							/* @__PURE__ */ (0, Z.jsxs)("summary", { children: [
								"截图成交记录 · ",
								s.length,
								" 笔"
							] }),
							/* @__PURE__ */ (0, Z.jsx)("p", { children: n.tradeCoverage || "暂无可核对的成交记录；不代表没有交易。" }),
							s.map((e, t) => /* @__PURE__ */ (0, Z.jsxs)("p", { children: [
								e.date,
								" ",
								e.time,
								" · ",
								e.side === "SELL" ? "卖出" : "买入",
								" ",
								e.quantity,
								" 股 · ",
								Q(e.price),
								" 元 · ",
								e.source
							] }, t)),
							/* @__PURE__ */ (0, Z.jsx)("p", { children: "箭头只标出成交日和方向。历史成交原价与前复权日线可能存在差异。" })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, Z.jsx)(Je, {
				stock: e,
				snapshotDate: n.snapshotDate,
				researchDate: n.researchDate
			}),
			/* @__PURE__ */ (0, Z.jsx)(Ye, {
				stock: e,
				snapshotDate: n.snapshotDate
			}),
			/* @__PURE__ */ (0, Z.jsxs)("section", {
				className: "sd-panel sd-research",
				children: [
					/* @__PURE__ */ (0, Z.jsx)("div", {
						className: "sd-section-heading",
						children: /* @__PURE__ */ (0, Z.jsxs)("div", { children: [
							/* @__PURE__ */ (0, Z.jsx)("div", {
								className: "sd-overline",
								children: "RESEARCH NOTES"
							}),
							/* @__PURE__ */ (0, Z.jsx)("h3", { children: "经营与复核" }),
							/* @__PURE__ */ (0, Z.jsx)("p", { children: "保留原研究结论和信息来源" })
						] })
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "sd-research-grid",
						children: [/* @__PURE__ */ (0, Z.jsxs)("article", { children: [/* @__PURE__ */ (0, Z.jsx)("h4", { children: "经营概况" }), /* @__PURE__ */ (0, Z.jsx)("p", { children: e.facts })] }), /* @__PURE__ */ (0, Z.jsxs)("article", { children: [
							/* @__PURE__ */ (0, Z.jsx)("h4", { children: "下一次复核" }),
							/* @__PURE__ */ (0, Z.jsx)("p", { children: e.check }),
							/* @__PURE__ */ (0, Z.jsx)("p", {
								className: "sd-subtle",
								children: e.invalidate
							})
						] })]
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "sd-source-row",
						children: [/* @__PURE__ */ (0, Z.jsx)("span", { children: "资料来源" }), l.filter(([, e]) => e?.startsWith("https://")).map(([e, t], n) => /* @__PURE__ */ (0, Z.jsxs)("a", {
							href: t,
							target: "_blank",
							rel: "noopener noreferrer",
							children: [e, /* @__PURE__ */ (0, Z.jsx)(ye, { size: 13 })]
						}, n))]
					})
				]
			})
		]
	});
}
// src/holdings-app.tsx
function Ze() {
	l(document.querySelector("#map-import"), !1, (e) => window.renderHoldings(e));
	let e = document.querySelector("#map-report"), t, n, r = !1, i = () => {
		if (e?.querySelector("#map-stock-detail") && !e.querySelector(".ds-held-root")) {
			let t = document.createElement("div");
			t.className = "ds-held-root", e.prepend(t), (0, ze.createRoot)(t).render(/* @__PURE__ */ (0, Z.jsx)(u, {}));
		}
		if (!r && e?.querySelector("#map-stock-detail")) {
			r = !0;
			let t = new URLSearchParams(location.search).get("stock");
			if (t) {
				let n = (JSON.parse(document.querySelector("#holdings-map-data")?.textContent || "{}").stocks || []).findIndex((e) => e.symbol === t);
				requestAnimationFrame(n >= 0 ? () => {
					e.querySelector("[data-stock-index=\"" + n + "\"]")?.click(), e.querySelector("#map-stock-detail")?.scrollIntoView();
				} : () => e.querySelector("#map-etfs")?.scrollIntoView());
			}
		}
		n && !n.isConnected && (t?.unmount(), t = void 0, n = void 0);
		let i = e?.querySelector("#map-stock-detail"), a = e?.querySelector("[data-stock-index][aria-pressed=\"true\"]"), o = document.querySelector("#holdings-map-data");
		if (i && a && o && !i.querySelector(".stock-workspace-mount")) try {
			let r = JSON.parse(o.textContent || ""), s = r.stocks[Number(a.dataset.stockIndex)], c = r.history[s.symbol];
			if (e?.querySelectorAll("#map-stocks .map-table button:not([aria-pressed])").forEach((e) => {
				let t = e.textContent?.match(/^(.+)（(\d{6})）$/);
				if (!t) return;
				let n = document.createElement("small");
				n.textContent = t[2], e.setAttribute("aria-pressed", String(s.symbol.slice(0, 6) === t[2])), e.replaceChildren(t[1], n);
			}), s && Array.isArray(c) && c.length) {
				let e = Array.from(i.children), a = document.createElement("div");
				a.className = "stock-workspace-mount", i.append(a), n = a, t = (0, ze.createRoot)(a), t.render(/* @__PURE__ */ (0, Z.jsx)(Xe, {
					stock: s,
					bars: c,
					payload: r,
					onReady: () => {
						a.isConnected && e.forEach((e) => {
							e.hidden = !0;
						});
					}
				}));
			}
		} catch {}
		let s = e?.querySelector("select[aria-label=\"股票排序方式\"]");
		if (s && !s.dataset.enhanced) {
			s.dataset.enhanced = "true";
			let e = Array.from(s.options).map((e) => ({
				value: e.value,
				label: e.text
			})), t = document.createElement("span");
			t.className = "workspace-sort-control", s.after(t), s.classList.add("workspace-native-select"), s.setAttribute("aria-hidden", "true"), s.tabIndex = -1, (0, ze.createRoot)(t).render(/* @__PURE__ */ (0, Z.jsxs)(ne, {
				value: s.value,
				items: e,
				onValueChange: (e) => {
					e && e !== s.value && (s.value = e, s.dispatchEvent(new Event("change", { bubbles: !0 })));
				},
				children: [/* @__PURE__ */ (0, Z.jsx)(V, {
					"aria-label": "股票排序方式",
					className: "workspace-select-trigger",
					children: /* @__PURE__ */ (0, Z.jsx)(P, {})
				}), /* @__PURE__ */ (0, Z.jsx)(G, {
					className: "workspace-select-menu",
					children: e.map((e) => /* @__PURE__ */ (0, Z.jsx)(ee, {
						value: e.value,
						children: e.label
					}, e.value))
				})]
			}));
		}
		let c = e?.querySelector(".map-shortcuts");
		c && !c.dataset.enhanced && (c.dataset.enhanced = "true", c.querySelectorAll("a").forEach((e) => {
			e.classList.add("workspace-shortcut");
			let t = document.createElement("span");
			t.textContent = "↗", t.setAttribute("aria-hidden", "true"), e.append(t);
		}));
	};
	e && new MutationObserver(i).observe(e, {
		childList: !0,
		subtree: !0
	}), i();
}
export { Ze as holdingsApp };
