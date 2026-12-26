import { Ct as e, E as t, K as n, a as r, i } from "./preferences-B4FqKhuO.js";
import { t as a } from "./client-De3LTl-B.js";
import { i as o, l as s, r as c } from "./nav-ANlQcDk6.js";
import { o as l } from "./monitor-Dxi5lFoU.js";
e();
var u = a(), d = i();
function f(e) {
	let { key: t, target: n } = e;
	if (!(n instanceof HTMLButtonElement) || e.defaultPrevented || e.isComposing || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || ![
		"ArrowLeft",
		"ArrowRight",
		"Home",
		"End"
	].includes(t)) return;
	let r = n.parentElement;
	if (!r?.matches(".watch-tabs,.watch-switch,.ds-tabs,.rank-switch,.outlook-switch,.scope-tabs,.daily-nav,.trade-ranges,.event-index")) return;
	let i = Array.from(r.querySelectorAll(":scope > button:enabled")).filter((e) => e.getClientRects().length && !e.classList.contains("rank-reset")), a = i.indexOf(n);
	if (a < 0 || i.length < 2) return;
	let o = t === "Home" ? 0 : t === "End" ? i.length - 1 : (a + (t === "ArrowRight" ? 1 : -1) + i.length) % i.length;
	e.preventDefault(), i[o].focus();
}
document.addEventListener("keydown", f);
function p(e) {
	let t = document.createElement("button");
	t.textContent = "加载失败，点此重试", t.onclick = () => location.reload(), e.replaceChildren(t);
}
async function m() {
	if (!await n(t, r)) return;
	document.documentElement.classList.add("space-ready");
	let e = document.querySelector(".site-tabs");
	if (e) {
		let t = document.createElement("div");
		t.className = "navigation-root", e.before(t), (0, u.createRoot)(t).render(/* @__PURE__ */ (0, d.jsx)(c, {})), e.hidden = !0;
	}
	let i = document.querySelector("#map-import");
	i && import("./holdings-app-CxhHms6y.js").then((e) => e.holdingsApp()).catch(() => p(i));
	let a = document.getElementById("industry-root");
	a && (o ? (document.body.classList.add("ds-home"), (0, u.createRoot)(a).render(/* @__PURE__ */ (0, d.jsx)(l, { home: !0 }))) : (a.textContent = "正在核对行业收盘数据…", import("./industry-view-uBUZQp1m.js").then((e) => e.mount(a)).catch(() => p(a))));
	let f = document.getElementById("us-app");
	f && import("./us-app-NgOCsvTi.js").then(({ USApp: e }) => {
		location.pathname.includes("/us/holdings/") ? s(f, !0, (t) => (0, u.createRoot)(f).render(/* @__PURE__ */ (0, d.jsx)(e, { payload: t }))) : (0, u.createRoot)(f).render(/* @__PURE__ */ (0, d.jsx)(e, {}));
	}).catch(() => p(f));
	let m = document.getElementById("monitor-app");
	m && (0, u.createRoot)(m).render(/* @__PURE__ */ (0, d.jsx)(l, {}));
}
m();
