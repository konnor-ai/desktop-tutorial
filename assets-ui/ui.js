import { R as e, ht as t, n, r, w as i } from "./preferences-Cga1MnI9.js";
import { t as a } from "./client-BnZaxuDw.js";
import { i as o, l as s, r as c } from "./nav-CaB5KHxc.js";
import { o as l } from "./monitor-DEowOVWd.js";
t();
var u = a(), d = n();
function f(e) {
	let t = document.createElement("button");
	t.textContent = "加载失败，点此重试", t.onclick = () => location.reload(), e.replaceChildren(t);
}
async function p() {
	if (!await e(i, r)) return;
	document.documentElement.classList.add("space-ready");
	let t = document.querySelector(".site-tabs");
	if (t) {
		let e = document.createElement("div");
		e.className = "navigation-root", t.before(e), (0, u.createRoot)(e).render(/* @__PURE__ */ (0, d.jsx)(c, {})), t.hidden = !0;
	}
	let n = document.querySelector("#map-import");
	n && import("./holdings-app-DRvegwJJ.js").then((e) => e.holdingsApp()).catch(() => f(n));
	let a = document.getElementById("industry-root");
	a && (o ? (document.body.classList.add("ds-home"), (0, u.createRoot)(a).render(/* @__PURE__ */ (0, d.jsx)(l, { home: !0 }))) : (a.textContent = "正在核对行业收盘数据…", import("./industry-view-DcLZ0rZa.js").then((e) => e.mount(a)).catch(() => f(a))));
	let p = document.getElementById("us-app");
	p && import("./us-app-Z3FxECsu.js").then(({ USApp: e }) => {
		location.pathname.includes("/us/holdings/") ? s(p, !0, (t) => (0, u.createRoot)(p).render(/* @__PURE__ */ (0, d.jsx)(e, { payload: t }))) : (0, u.createRoot)(p).render(/* @__PURE__ */ (0, d.jsx)(e, {}));
	}).catch(() => f(p));
	let m = document.getElementById("monitor-app");
	m && (0, u.createRoot)(m).render(/* @__PURE__ */ (0, d.jsx)(l, {}));
}
p();
