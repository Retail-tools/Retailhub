/* AUDIT HUB PRO — shared tool-page shell: a small "Back to Audit HUB Pro" pill, a credit strip at the top + records the tool in "recently used".
   Does not touch the tool's own layout, styles or theme. Injected by scripts/inject-shell.js. */
(function () {
  try {
    var m = location.pathname.match(/\/tools\/([^\/]+)\//), R = window.AHP_REGISTRY;
    if (m && R) { var f = decodeURIComponent(m[1]), t = R.tools.filter(function (x) { return x.folder === f; })[0];
      if (t) { var r = JSON.parse(localStorage.getItem("ahp-recent") || "[]").filter(function (x) { return x.id !== t.id; }); r.unshift({ id: t.id, t: Date.now() }); localStorage.setItem("ahp-recent", JSON.stringify(r.slice(0, 8))); } }
  } catch (e) {}
  /* Colour layer: tags the page with its tool folder and loads the shared tool theme */
  try {
    var mm = location.pathname.match(/\/tools\/([^\/]+)\//);
    if (mm && !document.getElementById("ahp-tool-theme")) {
      document.documentElement.setAttribute("data-ahp-tool", decodeURIComponent(mm[1]));
      var lk = document.createElement("link"); lk.id = "ahp-tool-theme"; lk.rel = "stylesheet"; lk.href = "../../assets/css/tool-theme.css";
      document.head.appendChild(lk);
    }
  } catch (e) {}
  /* category colours, so the strip and back button match the tool's card on the portal */
  var CAT = { audit: ["#7c3aed", "#d946ef"], inventory: ["#16a34a", "#14b8a6"], analytics: ["#2563eb", "#06b6d4"], reporting: ["#e11d48", "#f97316"],
    finance: ["#d97706", "#f43f5e"], gst: ["#0891b2", "#10b981"], operations: ["#ea580c", "#eab308"], utilities: ["#4f46e5", "#8b5cf6"] }, CC = ["#13295c", "#1f9d4c"];
  try { var m2 = location.pathname.match(/\/tools\/([^\/]+)\//), R2 = window.AHP_REGISTRY;
    if (m2 && R2) { var t2 = R2.tools.filter(function (x) { return x.folder === decodeURIComponent(m2[1]); })[0]; if (t2 && CAT[t2.category]) CC = CAT[t2.category]; } } catch (e) {}
  function add() {
    if (document.getElementById("ahp-back")) return;
    var s = document.createElement("style");
    s.textContent = "#ahp-back{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:8px;padding:8px 14px 8px 10px;border-radius:99px;background:linear-gradient(135deg,#13295c,"+CC[0]+");color:#fff;font:700 12.5px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.14);opacity:.92;transition:transform .15s,opacity .15s}#ahp-back:hover{opacity:1;transform:translateY(-2px)}#ahp-back svg{width:15px;height:15px;fill:none;stroke:#4ade80;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}@media print{#ahp-back{display:none}}#ahp-back-btn{display:none!important}";
    document.head.appendChild(s);
    var a = document.createElement("a"); a.id = "ahp-back"; a.href = "../../index.html"; a.title = "Back to Audit HUB Pro";
    a.innerHTML = '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Audit HUB Pro';
    document.body.appendChild(a);
    addCredit();
  }
  /* Credit strip at the top of every tool page (skipped where the tool already shows one in its header) */
  function addCredit() {
    if (document.getElementById("ahp-credit") || document.querySelector(".topbar .credit")) return;
    var c = document.createElement("style");
    c.textContent = "#ahp-credit{position:relative;z-index:2147482999;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 14px;padding:6px 12px 8px;background:linear-gradient(90deg,#13295c 0%,"+CC[0]+" 55%,"+CC[1]+" 100%);color:#eef2ff;font:500 12px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:center}#ahp-credit:after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,#22c55e,#06b6d4,#3b82f6,#8b5cf6,#ec4899)}#ahp-credit b{color:#fff;font-weight:600}#ahp-credit a{color:#fff;font-weight:600;text-decoration:underline!important;text-underline-offset:2px;text-decoration:none}#ahp-credit a:hover{text-decoration:underline}@media print{#ahp-credit{display:none}}";
    document.head.appendChild(c);
    var d = document.createElement("div"); d.id = "ahp-credit";
    d.innerHTML = '<span>Built by <b>Vicky Shaw</b></span><a href="mailto:vicky.shaw@proteam.co.in">vicky.shaw@proteam.co.in</a><a href="https://www.linkedin.com/in/vickyshaw1" target="_blank" rel="noopener">LinkedIn</a>';
    document.body.insertBefore(d, document.body.firstChild);
    /* expose how much of the strip is on screen, so tools with fixed top bars can sit below it */
    var root = document.documentElement, upd = function () { root.style.setProperty("--ahp-strip", Math.max(0, d.getBoundingClientRect().bottom) + "px"); };
    upd(); window.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();
