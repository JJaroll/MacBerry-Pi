/* MacBerry Pi G3 · módulos interactivos integrados en los pasos (cada uno en su shadow root). */
(function () {
  "use strict";
  const A = window.MBA, W = A.W, cache = new Map(), libs = {};
  const BASE = "sitio/js/mod/";
  const THREE = ["https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js", "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"];
  const NEEDS = { atm: THREE, cab: THREE, bot: THREE, fro: THREE, iob: THREE };
  const load = src => libs[src] || (libs[src] = new Promise((ok, no) => {
    const s = document.createElement("script"); s.src = src; s.async = false;
    s.onload = ok; s.onerror = () => { delete libs[src]; s.remove(); no(new Error(src)); }; document.head.appendChild(s);
  }));

  W.mod = b => `<div class="mbm" data-mod="${b.m}" data-view="${b.v}"></div>`;

  function theme(host) {
    const d = document.documentElement;
    host.setAttribute("data-theme", d.getAttribute("data-theme") || "dark");
    host.setAttribute("data-color", d.getAttribute("data-color") || "blue");
  }

  // Los iconos del mapa de cableado: la fuente debe declararse en el documento, no en el shadow root.
  function iconos() {
    if (document.getElementById("mbm-iconos")) return;
    const l = document.createElement("link"); l.id = "mbm-iconos"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@300..600,0..1&display=swap"; document.head.appendChild(l);
  }

  async function build(host, name, view) {
    theme(host); if (name === "cab") iconos();
    for (const src of NEEDS[name] || []) { try { await load(src); } catch (e) { /* sin red: la vista 3D avisa */ } }
    await load(BASE + name + ".js");
    const m = window.MBMOD[name], root = host.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + m.css + "</style>";
    const wrap = document.createElement("div"); wrap.className = "mbroot"; wrap.dataset.view = view; wrap.innerHTML = m.html; root.appendChild(wrap);
    const doc = {
      getElementById: id => root.getElementById(id),
      querySelector: s => root.querySelector(s), querySelectorAll: s => root.querySelectorAll(s),
      createElement: t => document.createElement(t), createRange: () => document.createRange(),
      addEventListener: (t, f, o) => root.addEventListener(t, f, o),
      documentElement: host, body: wrap
    };
    const win = new Proxy(window, { get: (w, p) => { const v = w[p]; if (p === "scrollTo") return () => {}; return typeof v === "function" && !/^[A-Z]/.test(String(p)) ? v.bind(w) : v; } });
    let seen = true;
    if (window.IntersectionObserver) new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; }, { rootMargin: "200px" }).observe(host);
    const raf = cb => host.isConnected && seen ? window.requestAnimationFrame(cb) : setTimeout(() => raf(cb), 300);
    const gcs = el => window.getComputedStyle(el === host ? wrap : el);
    root.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a) e.preventDefault(); });
    m.run(doc, win, raf, gcs, window.localStorage, view, m.data, root);
    if (name === "cab") {
      const show = () => { const b = root.querySelector(`.nav-item[data-view="${view}"]`); if (b) b.click(); };
      show();
    }
  }

  const prev = A.after;
  A.after = () => {
    if (prev) prev();
    const n = {};
    document.querySelectorAll(".mbm").forEach(el => {
      if (el.closest("[hidden]")) return;
      const key = el.dataset.mod + "|" + el.dataset.view; n[key] = (n[key] || 0) + 1;
      const id = key + "|" + n[key], old = cache.get(id);
      if (old) { el.replaceWith(old); theme(old); return; }
      cache.set(id, el);
      build(el, el.dataset.mod, el.dataset.view).catch(e => {
        cache.delete(id); console.error(e);
        el.textContent = "No se pudo cargar este contenido interactivo. Revisa la conexión y recarga la página.";
      });
    });
  };
  new MutationObserver(() => cache.forEach(theme)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-color"] });
  if (document.querySelector(".mbm")) A.after();
})();
