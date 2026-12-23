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
      var fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap";
      document.head.appendChild(fl);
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
  /* Header bar at the top of every tool page: breadcrumb back to the hub, credit and a live date + time.
     Skipped where the tool already shows its own header credit (.topbar .credit). Tools that already have their
     own live clock do not get a second one. */
  var OWN_CLOCK = ["inventory-verification-New", "inventory-verification-Old", "invoice-receivable"];
  function addCredit() {
    if (document.getElementById("ahp-credit")) return;
    var root = document.documentElement, folder = "", tool = null, R3 = window.AHP_REGISTRY;
    try { var m3 = location.pathname.match(/\/tools\/([^\/]+)\//); if (m3) folder = decodeURIComponent(m3[1]);
      if (R3) tool = R3.tools.filter(function (x) { return x.folder === folder; })[0] || null; } catch (e) {}
    root.style.setProperty("--ahp-a", CC[0]); root.style.setProperty("--ahp-b", CC[1]);
    /* the tool already shows its own header credit: no strip, but add a small live clock to that header if it has none */
    if (document.querySelector(".topbar .credit")) {
      var host = document.querySelector(".topbar .right");
      if (host && !document.getElementById("clkTime") && OWN_CLOCK.indexOf(folder) < 0) {
        var st = document.createElement("style");
        st.textContent = ".ahp-clock-in{display:inline-flex;align-items:center;gap:7px;padding:4px 11px;border-radius:99px;border:1px solid color-mix(in srgb,var(--ahp-a,#f97316) 35%,transparent);background:color-mix(in srgb,var(--ahp-a,#f97316) 9%,transparent);font:600 12px/1.4 \"JetBrains Mono\",ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:nowrap}.ahp-clock-in i{width:7px;height:7px;border-radius:50%;background:#16a34a;animation:ahpPulse2 2s ease-out infinite}@keyframes ahpPulse2{0%{box-shadow:0 0 0 0 rgba(22,163,74,.55)}70%,100%{box-shadow:0 0 0 7px rgba(22,163,74,0)}}@media(prefers-reduced-motion:reduce){.ahp-clock-in i{animation:none}}";
        document.head.appendChild(st);
        var ck = document.createElement("span"); ck.className = "ahp-clock-in"; ck.title = "Live date and time from your device"; ck.innerHTML = "<i></i><time></time>";
        host.insertBefore(ck, host.querySelector(".credit") || null);
        var tm = ck.querySelector("time"), df2 = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }),
          tf2 = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
        var tk2 = function () { var n = new Date(); tm.textContent = df2.format(n) + "  ·  " + tf2.format(n).toUpperCase(); tm.dateTime = n.toISOString(); };
        tk2(); setInterval(tk2, 1000);
      }
      return;
    }
    var c = document.createElement("style");
    c.textContent = "#ahp-credit{position:relative;z-index:2147482999;display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:7px 16px 9px;background:linear-gradient(90deg,#13295c 0%," + CC[0] + " 55%," + CC[1] + " 100%);color:#fff;font:600 12px/1.3 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;letter-spacing:.01em;box-sizing:border-box}" +
      "#ahp-credit *{box-sizing:border-box}#ahp-credit a{color:#fff;text-decoration:none;opacity:.92}#ahp-credit a:hover{opacity:1;text-decoration:underline}" +
      "#ahp-credit .ahp-crumb{display:flex;align-items:center;gap:8px;font-weight:700}#ahp-credit .ahp-crumb span{opacity:.75;font-weight:600}" +
      "#ahp-credit .ahp-sp{flex:1}#ahp-credit .ahp-links{display:flex;flex-wrap:wrap;gap:4px 14px;opacity:.92}" +
      "#ahp-credit .ahp-clock{display:inline-flex;align-items:center;gap:7px;padding:3px 11px;border-radius:99px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.24);font:600 12px/1.4 \"JetBrains Mono\",ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:nowrap}" +
      "#ahp-credit .ahp-clock i{width:7px;height:7px;border-radius:50%;background:#4ade80;animation:ahpPulse 2s ease-out infinite}" +
      "@keyframes ahpPulse{0%{box-shadow:0 0 0 0 rgba(74,222,128,.6)}70%,100%{box-shadow:0 0 0 7px rgba(74,222,128,0)}}" +
      "@media(max-width:720px){#ahp-credit{padding:7px 12px 9px;gap:5px 12px}#ahp-credit .ahp-sp{display:none}}" +
      "@media(prefers-reduced-motion:reduce){#ahp-credit .ahp-clock i{animation:none}}@media print{#ahp-credit{display:none}}";
    document.head.appendChild(c);
    var d = document.createElement("div"); d.id = "ahp-credit";
    var name = tool && tool.name ? tool.name.replace(/[<>&]/g, "") : "";
    d.innerHTML = '<div class="ahp-crumb"><a href="../../index.html">Audit HUB Pro</a>' + (name ? "<span>›</span><b>" + name + "</b>" : "") + "</div>" +
      '<div class="ahp-sp"></div><div class="ahp-links"><span>Built by <b>Vicky Shaw</b></span><a href="mailto:vicky.shaw@proteam.co.in">vicky.shaw@proteam.co.in</a><a href="https://www.linkedin.com/in/vickyshaw1" target="_blank" rel="noopener">LinkedIn</a></div>' +
      (OWN_CLOCK.indexOf(folder) < 0 ? '<div class="ahp-clock" title="Live date and time from your device"><i></i><time id="ahp-time">--</time></div>' : "");
    document.body.insertBefore(d, document.body.firstChild);
    var tEl = document.getElementById("ahp-time");
    if (tEl) { var df = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }),
        tf = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
      var tick = function () { var n = new Date(); tEl.textContent = df.format(n) + "  ·  " + tf.format(n).toUpperCase(); tEl.dateTime = n.toISOString(); };
      tick(); setInterval(tick, 1000); }
    /* expose how much of the bar is on screen, so tools with fixed top bars can sit below it */
    var upd = function () { root.style.setProperty("--ahp-strip", Math.max(0, d.getBoundingClientRect().bottom) + "px"); };
    upd(); window.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd);
    if (window.ResizeObserver) new ResizeObserver(upd).observe(d);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();
