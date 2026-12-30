/* Módulo nativo de la guía. */
(window.MBMOD=window.MBMOD||{}).cab={css:"\n\n:host{\n     \n    \n   \n    \n    \n   \n   \n  --w-ac:#DE7311; --w-dc:#A3860A; --w-ctl:#7225CA; --w-video:#0A70E6; --w-audio:#C32D59; --w-data:#5D842A; --w-plug:#6E7382;\n  \n  \n      \n    \n}\n[data-color=\"blue\"]{}\n@media (prefers-color-scheme: dark){\n  :host(:not([data-theme=\"light\"])){\n       \n     \n      \n      \n     \n     \n    --w-ac:#F08E35; --w-dc:#F8D648; --w-ctl:#9454DE; --w-video:#4397F8; --w-audio:#D75B7F; --w-data:#8AC63C; --w-plug:#9095A2;\n  }\n}\n:host([data-theme=\"dark\"]){\n     \n   \n    \n    \n   \n   \n  --w-ac:#F08E35; --w-dc:#F8D648; --w-ctl:#9454DE; --w-video:#4397F8; --w-audio:#D75B7F; --w-data:#8AC63C; --w-plug:#9095A2;\n}\n\n\n*{box-sizing:border-box}\n:host,.mbroot{margin:0;height:100%}\n.mbroot{background:var(--bg-app);color:var(--text-main);font-family:var(--font-body);font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased}\nbutton{font:inherit;color:inherit}\n:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.material-symbols-outlined{font-family:\"Material Symbols Outlined\";font-weight:400;font-style:normal;font-size:22px;line-height:1;display:inline-block;white-space:nowrap;direction:ltr;-webkit-font-feature-settings:\"liga\";font-feature-settings:\"liga\";overflow:hidden;width:1em}\n\n.app{display:flex;gap:16px;padding:16px;height:100vh;max-width:1920px;margin:0 auto}\n.rail{width:100px;flex-shrink:0;background:var(--bg-sidebar);color:var(--text-sidebar);border-radius:var(--shape-xl);display:flex;flex-direction:column;align-items:center;padding:28px 0 20px}\n.logo{font-weight:700;font-size:24px;letter-spacing:-.04em;margin-bottom:36px}\n.nav{display:flex;flex-direction:column;gap:10px;width:100%;align-items:center}\n.nav-item{width:84px;border:0;background:transparent;border-radius:var(--shape-lg);padding:13px 0;display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer;color:rgba(26,27,32,.5);font-family:var(--font-mono);font-size:11px;transition:background var(--motion-short)}\n.nav-item:hover{background:rgba(0,0,0,.05)}\n.nav-item.active{background:var(--accent-light);color:var(--accent-ink)}\n.rail-foot{margin-top:auto}\n.icon-btn{border:0;background:rgba(0,0,0,.06);width:44px;height:44px;border-radius:var(--shape-md);display:grid;place-items:center;cursor:pointer;color:var(--text-sidebar-muted)}\n.icon-btn:hover{color:var(--text-sidebar)}\n\n.main{flex:1;min-width:0;overflow:auto;border-radius:var(--shape-xl)}\n.view{display:none;flex-direction:column;gap:16px;min-height:100%}\n.view.active{display:flex}\n.glass-card{background:var(--bg-card);border:1px solid var(--border-color);backdrop-filter:blur(16px);border-radius:var(--shape-lg)}\n.head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 24px;padding:4px 4px 0}\n.head h1{margin:0;font-size:28px;line-height:36px;font-weight:600;letter-spacing:-.01em}\n.head p{margin:2px 0 0;color:var(--text-muted);max-width:68ch}\n.mono{font-family:var(--font-mono)}\n\n\n.chips{display:flex;flex-wrap:wrap;gap:8px}\n.chip{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:var(--shape-full);background:var(--btn-bg);border:1px solid var(--border-color);font-size:13px;font-weight:500;cursor:pointer;transition:opacity var(--motion-short),background var(--motion-short)}\n.chip:hover{background:var(--btn-hover)}\n.chip[aria-pressed=\"false\"]{opacity:.42}\n.dot{width:10px;height:10px;border-radius:50%;flex-shrink:0}\n.dot.dash{border-radius:2px;height:4px;width:14px;background:repeating-linear-gradient(90deg,var(--text-muted) 0 5px,transparent 5px 8px)!important}\n\n\n.map-grid{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:16px;flex:1;min-height:0}\n.map-card{padding:10px;overflow:auto;min-height:0}\n.map-card svg{display:block;width:100%;min-width:980px;height:auto}\n.side{padding:20px;display:flex;flex-direction:column;gap:14px;overflow:auto;min-height:0}\n.tabs{display:flex;gap:6px;background:var(--btn-bg);padding:4px;border-radius:var(--shape-md)}\n.tab{flex:1;border:0;background:transparent;padding:8px 10px;border-radius:var(--shape-sm);cursor:pointer;color:var(--text-muted);font-weight:500;font-size:14px}\n.tab.active{background:var(--accent-light);color:var(--accent)}\n@media (max-width:1400px){.map-grid{grid-template-columns:1fr}.side{max-height:none}}\n\n\n.col-label{fill:var(--text-muted);font:500 12px var(--font-mono)}\n.node{cursor:pointer}\n.node rect.body{fill:var(--m3-surface-container-high);stroke:var(--m3-outline-variant);stroke-width:1.2;transition:stroke var(--motion-short)}\n.node.chassis rect.body{fill:none;stroke:var(--m3-outline);stroke-dasharray:6 5}\n.node.module rect.body{fill:var(--bg-main)}\n.node.pi rect.body{stroke:var(--accent);stroke-width:1.6}\n.node:hover rect.body,.node.sel rect.body{stroke:var(--accent);stroke-width:2}\n.node:focus{outline:none}.node:focus-visible rect.body{stroke:var(--accent);stroke-width:2.5}\n.n-t{fill:var(--text-main);font:600 16px var(--font-body)}\n.n-s{fill:var(--text-muted);font:400 12.5px var(--font-body)}\n.n-l{fill:var(--text-muted);font:400 12px var(--font-mono)}\n.p-l{fill:var(--text-main);font:500 12px var(--font-mono)}\n.p-l.free{fill:var(--text-muted)}\n.halo{fill:none;stroke:var(--bg-card);stroke-width:12;stroke-linejoin:round;stroke-linecap:butt}\n.line{fill:none;stroke-width:4;stroke-linejoin:round;stroke-linecap:round;transition:stroke-width var(--motion-short)}\n.inner{fill:none;stroke:var(--bg-card);stroke-width:1.6;stroke-linejoin:round}\n.wire.pair .line{stroke-width:7}\n.wire.opt .line{stroke-dasharray:9 6}\n.wire.plug .line{stroke-width:12;stroke-linecap:butt}\n.hit{fill:none;stroke:transparent;stroke-width:20;pointer-events:stroke;cursor:pointer}\n.wire:focus{outline:none}.wire:focus-visible .halo{stroke:var(--accent);stroke-opacity:.5}\n.wire:hover .line{stroke-width:6}.wire.pair:hover .line{stroke-width:9}.wire.plug:hover .line{stroke-width:14}\n.wire[data-cat=\"ac\"] .line{stroke:var(--w-ac)}\n.wire[data-cat=\"dc\"] .line{stroke:var(--w-dc)}\n.wire[data-cat=\"ctl\"] .line{stroke:var(--w-ctl)}\n.wire[data-cat=\"video\"] .line{stroke:var(--w-video)}\n.wire[data-cat=\"audio\"] .line{stroke:var(--w-audio)}\n.wire[data-cat=\"data\"] .line{stroke:var(--w-data)}\n.wire[data-cat=\"plug\"] .line{stroke:var(--w-plug)}\n.wire.off,.pdot.off{display:none}\nsvg.dim .wire:not(.hl),svg.dim .pdot:not(.hl){opacity:.12}\nsvg.dim .node:not(.hl){opacity:.4}\n.wire,.node,.pdot{transition:opacity var(--motion-medium) var(--motion-easing-standard)}\n.wire.flow .line{stroke-dasharray:12 9;animation:flow .9s linear infinite}\n@keyframes flow{to{stroke-dashoffset:-21}}\n@media (prefers-reduced-motion:reduce){.wire.flow .line{animation:none}*{transition:none!important}}\n.gpio-pin,.gpio-used.pin-off{fill:var(--m3-outline-variant)}\n\n\n.stage-wrap{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:16px;flex:1;min-height:0}\n#stage3{position:relative;min-height:520px;overflow:hidden;border-radius:var(--shape-lg)}\n#stage3 canvas{display:block;width:100%;height:100%;cursor:grab}\n#stage3 canvas:active{cursor:grabbing}\n.stage-fallback{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;color:var(--text-muted)}\n.slider{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--text-muted)}\n.slider input{flex:1;accent-color:var(--accent)}\n@media (max-width:1180px){.stage-wrap{grid-template-columns:1fr}#stage3{height:56vh;min-height:380px}}\n@media (max-width:820px){#stage3{height:52vh;min-height:320px}}\n\n\n.d-empty{color:var(--text-muted);margin:0}\n.d-cat{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--text-muted);font-weight:500}\n.d-title{margin:2px 0 0;font-size:22px;line-height:28px;font-weight:600}\n.d-rows{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0;font-size:14px}\n.d-rows dt{color:var(--text-muted)}\n.d-rows dd{margin:0}\n.ptable{width:100%;border-collapse:collapse;font-size:13px}\n.ptable th{text-align:left;font-weight:500;color:var(--text-muted);padding:6px 8px;border-bottom:1px solid var(--border-color);font-size:12px}\n.ptable td{padding:7px 8px;border-bottom:1px solid var(--border-color);vertical-align:top}\n.ptable td:first-child{font-family:var(--font-mono);font-size:12.5px;white-space:nowrap}\n.ptable tr:last-child td{border-bottom:0}\n.scroll-x{overflow-x:auto}\n.cable{display:flex;align-items:center;gap:8px;font-size:14px;padding:10px 12px;border-radius:var(--shape-md);background:var(--btn-bg)}\n.notes{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:14px}\n.notes li.warn::marker{color:var(--m3-error)}\n.list-btns{display:flex;flex-direction:column;gap:4px}\n.lbtn{display:flex;align-items:center;gap:10px;border:0;background:transparent;text-align:left;padding:8px 10px;border-radius:var(--shape-sm);cursor:pointer;font-size:14px}\n.lbtn:hover{background:var(--btn-hover)}\n.lbtn small{margin-left:auto;color:var(--text-muted);font-size:12px}\n.sec-t{font-size:13px;color:var(--text-muted);font-weight:500;margin:6px 0 0}\n\n\n.step-now{padding:14px;border-radius:var(--shape-md);background:var(--accent-light)}\n.step-now .n{font-family:var(--font-mono);font-size:12px;color:var(--accent)}\n.step-now h3{margin:2px 0 6px;font-size:18px;font-weight:600}\n.step-now p{margin:0;font-size:14px}\n.step-ctl{display:flex;gap:8px}\n.btn{border:0;padding:9px 14px;border-radius:var(--shape-sm);cursor:pointer;font-weight:500;font-size:14px;display:inline-flex;align-items:center;gap:6px}\n.btn-primary{background:var(--accent);color:#fff}\n.btn-primary:hover{background:var(--accent-hover)}\n.btn-secondary{background:var(--btn-bg);color:var(--text-muted)}\n.btn-secondary:hover{background:var(--btn-hover);color:var(--text-main)}\n.btn:disabled{opacity:.4;cursor:default}\n.steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}\n.steps button{width:100%;display:flex;gap:10px;align-items:baseline;border:0;background:transparent;text-align:left;padding:7px 10px;border-radius:var(--shape-sm);cursor:pointer;font-size:14px;color:var(--text-muted)}\n.steps button:hover{background:var(--btn-hover);color:var(--text-main)}\n.steps button.active{background:var(--btn-bg);color:var(--text-main)}\n.steps .k{font-family:var(--font-mono);font-size:12px;min-width:18px}\n\n\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:16px;align-items:start}\n.grid>*{min-width:0}\n.card{padding:20px;display:flex;flex-direction:column;gap:12px}\n.card h2{margin:0;font-size:18px;line-height:24px;font-weight:600}\n.card p{margin:0}\n.muted{color:var(--text-muted)}\n.seg{display:flex;flex-wrap:wrap;gap:6px}\n.seg .btn-secondary.active{background:var(--accent-light);color:var(--accent)}\npre{margin:0;padding:12px 14px;border-radius:var(--shape-md);background:var(--input-bg);border:1px solid var(--border-color);font:13px/1.6 var(--font-mono);overflow-x:auto;white-space:pre}\n.code-wrap{position:relative}\n.copy{position:absolute;top:6px;right:6px;padding:4px 8px;font-size:12px}\n.opt{display:grid;gap:4px;padding:12px 14px;border-radius:var(--shape-md);border:1px solid var(--border-color)}\n.opt strong{font-weight:600}\n.opt.rec{border-color:var(--accent);background:var(--accent-light)}\n.caution{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:var(--shape-md);background:var(--m3-error-container);color:var(--text-main)}\n.caution .material-symbols-outlined{color:var(--m3-error)}\n.progress{height:6px;border-radius:999px;background:var(--btn-bg);overflow:hidden}\n.progress>i{display:block;height:100%;background:var(--accent);width:0;transition:width var(--motion-medium) var(--motion-easing-standard)}\n.check{display:flex;gap:10px;align-items:flex-start;padding:8px 4px;border-bottom:1px solid var(--border-color);font-size:14px;cursor:pointer}\n.check:last-child{border-bottom:0}\n.check input{width:16px;height:16px;accent-color:var(--accent);margin-top:3px;flex-shrink:0}\n.check.done span{color:var(--text-muted);text-decoration:line-through}\ncode{font-family:var(--font-mono);font-size:.9em;background:var(--btn-bg);padding:1px 5px;border-radius:5px}\n.foot{color:var(--text-muted);font-size:13px;padding:0 4px 8px}\n\n@media (max-width:820px){\n  .app{flex-direction:column;height:auto;min-height:100vh;padding:12px 12px 100px}\n  .rail{position:fixed;left:12px;right:12px;bottom:12px;width:auto;height:74px;flex-direction:row;padding:0 10px;z-index:50;box-shadow:0 6px 20px rgba(0,0,0,.25)}\n  .logo{display:none}\n  .nav{flex-direction:row;justify-content:space-around;gap:4px}\n  .nav-item{width:auto;flex:1;padding:8px 0}\n  .rail-foot{margin:0 0 0 6px}\n  .main{overflow:visible}\n  .head h1{font-size:24px;line-height:32px}\n  .grid{grid-template-columns:1fr}\n}\n.cab-top{display:flex;gap:16px;align-items:center}\n.cab-x{width:112px;height:112px;flex-shrink:0;background:var(--input-bg);border:1px solid var(--border-color);border-radius:var(--shape-md);padding:6px}\n.cab-d{font-size:12.5px;color:var(--text-muted);margin-top:4px!important}\n.cab-loc{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 10px;padding:10px 12px;border-radius:var(--shape-md);background:var(--btn-bg)}\n.cab-loc .dot{margin-top:7px}\n.cab-loc small{display:block;font-family:var(--font-mono);font-size:12px;color:var(--text-muted)}\n.cab-loc .btn{grid-column:2;justify-self:start;margin-top:6px;padding:6px 10px;font-size:13px}\n.cab-locs{display:flex;flex-direction:column;gap:8px}\n\n.mbroot{background:transparent!important;color:var(--text-main);padding:0!important;font-family:var(--font-body);display:block!important;min-height:0!important;height:auto!important}\n.mbroot{}\n.mbroot{container-type:inline-size}\n.app{display:block!important;min-height:0!important;height:auto!important}.rail{display:none!important}\n.main{padding:0!important;height:auto!important;overflow:visible!important;max-width:none!important;margin:0!important}\n.view.active>.head h1,.view.active>.head p{display:none}\n.map-grid,.stage-wrap,.pwr-grid{grid-template-columns:minmax(0,1fr)!important}\n.side{position:static!important;max-height:none!important}\n.glass-card{box-shadow:none}\n@container (min-width:1000px){.map-grid,.stage-wrap{grid-template-columns:minmax(0,1.8fr) minmax(280px,1fr)!important;align-items:start}}",html:"\n<div class=\"app\">\n  <aside class=\"rail\" aria-label=\"Navegación\">\n    <div class=\"logo\" title=\"MacBerry Pi G3\">M.</div>\n    <nav class=\"nav\">\n      <button class=\"nav-item active\" data-view=\"map\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">cable</span>Mapa</button>\n      <button class=\"nav-item\" data-view=\"cab\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">electrical_services</span>Cables</button>\n      <button class=\"nav-item\" data-view=\"d3\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">deployed_code</span>3D</button>\n      <button class=\"nav-item\" data-view=\"pins\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">pin</span>Pines</button>\n      <button class=\"nav-item\" data-view=\"jump\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">settings_ethernet</span>Jumpers</button>\n      <button class=\"nav-item\" data-view=\"pi\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">developer_board</span>Pi 5</button>\n      <button class=\"nav-item\" data-view=\"power\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">bolt</span>Energía</button>\n      <button class=\"nav-item\" data-view=\"check\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">checklist</span>Pruebas</button>\n    </nav>\n    <div class=\"rail-foot\">\n      <button class=\"icon-btn\" id=\"themeBtn\" title=\"Cambiar tema\" aria-label=\"Cambiar tema\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">contrast</span></button>\n    </div>\n  </aside>\n\n  <main class=\"main\">\n    <!-- ============ MAPA ============ -->\n    <section class=\"view active\" id=\"view-map\">\n      <div class=\"head\">\n        <div>\n          <h1>Cableado MacBerry Pi G3</h1>\n          <p>Toca un cable o una placa para ver pines, calibre y precauciones. En Encendido puedes seguir la señal paso a paso.</p>\n        </div>\n        <div class=\"chips\" id=\"chips\"></div>\n      </div>\n      <div class=\"map-grid\">\n        <div class=\"glass-card map-card\"><svg id=\"map\" viewBox=\"0 0 1200 756\" role=\"img\" aria-label=\"Diagrama de conexiones entre el chasis del iMac, las placas J20, J22 y down converter, los módulos externos y la Raspberry Pi 5\"></svg></div>\n        <div class=\"glass-card side\" id=\"side\">\n          <div class=\"tabs\" role=\"tablist\">\n            <button class=\"tab active\" data-tab=\"detail\" role=\"tab\">Conexión</button>\n            <button class=\"tab\" data-tab=\"seq\" role=\"tab\">Encendido</button>\n          </div>\n          <div id=\"panel\"></div>\n        </div>\n      </div>\n    </section>\n\n    <!-- ============ CABLES ============ -->\n    <section class=\"view\" id=\"view-cab\">\n      <svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs><radialGradient id=\"kgCu\" cx=\".35\" cy=\".32\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffd2a8\"/><stop offset=\".45\" stop-color=\"#d57d42\"/><stop offset=\"1\" stop-color=\"#7f3d15\"/></radialGradient></defs></svg>\n      <div class=\"head\">\n        <div>\n          <h1>Cables de cobre entre placas</h1>\n          <p>Seis tipos de cable cubren todas las uniones por bornera. Cada tarjeta muestra el corte del cable, qué puedes reutilizar de casa y en qué bornas va. «Ver en el mapa» marca el tramo.</p>\n        </div>\n      </div>\n      <div class=\"glass-card card\"><h2>Resumen</h2><div id=\"cabSum\"></div><p class=\"muted\" style=\"font-size:14px\">Ya resuelto fuera de esta lista: La Pi usa su fuente oficial por USB-C. Los enchufes J20, J22 y PAV van directo, sin cable. El ventilador se enchufa al header M1 de la placa DC.</p></div>\n      <div class=\"grid\" id=\"cabGrid\"></div>\n      <p class=\"foot\">Largos: mide cada tramo en el chasis con un hilo cualquiera y agrega 5 cm para pelar y acomodar. En borneras de tornillo usa punteras en vez de estañar las puntas.</p>\n    </section>\n\n    <!-- ============ 3D ============ -->\n    <section class=\"view\" id=\"view-d3\">\n      <div class=\"head\">\n        <div>\n          <h1>Modelo 3D</h1>\n          <p>Las tres placas están a escala, con sus contornos y componentes leídos de los archivos KiCad. El chasis, la CRT y los módulos son esquemáticos: sirven para ubicar, no para medir.</p>\n        </div>\n        <div class=\"chips\" id=\"chips3\"></div>\n      </div>\n      <div class=\"stage-wrap\">\n        <div class=\"glass-card\" id=\"stage3\"><div class=\"stage-fallback\" id=\"fb3\">Cargando el modelo…</div></div>\n        <div class=\"glass-card side\">\n          <div class=\"seg\">\n            <button class=\"btn btn-secondary active\" id=\"tgChassis\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">deployed_code</span>Chasis</button>\n            <button class=\"btn btn-secondary active\" id=\"tgLabels\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">label</span>Etiquetas</button>\n            <button class=\"btn btn-secondary\" id=\"tgHome\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">restart_alt</span>Vista</button>\n          </div>\n          <label class=\"slider\">Separar<input type=\"range\" id=\"ex3\" min=\"0\" max=\"90\" value=\"0\"></label>\n          <div id=\"panel3\"></div>\n        </div>\n      </div>\n    </section>\n\n    <!-- ============ PINES ============ -->\n    <section class=\"view\" id=\"view-pins\">\n      <div class=\"head\">\n        <div>\n          <h1>Pines por conector</h1>\n          <p>Extraído de las netlists de los archivos KiCad y de los diagramas del repositorio. Los conectores del chasis se ven desde abajo del computador.</p>\n        </div>\n      </div>\n      <div class=\"caution\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">warning</span><div><strong>No uses las tablas de pines de Guía MacBerry Pi.md.</strong> No coinciden con los archivos KiCad ni con los diagramas del repo:\n        <ul class=\"notes\" style=\"margin-top:6px\">\n          <li>J20: RGB va en 17, 15 y 13 y la sincronía en 9 y 11. La guía los pone en 9, 11 y 13, y en 15 y 17. Además, 5 es DCO, 7 es PROT, 8 es −10 V y 19 es line sense.</li>\n          <li>J22: los 24 VAC están en 23 a 26 y el botón en 17. La guía pone la alterna en 1 a 4 y el botón en 6.</li>\n          <li>La placa analógica entrega 24 VAC, no 24/48, y \"PAV\" es el down converter, no la placa analógica.</li>\n        </ul></div></div>\n      <div class=\"seg\" id=\"pinSeg\"></div>\n      <div class=\"grid\" id=\"pinGrid\"></div>\n    </section>\n\n    <!-- ============ PI 5 ============ -->\n    <!-- ============ JUMPERS ============ -->\n    <section class=\"view\" id=\"view-jump\">\n      <div class=\"head\">\n        <div>\n          <h1>Jumpers de las tres placas</h1>\n          <p>Un jumper de soldadura (solder jumper) son dos o tres pastillas de cobre muy juntas. Por defecto quedan abiertas (sin conexión); un puente de estaño entre ellas las cierra. Todos van por la cara inferior de cada placa, junto al resto de los headers.</p>\n        </div>\n      </div>\n      <div class=\"grid\" id=\"jumpGrid\"></div>\n    </section>\n\n    <section class=\"view\" id=\"view-pi\">\n      <div class=\"head\">\n        <div>\n          <h1>Raspberry Pi 5 dentro del iMac</h1>\n          <p>La placa J20 ya inicializa el IVAD; la Pi solo aporta video, audio y, si quieres, ajustes por serial.</p>\n        </div>\n      </div>\n      <div class=\"grid\" id=\"piGrid\"></div>\n    </section>\n\n    <!-- ============ ENERGÍA (alternativas) ============ -->\n    <section class=\"view\" id=\"view-power\">\n      <div class=\"head\">\n        <div>\n          <h1>Otras formas de alimentar la Pi 5</h1>\n          <p>La guía usa por defecto la fuente oficial de la Pi 5 (opción F). Aquí están las alternativas revisadas: desde el riel conmutado, por USB-C o con un conversor aparte.</p>\n        </div>\n      </div>\n      <div class=\"scroll-x\"><table class=\"ptable\" id=\"powerCompare\"></table></div>\n      <div class=\"grid\" id=\"powerGrid\"></div>\n    </section>\n\n    <!-- ============ PRUEBAS ============ -->\n    <section class=\"view\" id=\"view-check\">\n      <div class=\"head\">\n        <div>\n          <h1>Pruebas antes de cerrar el chasis</h1>\n          <p>El avance se guarda en este navegador.</p>\n        </div>\n        <button class=\"btn btn-secondary\" id=\"resetChecks\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">restart_alt</span>Reiniciar</button>\n      </div>\n      <div class=\"caution\"><span class=\"material-symbols-outlined\" aria-hidden=\"true\">bolt</span><div><strong>Alto voltaje.</strong> La CRT y el cable del flyback retienen carga aunque el iMac esté desenchufado. Trabaja con una sola mano cerca de la placa analógica y descarga el ánodo antes de meter las manos.</div></div>\n      <div class=\"progress\" aria-hidden=\"true\"><i id=\"progBar\"></i></div>\n      <div class=\"grid\" id=\"checkGrid\"></div>\n      <p class=\"foot\">Fuente: carpeta imac_g3_ivad_board_init en Proyectos (Drive), equivalente al commit af7c43a del repo más la traducción al español y la migración de las placas a KiCad 8, sin cambios de componentes ni posiciones. Se revisaron netlists, esquemáticos PDF, firmware, BOM y diagramas.</p>\n    </section>\n  </main>\n</div>\n\n\n",run:function(document,window,requestAnimationFrame,getComputedStyle,localStorage,VIEW,BOARDS_DATA,root){
{

(function(){
"use strict";

/* ================= Datos ================= */
const CATS = {
  ac:{name:"24 VAC", color:"--w-ac"},
  dc:{name:"Energía DC", color:"--w-dc"},
  ctl:{name:"Control", color:"--w-ctl"},
  video:{name:"Video", color:"--w-video"},
  audio:{name:"Audio", color:"--w-audio"},
  data:{name:"Datos", color:"--w-data"},
  plug:{name:"Enchufe directo", color:"--w-plug"}
};

const NODES = [
  {id:"chJ20", kind:"chassis", x:24, y:30, w:190, h:225, title:"Cable J20", sub:"desde la placa analógica",
   lines:["1–2   I2C del IVAD","5     DCO","6     5 V trickle","9–18  RGB y sync","10/12 PFW, LPIACT"],
   desc:"Arnés de 20 pines que antes iba a la placa lógica. Lleva el I2C del IVAD, el video analógico, el 5 V trickle y las señales de encendido. Se enchufa directo a la placa J20."},
  {id:"chJ22", kind:"chassis", x:24, y:280, w:190, h:210, title:"Cable J22", sub:"panel frontal y audio",
   lines:["3     micrófono","5–10  audífonos","13–16 parlantes","17–20 botón y LEDs","23–26 24 VAC"],
   desc:"Arnés de 26 pines con botón, LEDs, parlantes, jacks de audífonos, micrófono y los 24 VAC de la placa analógica. Se enchufa directo a la placa J22."},
  {id:"pav", kind:"chassis", x:24, y:520, w:190, h:220, title:"Down converter", sub:"placa PAV original, J7",
   lines:["24 VAC de entrada","DCO habilita rieles","+3.3 / +5 / +12 V","+8 / +15 V standby"],
   desc:"Fuente original del iMac. Convierte 24 VAC en voltajes de placa madre. Los rieles standby existen siempre; +3.3, +5 y +12 V solo se activan con DCO."},
  {id:"bJ20", kind:"board", x:300, y:30, w:240, h:225, title:"Placa J20", sub:"Rev 3, ATmega328P y relé LCC110",
   ports:[{y:100,l:"J1-1  Botón"},{y:124,l:"J1-5  DCO"},{y:148,l:"J1-6  LED"},{y:176,l:"J4  VGA DB15"},{y:204,l:"J5  UART y ▶"}],
   desc:"El cerebro: el ATmega inicializa el IVAD por I2C (0x46 y 0x53), responde EDID en 0x50, lee el botón y enciende la CRT con el relé LCC110. Vive del 5 V trickle, así que funciona con la CRT apagada. El header J2 va soldado por la cara inferior."},
  {id:"bJ22", kind:"board", x:300, y:280, w:240, h:210, title:"Placa J22", sub:"Rev 2, bornera J2 y jack de mic",
   ports:[{y:352,l:"J2-1/2  24 VAC"},{y:374,l:"J2-3  LED verde"},{y:396,l:"J2-4  Botón"},{y:418,l:"J2-5  LED ámbar"},{y:440,l:"J2-6  GND",free:true},{y:466,l:"J2-7…10  Parlantes"}],
   desc:"Placa pasiva: solo expone botón, LEDs (con sus 220 Ω), parlantes, audífonos, micrófono y 24 VAC. No tiene amplificador, así que los parlantes necesitan uno externo. El header J1 y los jumpers del micrófono van por la cara inferior."},
  {id:"bDC", kind:"board", x:300, y:520, w:240, h:220, title:"Placa down converter", sub:"Rev 1, borneras J1 y J2",
   ports:[{y:592,l:"J2-1  DCO"},{y:614,l:"J2-3/4  24 VAC"},{y:646,l:"J1-5  +5 V",free:true},{y:668,l:"J1-6/2  +5 V",free:true},{y:692,l:"J1-3/4  +12 V",free:true},{y:714,l:"J1-7/8  +3.3 V",free:true}],
   desc:"Breakout pasivo del conector J7 del PAV. Recibe 24 VAC y DCO, y entrega los rieles en borneras. Trae header de ventilador con JP1 para elegir 5 V o 12 V."},
  {id:"adp", kind:"module", x:680, y:30, w:190, h:150, title:"Adaptador HDMI→VGA", sub:"con salida de audio 3.5 mm",
   labels:[{x:694,y:132,t:"VGA",a:"start"},{x:856,y:112,t:"HDMI",a:"end"},{x:785,y:172,t:"audio",a:"start"}],
   desc:"Convierte la salida HDMI de la Pi a VGA para la J20. Elige uno con jack de audio: te ahorra el extractor HDMI aparte, porque la Pi 5 no tiene salida analógica."},
  {id:"amp", kind:"module", x:680, y:330, w:190, h:140, titleDy:54, title:"Amplificador", sub:"PAM8403, 5 V estéreo",
   labels:[{x:785,y:352,t:"entrada L/R",a:"start"},{x:694,y:432,t:"salida",a:"start"},{x:785,y:462,t:"5 V",a:"start"}],
   desc:"Clase D estéreo de 5 V, hasta 3 W por canal en 4 Ω: calza con los parlantes originales de 28 mm. Sus salidas son BTL, así que ningún terminal de parlante va a GND."},
  {id:"io", kind:"module", x:680, y:575, w:190, h:150, titleDy:54, title:"Panel IO", sub:"botones ▶ y 2 (P3)",
   labels:[{x:694,y:604,t:"▶",a:"start"},{x:856,y:694,t:"botón 2",a:"end"}],
   desc:"Placa de botones del panel IO (opcional, paso 7.7). ▶ actúa sobre la CRT (dos pulsaciones cortas: Pi en reposo); el botón 2 cambia los ajustes de imagen mediante un programa en la Pi."},
  {id:"pi", kind:"pi", x:950, y:200, w:226, h:400, title:"Raspberry Pi 5", sub:"4 GB",
   ports:[{y:262,l:"J2 encendido"},{y:280,l:"micro-HDMI 0"},{y:470,l:"pines 4/6 → amp."},{y:520,l:"pines 8/10/14"},{y:548,l:"pin 16"},{y:578,l:"pines 11/9"}],
   lines:[{y:360,t:"HDMI 0 junto al USB-C"},{y:380,t:"sin audio analógico"},{y:400,t:"fuente oficial"},{y:418,t:"5 V / 5 A"}],
   desc:"Se alimenta con su fuente oficial, saca video y audio por micro-HDMI 0 y, opcionalmente, conversa con el ATmega por UART para ajustar geometría y brillo."}
];

const CONNS = [
  {id:"p-j20", cat:"plug", a:"chJ20", b:"bJ20", pts:[[214,142],[300,142]], title:"Cable J20 ↔ placa J20",
   from:"Arnés J20 del chasis", to:"Placa J20, header J2 (2×10)",
   rows:[["1 / 2","SDA / SCL IVAD","ATmega D4 / D5"],["5","DCO","J1-5"],["6","5 V trickle","ATmega, relé"],["7 / 8","PROT / −10 V","J1-4 / J1-3"],["9 / 11","H / V-SYNC","J4-13 / J4-14"],["10, 12","PFW, LPIACT","relé, J1-6"],["13 / 15 / 17","Azul / verde / rojo","J4-3 / 2 / 1"]],
   cable:"Enchufe directo, sin cables", notes:["Header macho 2×10 (TSW-110-23-G-D) soldado por la cara inferior de la placa. Revisa la orientación del pin 1 antes de presionar.","Tabla completa en la vista Pines."]},
  {id:"p-j22", cat:"plug", a:"chJ22", b:"bJ22", pts:[[214,385],[300,385]], title:"Cable J22 ↔ placa J22",
   from:"Arnés J22 del chasis", to:"Placa J22, header J1 (2×13)",
   rows:[["13–16","Parlantes","J2-7…10"],["17","Botón","J2-4"],["18","Común","GND"],["19 / 20","LED verde / ámbar","R1 / R2 220 Ω → J2-3 / J2-5"],["23–26","24 VAC","J2-1 / J2-2"],["5–10","Audífonos","J4"]],
   cable:"Enchufe directo, sin cables", notes:["Header macho 2×13 (929665-02-13-I) soldado por la cara inferior de la placa.","Los tornillos de montaje son GND común con el chasis: apriétalos bien."]},
  {id:"p-pav", cat:"plug", a:"pav", b:"bDC", pts:[[214,630],[300,630]], title:"PAV J7 ↔ placa down converter",
   from:"Conector J7 de la placa PAV", to:"Placa down converter, J7",
   rows:[["8–11","24 VAC","J2-3 / J2-4"],["5","DCO","J2-1"],["14, 15, 24","+5 V","J1-5/6"],["13","+12 V","J1-3/4"],["1, 18–21","+3.3 V","J1-7/8"],["22 / 12","+8 V / +15 V standby","J1-9 / J1-10"]],
   cable:"Enchufe directo, sin cables", notes:["Numeración Molex, no la de LG/Apple (ver Pines).","Header Molex Micro-Fit 3.0 43045-2400 en ángulo recto, según la BOM del repo (DigiKey WM4728-ND). Es el header de PCB, no la carcasa 43020."]},
  {id:"c-ac", cat:"ac", pair:true, a:"bJ22", b:"bDC", pts:[[540,352],[590,352],[590,614],[540,614]], title:"24 VAC al down converter",
   from:"Placa J22, J2-1 y J2-2", to:"Placa down converter, J2-4 y J2-3",
   rows:[["J22 J2-1 +AC","DC J2-4 +AC","chasis J22-24/26"],["J22 J2-2 −AC","DC J2-3 −AC","chasis J22-23/25"]],
   cable:"Par trenzado 18–20 AWG", notes:["Es alterna: mídela con el multímetro en VAC.","Está presente siempre que el iMac esté enchufado y alimenta los rieles standby del PAV."]},
  {id:"c-dco", cat:"ctl", a:"bJ20", b:"bDC", pts:[[540,124],[620,124],[620,592],[540,592]], title:"DCO: encendido del down converter",
   from:"Placa J20, J1-5", to:"Placa down converter, J2-1",
   rows:[["J20 J1-5","DC J2-1","chasis J20-5 → PAV J7-5"]],
   cable:"24–26 AWG", notes:["La placa analógica activa DCO cuando la CRT enciende. La J20 solo lo lleva a su bornera.","Sin este cable no aparecen +3.3, +5 ni +12 V, y la Pi no arranca."]},
  {id:"c-btn", cat:"ctl", a:"bJ22", b:"bJ20", pts:[[540,396],[572,396],[572,100],[540,100]], title:"Botón de encendido",
   from:"Placa J22, J2-4", to:"Placa J20, J1-1",
   rows:[["J22 J2-4","J20 J1-1","chasis J22-17 → ATmega D3"]],
   cable:"24–26 AWG", notes:["El botón cierra a GND (común en chasis J22-18). La J20 tiene pull-up de 10 kΩ al 5 V trickle.","El firmware actúa al soltar: alterna CRT encendida y apagada."]},
  {id:"c-led", cat:"ctl", a:"bJ20", b:"bJ22", pts:[[540,148],[556,148],[556,374],[540,374]], title:"LED verde de encendido",
   from:"Placa J20, J1-6", to:"Placa J22, J2-3",
   rows:[["J20 J1-6","J22 J2-3","relé → R1 220 Ω → chasis J22-19"]],
   cable:"24–26 AWG", notes:["Con la CRT encendida la línea queda en 5 V; apagada, en GND.","La resistencia ya está en la J22: no agregues otra."]},
  {id:"c-vga", cat:"video", a:"adp", b:"bJ20", pts:[[540,176],[650,176],[650,128],[680,128]], title:"Video VGA",
   from:"Adaptador HDMI→VGA", to:"Placa J20, J4 (DB15 hembra)",
   rows:[["DB15-1 / 2 / 3","Rojo / verde / azul","chasis J20-17 / 15 / 13"],["DB15-13","H-SYNC","chasis J20-9"],["DB15-14","V-SYNC","chasis J20-11 y D10 (JP3)"],["DB15-5…8, 10","GND","GND de video"],["DB15-12 / 15","DDC (EDID)","ATmega A4 / A5 vía JP1 / JP2"],["DB15-9","+5 V del equipo","ATmega vía D2"]],
   cable:"VGA macho-macho corto, con ferrita", notes:["Suelda JP3: el ATmega vigila VSYNC y apaga la CRT tras unos 3 minutos sin señal.","JP1 y JP2 activan el EDID del iMac, pero casi ningún adaptador lo reenvía a la Pi. Por eso el modo se fuerza en cmdline.txt."]},
  {id:"c-hdmi", cat:"video", a:"pi", b:"adp", pts:[[950,280],[925,280],[925,108],[870,108]], title:"HDMI de la Pi al adaptador",
   from:"Raspberry Pi 5, micro-HDMI 0", to:"Adaptador, entrada HDMI",
   rows:[["micro-HDMI 0","HDMI in","video + audio digital"]],
   cable:"micro-HDMI a HDMI corto o adaptador rígido", notes:["Modo 1024×768 a 72 Hz (75 Hz sin audio). El EDID original de la CRT declara 1024×768@75, 800×600@95 y 640×480@117 (con el EDID con audio de utilidades/ajustes_pi se usa 72 Hz), todos cerca de 60 kHz horizontal; 1024×768 a 60 Hz queda fuera."]},
  {id:"c-aud", cat:"audio", a:"adp", b:"amp", pts:[[775,180],[775,330]], title:"Audio analógico al amplificador",
   from:"Adaptador, jack 3.5 mm", to:"PAM8403, entradas L, R y GND",
   rows:[["Punta","L in",""],["Anillo","R in",""],["Manga","GND",""]],
   cable:"Cable 3.5 mm blindado de 3 hilos", notes:["Si el adaptador no tiene jack, intercala un extractor de audio HDMI entre la Pi y el adaptador.","Si escuchas zumbido, une el GND de entrada al GND del amplificador en un solo punto."]},
  {id:"c-spk", cat:"audio", pair:true, a:"amp", b:"bJ22", pts:[[540,466],[660,466],[660,420],[680,420]], title:"Parlantes",
   from:"PAM8403, salidas", to:"Placa J22, J2-7 a J2-10",
   rows:[["L−","J22 J2-7","chasis J22-16"],["L+","J22 J2-8","chasis J22-14"],["R−","J22 J2-9","chasis J22-15"],["R+","J22 J2-10","chasis J22-13"]],
   cable:"22 AWG, 4 hilos, respeta polaridad", notes:["El PAM8403 es BTL: las salidas − no son GND. No las unas entre sí ni a tierra.","La J22 no amplifica; solo lleva estos cables a los parlantes originales de 28 mm y 4 Ω."]},
  {id:"c-5vamp", cat:"dc", pair:true, a:"pi", b:"amp", pts:[[950,470],[930,470],[930,450],[870,450]], title:"+5 V al amplificador",
   from:"Raspberry Pi 5, pines 4 y 6", to:"PAM8403, VCC y GND",
   rows:[["Pi pin 4 +5 V","VCC",""],["Pi pin 6 GND","GND",""]],
   cable:"22 AWG o Dupont", notes:["El amplificador queda encendido mientras la Pi tenga energía.","Es posible conectar el amplificador directamente a la Down Converter (J1-6 y J1-2), pero se requiere una placa capaz de manejar subidas de voltaje. Un módulo PAM8403 común admite 5,5 V como máximo de trabajo y puede quemarse."]},
  {id:"c-uart", cat:"data", opt:true, a:"bJ20", b:"pi", pts:[[540,204],[636,204],[636,316],[930,316],[930,520],[950,520]], title:"Ajuste de imagen por serial (opcional)",
   from:"Placa J20, headers J5 y J3", to:"Raspberry Pi 5, pines 8, 10 y 14",
   rows:[["J20 J5-5 TX (5 V)","Pi pin 10 GPIO15 RXD","1 kΩ y 2 kΩ, o 2,2 kΩ y 2,2 kΩ (serie y a GND)"],["Pi pin 8 GPIO14 TXD","J20 J5-3 RX","directo"],["Pi pin 14 GND","J20 J3-6 GND","referencia del serial"]],
   cable:"26 AWG, 3 hilos y dos resistencias", notes:["Sin el divisor, los 5 V del ATmega pueden dañar la GPIO de la Pi.","J5 no tiene GND: toma la referencia de J3-6, igual que el adaptador USB-serial de la foto del repo.","115200 baudios en /dev/ttyAMA0. Los comandos están en la vista Pi 5."]},
  {id:"c-io-play", cat:"ctl", opt:true, a:"bJ20", b:"io", pts:[[540,216],[606,216],[606,600],[680,600]], title:"Botón ▶ del panel IO (opcional)",
   from:"Placa de botones, P3 (▶ y COM)", to:"Placa J20, J5-4 y J3-6",
   rows:[["P3 ▶","J20 J5-4 (PB0)","corta: CRT · dos cortas: reposo · 2 s: re-init"],["P3 COM","J20 J3-6 GND","común de los dos botones"]],
   cable:"24–26 AWG", notes:["El orden de los pines de P3 no está documentado: mídelo con continuidad antes de soldar.","Necesita el firmware del repositorio (paso 9.7). Ya no va a J1-1 ni lleva diodo.","Diseño sin probar en hardware."]},
  {id:"c-io-b2", cat:"ctl", opt:true, a:"io", b:"pi", pts:[[870,690],[910,690],[910,578],[950,578]], title:"Botón 2 del panel IO (opcional)",
   from:"Placa de botones, P3 (botón 2 y COM)", to:"Raspberry Pi 5, pin 11 (GPIO17) y pin 9",
   rows:[["P3 botón 2","Pi pin 11 GPIO17",""],["J20 J3-6 GND","Pi pin 9 GND","tierra común con COM"]],
   cable:"24–26 AWG", notes:["Necesita el programa de la Pi (paso 7.7) y el enlace serie con la J20.","Diseño sin probar en hardware."]},
  {id:"c-front", cat:"ctl", opt:true, a:"bJ22", b:"pi", pts:[[540,396],[576,396],[576,262],[950,262]], title:"Botón frontal a la Pi, con diodo D2",
   from:"Placa J22, J2-4", to:"Raspberry Pi 5, header J2",
   rows:[["J22 J2-4","Pi J2 (señal)","diodo D2 1N5819: ánodo en J2, barra hacia el botón"],["J22 J2-4","J20 J1-1","directo"]],
   cable:"24–26 AWG y 1 diodo 1N5819", notes:["No unas J2 directo con J20 J1-1: ese punto está a 5 V.","Pulsación corta: enciende la CRT y arranca o despierta la Pi. Mantenido 2 s: apaga ambas. Detalle en el paso 9.7."]},
  {id:"c-amber", cat:"ctl", opt:true, a:"pi", b:"bJ22", pts:[[540,418],[646,418],[646,506],[915,506],[915,548],[950,548]], title:"LED ámbar desde la Pi (opcional)",
   from:"Raspberry Pi 5, pin 16 (GPIO23)", to:"Placa J22, J2-5",
   rows:[["Pi pin 16 GPIO23","J22 J2-5","R2 220 Ω → chasis J22-20"]],
   cable:"26 AWG", notes:["No está en el diseño original: es una propuesta para usar el LED ámbar como indicador de estado.","La resistencia ya está en la J22; con 3.3 V circulan unos 5 mA."]}
];

const STEPS = [
  {t:"Reposo", d:"Con el iMac enchufado, la placa analógica entrega 5 V trickle al ATmega y 24 VAC al down converter. Solo están activos los rieles standby.", hl:["p-j20","p-j22","c-ac","p-pav"]},
  {t:"Presionas el botón", d:"La señal va de J22 J2-4 a J20 J1-1 y llega al pin D3 del ATmega. Con la CRT apagada, una pulsación corta la enciende al soltar.", hl:["p-j22","c-btn"]},
  {t:"Relé y LED verde", d:"D7 activa el LCC110, que une el 5 V trickle con PFW y LPIACT (chasis J20-10 y 12). La CRT enciende y el LED verde se prende por J20 J1-6 → J22 J2-3.", hl:["p-j20","c-led","p-j22"]},
  {t:"DCO habilita energía", d:"La placa analógica activa DCO (chasis J20-5). Pasa por J20 J1-5 a la placa down converter y el PAV habilita +3.3, +5 y +12 V.", hl:["p-j20","c-dco","p-pav"]},
  {t:"Inicialización del IVAD", d:"500 ms después, el ATmega envía la secuencia I2C por D4 y D5 (chasis J20-1 y 2) y carga desde la EEPROM la geometría y el brillo guardados.", hl:["p-j20"]},
  {t:"Arrancan la Pi y el amplificador", d:"La Pi ya tiene energía de su fuente oficial y alimenta el PAM8403 por los pines 4 y 6; tarda unos segundos en sacar imagen; el ATmega le da hasta 3 minutos.", hl:["c-5vamp"]},
  {t:"Imagen", d:"HDMI → adaptador → VGA → J20 J4 → chasis J20 (RGB en 13, 15 y 17; sync en 9 y 11). El ATmega empieza a contar pulsos de VSYNC.", hl:["c-hdmi","c-vga","p-j20"]},
  {t:"Sonido", d:"Audio del adaptador → PAM8403 → J22 J2-7 a J2-10 → parlantes (chasis J22-13 a 16).", hl:["c-aud","c-spk","p-j22"]},
  {t:"Apagado", d:"Apaga la Pi con sudo poweroff. Sin VSYNC, el ATmega apaga la CRT y los rieles en unos 3 minutos. La Pi sigue alimentada por su fuente. Para apagar ambas, mantén el botón frontal 2 s.", hl:["c-vga","c-btn"]}
];

const PINS = {
  "ch-j20":{name:"Cable J20", cards:[{t:"Arnés J20 del chasis (20 pines)", s:"Se enchufa a la placa J20, header J2 (cara inferior).", h:["Pin","Señal","En la placa J20"], rows:[
    ["1","SDA IVAD","ATmega D4 (pin 6)"],["2","SCL IVAD","ATmega D5 (pin 11)"],["3, 4","GND","GND"],["5","DCO","J1-5"],["6","5 V trickle","ATmega (D1), relé, J3-2"],["7","PROT","J1-4, 10 kΩ a GND"],["8","−10 V","J1-3"],["9","H-SYNC","J4-13"],["10","PFW","relé LCC110"],["11","V-SYNC","J4-14, D10 vía JP3"],["12","LPIACT: L1 LP","relé LCC110, J1-6"],["13","Azul","J4-3"],["14","GND azul","GND"],["15","Verde","J4-2"],["16","GND verde","GND"],["17","Rojo","J4-1"],["18","GND rojo","GND"],["19","Line sense","J1-2"],["20","GND","GND"]]},
    {t:"Encendido manual (sin placa J20)", s:"Referencia del README para pruebas.", h:["Acción","Pines",""], rows:[["Encender","unir 6, 10 y 12","luego enviar la init"],["Apagar","desconectar 6",""]]}]},
  "ch-j22":{name:"Cable J22", cards:[{t:"Arnés J22 del chasis (26 pines)", s:"Se enchufa a la placa J22, header J1 (cara inferior).", h:["Pin","Señal","En la placa J22"], rows:[
    ["1, 2","Mic − y blindaje","GND"],["3","Mic +","JP2 → jack J3"],["4, 11","GND audífonos","GND"],["5","H2 derecho","J4-1"],["6","H2 izquierdo","J4-2"],["7","H2 sense","J4-3"],["8","H1 sense","J4-4"],["9","H1 derecho","J4-5"],["10","H1 izquierdo","J4-6"],["12, 21, 22","NC","—"],["13","+ parlante derecho","J2-10"],["14","+ parlante izquierdo","J2-8"],["15","− parlante derecho","J2-9"],["16","− parlante izquierdo","J2-7"],["17","Botón","J2-4"],["18","Común botón y LEDs","GND"],["19","LED verde","R1 220 Ω → J2-3"],["20","LED ámbar","R2 220 Ω → J2-5"],["23, 25","AC −","J2-2"],["24, 26","AC +","J2-1"]]}]},
  "pav":{name:"PAV J7", cards:[{t:"Conector J7 del down converter (24 pines)", s:"Numeración Molex usada en el esquemático; entre paréntesis, la de LG/Apple.", h:["Molex (LG)","Señal","En la placa DC"], rows:[
    ["1 (1)","+3.3 V","J1-7/8"],["2 (3), 3 (5)","GND","J1-1/2"],["4 (7)","PT","J2-2"],["5 (9)","DCO","J2-1"],["6 (11), 7 (13)","GND","J1-1/2"],["8 (15), 9 (17)","AC −","J2-3"],["10 (19), 11 (21)","AC +","J2-4"],["12 (23)","+15 V standby, +24 V encendido","J1-10"],["13 (2)","+12 V","J1-3/4"],["14 (4), 15 (6)","+5 V","J1-5/6"],["16 (8), 17 (10)","GND","J1-1/2"],["18–21 (12–18)","+3.3 V","J1-7/8"],["22 (20)","+8 V standby, +12 V encendido","J1-9"],["23 (22)","GND","J1-1/2"],["24 (24)","+5 V","J1-5/6"]]}]},
  "b-j20":{name:"Placa J20", cards:[
    {t:"J1, bornera de 6", s:"De izquierda a derecha en la serigrafía: LED, DCO, PROT, −10 V, SENSE, botón.", h:["Borne","Señal","Conecta con"], rows:[["1","Botón (D3, pull-up 10 kΩ)","J22 J2-4"],["2","Line sense","libre"],["3","−10 V","libre"],["4","PROT (5 V apaga todo)","libre"],["5","DCO","DC J2-1"],["6","LED de encendido","J22 J2-3"]]},
    {t:"J4, VGA DB15 hembra", s:"Entrada de video desde el adaptador.", h:["Pin","Señal","Destino"], rows:[["1 / 2 / 3","Rojo / verde / azul","chasis J20-17 / 15 / 13"],["4, 11","NC","—"],["5–8, 10","GND","GND"],["9","+5 V del equipo","ATmega vía D2"],["12","SDA DDC","ATmega A4 vía JP1"],["13","H-SYNC","chasis J20-9"],["14","V-SYNC","chasis J20-11, D10 vía JP3"],["15","SCL DDC","ATmega A5 vía JP2"]]},
    {t:"J5, header 2×3", s:"Serial y pines libres del ATmega. Niveles de 5 V.", h:["Pin","Señal","Uso"], rows:[["1","SDA equipo (A4)","EDID"],["2","SCL equipo (A5)","EDID"],["3","RX serial (D0)","← Pi pin 8"],["4","PB0 (D8)","← ▶ del panel IO (opcional)"],["5","TX serial (D1)","→ divisor → Pi pin 10"],["6","PB1 (D9)","libre"]]},
    {t:"J3, programación ISP", s:"Arduino Uno con el sketch ArduinoISP, según el diagrama del repo. Ese diagrama no conecta 5 V: la placa se alimenta del 5 V trickle instalada en el iMac.", h:["J3","Señal","Arduino Uno"], rows:[["1","MISO","D12"],["2","5 V trickle","no conectar"],["3","SCK","D13"],["4","MOSI","D11"],["5","RESET","D10"],["6","GND","GND (y referencia del UART)"]]},
    {t:"Relé LCC110 y jumpers", s:"Relé de estado sólido 1 Form C, confirmado en el esquemático Rev 3.", h:["Ref.","Función","Nota"], rows:[["U2-2 / 3","LED del relé","D7 y R4 220 Ω a GND"],["U2-5 (NO)","5 V trickle","se une al común con D7 en alto"],["U2-6 / 7 (común)","PFW, LPIACT, J1-6","chasis J20-10 y 12"],["U2-8 (NC)","GND","mantiene la CRT apagada en reposo"],["JP1 / JP2","VGA 12 / 15 ↔ A4 / A5","EDID"],["JP3","V-SYNC ↔ D10","suéldalo"],["J2 2×10","header al arnés","cara inferior"]]}]},
  "b-j22":{name:"Placa J22", cards:[
    {t:"J2, bornera de 10", s:"Orden de la serigrafía, de izquierda a derecha.", h:["Borne","Señal","Conecta con"], rows:[["1","+AC","DC J2-4"],["2","−AC","DC J2-3"],["3","LED verde (220 Ω)","J20 J1-6"],["4","Botón","J20 J1-1"],["5","LED ámbar (220 Ω)","libre o Pi pin 16"],["6","GND","libre"],["7","− izquierdo","amp. L−"],["8","+ izquierdo","amp. L+"],["9","− derecho","amp. R−"],["10","+ derecho","amp. R+"]]},
    {t:"J4, audífonos frontales", s:"Van a los jacks del chasis. La placa es pasiva: para que suenen hay que traer aquí una salida de audífonos (tierra: J2-6).", h:["Pin","Señal",""], rows:[["1","H2 derecho",""],["2","H2 izquierdo",""],["3","H2 sense",""],["4","H1 sense",""],["5","H1 derecho",""],["6","H1 izquierdo",""]]},
    {t:"Micrófono, J3 y jumpers", s:"Según la nota del esquemático Rev 2. Solo si usarás el micrófono del chasis con una tarjeta de sonido USB. Los pads están en la cara inferior.", h:["Modo o ref.","Qué soldar o qué hace",""], rows:[["Con circuito (electret)","JP1 y JP2 pads 1–2",""],["Directo al equipo","JP2 pads 2–3, JP1 abierto",""],["JP3","solo para probar 5 V: no lo sueldes",""],["J3 punta","señal del micrófono",""],["J3 anillo","polarización (R3 2.2 kΩ, C1 1 µF)",""],["J3 manga","GND",""],["J1 2×13","header al arnés, cara inferior",""]]}]},
  "b-dc":{name:"Placa DC", cards:[
    {t:"J1, bornera de 10", s:"Rieles de salida.", h:["Borne","Riel","Uso propuesto"], rows:[["1","GND","libre"],["2","GND","libre"],["3, 4","+12 V","libre"],["5","+5 V","libre"],["6","+5 V","libre"],["7, 8","+3.3 V","libre"],["9","+8 V standby, +12 V encendido","libre"],["10","+15 V standby, +24 V encendido","opción B de alimentación"]]},
    {t:"J2, bornera de 4", s:"En la serigrafía: +AC, −AC, PT, DCO.", h:["Borne","Señal","Conecta con"], rows:[["1","DCO","J20 J1-5"],["2","PT","libre"],["3","−AC","J22 J2-2"],["4","+AC","J22 J2-1"]]},
    {t:"Ventilador", s:"Header de 4 pines con PWM y tacómetro en puntos de prueba.", h:["Ref.","Función",""], rows:[["M1-1","GND",""],["M1-2","V ventilador (JP1)",""],["M1-3 / TP1","tacómetro",""],["M1-4 / TP2","PWM",""],["JP1","puente a +5 V o a +12 V",""]]}]},
  "pi":{name:"Pi 5", cards:[
    {t:"GPIO usados", s:"Propuesta para esta integración.", h:["Pin","Función","Conecta con"], rows:[["8","GPIO14 TXD","J20 J5-3 (opcional)"],["10","GPIO15 RXD","divisor ← J20 J5-5 (opcional)"],["14","GND","J20 J3-6 (opcional)"],["16","GPIO23","J22 J2-5 (opcional)"]]},
    {t:"Puertos", s:"", h:["Puerto","Uso",""], rows:[["micro-HDMI 0","video y audio al adaptador",""],["USB-A","energía del adaptador (si la pide)",""],["USB-C","fuente oficial de la Pi 5",""]]}]}
};

const JUMP_CARDS = [
  {t:"Placa J20 — JP1 y JP2, EDID por DDC", badge:"Recomendado soldar",
   html:()=>`<p>El VGA lleva dos líneas extra, SDA y SCL (pines 12 y 15 del DB15), llamadas DDC. Por ahí un monitor le informa al equipo su resolución nativa (EDID). Estos jumpers deciden si esas líneas del cable VGA quedan conectadas al ATmega para que responda ese EDID.</p>
    ${table(["Jumper","Une","Efecto al soldar"],[["JP1","DB15-12 (SDA) ↔ ATmega A4","el ATmega puede recibir/responder por SDA"],["JP2","DB15-15 (SCL) ↔ ATmega A5","el ATmega puede recibir/responder por SCL"]])}
    <p class="muted"><strong>Recomendación:</strong> suelda ambos. Sin ellos el equipo no recibe ningún EDID por el cable VGA y depende solo de lo que fuerces en <code>cmdline.txt</code>. La mayoría de los adaptadores HDMI→VGA de todas formas no reenvían ese EDID hacia la Pi, así que el efecto práctico es chico, pero soldarlos no tiene contras y mantiene la placa fiel al diseño original.</p>
    <p><strong>Cómo soldar:</strong> con el cautín, une las dos pastillas de cada jumper con una gota de estaño hasta que quede un puente continuo entre ambas.</p>`},
  {t:"Placa J20 — JP3, apagado automático por VSYNC", badge:"Soldar siempre",
   html:()=>`<p>Une la señal V-SYNC del VGA con el pin D10 del ATmega. Es lo que le permite al microcontrolador contar los pulsos de sincronismo vertical y notar cuándo el equipo dejó de mandar video.</p>
    ${table(["Jumper","Une","Efecto al soldar"],[["JP3","V-SYNC ↔ ATmega D10","el firmware puede monitorear VSYNC"]])}
    <p class="muted"><strong>Este jumper sí es obligatorio.</strong> Sin él, la CRT nunca se apaga sola: solo la puedes apagar con el botón. El firmware usa esta señal para apagar la CRT unos 3 minutos después de que la Pi deja de enviar imagen (por ejemplo, al hacer <code>sudo poweroff</code>).</p>
    <p><strong>Cómo soldar:</strong> igual que los anteriores, une las dos pastillas con estaño.</p>`},
  {t:"Placa J22 — circuito del micrófono", badge:"Solo si usarás el micrófono",
   html:()=>`<p>El micrófono del chasis es un electret: necesita un voltaje de polarización para funcionar, que normalmente entrega la propia entrada de micrófono del equipo. JP1 y JP2 configuran cómo llega esa polarización; JP3 es solo para pruebas.</p>
    ${table(["Modo","Qué soldar","Cuándo usarlo"],[
      ["Con circuito","JP1 completo, y en JP2 los pads 1–2","interfaz USB o tarjeta de sonido con entrada de micrófono estándar"],
      ["Directo al equipo","Solo JP2, pads 2–3 (deja JP1 abierto)","si tu interfaz ya polariza el micrófono por su cuenta"],
      ["JP3","no soldar","solo sirve para medir 5 V del circuito durante pruebas"]
    ])}
    <p class="muted">Si no vas a conectar el micrófono del chasis (por ejemplo, porque usarás uno USB aparte), puedes dejar J3, R3, C1 y los tres jumpers sin soldar y sin instalar.</p>
    <p><strong>Cómo soldar:</strong> JP1 y JP3 son de 2 pastillas, une ambas con estaño. JP2 tiene 3 pastillas en línea: la del medio es común, y sueldas puente hacia el lado 1–2 o hacia el lado 2–3 según el modo que elijas, nunca ambos lados a la vez.</p>`},
  {t:"Placa down converter — JP1, voltaje del ventilador", badge:"Elige uno de los dos lados",
   html:()=>`<p>El header de 4 pines para ventilador (M1) necesita un voltaje de alimentación. JP1 tiene 3 pastillas: la del medio va al pin de alimentación del ventilador, y decides si ese pin recibe +5 V o +12 V soldando hacia un lado u otro.</p>
    ${table(["Puente","Efecto"],[["Pastillas 1–2 (hacia +5V)","el ventilador recibe 5 V"],["Pastillas 2–3 (hacia +12V)","el ventilador recibe 12 V"]])}
    <p class="muted">Revisa el voltaje nominal de tu ventilador antes de elegir. La mayoría de los ventiladores de 40–60 mm para electrónica funcionan a 12 V pero muchos giran, más silenciosos, con 5 V. Nunca sueldes los dos lados a la vez: pondrías 5 V y 12 V en corto.</p>
    <p><strong>Cómo soldar:</strong> une con estaño la pastilla central con la del voltaje elegido. Si más adelante quieres cambiar de voltaje, retira el estaño con una malla desoldadora antes de puentear el otro lado.</p>`}
];

const PI_CARDS = [
  {t:"Conexiones de la Pi", html:()=>table(["Pin o puerto","Señal","Destino"],[["USB-C","5 V","fuente oficial de la Pi 5"],["8 GPIO14","TXD","J20 J5-3 (opcional)"],["10 GPIO15","RXD","J20 J5-5 con divisor 1 kΩ / 2 kΩ (opcional)"],["14","GND","J20 J3-6, referencia UART (opcional)"],["16 GPIO23","LED ámbar","J22 J2-5 (opcional)"],["micro-HDMI 0","video y audio","adaptador HDMI→VGA"],["USB-A","5 V","adaptador, si lo requiere"]]) + `<p class="muted">No conectes el I2C de la Pi al cable J20: con la placa J20 instalada, el ATmega es el único maestro del bus del IVAD.</p>`},
  {t:"Alimentación: decide antes de cablear", html:()=>`
    <div class="opt rec"><strong>F. Fuente oficial (la de esta guía)</strong><span>Por USB-C, con el cable entrando al iMac. No conectes nada a los pines 2 y 4. Apaga con <code>sudo poweroff</code> y luego desenchufa la fuente.</span></div>
    <p class="muted">Las alternativas están en la pestaña Energía.</p>`},
  {t:"Configuración del sistema", html:()=>
    code("# Al final de la única línea de /boot/firmware/cmdline.txt\nvideo=HDMI-A-1:1024x768@72 drm.edid_firmware=HDMI-A-1:edid/imac_g3_audio.bin") +
    code("# /boot/firmware/config.txt\ndtoverlay=vc4-kms-v3d\n# solo si usas el UART con la J20\ndtparam=uart0=on") +
    code("vcgencmd get_throttled       # esperado: throttled=0x0\nscreen /dev/ttyAMA0 115200   # luego presiona p") +
    `<p class="muted">Si la imagen no sincroniza, prueba <code>1024x768M@75D</code> (timings CVT) o baja a <code>800x600@95D</code>. Mantén la frecuencia horizontal cerca de 60 kHz.</p>`},
  {t:"Ajuste de imagen por serial", html:()=>table(["Tecla","Ajuste",""],[["a / s","posición horizontal",""],["w / z","posición vertical",""],["d / f","ancho",""],["r / c","alto",""],["g / h","contraste − / +",""],["j / k","brillo − / +",""],["x / v","paralelogramo",""],["b / n","keystone",""],["t / y","rotación",""],["u / i","pincushion",""],["p","valores iniciales (no los actuales)",""],["o","apagar la CRT",""]]) + `<p class="muted">Solo responde con la CRT encendida. Si la Pi está en el riel conmutado, <code>o</code> también le corta la energía.</p>`},
  {t:"Qué cambia respecto de la guía original (Pi 4)", html:()=>`<ul class="notes">
    <li><code>vc4-fkms-v3d</code> ya no existe en Pi 5: usa <code>vc4-kms-v3d</code>.</li>
    <li><code>hdmi_ignore_edid</code>, <code>hdmi_group</code> y <code>hdmi_mode</code> se ignoran con KMS: el modo va en <code>cmdline.txt</code>.</li>
    <li><code>/boot/config.txt</code> pasó a <code>/boot/firmware/config.txt</code>.</li>
    <li>El DC-DC de 5 V y 3 A que recomienda la guía para la Pi 4 se queda corto: la Pi 5 pide 5 A para entregar corriente completa por USB.</li>
    <li><code>init_ivad.py</code> y <code>rc.local</code> solo aplican sin placa J20. Con la J20, el ATmega hace la inicialización.</li>
    <li>El soporte <code>rpi_mount</code> es para Pi 4: el patrón de agujeros coincide, pero Ethernet y USB están intercambiados en la Pi 5. Revisa el recorte del bezel v3.</li></ul>`}
];

const CHECKS = [
  {t:"Antes de energizar", items:[
    "ATmega programado con imacG3IvadInit (SoftwareWire y EEPROMWearLevel; BUFFER_LENGTH y TWI_BUFFER_LENGTH en 128), en un Arduino Uno o por J3 con ArduinoISP.",
    "Headers J2 de la placa J20 y J1 de la placa J22 soldados por la cara inferior.",
    "JP3 soldado en la J20 para el apagado automático por VSYNC. En la J22, JP3 sin soldar.",
    "Tornillos de montaje de las tres placas con continuidad a GND del chasis.",
    "Sin corto entre +5 V y GND en la bornera J1 de la placa DC.",
    "Salidas del amplificador cableadas sin unir ningún − a GND."]},
  {t:"Primer encendido sin la Pi", items:[
    "iMac enchufado: 5 V entre J3-2 y J3-6 de la placa J20 (5 V trickle).",
    "Unos 24 VAC entre J2-1 y J2-2 de la J22, con el multímetro en VAC.",
    "Botón: LED verde encendido y el sonido de la CRT al activarse.",
    "Placa DC: +3.3, +5 y +12 V presentes en J1 tras el encendido."]},
  {t:"Con la Pi conectada", items:[
    "vcgencmd get_throttled devuelve 0x0 con CPU y USB bajo carga.",
    "Imagen estable a 1024×768 y 75 Hz.",
    "Audio en ambos parlantes, sin zumbido.",
    "Si usas UART: los ajustes se leen y se guardan por serie (paso 10.3).",
    "sudo poweroff: la CRT se apaga sola en unos 3 minutos."]}
];

/* ================= Utilidades ================= */
const $ = s=>document.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cvar = n=>`var(${n})`;
function table(h,rows){
  const showThird = rows.some(r=>r[2]);
  return `<div class="scroll-x"><table class="ptable"><thead><tr><th>${esc(h[0])}</th><th>${esc(h[1])}</th>${showThird?`<th>${esc(h[2])}</th>`:""}</tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td>${showThird?`<td>${esc(r[2]||"")}</td>`:""}</tr>`).join("")}</tbody></table></div>`;
}
function code(txt){return `<div class="code-wrap"><pre>${esc(txt)}</pre><button class="btn btn-secondary copy" type="button">Copiar</button></div>`}
const store = {
  get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};

/* ================= Tema ================= */
(function(){
  const saved = store.get("mbpg3-theme",null);
  if(saved) document.documentElement.setAttribute("data-theme",saved);
  $("#themeBtn").addEventListener("click",()=>{
    const cur = document.documentElement.getAttribute("data-theme");
    const isDark = cur ? cur==="dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = isDark?"light":"dark";
    document.documentElement.setAttribute("data-theme",next);
    store.set("mbpg3-theme",next);
  });
})();

/* ================= Navegación ================= */
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x===b));
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+b.dataset.view));
  $(".main").scrollTop=0; window.scrollTo(0,0);
  if(b.dataset.view==="d3") init3D();
}));
function init3D(){
  if(T) { resize3(); return; }
  if(typeof THREE==="undefined"){ $("#fb3").textContent="No se pudo cargar la librería 3D. Revisa tu conexión y recarga."; return; }
  try{ $("#fb3").remove(); build3D(); apply3(); renderPanel3(); }
  catch(err){ console.error(err); const f=$("#fb3"); if(f) f.textContent="No se pudo construir el modelo 3D."; }
}

/* ================= Mapa SVG ================= */
function rpath(pts,r){
  r=r||10;
  let d=`M${pts[0][0]},${pts[0][1]}`;
  for(let i=1;i<pts.length-1;i++){
    const [x0,y0]=pts[i-1],[x1,y1]=pts[i],[x2,y2]=pts[i+1];
    const d1=Math.hypot(x1-x0,y1-y0), d2=Math.hypot(x2-x1,y2-y1);
    const rr=Math.min(r,d1/2,d2/2);
    const ax=x1-(x1-x0)/d1*rr, ay=y1-(y1-y0)/d1*rr, bx=x1+(x2-x1)/d2*rr, by=y1+(y2-y1)/d2*rr;
    d+=` L${ax},${ay} Q${x1},${y1} ${bx},${by}`;
  }
  const l=pts[pts.length-1]; return d+` L${l[0]},${l[1]}`;
}

const svg = $("#map");
function renderMap(){
  let s="";
  s+=`<text class="col-label" x="24" y="18">Chasis del iMac</text><text class="col-label" x="300" y="18">Placas adaptadoras</text><text class="col-label" x="680" y="18">Módulos</text><text class="col-label" x="950" y="188">Computador</text>`;
  NODES.forEach(n=>{
    s+=`<g class="node ${n.kind}" data-node="${n.id}" tabindex="0" role="button" aria-label="${esc(n.title)}">`;
    s+=`<rect class="body" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="14"/>`;
    const center = n.kind==="module";
    const tx = center? n.x+n.w/2 : n.x+14, anchor = center?"middle":"start";
    const ty = center? n.y+(n.titleDy||28) : n.y+26;
    s+=`<text class="n-t" x="${tx}" y="${ty}" text-anchor="${anchor}">${esc(n.title)}</text>`;
    s+=`<text class="n-s" x="${tx}" y="${ty+18}" text-anchor="${anchor}">${esc(n.sub)}</text>`;
    if(n.kind==="chassis") n.lines.forEach((l,i)=>{ s+=`<text class="n-l" x="${n.x+14}" y="${n.y+74+i*22}" xml:space="preserve">${esc(l)}</text>`; });
    if(n.kind==="board") n.ports.forEach(p=>{
      s+=`<text class="p-l${p.free?" free":""}" x="${n.x+n.w-16}" y="${p.y+4}" text-anchor="end">${esc(p.l)}</text>`;
      if(p.free) s+=`<circle cx="${n.x+n.w}" cy="${p.y}" r="4" fill="var(--bg-card)" stroke="var(--m3-outline)" stroke-width="1.4"/>`;
    });
    if(n.kind==="module") n.labels.forEach(l=>{ s+=`<text class="p-l" x="${l.x}" y="${l.y}" text-anchor="${l.a}">${esc(l.t)}</text>`; });
    if(n.kind==="pi"){
      n.ports.forEach(p=>{ s+=`<text class="p-l" x="${n.x+16}" y="${p.y+4}">${esc(p.l)}</text>`; });
      n.lines.forEach(l=>{ s+=`<text class="n-l" x="${n.x+16}" y="${l.y}">${esc(l.t)}</text>`; });
      const used={4:"dc",6:"dc",8:"data",10:"data",14:"data",9:"ctl",11:"ctl",16:"ctl"};
      s+=`<text class="col-label" x="1150" y="282" text-anchor="middle">GPIO</text>`;
      for(let r=0;r<20;r++){for(let c=0;c<2;c++){
        const pin=r*2+c+1, cx=1142+c*16, cy=298+r*14.5;
        const cat=used[pin];
        s+= cat ? `<circle class="gpio-used" data-pin="${pin}" cx="${cx}" cy="${cy}" r="5" fill="${cvar(CATS[cat].color)}"><title>Pin ${pin}</title></circle>`
                : `<circle class="gpio-pin" cx="${cx}" cy="${cy}" r="3.4"><title>Pin ${pin}</title></circle>`;
      }}
      s+=`<text class="n-l" x="1134" y="${298+4}" text-anchor="end" font-size="10">1</text>`;
    }
    s+=`</g>`;
  });
  CONNS.forEach(c=>{
    const d=rpath(c.pts);
    const cls=["wire"]; if(c.pair)cls.push("pair"); if(c.opt)cls.push("opt"); if(c.cat==="plug")cls.push("plug");
    s+=`<g class="${cls.join(" ")}" data-conn="${c.id}" data-cat="${c.cat}" tabindex="0" role="button" aria-label="${esc(c.title)}">`;
    if(c.cat!=="plug") s+=`<path class="halo" d="${d}"/>`;
    s+=`<path class="line" d="${d}"/>`;
    if(c.pair && !c.opt) s+=`<path class="inner" d="${d}"/>`;
    s+=`<path class="hit" d="${d}"/></g>`;
  });
  CONNS.forEach(c=>{
    if(c.cat==="plug") return;
    [c.pts[0],c.pts[c.pts.length-1]].forEach(p=>{
      s+=`<circle class="pdot" data-conn="${c.id}" cx="${p[0]}" cy="${p[1]}" r="5" fill="${cvar(CATS[c.cat].color)}" stroke="var(--bg-card)" stroke-width="2"/>`;
    });
  });
  svg.innerHTML=s;
}
renderMap();

/* ================= Estado e interacción ================= */
const state = { sel:null, selType:null, step:null, tab:"detail",
  cats:new Set(Object.keys(CATS)), showOpt:true };
const byId = id=>CONNS.find(c=>c.id===id);
const nodeById = id=>NODES.find(n=>n.id===id);

function renderChips(){
  [["#chips",""],["#chips3","3"]].forEach(([sel])=>{
  const wrap=$(sel);
  wrap.innerHTML = Object.entries(CATS).map(([k,v])=>`<button class="chip" data-cat="${k}" aria-pressed="${state.cats.has(k)}"><span class="dot" style="background:${cvar(v.color)}"></span>${esc(v.name)}</button>`).join("")
    + `<button class="chip" data-opt="1" aria-pressed="${state.showOpt}"><span class="dot dash"></span>Opcionales</button>`;
  wrap.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{
    if(b.dataset.opt){state.showOpt=!state.showOpt}
    else{const k=b.dataset.cat; state.cats.has(k)?state.cats.delete(k):state.cats.add(k)}
    renderChips(); applyFilters(); if(T) apply3();
  }));
  });
}
function visible(c){return state.cats.has(c.cat) && (state.showOpt || !c.opt)}
function applyFilters(){
  CONNS.forEach(c=>{
    const off=!visible(c);
    svg.querySelectorAll(`[data-conn="${c.id}"]`).forEach(el=>el.classList.toggle("off",off));
  });
}

/* pines del GPIO que usa cada cable */
const GPIO_PINS={"c-5vamp":[4,6],"c-uart":[8,10,14],"c-amber":[16],"c-io-b2":[9,11]};
function applyHighlight(){
  let conns=[], nodes=[];
  if(state.step!==null){ conns=STEPS[state.step].hl; }
  else if(state.selType==="conn"){ conns=[state.sel]; }
  else if(state.selType==="node"){ conns=CONNS.filter(c=>c.a===state.sel||c.b===state.sel).map(c=>c.id); nodes=[state.sel]; }
  conns.forEach(id=>{const c=byId(id); if(c){nodes.push(c.a,c.b)}});
  const active = conns.length>0 || nodes.length>0;
  svg.classList.toggle("dim",active);
  svg.querySelectorAll(".wire,.pdot").forEach(el=>{
    const on=conns.includes(el.dataset.conn);
    el.classList.toggle("hl",on);
    if(el.classList.contains("wire")) el.classList.toggle("flow",on && state.step!==null);
  });
  const pins=conns.flatMap(id=>GPIO_PINS[id]||[]);
  svg.querySelectorAll(".gpio-used").forEach(el=>{
    const off=active && !pins.includes(+el.dataset.pin);
    el.classList.toggle("pin-off",off);
    el.setAttribute("r",off?3.4:5);
  });
  svg.querySelectorAll(".node").forEach(el=>{
    el.classList.toggle("hl",nodes.includes(el.dataset.node));
    el.classList.toggle("sel",state.selType==="node" && el.dataset.node===state.sel);
  });
}

function select(type,id){
  state.step=null;
  if(state.sel===id && state.selType===type){state.sel=null;state.selType=null}
  else{state.sel=id;state.selType=type}
  setTab("detail");
  const stacked = window.matchMedia("(max-width:1400px)").matches;
  if(stacked && state.sel) $("#side").scrollIntoView({behavior:"smooth",block:"start"});
}

svg.addEventListener("click",e=>{
  const w=e.target.closest(".wire"); if(w){select("conn",w.dataset.conn);return}
  const n=e.target.closest(".node"); if(n){select("node",n.dataset.node);return}
  state.sel=null;state.selType=null; if(state.tab==="detail") renderPanel(); applyHighlight();
});
svg.addEventListener("keydown",e=>{
  if(e.key!=="Enter"&&e.key!==" ")return;
  const w=e.target.closest(".wire"), n=e.target.closest(".node");
  if(w||n){e.preventDefault(); w?select("conn",w.dataset.conn):select("node",n.dataset.node)}
});

document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{
  if(t.dataset.tab==="seq" && state.step===null) state.step=0;
  if(t.dataset.tab==="detail") state.step=null;
  setTab(t.dataset.tab);
}));
function setTab(tab){
  state.tab=tab;
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===tab));
  renderPanel(); applyHighlight();
}

function connButton(c){
  return `<button class="lbtn" data-go="${c.id}"><span class="dot${c.opt?" dash":""}" style="background:${cvar(CATS[c.cat].color)}"></span>${esc(c.title)}</button>`;
}

function connHTML(c,clrId){
  const cat=CATS[c.cat]; let h="";
  h+=`<div><span class="d-cat"><span class="dot${c.opt?" dash":""}" style="background:${cvar(cat.color)}"></span>${esc(cat.name)}${c.opt?", opcional":""}</span><h2 class="d-title">${esc(c.title)}</h2></div>`;
  h+=`<dl class="d-rows"><dt>Desde</dt><dd>${esc(c.from)}</dd><dt>Hacia</dt><dd>${esc(c.to)}</dd></dl>`;
  h+=table(["Origen","Destino","Referencia"],c.rows);
  h+=`<div class="cable"><span class="material-symbols-outlined" aria-hidden="true">cable</span>${esc(c.cable)}</div>`;
  if(CAB_OF[c.id]) h+=`<button class="btn btn-secondary" data-cab="${CAB_OF[c.id]}"><span class="material-symbols-outlined" aria-hidden="true">electrical_services</span>Ver el cable y de dónde sacarlo</button>`;
  h+=`<ul class="notes">${c.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`;
  h+=`<button class="btn btn-secondary" id="${clrId}"><span class="material-symbols-outlined" aria-hidden="true">close</span>Ver todas</button>`;
  return h;
}
function nodeHTML(n,clrId,attr){
  const cs=CONNS.filter(c=>c.a===n.id||c.b===n.id); let h="";
  h+=`<div><span class="d-cat">${n.kind==="chassis"?"Original del iMac":n.kind==="board"?"Placa adaptadora":n.kind==="pi"?"Computador":"Módulo externo"}</span><h2 class="d-title">${esc(n.title)}</h2></div>`;
  h+=`<p style="margin:0">${esc(n.desc)}</p><p class="sec-t">Conexiones</p><div class="list-btns">${cs.map(c=>`<button class="lbtn" ${attr}="${c.id}"><span class="dot${c.opt?" dash":""}" style="background:${cvar(CATS[c.cat].color)}"></span>${esc(c.title)}</button>`).join("")}</div>`;
  const pinKey={chJ20:"ch-j20",chJ22:"ch-j22",pav:"pav",bJ20:"b-j20",bJ22:"b-j22",bDC:"b-dc",pi:"pi"}[n.id];
  if(pinKey) h+=`<button class="btn btn-secondary" data-pins="${pinKey}"><span class="material-symbols-outlined" aria-hidden="true">pin</span>Ver pines</button>`;
  h+=`<button class="btn btn-secondary" id="${clrId}"><span class="material-symbols-outlined" aria-hidden="true">close</span>Ver todas</button>`;
  return h;
}
function renderPanel(){
  const p=$("#panel"); let h="";
  if(state.tab==="seq"){
    const st=STEPS[state.step], i=state.step;
    h+=`<div class="step-now"><div class="n">Paso ${i+1} de ${STEPS.length}</div><h3>${esc(st.t)}</h3><p>${esc(st.d)}</p></div>`;
    h+=`<div class="step-ctl"><button class="btn btn-secondary" id="prev" ${i===0?"disabled":""}><span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>Anterior</button><button class="btn btn-primary" id="next" ${i===STEPS.length-1?"disabled":""}>Siguiente<span class="material-symbols-outlined" aria-hidden="true">chevron_right</span></button></div>`;
    h+=`<ol class="steps">${STEPS.map((s,k)=>`<li><button data-step="${k}" class="${k===i?"active":""}"><span class="k">${k+1}</span>${esc(s.t)}</button></li>`).join("")}</ol>`;
    p.innerHTML=h;
    const pv=$("#prev"), nx=$("#next");
    if(pv) pv.onclick=()=>{state.step=Math.max(0,i-1);renderPanel();applyHighlight()};
    if(nx) nx.onclick=()=>{state.step=Math.min(STEPS.length-1,i+1);renderPanel();applyHighlight()};
    p.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{state.step=+b.dataset.step;renderPanel();applyHighlight()});
    return;
  }
  if(!state.sel){
    h+=`<p class="d-empty">Elige una conexión en el mapa o en esta lista. Línea gruesa con filete: par de conductores. Discontinua: opcional.</p>`;
    const groups=[["Entre placas",["c-ac","c-dco","c-btn","c-led"]],["Hacia módulos y Pi",["c-vga","c-hdmi","c-aud","c-spk","c-5vamp"]],["Opcionales",["c-io-play","c-io-b2","c-front","c-uart","c-amber"]],["Enchufes al chasis",["p-j20","p-j22","p-pav"]]];
    groups.forEach(([g,ids])=>{ h+=`<p class="sec-t">${esc(g)}</p><div class="list-btns">${ids.map(id=>connButton(byId(id))).join("")}</div>`; });
  } else if(state.selType==="conn"){
    h+=connHTML(byId(state.sel),"clr");
  } else {
    h+=nodeHTML(nodeById(state.sel),"clr","data-go");
  }
  p.innerHTML=h;
  p.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{state.sel=b.dataset.go;state.selType="conn";renderPanel();applyHighlight()});
  const clr=$("#clr"); if(clr) clr.onclick=()=>{state.sel=null;state.selType=null;renderPanel();applyHighlight()};
  const pb=p.querySelector("[data-pins]"); if(pb) pb.onclick=()=>{showPins(pb.dataset.pins); document.querySelector('.nav-item[data-view="pins"]').click()};
}

/* ================= Pines ================= */
let pinKey="ch-j20";
function showPins(k){
  pinKey=k;
  $("#pinSeg").innerHTML=Object.entries(PINS).map(([key,v])=>`<button class="btn btn-secondary${key===k?" active":""}" data-k="${key}">${esc(v.name)}</button>`).join("");
  $("#pinSeg").querySelectorAll("button").forEach(b=>b.onclick=()=>showPins(b.dataset.k));
  $("#pinGrid").innerHTML=PINS[k].cards.map(c=>`<div class="glass-card card"><div><h2>${esc(c.t)}</h2>${c.s?`<p class="muted">${esc(c.s)}</p>`:""}</div>${table(c.h,c.rows)}</div>`).join("");
}
showPins(pinKey);

/* ================= Pi 5 ================= */

/* ================= Energía: alternativas ================= */
function pdiag(vb, body){
  return `<svg viewBox="${vb}" style="width:100%;height:auto;margin:6px 0 10px" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="pah" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="context-fill"/></marker></defs>
    ${body}</svg>`;
}
function pbox(x,y,w,h,label,sub,accent){
  const bc = accent? 'var(--accent)' : 'var(--m3-outline-variant)';
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="var(--bg-main)" stroke="${bc}" stroke-width="${accent?1.6:1}"/>`;
  s += `<text x="${x+10}" y="${y+20}" fill="var(--text-main)" font-size="12.5" font-weight="600" font-family="Outfit,sans-serif">${esc(label)}</text>`;
  if(sub) s += `<text x="${x+10}" y="${y+37}" fill="var(--text-muted)" font-size="10.5" font-family="Outfit,sans-serif">${esc(sub)}</text>`;
  return s;
}
function pwire(x1,y1,x2,y2,color,label,dash){
  let s = `<path d="M${x1},${y1} L${x2},${y2}" fill="none" stroke="${color}" stroke-width="2.4" marker-end="url(#pah)" style="color:${color}"${dash?' stroke-dasharray="6 5"':''}/>`;
  if(label){ const mx=(x1+x2)/2, my=(y1+y2)/2-8; s += `<text x="${mx}" y="${my}" text-anchor="middle" fill="${color}" font-size="10.5" font-family="'JetBrains Mono',monospace">${esc(label)}</text>`; }
  return s;
}

const POWER_COMPARE = {
  head:["Método","Riel de origen","¿Necesita PSU_MAX_CURRENT?","¿Pi se apaga con la CRT?","Complejidad"],
  rows:[
    ["A — GPIO directo","+5V conmutado (down conv.)","Sí","Sí, de golpe","Baja"],
    ["B — Buck desde +15V standby","+15V standby","Sí","No","Media"],
    ["C — USB-C directo","+5V conmutado (down conv.)","Sí","Sí, de golpe","Baja"],
    ["D — Buck a USB-C desde +12V","+12V (conmutado o standby)","Sí","Según el riel elegido","Media"],
    ["E — Módulo fuente PD","Cualquier riel DC","Normalmente sí igual","Depende del riel","Alta, poco beneficio"],
    ["F — Cargador oficial + botón","Red eléctrica (independiente)","No","No, apagado por software","Media"]
  ]
};

const POWER_CARDS = [
  {t:"A — GPIO directo", badge:"Ya documentada en Pi 5",
   html:()=>`<p>DC J1-5 (+5V) y J1-1 (GND) directo a los pines 2/4 y 6 de la Pi. Alternativa sin fuente aparte: la Pi enciende y se corta con la CRT.</p>
   ${pdiag("0 0 620 130", pbox(20,45,180,50,"Placa down converter","J1-5 +5V, J1-1 GND")+pbox(420,45,180,50,"Raspberry Pi 5","pines GPIO 2/4 y 6",true)+pwire(200,60,420,60,cvar(CATS.dc.color),"+5V")+pwire(200,80,420,80,cvar(CATS.dc.color),"GND"))}
   <p class="muted">Ver el detalle completo, con las dos variantes (riel conmutado o standby), en el paso 7.3.</p>`},
  {t:"B — Reductor DC-DC desde +15V standby", badge:"Ya documentada en Pi 5",
   html:()=>`<p>Un módulo reductor (ej. XY-3606) baja el standby +15V a 5V estables. La Pi queda encendida aunque la CRT esté apagada.</p>
   ${pdiag("0 0 620 130", pbox(20,45,150,50,"Down converter","J1-10 +15V")+pbox(210,45,150,50,"Reductor DC-DC","5V de salida")+pbox(420,45,180,50,"Raspberry Pi 5","pines GPIO 2/4 y 6",true)+pwire(170,70,210,70,cvar(CATS.dc.color))+pwire(360,70,420,70,cvar(CATS.dc.color),"+5V"))}
   <p class="muted">Detalle completo en el paso 7.3.</p>`},
  {t:"C — USB-C directo desde el down converter", badge:"Nuevo",
   html:()=>`<p>Mismo riel de +5V que la Opción A, pero entregado por el puerto USB-C en vez de GPIO. Solo cambia el conector.</p>
   ${pdiag("0 0 620 130", pbox(20,45,180,50,"Placa down converter","J1-5 +5V, J1-1 GND")+pbox(420,45,180,50,"Raspberry Pi 5","puerto USB-C",true)+pwire(200,70,420,70,cvar(CATS.dc.color),"VBUS + GND"))}
   <p class="muted">La Pi 5 negocia energía por USB-C mediante USB PD real, no por resistencias simples. Sin un chip PD de por medio, asume 5V/3A y limita los puertos USB a 600 mA, mostrando el aviso de energía limitada.</p>
   ${code("# En el EEPROM del bootloader (rpi-eeprom-config --edit)\nPSU_MAX_CURRENT=3000\n\n# o en /boot/firmware/config.txt, para permitir 1.6A a los puertos USB\nusb_max_current_enable=1")}
   <p class="muted">Usa solo VBUS y GND del conector USB-C; D+/D- y CC quedan sin conectar.</p>`},
  {t:"D — Conversor DC-DC hacia USB-C desde +12V", badge:"Nuevo",
   html:()=>`<p>Un buck genérico (sin PD) reduce el +12V del down converter a 5V y los entrega por USB-C. Parte de un riel con más margen que el +5V ya regulado.</p>
   ${pdiag("0 0 620 130", pbox(20,45,150,50,"Down converter","J1-3/4 +12V")+pbox(210,45,150,50,"Buck genérico","5V/3A o más")+pbox(420,45,180,50,"Raspberry Pi 5","puerto USB-C",true)+pwire(170,70,210,70,cvar(CATS.dc.color))+pwire(360,70,420,70,cvar(CATS.dc.color),"VBUS + GND"))}
   <p class="muted">Elige un módulo pensado para al menos 5V/3A, con buen rizado. Sigue sin haber negociación PD: aplica el mismo <code>PSU_MAX_CURRENT</code> que en la Opción C. Si el +12V es conmutado, la Pi se apaga con la CRT; si lo tomas del standby, queda siempre encendida.</p>`},
  {t:"E — Módulo fuente PD (nicho)", badge:"No recomendado salvo caso puntual",
   html:()=>`<p>Un chip fuente PD real (no confundir con los "trigger" que solo consumen PD) negocia con la Pi como lo haría un cargador. Son mucho menos comunes que los módulos sink/trigger.</p>
   ${pdiag("0 0 620 130", pbox(20,45,150,50,"Riel DC del iMac","+12V o +15V")+pbox(210,45,150,50,"Chip fuente PD","negocia por CC")+pbox(420,45,180,50,"Raspberry Pi 5","puerto USB-C, PD real",true)+pwire(170,70,210,70,cvar(CATS.dc.color))+pwire(360,70,420,70,cvar(CATS.ctl.color),"USB-C"))}
   <p class="muted">Casi ningún módulo comercial implementa el perfil opcional 5V/5A que pide la Pi 5 — es casi exclusivo de las fuentes oficiales. En la práctica, aunque la negociación PD funcione, sueles quedar igual en 5V/3A con el mismo aviso de energía limitada que las opciones anteriores. Solo vale la pena si programas tú mismo el chip PD con ese perfil.</p>`},
  {t:"F — Cargador oficial independiente + botón sincronizado", badge:"La de esta guía", 
   html:()=>`<p>El cargador oficial va a la pared, sin depender del 24VAC del iMac. La Pi queda siempre alimentada; el botón del iMac actúa sobre la CRT <em>y</em>, a través de un diodo, sobre la Pi.</p>
   ${pdiag("0 0 640 220",
     pbox(20,20,140,50,"Pared (AC)")+
     pbox(200,20,150,50,"Cargador oficial Pi 5","USB-C, 5V/5A PD")+
     pbox(420,20,180,50,"Raspberry Pi 5","puerto USB-C — siempre con energía",true)+
     pwire(160,45,200,45,cvar(CATS.dc.color))+
     pwire(350,45,420,45,cvar(CATS.dc.color),"USB-C")+
     pbox(20,140,180,50,"Botón del iMac","J22 J2-4 → J20 J1-1 y Pi J2 (D2)")+
     pbox(420,140,180,50,"Pi 5 — header J2","botón de encendido junto a la pila RTC",true)+
     pwire(200,165,420,165,cvar(CATS.ctl.color),"con diodo (paso 9.7)")+
     pwire(110,140,110,90,cvar(CATS.ctl.color),"")+
     pwire(110,90,420,50,cvar(CATS.ctl.color),"")
   )}
   ${table(["Evento","Qué pasa con la CRT","Qué pasa con la Pi"],[
     ["Pulsación corta, todo apagado","enciende","arranca (a través de D2)"],
     ["Pulsación corta, CRT apagada","enciende","sigue encendida o despierta del reposo"],
     ["Mantenido 2 s","se apaga","se apaga por software"]
   ])}
   <p class="muted"><strong>Cableado:</strong> J22 J2-4 va directo a J20 J1-1 y, por el diodo D2 (barra hacia el botón), a la señal del header J2 de la Pi. Nunca conectes J2 directo: J1-1 está a 5 V. Necesita el firmware del repositorio y los programas del paso 9.7.</p>
   <p class="muted">El apagado automático de la CRT por falta de VSYNC sigue funcionando igual — de hecho aquí es más relevante, porque ya no hay corte de energía que "fuerce" el apagado.</p>`}
];

$("#piGrid").innerHTML=PI_CARDS.map(c=>`<div class="glass-card card"><h2>${esc(c.t)}</h2>${c.html()}</div>`).join("");
{
  const pc = POWER_COMPARE;
  document.getElementById("powerCompare").innerHTML =
    `<thead><tr>${pc.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead>`+
    `<tbody>${pc.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
}
document.getElementById("powerGrid").innerHTML = POWER_CARDS.map(c=>`<div class="glass-card card"><div><h2 style="margin-bottom:6px">${esc(c.t)}</h2><span class="chip" style="cursor:default" aria-pressed="true">${esc(c.badge)}</span></div>${c.html()}</div>`).join("");

$("#jumpGrid").innerHTML=JUMP_CARDS.map(c=>`<div class="glass-card card"><div><h2 style="margin-bottom:6px">${esc(c.t)}</h2><span class="chip" style="cursor:default" aria-pressed="true">${esc(c.badge)}</span></div>${c.html()}</div>`).join("");
document.addEventListener("click",e=>{
  const b=e.target.closest(".copy"); if(!b)return;
  const txt=b.previousElementSibling.textContent;
  const done=()=>{b.textContent="Copiado";setTimeout(()=>b.textContent="Copiar",1400)};
  const fallback=()=>{const r=document.createRange();r.selectNodeContents(b.previousElementSibling);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="Seleccionado"};
  try{ navigator.clipboard.writeText(txt).then(done,fallback) }catch(err){ fallback() }
});

/* ================= Pruebas ================= */
let checks=store.get("mbpg3-checks",{});
function renderChecks(){
  let total=0,done=0;
  $("#checkGrid").innerHTML=CHECKS.map((g,gi)=>`<div class="glass-card card"><h2>${esc(g.t)}</h2><div>${g.items.map((it,ii)=>{
    const k=gi+"-"+ii, on=!!checks[k]; total++; if(on)done++;
    return `<label class="check${on?" done":""}"><input type="checkbox" data-k="${k}" ${on?"checked":""}><span>${esc(it)}</span></label>`;
  }).join("")}</div></div>`).join("");
  $("#progBar").style.width=(total?done/total*100:0)+"%";
  $("#checkGrid").querySelectorAll("input").forEach(i=>i.onchange=()=>{checks[i.dataset.k]=i.checked;store.set("mbpg3-checks",checks);renderChecks()});
}
$("#resetChecks").onclick=()=>{checks={};store.set("mbpg3-checks",checks);renderChecks()};
renderChecks();

/* ================= Vista 3D ================= */
const PCB = {"J20":{"outline":[[200.0,110.22],[134.35,110.22],[134.25,110.21],[134.14,110.2],[134.04,110.17],[133.94,110.13],[133.85,110.09],[133.76,110.03],[133.68,109.96],[133.61,109.89],[133.54,109.81],[133.48,109.72],[133.44,109.63],[133.4,109.53],[133.37,109.43],[133.36,109.32],[133.35,109.22],[133.35,64.52],[146.83,60.75],[160.65,58.47],[174.62,57.71],[188.6,58.47],[202.42,60.75],[215.9,64.52],[215.9,82.65],[200.0,110.22]],"mods":[{"ref":"J2","val":"Conn_02x10_Odd_Even","x":189.1,"y":68.1,"r":90.0,"side":"B","bb":[-1.8,-24.65,4.35,1.8],"pads":[["20",2.54,-22.86],["19",0.0,-22.86],["18",2.54,-20.32],["17",0.0,-20.32],["16",2.54,-17.78],["15",0.0,-17.78],["14",2.54,-15.24],["13",0.0,-15.24],["12",2.54,-12.7],["11",0.0,-12.7],["10",2.54,-10.16],["9",0.0,-10.16],["8",2.54,-7.62],["7",0.0,-7.62],["6",2.54,-5.08],["5",0.0,-5.08],["4",2.54,-2.54],["3",0.0,-2.54],["2",2.54,0.0],["1",0.0,0.0]]},{"ref":"U1","val":"ATmega328-PU","x":155.65,"y":74.15,"r":0,"side":"F","bb":[-1.1,-1.55,8.7,34.55],"pads":[]},{"ref":"Y1","val":"Crystal","x":150.65,"y":91.9,"r":270.0,"side":"F","bb":[-3.5,-2.8,8.4,2.8],"pads":[]},{"ref":"D1","val":"D_Schottky_ALT","x":180.65,"y":81.9,"r":90.0,"side":"F","bb":[-1.35,-1.6,8.97,1.6],"pads":[]},{"ref":"D2","val":"D_Schottky_ALT","x":185.65,"y":81.65,"r":90.0,"side":"F","bb":[-1.35,-1.6,8.97,1.6],"pads":[]},{"ref":"R4","val":"220","x":167.9,"y":96.4,"r":90.0,"side":"F","bb":[-1.05,-1.5,8.67,1.5],"pads":[]},{"ref":"U2","val":"LCC110","x":167.9,"y":74.15,"r":0,"side":"F","bb":[-1.1,-1.55,8.7,9.15],"pads":[]},{"ref":"H2","val":"MountingHole_Pad","x":209.15,"y":70.15,"r":0,"side":"F","bb":[-3.75,-3.75,3.75,3.75],"pads":[]},{"ref":"R1","val":"10k","x":191.65,"y":78.4,"r":0,"side":"F","bb":[-1.05,-1.5,8.67,1.5],"pads":[]},{"ref":"J1","val":"Screw_Terminal_01x06","x":141.6,"y":80.24,"r":270.0,"side":"F","bb":[-3.0,-4.5,28.0,5.5],"pads":[["1",0.0,0.0],["2",5.0,0.0],["3",10.0,0.0],["4",15.0,0.0],["5",20.0,0.0],["6",25.0,0.0]]},{"ref":"C3","val":"470uF","x":185.4,"y":90.9,"r":0,"side":"F","bb":[-2.5,-4.25,6.0,4.25],"pads":[]},{"ref":"JP1","val":"SolderJumper_2_Open","x":173.15,"y":93.4,"r":90.0,"side":"F","bb":[-1.65,-1.25,1.65,1.25],"pads":[]},{"ref":"JP2","val":"SolderJumper_2_Open","x":178.65,"y":93.15,"r":90.0,"side":"F","bb":[-1.65,-1.25,1.65,1.25],"pads":[]},{"ref":"J3","val":"Conn_02x03_Odd_Even","x":171.15,"y":106.65,"r":180.0,"side":"F","bb":[-1.8,-1.8,4.35,6.85],"pads":[["1",0.0,0.0],["2",2.54,0.0],["3",0.0,2.54],["4",2.54,2.54],["5",0.0,5.08],["6",2.54,5.08]]},{"ref":"H1","val":"MountingHole_Pad","x":139.15,"y":69.9,"r":0,"side":"F","bb":[-3.75,-3.75,3.75,3.75],"pads":[]},{"ref":"J5","val":"Conn_02x03_Odd_Even","x":180.4,"y":101.4,"r":0,"side":"F","bb":[-1.8,-1.8,4.35,6.85],"pads":[["1",0.0,0.0],["2",2.54,0.0],["3",0.0,2.54],["4",2.54,2.54],["5",0.0,5.08],["6",2.54,5.08]]},{"ref":"J4","val":"DB15_Female_HighDensity","x":199.4,"y":86.4,"r":60.0,"side":"F","bb":[-20.25,-2.1,11.65,19.25],"pads":[["1",0.0,0.0],["2",-2.29,0.0],["3",-4.58,0.0],["4",-6.87,0.0],["5",-9.16,0.0],["6",1.15,1.98],["7",-1.15,1.98],["8",-3.44,1.98],["9",-5.72,1.98],["10",-8.02,1.98],["11",0.0,3.96],["12",-2.29,3.96],["13",-4.58,3.96],["14",-6.87,3.96],["15",-9.16,3.96],["0",-16.82,1.42],["0",8.19,1.42]]},{"ref":"C1","val":"22pF","x":150.65,"y":81.4,"r":270.0,"side":"F","bb":[-1.05,-1.5,6.05,1.5],"pads":[]},{"ref":"C2","val":"22pF","x":150.65,"y":102.15,"r":270.0,"side":"F","bb":[-1.05,-1.5,6.05,1.5],"pads":[]},{"ref":"R2","val":"10k","x":201.4,"y":68.65,"r":180.0,"side":"F","bb":[-1.05,-1.5,8.67,1.5],"pads":[]},{"ref":"R3","val":"10k","x":162.65,"y":68.9,"r":180.0,"side":"F","bb":[-1.05,-1.5,8.67,1.5],"pads":[]},{"ref":"JP3","val":"SolderJumper_2_Open","x":150.7,"y":73.9,"r":0,"side":"F","bb":[-1.65,-1.25,1.65,1.25],"pads":[]}]},"J22":{"outline":[[168.35,116.87],[108.43,116.87],[108.17,116.85],[107.9,116.81],[107.65,116.74],[107.4,116.65],[107.16,116.53],[106.94,116.38],[106.73,116.22],[106.54,116.03],[106.38,115.82],[106.23,115.6],[106.11,115.36],[106.02,115.11],[105.95,114.86],[105.91,114.59],[105.89,114.33],[105.89,89.41],[105.91,89.14],[105.95,88.88],[106.02,88.62],[106.11,88.37],[106.23,88.14],[106.38,87.92],[106.54,87.71],[106.73,87.52],[106.94,87.35],[107.16,87.21],[107.4,87.09],[107.65,86.99],[107.9,86.92],[108.17,86.88],[108.43,86.87],[168.35,86.87],[168.62,86.88],[168.88,86.92],[169.14,86.99],[169.39,87.09],[169.62,87.21],[169.84,87.35],[170.05,87.52],[170.24,87.71],[170.41,87.92],[170.55,88.14],[170.67,88.37],[170.77,88.62],[170.84,88.88],[170.88,89.14],[170.89,89.41],[170.89,114.33],[170.88,114.59],[170.84,114.86],[170.77,115.11],[170.67,115.36],[170.55,115.6],[170.41,115.82],[170.24,116.03],[170.05,116.22],[169.84,116.38],[169.62,116.53],[169.39,116.65],[169.14,116.74],[168.88,116.81],[168.62,116.85],[168.35,116.87]],"mods":[{"ref":"J1","val":"Conn_02x13_Odd_Even","x":161.54,"y":91.95,"r":90.0,"side":"B","bb":[-1.8,-32.25,4.35,1.8],"pads":[["1",0.0,0.0],["2",2.54,0.0],["3",0.0,-2.54],["4",2.54,-2.54],["5",0.0,-5.08],["6",2.54,-5.08],["7",0.0,-7.62],["8",2.54,-7.62],["9",0.0,-10.16],["10",2.54,-10.16],["11",0.0,-12.7],["12",2.54,-12.7],["13",0.0,-15.24],["14",2.54,-15.24],["15",0.0,-17.78],["16",2.54,-17.78],["17",0.0,-20.32],["18",2.54,-20.32],["19",0.0,-22.86],["20",2.54,-22.86],["21",0.0,-25.4],["22",2.54,-25.4],["23",0.0,-27.94],["24",2.54,-27.94],["25",0.0,-30.48],["26",2.54,-30.48]]},{"ref":"H1","val":"MountingHole_Pad","x":110.17,"y":96.04,"r":0,"side":"F","bb":[-3.75,-3.75,3.75,3.75],"pads":[]},{"ref":"J3","val":"AudioJack3","x":165.58,"y":110.52,"r":180.0,"side":"F","bb":[-4.5,-5.7,4.7,13.3],"pads":[["S",0.0,0.0],["T",2.0,2.4],["R",2.0,7.9]]},{"ref":"R1","val":"220","x":136.37,"y":97.82,"r":0,"side":"F","bb":[-1.05,-1.5,8.67,1.5],"pads":[]},{"ref":"R2","val":"220","x":149.07,"y":97.82,"r":0,"side":"F","bb":[-1.05,-1.5,8.67,1.5],"pads":[]},{"ref":"J2","val":"Screw_Terminal_01x10","x":109.7,"y":106.71,"r":0,"side":"F","bb":[-3.0,-4.5,48.0,5.5],"pads":[["1",0.0,0.0],["2",5.0,0.0],["3",10.0,0.0],["4",15.0,0.0],["5",20.0,0.0],["6",25.0,0.0],["7",30.0,0.0],["8",35.0,0.0],["9",40.0,0.0],["10",45.0,0.0]]},{"ref":"J4","val":"Conn_02x03_Odd_Even","x":123.67,"y":94.01,"r":0,"side":"F","bb":[-1.8,-1.8,4.35,6.85],"pads":[["1",0.0,0.0],["2",2.54,0.0],["3",0.0,2.54],["4",2.54,2.54],["5",0.0,5.08],["6",2.54,5.08]]},{"ref":"C1","val":"1uF","x":167.79,"y":90.14,"r":90.0,"side":"F","bb":[-1.5,-2.25,3.0,2.25],"pads":[]},{"ref":"JP1","val":"SolderJumper_2_Open","x":165.04,"y":95.89,"r":0,"side":"B","bb":[-1.65,-1.25,1.65,1.25],"pads":[]},{"ref":"JP2","val":"SolderJumper_3_Open","x":168.29,"y":102.89,"r":270.0,"side":"B","bb":[-2.3,-1.25,2.3,1.25],"pads":[]},{"ref":"JP3","val":"SolderJumper_2_Open","x":161.29,"y":99.64,"r":90.0,"side":"B","bb":[-1.65,-1.25,1.65,1.25],"pads":[]},{"ref":"R3","val":"2.2k","x":161.29,"y":95.64,"r":0,"side":"F","bb":[-1.05,-1.5,8.67,1.5],"pads":[]}]},"DC":{"outline":[[91.46,89.69],[89.46,89.69],[89.36,89.68],[89.25,89.67],[89.15,89.64],[89.06,89.6],[88.96,89.56],[88.87,89.5],[88.79,89.43],[88.72,89.36],[88.65,89.28],[88.6,89.19],[88.55,89.1],[88.51,89.0],[88.48,88.9],[88.47,88.79],[88.46,88.69],[88.46,61.69],[88.47,61.59],[88.48,61.48],[88.51,61.38],[88.55,61.28],[88.6,61.19],[88.65,61.1],[88.72,61.02],[88.79,60.95],[88.87,60.88],[88.96,60.82],[89.06,60.78],[89.15,60.74],[89.25,60.71],[89.36,60.7],[89.46,60.69],[91.46,60.69],[175.46,60.69],[175.57,60.7],[175.67,60.71],[175.77,60.74],[175.87,60.78],[175.96,60.82],[176.05,60.88],[176.13,60.95],[176.21,61.02],[176.27,61.1],[176.33,61.19],[176.38,61.28],[176.41,61.38],[176.44,61.48],[176.46,61.59],[176.46,61.69],[176.46,98.69],[176.46,98.79],[176.44,98.9],[176.41,99.0],[176.38,99.1],[176.33,99.19],[176.27,99.28],[176.21,99.36],[176.13,99.43],[176.05,99.5],[175.96,99.56],[175.87,99.6],[175.77,99.64],[175.67,99.67],[175.57,99.68],[175.46,99.69],[157.46,99.69],[157.36,99.68],[157.25,99.67],[157.15,99.64],[157.06,99.6],[156.96,99.56],[156.87,99.5],[156.79,99.43],[156.72,99.36],[156.65,99.28],[156.6,99.19],[156.55,99.1],[156.51,99.0],[156.48,98.9],[156.47,98.79],[156.46,98.69],[156.46,90.69],[156.46,90.59],[156.44,90.48],[156.41,90.38],[156.38,90.28],[156.33,90.19],[156.27,90.1],[156.21,90.02],[156.13,89.95],[156.05,89.88],[155.96,89.82],[155.87,89.78],[155.77,89.74],[155.67,89.71],[155.57,89.7],[155.46,89.69],[91.46,89.69]],"mods":[{"ref":"J1","val":"Screw_Terminal_01x10","x":173.46,"y":69.69,"r":180.0,"side":"F","bb":[-3.0,-4.5,48.0,5.5],"pads":[["1",0.0,0.0],["2",5.0,0.0],["3",10.0,0.0],["4",15.0,0.0],["5",20.0,0.0],["6",25.0,0.0],["7",30.0,0.0],["8",35.0,0.0],["9",40.0,0.0],["10",45.0,0.0]]},{"ref":"J2","val":"Screw_Terminal_01x04","x":117.46,"y":69.69,"r":180.0,"side":"F","bb":[-3.0,-4.5,18.0,5.5],"pads":[["1",0.0,0.0],["2",5.0,0.0],["3",10.0,0.0],["4",15.0,0.0]]},{"ref":"J7","val":"Conn_02x12_Top_Bottom","x":150.88,"y":80.27,"r":180.0,"side":"F","bb":[-4.08,-9.42,37.07,4.25],"pads":[["",2.16,-4.32],["",30.86,-4.32],["1",0.0,0.0],["2",3.0,0.0],["3",6.0,0.0],["4",9.0,0.0],["5",12.0,0.0],["6",15.0,0.0],["7",18.0,0.0],["8",21.0,0.0],["9",24.0,0.0],["10",27.0,0.0],["11",30.0,0.0],["12",33.0,0.0],["13",0.0,3.0],["14",3.0,3.0],["15",6.0,3.0],["16",9.0,3.0],["17",12.0,3.0],["18",15.0,3.0],["19",18.0,3.0],["20",21.0,3.0],["21",24.0,3.0],["22",27.0,3.0],["23",30.0,3.0],["24",33.0,3.0]]},{"ref":"H1","val":"MountingHole_Pad","x":92.96,"y":85.19,"r":0,"side":"F","bb":[-3.45,-3.45,3.45,3.45],"pads":[]},{"ref":"JP1","val":"SolderJumper_3_Open","x":160.76,"y":94.69,"r":180.0,"side":"F","bb":[-2.3,-1.25,2.3,1.25],"pads":[]},{"ref":"M1","val":"Fan_Tacho_PWM","x":164.46,"y":78.69,"r":270.0,"side":"F","bb":[-1.75,-3.2,9.35,3.8],"pads":[["1",0.0,0.0],["2",2.54,0.0],["3",5.08,0.0],["4",7.62,0.0],["",5.08,-2.16]]},{"ref":"TP1","val":"TestPoint","x":171.46,"y":88.69,"r":0,"side":"F","bb":[-1.8,-1.8,1.8,1.8],"pads":[]},{"ref":"TP2","val":"TestPoint","x":171.46,"y":95.52,"r":0,"side":"F","bb":[-1.8,-1.8,1.8,1.8],"pads":[]}]}};

const PLACE = {
  J20:{pos:[140,72,-18], n:[-1,0,0], ex:[0,-1,0]},
  J22:{pos:[2,88,-104], n:[0,0,1], ex:[1,0,0]},
  DC: {pos:[-56,3,18], n:[0,1,0], ex:[-1,0,0]}
};
function setBasis(g,n,ex){
  const Y=new THREE.Vector3().fromArray(n).normalize();
  const X=new THREE.Vector3().fromArray(ex).normalize();
  const Z=new THREE.Vector3().crossVectors(X,Y);
  const m=new THREE.Matrix4().makeBasis(X,Y,Z);
  g.quaternion.setFromRotationMatrix(m);
}
const HGT = {
  Screw_Terminal:12, Conn_02x:9, DB15:13, AudioJack3:12, ATmega:4.5, LCC110:4.5,
  Crystal:5, CP:12, C:4, R:2.6, D:2.6, SolderJumper:0.4, MountingHole:0.6, TestPoint:1.5, Fan:9
};
const COL = {
  pcb:0x1f7a4d, pcbEdge:0x0f4a2e, term:0x2f8f3e, black:0x1b1b1f, metal:0x9aa0aa,
  tan:0xc4a06a, blue:0x2f6fd0, gold:0xd9b44a, pi:0x0f5f45, amp:0x27408b, purple:0x5a2d82
};

let T = null; // three state

function kindOf(val){
  if(val.indexOf("Screw_Terminal")===0) return ["Screw_Terminal",COL.term];
  if(val.indexOf("Conn_02x")===0) return ["Conn_02x",COL.black];
  if(val.indexOf("DB15")===0) return ["DB15",COL.metal];
  if(val==="AudioJack3") return ["AudioJack3",COL.black];
  if(val.indexOf("ATmega")===0) return ["ATmega",COL.black];
  if(val==="LCC110") return ["LCC110",COL.black];
  if(val==="Crystal") return ["Crystal",COL.metal];
  if(val.indexOf("uF")>0 && val!=="1uF") return ["CP",COL.blue];
  if(val.indexOf("F")>0) return ["C",COL.tan];
  if(val.indexOf("Solder")===0) return ["SolderJumper",COL.gold];
  if(val.indexOf("Mounting")===0) return ["MountingHole",COL.gold];
  if(val==="TestPoint") return ["TestPoint",COL.gold];
  if(val.indexOf("Fan")===0) return ["Fan",COL.black];
  if(/^[\d.]+k?$/.test(val)) return ["R",COL.tan];
  if(val.indexOf("D_")===0) return ["D",COL.black];
  return ["R",COL.tan];
}
function krot(x,y,deg){const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return [x*c+y*s,-x*s+y*c];}

function makeBoard(key){
  const d=PCB[key], o=d.outline;
  let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;
  o.forEach(p=>{mnx=Math.min(mnx,p[0]);mny=Math.min(mny,p[1]);mxx=Math.max(mxx,p[0]);mxy=Math.max(mxy,p[1]);});
  const cx=(mnx+mxx)/2, cy=(mny+mxy)/2, t=1.6;
  const shape=new THREE.Shape();
  o.forEach((p,i)=>{const X=p[0]-cx,Y=p[1]-cy; i?shape.lineTo(X,Y):shape.moveTo(X,Y);});
  const geo=new THREE.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false});
  const pcb=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:COL.pcb}));
  pcb.rotation.x=Math.PI/2; pcb.position.y=t;
  const g=new THREE.Group(); g.add(pcb);
  g.userData.center=[cx,cy]; g.userData.thick=t;
  const L=(kx,ky,h)=>new THREE.Vector3(kx-cx,(h===undefined?t:h),ky-cy);
  d.mods.forEach(m=>{
    const [kd,color]=kindOf(m.val); const h=HGT[kd]||3;
    if(kd==="MountingHole"||kd==="TestPoint"||kd==="SolderJumper"){
      const r=kd==="MountingHole"?2.2:1.2;
      const mh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.6,12),new THREE.MeshLambertMaterial({color:COL.gold}));
      mh.position.copy(L(m.x,m.y,t+0.3)); g.add(mh); return;
    }
    const w=m.bb[2]-m.bb[0], dp=m.bb[3]-m.bb[1];
    const bcx=(m.bb[0]+m.bb[2])/2, bcy=(m.bb[1]+m.bb[3])/2;
    const off=krot(bcx,bcy,m.r);
    const up = m.side==="B" ? -1 : 1;
    let mesh;
    if(kd==="CP"){
      mesh=new THREE.Mesh(new THREE.CylinderGeometry(Math.min(w,dp)/2,Math.min(w,dp)/2,h,16),new THREE.MeshLambertMaterial({color}));
    } else {
      mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,dp),new THREE.MeshLambertMaterial({color}));
      mesh.rotation.y=m.r*Math.PI/180;
    }
    mesh.position.copy(L(m.x+off[0], m.y+off[1], up>0 ? t+h/2 : -h/2));
    g.add(mesh);
    if(kd==="Screw_Terminal"){
      m.pads.forEach(p=>{
        const q=krot(p[1],p[2],m.r);
        const s=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,1,10),new THREE.MeshLambertMaterial({color:COL.metal}));
        s.position.copy(L(m.x+q[0], m.y+q[1], t+h));
        g.add(s);
      });
    }
  });
  return g;
}

function padLocal(key,ref,pad){
  const d=PCB[key], c=PCB[key].__c;
  const m=d.mods.find(x=>x.ref===ref); if(!m) return null;
  const p=m.pads.find(x=>x[0]===String(pad)); if(!p) return null;
  const q=krot(p[1],p[2],m.r);
  return {kx:m.x+q[0], ky:m.y+q[1]};
}
function boardPoint(key,ref,pad,lift){
  const g=T.boards[key], ctr=g.userData.center, t=g.userData.thick;
  let kx,ky;
  if(pad!==null && pad!==undefined){ const pl=padLocal(key,ref,pad); kx=pl.kx; ky=pl.ky; }
  else { const m=PCB[key].mods.find(x=>x.ref===ref); kx=m.x; ky=m.y; }
  const v=new THREE.Vector3(kx-ctr[0], t+(lift===undefined?13:lift), ky-ctr[1]);
  return g.localToWorld(v);
}

function label(text,size){
  const cv=document.createElement("canvas");
  const ctx=cv.getContext("2d");
  const f=34; ctx.font="600 "+f+"px Outfit, sans-serif";
  const w=Math.ceil(ctx.measureText(text).width)+28;
  cv.width=w*1; cv.height=58;
  const c2=cv.getContext("2d");
  c2.font="600 "+f+"px Outfit, sans-serif"; c2.textBaseline="middle";
  c2.fillStyle="rgba(10,11,13,.78)";
  c2.beginPath(); c2.roundRect ? c2.roundRect(0,0,cv.width,cv.height,14) : c2.rect(0,0,cv.width,cv.height); c2.fill();
  c2.fillStyle="#fff"; c2.fillText(text,14,30);
  const tex=new THREE.CanvasTexture(cv);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,depthTest:false,transparent:true}));
  const hh=(size||12);
  sp.scale.set(cv.width/cv.height*hh, hh, 1);
  sp.renderOrder=999;
  return sp;
}

function box(w,h,d,color,opts){
  const o=opts||{};
  const mat=new THREE.MeshLambertMaterial({color:color, transparent:!!o.op, opacity:o.op||1});
  return new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
}

function buildPi(){
  const g=new THREE.Group();
  const b=box(85,1.6,56,COL.pi); b.position.y=0.8; g.add(b);
  // GPIO header along +z edge (x from -33), 2x20
  const hd=box(51,5,5,COL.black); hd.position.set(-6,4,-24.5); g.add(hd);
  g.userData.pin=function(n){
    // n: 1..40, odd row z=-26, even row z=-23.5 ; pin1 at x=-31
    const col=Math.floor((n-1)/2), row=(n%2)?0:1;
    return new THREE.Vector3(-31+col*2.54, 7, -26+row*2.54);
  };
  const usb1=box(17,15,13,COL.metal); usb1.position.set(30,8,16); g.add(usb1);
  const usb2=box(17,15,13,COL.metal); usb2.position.set(30,8,-2); g.add(usb2);
  const eth=box(17,14,13,COL.metal); eth.position.set(30,8,-18); g.add(eth);
  const usbc=box(9,3.5,7,COL.metal); usbc.position.set(-38,3.5,17); g.add(usbc);
  const h0=box(7,3,6,COL.metal); h0.position.set(-38,3.5,4); g.add(h0);
  const h1=box(7,3,6,COL.metal); h1.position.set(-38,3.5,-9); g.add(h1);
  const soc=box(15,2.5,15,COL.black); soc.position.set(0,3,0); g.add(soc);
  g.userData.hdmi0=new THREE.Vector3(-42,4,4);
  g.userData.usbA=new THREE.Vector3(40,8,16);
  return g;
}
function buildPanelIO(){
  const g=new THREE.Group();
  const b=box(34,1.6,14,0x6b4f2a); b.position.y=0.8; g.add(b);
  [-9,9].forEach(x=>{
    const k=box(9,4,9,COL.black); k.position.set(x,3.6,1); g.add(k);
    const c=box(5,3,5,COL.metal); c.position.set(x,7,1); g.add(c);
  });
  g.userData.play=new THREE.Vector3(-9,6,-5);
  g.userData.b2=new THREE.Vector3(9,6,-5);
  return g;
}
function buildAdapter(){
  const g=new THREE.Group();
  const b=box(52,14,26,COL.black); b.position.y=7; g.add(b);
  const vga=box(8,13,22,COL.blue); vga.position.set(-29,8,0); g.add(vga);
  const hd=box(6,6,16,COL.metal); hd.position.set(27,7,0); g.add(hd);
  const jk=box(6,6,6,COL.metal); jk.position.set(0,7,15); g.add(jk);
  g.userData.vga=new THREE.Vector3(-36,8,0);
  g.userData.hdmi=new THREE.Vector3(32,7,0);
  g.userData.jack=new THREE.Vector3(0,7,20);
  g.userData.usb=new THREE.Vector3(0,7,-16);
  return g;
}
function buildAmp(){
  const g=new THREE.Group();
  const b=box(26,1.6,20,COL.amp); b.position.y=0.8; g.add(b);
  const ic=box(8,2.5,6,COL.black); ic.position.set(0,3,0); g.add(ic);
  const t1=box(4,6,16,COL.term); t1.position.set(-12,4.5,0); g.add(t1);
  const t2=box(4,6,16,COL.term); t2.position.set(12,4.5,0); g.add(t2);
  g.userData.inp=new THREE.Vector3(-13,8,-4);
  g.userData.pwr=new THREE.Vector3(-13,8,6);
  g.userData.out=new THREE.Vector3(13,8,0);
  return g;
}

const NODE3 = [
  {id:"bJ20", label:"Placa J20"},
  {id:"bJ22", label:"Placa J22"},
  {id:"bDC",  label:"Placa down converter"},
  {id:"pi",   label:"Raspberry Pi 5"},
  {id:"adp",  label:"Adaptador HDMI→VGA"},
  {id:"amp",  label:"Amplificador"},
  {id:"io",   label:"Panel IO"},
  {id:"pav",  label:"Down converter original"},
  {id:"chJ20",label:"Arnés J20"},
  {id:"chJ22",label:"Arnés J22"}
];

function pt(x,y,z){return new THREE.Vector3(x,y,z);}

function build3D(){
  const host=document.getElementById("stage3");
  const W=host.clientWidth||900, H=host.clientHeight||600;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(42,W/H,1,3000);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  renderer.setSize(W,H); host.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0x404050,0.85));
  const d1=new THREE.DirectionalLight(0xffffff,0.55); d1.position.set(120,220,160); scene.add(d1);
  const d2=new THREE.DirectionalLight(0xffffff,0.3); d2.position.set(-160,120,-120); scene.add(d2);

  T={scene:scene,camera:camera,renderer:renderer,boards:{},nodes:{},wires:{},labels:[],picks:[],host:host};

  // chassis (esquemático)
  const chassis=new THREE.Group(); T.chassis=chassis; scene.add(chassis);
  const matC=new THREE.MeshLambertMaterial({color:0x8d949f,transparent:true,opacity:0.12,side:THREE.DoubleSide});
  const floor=new THREE.Mesh(new THREE.BoxGeometry(300,3,220),matC); floor.position.y=-1.5; chassis.add(floor);
  const back=new THREE.Mesh(new THREE.BoxGeometry(300,128,3),matC); back.position.set(0,64,-110); chassis.add(back);
  const right=new THREE.Mesh(new THREE.BoxGeometry(3,128,220),matC); right.position.set(150,64,0); chassis.add(right);
  const crtMat=new THREE.MeshLambertMaterial({color:0xa9b4c4,transparent:true,opacity:0.13,side:THREE.DoubleSide});
  const crt=new THREE.Mesh(new THREE.CylinderGeometry(86,30,104,28,1,true),crtMat);
  crt.rotation.x=Math.PI/2; crt.position.set(0,124,-166); chassis.add(crt);
  const crtL=label("CRT y placa analógica",11); crtL.position.set(0,182,-166); chassis.add(crtL); T.labels.push(crtL);
  [[-110,0,88],[110,0,88]].forEach(p=>{
    const sp=new THREE.Mesh(new THREE.CylinderGeometry(14,14,10,20),new THREE.MeshLambertMaterial({color:0x3a3d45}));
    sp.rotation.x=Math.PI/2; sp.position.set(p[0],16,p[2]); chassis.add(sp);
  });

  // placas reales
  ["J20","J22","DC"].forEach(k=>{
    const g=makeBoard(k); const p=PLACE[k];
    g.position.fromArray(p.pos); setBasis(g,p.n,p.ex);
    scene.add(g); T.boards[k]=g;
  });
  T.nodes.bJ20=T.boards.J20; T.nodes.bJ22=T.boards.J22; T.nodes.bDC=T.boards.DC;

  scene.updateMatrixWorld(true);
  const pi=buildPi(); pi.position.set(8,4,62); scene.add(pi); T.nodes.pi=pi;
  const adp=buildAdapter(); adp.position.set(98,2,30); scene.add(adp); T.nodes.adp=adp;
  const amp=buildAmp(); amp.position.set(26,2,-34); scene.add(amp); T.nodes.amp=amp;

  const io=buildPanelIO(); io.position.set(-58,2,98); scene.add(io); T.nodes.io=io;

  const pav=new THREE.Group();
  const pavb=box(112,34,76,0x6b7280,{op:0.9}); pavb.position.y=17; pav.add(pavb);
  const j7=box(8,12,44,COL.black); j7.position.set(58,20,0); pav.add(j7);
  pav.position.set(-92,2,-58); scene.add(pav); T.nodes.pav=pav;
  pav.userData.j7=new THREE.Vector3(64,20,0);

  scene.updateMatrixWorld(true);
  // conectores del chasis (arneses)
  const mk=(w,h,d,pos)=>{const b=box(w,h,d,0x2b2e36); b.position.copy(pos); scene.add(b); return b;};
  const ch20=new THREE.Group(); const b20=box(8,28,14,0x2b2e36); ch20.add(b20);
  ch20.position.copy(boardPoint("J20","J2",null,-6)); scene.add(ch20); T.nodes.chJ20=ch20;
  const ch22=new THREE.Group(); const b22=box(36,14,8,0x2b2e36); ch22.add(b22);
  ch22.position.copy(boardPoint("J22","J1",null,-6)); scene.add(ch22); T.nodes.chJ22=ch22;

  // etiquetas
  const LBL=[["bJ20",[-10,46,26]],["bJ22",[-4,30,10]],["bDC",[0,28,0]],["pi",[0,24,0]],
             ["adp",[0,26,0]],["amp",[0,22,0]],["io",[0,20,0]],["pav",[0,44,0]],["chJ20",[26,-14,-6]],["chJ22",[36,-2,-8]]];
  LBL.forEach(([id,off])=>{
    const n=NODE3.find(x=>x.id===id);
    const sp=label(n.label,10);
    const w=new THREE.Vector3(); T.nodes[id].getWorldPosition(w);
    sp.position.set(w.x+off[0], w.y+off[1], w.z+off[2]);
    scene.add(sp); T.labels.push(sp); T.nodes[id].userData.labelSprite=sp; T.nodes[id].userData.labelOff=off;
  });

  // superficies clicables por nodo
  Object.keys(T.nodes).forEach(id=>{
    T.nodes[id].traverse(o=>{ if(o.isMesh){ o.userData.pick={type:"node",id:id}; T.picks.push(o); } });
  });

  buildWires();
  T.home={pos:new THREE.Vector3(-250,205,330), tgt:new THREE.Vector3(5,42,-12)};
  T.target=T.home.tgt.clone(); camera.position.copy(T.home.pos); camera.lookAt(T.target);
  attachControls();
  window.__setcam=function(x,y,z){T.camera.position.set(x,y,z);T.camera.lookAt(T.target);};
  window.__T=T;
  window.addEventListener("resize",resize3);
  (function loop(){ requestAnimationFrame(loop); if(T.dirty!==false) renderer.render(scene,camera); })();
}

function wirePts(a,b,na,nb,arc){
  const A=a.clone(), B=b.clone();
  const la=A.clone().add(na.clone().multiplyScalar(14));
  const lb=B.clone().add(nb.clone().multiplyScalar(14));
  const mid=la.clone().add(lb).multiplyScalar(0.5);
  mid.y+=(arc===undefined?26:arc);
  return [A,la,mid,lb,B];
}
const UY=new THREE.Vector3(0,1,0);
function bn(key){ // normal saliente de una placa
  const g=T.boards[key]; const v=new THREE.Vector3(0,1,0).applyQuaternion(g.getWorldQuaternion(new THREE.Quaternion()));
  return v;
}

function buildWires(){
  const P=(k,r,p,l)=>boardPoint(k,r,p,l);
  const world=(node,local)=>node.localToWorld(local.clone());
  const n20=bn("J20"), n22=bn("J22"), nDC=bn("DC");
  const pi=T.nodes.pi, adp=T.nodes.adp, amp=T.nodes.amp, io=T.nodes.io;
  const piJ2=new THREE.Vector3(-37,4,11);   // header J2, posición aproximada
  const defs=[
    ["c-io-play", world(io,io.userData.play), P("J20","J5",4,12), UY, n20, 34],
    ["c-io-b2", world(io,io.userData.b2), world(pi,pi.userData.pin(11)), UY, UY, 30],
    ["c-front", P("J22","J2",4), world(pi,piJ2), n22, UY, 30],
    ["c-ac",   P("J22","J2",1), P("DC","J2",4), n22, nDC, 10],
    ["c-dco",  P("J20","J1",5), P("DC","J2",1), n20, nDC, 26],
    ["c-btn",  P("J22","J2",4), P("J20","J1",1), n22, n20, 16],
    ["c-led",  P("J20","J1",6), P("J22","J2",3), n20, n22, 6],
    ["c-vga",  world(adp,adp.userData.vga), P("J20","J4",null,16), UY, n20, 10],
    ["c-hdmi", world(pi,pi.userData.hdmi0), world(adp,adp.userData.hdmi), UY, UY, 22],
    ["c-aud",  world(adp,adp.userData.jack), world(amp,amp.userData.inp), UY, UY, 12],
    ["c-spk",  world(amp,amp.userData.out), P("J22","J2",8), UY, n22, 12],
    ["c-5vamp",world(pi,pi.userData.pin(4)), world(amp,amp.userData.pwr), UY, UY, 14],
    ["c-uart", P("J20","J5",null,12), world(pi,pi.userData.pin(10)), n20, UY, 20],
    ["c-amber",world(pi,pi.userData.pin(16)), P("J22","J2",5), UY, n22, 22],
    ["p-j20",  T.nodes.chJ20.position.clone(), P("J20","J2",null,-2), n20.clone().negate(), n20.clone().negate(), 4],
    ["p-j22",  T.nodes.chJ22.position.clone(), P("J22","J1",null,-2), n22.clone().negate(), n22.clone().negate(), 4],
    ["p-pav",  world(T.nodes.pav,T.nodes.pav.userData.j7), P("DC","J7",null,10), UY, nDC, 16]
  ];
  defs.forEach(([id,a,b,na,nb,arc])=>{
    const c=CONNS.find(x=>x.id===id); if(!c) return;
    const curve=new THREE.CatmullRomCurve3(wirePts(a,b,na,nb,arc));
    const r = c.pair?2.2 : (c.cat==="plug"?2.8:1.6);
    const col=getComputedStyle(document.documentElement).getPropertyValue(CATS[c.cat].color).trim()||"#888";
    const mat=new THREE.MeshLambertMaterial({color:new THREE.Color(col)});
    const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,40,r,8,false),mat);
    mesh.userData.pick={type:"conn",id:id};
    mesh.userData.baseColor=col;
    T.scene.add(mesh); T.wires[id]=mesh; T.picks.push(mesh);
  });
}

function resize3(){
  if(!T) return;
  const W=T.host.clientWidth, H=T.host.clientHeight;
  if(!W||!H) return;
  T.camera.aspect=W/H; T.camera.updateProjectionMatrix(); T.renderer.setSize(W,H);
}

function attachControls(){
  const el=T.renderer.domElement, cam=T.camera;
  let drag=null, moved=0;
  const sph=new THREE.Spherical();
  function toSph(){ const v=cam.position.clone().sub(T.target); sph.setFromVector3(v); }
  function apply(){ const v=new THREE.Vector3().setFromSpherical(sph); cam.position.copy(T.target).add(v); cam.lookAt(T.target); }
  el.style.touchAction="none";
  el.addEventListener("pointerdown",e=>{
    el.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey}; moved=0; toSph();
  });
  el.addEventListener("pointermove",e=>{
    if(!drag) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag.x=e.clientX; drag.y=e.clientY;
    moved+=Math.abs(dx)+Math.abs(dy);
    if(drag.pan){
      const s=sph.radius*0.0016;
      const rx=new THREE.Vector3().setFromMatrixColumn(cam.matrix,0);
      const ry=new THREE.Vector3().setFromMatrixColumn(cam.matrix,1);
      T.target.add(rx.multiplyScalar(-dx*s)).add(ry.multiplyScalar(dy*s));
      apply();
    } else {
      sph.theta-=dx*0.006; sph.phi=Math.max(0.12,Math.min(Math.PI-0.12,sph.phi-dy*0.006)); apply();
    }
  });
  el.addEventListener("pointerup",e=>{
    if(drag && moved<6) pick3(e);
    drag=null;
  });
  el.addEventListener("contextmenu",e=>e.preventDefault());
  el.addEventListener("wheel",e=>{
    e.preventDefault(); toSph();
    sph.radius=Math.max(90,Math.min(1400,sph.radius*(1+Math.sign(e.deltaY)*0.12))); apply();
  },{passive:false});
  // pinch
  let pd=null;
  el.addEventListener("touchmove",e=>{
    if(e.touches.length!==2) return;
    const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
    if(pd){ toSph(); sph.radius=Math.max(90,Math.min(1400,sph.radius*pd/d)); apply(); }
    pd=d;
  },{passive:true});
  el.addEventListener("touchend",()=>{pd=null;});
}

const ray=new THREE.Raycaster(), ndc=new THREE.Vector2();
function pick3(e){
  const r=T.renderer.domElement.getBoundingClientRect();
  ndc.x=((e.clientX-r.left)/r.width)*2-1; ndc.y=-((e.clientY-r.top)/r.height)*2+1;
  ray.setFromCamera(ndc,T.camera);
  const hit=ray.intersectObjects(T.picks,false)[0];
  if(!hit){ sel3(null,null); return; }
  let o=hit.object; while(o && !o.userData.pick) o=o.parent;
  if(!o){ sel3(null,null); return; }
  sel3(o.userData.pick.type,o.userData.pick.id);
}

const st3={sel:null,type:null,ex:0,labels:true,chassis:true};
function sel3(type,id){
  if(st3.sel===id && st3.type===type){ st3.sel=null; st3.type=null; }
  else { st3.sel=id; st3.type=type; }
  apply3(); renderPanel3();
}
function apply3(){
  if(!T) return;
  let conns=[], nodes=[];
  if(st3.type==="conn"){ conns=[st3.sel]; }
  else if(st3.type==="node"){ nodes=[st3.sel]; conns=CONNS.filter(c=>c.a===st3.sel||c.b===st3.sel).map(c=>c.id); }
  conns.forEach(id=>{const c=CONNS.find(x=>x.id===id); if(c) nodes.push(c.a,c.b);});
  const active=conns.length>0||nodes.length>0;
  Object.keys(T.wires).forEach(id=>{
    const w=T.wires[id], c=CONNS.find(x=>x.id===id);
    const vis=state.cats.has(c.cat) && (state.showOpt || !c.opt) && st3.ex<6;
    w.visible=vis;
    const on=!active||conns.includes(id);
    w.material.opacity=on?1:0.12; w.material.transparent=!on;
  });
  Object.keys(T.nodes).forEach(id=>{
    const dim=active && !nodes.includes(id);
    const sp=T.nodes[id].userData.labelSprite;
    if(sp){ sp.material.opacity=dim?0.25:1; }
    T.nodes[id].traverse(o=>{
      if(!o.isMesh) return;
      if(o.userData.op0===undefined) o.userData.op0=o.material.opacity;
      o.material.transparent = dim || o.userData.op0<1;
      o.material.opacity = dim ? Math.min(0.22,o.userData.op0) : o.userData.op0;
    });
  });
}
function explode3(v){
  const was=st3.ex; st3.ex=v;
  if(v>0 && st3.sel){ st3.sel=null; st3.type=null; renderPanel3(); }
  const dirs={bJ20:[.9,.15,.2],bJ22:[0,.3,-.9],bDC:[-.8,.15,.2],pi:[-.1,.1,.9],adp:[.8,.15,.5],amp:[.1,.7,-.2],io:[-.6,.1,.9],pav:[-1,.05,-.4],chJ20:[1.3,.2,.2],chJ22:[0,.45,-1.3]};
  Object.keys(dirs).forEach(id=>{
    const n=T.nodes[id]; if(!n) return;
    if(!n.userData.p0) n.userData.p0=n.position.clone();
    const d=dirs[id];
    n.position.set(n.userData.p0.x+d[0]*v, n.userData.p0.y+d[1]*v, n.userData.p0.z+d[2]*v);
    const sp=n.userData.labelSprite, off=n.userData.labelOff;
    if(sp){ const w=new THREE.Vector3(); n.getWorldPosition(w); sp.position.set(w.x+off[0],w.y+off[1],w.z+off[2]); }
  });
  apply3();
}
function renderPanel3(){
  const p=document.getElementById("panel3"); let h="";
  if(!st3.sel){
    h+='<p class="d-empty">Arrastra para girar, rueda o pellizco para acercar, Shift o botón derecho para desplazar. Toca una placa o un cable para ver su detalle.</p>';
    h+='<p class="sec-t">Placas y módulos</p><div class="list-btns">'+NODE3.map(n=>{
      const nd=NODES.find(x=>x.id===n.id);
      return `<button class="lbtn" data-nd3="${n.id}"><span class="material-symbols-outlined" aria-hidden="true" style="font-size:18px;color:var(--text-muted)">${nd.kind==="board"?"memory":nd.kind==="pi"?"developer_board":nd.kind==="chassis"?"cable":"widgets"}</span>${esc(nd.title)}</button>`;
    }).join("")+'</div>';
    h+='<p class="sec-t">Cables</p><div class="list-btns">'+["c-ac","c-dco","c-btn","c-led","c-vga","c-hdmi","c-aud","c-spk","c-5vamp","c-uart","c-amber","c-io-play","c-io-b2","c-front"].map(id=>{
      const c=CONNS.find(x=>x.id===id);
      return `<button class="lbtn" data-go3="${id}"><span class="dot${c.opt?" dash":""}" style="background:${cvar(CATS[c.cat].color)}"></span>${esc(c.title)}</button>`;
    }).join("")+'</div>';
  } else if(st3.type==="conn"){
    h=connHTML(CONNS.find(x=>x.id===st3.sel),"clr3");
  } else {
    h=nodeHTML(NODES.find(x=>x.id===st3.sel),"clr3","data-go3");
  }
  p.innerHTML=h;
  p.querySelectorAll("[data-go3]").forEach(b=>b.onclick=()=>{st3.sel=b.dataset.go3;st3.type="conn";apply3();renderPanel3();});
  p.querySelectorAll("[data-nd3]").forEach(b=>b.onclick=()=>{st3.sel=b.dataset.nd3;st3.type="node";apply3();renderPanel3();});
  const pb=p.querySelector("[data-pins]"); if(pb) pb.onclick=()=>{showPins(pb.dataset.pins); document.querySelector('.nav-item[data-view="pins"]').click()};
  const c=document.getElementById("clr3"); if(c) c.onclick=()=>{st3.sel=null;st3.type=null;apply3();renderPanel3();};
}

/* ================= Cables de cobre ================= */
const CW={red:"#d1262b",blk:"#1f1f22",wht:"#f1f1ed",grn:"#2e9b4a",blu:"#2f6fd1",yel:"#f2c230",org:"#f08a24",brn:"#7a4b2a"};
const CABLES=[
 {id:"k-ac",name:"Par trenzado 18–20 AWG",use:"24 VAC de la J22 al down converter",conns:["c-ac"],tramos:"1",hilos:"2",dia:"Ø 1,5–2,1 mm por hilo",
  spec:[["Calibre","18–20 AWG (0,5–0,82 mm²)"],["Tipo","Multifilar, aislación PVC de 300 V o más"],["Forma","2 hilos trenzados, una vuelta cada 2 cm"]],
  casa:["Cable de poder de PC o de electrodoméstico (3 × 0,75 mm²): usa el marrón y el azul.","Cordón paralelo de lámpara 2 × 0,75 mm².","Hilos de una fuente ATX (18 AWG)."],
  warn:["Lleva alterna siempre que el iMac esté enchufado: desenchufa antes de tocar estas bornas.","Trenzarlo reduce el zumbido que induce cerca del audio y del video."],
  w:[[-0.78,0,0.81,19,1.55,CW.blk],[0.78,0,0.81,19,1.55,CW.wht]]},
 {id:"k-sig",name:"Hilo de señal 24–26 AWG",use:"DCO, botón y LED entre J20, J22 y el down converter",conns:["c-dco","c-btn","c-led","c-amber"],tramos:"3 + 1 opcional",hilos:"1 por tramo",dia:"Ø 1,0–1,2 mm",
  spec:[["Calibre","24–26 AWG"],["Corriente","Pocos mA"],["Colores","Uno distinto por señal"]],
  casa:["Cable UTP de red: cada par trae colores distintos, ideal para no confundir señales.","Cable de alarma de 4 hilos.","Tiras de cable plano IDE."],
  warn:["Si usas UTP sólido, fíjalo para que no se doble una y otra vez: el alambre sólido se quiebra."],
  w:[[-1.25,0,0.51,7,1.15,CW.grn],[0,0,0.51,7,1.15,CW.blu],[1.25,0,0.51,7,1.15,CW.yel]]},
 {id:"k-spk",name:"4 hilos 22 AWG, dos pares",use:"Salidas del PAM8403 a la J22",conns:["c-spk"],tramos:"1",hilos:"4",dia:"Ø 4,6 mm con chaqueta",
  spec:[["Calibre","22 AWG (24 sirve en tramos cortos)"],["Colores sugeridos","rojo L+, negro L−, verde R+, blanco R−"],["Forma","Un par por canal"]],
  casa:["Cable de alarma 4 × 22 AWG (el de la figura).","Dos pares de un cable UTP.","Cable de parlante transparente, uno por canal."],
  warn:["Salida BTL: ningún − va a GND ni se une con el otro −."],
  jk:{d:4.6,t:0.6,col:CW.wht},w:[[0.69,-0.69,0.64,7,1.35,CW.red],[-0.69,-0.69,0.64,7,1.35,CW.blk],[-0.69,0.69,0.64,7,1.35,CW.wht],[0.69,0.69,0.64,7,1.35,CW.grn]]},
 {id:"k-5v",name:"Par 22 AWG rojo y negro",use:"+5 V de la Pi (pines 4 y 6) al PAM8403",conns:["c-5vamp"],tramos:"1",hilos:"2",dia:"Ø 1,4–1,6 mm por hilo",
  spec:[["Calibre","22 AWG (20 si lo tienes)"],["Corriente","Hasta ~1,5 A en picos de volumen"],["Tipo","Multifilar"]],
  casa:["Hilos rojo y negro de una fuente ATX.","Dos hilos de un cable de alarma."],
  warn:["No lo conectes a la Down Converter con un módulo común: se requiere una placa que soporte subidas de voltaje."],
  w:[[-0.78,0,0.64,7,1.5,CW.red],[0.78,0,0.64,7,1.5,CW.blk]]},
 {id:"k-aud",name:"Cable de audio blindado",use:"Jack del adaptador a la entrada del PAM8403",conns:["c-aud"],tramos:"1",hilos:"2 + malla",dia:"Ø 3–4 mm",
  spec:[["Conductores","Izquierdo, derecho y malla (GND)"],["Conector","3,5 mm macho en el lado del adaptador"],["Blindaje","Espiral o malla de cobre"]],
  casa:["Un cable auxiliar 3,5 mm: córtalo y usa un extremo.","Un cable RCA: une las dos mallas como GND."],
  warn:["Si los hilos internos son de colores brillantes sin plástico, son esmaltados: quema el esmalte con el cautín antes de estañar.","Si hay zumbido, une el GND de entrada con el del amplificador en un solo punto."],
  jk:{d:3.5,t:0.5,col:CW.blk},sh:2.4,w:[[-0.48,0,0.36,7,0.9,CW.wht],[0.48,0,0.36,7,0.9,CW.red]]},
 {id:"k-uart",name:"3 hilos 26 AWG + divisor",use:"Serial entre J20 y la Pi (opcional)",conns:["c-uart"],tramos:"1 opcional",hilos:"3 + resistencias 1 kΩ y 2 kΩ",dia:"Ø 1,2–1,3 mm por hilo",
  spec:[["Calibre","26 AWG"],["Conector","Dupont hembra en la Pi"],["Extra","1 kΩ en serie y 2 kΩ a GND en la línea TX del ATmega"]],
  casa:["Cables Dupont.","Una tira de 3 hilos de cable plano IDE."],
  warn:["Sin el divisor, los 5 V del ATmega dañan la GPIO de la Pi."],
  w:[[-1.27,0,0.4,7,1.25,CW.org],[0,0,0.4,7,1.25,CW.yel],[1.27,0,0.4,7,1.25,CW.blk]]}
];
const CEL="#4fa3e0",CAF="#7a4b2a";
const ETH=(x,c)=>[x,0,0.51,1,0.95,c], NEG=(x,c)=>[x,0,1.25,28,2.4,c];
const USAR={
 "k-ac":{u:"cable celeste + cable café",d:"Café → +AC (J22 J2-1 → DC J2-4) · celeste → −AC (J22 J2-2 → DC J2-3). Déjalos dentro de la chaqueta negra.",l:"40 cm del cable negro",w:[NEG(-1.25,CAF),NEG(1.25,CEL)]},
 "k-sig":{u:"Ethernet-colores (trozo 1)",d:"Naranja → DCO · blanco-naranja → botón · marrón → LED verde · blanco-marrón → LED ámbar (opcional).",l:"4 hilos de 40 cm",w:[ETH(-1.5,"#f08a24"),ETH(-0.5,"#f1f1ed"),ETH(0.5,"#7a4b2a"),ETH(1.5,"#f1f1ed")]},
 "k-spk":{u:"Ethernet-colores (trozo 1)",d:"Par azul = izquierdo: azul → L+ (J2-8), blanco-azul → L− (J2-7) · par verde = derecho: verde → R+ (J2-10), blanco-verde → R− (J2-9). Deja cada par trenzado.",l:"4 hilos de 35 cm",jk:null,w:[ETH(-1.5,"#2f6fd1"),ETH(-0.5,"#f1f1ed"),ETH(0.5,"#2e9b4a"),ETH(1.5,"#f1f1ed")]},
 "k-5v":{u:"cable café + cable celeste",d:"Café → +5 V (Pi pin 4 → VCC) · celeste → GND (Pi pin 6 → GND), con Dupont en el extremo de la Pi. Usa otro trozo del cable negro, distinto al de 24 VAC.",l:"40 cm del cable negro",w:[NEG(-1.25,CAF),NEG(1.25,CEL)]},
 "k-aud":{u:"Cable de audio blindado (por conseguir)",d:"Un auxiliar 3,5 mm macho cortado: punta → L, anillo → R, malla → GND.",l:"30 cm"},
 "k-uart":{u:"Ethernet-colores (trozo 2)",d:"Naranja → Pi pin 8 a J20 J5-3 · verde → J20 J5-5 a divisor a Pi pin 10 · marrón → Pi pin 14 a J20 J3-6.",l:"3 hilos de 50 cm",w:[ETH(-1.1,"#f08a24"),ETH(0,"#2e9b4a"),ETH(1.1,"#7a4b2a")]}
};
CABLES.forEach(k=>{const o=USAR[k.id]; k.usar=o.u; k.usarD=o.d; k.largo=o.l; if(o.w){k.w=o.w; if("jk" in o) k.jk=o.jk;}});
(function(){
  const k=CABLES.find(x=>x.id==="k-aud");
  k.usar="Cable auxiliar 3,5 mm macho–macho (ya lo tienes)";
  k.usarD="Se corta: un plug va al adaptador y los tres hilos se sueldan a la entrada del PAM8403.";
  const cu="#c8763a", met="url(#aMet)", T="var(--text-main)", M="var(--text-muted)";
  const lead=(x,y1,y2,t)=>`<path d="M${x} ${y1}V${y2}H${x+4}" fill="none" stroke="${T}" stroke-width="1.2"/><circle cx="${x}" cy="${y1}" r="2.6" fill="${T}"/><text x="${x+8}" y="${y2+5}" font-size="14" fill="${T}">${t}</text>`;
  const wire=(d,col,end)=>`<path d="${d}" fill="none" stroke="var(--m3-outline)" stroke-width="8" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round"/>`+end;
  const bare=(x,y1,y2)=>`<path d="M${x} ${y1}V${y2}" stroke="${cu}" stroke-width="3"/><circle cx="${x}" cy="${y2}" r="6" fill="#d9dde2" stroke="#8a9199"/>`;
  let s=`<defs><linearGradient id="aMet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#b9bec5"/><stop offset="1" stop-color="#767d86"/></linearGradient></defs>`;
  // plug
  s+=`<path d="M20 70Q20 60 30 60H45V80H30Q20 80 20 70Z" fill="${met}"/><rect x="45" y="60" width="4" height="20" fill="#222"/><rect x="49" y="60" width="23" height="20" fill="${met}"/><rect x="72" y="60" width="4" height="20" fill="#222"/><rect x="76" y="60" width="42" height="20" fill="${met}"/><rect x="118" y="52" width="64" height="36" rx="6" fill="#2a2a2e"/><path d="M182 58L208 64V76L182 82Z" fill="#2a2a2e"/>`;
  // cable que baja
  s+=`<path d="M206 70H300Q330 70 330 100V140" fill="none" stroke="#1f1f22" stroke-width="11"/><rect x="318" y="126" width="24" height="28" rx="3" fill="#888" fill-opacity=".35" stroke="var(--m3-outline)"/><text x="350" y="138" font-size="13" fill="${M}">termorretráctil</text><text x="350" y="154" font-size="13" fill="${M}">en el corte</text>`;
  // etiquetas del plug
  s+=lead(97,80,112,"Manga → GND (malla)")+lead(60,80,134,"Anillo → derecho (R)")+lead(32,80,156,"Punta → izquierdo (L)");
  // hilos
  s+=wire("M322 154V200H140V286","#f1f1ed",bare(140,286,312));
  s+=`<path d="M330 154V215H210V286" fill="none" stroke="#7f3d15" stroke-width="6" stroke-linejoin="round"/><path d="M330 154V215H210V286" fill="none" stroke="${cu}" stroke-width="4" stroke-dasharray="3 2" stroke-linejoin="round"/><path d="M330 160V215H210V280" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="10" stroke-linejoin="round"/>`+bare(210,286,312);
  s+=wire("M338 154V230H280V286","#d1262b",bare(280,286,312));
  s+=`<text x="148" y="192" font-size="13" fill="${M}">hilo de la punta</text><text x="292" y="262" font-size="13" fill="${M}">← malla retorcida</text><text x="292" y="278" font-size="13" fill="${M}">con termorretráctil</text>`;
  // módulo PAM8403
  s+=`<rect x="80" y="296" width="320" height="176" rx="10" fill="#1d5e36" stroke="#0f3a20"/>`;
  [[140,"L"],[210,"⊥"],[280,"R"]].forEach(([x,t])=>{s+=`<text x="${x}" y="342" font-size="15" font-weight="600" fill="#fff" text-anchor="middle">${t}</text>`});
  s+=`<text x="210" y="362" font-size="12" fill="#cfe8d6" text-anchor="middle">entrada de audio</text><rect x="185" y="376" width="92" height="40" rx="3" fill="#111"/><text x="231" y="401" font-size="13" fill="#ddd" text-anchor="middle">PAM8403</text>`;
  [[110,"+5V"],[150,"⊥"],[262,"L+"],[292,"L−"],[322,"R−"],[352,"R+"]].forEach(([x,t])=>{s+=`<circle cx="${x}" cy="456" r="6" fill="#d9dde2" stroke="#8a9199"/><text x="${x}" y="440" font-size="12" fill="#fff" text-anchor="middle">${t}</text>`});
  s+=`<text x="80" y="494" font-size="13" fill="${M}">café / celeste (+5 V)</text><text x="400" y="494" font-size="13" fill="${M}" text-anchor="end">Ethernet hacia J22</text>`;
  const svgA=`<svg viewBox="0 0 460 504" style="width:100%;max-width:520px;height:auto;display:block;margin:4px auto" role="img" aria-label="Cómo soldar el cable auxiliar al PAM8403">${s}</svg>`;
  const steps=["Corta el auxiliar dejando unos 30 cm con uno de los plugs.","Retira 3 cm de chaqueta, separa la malla y retuércela en un solo hilo.","Pela 5 mm de cada hilo interno e identifícalos con el multímetro en continuidad: punta = L, anillo = R, manga = malla.","Cubre la malla retorcida con termorretráctil y pon otro trozo en el corte de la chaqueta.","Estaña las puntas (si son esmaltadas, quema el esmalte con el cautín) y suéldalas a los pads L, ⊥ y R del PAM8403.","Conecta el plug al jack de audio del adaptador HDMI→VGA."];
  k.x=`<p class="sec-t">Cómo va soldado</p>${svgA}<ol class="notes" style="padding-left:20px">${steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p class="muted" style="font-size:13.5px">El orden de los pads cambia entre módulos: guíate por la serigrafía de tu PAM8403. Los colores de los hilos también varían; confíalos al multímetro, no al color.</p>`;
})();
(function(){
  const k=CABLES.find(x=>x.id==="k-uart");
  const T="var(--text-main)",OR="#f08a24",GR="#2e9b4a",BR="#7a4b2a";
  const pin=(x,y,hl)=>`<rect x="${x-6}" y="${y-6}" width="12" height="12" rx="2" fill="#d9dde2" stroke="${hl?"#fff":"#8a9199"}" stroke-width="${hl?2.5:1}"/>`;
  const w=(d,c)=>`<path d="${d}" fill="none" stroke="#0006" stroke-width="8" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5.5" stroke-linejoin="round"/>`;
  const res=(x,y,vert,lab,lx,ly)=>vert?`<rect x="${x-7}" y="${y}" width="14" height="36" rx="3" fill="#e7d6b8" stroke="#6b5a3a"/><path d="M${x-7} ${y+9}h14M${x-7} ${y+15}h14M${x-7} ${y+21}h14" stroke="#8b2d2d" stroke-width="2.5"/><text x="${lx}" y="${ly}" font-size="14" font-weight="600" fill="${T}">${lab}</text>`:`<rect x="${x}" y="${y-7}" width="40" height="14" rx="3" fill="#e7d6b8" stroke="#6b5a3a"/><path d="M${x+10} ${y-7}v14M${x+16} ${y-7}v14M${x+22} ${y-7}v14" stroke="#8b2d2d" stroke-width="2.5"/><text x="${lx}" y="${ly}" font-size="14" font-weight="600" fill="${T}">${lab}</text>`;
  let s=`<rect x="10" y="20" width="150" height="380" rx="10" fill="#1b4f9c"/><text x="22" y="46" font-size="15" font-weight="600" fill="#fff">Placa J20</text>`;
  s+=`<rect x="300" y="20" width="150" height="380" rx="10" fill="#1f7a44"/><text x="312" y="46" font-size="15" font-weight="600" fill="#fff">Raspberry Pi 5</text><text x="312" y="66" font-size="12" fill="#d6eedd">GPIO (pin 1 arriba)</text>`;
  s+=`<text x="60" y="76" font-size="13" fill="#fff">J5</text><text x="60" y="246" font-size="13" fill="#fff">J3</text>`;
  // cables (debajo de los pines)
  s+=w("M60 120H200V180H360",OR);
  s+=w("M60 150H180V210H360",GR);
  s+=w("M90 320H230V270H360",BR);
  s+=`<path d="M270 210V270" stroke="${T}" stroke-width="2"/>`;
  s+=res(205,210,false,"1 kΩ",205,196)+res(270,222,true,"2 kΩ",282,246);
  s+=`<circle cx="270" cy="210" r="4.5" fill="${T}"/><circle cx="270" cy="270" r="4.5" fill="${T}"/>`;
  // pines J20
  [[60,90],[90,90],[60,120,1],[90,120],[60,150,1],[90,150]].forEach(p=>s+=pin(p[0],p[1],p[2]));
  [[60,260],[90,260],[60,290],[90,290],[60,320],[90,320,1]].forEach(p=>s+=pin(p[0],p[1],p[2]));
  s+=`<text x="48" y="125" font-size="12" fill="#fff" text-anchor="end">3 RX</text><text x="48" y="155" font-size="12" fill="#fff" text-anchor="end">5 TX</text><text x="90" y="346" font-size="12" fill="#fff" text-anchor="middle">6 GND</text>`;
  // pines Pi
  for(let r=0;r<8;r++){s+=pin(330,90+r*30)+pin(360,90+r*30,[3,4,6].includes(r))}
  s+=`<text x="322" y="95" font-size="11" fill="#d6eedd" text-anchor="end">1</text><text x="374" y="185" font-size="13" fill="#fff">8 TXD</text><text x="374" y="215" font-size="13" fill="#fff">10 RXD</text><text x="374" y="275" font-size="13" fill="#fff">14 GND</text>`;
  const svgU=`<svg viewBox="0 0 460 420" style="width:100%;max-width:520px;height:auto;display:block;margin:4px auto" role="img" aria-label="Diagrama de conexión UART entre la placa J20 y la Raspberry Pi 5">${s}</svg>`;
  const legend=[[OR,"Naranja","Pi pin 8 (TXD) → J20 J5-3 (RX), directo."],[GR,"Verde","J20 J5-5 (TX) → resistencia de 1 kΩ → Pi pin 10 (RXD). Desde el lado de la Pi de esa resistencia, una de 2 kΩ va a GND."],[BR,"Marrón","Pi pin 14 (GND) → J20 J3-6 (GND). J5 no tiene GND propio."]];
  const steps=["Suelda la resistencia de 1 kΩ en serie en el hilo verde, cerca del extremo de la Pi, y cúbrela con termorretráctil.","Suelda la de 2 kΩ entre la unión de 1 kΩ con el hilo hacia la Pi y el hilo marrón. Así los 5 V del ATmega llegan como 3,3 V.","Termina los tres hilos del lado de la Pi en conectores Dupont hembra; del lado de J20, en Dupont hembra para J5-3, J5-5 y J3-6.","En la Pi agrega dtparam=uart0=on en /boot/firmware/config.txt y reinicia.","Con la CRT encendida, abre screen /dev/ttyAMA0 115200 y presiona p: deben aparecer los valores de ajuste."];
  k.x=`<p class="sec-t">Qué es</p><p style="font-size:14px">UART es una conexión serial de 3 hilos: uno para enviar (TX), uno para recibir (RX) y una tierra común. Aquí une la Pi con el ATmega de la placa J20, para ajustar desde la terminal la posición, el tamaño, el brillo y la geometría de la imagen del CRT. Es opcional: sin él el iMac muestra imagen igual, porque el ATmega inicializa la pantalla solo. Lo que envía uno lo recibe el otro, por eso TX va a RX y RX a TX.</p><p class="sec-t">Diagrama de conexiones</p>${svgU}<div class="list-btns" style="gap:6px">${legend.map(([c,n,t])=>`<div class="cable" style="align-items:flex-start"><span class="dot" style="background:${c};margin-top:6px"></span><div><strong>${n}:</strong> ${esc(t)}</div></div>`).join("")}</div><p class="sec-t">Paso a paso</p><ol class="notes" style="padding-left:20px">${steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><p class="muted" style="font-size:13.5px">Sin la resistencia de 2 kΩ, el pin 10 de la Pi recibiría 5 V y podría dañarse. Si no tienes 1 kΩ y 2 kΩ, sirve cualquier par con relación 1:2, como 10 kΩ y 20 kΩ o 2,2 kΩ y 4,7 kΩ.</p>`;
})();
const CAB_OF={}; CABLES.forEach(k=>k.conns.forEach(id=>CAB_OF[id]=k.id));
function kMetal(x,y,r){return `<circle cx="${x.toFixed(3)}" cy="${y.toFixed(3)}" r="${r.toFixed(3)}" fill="url(#kgCu)" stroke="#000" stroke-opacity=".3" stroke-width="${(r*0.14).toFixed(3)}"/>`}
function kStrands(x,y,cd,n){
  if(n<=1) return kMetal(x,y,cd/2);
  const caps=[1]; let tot=1,k=1; while(tot<n){const c=Math.floor(2*Math.PI*k); caps.push(c); tot+=c; k++}
  let left=n; const cnt=caps.map(c=>{const v=Math.min(c,left); left-=v; return v});
  const K=caps.length-1,u=(cd/2)/(K+0.5),sr=u*0.49; let s="";
  cnt.forEach((c,i)=>{ if(!c) return; if(i===0){s+=kMetal(x,y,sr);return} for(let j=0;j<c;j++){const a=i*0.41+2*Math.PI*j/c; s+=kMetal(x+i*u*Math.cos(a),y+i*u*Math.sin(a),sr)} });
  return s;
}
function kThumb(k){
  let r=0; k.w.forEach(w=>r=Math.max(r,Math.hypot(w[0],w[1])+w[4]/2)); if(k.jk) r=k.jk.d/2; r+=0.15;
  let s="";
  if(k.jk) s+=`<circle r="${k.jk.d/2}" fill="${k.jk.col}" stroke="var(--m3-outline)" stroke-width=".04"/><circle r="${k.jk.d/2-k.jk.t}" fill="var(--m3-surface-dim)"/>`;
  if(k.sh){const rr=k.sh/2-0.05,n=Math.floor(2*Math.PI*rr/0.1); for(let j=0;j<n;j++){const a=2*Math.PI*j/n; s+=kMetal(rr*Math.cos(a),rr*Math.sin(a),0.05)}}
  k.w.forEach(([x,y,cd,n,ins,col])=>{ s+=`<circle cx="${x}" cy="${y}" r="${ins/2}" fill="${col}" stroke="var(--m3-outline)" stroke-width=".04"/><circle cx="${x}" cy="${y}" r="${(cd/2*1.05).toFixed(3)}" fill="#000" fill-opacity=".5"/>`+kStrands(x,y,cd,n) });
  return `<svg class="cab-x" viewBox="${-r} ${-r} ${2*r} ${2*r}" role="img" aria-label="Corte transversal de ${esc(k.name)}">${s}</svg>`;
}
function renderCables(){
  $("#cabSum").innerHTML=`<div class="scroll-x"><table class="ptable"><thead><tr><th>Tramo</th><th>Usar</th><th>Largo aprox.</th></tr></thead><tbody>${CABLES.map(k=>`<tr><td style="font-family:var(--font-body);white-space:normal">${esc(k.use)}</td><td><strong>${esc(k.usar)}</strong></td><td>${esc(k.largo)}</td></tr>`).join("")}</tbody></table></div><p style="margin-top:10px"><strong>Total:</strong> 1 m de Ethernet-colores (dos trozos de 50 cm) y 1 m del cable negro con celeste y café (dos trozos de 40–50 cm). Con 2 m de cada uno te sobra para errores. Largos estimados: confirma cada tramo en el chasis.</p>`;
  $("#cabGrid").innerHTML=CABLES.map(k=>{
    const locs=k.conns.map(id=>{const c=byId(id); return `<div class="cab-loc"><span class="dot${c.opt?" dash":""}" style="background:${cvar(CATS[c.cat].color)}"></span><div><strong>${esc(c.title)}${c.opt?" (opcional)":""}</strong><small>${c.rows.map(r=>esc(r[0])+" → "+esc(r[1])).join("<br>")}</small></div><button class="btn btn-secondary" data-map="${id}"><span class="material-symbols-outlined" aria-hidden="true">map</span>Ver en el mapa</button></div>`}).join("");
    return `<div class="glass-card card" id="cab-${k.id}"><div class="cab-top">${kThumb(k)}<div><h2>${esc(k.name)}</h2><p class="muted">${esc(k.use)}</p><p class="cab-d mono">${esc(k.dia)}</p></div></div><div class="cable" style="background:var(--accent-light);align-items:flex-start"><span class="material-symbols-outlined" aria-hidden="true" style="color:var(--accent)">check_circle</span><div><strong>Usar: ${esc(k.usar)}</strong> · ${esc(k.largo)}<br><span class="muted" style="font-size:13.5px">${esc(k.usarD)}</span></div></div>${k.x||""}${table(["","",""],k.spec).replace(/<thead>.*?<\/thead>/,"")}<p class="sec-t">Dónde va</p><div class="cab-locs">${locs}</div><p class="sec-t">De lo que tienes en casa</p><ul class="notes">${k.casa.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><ul class="notes">${k.warn.map(x=>`<li class="warn">${esc(x)}</li>`).join("")}</ul></div>`;
  }).join("");
}
document.addEventListener("click",e=>{
  const m=e.target.closest("[data-map]");
  if(m){ const c=byId(m.dataset.map); document.querySelector('.nav-item[data-view="map"]').click(); state.cats.add(c.cat); state.showOpt=true; renderChips(); applyFilters(); state.sel=null; state.selType=null; select("conn",c.id); $(".map-card").scrollIntoView({block:"start"}); return; }
  const b=e.target.closest("[data-cab]");
  if(b){ document.querySelector('.nav-item[data-view="cab"]').click(); const el=document.getElementById("cab-"+b.dataset.cab); if(el) el.scrollIntoView({block:"start"}); }
});

/* ================= Init ================= */
renderCables();
renderChips(); applyFilters(); renderPanel(); applyHighlight();
$("#ex3").addEventListener("input",e=>{ if(T) explode3(+e.target.value); });
$("#tgChassis").addEventListener("click",e=>{ if(!T) return; st3.chassis=!st3.chassis; T.chassis.visible=st3.chassis; e.currentTarget.classList.toggle("active",st3.chassis); });
$("#tgLabels").addEventListener("click",e=>{ if(!T) return; st3.labels=!st3.labels; T.labels.forEach(l=>l.visible=st3.labels); e.currentTarget.classList.toggle("active",st3.labels); });
$("#tgHome").addEventListener("click",()=>{ if(!T) return; T.target.copy(T.home.tgt); T.camera.position.copy(T.home.pos); T.camera.lookAt(T.target); });
})();

}
}};
