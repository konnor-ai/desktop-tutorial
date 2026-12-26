import { W as e, n as t, r as n, w as r, xt as i } from "./preferences-CuFioREr.js";
import { t as a } from "./client-bvyTg2tG.js";
import { i as o, l as s, r as c } from "./nav-D4kQXhB7.js";
import { o as l } from "./monitor-x9k-atD8.js";
i();
var u = a(), d = t();
function f(e) {
	let t = document.createElement("button");
	t.textContent = "加载失败，点此重试", t.onclick = () => location.reload(), e.replaceChildren(t);
}
async function p() {
	if (!await e(r, n)) return;
	document.documentElement.classList.add("space-ready");
	let t = document.querySelector(".site-tabs");
	if (t) {
		let e = document.createElement("div");
		e.className = "navigation-root", t.before(e), (0, u.createRoot)(e).render(/* @__PURE__ */ (0, d.jsx)(c, {})), t.hidden = !0;
	}
	let i = document.querySelector("#map-import");
	i && import("./holdings-app-fwhDBzO4.js").then((e) => e.holdingsApp()).catch(() => f(i));
	let a = document.getElementById("industry-root");
	a && (o ? (document.body.classList.add("ds-home"), (0, u.createRoot)(a).render(/* @__PURE__ */ (0, d.jsx)(l, { home: !0 }))) : (a.textContent = "正在核对行业收盘数据…", import("./industry-view-D-ga2WkK.js").then((e) => e.mount(a)).catch(() => f(a))));
	let p = document.getElementById("us-app");
	p && import("./us-app-Bi4RSZBD.js").then(({ USApp: e }) => {
		location.pathname.includes("/us/holdings/") ? s(p, !0, (t) => (0, u.createRoot)(p).render(/* @__PURE__ */ (0, d.jsx)(e, { payload: t }))) : (0, u.createRoot)(p).render(/* @__PURE__ */ (0, d.jsx)(e, {}));
	}).catch(() => f(p));
	let m = document.getElementById("monitor-app");
	m && (0, u.createRoot)(m).render(/* @__PURE__ */ (0, d.jsx)(l, {}));
}
p();
