/* Módulo nativo de la guía. */
(window.MBMOD=window.MBMOD||{}).atm={css:":host{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}:host{scroll-padding-top:env(safe-area-inset-top,0px)}.mbroot{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}\n\n\n:host{\n  --bg:#f2f5f3; --surface:#ffffff; --surface-2:#e7eeea; --fg:#13201b; --muted:#52625b; --line:#cdd8d3;\n    \n  --code-bg:#0f1b16; --code-fg:#d6eee3; --scene-bg:#dce5e1; --ground:#cbd6d1;\n  --warn-bg:#fcecd0; --info-bg:#d6efe4;\n  --w-red:#d93a2f; --w-black:#1b1d1c; --w-yellow:#e6b21a; --w-blue:#2f6fe0; --w-green:#2fa84f; --w-orange:#ef7d22;\n  --f-display:'Archivo',system-ui,sans-serif; --f-body:'IBM Plex Sans',system-ui,sans-serif; --f-mono:'IBM Plex Mono',ui-monospace,monospace;\n}\n@media (prefers-color-scheme:dark){\n  :host(:not([data-theme=\"light\"])){\n    --bg:#0d1512; --surface:#14201b; --surface-2:#1c2a24; --fg:#e4efe9; --muted:#97a9a1; --line:#2a3b33;\n      \n    --code-bg:#08110d; --code-fg:#d6eee3; --scene-bg:#0a110e; --ground:#121c17;\n    --warn-bg:#2d2312; --info-bg:#14302a; color-scheme:dark;\n  }\n}\n:host([data-theme=\"dark\"]){\n  --bg:#0d1512; --surface:#14201b; --surface-2:#1c2a24; --fg:#e4efe9; --muted:#97a9a1; --line:#2a3b33;\n    \n  --code-bg:#08110d; --code-fg:#d6eee3; --scene-bg:#0a110e; --ground:#121c17;\n  --warn-bg:#2d2312; --info-bg:#14302a; color-scheme:dark;\n}\n*{box-sizing:border-box}\n.mbroot{\n  background:var(--bg); color:var(--fg); font-family:var(--f-body); font-size:15px; line-height:1.55;\n  padding-left:max(16px,env(safe-area-inset-left,0px)); padding-right:max(16px,env(safe-area-inset-right,0px));\n  padding-block:28px 64px;\n}\n.wrap{max-width:1180px;margin:0 auto}\nh1,h2,h3{font-family:var(--f-display);text-wrap:balance;margin:0}\nh1{font-size:clamp(28px,5.4vw,46px);font-weight:700;letter-spacing:-.02em;line-height:1.05}\nh2{font-size:clamp(20px,3vw,26px);font-weight:700;letter-spacing:-.01em;margin-bottom:14px}\n.lede{max-width:62ch;color:var(--muted);margin:12px 0 16px;font-size:16px}\n.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 24px;padding:0;list-style:none}\n.chips li{font:500 12px var(--f-mono);letter-spacing:.04em;text-transform:uppercase;padding:5px 9px;border:1px solid var(--line);border-radius:6px;background:var(--surface)}\ncode{font-family:var(--f-mono);font-size:.9em;background:var(--surface-2);padding:1px 5px;border-radius:4px}\n\n.stage{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:start}\n@media (min-width:980px){.stage{grid-template-columns:minmax(0,1.3fr) minmax(0,.9fr)}.viewer-col{position:sticky;top:16px}}\n.viewer{position:relative;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--scene-bg);height:400px}\n@media (min-width:980px){.viewer{height:min(76vh,680px)}}\n#gl{display:block;width:100%;height:100%;touch-action:none;cursor:grab}\n#gl:active{cursor:grabbing}\n#labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.tag{position:absolute;left:0;top:0;font:600 11px/1 var(--f-mono);padding:4px 6px;border-radius:5px;background:var(--c,#222);color:#fff;white-space:nowrap;will-change:transform;box-shadow:0 1px 4px rgba(0,0,0,.35)}\n.tag.dk{color:#1a1a1a}\n.v-top,.v-bar{position:absolute;left:10px;right:10px;display:flex;gap:8px;align-items:center;pointer-events:none}\n.v-top{top:10px;justify-content:space-between;flex-wrap:wrap}\n.v-bar{bottom:10px}\n.v-top>*,.v-bar>*{pointer-events:auto}\n.pill{font:600 12px var(--f-mono);padding:6px 10px;border-radius:8px;background:color-mix(in srgb,var(--surface) 90%,transparent);border:1px solid var(--line)}\n.btn{font:600 12px var(--f-mono);padding:7px 11px;border-radius:8px;border:1px solid var(--line);background:color-mix(in srgb,var(--surface) 90%,transparent);color:var(--fg);cursor:pointer}\n.btn:hover{border-color:var(--accent)}\n.btn[aria-pressed=\"true\"]{background:var(--accent);color:var(--accent-fg);border-color:var(--accent)}\n.btn:focus-visible,.step .head:focus-visible,.copy:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.btn.nav{padding:8px 14px;font-size:14px}\n.v-title{flex:1;min-width:0;text-align:center;font:600 13px var(--f-body);padding:7px 10px;border-radius:8px;background:color-mix(in srgb,var(--surface) 90%,transparent);border:1px solid var(--line);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hint{font:400 11px var(--f-mono);color:var(--muted);margin:8px 2px 0}\n\n.steps{list-style:none;margin:0;padding:0;display:grid;gap:8px}\n.step{border:1px solid var(--line);border-radius:10px;background:var(--surface)}\n.step.active{border-color:var(--accent)}\n.step .head{all:unset;box-sizing:border-box;display:flex;gap:12px;align-items:center;width:100%;padding:11px 14px;cursor:pointer;font:600 15px var(--f-body)}\n.step .n{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:var(--surface-2);font:600 13px var(--f-mono);font-variant-numeric:tabular-nums}\n.step.active .n{background:var(--accent);color:var(--accent-fg)}\n.step .body{display:none;padding:0 14px 14px 54px}\n.step.active .body{display:block}\n.step .body p{margin:0 0 10px}\n.step .body ul{margin:0 0 10px;padding-left:18px}\n.step .body li{margin:3px 0}\n.step .tip{background:var(--info-bg);padding:8px 10px;border-radius:8px;font-size:14px}\n.step .warn{background:var(--warn-bg);padding:8px 10px;border-radius:8px;font-size:14px}\n.sw{display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--c);border:1px solid color-mix(in srgb,var(--fg) 45%,transparent);vertical-align:-1px;margin-right:5px}\n\nsection.block{margin-top:44px}\n.card{border:1px solid var(--line);border-radius:12px;background:var(--surface)}\n.tbl{overflow-x:auto}\ntable{border-collapse:collapse;width:100%;font-size:14px}\nth{font:600 11px var(--f-mono);letter-spacing:.06em;text-transform:uppercase;text-align:left;color:var(--muted);padding:10px 14px;border-bottom:1px solid var(--line);white-space:nowrap}\ntd{padding:9px 14px;border-bottom:1px solid var(--line);vertical-align:top}\ntr:last-child td{border-bottom:0}\ntd.m{font-family:var(--f-mono);font-size:13px;white-space:nowrap}\n.two{display:grid;gap:16px;grid-template-columns:minmax(0,1fr)}\n@media (min-width:820px){.two{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}\n.code{border:1px solid var(--line);border-radius:10px;background:var(--code-bg);color:var(--code-fg);min-width:0;margin:0 0 16px}\n.code-head{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.1);font:500 12px var(--f-mono)}\n.copy{font:600 11px var(--f-mono);padding:4px 9px;border-radius:6px;border:1px solid rgba(255,255,255,.25);background:transparent;color:inherit;cursor:pointer}\n.code pre{margin:0;padding:12px 14px;overflow-x:auto;font:13px/1.6 var(--f-mono);tab-size:2}\n.note{padding:11px 14px;border-radius:10px;margin:0 0 14px;font-size:14px}\n.note.warn{background:var(--warn-bg)}\n.note.info{background:var(--info-bg)}\n.note b{font-weight:600}\na{color:var(--accent)}\n.sub{font-size:14px;color:var(--muted);margin:-6px 0 14px;max-width:70ch}\n.modebar{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;margin:0 0 20px}\n@media (max-width:560px){.modebar{grid-template-columns:minmax(0,1fr)}}\n.mode{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:2px;padding:11px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--fg)}\n.mode b{font:700 15px var(--f-display)}\n.mode span{font-size:13px;color:var(--muted)}\n.mode:hover{border-color:var(--accent)}\n.mode[aria-pressed=\"true\"]{border-color:var(--accent);background:var(--accent-soft)}\n.mode:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.mbroot[data-mode=\"simple\"] [data-only=\"full\"],.mbroot[data-mode=\"full\"] [data-only=\"simple\"],.mbroot:not([data-mode]) [data-only=\"full\"]{display:none}\n@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n\n#obGl{display:block;width:100%;height:100%;touch-action:none;cursor:grab}\n#obGl:active{cursor:grabbing}\n#obLabels{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.boardbar{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));margin:0 0 16px}\n.v-top .btns{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}\n\nh3{font-size:18px;font-weight:700;margin:26px 0 10px}\n.ori{display:grid;gap:16px;grid-template-columns:minmax(0,1fr);align-items:start}\n@media (min-width:900px){.ori.side{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}}\n.fig{padding:12px 14px}\n.fig svg{max-width:100%}\n.ori.side .fig svg{max-width:520px;margin:0 auto}\n.legend{display:flex;flex-wrap:wrap;gap:6px 16px;font:500 12px var(--f-mono);color:var(--muted);margin:8px 2px 0}\n.legend i{display:inline-block;width:11px;height:11px;vertical-align:-1px;margin-right:5px}\n\n\n    #instalador details.arch{margin:0 0 14px}\n    #instalador details.arch>summary{cursor:pointer;font-weight:600;font-size:14px;padding:10px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}\n    #instalador details.arch[open]>summary{border-bottom-left-radius:0;border-bottom-right-radius:0}\n    #instalador details.arch .code{margin:0;border-top-left-radius:0;border-top-right-radius:0}\n    #instalador details.arch .code pre{max-height:420px;overflow:auto}\n    #instalador ul.chk,#cristal ol.pasos{margin:0 0 14px;padding-left:20px;font-size:14px;max-width:75ch}\n    #instalador ul.chk li,#cristal ol.pasos li{margin:0 0 6px}\n  \n.mbroot{background:transparent!important;color:var(--text-main);padding:0!important;font-family:var(--font-body);display:block!important;min-height:0!important;height:auto!important}\n.mbroot{--bg:var(--bg-card);--surface:var(--bg-card);--surface-2:var(--btn-bg);--fg:var(--text-main);--muted:var(--text-muted);--line:var(--border-color);--accent-fg:var(--on-accent);--accent-soft:var(--accent-light);--info-bg:var(--accent-light);--scene-bg:var(--input-bg);--f-display:var(--font-body);--f-body:var(--font-body);--f-mono:var(--font-mono);}\n.mbroot{container-type:inline-size}\n.wrap{max-width:none;margin:0}.wrap>header{display:none}\n.stage{display:flex!important;flex-direction:column;gap:12px;grid-template-columns:none}.viewer-col{position:static!important;width:100%}.steps-col{width:100%}\n.viewer{height:min(62vh,520px)!important;min-height:340px}\n.block{display:none;margin-top:18px}.two{grid-template-columns:minmax(0,1fr)!important}\n#instalador details.arch{display:none}\n[data-view=montaje] .modebar,[data-view=montaje] .stage{}\n[data-view=montaje] #sec-tabla,[data-view=instalador] #instalador,[data-view=cristal] #cristal,[data-view=fallos] #sec-fallos,[data-view=orient] #orientacion{display:block;margin-top:14px}\n[data-view]:not([data-view=montaje]) .modebar,[data-view]:not([data-view=montaje]) .wrap>.stage{display:none!important}\n[data-view=orient] #orientacion .stage{display:flex!important}\n[data-view=orient] #orientacion>h2,[data-view=cristal] #cristal>h2,[data-view=fallos] #sec-fallos>h2,[data-view=instalador] #instalador>h2{display:none}\n@container (min-width:1000px){[data-view=montaje] .wrap>.stage,[data-view=orient] #orientacion .stage{flex-direction:row!important;align-items:flex-start}.viewer-col{flex:1.6;min-width:0}.steps-col{flex:1;min-width:0}.viewer{height:min(72vh,680px)!important}}",html:"\n<title>ATmega en protoboard</title>\n<meta name=\"claude:viewport-fit-sides\" content=\"cover\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Archivo:wght@500;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;600&display=swap\">\n\n<div class=\"wrap\">\n<header>\n  <h1>ATmega en protoboard</h1>\n  <p class=\"lede\">Graba el ATmega328P-PU de la placa J20 con un Arduino Uno como programador. El montaje simple usa solo el chip, el Arduino, la protoboard y cables Dupont. El completo agrega cristal de 16 MHz, condensadores y una resistencia. Sigue el modelo 3D paso a paso: cada paso agrega las piezas nuevas.</p>\n  <ul class=\"chips\"><li>ATmega328P-PU · DIP-28</li><li>Programador ArduinoISP</li><li>5 V</li><li id=\"chipClock\">Reloj interno</li></ul>\n</header>\n\n<div class=\"modebar\" role=\"group\" aria-label=\"Modo de montaje\">\n  <button class=\"mode\" id=\"modeSimple\" type=\"button\" aria-pressed=\"true\"><b>Montaje simple</b><span>Solo chip, Arduino, protoboard y cables Dupont</span></button>\n  <button class=\"mode\" id=\"modeFull\" type=\"button\" aria-pressed=\"false\"><b>Montaje completo</b><span>Con cristal 16 MHz, condensadores y resistencia</span></button>\n  <button class=\"mode\" id=\"modeDiag\" type=\"button\" aria-pressed=\"false\"><b>Diagnóstico</b><span>Si la firma sale 0x0000ff y el chip no responde</span></button>\n</div>\n\n<div class=\"stage\">\n  <section class=\"viewer-col\" aria-label=\"Modelo 3D\">\n    <div class=\"viewer\" id=\"viewer\">\n      <canvas id=\"gl\" aria-label=\"Modelo 3D del montaje: protoboard, ATmega328P y Arduino Uno\"></canvas>\n      <div id=\"labels\"></div>\n      <div class=\"v-top\">\n        <span class=\"pill\" id=\"vStep\">Paso 1 de 10</span>\n        <span style=\"display:flex;gap:6px\">\n          <button class=\"btn\" id=\"btnAll\" aria-pressed=\"false\" type=\"button\">Ver todo</button>\n          <button class=\"btn\" id=\"btnTop\" type=\"button\">Vista superior</button>\n        </span>\n      </div>\n      <div class=\"v-bar\">\n        <button class=\"btn nav\" id=\"btnPrev\" type=\"button\" aria-label=\"Paso anterior\">‹</button>\n        <div class=\"v-title\" id=\"vTitle\"></div>\n        <button class=\"btn nav\" id=\"btnNext\" type=\"button\" aria-label=\"Paso siguiente\">›</button>\n      </div>\n    </div>\n    <p class=\"hint\">Arrastra para girar · rueda o pellizco para acercar · las etiquetas muestran el pin exacto de cada conexión.</p>\n  </section>\n\n  <section class=\"steps-col\" aria-label=\"Paso a paso\">\n    <ol class=\"steps\" id=\"steps\"></ol>\n  </section>\n</div>\n\n<section class=\"block\" id=\"sec-tabla\">\n  <h2>Tabla de conexiones</h2>\n  <p class=\"sub\" data-only=\"simple\">Ocho cables Dupont macho-macho en total: seis largos entre el Arduino y la protoboard, y dos cortos como puentes entre agujeros. Los headers del Uno son hembra, por eso los cables llevan pin macho en ambos extremos.</p>\n  <div class=\"card tbl\" data-only=\"simple\">\n    <table>\n      <thead><tr><th>Color</th><th>Desde</th><th>Hacia</th><th>Función</th></tr></thead>\n      <tbody>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-red)\"></span>Rojo</td><td class=\"m\">Arduino 5V (POWER, el segundo 5V)</td><td class=\"m\">Pin 7 VCC · J18</td><td>Alimentación del chip</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-black)\"></span>Negro</td><td class=\"m\">Arduino GND (POWER, el primer GND tras el 5V)</td><td class=\"m\">Pin 8 GND · J19</td><td>Tierra del chip</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-red)\"></span>Rojo (corto)</td><td class=\"m\">Pin 20 AVCC · D20</td><td class=\"m\">Pin 7 · H18</td><td>AVCC a VCC</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-black)\"></span>Negro (corto)</td><td class=\"m\">Pin 22 GND · D18</td><td class=\"m\">Pin 8 · I19</td><td>GND a GND</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-yellow)\"></span>Amarillo</td><td class=\"m\">Arduino D10</td><td class=\"m\">ATmega pin 1 · I12</td><td>RESET del objetivo</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-blue)\"></span>Azul</td><td class=\"m\">Arduino D11</td><td class=\"m\">ATmega pin 17 · C23</td><td>MOSI</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-green)\"></span>Verde</td><td class=\"m\">Arduino D12</td><td class=\"m\">ATmega pin 18 · C22</td><td>MISO</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-orange)\"></span>Naranja</td><td class=\"m\">Arduino D13</td><td class=\"m\">ATmega pin 19 · C21</td><td>SCK</td></tr>\n      </tbody>\n    </table>\n  </div>\n  <div class=\"note info\" data-only=\"simple\" style=\"margin-top:14px\"><b>Qué no necesitas:</b> resistencia de 10 kΩ en RESET (el chip tiene pull-up interno y D10 controla la línea), cristal con sus dos 22 pF y el electrolítico de 1 a 10 µF en el Arduino. El chip graba bien con su reloj interno de fábrica.</div>\n  <p class=\"sub\" data-only=\"full\">Los cables largos (Arduino → protoboard) son Dupont macho-macho, porque los headers del Uno son hembra. Los cortos son puentes entre agujeros.</p>\n  <div class=\"card tbl\" data-only=\"full\">\n    <table>\n      <thead><tr><th>Color</th><th>Desde</th><th>Hacia</th><th>Función</th></tr></thead>\n      <tbody>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-yellow)\"></span>Amarillo</td><td class=\"m\">Arduino D10</td><td class=\"m\">ATmega pin 1 · I12</td><td>RESET del objetivo</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-blue)\"></span>Azul</td><td class=\"m\">Arduino D11</td><td class=\"m\">ATmega pin 17 · C23</td><td>MOSI</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-green)\"></span>Verde</td><td class=\"m\">Arduino D12</td><td class=\"m\">ATmega pin 18 · C22</td><td>MISO</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-orange)\"></span>Naranja</td><td class=\"m\">Arduino D13</td><td class=\"m\">ATmega pin 19 · C21</td><td>SCK</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-red)\"></span>Rojo</td><td class=\"m\">Arduino 5V (POWER, el segundo 5V)</td><td class=\"m\">Riel +</td><td>Alimentación</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-black)\"></span>Negro</td><td class=\"m\">Arduino GND (POWER, el primer GND tras el 5V)</td><td class=\"m\">Riel −</td><td>Tierra común</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-red)\"></span>Rojo (corto)</td><td class=\"m\">Riel +</td><td class=\"m\">Pin 7 VCC · J18</td><td>Alimentación del chip</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-black)\"></span>Negro (corto)</td><td class=\"m\">Riel −</td><td class=\"m\">Pin 8 GND · J19</td><td>Tierra del chip</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-red)\"></span>Rojo (puente)</td><td class=\"m\">Pin 20 AVCC · D20</td><td class=\"m\">Pin 7 · H18</td><td>AVCC a VCC</td></tr>\n        <tr><td><span class=\"sw\" style=\"--c:var(--w-black)\"></span>Negro (puente)</td><td class=\"m\">Pin 22 GND · D18</td><td class=\"m\">Pin 8 · I19</td><td>GND a GND</td></tr>\n      </tbody>\n    </table>\n  </div>\n  <div class=\"two\" data-only=\"full\" style=\"margin-top:16px\">\n    <div class=\"card tbl\">\n      <table>\n        <thead><tr><th>Componente</th><th>Entre</th></tr></thead>\n        <tbody>\n          <tr><td>10 kΩ</td><td class=\"m\">J12 ↔ riel +</td></tr>\n          <tr><td>Cristal 16 MHz</td><td class=\"m\">I20 ↔ I21</td></tr>\n          <tr><td>22 pF (C1)</td><td class=\"m\">G20 ↔ G19</td></tr>\n          <tr><td>22 pF (C2)</td><td class=\"m\">H21 ↔ H19</td></tr>\n          <tr><td>Electrolítico 1–10 µF (en el Arduino)</td><td class=\"m\">RESET (+) ↔ GND (−)</td></tr>\n        </tbody>\n      </table>\n    </div>\n  </div>\n</section>\n\n<section class=\"block\" id=\"instalador\">\n  \n  <h2>Instalación automática con un comando</h2>\n  <p class=\"sub\">Alternativa a los pasos 1 a 3 de «Código para cargar». Un programa en Python instala las herramientas, compila el firmware real de la J20, lo graba en el ATmega y comprueba que quedó bien. Está pensado para el montaje simple (sin cristal en la protoboard).</p>\n\n  <div class=\"card tbl\" style=\"margin-bottom:14px\">\n    <table>\n      <thead><tr><th>Paso</th><th>Qué haces</th></tr></thead>\n      <tbody>\n        <tr><td class=\"m\">1 · Guarda</td><td>Copia los dos archivos de abajo en una misma carpeta: <code>instalar_macberrypi.py</code> y <code>pyproject.toml</code>. Necesitas Python 3.8 o superior.</td></tr>\n        <tr><td class=\"m\">2 · Crea el comando</td><td>En esa carpeta ejecuta <code>python3 instalar_macberrypi.py --registrar</code> (en Windows, <code>python</code>). En Windows abre después una consola nueva.</td></tr>\n        <tr><td class=\"m\">3 · Conecta</td><td>El cableado de esta guía (D10 → pin 1, D11 → 17, D12 → 18, D13 → 19, 5 V → 7 y 20, GND → 8 y 22) y el Arduino al PC por USB.</td></tr>\n        <tr><td class=\"m\">4 · Ejecuta</td><td><code>instalar-macberrypi</code>. La primera vez descarga unos cientos de MB (compilador y librerías) y tarda varios minutos.</td></tr>\n        <tr><td class=\"m\">5 · Lee el final</td><td>Debe decir <code>INSTALACIÓN EXITOSA Y VERIFICADA</code> y devolver código de salida 0. Si algo falla, lo marca con ✗ y explica qué revisar.</td></tr>\n      </tbody>\n    </table>\n  </div>\n\n  <details class=\"arch\">\n    <summary>instalar_macberrypi.py — programa completo (copiar)</summary>\n    <div class=\"code\">\n      <div class=\"code-head\"><span>instalar_macberrypi.py</span><button class=\"copy\" type=\"button\" data-copy=\"c3\">Copiar</button></div>\n<pre id=\"c3\">#!/usr/bin/env python3\n# -*- coding: utf-8 -*-\n\"\"\"\ninstalar-macberrypi · Programa el ATmega328P-PU de la placa J20 (MacBerry Pi G3)\n\nQué hace, de principio a fin:\n  1. Obtiene arduino-cli (o usa el que ya tengas en el PATH) en un entorno privado (~/.macberrypi).\n  2. Instala el core arduino:avr y las librerías SoftwareWire y EEPROMWearLevel.\n  3. Crea una copia privada de Wire con los buffers en 128 bytes (no toca tu instalación global).\n  4. Descarga el sketch imacG3IvadInit (commit fijado) y comprueba su SHA-256.\n  5. Compila el firmware.\n  6. Carga ArduinoISP en tu Arduino y lo usa como programador.\n  7. Comprueba la firma del chip (0x1e950f), graba la flash, la vuelve a leer y la compara byte a byte.\n\nSolo usa la biblioteca estándar de Python (3.8 o superior).\nCódigos de salida: 0 = todo comprobado, 1 = fallo, 2 = uso incorrecto, 130 = cancelado.\n\"\"\"\nfrom __future__ import annotations\n\nimport argparse\nimport datetime\nimport hashlib\nimport os\nimport platform\nimport re\nimport shutil\nimport stat\nimport subprocess\nimport sys\nimport tarfile\nimport time\nimport urllib.error\nimport urllib.request\nimport zipfile\nfrom pathlib import Path\n\n__version__ = \"1.0.1\"\n\n# --------------------------------------------------------------------------------------\n# Constantes del proyecto (todo fijado por commit y por hash: lo que se graba es reproducible)\n# --------------------------------------------------------------------------------------\nCOMMIT_SKETCH = \"af7c43ab8062c097aa8c219ddca78ca7661860ff\"\nURL_SKETCH = (\"https://raw.githubusercontent.com/qbancoffee/imac_g3_ivad_board_init/\"\n              + COMMIT_SKETCH + \"/imacG3IvadInit/\")\nARCHIVOS_SKETCH = {\n    \"imacG3IvadInit.ino\": \"cf1942969817a592dcdad6ec42a60a6bfd7c1b90ee7bd5da742c188e4a860348\",\n    \"imacG3IvadInit.h\": \"204b15f227c2045bb4931f179139d2fae0b077c1ab46427dcc0335bf6a6e168f\",\n    \"ivad.h\": \"a32613b7c7498fa7d5958a64425e9ea2153614da7c54a6d7e928174fa771199f\",\n}\nCOMMIT_ISP = \"50b66a3ce1e4e5e69cd96d3af5ca41a3383b311a\"\nURL_ISP = (\"https://raw.githubusercontent.com/arduino/arduino-examples/\" + COMMIT_ISP\n           + \"/examples/11.ArduinoISP/ArduinoISP/ArduinoISP.ino\")\nSHA_ISP = \"9d6318e03dce7c12825fed3abe82a6c8a6d16842d2b38d64b278c37844d011e2\"\n\nLIBRERIAS = [(\"SoftwareWire\", \"1.6.0\"), (\"EEPROMWearLevel\", \"2.1.0\")]\nCORE = \"arduino:avr\"\nFQBN_DESTINO = \"arduino:avr:uno\"          # ATmega328P a 16 MHz: igual que el chip de la J20\nFIRMA_ESPERADA = \"1e950f\"                 # ATmega328P\nFLASH_BYTES = 32768\nBUFFER_WIRE = 128\n\n# Fusibles para cristal de 16 MHz SIN bootloader (solo con --fusibles-cristal)\nFUSIBLES_CRISTAL = {\"lfuse\": 0xFF, \"hfuse\": 0xD9, \"efuse\": 0xFD}\nFUSIBLES_FABRICA = {\"lfuse\": 0x62, \"hfuse\": 0xD9, \"efuse\": 0xFF}\n\nFQBN_PLACAS = {\n    \"uno\": \"arduino:avr:uno\",\n    \"nano\": \"arduino:avr:nano:cpu=atmega328\",\n    \"nano-old\": \"arduino:avr:nano:cpu=atmega328old\",\n}\nVID_COMUNES = {\"2341\", \"2a03\", \"1a86\", \"0403\", \"10c4\"}   # Arduino, CH340, FTDI, CP210x\n\nHOME = Path(os.environ.get(\"MACBERRYPI_HOME\") or (Path.home() / \".macberrypi\"))\nES_WINDOWS = os.name == \"nt\"\n\n\ndef rutas():\n    \"\"\"Rutas derivadas de HOME (se calculan al usarse para que MACBERRYPI_HOME funcione en pruebas).\"\"\"\n    h = Path(os.environ.get(\"MACBERRYPI_HOME\") or (Path.home() / \".macberrypi\"))\n    return {\n        \"home\": h,\n        \"bin\": h / \"bin\",\n        \"data\": h / \"arduino15\",\n        \"user\": h / \"arduino-user\",\n        \"libs_wire\": h / \"libs\" / \"Wire\",\n        \"sketch\": h / \"sketch\" / \"imacG3IvadInit\",\n        \"isp\": h / \"isp\" / \"ArduinoISP\",\n        \"build\": h / \"build\",\n        \"tmp\": h / \"tmp\",\n        \"logs\": h / \"logs\",\n        \"app\": h / \"app\",\n    }\n\n\n# --------------------------------------------------------------------------------------\n# Consola, registro y resultados\n# --------------------------------------------------------------------------------------\nclass Fallo(Exception):\n    def __init__(self, mensaje, ayuda=None, tipo=\"general\"):\n        super().__init__(mensaje)\n        self.mensaje = mensaje\n        self.ayuda = ayuda\n        self.tipo = tipo\n\n\nclass Consola:\n    def __init__(self):\n        self.log = None\n        self.ruta_log = None\n        self.color = sys.stdout.isatty() and not os.environ.get(\"NO_COLOR\")\n        self.tty = sys.stdin.isatty() and sys.stdout.isatty()\n        if ES_WINDOWS and self.color:\n            os.system(\"\")  # activa secuencias ANSI en la consola de Windows\n\n    def abrir_log(self, carpeta: Path):\n        carpeta.mkdir(parents=True, exist_ok=True)\n        self.ruta_log = carpeta / (\"instalacion-\" + datetime.datetime.now().strftime(\"%Y%m%d-%H%M%S\") + \".log\")\n        self.log = open(self.ruta_log, \"w\", encoding=\"utf-8\", errors=\"replace\")\n\n    def escribir_log(self, texto):\n        if self.log:\n            marca = datetime.datetime.now().strftime(\"%H:%M:%S\")\n            for linea in str(texto).splitlines() or [\"\"]:\n                self.log.write(\"[\" + marca + \"] \" + linea + \"\\n\")\n            self.log.flush()\n\n    def _c(self, codigo, texto):\n        return \"\\033[\" + codigo + \"m\" + texto + \"\\033[0m\" if self.color else texto\n\n    def decir(self, texto=\"\"):\n        print(texto)\n        self.escribir_log(texto)\n\n    def paso(self, n, total, texto):\n        self.decir(\"\")\n        self.decir(self._c(\"1;36\", \"[%d/%d] %s\" % (n, total, texto)))\n\n    def ok(self, texto):\n        self.decir(\"  \" + self._c(\"32\", \"✓\") + \" \" + texto)\n\n    def aviso(self, texto):\n        self.decir(\"  \" + self._c(\"33\", \"!\") + \" \" + texto)\n\n    def error(self, texto):\n        self.decir(\"  \" + self._c(\"31\", \"✗\") + \" \" + texto)\n\n    def info(self, texto):\n        self.decir(\"    \" + texto)\n\n    def preguntar(self, texto):\n        if not self.tty:\n            return \"\"\n        try:\n            return input(texto)\n        except EOFError:\n            return \"\"\n\n\nC = Consola()\nRESULTADOS = []   # (nombre, estado, detalle) con estado True/False/None(omitido)\n\n\ndef comprobar(nombre, ok, detalle=\"\"):\n    RESULTADOS.append((nombre, ok, detalle))\n    (C.ok if ok else C.error)(nombre + (\" — \" + detalle if detalle else \"\"))\n    return ok\n\n\n# --------------------------------------------------------------------------------------\n# Utilidades: procesos, descargas, hashes\n# --------------------------------------------------------------------------------------\ndef ejecutar(cmd, timeout=600, env=None, cwd=None, progreso=False):\n    \"\"\"Ejecuta un comando y devuelve (código, salida). Todo queda en el log.\"\"\"\n    cmd = [str(c) for c in cmd]\n    C.escribir_log(\"$ \" + \" \".join(cmd))\n    try:\n        proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,\n                                encoding=\"utf-8\", errors=\"replace\", env=env, cwd=cwd)\n    except FileNotFoundError:\n        C.escribir_log(\"(no se encontró el ejecutable)\")\n        return 127, \"No se encontró el ejecutable: \" + cmd[0]\n    except OSError as e:\n        return 126, \"No se pudo ejecutar %s: %s\" % (cmd[0], e)\n    lineas = []\n    inicio = time.time()\n    try:\n        assert proc.stdout is not None\n        for linea in proc.stdout:\n            linea = linea.rstrip(\"\\r\\n\")\n            lineas.append(linea)\n            if progreso and C.tty and linea.strip():\n                ancho = shutil.get_terminal_size((100, 20)).columns - 8\n                sys.stdout.write(\"\\r    \" + linea.strip()[:ancho].ljust(ancho) + \"\\r\")\n                sys.stdout.flush()\n            if time.time() - inicio &gt; timeout:\n                proc.kill()\n                lineas.append(\"(tiempo de espera agotado tras %d s)\" % timeout)\n                break\n        proc.wait(timeout=30)\n    except KeyboardInterrupt:\n        proc.kill()\n        raise\n    if progreso and C.tty:\n        sys.stdout.write(\"\\r\" + \" \" * (shutil.get_terminal_size((100, 20)).columns - 1) + \"\\r\")\n    salida = \"\\n\".join(lineas)\n    C.escribir_log(salida)\n    rc = proc.returncode if proc.returncode is not None else 1\n    if \"(tiempo de espera agotado\" in salida:\n        rc = 124\n    return rc, salida\n\n\ndef sha256_de(ruta: Path) -&gt; str:\n    h = hashlib.sha256()\n    with open(ruta, \"rb\") as f:\n        for bloque in iter(lambda: f.read(1 &lt;&lt; 20), b\"\"):\n            h.update(bloque)\n    return h.hexdigest()\n\n\ndef descargar(url, destino: Path, sha256=None, intentos=3):\n    destino.parent.mkdir(parents=True, exist_ok=True)\n    ultimo = None\n    for n in range(1, intentos + 1):\n        try:\n            C.escribir_log(\"GET \" + url)\n            req = urllib.request.Request(url, headers={\"User-Agent\": \"instalar-macberrypi/\" + __version__})\n            with urllib.request.urlopen(req, timeout=60) as r, open(str(destino) + \".part\", \"wb\") as f:\n                shutil.copyfileobj(r, f)\n            os.replace(str(destino) + \".part\", destino)\n            if sha256 and sha256_de(destino) != sha256:\n                destino.unlink()\n                raise Fallo(\"El archivo descargado no coincide con el SHA-256 esperado: \" + destino.name,\n                            \"Se descartó por seguridad. Vuelve a intentarlo; si se repite, el repositorio pudo cambiar.\")\n            return\n        except Fallo:\n            raise\n        except (urllib.error.URLError, OSError, TimeoutError) as e:\n            ultimo = e\n            C.escribir_log(\"intento %d fallido: %s\" % (n, e))\n            time.sleep(2 * n)\n    raise Fallo(\"No se pudo descargar \" + url, \"Revisa tu conexión a Internet (último error: %s).\" % ultimo)\n\n\n# --------------------------------------------------------------------------------------\n# Intel HEX\n# --------------------------------------------------------------------------------------\ndef leer_hex(ruta: Path, tam=FLASH_BYTES):\n    \"\"\"Devuelve (imagen de `tam` bytes rellena con 0xFF, bytes con datos).\"\"\"\n    img = bytearray(b\"\\xff\" * tam)\n    usados = 0\n    base = 0\n    fin = False\n    with open(ruta, \"r\", encoding=\"ascii\", errors=\"strict\") as f:\n        for n, linea in enumerate(f, 1):\n            linea = linea.strip()\n            if not linea:\n                continue\n            if not linea.startswith(\":\"):\n                raise ValueError(\"línea %d: no es Intel HEX\" % n)\n            raw = bytes.fromhex(linea[1:])\n            ln, addr, tipo = raw[0], (raw[1] &lt;&lt; 8) | raw[2], raw[3]\n            if len(raw) != ln + 5 or sum(raw) &amp; 0xFF:\n                raise ValueError(\"línea %d: suma de comprobación incorrecta\" % n)\n            datos = raw[4:4 + ln]\n            if tipo == 0:\n                a = base + addr\n                if a + ln &gt; tam:\n                    raise ValueError(\"línea %d: el firmware excede los %d bytes de flash\" % (n, tam))\n                img[a:a + ln] = datos\n                usados += ln\n            elif tipo == 1:\n                fin = True\n                break\n            elif tipo == 2:\n                base = ((datos[0] &lt;&lt; 8) | datos[1]) &lt;&lt; 4\n            elif tipo == 4:\n                base = ((datos[0] &lt;&lt; 8) | datos[1]) &lt;&lt; 16\n    if not fin:\n        raise ValueError(\"falta el registro de fin de archivo\")\n    if usados == 0:\n        raise ValueError(\"el HEX no contiene datos\")\n    return bytes(img), usados\n\n\ndef comparar(esperado: bytes, leido: bytes):\n    \"\"\"Devuelve (coincide, texto).\"\"\"\n    # avrdude 7 puede omitir los 0xFF finales al volcar la flash a un archivo: equivalen a flash borrada.\n    if len(leido) &lt; len(esperado):\n        leido = leido + b\"\\xff\" * (len(esperado) - len(leido))\n    if len(leido) != len(esperado):\n        return False, \"tamaño leído %d ≠ esperado %d\" % (len(leido), len(esperado))\n    dif = [i for i in range(len(esperado)) if esperado[i] != leido[i]]\n    if not dif:\n        return True, \"%d bytes idénticos\" % len(esperado)\n    i = dif[0]\n    return False, \"%d bytes distintos; el primero en 0x%04X (esperado %02X, leído %02X)\" % (\n        len(dif), i, esperado[i], leido[i])\n\n\n# --------------------------------------------------------------------------------------\n# arduino-cli\n# --------------------------------------------------------------------------------------\ndef entorno_cli():\n    r = rutas()\n    env = dict(os.environ)\n    env[\"ARDUINO_DIRECTORIES_DATA\"] = str(r[\"data\"])\n    env[\"ARDUINO_DIRECTORIES_USER\"] = str(r[\"user\"])\n    env[\"ARDUINO_DIRECTORIES_DOWNLOADS\"] = str(r[\"data\"] / \"staging\")\n    env[\"ARDUINO_METRICS_ENABLED\"] = \"false\"\n    env[\"ARDUINO_UPDATER_ENABLE_NOTIFICATION\"] = \"false\"\n    return env\n\n\ndef sufijo_descarga():\n    s, m = platform.system(), platform.machine().lower()\n    if s == \"Linux\":\n        if m in (\"x86_64\", \"amd64\"):\n            return \"Linux_64bit\", \"tar.gz\"\n        if m in (\"aarch64\", \"arm64\"):\n            return \"Linux_ARM64\", \"tar.gz\"\n        if m.startswith(\"armv7\"):\n            return \"Linux_ARMv7\", \"tar.gz\"\n        if m.startswith(\"armv6\"):\n            return \"Linux_ARMv6\", \"tar.gz\"\n    elif s == \"Darwin\":\n        return (\"macOS_ARM64\" if m in (\"arm64\", \"aarch64\") else \"macOS_64bit\"), \"tar.gz\"\n    elif s == \"Windows\" and m in (\"amd64\", \"x86_64\"):\n        return \"Windows_64bit\", \"zip\"\n    return None, None\n\n\ndef obtener_cli() -&gt; Path:\n    r = rutas()\n    nombre = \"arduino-cli.exe\" if ES_WINDOWS else \"arduino-cli\"\n    candidatos = []\n    en_path = shutil.which(\"arduino-cli\")\n    if en_path:\n        candidatos.append(Path(en_path))\n    candidatos.append(r[\"bin\"] / nombre)\n    for c in candidatos:\n        if c.exists():\n            rc, out = ejecutar([c, \"version\"], timeout=30, env=entorno_cli())\n            if rc == 0:\n                comprobar(\"arduino-cli disponible\", True, out.strip().splitlines()[0] if out.strip() else str(c))\n                return c\n    sufijo, ext = sufijo_descarga()\n    if not sufijo:\n        raise Fallo(\"No hay arduino-cli precompilado para este sistema (%s %s).\" % (platform.system(), platform.machine()),\n                    \"Instálalo a mano desde https://arduino.github.io/arduino-cli/ y vuelve a ejecutar.\")\n    url = \"https://downloads.arduino.cc/arduino-cli/arduino-cli_latest_%s.%s\" % (sufijo, ext)\n    C.info(\"Descargando arduino-cli (%s)…\" % sufijo)\n    r[\"tmp\"].mkdir(parents=True, exist_ok=True)\n    arch = r[\"tmp\"] / (\"arduino-cli.\" + ext)\n    try:\n        descargar(url, arch)\n    except Fallo as f:\n        raise Fallo(f.mensaje, \"Descarga arduino-cli a mano desde https://arduino.github.io/arduino-cli/ , \"\n                               \"ponlo en el PATH y vuelve a ejecutar. (%s)\" % (f.ayuda or \"\"))\n    r[\"bin\"].mkdir(parents=True, exist_ok=True)\n    destino = r[\"bin\"] / nombre\n    try:\n        if ext == \"zip\":\n            with zipfile.ZipFile(arch) as z:\n                miembro = next(n for n in z.namelist() if n.split(\"/\")[-1] == nombre)\n                with z.open(miembro) as o, open(destino, \"wb\") as d:\n                    shutil.copyfileobj(o, d)\n        else:\n            with tarfile.open(arch) as t:\n                miembro = next(m for m in t.getmembers() if m.isfile() and m.name.split(\"/\")[-1] == nombre)\n                f = t.extractfile(miembro)\n                assert f is not None\n                with f, open(destino, \"wb\") as d:\n                    shutil.copyfileobj(f, d)\n    except (StopIteration, tarfile.TarError, zipfile.BadZipFile, AssertionError):\n        raise Fallo(\"El archivo descargado de arduino-cli no tiene el contenido esperado.\")\n    destino.chmod(destino.stat().st_mode | stat.S_IXUSR | stat.S_IXGRP | stat.S_IXOTH)\n    arch.unlink(missing_ok=True) if sys.version_info &gt;= (3, 8) else None\n    rc, out = ejecutar([destino, \"version\"], timeout=30, env=entorno_cli())\n    if rc != 0:\n        raise Fallo(\"arduino-cli se descargó pero no se ejecuta.\", out.strip()[:300])\n    comprobar(\"arduino-cli disponible\", True, out.strip().splitlines()[0])\n    return destino\n\n\ndef cli(cmd_cli, *args, timeout=600, progreso=False):\n    return ejecutar([cmd_cli] + list(args), timeout=timeout, env=entorno_cli(), progreso=progreso)\n\n\ndef dir_core_avr():\n    base = rutas()[\"data\"] / \"packages\" / \"arduino\" / \"hardware\" / \"avr\"\n    if not base.is_dir():\n        return None\n    versiones = sorted((p for p in base.iterdir() if (p / \"boards.txt\").exists()),\n                       key=lambda p: tuple(int(x) if x.isdigit() else 0 for x in re.split(r\"[.\\-]\", p.name)))\n    return versiones[-1] if versiones else None\n\n\ndef preparar_core(c):\n    C.info(\"Actualizando el índice de placas…\")\n    rc, out = cli(c, \"core\", \"update-index\", timeout=300)\n    if rc != 0:\n        raise Fallo(\"No se pudo actualizar el índice de placas.\", \"¿Tienes Internet? Detalle: \" + out.strip()[-300:])\n    C.info(\"Instalando %s (la primera vez pesa unos cientos de MB y puede tardar varios minutos)…\" % CORE)\n    rc, out = cli(c, \"core\", \"install\", CORE, timeout=1800, progreso=True)\n    d = dir_core_avr()\n    if rc != 0 or d is None:\n        raise Fallo(\"No se pudo instalar el core \" + CORE + \".\", out.strip()[-400:])\n    comprobar(\"Core \" + CORE + \" instalado\", True, \"versión \" + d.name)\n    return d\n\n\ndef preparar_librerias(c):\n    cli(c, \"lib\", \"update-index\", timeout=300)\n    for nombre, version in LIBRERIAS:\n        destino = rutas()[\"user\"] / \"libraries\" / nombre\n        if not (destino / \"library.properties\").exists():\n            rc, out = cli(c, \"lib\", \"install\", \"%s@%s\" % (nombre, version), timeout=600)\n            if rc != 0:\n                C.aviso(\"%s %s no está disponible; pruebo con la última versión.\" % (nombre, version))\n                rc, out = cli(c, \"lib\", \"install\", nombre, timeout=600)\n        ok = (destino / \"library.properties\").exists()\n        ver = \"\"\n        if ok:\n            m = re.search(r\"^version=(.+)$\", (destino / \"library.properties\").read_text(errors=\"replace\"), re.M)\n            ver = \"versión \" + (m.group(1).strip() if m else \"?\")\n        comprobar(\"Librería \" + nombre, ok, ver if ok else out.strip()[-200:])\n        if not ok:\n            raise Fallo(\"No se pudo instalar la librería \" + nombre + \".\")\n\n\ndef parchar_wire(core: Path):\n    \"\"\"Copia privada de Wire con BUFFER_LENGTH y TWI_BUFFER_LENGTH = 128.\"\"\"\n    r = rutas()\n    origen = core / \"libraries\" / \"Wire\"\n    destino = r[\"libs_wire\"]\n    if not origen.is_dir():\n        raise Fallo(\"No se encontró la librería Wire dentro del core \" + core.name + \".\")\n    if destino.exists():\n        shutil.rmtree(destino)\n    destino.parent.mkdir(parents=True, exist_ok=True)\n    shutil.copytree(origen, destino)\n    objetivos = [\n        (destino / \"src\" / \"Wire.h\", r\"^(\\s*#\\s*define\\s+BUFFER_LENGTH\\s+)(\\d+)\", \"BUFFER_LENGTH\"),\n        (destino / \"src\" / \"utility\" / \"twi.h\", r\"^(\\s*#\\s*define\\s+TWI_BUFFER_LENGTH\\s+)(\\d+)\", \"TWI_BUFFER_LENGTH\"),\n    ]\n    detalles = []\n    for ruta, patron, nombre in objetivos:\n        if not ruta.exists():\n            raise Fallo(\"Wire del core no tiene la estructura esperada (falta %s).\" % ruta.name)\n        txt = ruta.read_text(encoding=\"utf-8\", errors=\"replace\")\n        nuevo, n = re.subn(patron, r\"\\g&lt;1&gt;%d\" % BUFFER_WIRE, txt, count=1, flags=re.M)\n        if n != 1:\n            raise Fallo(\"No se encontró #define %s en %s.\" % (nombre, ruta.name))\n        ruta.write_text(nuevo, encoding=\"utf-8\")\n        m = re.search(patron, ruta.read_text(encoding=\"utf-8\"), re.M)\n        if not m or int(m.group(2)) != BUFFER_WIRE:\n            raise Fallo(\"El parche de %s no quedó aplicado.\" % nombre)\n        detalles.append(\"%s=%d\" % (nombre, BUFFER_WIRE))\n    comprobar(\"Wire privado parcheado\", True, \", \".join(detalles))\n    return destino\n\n\ndef preparar_sketch():\n    d = rutas()[\"sketch\"]\n    d.mkdir(parents=True, exist_ok=True)\n    for nombre, sha in ARCHIVOS_SKETCH.items():\n        ruta = d / nombre\n        if not (ruta.exists() and sha256_de(ruta) == sha):\n            descargar(URL_SKETCH + nombre, ruta, sha)\n        if sha256_de(ruta) != sha:\n            raise Fallo(\"SHA-256 incorrecto en \" + nombre)\n    comprobar(\"Sketch imacG3IvadInit verificado\", True, \"commit %s, %d archivos\" % (COMMIT_SKETCH[:8], len(ARCHIVOS_SKETCH)))\n    return d\n\n\ndef compilar(c, wire: Path, sketch: Path) -&gt; Path:\n    r = rutas()\n    if r[\"build\"].exists():\n        shutil.rmtree(r[\"build\"])\n    C.info(\"Compilando el firmware (puede tardar un par de minutos)…\")\n    rc, out = cli(c, \"compile\", \"--fqbn\", FQBN_DESTINO, \"--library\", str(wire), \"--output-dir\", str(r[\"build\"]),\n                  \"--clean\", \"--verbose\", str(sketch), timeout=900, progreso=True)\n    if rc != 0:\n        raise Fallo(\"La compilación falló.\", \"\\n\".join(out.strip().splitlines()[-12:]))\n    hexa = r[\"build\"] / \"imacG3IvadInit.ino.hex\"\n    if not hexa.exists():\n        cand = sorted(r[\"build\"].glob(\"*.hex\"))\n        cand = [p for p in cand if \"bootloader\" not in p.name]\n        if not cand:\n            raise Fallo(\"La compilación terminó pero no generó el archivo .hex.\")\n        hexa = cand[0]\n    m = re.search(r\"Sketch uses (\\d+) bytes[^\\n]*\", out)\n    comprobar(\"Compilación correcta\", True, m.group(0) if m else hexa.name)\n    # ¿Se compiló con el Wire parcheado?\n    usos = re.findall(r\"Using library Wire at version \\S+ in folder: (.+?)(?:\\s+\\(legacy\\))?\\s*$\", out, re.M)\n    if usos:\n        usado = Path(usos[-1].strip())\n        comprobar(\"La compilación usó el Wire parcheado\", usado.resolve() == wire.resolve(), str(usado))\n        if usado.resolve() != wire.resolve():\n            raise Fallo(\"arduino-cli usó otra copia de Wire; el firmware no tendría los buffers de 128 bytes.\",\n                        \"Carpeta usada: \" + str(usado))\n    else:\n        C.aviso(\"No pude confirmar en el log qué copia de Wire se usó (el resto de comprobaciones sigue).\")\n    try:\n        _, usados = leer_hex(hexa)\n    except ValueError as e:\n        raise Fallo(\"El .hex generado no es válido: %s\" % e)\n    comprobar(\"HEX válido y cabe en la flash\", True, \"%d bytes de %d\" % (usados, FLASH_BYTES))\n    return hexa\n\n\n# --------------------------------------------------------------------------------------\n# Puerto y Arduino programador\n# --------------------------------------------------------------------------------------\ndef _json(texto):\n    import json\n    try:\n        return json.loads(texto)\n    except ValueError:\n        i = texto.find(\"{\")\n        j = texto.find(\"[\")\n        k = min(x for x in (i, j) if x &gt;= 0) if (i &gt;= 0 or j &gt;= 0) else -1\n        return json.loads(texto[k:]) if k &gt;= 0 else None\n\n\ndef listar_puertos(c):\n    rc, out = cli(c, \"board\", \"list\", \"--format\", \"json\", timeout=60)\n    if rc != 0:\n        return []\n    data = _json(out)\n    items = data.get(\"detected_ports\", []) if isinstance(data, dict) else (data or [])\n    res = []\n    for it in items:\n        p = it.get(\"port\") or {}\n        if p.get(\"protocol\") != \"serial\":\n            continue\n        props = p.get(\"properties\") or {}\n        fqbns = [b.get(\"fqbn\") for b in (it.get(\"matching_boards\") or []) if b.get(\"fqbn\")]\n        nombres = [b.get(\"name\") for b in (it.get(\"matching_boards\") or []) if b.get(\"name\")]\n        res.append({\n            \"puerto\": p.get(\"address\"),\n            \"vid\": str(props.get(\"vid\", \"\")).lower().replace(\"0x\", \"\"),\n            \"fqbns\": fqbns,\n            \"nombre\": nombres[0] if nombres else (p.get(\"label\") or \"\"),\n        })\n    return res\n\n\ndef elegir_puerto(c, forzado=None):\n    if forzado:\n        for p in listar_puertos(c):\n            if p[\"puerto\"] == forzado:\n                return p\n        return {\"puerto\": forzado, \"vid\": \"\", \"fqbns\": [], \"nombre\": \"\"}\n    lista = listar_puertos(c)\n    fuertes = [p for p in lista if p[\"fqbns\"]]\n    medios = [p for p in lista if p[\"vid\"] in VID_COMUNES]\n    cand = fuertes or medios or lista\n    if not cand:\n        raise Fallo(\"No se detectó ningún puerto serie.\",\n                    \"Conecta el Arduino por USB al PC (usa un cable de datos, no solo de carga). En Windows, un \"\n                    \"clon con chip CH340 necesita su controlador. También puedes indicar el puerto con --puerto.\")\n    if len(cand) &gt; 1:\n        C.info(\"Hay varios puertos candidatos:\")\n        for i, p in enumerate(cand, 1):\n            C.info(\"  %d) %s  %s\" % (i, p[\"puerto\"], p[\"nombre\"]))\n        resp = C.preguntar(\"    Elige el número del Arduino: \").strip()\n        if not resp.isdigit() or not (1 &lt;= int(resp) &lt;= len(cand)):\n            raise Fallo(\"Hay varios puertos y no pude elegir uno.\", \"Vuelve a ejecutar con --puerto &lt;puerto&gt;.\")\n        return cand[int(resp) - 1]\n    return cand[0]\n\n\ndef comprobar_permisos_puerto(puerto):\n    if os.name == \"posix\" and puerto and os.path.exists(puerto) and not os.access(puerto, os.R_OK | os.W_OK):\n        raise Fallo(\"No tienes permiso para usar \" + puerto + \".\",\n                    \"En Linux añade tu usuario al grupo del puerto serie y vuelve a iniciar sesión:\\n\"\n                    \"  sudo usermod -aG dialout $USER     (en Arch/Fedora el grupo puede ser uucp o lock)\")\n\n\ndef isp_ya_activo(av):\n    \"\"\"True si el puerto ya responde como ArduinoISP (hw 2, fw 1.x), tenga o no chip conectado.\n    Así no se vuelve a subir ArduinoISP (útil cuando ya pusiste el condensador electrolítico de 1 a 10 µF en el Arduino).\"\"\"\n    rc, out = av.ejecutar(\"-v\", timeout=60)\n    hw = re.search(r\"(?:hardware|hw) version\\s*:\\s*(\\d+)\", out, re.I)\n    fw = re.search(r\"(?:firmware|fw) version\\s*:\\s*(\\d+)\\.\", out, re.I)\n    return bool(hw and fw and int(hw.group(1)) == 2 and int(fw.group(1)) == 1)\n\n\ndef cargar_arduinoisp(c, p, placa_arg):\n    r = rutas()\n    r[\"isp\"].mkdir(parents=True, exist_ok=True)\n    ino = r[\"isp\"] / \"ArduinoISP.ino\"\n    if not (ino.exists() and sha256_de(ino) == SHA_ISP):\n        descargar(URL_ISP, ino, SHA_ISP)\n    if placa_arg != \"auto\":\n        orden = [FQBN_PLACAS[placa_arg]]\n    else:\n        orden = []\n        for fq in p[\"fqbns\"]:\n            if fq.startswith(\"arduino:avr:uno\"):\n                orden.append(FQBN_PLACAS[\"uno\"])\n            elif fq.startswith(\"arduino:avr:nano\"):\n                orden += [FQBN_PLACAS[\"nano\"], FQBN_PLACAS[\"nano-old\"]]\n        for fq in (FQBN_PLACAS[\"uno\"], FQBN_PLACAS[\"nano-old\"], FQBN_PLACAS[\"nano\"]):\n            if fq not in orden:\n                orden.append(fq)\n    ultimo = \"\"\n    for fq in orden:\n        C.info(\"Cargando ArduinoISP en %s como %s…\" % (p[\"puerto\"], fq))\n        rc, out = cli(c, \"compile\", \"--upload\", \"--port\", p[\"puerto\"], \"--fqbn\", fq, str(r[\"isp\"]),\n                      timeout=600, progreso=True)\n        if rc == 0:\n            comprobar(\"ArduinoISP cargado en el Arduino\", True, \"%s en %s\" % (fq, p[\"puerto\"]))\n            time.sleep(2.5)   # el Arduino se reinicia y reaparece el puerto\n            return fq\n        ultimo = out\n    raise Fallo(\"No se pudo cargar ArduinoISP en el Arduino.\",\n                \"Cierra el Monitor Serie u otros programas que usen el puerto, prueba otro cable USB o indica la placa \"\n                \"con --placa uno|nano|nano-old.\\n\" + \"\\n\".join(ultimo.strip().splitlines()[-6:]))\n\n\n# --------------------------------------------------------------------------------------\n# avrdude (programación ISP)\n# --------------------------------------------------------------------------------------\ndef buscar_avrdude():\n    base = rutas()[\"data\"] / \"packages\" / \"arduino\" / \"tools\" / \"avrdude\"\n    exe = \"avrdude.exe\" if ES_WINDOWS else \"avrdude\"\n    if base.is_dir():\n        vers = sorted(base.iterdir(), key=lambda p: tuple(int(x) if x.isdigit() else 0 for x in re.split(r\"[.\\-_a-zA-Z]\", p.name)))\n        for v in reversed(vers):\n            e = v / \"bin\" / exe\n            conf = v / \"etc\" / \"avrdude.conf\"\n            if e.exists():\n                return e, (conf if conf.exists() else None)\n    w = shutil.which(\"avrdude\")\n    if w:\n        return Path(w), None\n    raise Fallo(\"No se encontró avrdude (debería venir con el core arduino:avr).\")\n\n\nclass Avrdude:\n    def __init__(self, exe, conf, puerto):\n        self.exe, self.conf, self.puerto = exe, conf, puerto\n        self.tmp = rutas()[\"tmp\"]\n        self.tmp.mkdir(parents=True, exist_ok=True)\n\n    def ejecutar(self, *extra, timeout=600, progreso=False):\n        cmd = [self.exe] + ([\"-C\", self.conf] if self.conf else []) + [\n            \"-p\", \"m328p\", \"-c\", \"stk500v1\", \"-P\", self.puerto, \"-b\", \"19200\"] + list(extra)\n        return ejecutar(cmd, timeout=timeout, cwd=self.tmp, progreso=progreso)\n\n\ndef diagnosticar(rc, out):\n    \"\"\"Convierte la salida de un avrdude fallido en un Fallo con ayuda concreta.\"\"\"\n    t = out.lower()\n    if any(s in t for s in (\"can't open device\", \"cannot open\", \"permission denied\", \"access is denied\",\n                            \"resource busy\", \"no such file or directory\", \"can't open\")):\n        return Fallo(\"No se pudo abrir el puerto serie.\",\n                     \"Cierra el Monitor Serie del IDE u otro programa que use el puerto y comprueba el permiso/puerto.\",\n                     \"puerto\")\n    m = re.search(r\"device signature = (?:0x)?([0-9a-f ]+)\", t)\n    firma = m.group(1).replace(\" \", \"\") if m else None\n    if firma and firma != FIRMA_ESPERADA:\n        extra = \"\"\n        if firma in (\"1e9514\",):\n            extra = \" Esa firma es de un ATmega328 SIN la P: no es el chip del proyecto.\"\n        elif firma in (\"1e9516\",):\n            extra = \" Esa firma es de un ATmega328PB: no es el chip del proyecto.\"\n        elif firma in (\"000000\", \"ffffff\"):\n            extra = \" Una firma de solo 0 o solo 1 significa que el chip no contesta (cableado o alimentación).\"\n        return Fallo(\"Firma leída 0x%s; se esperaba 0x%s.%s\" % (firma, FIRMA_ESPERADA, extra), AYUDA_CHIP, \"chip\")\n    if \"not in sync\" in t or \"programmer is not responding\" in t or \"getsync\" in t:\n        return Fallo(\"El Arduino no responde como programador (ArduinoISP).\",\n                     \"Comprueba el puerto y la placa; si el Arduino se reinicia al abrir el puerto, puede estar arrancando \"\n                     \"su bootloader. Reintenta; si persiste, pon un condensador electrolítico de 1 a 10 µF entre RESET (+) y GND (−) del \"\n                     \"Arduino y vuelve a ejecutar.\", \"isp\")\n    if \"initialization failed\" in t or \"invalid device signature\" in t or \"yikes\" in t or \"target doesn't answer\" in t:\n        return Fallo(\"El ATmega no responde.\", AYUDA_CHIP, \"chip\")\n    return Fallo(\"avrdude terminó con error (código %s).\" % rc, \"\\n\".join(out.strip().splitlines()[-8:]), \"general\")\n\n\nAYUDA_CHIP = (\"Revisa el cableado y que el chip esté bien orientado (muesca/punto a la izquierda = pin 1):\\n\"\n              \"  D10→pin 1 · D11→pin 17 · D12→pin 18 · D13→pin 19 · 5V→pines 7 y 20 · GND→pines 8 y 22\\n\"\n              \"  Los Dupont flojos son la causa más frecuente: empuja cada uno hasta el fondo.\\n\"\n              \"  Debe ser un ATmega328P (no 328 sin P).\")\n\n\ndef preflight(av: Avrdude):\n    \"\"\"Habla con el chip a través de ArduinoISP y confirma que lo que responde es ArduinoISP, no un bootloader.\"\"\"\n    rc, out = av.ejecutar(\"-v\", timeout=120)\n    if rc != 0:\n        raise diagnosticar(rc, out)\n    m = re.search(r\"device signature = (?:0x)?([0-9a-f ]+)\", out, re.I)\n    firma = m.group(1).replace(\" \", \"\").lower() if m else None\n    if firma != FIRMA_ESPERADA:\n        raise Fallo(\"No pude leer la firma del chip (leída: %s).\" % firma, AYUDA_CHIP, \"chip\")\n    hw = re.search(r\"(?:hardware|hw) version\\s*:\\s*(\\d+)\", out, re.I)\n    fw = re.search(r\"(?:firmware|fw) version\\s*:\\s*(\\d+)\\.(\\d+)\", out, re.I)\n    if hw and fw and (int(hw.group(1)) != 2 or int(fw.group(1)) != 1):\n        raise Fallo(\"Estás hablando con el bootloader del Arduino, no con ArduinoISP (hardware %s, firmware %s.%s).\"\n                    % (hw.group(1), fw.group(1), fw.group(2)),\n                    \"Al abrir el puerto el Arduino se reinicia y su bootloader contesta primero. Pon un condensador \"\n                    \"electrolítico de 1 a 10 µF (sirve uno de 1 µF) entre RESET (+) y GND (−) del Arduino, después de cargar ArduinoISP, y reintenta. \"\n                    \"No se grabó nada.\", \"bootloader\")\n    prog = (\"ArduinoISP (hw %s, fw %s.%s)\" % (hw.group(1), fw.group(1), fw.group(2))) if hw and fw else \"programador\"\n    return firma, prog\n\n\ndef _leer_byte(ruta: Path):\n    try:\n        t = ruta.read_text().strip()\n        return int(t.split()[0], 16) if t else None\n    except (OSError, ValueError):\n        return None\n\n\ndef leer_fusibles(av: Avrdude):\n    nombres = (\"lfuse\", \"hfuse\", \"efuse\", \"lock\")\n    args = []\n    for n in nombres:\n        (av.tmp / (n + \".txt\")).unlink(missing_ok=True)\n        args += [\"-U\", \"%s:r:%s.txt:h\" % (n, n)]\n    rc, out = av.ejecutar(*args, timeout=120)\n    if rc != 0:\n        raise diagnosticar(rc, out)\n    res = {n: _leer_byte(av.tmp / (n + \".txt\")) for n in nombres}\n    if any(v is None for v in res.values()):\n        raise Fallo(\"No se pudieron leer los fusibles.\", out.strip()[-300:])\n    if res[\"lfuse\"] == res[\"hfuse\"] == res[\"efuse\"] == 0x00:\n        raise Fallo(\"Los fusibles leen 00/00/00: lo más probable es que estés hablando con el bootloader del Arduino.\",\n                    \"Pon un condensador electrolítico de 1 a 10 µF entre RESET (+) y GND (−) del Arduino y reintenta.\", \"bootloader\")\n    return res\n\n\ndef txt_fusibles(f):\n    return \"lfuse 0x%02X · hfuse 0x%02X · efuse 0x%02X · lock 0x%02X\" % (f[\"lfuse\"], f[\"hfuse\"], (f[\"efuse\"] &amp; 0x07) | 0xF8, f[\"lock\"])\n\n\ndef reloj_texto(f):\n    if f[\"lfuse\"] == FUSIBLES_FABRICA[\"lfuse\"]:\n        return \"oscilador interno 8 MHz ÷ 8 = 1 MHz (valores de fábrica)\"\n    if f[\"lfuse\"] == FUSIBLES_CRISTAL[\"lfuse\"]:\n        return \"cristal externo de 16 MHz\"\n    return \"configuración personalizada\"\n\n\ndef conectar_con_reintentos(av: Avrdude):\n    \"\"\"preflight + lectura de fusibles; si el problema es de cableado ofrece reintentar.\"\"\"\n    for intento in range(1, 4):\n        try:\n            firma, prog = preflight(av)\n            fus = leer_fusibles(av)\n            return firma, prog, fus\n        except Fallo as f:\n            if f.tipo in (\"general\", \"puerto\") or not C.tty or intento == 3:\n                raise\n            C.error(f.mensaje)\n            if f.ayuda:\n                for l in f.ayuda.splitlines():\n                    C.info(l)\n            resp = C.preguntar(\"\\n    Corrige lo indicado y pulsa Enter para reintentar (o escribe q para salir): \")\n            if resp.strip().lower() in (\"q\", \"s\", \"salir\"):\n                raise\n    raise Fallo(\"No se pudo conectar con el chip.\")\n\n\ndef programar_flash(av: Avrdude, hexa: Path, solo_comprobar=False):\n    esperado, usados = leer_hex(hexa)\n    shutil.copyfile(hexa, av.tmp / \"firmware.hex\")\n    if not solo_comprobar:\n        C.info(\"Grabando la flash (≈1 minuto a 19200 baudios; no desconectes nada)…\")\n        rc, out = av.ejecutar(\"-U\", \"flash:w:firmware.hex:i\", timeout=900, progreso=True)\n        verificado = bool(re.search(r\"bytes of flash verified\", out, re.I))\n        if rc != 0 or not verificado:\n            raise Fallo(\"La grabación o su verificación interna de avrdude falló.\", \"\\n\".join(out.strip().splitlines()[-8:]))\n        comprobar(\"Flash grabada y verificada por avrdude\", True, \"%d bytes\" % usados)\n    C.info(\"Releyendo toda la flash para compararla con el HEX…\")\n    leido = av.tmp / \"lectura.bin\"\n    leido.unlink(missing_ok=True)\n    rc, out = av.ejecutar(\"-U\", \"flash:r:lectura.bin:r\", timeout=900, progreso=True)\n    if rc != 0 or not leido.exists():\n        raise Fallo(\"No se pudo releer la flash.\", \"\\n\".join(out.strip().splitlines()[-8:]))\n    igual, detalle = comparar(esperado, leido.read_bytes())\n    comprobar(\"Flash releída = firmware compilado\", igual, detalle)\n    return igual\n\n\n# --------------------------------------------------------------------------------------\n# Presentación\n# --------------------------------------------------------------------------------------\ndef mostrar_cableado():\n    C.decir(\"\")\n    C.decir(\"Antes de empezar, conecta en el protoboard (el ATmega con la muesca/punto a la izquierda = pin 1):\")\n    C.decir(\"\")\n    C.decir(\"   Arduino   ATmega328P-PU\")\n    C.decir(\"   ───────   ─────────────────────────────\")\n    C.decir(\"   D10    →  pin 1   (RESET)\")\n    C.decir(\"   D11    →  pin 17  (MOSI)\")\n    C.decir(\"   D12    →  pin 18  (MISO)\")\n    C.decir(\"   D13    →  pin 19  (SCK)\")\n    C.decir(\"   5V     →  pin 7   (VCC)  y  pin 20 (AVCC)\")\n    C.decir(\"   GND    →  pin 8   (GND)  y  pin 22 (AGND)\")\n    C.decir(\"\")\n    C.decir(\"No hacen falta cristal, resistencias ni condensadores. El Arduino va por USB al PC.\")\n    C.decir(\"Ojo: el Arduino queda como programador (ArduinoISP); más adelante puedes volver a usarlo cargándole otro sketch.\")\n\n\ndef resumen(titulo=\"Resumen\"):\n    C.decir(\"\")\n    C.decir(\"═\" * 72)\n    C.decir(titulo)\n    C.decir(\"═\" * 72)\n    for nombre, ok, detalle in RESULTADOS:\n        marca = \"✓\" if ok else (\"✗\" if ok is False else \"–\")\n        C.decir(\" %s %s%s\" % (marca, nombre, (\" — \" + detalle) if detalle else \"\"))\n    todo = bool(RESULTADOS) and all(ok for _, ok, _ in RESULTADOS)\n    C.decir(\"─\" * 72)\n    return todo\n\n\n# --------------------------------------------------------------------------------------\n# Flujos\n# --------------------------------------------------------------------------------------\ndef preparar_entorno_cli(args):\n    r = rutas()\n    for k in (\"home\", \"bin\", \"data\", \"user\", \"tmp\"):\n        r[k].mkdir(parents=True, exist_ok=True)\n    c = obtener_cli()\n    core = preparar_core(c)\n    return c, core\n\n\ndef flujo_instalar(args):\n    total = 9\n    mostrar_cableado()\n    if not args.si:\n        C.preguntar(\"\\n  Pulsa Enter cuando todo esté conectado (Ctrl+C para cancelar)… \")\n    C.paso(1, total, \"arduino-cli\")\n    r = rutas()\n    for k in (\"home\", \"bin\", \"data\", \"user\", \"tmp\"):\n        r[k].mkdir(parents=True, exist_ok=True)\n    c = obtener_cli()\n    C.paso(2, total, \"Core de Arduino AVR (compilador y avrdude)\")\n    core = preparar_core(c)\n    C.paso(3, total, \"Arduino conectado\")\n    p = elegir_puerto(c, args.puerto)\n    comprobar_permisos_puerto(p[\"puerto\"])\n    comprobar(\"Arduino detectado\", True, \"%s %s\" % (p[\"puerto\"], p[\"nombre\"]))\n    C.paso(4, total, \"Librerías\")\n    preparar_librerias(c)\n    C.paso(5, total, \"Wire con buffers de %d bytes (copia privada)\" % BUFFER_WIRE)\n    wire = parchar_wire(core)\n    C.paso(6, total, \"Sketch imacG3IvadInit\")\n    sketch = preparar_sketch()\n    C.paso(7, total, \"Compilación\")\n    hexa = compilar(c, wire, sketch)\n    C.paso(8, total, \"Arduino como programador (ArduinoISP)\")\n    exe, conf = buscar_avrdude()\n    av = Avrdude(exe, conf, p[\"puerto\"])\n    if isp_ya_activo(av):\n        comprobar(\"ArduinoISP ya está activo en el Arduino\", True, p[\"puerto\"])\n    else:\n        cargar_arduinoisp(c, p, args.placa)\n    C.paso(9, total, \"Programar y verificar el ATmega\")\n    firma, prog, fus = conectar_con_reintentos(av)\n    comprobar(\"Firma del ATmega328P\", True, \"0x\" + firma + \" vía \" + prog)\n    comprobar(\"Fusibles leídos\", True, txt_fusibles(fus))\n    if fus[\"lock\"] != 0xFF:\n        C.aviso(\"El chip tiene bits de bloqueo activos (0x%02X); la grabación puede fallar.\" % fus[\"lock\"])\n    ok = programar_flash(av, hexa, solo_comprobar=args.solo_comprobar)\n    fus2 = leer_fusibles(av)\n    comprobar(\"Fusibles sin cambios tras grabar\", fus2 == fus, txt_fusibles(fus2))\n    return fus2, ok\n\n\ndef flujo_fusibles(args):\n    C.decir(\"\")\n    C.decir(\"MODO FUSIBLES — configura el chip para un cristal externo de 16 MHz (sin bootloader).\")\n    C.decir(\"  Fusibles que se escribirán: lfuse 0xFF · hfuse 0xD9 · efuse 0xFD\")\n    C.decir(\"  ⚠ Después de esto el ATmega SOLO funciona (y solo se puede reprogramar) con el cristal de 16 MHz conectado.\")\n    C.decir(\"  ⚠ Hazlo solo con el cristal de 16 MHz conectado: en la J20 (por el conector ISP J3) o en el protoboard\")\n    C.decir(\"    con el cristal y sus dos condensadores de 22 pF montados (montaje completo).\")\n    C.decir(\"  ⚠ En un protoboard sin cristal el chip quedaría inaccesible.\")\n    if not args.confirmar_cristal:\n        resp = C.preguntar(\"\\n  Escribe CRISTAL para continuar: \")\n        if resp.strip() != \"CRISTAL\":\n            raise Fallo(\"Cancelado: no se confirmó.\", \"En modo no interactivo usa --confirmar-cristal.\")\n    c, core = preparar_entorno_cli(args)\n    p = elegir_puerto(c, args.puerto)\n    comprobar_permisos_puerto(p[\"puerto\"])\n    comprobar(\"Arduino detectado\", True, \"%s %s\" % (p[\"puerto\"], p[\"nombre\"]))\n    exe, conf = buscar_avrdude()\n    av = Avrdude(exe, conf, p[\"puerto\"])\n    if isp_ya_activo(av):\n        comprobar(\"ArduinoISP ya está activo en el Arduino\", True, p[\"puerto\"])\n    else:\n        cargar_arduinoisp(c, p, args.placa)\n    firma, prog, antes = conectar_con_reintentos(av)\n    comprobar(\"Firma del ATmega328P\", True, \"0x\" + firma)\n    comprobar(\"Fusibles actuales\", True, txt_fusibles(antes) + \" → \" + reloj_texto(antes))\n    objetivo = FUSIBLES_CRISTAL\n    ya = all((antes[k] &amp; (0x07 if k == \"efuse\" else 0xFF)) == (v &amp; (0x07 if k == \"efuse\" else 0xFF)) for k, v in objetivo.items())\n    if not ya:\n        rc, out = av.ejecutar(\"-U\", \"lfuse:w:0x%02X:m\" % objetivo[\"lfuse\"], \"-U\", \"hfuse:w:0x%02X:m\" % objetivo[\"hfuse\"],\n                              \"-U\", \"efuse:w:0x%02X:m\" % objetivo[\"efuse\"], timeout=180)\n        if rc != 0:\n            raise diagnosticar(rc, out)\n    try:\n        despues = leer_fusibles(av)\n    except Fallo as f:\n        comprobar(\"Fusibles releídos\", False, \"no responde: ¿está el cristal de 16 MHz conectado? \" + f.mensaje)\n        return None\n    igual = all((despues[k] &amp; (0x07 if k == \"efuse\" else 0xFF)) == (v &amp; (0x07 if k == \"efuse\" else 0xFF)) for k, v in objetivo.items())\n    comprobar(\"Fusibles para cristal de 16 MHz\", igual, txt_fusibles(despues) + \" → \" + reloj_texto(despues))\n    return despues\n\n\ndef registrar():\n    \"\"\"Crea el comando `instalar-macberrypi` sin necesidad de pip.\"\"\"\n    r = rutas()\n    r[\"app\"].mkdir(parents=True, exist_ok=True)\n    copia = r[\"app\"] / \"instalar_macberrypi.py\"\n    shutil.copyfile(os.path.abspath(__file__), copia)\n    py = sys.executable or \"python3\"\n    if ES_WINDOWS:\n        base = Path(os.environ.get(\"LOCALAPPDATA\", str(Path.home()))) / \"Microsoft\" / \"WindowsApps\"\n        base.mkdir(parents=True, exist_ok=True)\n        lanzador = base / \"instalar-macberrypi.cmd\"\n        lanzador.write_text('@echo off\\r\\n\"%s\" \"%s\" %%*\\r\\n' % (py, copia), encoding=\"utf-8\")\n        print(\"✓ Comando creado: \" + str(lanzador))\n        print(\"  Abre una consola NUEVA y ejecuta: instalar-macberrypi\")\n    else:\n        base = Path.home() / \".local\" / \"bin\"\n        base.mkdir(parents=True, exist_ok=True)\n        lanzador = base / \"instalar-macberrypi\"\n        lanzador.write_text('#!/bin/sh\\nexec \"%s\" \"%s\" \"$@\"\\n' % (py, copia), encoding=\"utf-8\")\n        lanzador.chmod(0o755)\n        print(\"✓ Comando creado: \" + str(lanzador))\n        if str(base) not in os.environ.get(\"PATH\", \"\").split(os.pathsep):\n            print(\"! %s no está en tu PATH. Añádelo con:\" % base)\n            print('    echo \\'export PATH=\"$HOME/.local/bin:$PATH\"\\' &gt;&gt; ~/.bashrc &amp;&amp; source ~/.bashrc')\n        print(\"  Ejecuta: instalar-macberrypi\")\n    return 0\n\n\n# --------------------------------------------------------------------------------------\n# main\n# --------------------------------------------------------------------------------------\ndef parsear(argv):\n    ap = argparse.ArgumentParser(\n        prog=\"instalar-macberrypi\",\n        description=\"Programa y verifica el ATmega328P-PU de la J20 (MacBerry Pi G3) usando un Arduino como programador ISP.\")\n    ap.add_argument(\"--puerto\", help=\"puerto serie del Arduino (p. ej. /dev/ttyACM0 o COM3); por defecto se detecta solo\")\n    ap.add_argument(\"--placa\", choices=[\"auto\", \"uno\", \"nano\", \"nano-old\"], default=\"auto\",\n                    help=\"placa del Arduino programador (por defecto auto: prueba Uno y Nano)\")\n    ap.add_argument(\"-y\", \"--si\", action=\"store_true\", help=\"no esperar confirmación del cableado\")\n    ap.add_argument(\"--solo-comprobar\", action=\"store_true\",\n                    help=\"no graba: compila y compara la flash actual del chip con el firmware\")\n    ap.add_argument(\"--fusibles-cristal\", action=\"store_true\",\n                    help=\"(avanzado) configura fusibles para cristal de 16 MHz; solo con el cristal conectado (protoboard completo o J20)\")\n    ap.add_argument(\"--confirmar-cristal\", action=\"store_true\", help=\"confirma --fusibles-cristal sin preguntar\")\n    ap.add_argument(\"--registrar\", action=\"store_true\", help=\"crea el comando instalar-macberrypi y termina\")\n    ap.add_argument(\"--version\", action=\"version\", version=\"instalar-macberrypi \" + __version__)\n    return ap.parse_args(argv)\n\n\ndef main(argv=None) -&gt; int:\n    for flujo in (sys.stdout, sys.stderr):\n        try:\n            flujo.reconfigure(encoding=\"utf-8\", errors=\"replace\")   # type: ignore[attr-defined]\n        except (AttributeError, ValueError):\n            pass\n    args = parsear(argv)\n    if sys.version_info &lt; (3, 8):\n        print(\"Se necesita Python 3.8 o superior.\")\n        return 2\n    if args.registrar:\n        return registrar()\n    r = rutas()\n    C.abrir_log(r[\"logs\"])\n    C.decir(\"instalar-macberrypi %s — programación del ATmega328P-PU (J20)\" % __version__)\n    C.decir(\"Registro completo: \" + str(C.ruta_log))\n    codigo = 1\n    try:\n        if args.fusibles_cristal:\n            res = flujo_fusibles(args)\n            todo = resumen(\"Resumen (fusibles)\")\n            if todo and res:\n                C.decir(\"RESULTADO: ✓ fusibles configurados y comprobados.\")\n                C.decir(\"Recuerda: ahora el ATmega solo arranca con el cristal de 16 MHz conectado.\")\n                codigo = 0\n            else:\n                C.decir(\"RESULTADO: ✗ la comprobación NO fue exitosa.\")\n        else:\n            fus, _ = flujo_instalar(args)\n            todo = resumen()\n            if todo:\n                C.decir(\"RESULTADO: ✓ INSTALACIÓN EXITOSA Y VERIFICADA\" if not args.solo_comprobar\n                        else \"RESULTADO: ✓ el chip contiene exactamente el firmware esperado\")\n                C.decir(\"\")\n                C.decir(\"Siguiente: el chip sigue con \" + reloj_texto(fus) + \".\")\n                if fus[\"lfuse\"] == FUSIBLES_FABRICA[\"lfuse\"]:\n                    C.info(\"El firmware está compilado para 16 MHz. Con el cristal conectado (en el protoboard con el montaje\")\n                    C.info(\"completo, o en la J20 por el conector ISP J3) ejecuta  instalar-macberrypi --fusibles-cristal  antes de usarlo.\")\n                codigo = 0\n            else:\n                C.decir(\"RESULTADO: ✗ la comprobación NO fue exitosa (revisa las líneas ✗).\")\n    except Fallo as f:\n        C.error(f.mensaje)\n        if f.ayuda:\n            for l in f.ayuda.splitlines():\n                C.info(l)\n        resumen(\"Resumen (se detuvo por un error)\")\n        C.decir(\"RESULTADO: ✗ la instalación NO se completó.\")\n        codigo = 1\n    except KeyboardInterrupt:\n        C.decir(\"\\nCancelado por el usuario.\")\n        codigo = 130\n    except Exception as e:   # error inesperado: se deja en el log\n        import traceback\n        C.escribir_log(traceback.format_exc())\n        C.error(\"Error inesperado: %s: %s\" % (type(e).__name__, e))\n        codigo = 1\n    C.decir(\"Registro: \" + str(C.ruta_log))\n    return codigo\n\n\nif __name__ == \"__main__\":\n    sys.exit(main())</pre>\n    </div>\n  </details>\n  <details class=\"arch\">\n    <summary>pyproject.toml (copiar)</summary>\n    <div class=\"code\">\n      <div class=\"code-head\"><span>pyproject.toml</span><button class=\"copy\" type=\"button\" data-copy=\"c4\">Copiar</button></div>\n<pre id=\"c4\">[build-system]\nrequires = [\"setuptools&gt;=61\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"instalar-macberrypi\"\nversion = \"1.0.1\"\ndescription = \"Programa y verifica el ATmega328P-PU de la placa J20 (MacBerry Pi G3) con un Arduino como programador ISP\"\nrequires-python = \"&gt;=3.8\"\ndependencies = []\n\n[project.scripts]\ninstalar-macberrypi = \"instalar_macberrypi:main\"\n\n[tool.setuptools]\npy-modules = [\"instalar_macberrypi\"]</pre>\n    </div>\n  </details>\n\n  <h3>Qué comprueba</h3>\n  <ul class=\"chk\">\n    <li>Que el parche de Wire (buffers de 128 bytes) quedó aplicado y que la compilación usó esa copia.</li>\n    <li>Que el sketch descargado coincide con el SHA-256 esperado (commit fijado del repositorio).</li>\n    <li>Que el ATmega contesta con la firma <code>0x1e950f</code> y que el programador es ArduinoISP, no el bootloader del Arduino.</li>\n    <li>Que avrdude verificó la grabación y que releer toda la flash da exactamente el firmware compilado.</li>\n    <li>Que los fusibles no cambiaron al grabar.</li>\n  </ul>\n\n  <div class=\"card tbl\" style=\"margin-bottom:14px\">\n    <table>\n      <thead><tr><th>Opción</th><th>Para qué</th></tr></thead>\n      <tbody>\n        <tr><td class=\"m\">--puerto COM3</td><td>Fuerza el puerto serie si no detecta el Arduino (en Linux, <code>/dev/ttyACM0</code>).</td></tr>\n        <tr><td class=\"m\">--placa nano-old</td><td>Para un Nano clon con bootloader antiguo. También existen <code>uno</code> y <code>nano</code>; por defecto prueba cada una.</td></tr>\n        <tr><td class=\"m\">--solo-comprobar</td><td>No graba: compila y compara lo que hay en el chip con el firmware.</td></tr>\n        <tr><td class=\"m\">--fusibles-cristal</td><td>Paso extra para la J20 con cristal. Ver la sección siguiente.</td></tr>\n        <tr><td class=\"m\">-y</td><td>No espera la confirmación del cableado.</td></tr>\n      </tbody>\n    </table>\n  </div>\n\n  <div class=\"note warn\"><b>Si dice «hablando con el bootloader del Arduino»:</b> al abrir el puerto el Arduino se reinicia y su bootloader contesta primero. El programa no graba nada y pide un condensador electrolítico de 1 a 10 µF entre RESET (+) y GND (−) del Arduino, puesto después de cargar ArduinoISP. Si no lo tienes, avísame y buscamos otra forma.</div>\n  <div class=\"note info\"><b>Valor del electrolítico:</b> el habitual es 10 µF, pero sirve cualquiera de 1 a 10 µF (por ejemplo el de 1 µF de la J22): lo único que hace es impedir que la señal DTR del USB reinicie el Arduino. No uses el de 470 µF, que retrasaría unos 10 s el arranque del Arduino. Si con uno de 1 µF el programa sigue diciendo «bootloader», prueba con uno mayor, de 4,7 µF a 10 µF, o dos de 1 µF en paralelo.</div>\n  <div class=\"note info\"><b>Con el montaje completo:</b> el electrolítico de 1 a 10 µF del Arduino se pone solo cuando el programa lo pida (o después de cargar ArduinoISP), porque con él puesto no se puede subir ArduinoISP. Si ya está puesto al ejecutar el programa y ArduinoISP ya está cargado, lo detecta y no lo vuelve a subir.</div>\n  <div class=\"note info\"><b>Solo acepta ATmega328P</b> (firma <code>0x1e950f</code>). Con un 328 sin «P» (<code>0x1e9514</code>) usa los pasos manuales con <code>-F</code>.</div>\n  <div class=\"note info\"><b>Alcance de la prueba:</b> el programa se probó contra un ATmega simulado con avrdude real y el firmware se compiló con avr-gcc, pero la descarga de herramientas y la grabación con tu hardware se verán en tu primera ejecución. Todo queda registrado en <code>~/.macberrypi/logs</code> (en Windows, <code>%USERPROFILE%\\.macberrypi\\logs</code>). Comprueba el contenido del chip, no el comportamiento de la J20.</div>\n</section>\n\n<section class=\"block\" id=\"cristal\">\n  <h2>Cristal de 16 MHz: el paso extra en la J20</h2>\n  <div class=\"note info\"><b>Respuesta corta:</b> sí, hay un paso extra, una sola vez. Cuando el chip ya esté en la J20 con su cristal, cambias unos fusibles para que use ese cristal. El firmware no hay que volver a grabarlo.</div>\n\n  <h3>Por qué hace falta</h3>\n  <p class=\"sub\" style=\"margin-top:0\">Un ATmega328P sale de fábrica usando su oscilador interno de 8 MHz dividido entre 8: 1 MHz. Esa elección no está en el programa, sino en los <b>fusibles</b>, unos bits de configuración del chip separados de la flash. Grabar el firmware no los toca.</p>\n  <p class=\"sub\">El firmware de la J20 está compilado para 16 MHz, porque la placa lleva un cristal de 16 MHz. Con el reloj de fábrica el chip corre unas 16 veces más lento, y los tiempos del I2C por software que inicializa el CRT, del serial a 115200 baudios y de los retardos salen equivocados. Hay que cambiar la orden del chip de «usa tu reloj interno» a «usa el cristal externo».</p>\n\n  <h3>Por qué no se hace en la protoboard</h3>\n  <p class=\"sub\" style=\"margin-top:0\">Con el fusible de cristal puesto, el chip espera oscilaciones en los pines 9 y 10. Sin cristal no tiene reloj, no contesta por ISP y no puedes reprogramarlo; recuperarlo exige montar un cristal o inyectar una señal de reloj en el pin 9. Por eso el paso se hace donde el cristal ya existe.</p>\n\n  <div class=\"card tbl\" style=\"margin-bottom:14px\">\n    <table>\n      <thead><tr><th>Cuándo</th><th>Dónde</th><th>Qué haces</th><th>Reloj del chip</th></tr></thead>\n      <tbody>\n        <tr><td class=\"m\">1 · Ahora</td><td>Protoboard</td><td><code>instalar-macberrypi</code></td><td>Interno, 1 MHz (fusibles de fábrica)</td></tr>\n        <tr><td class=\"m\">2 · J20 armada</td><td>Conector J3 de la J20</td><td><code>instalar-macberrypi --fusibles-cristal</code></td><td>Cristal, 16 MHz</td></tr>\n        <tr><td class=\"m\">3 · Después</td><td>J20 con la Pi</td><td>Conectar y probar el CRT</td><td>Cristal, 16 MHz</td></tr>\n      </tbody>\n    </table>\n  </div>\n\n  <h3>Cómo hacer el paso 2</h3>\n  <ol class=\"pasos\">\n    <li>Con la J20 soldada (cristal y sus condensadores incluidos), desconéctala de la Pi, del Down Converter y del CRT.</li>\n    <li>Conecta el Arduino al header ISP <b>J3</b>: D10 → pin 5 (RESET), D11 → pin 4 (MOSI), D12 → pin 1 (MISO), D13 → pin 3 (SCK), 5 V → pin 2 y GND → pin 6. Es el pinout estándar de 6 pines; el visor 3D de la J20 confirma los pines 1, 2 y 5.</li>\n    <li>Alimenta la J20 solo con el 5 V del Arduino, o solo con su propia fuente (en ese caso no conectes el pin 2). Nunca las dos a la vez.</li>\n    <li>Ejecuta <code>instalar-macberrypi --fusibles-cristal</code> y escribe <code>CRISTAL</code> cuando lo pida.</li>\n    <li>El programa escribe <code>lfuse 0xFF · hfuse 0xD9 · efuse 0xFD</code>, los lee otra vez y los compara. Si responde, el cristal está oscilando. Si no responde, lo marca con ✗: revisa el cristal, sus dos condensadores y la soldadura.</li>\n  </ol>\n  <div class=\"note warn\"><b>No uses «Grabar secuencia de inicio» del IDE para esto.</b> Escribe <code>hfuse 0xDE</code>, pensado para el bootloader Optiboot: activa el arranque desde la zona de bootloader, que en la J20 está vacía. El instalador usa <code>0xD9</code>, que arranca desde el inicio de la flash.</div>\n  <div class=\"note info\"><b>Con el montaje completo, hazlo en la protoboard:</b> el cristal de 16 MHz con sus dos 22 pF ya está ahí, así que puedes ejecutar <code>instalar-macberrypi --fusibles-cristal</code> con el mismo cableado y sin pasar por J3. Los fusibles se guardan en el chip: al pasarlo después al zócalo de la J20 siguen igual y no hay que repetir el paso. Si algún día necesitas volver a grabar el firmware, el mismo comando <code>instalar-macberrypi</code> funciona mientras el cristal esté presente.</div>\n</section>\n\n<section class=\"block\">\n  <h2>Código para cargar</h2>\n  <p class=\"sub\">Hay dos sketches en juego: <b>ArduinoISP</b>, que va en el Arduino Uno y lo convierte en programador, y el <b>sketch del chip</b>, que viaja hacia el ATmega.</p>\n\n  <div class=\"note info\" data-only=\"full\"><b>1 · En el Arduino Uno:</b> no necesitas copiar nada. Abre <code>Archivo → Ejemplos → 11.ArduinoISP → ArduinoISP</code>, deja la placa en <code>Arduino Uno</code> y súbelo de forma normal (sin el condensador de 1 a 10 µF puesto).</div>\n  <div class=\"note info\" data-only=\"simple\"><b>1 · En el Arduino Uno:</b> no necesitas copiar nada. Abre <code>Archivo → Ejemplos → 11.ArduinoISP → ArduinoISP</code>, deja la placa en <code>Arduino Uno</code> y súbelo de forma normal.</div>\n  <div class=\"note info\" data-only=\"simple\"><b>2 · Primera prueba sin componentes:</b> abre <code>Archivo → Ejemplos → 01.Basics → Blink</code>, cambia <code>Herramientas → Programador</code> a <code>Arduino as ISP</code> y súbelo con <code>Sketch → Subir con programador</code>. El chip no tiene LED, así que no verás nada en él. Lo que importa es que el IDE termine con «avrdude done. Thank you.» y sin errores de verificación: eso confirma el cableado y la grabación.</div>\n\n  <div class=\"note info\" data-only=\"full\"><b>2 · Prueba sin LED:</b> abre <code>Archivo → Ejemplos → 01.Basics → Blink</code>, deja <code>Herramientas → Programador → Arduino as ISP</code> y súbelo con <code>Sketch → Subir con programador</code>. El chip no tiene LED, así que no verás nada en él: lo que importa es que el IDE termine con «avrdude done. Thank you.» y sin errores de verificación. Para comprobar que el chip quedó con el cristal de 16 MHz, ejecuta <code>instalar-macberrypi --solo-comprobar</code>: lee los fusibles y avisa si siguen en reloj interno.</div>\n\n  <div class=\"note info\"><b>3 · Firmware real de la J20:</b> cuando la prueba funcione, abre el sketch «iMac G3 IVAD» del repositorio <a href=\"https://github.com/qbancoffee/imac_g3_ivad_board_init\" target=\"_blank\" rel=\"noopener\">qbancoffee/imac_g3_ivad_board_init</a> en el IDE, compílalo con la placa <code>Arduino Uno</code> y súbelo igual, con <code>Subir con programador</code>.</div>\n  <div class=\"note warn\"><b>Antes de compilar, cambia la librería Wire.</b> Según la wiki del proyecto, el EDID debe salir en una sola transmisión I2C, así que el buffer pasa de 32 a 128 bytes: <code>BUFFER_LENGTH</code> en <code>Wire.h</code> y <code>TWI_BUFFER_LENGTH</code> en <code>utility/twi.h</code>, ambos dentro de la librería Wire del core AVR de Arduino. Sin ese cambio, el EDID no cabe en una transmisión.</div>\n\n  <div class=\"code\">\n    <div class=\"code-head\"><span>Opcional · diagnóstico con avrdude (terminal)</span><button class=\"copy\" type=\"button\" data-copy=\"c2\">Copiar</button></div>\n<pre id=\"c2\"># Leer la firma del chip (esperado: 0x1e950f). En Windows usa -P COM3\navrdude -c stk500v1 -P /dev/ttyACM0 -b 19200 -p m328p -v\n\n# Leer los fuses\navrdude -c stk500v1 -P /dev/ttyACM0 -b 19200 -p m328p \\\n  -U lfuse:r:-:h -U hfuse:r:-:h -U efuse:r:-:h</pre>\n  </div>\n\n  <div class=\"card tbl\" style=\"margin-bottom:14px\">\n    <table>\n      <thead><tr><th>Estado del chip</th><th>lfuse</th><th>hfuse</th><th>efuse</th></tr></thead>\n      <tbody>\n        <tr><td>De fábrica (oscilador interno, 1 MHz efectivo)</td><td class=\"m\">0x62</td><td class=\"m\">0xD9</td><td class=\"m\">0xFF</td></tr>\n        <tr><td>Cristal 16 MHz + bootloader Optiboot (lo que deja «Grabar secuencia de inicio»)</td><td class=\"m\">0xFF</td><td class=\"m\">0xDE</td><td class=\"m\">0xFD</td></tr>\n        <tr><td>Cristal 16 MHz sin bootloader (lo que aplica <code>--fusibles-cristal</code>)</td><td class=\"m\">0xFF</td><td class=\"m\">0xD9</td><td class=\"m\">0xFD</td></tr>\n      </tbody>\n    </table>\n  </div>\n  <div class=\"note warn\" data-only=\"simple\"><b>Sin cristal, no toques los fuses.</b> No uses «Grabar secuencia de inicio»: deja el chip esperando un cristal externo y, sin cristal, deja de responder por ISP. «Subir con programador» no modifica los fuses, así que es seguro. El chip seguirá con el reloj interno de fábrica (1 MHz efectivos), unas 16 veces más lento que lo que compiló el sketch. Es normal en esta etapa.</div>\n  <div class=\"note info\" data-only=\"simple\"><b>Después, en la J20:</b> la placa tiene un header ISP (J3). Cuando la tengas armada con su cristal de 16 MHz, tienes que grabar los fuses de cristal en la propia placa con el mismo Arduino as ISP conectado a J3. Mira la sección «Cristal de 16 MHz: el paso extra en la J20», más arriba.</div>\n  <div class=\"note warn\" data-only=\"full\"><b>Importante:</b> no grabes los fuses de cristal sin tener el cristal y los dos condensadores de 22 pF montados. El chip dejaría de responder por ISP y solo se recupera inyectando un reloj en XTAL1 (pin 9). Antes de grabar, confirma en el esquema de la J20 que el chip lleva cristal de 16 MHz.</div>\n</section>\n\n<section class=\"block\" id=\"sec-fallos\">\n  <h2>Si algo falla</h2>\n  <div class=\"card tbl\">\n    <table>\n      <thead><tr><th>Síntoma</th><th>Causa probable</th></tr></thead>\n      <tbody>\n        <tr data-only=\"full\"><td><code>not in sync: resp=0x00</code></td><td>ArduinoISP no está cargado, el puerto es otro, o el electrolítico estaba puesto al subir ArduinoISP.</td></tr>\n        <tr data-only=\"simple\"><td><code>not in sync: resp=0x00</code></td><td>ArduinoISP no está cargado, el puerto es otro, o el Arduino se reinicia al abrir el puerto. Reintenta; si persiste, agrega un electrolítico de 1 a 10 µF entre RESET (+) y GND (−) del Arduino, después de cargar ArduinoISP.</td></tr>\n        <tr><td>Firma <code>0x000000</code>, <code>0xffffff</code> o <code>0x0000ff</code></td><td>El chip no contesta, pero ArduinoISP sí. Revisa en este orden: (1) mide unos 5 V entre los pines 7 y 8, y si no hay, conecta 5V al pin 7 y GND al pin 8 sin pasar por los rieles (algunas protoboards de 830 puntos tienen los rieles cortados por la mitad); (2) D12 → <code>C22</code> (pin 18, MISO) y D13 → <code>C21</code> (pin 19, SCK), que son los más fáciles de cruzar; (3) D10 → <code>I12</code> (pin 1); (4) muesca a la izquierda y pin 1 en <code>F12</code>. Empuja cada Dupont hasta el fondo. Sigue la animación 3D en el modo «Diagnóstico», arriba.</td></tr>\n        <tr><td>El IDE muestra los puertos como «Unknown» (Windows)</td><td>Es normal en clones con CH340: el IDE no reconoce la placa. Desconecta el USB y mira qué COM desaparece, o busca «USB Serial Port» en el Administrador de dispositivos (COM1 es interno y los «vínculo Bluetooth» no son tuyos). Luego usa «Select other board and port…»: placa <code>Arduino Uno</code> y ese COM. Si el error es de sincronización, prueba <code>Arduino Nano</code> con <code>ATmega328P (Old Bootloader)</code>.</td></tr>\n        <tr><td>El instalador intenta subir ArduinoISP otra vez y falla</td><td>Con una versión anterior a la 1.0.1 y avrdude 8, no reconocía que ArduinoISP ya estaba cargado. Usa el script de esta guía (1.0.1). Si ya lo subiste desde el IDE y el electrolítico está puesto, el instalador lo detecta y no lo repite.</td></tr>\n        <tr><td>Firma <code>0x1e9514</code></td><td>Es un ATmega328 sin «P». Funciona igual; en avrdude agrega <code>-F</code>.</td></tr>\n        <tr data-only=\"full\"><td>Respondía y ya no responde</td><td>Se grabaron los fuses de cristal y falta el cristal, un 22 pF o el contacto en I20 y I21.</td></tr>\n        <tr data-only=\"simple\"><td>Respondía y ya no responde</td><td>Se usó «Grabar secuencia de inicio» sin cristal. Para recuperarlo, monta un cristal de 16 MHz con dos 22 pF entre los pines 9 y 10, o inyecta una señal de reloj en el pin 9.</td></tr>\n        <tr><td>El instalador dice «hablando con el bootloader del Arduino»</td><td>El Arduino se reinició al abrir el puerto. Pon el electrolítico de 1 a 10 µF entre RESET (+) y GND (−) del Arduino y repite. No se grabó nada.</td></tr>\n        <tr><td>El instalador dice «No tienes permiso» (Linux)</td><td>Añade tu usuario al grupo del puerto serie: <code>sudo usermod -aG dialout $USER</code> y vuelve a iniciar sesión.</td></tr>\n        <tr><td><code>verification error</code> al grabar</td><td>Contacto flojo en la protoboard. Revisa que cada Dupont asiente bien, que el chip esté a fondo y repite la grabación.</td></tr>\n        <tr data-only=\"full\"><td><code>--solo-comprobar</code> indica fusibles de fábrica (reloj interno)</td><td>El chip sigue con el reloj interno. Ejecuta «Grabar secuencia de inicio» con el cristal montado.</td></tr>\n        <tr><td>El Arduino se calienta o el USB se corta</td><td>Cortocircuito entre riel + y riel −. Desconecta el USB y revisa que ningún cable toque el lado equivocado.</td></tr>\n      </tbody>\n    </table>\n  </div>\n</section>\n\n<section class=\"block\" id=\"orientacion\">\n  <h2>Orientación de componentes en 3D</h2>\n  <p class=\"sub\">Para cuando lleguen los PCB. Cada modelo se genera desde el archivo KiCad de la placa: las posiciones y los sentidos son los reales. La J20 se muestra como en su render: bornera J1 arriba, borde curvo con el header J2 a la derecha y DB15 abajo.</p>\n  <div class=\"note warn\"><b>Verifica en la placa física:</b> esto se dedujo de los archivos del repo. Antes de soldar, confirma los sentidos de C3, D1, D2, J2 y J4 con la serigrafía, que marca los pads cuadrados y las «K». Los modelos de los componentes son aproximados.</div>\n  <div class=\"boardbar\">\n    <button class=\"mode\" data-board=\"j20\" type=\"button\" aria-pressed=\"true\"><b>J20</b><span>Adaptador de video</span></button>\n    <button class=\"mode\" data-board=\"j22\" type=\"button\" aria-pressed=\"false\"><b>J22</b><span>Audio, botón y LEDs</span></button>\n    <button class=\"mode\" data-board=\"dc\" type=\"button\" aria-pressed=\"false\"><b>Down Converter</b><span>Fuente de voltajes</span></button>\n  </div>\n  <div class=\"stage\">\n    <section class=\"viewer-col\" aria-label=\"Modelo 3D de la placa\">\n      <div class=\"viewer\" id=\"obViewer\">\n        <canvas id=\"obGl\" aria-label=\"Modelo 3D de la placa seleccionada con sus componentes\"></canvas>\n        <div id=\"obLabels\"></div>\n        <div class=\"v-top\">\n          <span class=\"pill\" id=\"obStep\">Paso 1</span>\n          <span class=\"btns\">\n            <button class=\"btn\" id=\"obAll\" aria-pressed=\"false\" type=\"button\">Ver todo</button>\n            <button class=\"btn\" id=\"obTop\" type=\"button\">Arriba</button>\n            <button class=\"btn\" id=\"obBottom\" type=\"button\">Abajo</button>\n          </span>\n        </div>\n        <div class=\"v-bar\">\n          <button class=\"btn nav\" id=\"obPrev\" type=\"button\" aria-label=\"Paso anterior\">‹</button>\n          <div class=\"v-title\" id=\"obTitle\"></div>\n          <button class=\"btn nav\" id=\"obNext\" type=\"button\" aria-label=\"Paso siguiente\">›</button>\n        </div>\n      </div>\n      <p class=\"hint\">Arrastra para girar · rueda o pellizco para acercar · «Abajo» muestra la cara inferior, donde van J2 (J20) y J1 (J22).</p>\n    </section>\n    <section class=\"steps-col\" aria-label=\"Componentes\">\n      <ol class=\"steps\" id=\"obSteps\"></ol>\n    </section>\n  </div>\n  <h3>Resumen en tabla</h3>\n  <div data-board-tbl=\"j20\"><div class=\"card tbl\"><table><thead><tr><th>Componente</th><th>Orientación</th></tr></thead><tbody><tr><td class=\"m\">U1 · ATmega328P</td><td>Pin 1 (pad cuadrado) en el extremo derecho de la fila superior, la del lado de J1. La <b>muesca apunta hacia el borde curvo</b> (J2). Usa zócalo.</td></tr><tr><td class=\"m\">U2 · LCC110</td><td>Misma orientación que U1: pin 1 (cuadrado) a la derecha, <b>muesca hacia el borde curvo</b>.</td></tr><tr><td class=\"m\">D1, D2 · Schottky</td><td><b>Cátodo (franja, pad cuadrado, «K») hacia la izquierda</b>, hacia el interior de la placa. El ánodo queda hacia el borde del header J2.</td></tr><tr><td class=\"m\">C3 · 470 µF</td><td><b>«+» (pata larga, pad cuadrado) hacia arriba</b>, del lado de U2. El «−» (franja en el cuerpo) queda hacia el DB15.</td></tr><tr><td class=\"m\">J1 · bornera de 6</td><td>Entrada de cables por el borde superior, tornillos hacia arriba. Pin 1 = BOTON ENC. (cuadrado, derecha). De derecha a izquierda: BOTON ENC., SENSE, −10V, PROT, DCO, LED ENC..</td></tr><tr><td class=\"m\">J2 · header 2×10</td><td>Va en la <b>cara inferior</b>. Pin 1 (cuadrado) = SDA, en el extremo cercano al DB15. Fila del pin 1: SDA, GND, DCO, PROT, H-SYNC, V-SYNC, BLUE, GREEN, RED, LINE SENSE.</td></tr><tr><td class=\"m\">J3 · ISP 2×3</td><td>Pin 1 (cuadrado) = MISO. Pines 1–6: MISO, 5V, SCK, MOSI, RESET, GND. Sin llave: guíate por la serigrafía.</td></tr><tr><td class=\"m\">J5 · 2×3</td><td>Pin 1 (cuadrado) = VGA SDA. Pines 1–6: VGA SDA, VGA SCL, SERIAL RX, PB0, SERIAL TX, PB1. No tiene GND.</td></tr><tr><td class=\"m\">J4 · DB15 HD hembra</td><td>Cara superior, con la boca saliendo por el borde curvo inferior (zona «VGA»). Solo encaja de una forma.</td></tr><tr><td class=\"m\">Sin polaridad</td><td>R1–R3 (10 k), R4 (220 Ω), C1/C2 (22 pF), Y1 (cristal HC49-U de pie) y los solder jumpers JP1–JP3.</td></tr></tbody></table></div></div>\n  <div data-board-tbl=\"j22\" hidden><div class=\"card tbl\"><table><thead><tr><th>Componente</th><th>Orientación</th></tr></thead><tbody><tr><td class=\"m\">J2 · bornera de 10</td><td>Entrada de cables por el borde inferior, tornillos hacia arriba. Pin 1 (cuadrado) = +AC, a la izquierda. Izquierda a derecha: +AC, −AC, LED VERDE, BOTON ENC., LED AMBAR, GND, −L, +L, −R, +R.</td></tr><tr><td class=\"m\">J3 · jack 3,5 mm (micrófono)</td><td>Pegado al borde derecho, con la boca hacia el borde inferior. Solo encaja de una forma.</td></tr><tr><td class=\"m\">J1 · header 2×13</td><td>Va en la <b>cara inferior</b>. Pin 1 (cuadrado) en el extremo derecho, fila inferior vista desde arriba.</td></tr><tr><td class=\"m\">J4 · 2×3</td><td>Pin 1 (cuadrado) arriba a la izquierda. Pines 1–6: H2 RIGHT, H2 LEFT, H2 SENSE, H1 SENSE, H1 RIGHT, H1 LEFT.</td></tr><tr><td class=\"m\">C1 · 1 µF</td><td><b>«+» (pata larga, pad cuadrado) hacia abajo</b>, del lado del terminal J2.</td></tr><tr><td class=\"m\">Sin polaridad</td><td>R1, R2 (220 Ω), R3 (2,2 k). JP1–JP3 son solder jumpers en la cara inferior: JP2 tiene 3 pads con el central común, y JP3 es solo de prueba (no lo sueldes en uso normal).</td></tr></tbody></table></div></div>\n  <div data-board-tbl=\"dc\" hidden><div class=\"card tbl\"><table><thead><tr><th>Componente</th><th>Orientación</th></tr></thead><tbody><tr><td class=\"m\">J1 · bornera de 10</td><td>Entrada de cables por el borde superior, tornillos hacia arriba. Pin 1 (cuadrado) = GND, a la derecha. Derecha a izquierda: GND, +12V, +5V, +3.3V, +8V STNBY/+12V ON, +15V STNBY/+24 ON.</td></tr><tr><td class=\"m\">J2 · bornera de 4</td><td>Misma orientación que J1. Pin 1 (cuadrado) = DCO, a la derecha. Derecha a izquierda: DCO, PT, −AC, +AC.</td></tr><tr><td class=\"m\">J7 · Molex Micro-Fit 2×12</td><td>Ángulo recto: el cuerpo se extiende hacia el borde inferior y la <b>boca de acoplamiento mira hacia abajo</b>. Pin 1 en el extremo derecho. Compra la serie 43045; algunos listados genéricos traen 43020.</td></tr><tr><td class=\"m\">M1 · ventilador 1×4</td><td>Pin 1 (cuadrado) arriba. El cable entra desde el borde derecho; en la foto instalada, el cable negro (GND) va arriba.</td></tr><tr><td class=\"m\">JP1 · 3 pads</td><td>El pad central va al ventilador. Suelda el lado <b>izquierdo</b> para 5 V o el <b>derecho</b> para 12 V.</td></tr><tr><td class=\"m\">TP1, TP2</td><td>Puntos de prueba, sin orientación.</td></tr></tbody></table></div></div>\n  <p class=\"sub\" style=\"margin-top:10px\">Orden de montaje sugerido: primero lo bajo (resistencias, diodos, zócalos), luego condensadores y cristal, y al final headers, borneras y conectores grandes. La J22 sigue el PCB Rev 2 del repo; el render del repo es Rev 1, donde J1 iba en la cara superior.</p>\n</section>\n</div>\n\n\n\n\n\n",run:function(document,window,requestAnimationFrame,getComputedStyle,localStorage,VIEW,BOARDS_DATA,root){
{

/* ===== Escena 3D: unidades = pasos de 2,54 mm. Eje x = columnas, z = filas (frente +z). ===== */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const canvas = document.getElementById('gl');
const viewerEl = document.getElementById('viewer');
const labelsEl = document.getElementById('labels');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputEncoding = THREE.sRGBEncoding;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 500);
const controls = new THREE.OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 10;
controls.maxDistance = 130;
controls.maxPolarAngle = Math.PI * 0.495;

scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9690, 1.0));
const sun = new THREE.DirectionalLight(0xffffff, 0.9);
sun.position.set(-20, 50, 30);
scene.add(sun);
const fill = new THREE.DirectionalLight(0xbcd7ff, 0.25);
fill.position.set(30, 20, -20);
scene.add(fill);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 1 }));
ground.rotation.x = -Math.PI / 2;
ground.position.y = -1.3;
scene.add(ground);

function applyTheme() {
  scene.background = new THREE.Color(cssv('--scene-bg') || '#dce5e1');
  ground.material.color.set(cssv('--ground') || '#cbd6d1').convertSRGBToLinear();
}
applyTheme();
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ---------- helpers ---------- */
function mat(c, o = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: o.r ?? 0.6, metalness: o.m ?? 0 });
  m.color = new THREE.Color(c).convertSRGBToLinear();
  m.emissive = new THREE.Color(c).convertSRGBToLinear();
  m.emissiveIntensity = 0;
  if (o.op) { m.transparent = true; m.opacity = o.op; }
  return m;
}
const box = (w, h, d, c, o) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, o));
const cyl = (rt, rb, h, c, o, seg = 18) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(c, o));
function rod(a, b, r, c, o) {
  const dir = b.clone().sub(a), len = dir.length();
  const m = cyl(r, r, len, c, o, 8);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
  return m;
}
function tube(pts, r, c) {
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.25);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(30, pts.length * 14), r, 8, false), mat(c, { r: 0.5 }));
}
function textTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 8;
  return t;
}

/* registro: cada objeto pertenece a un paso */
const items = [];
function reg(obj, step, ss) { obj.userData.step = step; obj.userData.ss = ss === undefined ? -1 : ss; scene.add(obj); items.push(obj); return obj; }
const tags = [];
function tag(text, pos, step, color = '#1d2a25', dark = false, ss) {
  const el = document.createElement('div');
  el.className = 'tag' + (dark ? ' dk' : '');
  el.style.setProperty('--c', color);
  el.textContent = text;
  labelsEl.appendChild(el);
  if (ss === undefined) ss = step === 1 ? 1 : step === 2 ? (/^(7|8|20|22) ·/.test(text) ? 2 : -1) : step === 6 ? 3 : step === 7 ? 4 : -1;
  tags.push({ el, pos, step, ss, dg: [] });
}
function tagD(k, text, pos, color, dark) { tag(text, pos, -1, color, dark, -1); tags[tags.length - 1].dg = [].concat(k); }
const mk = (o, props) => Object.assign(o.userData, props);

/* ---------- geometría de la protoboard ---------- */
// Letras como en la protoboard real: A–E arriba (lado lejano, z negativo), F–J abajo (lado cercano, donde está el Arduino).
const rowZ = { j: 5.5, i: 4.5, h: 3.5, g: 2.5, f: 1.5, e: -1.5, d: -2.5, c: -3.5, b: -4.5, a: -5.5 };
const hole = (c, r) => V(c - 32, 0, rowZ[r]);
const railX = (g, k) => -29 + g * 6 + k;
// Riel de abajo (lado cercano): + es la fila pegada a la J y − la de afuera. La placa se desplaza 2 columnas (ver board.position.x).
const BOARD_DX = -2;
const plusRail = x => V(x + BOARD_DX, 0, 8);
const minusRail = x => V(x + BOARD_DX, 0, 9);

function boardTexture() {
  const P = 24, W = 65 * P, H = 22 * P;
  return textTex(W, H, (g) => {
    const X = x => (x + 32.5) * P, Z = z => (z + 11) * P;
    g.fillStyle = '#ece9df'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#d5d1c4'; g.fillRect(0, Z(-0.85), W, 1.7 * P);
    // líneas de riel
    [[7.25, '#d93a2f'], [9.75, '#2f6fe0'], [-9.75, '#d93a2f'], [-7.25, '#2f6fe0']].forEach(([z, c]) => {
      g.fillStyle = c; g.fillRect(X(-30.2), Z(z) - 1.5, 60.4 * P, 3);
    });
    // agujeros
    g.fillStyle = '#2c2b27';
    const hole = (x, z) => g.fillRect(X(x) - 5, Z(z) - 5, 10, 10);
    for (let c = 1; c <= 63; c++) for (const r in rowZ) hole(c - 32, rowZ[r]);
    for (let gi = 0; gi < 10; gi++) for (let k = 0; k < 5; k++) {
      const x = railX(gi, k);
      hole(x, 9); hole(x, 8); hole(x, -9); hole(x, -8);
    }
    // numeración y letras
    g.fillStyle = '#5b5a52'; g.font = '600 12px "IBM Plex Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    // la protoboard numera desde 0 en la segunda columna: número impreso = columna física − 2
    for (let c = 2; c <= 63; c++) if ((c - 2) % 5 === 0) {
      g.fillText(String(c - 2), X(c - 32), Z(6.65)); g.fillText(String(c - 2), X(c - 32), Z(-6.65));
    }
    g.textAlign = 'right';
    for (const r in rowZ) g.fillText(r.toUpperCase(), X(-31.7), Z(rowZ[r]));
    g.textAlign = 'center';
    g.fillStyle = '#d93a2f'; g.font = '700 16px sans-serif';
    [8, -9].forEach(z => g.fillText('+', X(-31.1), Z(z)));
    g.fillStyle = '#2f6fe0';
    [9, -8].forEach(z => g.fillText('−', X(-31.1), Z(z)));
  });
}
const boardMats = [
  mat(0xe4e1d6, { r: 0.7 }), mat(0xe4e1d6, { r: 0.7 }),
  new THREE.MeshStandardMaterial({ map: boardTexture(), roughness: 0.7 }),
  mat(0xcfcbbd, { r: 0.8 }), mat(0xe4e1d6, { r: 0.7 }), mat(0xe4e1d6, { r: 0.7 })
];
const board = new THREE.Mesh(new THREE.BoxGeometry(65, 1.3, 22), boardMats);
board.position.y = -0.65;
board.position.x = BOARD_DX;
scene.add(board);

/* ---------- ATmega328P-PU (DIP-28) ---------- */
function pinPos(n) { return n <= 14 ? hole(12 + n - 1, 'f') : hole(12 + (28 - n), 'e'); }
function makeChip() {
  const g = new THREE.Group();
  const cx = -13.5;
  const body = box(13.6, 1.5, 2.7, 0x1d1e22, { r: 0.45 });
  body.position.set(cx, 0.6 + 0.75, 0);
  g.add(body);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(11, 2.2), new THREE.MeshBasicMaterial({
    transparent: true,
    map: textTex(880, 176, (c, w, h) => {
      c.clearRect(0, 0, w, h); c.fillStyle = '#c9ccd3';
      c.font = '600 54px "IBM Plex Mono", monospace'; c.textBaseline = 'middle';
      c.fillText('ATMEGA328P-PU', 40, 56); c.font = '400 40px "IBM Plex Mono", monospace'; c.fillText('1G2 · 16MHz · 5V', 40, 124);
    })
  }));
  top.rotation.x = -Math.PI / 2; top.position.set(cx + 0.4, 2.12, 0); g.add(top);
  const notch = cyl(0.5, 0.5, 0.06, 0x35363c, { r: 0.7 }, 24);
  notch.position.set(cx - 6.8, 2.11, 0); g.add(notch);
  const dot = cyl(0.2, 0.2, 0.06, 0xf2f2f2, { r: 0.5 }, 16);
  dot.position.set(cx - 6.1, 2.11, 0.85); g.add(dot);
  for (let n = 1; n <= 28; n++) {
    const p = pinPos(n), s = n <= 14 ? 1 : -1;
    const leg = box(0.34, 1.7, 0.12, 0xc4c8cf, { m: 0.85, r: 0.3 });
    leg.position.set(p.x, 0.35, s * 1.5); g.add(leg);
    const flange = box(0.34, 0.12, 0.3, 0xc4c8cf, { m: 0.85, r: 0.3 });
    flange.position.set(p.x, 1.1, s * 1.36); g.add(flange);
  }
  return g;
}
mk(reg(makeChip(), 1, 1), { hl: 'chip' });

/* ---------- Arduino Uno (local x a la derecha, z hacia el borde inferior) ---------- */
const unoOrigin = V(-30, -1.2, 13.5);
const unoLocal = (lx, lz, y = 0) => V(unoOrigin.x + lx, unoOrigin.y + y, unoOrigin.z + lz);
function makeUno() {
  const g = new THREE.Group();
  const tex = textTex(1080, 840, (c, w, h) => {
    c.fillStyle = '#1e57a8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#17448a'; c.fillRect(0, 0, w, 10); c.fillRect(0, h - 10, w, 10);
    c.fillStyle = '#e8f6f7'; c.font = '700 64px Archivo, sans-serif'; c.textBaseline = 'middle';
    c.font = '700 90px Archivo, sans-serif'; c.fillText('UNO', 330, 410);
    c.font = '500 22px "IBM Plex Mono", monospace'; c.fillStyle = '#bfe3e7';
    c.fillText('DIGITAL (PWM~)', 400, 66); c.fillText('POWER', 440, 780);
    // rótulos de la placa (los de tu Uno clon): en el header POWER el primer pin rotulado «5V» es IOREF
    c.fillStyle = '#eef4ff'; c.font = '600 15px "IBM Plex Mono", monospace'; c.textAlign = 'center';
    ['SCL', 'SDA', 'AREF', 'GND', '13', '12', '11', '10', '9', '8'].forEach((t, i) => c.fillText(t, (6.2 + i) * 40, 3.0 * 40));
    ['7', '6', '5', '4', '3', '2', '1', '0'].forEach((t, i) => c.fillText(t, (17.8 + i) * 40, 3.0 * 40));
    ['', '5V', 'RES', '3.3V', '5V', 'GND', 'GND', 'VIN'].forEach((t, i) => c.fillText(t, (10.6 + i) * 40, 18.3 * 40));
    ['A0', 'A1', 'A2', 'A3', 'A4', 'A5'].forEach((t, i) => c.fillText(t, (19.6 + i) * 40, 18.3 * 40));
    c.textAlign = 'left';
  });
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(27, 0.6, 21), [mat(0x143f7f), mat(0x143f7f), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), mat(0x143f7f), mat(0x143f7f), mat(0x143f7f)]);
  pcb.position.set(13.5, 0.3, 10.5); g.add(pcb);
  const usb = box(5.6, 4.2, 5.0, 0xb7bcc4, { m: 0.8, r: 0.35 }); usb.position.set(0.8, 2.4, 5.4); g.add(usb);
  const jack = box(5.4, 4.2, 5.6, 0x1b1c1f, { r: 0.6 }); jack.position.set(1.0, 2.4, 16.5); g.add(jack);
  const mcu = box(2.9, 0.9, 2.9, 0x1d1e22, { r: 0.5 }); mcu.position.set(16.8, 1.05, 10.3); g.add(mcu);   // ATmega328P en TQFP-32
  const ch340 = box(4.2, 0.9, 2.4, 0x1d1e22, { r: 0.5 }); ch340.position.set(6.4, 1.05, 9.0); g.add(ch340);   // CH340 (USB-serie)
  const xtal12 = box(5.2, 1.1, 2.0, 0xc2c6cc, { m: 0.8 }); xtal12.position.set(7.2, 1.15, 5.4); g.add(xtal12);
  const icsp = box(2.6, 1.6, 3.8, 0x161616, { r: 0.7 }); icsp.position.set(25.9, 1.4, 9.3); g.add(icsp);
  const btn = box(1.6, 1.0, 1.6, 0xd8d8d8, { m: 0.4 }); btn.position.set(2.6, 1.1, 1.8); g.add(btn);
  const xtal = box(2.6, 1.1, 4.4, 0xc2c6cc, { m: 0.8 }); xtal.position.set(21.3, 1.15, 9.4); g.add(xtal);
  // headers hembra
  const hdr = (x0, n, z) => { for (let i = 0; i < n; i++) { const s = box(0.95, 1.1, 0.95, 0x161616, { r: 0.7 }); s.position.set(x0 + i, 1.15, z); g.add(s); } };
  hdr(6.2, 10, 0.9);      // SCL SDA AREF GND D13 D12 D11 D10 D9 D8
  hdr(17.8, 8, 0.9);      // D7 … D0
  hdr(10.6, 8, 20.1);     // POWER: NC IOREF RESET 3V3 5V GND GND VIN
  hdr(19.6, 6, 20.1);     // A0 … A5
  g.position.copy(unoOrigin);
  return g;
}
const uno = reg(makeUno(), 0, 0);
// posiciones de sockets (mundo)
const U = {
  GND: unoLocal(9.2, 0.9, 1.7), D13: unoLocal(10.2, 0.9, 1.7), D12: unoLocal(11.2, 0.9, 1.7),
  D11: unoLocal(12.2, 0.9, 1.7), D10: unoLocal(13.2, 0.9, 1.7),
  RESET: unoLocal(12.6, 20.1, 1.7), V5: unoLocal(14.6, 20.1, 1.7), GND2: unoLocal(15.6, 20.1, 1.7)
};
/* ===== Cables y componentes ===== */
const WC = { red: 0xd93a2f, black: 0x1b1d1c, yellow: 0xe6b21a, blue: 0x2f6fe0, green: 0x2fa84f, orange: 0xef7d22 };
const HEX = { red: '#d93a2f', black: '#1b1d1c', yellow: '#e6b21a', blue: '#2f6fe0', green: '#2fa84f', orange: '#ef7d22', ink: '#25332d', part: '#4b5a54' };

function jumper(a, b, color, step, h = 2.2, via, ss) {
  const g = new THREE.Group();
  const m = a.clone().add(b).multiplyScalar(0.5);
  const up = (p, y) => V(p.x, y, p.z);
  const pts = [up(a, -0.2), up(a, 0.9), ...(via || [V(m.x, h, m.z)]), up(b, 0.9), up(b, -0.2)];
  g.add(tube(pts, 0.17, WC[color]));
  return reg(g, step, ss);
}
function dupont(a, b, color, step, h = 5, via, ss) {
  const g = new THREE.Group(), tops = [];
  [a, b].forEach(p => {
    const hs = box(0.95, 2.2, 0.95, 0x151515, { r: 0.7 }); hs.position.set(p.x, p.y + 1.5, p.z); g.add(hs);
    const pin = box(0.28, 1.0, 0.28, 0xcfd3d8, { m: 0.9, r: 0.3 }); pin.position.set(p.x, p.y - 0.1, p.z); g.add(pin);
    tops.push(V(p.x, p.y + 2.6, p.z));
  });
  const m = tops[0].clone().add(tops[1]).multiplyScalar(0.5);
  const pts = [tops[0], tops[0].clone().add(V(0, 1.3, 0)), ...(via || [V(m.x, h, m.z)]), tops[1].clone().add(V(0, 1.3, 0)), tops[1]];
  g.add(tube(pts, 0.3, WC[color]));
  return reg(g, step, ss);
}
function axial(a, b, bands, step, hgt = 1.1) {
  const g = new THREE.Group();
  const dir = b.clone().sub(a), len = dir.length(), n = dir.clone().normalize();
  const L = Math.min(2.6, len - 0.7), mid = a.clone().add(b).multiplyScalar(0.5);
  const body = new THREE.Group();
  body.add(cyl(0.38, 0.38, L, 0xd9b777, { r: 0.7 }, 20));
  bands.forEach((c, i) => { const bd = cyl(0.4, 0.4, 0.17, c, { r: 0.6 }, 20); bd.position.y = -L * 0.32 + i * L * 0.2 + (i === 3 ? 0.18 : 0); body.add(bd); });
  body.position.set(mid.x, hgt, mid.z);
  body.quaternion.setFromUnitVectors(V(0, 1, 0), n);
  g.add(body);
  const e1 = mid.clone().sub(n.clone().multiplyScalar(L / 2)), e2 = mid.clone().add(n.clone().multiplyScalar(L / 2));
  [[a, e1], [b, e2]].forEach(([h0, e]) => {
    g.add(rod(V(h0.x, -0.3, h0.z), V(h0.x, hgt, h0.z), 0.07, 0xc4c8cf, { m: 0.85 }));
    g.add(rod(V(h0.x, hgt, h0.z), V(e.x, hgt, e.z), 0.07, 0xc4c8cf, { m: 0.85 }));
  });
  return reg(g, step);
}
function disc(a, b, color, step, h = 1.5, r = 0.5) {
  const g = new THREE.Group();
  const mid = a.clone().add(b).multiplyScalar(0.5), d = b.clone().sub(a).normalize();
  const axis = V(-d.z, 0, d.x).normalize();
  const body = cyl(r, r, 0.38, color, { r: 0.55 }, 24);
  body.quaternion.setFromUnitVectors(V(0, 1, 0), axis);
  body.position.set(mid.x, h, mid.z); g.add(body);
  [a, b].forEach(p => {
    const t = V(p.x + (mid.x - p.x) * 0.55, h - r * 0.7, p.z + (mid.z - p.z) * 0.55);
    g.add(rod(V(p.x, -0.3, p.z), t, 0.07, 0xc4c8cf, { m: 0.85 }));
  });
  return reg(g, step);
}
function crystal(a, b, step) {
  const g = new THREE.Group(), mid = a.clone().add(b).multiplyScalar(0.5);
  const body = box(1.9, 3.1, 1.2, 0xc9ccd2, { m: 0.8, r: 0.3 }); body.position.set(mid.x, 0.95 + 1.55, mid.z); g.add(body);
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.9), new THREE.MeshBasicMaterial({
    transparent: true, map: textTex(256, 128, (c, w, h) => { c.fillStyle = '#2a2d33'; c.font = '600 54px "IBM Plex Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('16.000', w / 2, h / 2); })
  }));
  lab.position.set(mid.x, 2.9, mid.z + 0.62); g.add(lab);
  [a, b].forEach(p => g.add(rod(V(p.x, -0.3, p.z), V(mid.x + (p.x - mid.x) * 0.3, 0.95, mid.z), 0.07, 0xc4c8cf, { m: 0.85 })));
  return reg(g, step);
}
function led(a, b, step) {
  const g = new THREE.Group(), mid = a.clone().add(b).multiplyScalar(0.5);
  const body = cyl(0.95, 0.95, 1.6, 0xff3b3b, { r: 0.25, op: 0.9 }, 24); body.position.set(mid.x, 1.7, mid.z); g.add(body);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.95, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xff3b3b, { r: 0.25, op: 0.9 }));
  dome.position.set(mid.x, 2.5, mid.z); g.add(dome);
  const rim = cyl(1.12, 1.12, 0.18, 0xff3b3b, { r: 0.3 }, 24); rim.position.set(mid.x, 0.95, mid.z); g.add(rim);
  [a, b].forEach(p => g.add(rod(V(p.x, -0.3, p.z), V(p.x, 1.0, p.z), 0.07, 0xc4c8cf, { m: 0.85 })));
  return reg(g, step);
}

/* ---------- Paso 2: alimentación del chip ---------- */
mk(jumper(hole(18, 'j'), plusRail(railX(2, 3)), 'red', 2, 1.8), { nodg: [1] });
mk(jumper(hole(19, 'j'), minusRail(railX(2, 4)), 'black', 2, 1.8), { nodg: [1] });
jumper(hole(20, 'd'), hole(18, 'h'), 'red', 2, 3.4, undefined, 2);
jumper(hole(18, 'd'), hole(19, 'i'), 'black', 2, 4.4, undefined, 2);

/* ---------- Paso 3: pull-up de RESET ---------- */
axial(hole(12, 'j'), plusRail(railX(1, 3)), [0x7a4a21, 0x111111, 0xe07a1a, 0xc9a227], 3);

/* ---------- Paso 4: cristal y 22 pF ---------- */
crystal(hole(20, 'i'), hole(21, 'i'), 4);
disc(hole(20, 'g'), hole(19, 'g'), 0xe0a96d, 4, 1.4, 0.45);
disc(hole(21, 'h'), hole(19, 'h'), 0xe0a96d, 4, 1.4, 0.45);

/* ---------- Paso 5: alimentación desde el Arduino ---------- */
mk(dupont(U.V5, plusRail(railX(3, 2)), 'red', 5, 7), { nodg: [1] });
mk(dupont(U.GND2, minusRail(railX(3, 3)), 'black', 5, 6.2), { nodg: [1] });
/* Montaje simple: 5V y GND directo a los pines 7 y 8, sin rieles */
mk(dupont(U.V5, hole(18, 'j'), 'red', -1, 7, undefined, 2), { dg: [1], hl: 'v5' });
mk(dupont(U.GND2, hole(19, 'j'), 'black', -1, 6.2, undefined, 2), { dg: [1], hl: 'gnd' });

/* ---------- Paso 6: señales SPI ---------- */
mk(dupont(U.D10, hole(12, 'i'), 'yellow', 6, 3.4, undefined, 3), { hl: 'd10' });
mk(dupont(U.D11, hole(23, 'c'), 'blue', 6, 6.2, [V(-13.6, 6.2, 7.5), V(-11, 6.2, 0)], 3), { hl: 'd11' });
mk(dupont(U.D12, hole(22, 'c'), 'green', 6, 5.4, [V(-14.6, 5.4, 7.5), V(-12, 5.4, 0)], 3), { hl: 'd12' });
mk(dupont(U.D13, hole(21, 'c'), 'orange', 6, 4.6, [V(-15.6, 4.6, 7.5), V(-13, 4.6, 0)], 3), { hl: 'd13' });

/* ---------- Paso 7: cable USB ---------- */
(function () {
  const g = new THREE.Group();
  const plug = box(2.6, 1.7, 2.1, 0x1b1c1f, { r: 0.6 }); plug.position.set(-32.1, 1.2, 18.9); g.add(plug);
  g.add(tube([V(-33.4, 1.2, 18.9), V(-37, 1.0, 18.9), V(-42, 0.2, 22), V(-50, -0.6, 22)], 0.38, 0x1b1c1f));
  reg(g, 7, 4);
})();

/* ---------- Paso 8: electrolítico 10 µF en el Arduino ---------- */
(function () {
  const g = new THREE.Group();
  const body = cyl(0.78, 0.78, 2.6, 0x2a4fa8, { r: 0.5 }, 24); body.position.set(-15.4, 2.3, 35.6); g.add(body);
  const stripe = box(0.18, 2.5, 0.9, 0xf2f2f2, { r: 0.6 }); stripe.position.set(-14.6, 2.3, 35.6); g.add(stripe);
  const R = U.RESET, G = U.GND3 || unoLocal(16.6, 20.1, 1.7);
  [[R, V(-16.1, 1.5, 35.2)], [G, V(-14.7, 1.5, 35.2)]].forEach(([s, e]) => {
    g.add(rod(V(s.x, 0.2, s.z), V(s.x, 1.5, s.z), 0.08, 0xc4c8cf, { m: 0.85 }));
    g.add(rod(V(s.x, 1.5, s.z), e, 0.08, 0xc4c8cf, { m: 0.85 }));
  });
  reg(g, 8);
})();

/* ---------- Diagnóstico: sondas del multímetro en los pines 7 y 8 ---------- */
(function () {
  const g = new THREE.Group();
  [[7, 0xd93a2f, -1], [8, 0x1b1d1c, 1]].forEach(([n, c, d]) => {
    const tip = pinPos(n).clone().add(V(0, 1.4, 0.4));
    const top = tip.clone().add(V(2.6 * d, 9, 6));
    g.add(rod(tip, top, 0.13, 0xc4c8cf, { m: 0.85 }));
    g.add(rod(tip.clone().lerp(top, 0.3), top, 0.55, c, { r: 0.5 }));
    g.add(tube([top, top.clone().add(V(1.2 * d, 3, 2)), top.clone().add(V(4 * d, 6, 9))], 0.12, c));
  });
  mk(reg(g, -1, -1), { dg: [0] });
})();

/* ---------- Etiquetas ---------- */
const above = (p, dy = 3.2, dz = 0) => V(p.x, p.y + dy, p.z + dz);
const pinTag = (n, text, step, color, dy = 3.0) => tag(text, above(pinPos(n), dy, n <= 14 ? 1.6 : -1.6), step, color);
tag('ATmega328P-PU', V(-13.5, 4.4, 0), 1, HEX.ink);
tag('Muesca', V(-21.6, 3.3, 0), 1, HEX.part);
pinTag(1, 'Pin 1 · F12', 1, HEX.ink, 2.4);
pinTag(14, 'Pin 14', 1, HEX.part, 2.4);
pinTag(15, 'Pin 15', 1, HEX.part, 2.4);
pinTag(28, 'Pin 28', 1, HEX.part, 2.4);

pinTag(7, '7 · VCC', 2, HEX.red, 4.0);
pinTag(8, '8 · GND', 2, HEX.black, 6.4);
pinTag(20, '20 · AVCC', 2, HEX.red, 4.6);
pinTag(22, '22 · GND', 2, HEX.black, 6.8);
tag('Riel +', V(-23, 0.4, 9.9), 2, HEX.red);
tag('Riel −', V(-23, 0.4, 7.2), 2, HEX.blue);

tag('10 kΩ', above(V(-20, 0, 7.2), 2.6), 3, HEX.part);
pinTag(1, '1 · RESET', 3, HEX.ink, 2.4);

tag('Cristal 16 MHz', V(-8.5, 5.4, 6.2), 4, HEX.part);
tag('C1 22 pF', V(-14.6, 3.0, 2.5), 4, HEX.part);
tag('C2 22 pF', V(-9.6, 3.0, 3.5), 4, HEX.part);
pinTag(9, '9 · XTAL1', 4, HEX.ink, 5.0);
pinTag(10, '10 · XTAL2', 4, HEX.ink, 7.0);

tag('5V', above(U.V5, 4.4, 1.6), 5, HEX.red);
tag('GND', above(U.GND2, 4.4, 1.6), 5, HEX.black);
tag('Riel +', above(plusRail(railX(3, 2)), 4.2, 1.4), 5, HEX.red);
tag('Riel −', above(minusRail(railX(3, 3)), 4.2, -0.6), 5, HEX.blue);

tag('D10', above(U.D10, 4.2, 1.2), 6, HEX.yellow, true);
tag('D11', above(U.D11, 6.4, 1.2), 6, HEX.blue);
tag('D12', above(U.D12, 8.6, 1.2), 6, HEX.green);
tag('D13', above(U.D13, 10.8, 1.2), 6, HEX.orange, true);
tag('1 · RESET', above(hole(12, 'i'), 4.2, 0.9), 6, HEX.yellow, true);
tag('17 · MOSI', above(hole(23, 'c'), 7.6, -1.1), 6, HEX.blue);
tag('18 · MISO', above(hole(22, 'c'), 5.2, -1.1), 6, HEX.green);
tag('19 · SCK', above(hole(21, 'c'), 2.8, -1.1), 6, HEX.orange, true);

tag('USB → PC', V(-33, 3.6, 18.9), 7, HEX.ink);
tag('1–10 µF', V(-15.4, 4.8, 35.6), 8, HEX.part);
tag('(+) RESET', V(-17.4, 2.8, 33.6), 8, HEX.ink);
tag('(−) GND', V(-13.4, 2.8, 33.6), 8, HEX.ink);
tag('5V', above(U.V5, 4.4, 1.6), -1, HEX.red, false, 2);
tag('GND', above(U.GND2, 4.4, 1.6), -1, HEX.black, false, 2);
/* etiquetas del modo Diagnóstico */
tagD(0, '7 · VCC', above(pinPos(7), 4.6, 1.6), HEX.red);
tagD(0, '8 · GND', above(pinPos(8), 7.0, 1.6), HEX.black);
tagD(0, '≈ 5 V', V(-6, 14, 12), HEX.part, true);
tagD(1, '5V (2.º rotulado)', above(U.V5, 4.4, 1.6), HEX.red);
tagD(1, 'GND (el 1.º de los dos)', above(U.GND2, 7.2, 1.6), HEX.black);
tagD(1, 'J18 · pin 7', above(hole(18, 'j'), 4.0, 0.8), HEX.red);
tagD(1, 'J19 · pin 8', above(hole(19, 'j'), 6.2, 0.8), HEX.black);
tagD(2, 'D12 → C22 · MISO', above(U.D12, 8.6, 1.2), HEX.green);
tagD(2, 'D13 → C21 · SCK', above(U.D13, 10.8, 1.2), HEX.orange, true);
tagD(2, '18 · MISO', above(hole(22, 'c'), 5.2, -1.1), HEX.green);
tagD(2, '19 · SCK', above(hole(21, 'c'), 2.8, -1.1), HEX.orange, true);
tagD(3, 'D10 → I12 · RESET', above(U.D10, 4.2, 1.2), HEX.yellow, true);
tagD(3, 'D11 → C23 · MOSI', above(U.D11, 6.4, 1.2), HEX.blue);
tagD(3, '1 · RESET', above(hole(12, 'i'), 4.2, 0.9), HEX.yellow, true);
tagD(3, '17 · MOSI', above(hole(23, 'c'), 7.6, -1.1), HEX.blue);
tagD(4, 'Muesca', V(-21.6, 3.3, 0), HEX.part);
tagD(4, 'Pin 1 · F12', above(pinPos(1), 2.4, 1.6), HEX.ink);
tagD(4, 'Pin 14', above(pinPos(14), 2.4, 1.6), HEX.part);
tagD(4, 'Pin 15', above(pinPos(15), 2.4, -1.6), HEX.part);
tag('IOREF · no', above(unoLocal(11.6, 20.1, 1.7), 4.4, 1.6), -1, '#7a807d', false, 2);
/* ===== Pasos, cámara y ciclo de dibujo ===== */
const sw = (c) => `<span class="sw" style="--c:${c}"></span>`;
const STEPS_FULL = [
  { t: 'Reúne el material', cam: [[-2, 62, 84], [-2, 0, 12]],
    b: `<p>Esta guía usa un <b>Arduino Uno</b> como programador. Un Nano sirve igual: usa los mismos pines D10 a D13.</p>
    <ul><li>ATmega328P-PU (DIP-28)</li><li>Arduino Uno + cable USB</li><li>Protoboard de 830 puntos</li><li>Cristal de 16 MHz</li><li>2 cerámicos de 22 pF y 1 electrolítico de 1 a 10 µF (sirve el de 1 µF)</li><li>Resistencia de 10 kΩ</li><li>Cables Dupont macho-macho: 6 largos y 5 cortos</li></ul>
    <p class="tip">Mantén el USB desconectado mientras haces el cableado.</p>
    <p class="tip">El modelo 3D es un Uno clon como el tuyo (rotulado «UNO», con CH340 como chip USB y ATmega328P SMD). En el header POWER, en orden: vacío, 5V (IOREF), RES, 3,3V, 5V, GND, GND, VIN.</p>` },
  { t: 'Coloca el chip', cam: [[-14, 20, 17], [-13.5, 0, 0.5]],
    b: `<p>Inserta el ATmega sobre el canal central, con la <b>muesca hacia la izquierda</b>. El pin 1 queda en <code>F12</code>.</p>
    <ul><li>Pines 1 a 14: fila F, de izquierda a derecha.</li><li>Pines 15 a 28: fila E, de derecha a izquierda.</li></ul>
    <p class="tip">Las letras y los números son los impresos en tu protoboard: A–E arriba (la A en el borde superior), F–J abajo y la numeración empieza en 0 en la segunda columna. La primera columna no lleva número.</p>
    <p class="tip">Si las patas están abiertas, apoya el chip de costado sobre la mesa y ciérralas con suavidad antes de presionar.</p>` },
  { t: 'Alimenta el chip', cam: [[-13, 19, 15], [-13, 0, 2]],
    b: `<p>El chip tiene dos pines de VCC y dos de GND; conecta los cuatro.</p>
    <ul><li>${sw('var(--w-red)')}Pin 7 (VCC): <code>J18</code> al riel +.</li><li>${sw('var(--w-black)')}Pin 8 (GND): <code>J19</code> al riel −.</li><li>${sw('var(--w-red)')}Pin 20 (AVCC): puente de <code>D20</code> a <code>H18</code>.</li><li>${sw('var(--w-black)')}Pin 22 (GND): puente de <code>D18</code> a <code>I19</code>.</li></ul>
    <p>El pin 21 (AREF) queda sin conexión.</p>` },
  { t: 'Pull-up en RESET', cam: [[-18, 17, 17], [-19, 0, 5]],
    b: `<p>Resistencia de <b>10 kΩ</b> con una pata en <code>J12</code> (pin 1, RESET) y la otra en el riel +. Mantiene RESET en alto para que el chip no se reinicie solo.</p>` },
  { t: 'Cristal y 22 pF', cam: [[-11, 26, 9], [-12, 0, 3]],
    b: `<p>El cristal de 16 MHz va entre el pin 9 (XTAL1) y el pin 10 (XTAL2): patas en <code>I20</code> y <code>I21</code>. No tiene polaridad.</p>
    <ul><li>C1, 22 pF: <code>G20</code> a <code>G19</code>.</li><li>C2, 22 pF: <code>H21</code> a <code>H19</code>.</li></ul>
    <p class="tip">Si las patas del cristal no calzan en columnas contiguas, dóblalas un poco; no importa que queden inclinadas.</p>` },
  { t: 'Alimenta desde el Arduino', cam: [[-12, 34, 50], [-12, 0, 20]],
    b: `<p>Dos cables Dupont macho-macho:</p>
    <ul><li>${sw('var(--w-red)')}<b>5V</b> del header POWER (borde inferior del Arduino) al riel +. Tu placa rotula 5V dos veces: el primero es IOREF, no lo uses. El bueno es el segundo, con 3,3V antes y los dos GND después.</li><li>${sw('var(--w-black)')}<b>GND</b> del header POWER: hay dos GND juntos justo después del 5V; usa el primero (el otro también sirve). Al riel −.</li></ul>
    <p class="tip">En el riel de abajo de tu protoboard, el + es la fila pegada a la J y el − es la de afuera. Los dos rieles usan agujeros de cualquier grupo de 5.</p>` },
  { t: 'Señales de programación', cam: [[-14, 30, 38], [-14, 0, 6]],
    b: `<p>Cuatro cables, uno por señal. Los tres últimos cruzan sobre el chip y entran por la fila C, del lado opuesto.</p>
    <ul><li>${sw('var(--w-yellow)')}D10 → <code>I12</code> (pin 1, RESET)</li><li>${sw('var(--w-blue)')}D11 → <code>C23</code> (pin 17, MOSI)</li><li>${sw('var(--w-green)')}D12 → <code>C22</code> (pin 18, MISO)</li><li>${sw('var(--w-orange)')}D13 → <code>C21</code> (pin 19, SCK)</li></ul>` },
  { t: 'Carga ArduinoISP', cam: [[-30, 22, 46], [-20, 0, 24]],
    b: `<p>Conecta el Arduino al PC con el USB y abre el IDE.</p>
    <ul><li><code>Archivo → Ejemplos → 11.ArduinoISP → ArduinoISP</code></li><li>Placa: <code>Arduino Uno</code> y el puerto del Arduino.</li><li>Pulsa <b>Subir</b> de forma normal.</li></ul>
    <p class="warn">Todavía no pongas el condensador de 1 a 10 µF: con él puesto, la carga falla.</p>` },
  { t: 'Agrega el electrolítico', cam: [[-15, 26, 52], [-15, 0, 29]],
    b: `<p>Electrolítico de 1 a 10 µF (sirve el de 1 µF) en el header POWER: pata larga (+) en <b>RESET</b> (rotulado <code>RES</code>) y pata corta (−, la de la franja) en el <b>segundo GND</b>. Entre ellos quedan 3,3V, 5V y el primer GND, así que abre las patas para que lleguen sin tocar esos pines.</p>
    <p>Alternativa más cómoda: enchufa un Dupont en RES, llévalo a una columna libre de la protoboard y pon el condensador entre esa columna (+) y el riel − (−). El riel − ya está unido al GND del Arduino.</p>
    <p>Evita que el Arduino se reinicie cuando el IDE abre el puerto, y así ArduinoISP sigue corriendo mientras graba el chip.</p>
    <p class="tip">No uses uno grande (470 µF): el Arduino tardaría unos 10 s en arrancar cada vez que lo conectas.</p>` },
  { t: 'Graba y verifica', cam: [[-2, 62, 84], [-2, 0, 12]],
    b: `<ul><li><code>Herramientas → Placa → Arduino Uno</code></li><li><code>Herramientas → Programador → Arduino as ISP</code></li><li><code>Herramientas → Grabar secuencia de inicio</code>: deja el chip configurado para cristal de 16 MHz.</li><li>Abre el sketch de la J20 (o <code>Blink</code> para practicar) y usa <code>Sketch → Subir con programador</code>.</li></ul>
    <p>Al terminar, el IDE debe mostrar «avrdude done. Thank you.» sin errores de verificación.</p>
    <p class="warn">«Subir» a secas no funciona aquí; siempre «Subir con programador».</p>` }
];
const STEPS_SIMPLE = [
  { t: 'Reúne el material', cam: [[-2, 62, 84], [-2, 0, 12]],
    b: `<p>Esta versión usa solo lo que ya tienes:</p>
    <ul><li>ATmega328P-PU (DIP-28)</li><li>Arduino Uno + cable USB</li><li>Protoboard</li><li>8 cables Dupont macho-macho: 6 largos entre el Arduino y la protoboard, y 2 como puentes cortos</li></ul>
    <p class="tip">Sin cristal, resistencias ni condensadores. El chip usa su reloj interno de fábrica, suficiente para grabarlo. Un Nano sirve igual: usa los mismos pines D10 a D13.</p>
    <p class="tip">Mantén el USB desconectado mientras haces el cableado.</p>
    <p class="tip">El modelo 3D es un Uno clon como el tuyo (rotulado «UNO», con CH340 como chip USB y ATmega328P SMD). En el header POWER, en orden: vacío, 5V (IOREF), RES, 3,3V, 5V, GND, GND, VIN.</p>` },
  { t: 'Coloca el chip', cam: [[-14, 20, 17], [-13.5, 0, 0.5]],
    b: `<p>Inserta el ATmega sobre el canal central, con la <b>muesca hacia la izquierda</b>. El pin 1 queda en <code>F12</code>.</p>
    <ul><li>Pines 1 a 14: fila F, de izquierda a derecha.</li><li>Pines 15 a 28: fila E, de derecha a izquierda.</li></ul>
    <p class="tip">Las letras y los números son los impresos en tu protoboard: A–E arriba (la A en el borde superior), F–J abajo y la numeración empieza en 0 en la segunda columna. La primera columna no lleva número.</p>
    <p class="tip">Si las patas están abiertas, apoya el chip de costado sobre la mesa y ciérralas con suavidad antes de presionar.</p>` },
  { t: 'Alimenta el chip', cam: [[-12, 38, 54], [-13, 0, 18]],
    b: `<p>El chip tiene dos pines de VCC y dos de GND; conecta los cuatro.</p>
    <ul><li>${sw('var(--w-red)')}Arduino <b>5V</b> (header POWER, borde inferior) a <code>J18</code> (pin 7, VCC). Tu placa rotula 5V dos veces: el primero es IOREF, no lo uses. El bueno es el segundo, con 3,3V antes y los dos GND después.</li><li>${sw('var(--w-black)')}Arduino <b>GND</b> (header POWER, el primero de los dos GND que siguen al 5V) a <code>J19</code> (pin 8, GND).</li><li>${sw('var(--w-red)')}Pin 20 (AVCC): puente corto de <code>D20</code> a <code>H18</code>.</li><li>${sw('var(--w-black)')}Pin 22 (GND): puente corto de <code>D18</code> a <code>I19</code>.</li></ul>
    <p>El pin 21 (AREF) queda sin conexión.</p>` },
  { t: 'Señales de programación', cam: [[-14, 30, 38], [-14, 0, 6]],
    b: `<p>Cuatro cables, uno por señal. Los tres últimos cruzan sobre el chip y entran por la fila C, del lado opuesto.</p>
    <ul><li>${sw('var(--w-yellow)')}D10 → <code>I12</code> (pin 1, RESET)</li><li>${sw('var(--w-blue)')}D11 → <code>C23</code> (pin 17, MOSI)</li><li>${sw('var(--w-green)')}D12 → <code>C22</code> (pin 18, MISO)</li><li>${sw('var(--w-orange)')}D13 → <code>C21</code> (pin 19, SCK)</li></ul>` },
  { t: 'Carga ArduinoISP', cam: [[-30, 22, 46], [-20, 0, 24]],
    b: `<p>Conecta el Arduino al PC con el USB y abre el IDE.</p>
    <ul><li><code>Archivo → Ejemplos → 11.ArduinoISP → ArduinoISP</code></li><li>Placa: <code>Arduino Uno</code> y el puerto del Arduino.</li><li>Pulsa <b>Subir</b> de forma normal.</li></ul>
    <p class="tip">Aquí no necesitas el condensador de 1 a 10 µF.</p>` },
  { t: 'Graba y verifica', cam: [[-2, 62, 84], [-2, 0, 12]],
    b: `<ul><li><code>Herramientas → Placa → Arduino Uno</code></li><li><code>Herramientas → Programador → Arduino as ISP</code></li><li>Abre el sketch que quieres grabar: el firmware de la J20, o <code>Blink</code> para practicar.</li><li><code>Sketch → Subir con programador</code> (Ctrl+Mayús+U).</li></ul>
    <p>Al terminar, el IDE debe mostrar «avrdude done. Thank you.» sin errores de verificación. Eso confirma que el chip quedó grabado.</p>
    <p class="warn"><b>No uses «Grabar secuencia de inicio».</b> Esa opción deja el chip esperando un cristal externo y, sin cristal, deja de responder.</p>
    <p>Con el reloj interno el chip corre unas 16 veces más lento que lo que compiló el sketch. Es normal por ahora; abajo, en «Código para cargar», está el detalle.</p>` }
];
const STEPS_DIAG = [
  { t: 'Mide los 5 V del chip', cam: [[-12, 38, 54], [-13, 0, 18]], hl: ['chip'],
    b: `<p>Firma <code>0x0000ff</code>, <code>0x000000</code> o <code>0xffffff</code>: ArduinoISP contesta, pero el chip no. Empieza por la alimentación.</p>
    <ul><li>${sw('var(--w-red)')}Punta roja del multímetro en el <b>pin 7</b> (VCC).</li><li>${sw('var(--w-black)')}Punta negra en el <b>pin 8</b> (GND), directo sobre las patas del chip.</li></ul>
    <p>Con el USB conectado deben marcar unos 5 V. Si marca 0 V o menos de 4,5 V, sigue con el paso 2.</p>` },
  { t: 'Alimenta directo, sin rieles', cam: [[-12, 38, 54], [-13, 0, 18]], hl: ['v5', 'gnd'],
    b: `<p>Algunas protoboards de 830 puntos tienen los rieles cortados por la mitad. Quita los cables que van a los rieles y alimenta el chip directo, con dos Dupont desde el Arduino:</p>
    <ul><li>${sw('var(--w-red)')}<b>5V</b> (el segundo rotulado 5V) a <code>J18</code> (pin 7).</li><li>${sw('var(--w-black)')}<b>GND</b> (el primero de los dos GND) a <code>J19</code> (pin 8).</li></ul>
    <p class="tip">En el modelo se ocultan los cables de riel. Los puentes cortos hacia los pines 20 y 22 se quedan. Vuelve a medir entre los pines 7 y 8.</p>` },
  { t: 'Revisa MISO y SCK', cam: [[-14, 30, 38], [-14, 0, 6]], hl: ['d12', 'd13'],
    b: `<p>Son los dos cables que más se cruzan. Compruébalos agujero por agujero:</p>
    <ul><li>${sw('var(--w-green)')}D12 → <code>C22</code> (pin 18, MISO)</li><li>${sw('var(--w-orange)')}D13 → <code>C21</code> (pin 19, SCK)</li></ul>
    <p class="tip">Empuja cada Dupont hasta el fondo: un contacto flojo da la misma firma que un cable ausente.</p>` },
  { t: 'Revisa RESET y MOSI', cam: [[-14, 30, 38], [-14, 0, 6]], hl: ['d10', 'd11'],
    b: `<ul><li>${sw('var(--w-yellow)')}D10 → <code>I12</code> (pin 1, RESET)</li><li>${sw('var(--w-blue)')}D11 → <code>C23</code> (pin 17, MOSI)</li></ul>
    <p>Si RESET no llega al pin 1, ArduinoISP no puede poner el chip en modo de programación y la firma sale vacía.</p>` },
  { t: 'Revisa la orientación del chip', cam: [[-14, 20, 17], [-13.5, 0, 0.5]], hl: ['chip'],
    b: `<ul><li>Muesca hacia la <b>izquierda</b>; pin 1 en <code>F12</code>.</li><li>Pines 1 a 14 en la fila F, de izquierda a derecha; 15 a 28 en la fila E, de derecha a izquierda.</li></ul>
    <p>Con el chip girado 180° el pin 1 queda del lado equivocado y nada responde. Comprueba también que ninguna pata quedó doblada por fuera del agujero.</p>` },
  { t: 'Vuelve a comprobar', cam: [[-2, 62, 84], [-2, 0, 12]], hl: [],
    b: `<p>Ejecuta la comprobación sin escribir nada:</p>
    <p><code>py instalar_macberrypi.py --puerto COM7 --solo-comprobar</code></p>
    <p>Debe leer la firma <code>0x1e950f</code>. Entonces lanza la instalación completa.</p>
    <p class="tip">Si sigue sin responder, prueba con otro ATmega328P-PU o con otra zona de la protoboard, para descartar un chip dañado o un contacto defectuoso.</p>` }
];
let MODE = 'simple', STEPS = STEPS_SIMPLE, N = STEPS.length;
let cur = 0, showAll = false, autoMove = true;
const goal = { p: V(-2, 62, 84), t: V(-2, 0, 12) };

const stepsEl = document.getElementById('steps');
function buildSteps() {
  stepsEl.innerHTML = '';
  STEPS.forEach((s, i) => {
    const li = document.createElement('li'); li.className = 'step';
    li.innerHTML = `<button class="head" type="button" aria-expanded="false"><span class="n">${i + 1}</span><span>${s.t}</span></button><div class="body">${s.b}</div>`;
    li.querySelector('.head').addEventListener('click', () => setStep(i, true));
    stepsEl.appendChild(li);
  });
}
function setMode(m) {
  MODE = m;
  STEPS = m === 'simple' ? STEPS_SIMPLE : m === 'diag' ? STEPS_DIAG : STEPS_FULL;
  N = STEPS.length;
  document.body.dataset.mode = m === 'diag' ? 'full' : m;
  document.getElementById('modeSimple').setAttribute('aria-pressed', String(m === 'simple'));
  document.getElementById('modeFull').setAttribute('aria-pressed', String(m === 'full'));
  document.getElementById('modeDiag').setAttribute('aria-pressed', String(m === 'diag'));
  document.getElementById('chipClock').textContent = m === 'simple' ? 'Reloj interno' : m === 'diag' ? 'Diagnóstico' : 'Reloj 16 MHz';
  buildSteps();
  setStep(0);
}
document.getElementById('modeSimple').addEventListener('click', () => setMode('simple'));
document.getElementById('modeFull').addEventListener('click', () => setMode('full'));
document.getElementById('modeDiag').addEventListener('click', () => setMode('diag'));

function camGoal(i) {
  const [p, t] = STEPS[i].cam;
  const w = viewerEl.clientWidth || 600, h = viewerEl.clientHeight || 400;
  const k = 1 + Math.max(0, (1.3 - w / h)) * 0.8;
  const tv = V(...t);
  goal.t.copy(tv);
  goal.p.copy(tv).add(V(p[0] - t[0], p[1] - t[1], p[2] - t[2]).multiplyScalar(k));
  autoMove = true;
}
function setStep(i, scroll) {
  cur = Math.max(0, Math.min(N - 1, i));
  stepsEl.querySelectorAll('.step').forEach((li, j) => {
    li.classList.toggle('active', j === cur);
    li.querySelector('.head').setAttribute('aria-expanded', j === cur ? 'true' : 'false');
  });
  document.getElementById('vStep').textContent = `Paso ${cur + 1} de ${N}`;
  document.getElementById('vTitle').textContent = STEPS[cur].t;
  document.getElementById('btnPrev').disabled = cur === 0;
  document.getElementById('btnNext').disabled = cur === N - 1;
  camGoal(cur);
  if (scroll && window.innerWidth < 980) {
    const li = stepsEl.children[cur];
    if (li) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}
document.getElementById('btnPrev').addEventListener('click', () => setStep(cur - 1));
document.getElementById('btnNext').addEventListener('click', () => setStep(cur + 1));
const btnAll = document.getElementById('btnAll');
btnAll.addEventListener('click', () => { showAll = !showAll; btnAll.setAttribute('aria-pressed', String(showAll)); });
document.getElementById('btnTop').addEventListener('click', () => {
  const t = goal.t.copy(V(-8, 0, 12));
  const w = viewerEl.clientWidth || 600, h = viewerEl.clientHeight || 400;
  goal.p.set(t.x, 82 * (1 + Math.max(0, 1.25 - w / h) * 0.6), t.z + 0.1);
  autoMove = true;
});
controls.addEventListener('start', () => { autoMove = false; });

function resize() {
  const w = viewerEl.clientWidth, h = viewerEl.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', () => { resize(); camGoal(cur); });
if (window.ResizeObserver) new ResizeObserver(resize).observe(viewerEl);

camera.position.set(-2, 62, 84);
controls.target.set(-2, 0, 12);
resize();
setMode('simple');

const clock = new THREE.Clock();
const tmp = V(0, 0, 0);
function frame() {
  requestAnimationFrame(frame);
  const t = clock.getElapsedTime(), pulse = 0.5 + 0.5 * Math.sin(t * 4.2);
  if (autoMove) {
    camera.position.lerp(goal.p, 0.07);
    controls.target.lerp(goal.t, 0.07);
    if (camera.position.distanceTo(goal.p) < 0.05) autoMove = false;
  }
  controls.update();
  items.forEach(o => {
    const u = o.userData;
    let glow = 0;
    if (MODE === 'diag') {
      o.visible = u.dg ? u.dg.includes(cur) : (u.step >= 0 && !(u.nodg && u.nodg.includes(cur)));
      const hl = STEPS[cur].hl;
      glow = (hl && u.hl && hl.includes(u.hl)) ? 0.35 + 0.45 * pulse : 0;
    } else {
      const s = MODE === 'simple' ? u.ss : u.step;
      o.visible = s >= 0 && (showAll || s <= cur);
      glow = (!showAll && s === cur && cur > 0) ? 0.1 + 0.3 * pulse : 0;
    }
    o.traverse(m => { if (m.isMesh && m.material.emissiveIntensity !== undefined && m.material.emissive) m.material.emissiveIntensity = glow; });
  });
  const w = viewerEl.clientWidth, h = viewerEl.clientHeight;
  tags.forEach(tg => {
    const on = MODE === 'diag' ? tg.dg.includes(cur) : (MODE === 'simple' ? tg.ss : tg.step) === cur;
    if (!on) { if (tg.el.style.display !== 'none') tg.el.style.display = 'none'; return; }
    tmp.copy(tg.pos).project(camera);
    if (tmp.z > 1 || Math.abs(tmp.x) > 1.1 || Math.abs(tmp.y) > 1.1) { tg.el.style.display = 'none'; return; }
    tg.el.style.display = '';
    tg.el.style.transform = `translate(${((tmp.x * 0.5 + 0.5) * w).toFixed(1)}px,${((-tmp.y * 0.5 + 0.5) * h).toFixed(1)}px) translate(-50%,-110%)`;
  });
  renderer.render(scene, camera);
}
frame();

/* ===== Botones de copiar ===== */
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const pre = document.getElementById(b.dataset.copy);
  let ok = false;
  try { await navigator.clipboard.writeText(pre.innerText); ok = true; } catch (e) {
    const r = document.createRange(); r.selectNodeContents(pre);
    const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  b.textContent = ok ? 'Copiado' : 'Selecciona y copia';
  setTimeout(() => { b.textContent = 'Copiar'; }, 1800);
}));

}
{

(function () {
'use strict';
const DATA = {"j20":{"c":[{"r":"J2","f":"PinHeader_2x10_P2.54mm_Vertical","v":"Conn_02x10_Odd_Even","x":189.103,"y":68.104,"a":90.0,"s":"B","p":[["20",166.243,65.564,1.7,1.7,"o",1.0,"t"],["19",166.243,68.104,1.7,1.7,"o",1.0,"t"],["18",168.783,65.564,1.7,1.7,"o",1.0,"t"],["17",168.783,68.104,1.7,1.7,"o",1.0,"t"],["16",171.323,65.564,1.7,1.7,"o",1.0,"t"],["15",171.323,68.104,1.7,1.7,"o",1.0,"t"],["14",173.863,65.564,1.7,1.7,"o",1.0,"t"],["13",173.863,68.104,1.7,1.7,"o",1.0,"t"],["12",176.403,65.564,1.7,1.7,"o",1.0,"t"],["11",176.403,68.104,1.7,1.7,"o",1.0,"t"],["10",178.943,65.564,1.7,1.7,"o",1.0,"t"],["9",178.943,68.104,1.7,1.7,"o",1.0,"t"],["8",181.483,65.564,1.7,1.7,"o",1.0,"t"],["7",181.483,68.104,1.7,1.7,"o",1.0,"t"],["6",184.023,65.564,1.7,1.7,"o",1.0,"t"],["5",184.023,68.104,1.7,1.7,"o",1.0,"t"],["4",186.563,65.564,1.7,1.7,"o",1.0,"t"],["3",186.563,68.104,1.7,1.7,"o",1.0,"t"],["2",189.103,65.564,1.7,1.7,"o",1.0,"t"],["1",189.103,68.104,1.7,1.7,"r",1.0,"t"]],"lp":[[2.54,-22.86],[0.0,-22.86],[2.54,-20.32],[0.0,-20.32],[2.54,-17.78],[0.0,-17.78],[2.54,-15.24],[0.0,-15.24],[2.54,-12.7],[0.0,-12.7],[2.54,-10.16],[0.0,-10.16],[2.54,-7.62],[0.0,-7.62],[2.54,-5.08],[0.0,-5.08],[2.54,-2.54],[0.0,-2.54],[2.54,0.0],[0.0,0.0]]},{"r":"U1","f":"DIP-28_W7.62mm","v":"ATmega328-PU","x":155.653,"y":74.154,"a":0.0,"s":"F","p":[["1",155.653,74.154,1.6,1.6,"r",0.8,"t"],["15",163.273,107.174,1.6,1.6,"o",0.8,"t"],["2",155.653,76.694,1.6,1.6,"o",0.8,"t"],["16",163.273,104.634,1.6,1.6,"o",0.8,"t"],["3",155.653,79.234,1.6,1.6,"o",0.8,"t"],["17",163.273,102.094,1.6,1.6,"o",0.8,"t"],["4",155.653,81.774,1.6,1.6,"o",0.8,"t"],["18",163.273,99.554,1.6,1.6,"o",0.8,"t"],["5",155.653,84.314,1.6,1.6,"o",0.8,"t"],["19",163.273,97.014,1.6,1.6,"o",0.8,"t"],["6",155.653,86.854,1.6,1.6,"o",0.8,"t"],["20",163.273,94.474,1.6,1.6,"o",0.8,"t"],["7",155.653,89.394,1.6,1.6,"o",0.8,"t"],["21",163.273,91.934,1.6,1.6,"o",0.8,"t"],["8",155.653,91.934,1.6,1.6,"o",0.8,"t"],["22",163.273,89.394,1.6,1.6,"o",0.8,"t"],["9",155.653,94.474,1.6,1.6,"o",0.8,"t"],["23",163.273,86.854,1.6,1.6,"o",0.8,"t"],["10",155.653,97.014,1.6,1.6,"o",0.8,"t"],["24",163.273,84.314,1.6,1.6,"o",0.8,"t"],["11",155.653,99.554,1.6,1.6,"o",0.8,"t"],["25",163.273,81.774,1.6,1.6,"o",0.8,"t"],["12",155.653,102.094,1.6,1.6,"o",0.8,"t"],["26",163.273,79.234,1.6,1.6,"o",0.8,"t"],["13",155.653,104.634,1.6,1.6,"o",0.8,"t"],["27",163.273,76.694,1.6,1.6,"o",0.8,"t"],["14",155.653,107.174,1.6,1.6,"o",0.8,"t"],["28",163.273,74.154,1.6,1.6,"o",0.8,"t"]],"lp":[[0.0,0.0],[7.62,33.02],[0.0,2.54],[7.62,30.48],[0.0,5.08],[7.62,27.94],[0.0,7.62],[7.62,25.4],[0.0,10.16],[7.62,22.86],[0.0,12.7],[7.62,20.32],[0.0,15.24],[7.62,17.78],[0.0,17.78],[7.62,15.24],[0.0,20.32],[7.62,12.7],[0.0,22.86],[7.62,10.16],[0.0,25.4],[7.62,7.62],[0.0,27.94],[7.62,5.08],[0.0,30.48],[7.62,2.54],[0.0,33.02],[7.62,0.0]]},{"r":"Y1","f":"Crystal_HC49-U_Vertical","v":"Crystal","x":150.653,"y":91.904,"a":270.0,"s":"F","p":[["1",150.653,91.904,1.5,1.5,"c",0.8,"t"],["2",150.653,96.784,1.5,1.5,"c",0.8,"t"]],"lp":[[0.0,0.0],[4.88,0.0]]},{"r":"D1","f":"D_DO-41_SOD81_P7.62mm_Horizontal","v":"D_Schottky_ALT","x":180.653,"y":81.904,"a":90.0,"s":"F","p":[["2",180.653,74.284,2.2,2.2,"o",1.1,"t"],["1",180.653,81.904,2.2,2.2,"r",1.1,"t"]],"lp":[[7.62,0.0],[0.0,0.0]]},{"r":"D2","f":"D_DO-41_SOD81_P7.62mm_Horizontal","v":"D_Schottky_ALT","x":185.653,"y":81.654,"a":90.0,"s":"F","p":[["1",185.653,81.654,2.2,2.2,"r",1.1,"t"],["2",185.653,74.034,2.2,2.2,"o",1.1,"t"]],"lp":[[0.0,0.0],[7.62,0.0]]},{"r":"R4","f":"R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal","v":"220","x":167.903,"y":96.404,"a":90.0,"s":"F","p":[["1",167.903,96.404,1.6,1.6,"c",0.8,"t"],["2",167.903,88.784,1.6,1.6,"o",0.8,"t"]],"lp":[[0.0,0.0],[7.62,0.0]]},{"r":"U2","f":"DIP-8_W7.62mm","v":"LCC110","x":167.903,"y":74.154,"a":0.0,"s":"F","p":[["1",167.903,74.154,1.6,1.6,"r",0.8,"t"],["5",175.523,81.774,1.6,1.6,"o",0.8,"t"],["2",167.903,76.694,1.6,1.6,"o",0.8,"t"],["6",175.523,79.234,1.6,1.6,"o",0.8,"t"],["3",167.903,79.234,1.6,1.6,"o",0.8,"t"],["7",175.523,76.694,1.6,1.6,"o",0.8,"t"],["4",167.903,81.774,1.6,1.6,"o",0.8,"t"],["8",175.523,74.154,1.6,1.6,"o",0.8,"t"]],"lp":[[0.0,0.0],[7.62,7.62],[0.0,2.54],[7.62,5.08],[0.0,5.08],[7.62,2.54],[0.0,7.62],[7.62,0.0]]},{"r":"H2","f":"MountingHole_3.5mm_Pad","v":"MountingHole_Pad","x":209.153,"y":70.154,"a":0.0,"s":"F","p":[["1",209.153,70.154,7.000001,7.000001,"c",4.064,"t"]],"lp":[[0.0,0.0]]},{"r":"R1","f":"R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal","v":"10k","x":191.653,"y":78.404,"a":0.0,"s":"F","p":[["2",199.273,78.404,1.6,1.6,"o",0.8,"t"],["1",191.653,78.404,1.6,1.6,"c",0.8,"t"]],"lp":[[7.62,0.0],[0.0,0.0]]},{"r":"J1","f":"TerminalBlock_Phoenix_PT-1,5-6-5.0-H_1x06_P5.00mm_Horizontal","v":"Screw_Terminal_01x06","x":141.605,"y":80.236,"a":270.0,"s":"F","p":[["1",141.605,80.236,2.6,2.6,"r",1.3,"t"],["2",141.605,85.236,2.6,2.6,"c",1.3,"t"],["3",141.605,90.236,2.6,2.6,"c",1.3,"t"],["4",141.605,95.236,2.6,2.6,"c",1.3,"t"],["5",141.605,100.236,2.6,2.6,"c",1.3,"t"],["6",141.605,105.236,2.6,2.6,"c",1.3,"t"]],"lp":[[0.0,0.0],[5.0,0.0],[10.0,0.0],[15.0,0.0],[20.0,0.0],[25.0,0.0]]},{"r":"C3","f":"CP_Radial_D8.0mm_P3.50mm","v":"470uF","x":185.403,"y":90.904,"a":0.0,"s":"F","p":[["1",185.403,90.904,1.6,1.6,"r",0.8,"t"],["2",188.903,90.904,1.6,1.6,"c",0.8,"t"]],"lp":[[0.0,0.0],[3.5,0.0]]},{"r":"JP1","f":"SolderJumper-2_P1.3mm_Open_RoundedPad1.0x1.5mm","v":"SolderJumper_2_Open","x":173.153,"y":93.404,"a":90.0,"s":"F","p":[["2",173.153,92.754,1.0,0.5,"c",0,"s"],["1",173.153,94.054,1.0,0.5,"c",0,"s"]],"lp":[[0.65,0.0],[-0.65,0.0]]},{"r":"JP2","f":"SolderJumper-2_P1.3mm_Open_RoundedPad1.0x1.5mm","v":"SolderJumper_2_Open","x":178.653,"y":93.154,"a":90.0,"s":"F","p":[["1",178.653,93.804,1.0,0.5,"c",0,"s"],["2",178.653,92.504,1.0,0.5,"c",0,"s"]],"lp":[[-0.65,0.0],[0.65,0.0]]},{"r":"J3","f":"PinHeader_2x03_P2.54mm_Vertical","v":"Conn_02x03_Odd_Even","x":171.153,"y":106.654,"a":180.0,"s":"F","p":[["1",171.153,106.654,1.7,1.7,"r",1.0,"t"],["2",168.613,106.654,1.7,1.7,"o",1.0,"t"],["3",171.153,104.114,1.7,1.7,"o",1.0,"t"],["4",168.613,104.114,1.7,1.7,"o",1.0,"t"],["5",171.153,101.574,1.7,1.7,"o",1.0,"t"],["6",168.613,101.574,1.7,1.7,"o",1.0,"t"]],"lp":[[0.0,0.0],[2.54,0.0],[0.0,2.54],[2.54,2.54],[0.0,5.08],[2.54,5.08]]},{"r":"H1","f":"MountingHole_3.5mm_Pad","v":"MountingHole_Pad","x":139.153,"y":69.904,"a":0.0,"s":"F","p":[["1",139.153,69.904,7.0,7.0,"c",3.5,"t"]],"lp":[[0.0,0.0]]},{"r":"J5","f":"PinHeader_2x03_P2.54mm_Vertical","v":"Conn_02x03_Odd_Even","x":180.403,"y":101.404,"a":0.0,"s":"F","p":[["1",180.403,101.404,1.7,1.7,"r",1.0,"t"],["2",182.943,101.404,1.7,1.7,"o",1.0,"t"],["3",180.403,103.944,1.7,1.7,"o",1.0,"t"],["4",182.943,103.944,1.7,1.7,"o",1.0,"t"],["5",180.403,106.484,1.7,1.7,"o",1.0,"t"],["6",182.943,106.484,1.7,1.7,"o",1.0,"t"]],"lp":[[0.0,0.0],[2.54,0.0],[0.0,2.54],[2.54,2.54],[0.0,5.08],[2.54,5.08]]},{"r":"J4","f":"DSUB-15-HD_Female_Horizontal_P2.29x1.98mm_EdgePinOffset8.35mm_Housed_MountingHolesOffset10.89mm","v":"DB15_Female_HighDensity","x":199.403,"y":86.404,"a":60.0,"s":"F","p":[["1",199.403,86.404,1.6,1.6,"r",1.0,"t"],["2",198.258,88.387,1.6,1.6,"c",1.0,"t"],["3",197.113,90.37,1.6,1.6,"c",1.0,"t"],["4",195.968,92.353,1.6,1.6,"c",1.0,"t"],["5",194.823,94.337,1.6,1.6,"c",1.0,"t"],["6",201.69,86.402,1.6,1.6,"c",1.0,"t"],["7",200.545,88.385,1.6,1.6,"c",1.0,"t"],["8",199.4,90.369,1.6,1.6,"c",1.0,"t"],["9",198.255,92.352,1.6,1.6,"c",1.0,"t"],["10",197.11,94.335,1.6,1.6,"c",1.0,"t"],["11",202.832,88.384,1.6,1.6,"c",1.0,"t"],["12",201.687,90.367,1.6,1.6,"c",1.0,"t"],["13",200.542,92.35,1.6,1.6,"c",1.0,"t"],["14",199.397,94.333,1.6,1.6,"c",1.0,"t"],["15",198.252,96.317,1.6,1.6,"c",1.0,"t"],["0",192.225,101.676,4.0,4.0,"c",3.2,"t"],["0",204.725,80.025,4.0,4.0,"c",3.2,"t"]],"lp":[[0.0,0.0],[-2.29,0.0],[-4.58,0.0],[-6.87,0.0],[-9.16,0.0],[1.145,1.98],[-1.145,1.98],[-3.435,1.98],[-5.725,1.98],[-8.015,1.98],[0.0,3.96],[-2.29,3.96],[-4.58,3.96],[-6.87,3.96],[-9.16,3.96],[-16.815,1.42],[8.185,1.42]]},{"r":"C1","f":"C_Disc_D5.0mm_W2.5mm_P5.00mm","v":"22pF","x":150.653,"y":81.404,"a":270.0,"s":"F","p":[["2",150.653,86.404,1.6,1.6,"c",0.8,"t"],["1",150.653,81.404,1.6,1.6,"c",0.8,"t"]],"lp":[[5.0,0.0],[0.0,0.0]]},{"r":"C2","f":"C_Disc_D5.0mm_W2.5mm_P5.00mm","v":"22pF","x":150.653,"y":102.154,"a":270.0,"s":"F","p":[["1",150.653,102.154,1.6,1.6,"c",0.8,"t"],["2",150.653,107.154,1.6,1.6,"c",0.8,"t"]],"lp":[[0.0,0.0],[5.0,0.0]]},{"r":"R2","f":"R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal","v":"10k","x":201.403,"y":68.654,"a":180.0,"s":"F","p":[["2",193.783,68.654,1.6,1.6,"o",0.8,"t"],["1",201.403,68.654,1.6,1.6,"c",0.8,"t"]],"lp":[[7.62,0.0],[0.0,0.0]]},{"r":"R3","f":"R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal","v":"10k","x":162.653,"y":68.904,"a":180.0,"s":"F","p":[["1",162.653,68.904,1.6,1.6,"c",0.8,"t"],["2",155.033,68.904,1.6,1.6,"o",0.8,"t"]],"lp":[[0.0,0.0],[7.62,0.0]]},{"r":"JP3","f":"SolderJumper-2_P1.3mm_Open_RoundedPad1.0x1.5mm","v":"SolderJumper_2_Open","x":150.703,"y":73.904,"a":0.0,"s":"F","p":[["1",150.053,73.904,1.0,0.5,"c",0,"s"],["2",151.353,73.904,1.0,0.5,"c",0,"s"]],"lp":[[-0.65,0.0],[0.65,0.0]]}],"o":[[[133.35,109.22],[133.35,64.52],[146.83,60.75],[160.65,58.47],[174.62,57.71],[188.6,58.47],[202.42,60.75],[215.9,64.52],[215.9,82.65],[200.0,110.22],[134.35,110.22],[134.25,110.21],[134.14,110.2],[134.04,110.17],[133.94,110.13],[133.85,110.09],[133.76,110.03],[133.68,109.96],[133.61,109.89],[133.54,109.81],[133.48,109.72],[133.44,109.63],[133.4,109.53],[133.37,109.43],[133.36,109.32],[133.35,109.22]]]},"j22":{"c":[{"r":"J1","f":"PinHeader_2x13_P2.54mm_Vertical","v":"Conn_02x13_Odd_Even","x":161.544,"y":91.948,"a":90.0,"s":"B","p":[["1",161.544,91.948,1.7,1.7,"r",1.0,"t"],["2",161.544,89.408,1.7,1.7,"o",1.0,"t"],["3",159.004,91.948,1.7,1.7,"o",1.0,"t"],["4",159.004,89.408,1.7,1.7,"o",1.0,"t"],["5",156.464,91.948,1.7,1.7,"o",1.0,"t"],["6",156.464,89.408,1.7,1.7,"o",1.0,"t"],["7",153.924,91.948,1.7,1.7,"o",1.0,"t"],["8",153.924,89.408,1.7,1.7,"o",1.0,"t"],["9",151.384,91.948,1.7,1.7,"o",1.0,"t"],["10",151.384,89.408,1.7,1.7,"o",1.0,"t"],["11",148.844,91.948,1.7,1.7,"o",1.0,"t"],["12",148.844,89.408,1.7,1.7,"o",1.0,"t"],["13",146.304,91.948,1.7,1.7,"o",1.0,"t"],["14",146.304,89.408,1.7,1.7,"o",1.0,"t"],["15",143.764,91.948,1.7,1.7,"o",1.0,"t"],["16",143.764,89.408,1.7,1.7,"o",1.0,"t"],["17",141.224,91.948,1.7,1.7,"o",1.0,"t"],["18",141.224,89.408,1.7,1.7,"o",1.0,"t"],["19",138.684,91.948,1.7,1.7,"o",1.0,"t"],["20",138.684,89.408,1.7,1.7,"o",1.0,"t"],["21",136.144,91.948,1.7,1.7,"o",1.0,"t"],["22",136.144,89.408,1.7,1.7,"o",1.0,"t"],["23",133.604,91.948,1.7,1.7,"o",1.0,"t"],["24",133.604,89.408,1.7,1.7,"o",1.0,"t"],["25",131.064,91.948,1.7,1.7,"o",1.0,"t"],["26",131.064,89.408,1.7,1.7,"o",1.0,"t"]],"lp":[[0.0,0.0],[2.54,0.0],[0.0,-2.54],[2.54,-2.54],[0.0,-5.08],[2.54,-5.08],[0.0,-7.62],[2.54,-7.62],[0.0,-10.16],[2.54,-10.16],[0.0,-12.7],[2.54,-12.7],[0.0,-15.24],[2.54,-15.24],[0.0,-17.78],[2.54,-17.78],[0.0,-20.32],[2.54,-20.32],[0.0,-22.86],[2.54,-22.86],[0.0,-25.4],[2.54,-25.4],[0.0,-27.94],[2.54,-27.94],[0.0,-30.48],[2.54,-30.48]]},{"r":"H1","f":"MountingHole_3.5mm_Pad","v":"MountingHole_Pad","x":110.172,"y":96.038,"a":0.0,"s":"F","p":[["1",110.172,96.038,7.0,7.0,"c",3.5,"t"]],"lp":[[0.0,0.0]]},{"r":"J3","f":"Jack_3.5mm_CUI_SJ1-3533NG_Horizontal_CircularHoles","v":"AudioJack3","x":165.582,"y":110.518,"a":180.0,"s":"F","p":[["S",165.582,110.518,2.8,2.8,"c",2.0,"t"],["T",163.582,108.118,2.8,2.8,"c",2.0,"t"],["R",163.582,102.618,2.8,2.8,"c",2.0,"t"]],"lp":[[0.0,0.0],[2.0,2.4],[2.0,7.9]]},{"r":"R1","f":"R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal","v":"220","x":136.372,"y":97.818,"a":0.0,"s":"F","p":[["2",143.992,97.818,1.6,1.6,"o",0.8,"t"],["1",136.372,97.818,1.6,1.6,"c",0.8,"t"]],"lp":[[7.62,0.0],[0.0,0.0]]},{"r":"R2","f":"R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal","v":"220","x":149.072,"y":97.818,"a":0.0,"s":"F","p":[["1",149.072,97.818,1.6,1.6,"c",0.8,"t"],["2",156.692,97.818,1.6,1.6,"o",0.8,"t"]],"lp":[[0.0,0.0],[7.62,0.0]]},{"r":"J2","f":"TerminalBlock_Phoenix_PT-1,5-10-5.0-H_1x10_P5.00mm_Horizontal","v":"Screw_Terminal_01x10","x":109.702,"y":106.708,"a":0.0,"s":"F","p":[["1",109.702,106.708,2.6,2.6,"r",1.3,"t"],["2",114.702,106.708,2.6,2.6,"c",1.3,"t"],["3",119.702,106.708,2.6,2.6,"c",1.3,"t"],["4",124.702,106.708,2.6,2.6,"c",1.3,"t"],["5",129.702,106.708,2.6,2.6,"c",1.3,"t"],["6",134.702,106.708,2.6,2.6,"c",1.3,"t"],["7",139.702,106.708,2.6,2.6,"c",1.3,"t"],["8",144.702,106.708,2.6,2.6,"c",1.3,"t"],["9",149.702,106.708,2.6,2.6,"c",1.3,"t"],["10",154.702,106.708,2.6,2.6,"c",1.3,"t"]],"lp":[[0.0,0.0],[5.0,0.0],[10.0,0.0],[15.0,0.0],[20.0,0.0],[25.0,0.0],[30.0,0.0],[35.0,0.0],[40.0,0.0],[45.0,0.0]]},{"r":"J4","f":"PinHeader_2x03_P2.54mm_Vertical","v":"Conn_02x03_Odd_Even","x":123.672,"y":94.008,"a":0.0,"s":"F","p":[["1",123.672,94.008,1.7,1.7,"r",1.0,"t"],["2",126.212,94.008,1.7,1.7,"o",1.0,"t"],["3",123.672,96.548,1.7,1.7,"o",1.0,"t"],["4",126.212,96.548,1.7,1.7,"o",1.0,"t"],["5",123.672,99.088,1.7,1.7,"o",1.0,"t"],["6",126.212,99.088,1.7,1.7,"o",1.0,"t"]],"lp":[[0.0,0.0],[2.54,0.0],[0.0,2.54],[2.54,2.54],[0.0,5.08],[2.54,5.08]]},{"r":"C1","f":"CP_Radial_D4.0mm_P1.50mm","v":"1uF","x":167.79,"y":90.14,"a":90.0,"s":"F","p":[["1",167.79,90.14,1.2,1.2,"r",0.6,"t"],["2",167.79,88.64,1.2,1.2,"c",0.6,"t"]],"lp":[[0.0,0.0],[1.5,0.0]]},{"r":"JP1","f":"SolderJumper-2_P1.3mm_Open_RoundedPad1.0x1.5mm","v":"SolderJumper_2_Open","x":165.04,"y":95.89,"a":0.0,"s":"B","p":[["1",164.39,95.89,1.0,0.5,"c",0,"s"],["2",165.69,95.89,1.0,0.5,"c",0,"s"]],"lp":[[-0.65,0.0],[0.65,0.0]]},{"r":"JP2","f":"SolderJumper-3_P1.3mm_Open_RoundedPad1.0x1.5mm","v":"SolderJumper_3_Open","x":168.29,"y":102.89,"a":270.0,"s":"B","p":[["1",168.29,101.59,1.0,0.5,"c",0,"s"],["3",168.29,104.19,1.0,0.5,"c",0,"s"],["2",168.29,102.89,1.0,1.5,"r",0,"s"]],"lp":[[-1.3,0.0],[1.3,0.0],[0.0,0.0]]},{"r":"JP3","f":"SolderJumper-2_P1.3mm_Open_RoundedPad1.0x1.5mm","v":"SolderJumper_2_Open","x":161.29,"y":99.64,"a":90.0,"s":"B","p":[["2",161.29,98.99,1.0,0.5,"c",0,"s"],["1",161.29,100.29,1.0,0.5,"c",0,"s"]],"lp":[[0.65,0.0],[-0.65,0.0]]},{"r":"R3","f":"R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal","v":"2.2k","x":161.29,"y":95.64,"a":0.0,"s":"F","p":[["1",161.29,95.64,1.6,1.6,"c",0.8,"t"],["2",168.91,95.64,1.6,1.6,"o",0.8,"t"]],"lp":[[0.0,0.0],[7.62,0.0]]}],"o":[[[168.35,116.87],[108.43,116.87],[108.17,116.85],[107.9,116.81],[107.65,116.74],[107.4,116.65],[107.16,116.53],[106.94,116.38],[106.73,116.22],[106.54,116.03],[106.38,115.82],[106.23,115.6],[106.11,115.36],[106.02,115.11],[105.95,114.86],[105.91,114.59],[105.89,114.33],[105.89,89.41],[105.91,89.14],[105.95,88.88],[106.02,88.62],[106.11,88.37],[106.23,88.14],[106.38,87.92],[106.54,87.71],[106.73,87.52],[106.94,87.35],[107.16,87.21],[107.4,87.09],[107.65,86.99],[107.9,86.92],[108.17,86.88],[108.43,86.87],[168.35,86.87],[168.62,86.88],[168.88,86.92],[169.14,86.99],[169.39,87.09],[169.62,87.21],[169.84,87.35],[170.05,87.52],[170.24,87.71],[170.41,87.92],[170.55,88.14],[170.67,88.37],[170.77,88.62],[170.84,88.88],[170.88,89.14],[170.89,89.41],[170.89,114.33],[170.88,114.59],[170.84,114.86],[170.77,115.11],[170.67,115.36],[170.55,115.6],[170.41,115.82],[170.24,116.03],[170.05,116.22],[169.84,116.38],[169.62,116.53],[169.39,116.65],[169.14,116.74],[168.88,116.81],[168.62,116.85],[168.35,116.87]]]},"dc":{"c":[{"r":"J1","f":"TerminalBlock_Phoenix_PT-1,5-10-5.0-H_1x10_P5.00mm_Horizontal","v":"Screw_Terminal_01x10","x":173.462,"y":69.69,"a":180.0,"s":"F","p":[["1",173.462,69.69,2.6,2.6,"r",1.3,"t"],["2",168.462,69.69,2.6,2.6,"c",1.3,"t"],["3",163.462,69.69,2.6,2.6,"c",1.3,"t"],["4",158.462,69.69,2.6,2.6,"c",1.3,"t"],["5",153.462,69.69,2.6,2.6,"c",1.3,"t"],["6",148.462,69.69,2.6,2.6,"c",1.3,"t"],["7",143.462,69.69,2.6,2.6,"c",1.3,"t"],["8",138.462,69.69,2.6,2.6,"c",1.3,"t"],["9",133.462,69.69,2.6,2.6,"c",1.3,"t"],["10",128.462,69.69,2.6,2.6,"c",1.3,"t"]],"lp":[[0.0,0.0],[5.0,0.0],[10.0,0.0],[15.0,0.0],[20.0,0.0],[25.0,0.0],[30.0,0.0],[35.0,0.0],[40.0,0.0],[45.0,0.0]]},{"r":"J2","f":"TerminalBlock_Phoenix_PT-1,5-4-5.0-H_1x04_P5.00mm_Horizontal","v":"Screw_Terminal_01x04","x":117.462,"y":69.69,"a":180.0,"s":"F","p":[["1",117.462,69.69,2.6,2.6,"r",1.3,"t"],["2",112.462,69.69,2.6,2.6,"c",1.3,"t"],["3",107.462,69.69,2.6,2.6,"c",1.3,"t"],["4",102.462,69.69,2.6,2.6,"c",1.3,"t"]],"lp":[[0.0,0.0],[5.0,0.0],[10.0,0.0],[15.0,0.0]]},{"r":"J7","f":"Molex_Micro-Fit_3.0_43045-2400_2x12_P3.00mm_Horizontal","v":"Conn_02x12_Top_Bottom","x":150.882,"y":80.27,"a":180.0,"s":"F","p":[["",148.722,84.59,3.0,3.0,"c",3.0,"n"],["",120.022,84.59,3.0,3.0,"c",3.0,"n"],["1",150.882,80.27,1.5,1.5,"r",1.02,"t"],["2",147.882,80.27,1.5,1.5,"c",1.02,"t"],["3",144.882,80.27,1.5,1.5,"c",1.02,"t"],["4",141.882,80.27,1.5,1.5,"c",1.02,"t"],["5",138.882,80.27,1.5,1.5,"c",1.02,"t"],["6",135.882,80.27,1.5,1.5,"c",1.02,"t"],["7",132.882,80.27,1.5,1.5,"c",1.02,"t"],["8",129.882,80.27,1.5,1.5,"c",1.02,"t"],["9",126.882,80.27,1.5,1.5,"c",1.02,"t"],["10",123.882,80.27,1.5,1.5,"c",1.02,"t"],["11",120.882,80.27,1.5,1.5,"c",1.02,"t"],["12",117.882,80.27,1.5,1.5,"c",1.02,"t"],["13",150.882,77.27,1.5,1.5,"c",1.02,"t"],["14",147.882,77.27,1.5,1.5,"c",1.02,"t"],["15",144.882,77.27,1.5,1.5,"c",1.02,"t"],["16",141.882,77.27,1.5,1.5,"c",1.02,"t"],["17",138.882,77.27,1.5,1.5,"c",1.02,"t"],["18",135.882,77.27,1.5,1.5,"c",1.02,"t"],["19",132.882,77.27,1.5,1.5,"c",1.02,"t"],["20",129.882,77.27,1.5,1.5,"c",1.02,"t"],["21",126.882,77.27,1.5,1.5,"c",1.02,"t"],["22",123.882,77.27,1.5,1.5,"c",1.02,"t"],["23",120.882,77.27,1.5,1.5,"c",1.02,"t"],["24",117.882,77.27,1.5,1.5,"c",1.02,"t"]],"lp":[[2.16,-4.32],[30.86,-4.32],[0.0,0.0],[3.0,0.0],[6.0,0.0],[9.0,0.0],[12.0,0.0],[15.0,0.0],[18.0,0.0],[21.0,0.0],[24.0,0.0],[27.0,0.0],[30.0,0.0],[33.0,0.0],[0.0,3.0],[3.0,3.0],[6.0,3.0],[9.0,3.0],[12.0,3.0],[15.0,3.0],[18.0,3.0],[21.0,3.0],[24.0,3.0],[27.0,3.0],[30.0,3.0],[33.0,3.0]]},{"r":"H1","f":"MountingHole_3.2mm_M3_Pad_Via","v":"MountingHole_Pad","x":92.962,"y":85.19,"a":0.0,"s":"F","p":[["1",92.962,85.19,6.4,6.4,"c",3.2,"t"],["1",95.362,85.19,0.8,0.8,"c",0.5,"t"],["1",94.659,86.887,0.8,0.8,"c",0.5,"t"],["1",92.962,87.59,0.8,0.8,"c",0.5,"t"],["1",91.265,86.887,0.8,0.8,"c",0.5,"t"],["1",90.562,85.19,0.8,0.8,"c",0.5,"t"],["1",91.265,83.493,0.8,0.8,"c",0.5,"t"],["1",92.962,82.79,0.8,0.8,"c",0.5,"t"],["1",94.659,83.493,0.8,0.8,"c",0.5,"t"]],"lp":[[0.0,0.0],[2.4,0.0],[1.697,1.697],[0.0,2.4],[-1.697,1.697],[-2.4,0.0],[-1.697,-1.697],[0.0,-2.4],[1.697,-1.697]]},{"r":"JP1","f":"SolderJumper-3_P1.3mm_Open_RoundedPad1.0x1.5mm","v":"SolderJumper_3_Open","x":160.762,"y":94.69,"a":180.0,"s":"F","p":[["1",162.062,94.69,1.0,0.5,"c",0,"s"],["3",159.462,94.69,1.0,0.5,"c",0,"s"],["2",160.762,94.69,1.0,1.5,"r",0,"s"]],"lp":[[-1.3,0.0],[1.3,0.0],[0.0,0.0]]},{"r":"M1","f":"FanPinHeader_1x04_P2.54mm_Vertical","v":"Fan_Tacho_PWM","x":164.462,"y":78.69,"a":270.0,"s":"F","p":[["1",164.462,78.69,2.03,1.73,"r",1.02,"t"],["2",164.462,81.23,2.03,1.73,"o",1.02,"t"],["3",164.462,83.77,2.03,1.73,"o",1.02,"t"],["4",164.462,86.31,2.03,1.73,"o",1.02,"t"],["",166.622,83.77,1.1,1.1,"c",1.1,"n"]],"lp":[[0.0,0.0],[2.54,0.0],[5.08,0.0],[7.62,0.0],[5.08,-2.16]]},{"r":"TP1","f":"TestPoint_Plated_Hole_D2.0mm","v":"TestPoint","x":171.462,"y":88.69,"a":0.0,"s":"F","p":[["1",171.462,88.69,3.0,3.0,"c",2.0,"t"]],"lp":[[0.0,0.0]]},{"r":"TP2","f":"TestPoint_Plated_Hole_D2.0mm","v":"TestPoint","x":171.462,"y":95.515,"a":0.0,"s":"F","p":[["1",171.462,95.515,3.0,3.0,"c",2.0,"t"]],"lp":[[0.0,0.0]]}],"o":[[[89.46,60.69],[91.46,60.69],[175.46,60.69],[175.57,60.7],[175.67,60.71],[175.77,60.74],[175.87,60.78],[175.96,60.82],[176.05,60.88],[176.13,60.95],[176.21,61.02],[176.27,61.1],[176.33,61.19],[176.38,61.28],[176.41,61.38],[176.44,61.48],[176.46,61.59],[176.46,61.69],[176.46,98.69],[176.46,98.79],[176.44,98.9],[176.41,99.0],[176.38,99.1],[176.33,99.19],[176.27,99.28],[176.21,99.36],[176.13,99.43],[176.05,99.5],[175.96,99.56],[175.87,99.6],[175.77,99.64],[175.67,99.67],[175.57,99.68],[175.46,99.69],[157.46,99.69],[157.36,99.68],[157.25,99.67],[157.15,99.64],[157.06,99.6],[156.96,99.56],[156.87,99.5],[156.79,99.43],[156.72,99.36],[156.65,99.28],[156.6,99.19],[156.55,99.1],[156.51,99.0],[156.48,98.9],[156.47,98.79],[156.46,98.69],[156.46,90.69],[156.46,90.59],[156.44,90.48],[156.41,90.38],[156.38,90.28],[156.33,90.19],[156.27,90.1],[156.21,90.02],[156.13,89.95],[156.05,89.88],[155.96,89.82],[155.87,89.78],[155.77,89.74],[155.67,89.71],[155.57,89.7],[155.46,89.69],[91.46,89.69],[89.46,89.69],[89.36,89.68],[89.25,89.67],[89.15,89.64],[89.06,89.6],[88.96,89.56],[88.87,89.5],[88.79,89.43],[88.72,89.36],[88.65,89.28],[88.6,89.19],[88.55,89.1],[88.51,89.0],[88.48,88.9],[88.47,88.79],[88.46,88.69],[88.46,61.69],[88.47,61.59],[88.48,61.48],[88.51,61.38],[88.55,61.28],[88.6,61.19],[88.65,61.1],[88.72,61.02],[88.79,60.95],[88.87,60.88],[88.96,60.82],[89.06,60.78],[89.15,60.74],[89.25,60.71],[89.36,60.7],[89.46,60.69]]]}};
const $ = id => document.getElementById(id);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const canvas = $('obGl'), viewerEl = $('obViewer'), labelsEl = $('obLabels');
if (!canvas || !window.THREE || !THREE.OrbitControls) return;

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); }
catch (e) { viewerEl.insertAdjacentHTML('beforeend', '<p style="position:absolute;inset:auto 12px 60px;font:13px var(--f-body);color:var(--muted)">Tu navegador no pudo iniciar WebGL; usa las tablas de abajo.</p>'); return; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputEncoding = THREE.sRGBEncoding;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 900);
const controls = new THREE.OrbitControls(camera, canvas);
controls.enableDamping = true; controls.dampingFactor = 0.08;
controls.minDistance = 8; controls.maxDistance = 260;
controls.maxPolarAngle = Math.PI;
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9690, 1.05));
const sun = new THREE.DirectionalLight(0xffffff, 0.95); sun.position.set(-40, 90, 60); scene.add(sun);
const fill = new THREE.DirectionalLight(0xbcd7ff, 0.35); fill.position.set(50, 30, -40); scene.add(fill);
const under = new THREE.DirectionalLight(0xffffff, 0.55); under.position.set(10, -80, 30); scene.add(under);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 1 }));
ground.rotation.x = -Math.PI / 2; ground.position.y = -13; scene.add(ground);
function applyTheme() {
  scene.background = new THREE.Color(cssv('--scene-bg') || '#dce5e1');
  ground.material.color.set(cssv('--ground') || '#cbd6d1').convertSRGBToLinear();
}
applyTheme();
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ---------- helpers ---------- */
function mat(c, o = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: o.r ?? 0.6, metalness: o.m ?? 0 });
  m.color = new THREE.Color(c).convertSRGBToLinear();
  m.emissive = new THREE.Color(c).convertSRGBToLinear();
  m.emissiveIntensity = 0;
  if (o.op) { m.transparent = true; m.opacity = o.op; }
  if (o.ds) m.side = THREE.DoubleSide;
  return m;
}
const box = (w, h, d, c, o) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, o));
const cyl = (rt, rb, h, c, o, seg = 20) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(c, o));
function put(m, x, y, z) { m.position.set(x, y, z); return m; }
function textTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
}
function label(w, d, lines, color, y, px = 64) {
  const tex = textTex(Math.round(w * px), Math.round(d * px), (g, W, H) => {
    g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
    const n = lines.length; const fs = Math.min(H / (n + 0.6), W / (Math.max(...lines.map(s => s.length)) * 0.62));
    g.font = `600 ${fs}px "IBM Plex Mono",ui-monospace,monospace`;
    lines.forEach((s, i) => g.fillText(s, W / 2, H * (i + 1) / (n + 1)));
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; return m;
}
const GOLD = () => mat('#d6b24a', { m: 0.85, r: 0.3 });
const SILV = () => mat('#c5cbd0', { m: 0.85, r: 0.3 });
const HOLE = '#0a0a0a';
const TOP = 0, BOT = -1.6;

/* ---------- construcción de una placa ---------- */
const BOARDS = {};
function buildBoard(key, cfg) {
  const D = DATA[key];
  const root = new THREE.Group(); root.rotation.y = cfg.rotY || 0; scene.add(root);
  const all = D.o[0]; const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const size = { w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  const comps = {}; const getC = r => D.c.find(c => c.r === r);
  const W = (x, y, h = 0) => V(x - cx, h, y - cy);

  /* PCB */
  const shape = new THREE.Shape();
  all.forEach(([x, y], i) => i ? shape.lineTo(x - cx, y - cy) : shape.moveTo(x - cx, y - cy));
  D.c.filter(c => /^H/.test(c.r)).forEach(c => {
    const dr = Math.max(...c.p.map(p => p[6])); const h = new THREE.Path();
    h.absarc(c.x - cx, c.y - cy, dr / 2, 0, Math.PI * 2, true); shape.holes.push(h);
  });
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.6, bevelEnabled: false, curveSegments: 16 });
  geo.rotateX(Math.PI / 2);
  const pcb = new THREE.Mesh(geo, mat('#1c6a52', { r: 0.5 }));
  root.add(pcb);
  root.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: 0x0b3a2c })));

  /* pads de cobre */
  const copper = mat('#d2b25a', { m: 0.6, r: 0.35 });
  D.c.forEach(c => {
    const sw = ((c.a % 180) + 180) % 180 === 90;
    c.p.forEach(p => {
      const [n, x, y, w0, h0, sh, dr, kind] = p;
      const w = sw ? h0 : w0, h = sw ? w0 : h0;
      const faces = [];
      if (c.s === 'F' || kind === 't') faces.push(0.03);
      if (c.s === 'B' || kind === 't') faces.push(BOT - 0.03);
      faces.forEach(yy => {
        let m;
        if (sh === 'r') m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, h), copper);
        else { m = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.06, 20), copper); m.scale.z = h / w; }
        m.position.set(x - cx, yy, y - cy); if (sh === 'o' || sh === 'r') m.rotation.y = 0;
        root.add(m);
        if (dr > 0 && !/^H/.test(c.r)) { const d = new THREE.Mesh(new THREE.CylinderGeometry(dr / 2, dr / 2, 0.08, 16), new THREE.MeshBasicMaterial({ color: HOLE })); d.position.set(x - cx, yy + (yy > 0 ? 0.01 : -0.01), y - cy); root.add(d); }
      });
    });
  });

  /* utilidades de marco local */
  function frameAB(ax, ay, bx, by, cxy) {
    const dx = bx - ax, dz = by - ay, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
    const th = Math.atan2(-uz, ux);
    const g = new THREE.Group(); g.position.set(cxy[0] - cx, 0, cxy[1] - cy); g.rotation.y = th;
    const c = Math.cos(th), s = Math.sin(th);
    return {
      g, th, L,
      loc: (x, y) => { const wx = x - cxy[0], wz = y - cxy[1]; return [wx * c - wz * s, wx * s + wz * c]; },
      toW: (lx, y, lz) => V(g.position.x + lx * c + lz * s, y, g.position.z - lx * s + lz * c)
    };
  }
  const padOf = (c, n) => c.p.find(p => p[0] === String(n));
  const register = (c, g, anc = {}) => {
    root.add(g);
    const pts = c.p.map(p => W(p[1], p[2]));
    const ctr = pts.reduce((a, b) => a.add(b), V(0, 0, 0)).multiplyScalar(1 / Math.max(1, pts.length));
    comps[c.r] = { g, c, anc: Object.assign({ c: ctr.clone().setY(c.s === 'B' ? BOT : 4) }, anc) };
  };
  const wire = (g, lx, lz, y0, y1, r = 0.28) => { const m = cyl(r, r, y1 - y0, '#c5cbd0', { m: 0.8, r: 0.35 }, 8); m.position.set(lx, (y0 + y1) / 2, lz); g.add(m); return m; };
  const wireH = (g, x0, x1, lz, y, r = 0.28) => { const m = cyl(r, r, Math.abs(x1 - x0), '#c5cbd0', { m: 0.8, r: 0.35 }, 8); m.rotation.z = Math.PI / 2; m.position.set((x0 + x1) / 2, y, lz); g.add(m); };

  /* ---- DIP ---- */
  function mDIP(c) {
    const n = c.p.length, h = n / 2, P = k => padOf(c, k);
    const p1 = P(1), ph = P(h), ph1 = P(h + 1), pn = P(n);
    const cxy = [(p1[1] + ph[1] + ph1[1] + pn[1]) / 4, (p1[2] + ph[2] + ph1[2] + pn[2]) / 4];
    const F = frameAB(p1[1], p1[2], ph[1], ph[2], cxy), g = F.g;
    const L = h * 2.54 - 0.5, Wd = 6.35, H = 4.4, y0 = 0.6, top = y0 + H;
    g.add(put(box(L, H, Wd, '#1b1b1d', { r: 0.5 }), 0, y0 + H / 2, 0));
    c.p.forEach(p => {
      const [lx, lz] = F.loc(p[1], p[2]), s = Math.sign(lz);
      wire(g, lx, lz, BOT, y0 + 1.3, 0.22);
      const len = Math.abs(lz) - Wd / 2 + 0.35;
      const sh = box(0.5, 0.3, len, '#c5cbd0', { m: 0.8 }); sh.position.set(lx, y0 + 1.3, s * (Wd / 2 - 0.35 + len / 2)); g.add(sh);
    });
    const nt = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.14, 24, 1, false, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x050505 }));
    nt.position.set(-L / 2, top, 0); g.add(nt);
    const s1 = Math.sign(F.loc(p1[1], p1[2])[1]);
    g.add(put(cyl(0.45, 0.45, 0.1, '#d5d5d5'), -L / 2 + 1.5, top + 0.02, s1 * (Wd / 2 - 1.3)));
    const lb = label(L - 3, 2.4, cfg.chip[c.r] || [c.v], '#c9c9c9', top + 0.03); lb.position.x = 0.6; g.add(lb);
    register(c, g, { notch: F.toW(-L / 2, top, 0), pin1: F.toW(-L / 2 + 1.2, top, s1 * (Wd / 2 - 1.2)) });
  }
  /* ---- resistencia axial ---- */
  const CODE = ['#111', '#7a3b12', '#d62d20', '#f08a1a', '#e8d21e', '#2a9d3f', '#2563d6', '#8a3fd1', '#8a8a8a', '#f4f4f4'];
  function bandsOf(v) {
    const m = /^([\d.]+)\s*([kKmM]?)/.exec(v); if (!m) return ['#7a3b12', '#111', '#d62d20'];
    let val = parseFloat(m[1]) * (m[2] === 'k' || m[2] === 'K' ? 1000 : m[2] === 'M' ? 1e6 : 1);
    let e = 0; while (val >= 100) { val /= 10; e++; } while (val < 10 && val > 0 && e > -2) { val *= 10; e--; }
    const d = String(Math.round(val)).padStart(2, '0');
    return [CODE[+d[0]], CODE[+d[1]], e >= 0 ? CODE[e] : '#c9a227'];
  }
  function mAxial(c) {
    const a = c.p[0], b = c.p[1], cxy = [(a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    const F = frameAB(a[1], a[2], b[1], b[2], cxy), g = F.g;
    const Lb = 6.3, R = 1.25, yc = R + 0.4;
    const body = cyl(R, R, Lb, '#cdb98a', { r: 0.55 }); body.rotation.z = Math.PI / 2; body.position.y = yc; g.add(body);
    const bc = bandsOf(c.v).concat(['#c9a227']);
    bc.forEach((col, i) => { const bd = cyl(R + 0.04, R + 0.04, 0.45, col, { r: 0.5 }); bd.rotation.z = Math.PI / 2; bd.position.set(-Lb / 2 + 1.0 + i * 0.95 + (i === 3 ? 0.9 : 0), yc, 0); g.add(bd); });
    [a, b].forEach((p, i) => { const [lx, lz] = F.loc(p[1], p[2]); wire(g, lx, lz, BOT, yc); wireH(g, lx, lx * 0.0 + (i ? Lb / 2 : -Lb / 2), lz, yc); });
    register(c, g);
  }
  /* ---- disco cerámico ---- */
  function mDisc(c) {
    const a = c.p[0], b = c.p[1], cxy = [(a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    const F = frameAB(a[1], a[2], b[1], b[2], cxy), g = F.g;
    const d = cyl(2.5, 2.5, 2.5, '#d98a2b', { r: 0.5 }, 28); d.rotation.x = Math.PI / 2; d.position.y = 4.0; g.add(d);
    const lb = label(3, 2, [c.v.replace('pF', '')], '#3a2a10', 0); lb.rotation.x = 0; lb.position.set(0, 4.0, 1.27); g.add(lb);
    [a, b].forEach(p => { const [lx, lz] = F.loc(p[1], p[2]); wire(g, lx, lz, BOT, 3.6); });
    register(c, g);
  }
  /* ---- cristal HC49 ---- */
  function mCrystal(c) {
    const a = c.p[0], b = c.p[1], cxy = [(a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    const F = frameAB(a[1], a[2], b[1], b[2], cxy), g = F.g;
    const r = 2.3, l = 2.9, s = new THREE.Shape();
    s.moveTo(-l, -r); s.lineTo(l, -r); s.absarc(l, 0, r, -Math.PI / 2, Math.PI / 2, false); s.lineTo(-l, r); s.absarc(-l, 0, r, Math.PI / 2, Math.PI * 1.5, false);
    const gg = new THREE.ExtrudeGeometry(s, { depth: 12.2, bevelEnabled: false, curveSegments: 14 }); gg.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(gg, mat('#c9ced2', { m: 0.9, r: 0.28 })); m.position.y = 0.6; g.add(m);
    [a, b].forEach(p => { const [lx, lz] = F.loc(p[1], p[2]); wire(g, lx, lz, BOT, 1.0); });
    register(c, g);
  }
  /* ---- diodo DO-41 ---- */
  function mDiode(c) {
    const a = padOf(c, 1), b = padOf(c, 2), cxy = [(a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    const F = frameAB(a[1], a[2], b[1], b[2], cxy), g = F.g;
    const Lb = 5.2, R = 1.4, yc = 1.9;
    const body = cyl(R, R, Lb, '#1b1b1d', { r: 0.5 }); body.rotation.z = Math.PI / 2; body.position.y = yc; g.add(body);
    const band = cyl(R + 0.04, R + 0.04, 1.0, '#d8dadc', { r: 0.4 }); band.rotation.z = Math.PI / 2; band.position.set(-Lb / 2 + 0.7, yc, 0); g.add(band);
    [a, b].forEach((p, i) => { const [lx, lz] = F.loc(p[1], p[2]); wire(g, lx, lz, BOT, yc); wireH(g, lx, i ? Lb / 2 : -Lb / 2, lz, yc); });
    register(c, g, { k: F.toW(-Lb / 2 + 0.7, yc + R + 0.3, 0), a: F.toW(Lb / 2, yc + R + 0.3, 0) });
  }
  /* ---- electrolítico radial ---- */
  function mElectro(c) {
    const a = padOf(c, 1), b = padOf(c, 2), D = parseFloat(/D([\d.]+)mm/.exec(c.f)[1]), R = D / 2, H = D >= 8 ? 12.5 : 7.5;
    const mx = (a[1] + b[1]) / 2, my = (a[2] + b[2]) / 2;
    const g = new THREE.Group(); g.position.set(mx - cx, 0, my - cy);
    let ux = b[1] - a[1], uz = b[2] - a[2]; const L = Math.hypot(ux, uz); ux /= L; uz /= L;
    g.add(put(cyl(R, R, H, '#22406f', { r: 0.45 }, 32), 0, 0.6 + H / 2, 0));
    g.add(put(cyl(R - 0.45, R - 0.45, 0.12, '#33598f', { r: 0.4 }, 32), 0, 0.6 + H + 0.02, 0));
    [0, Math.PI / 2].forEach(rt => { const k = box(R * 1.1, 0.14, 0.12, '#0f2038'); k.rotation.y = rt; k.position.y = 0.6 + H + 0.06; g.add(k); });
    const sg = new THREE.CylinderGeometry(R + 0.03, R + 0.03, H - 0.7, 28, 1, true, Math.atan2(ux, uz) - 0.6, 1.2);
    g.add(put(new THREE.Mesh(sg, mat('#e9e9e9', { r: 0.4, ds: true })), 0, 0.6 + H / 2 - 0.1, 0));
    const px = -ux * (R - 1.0), pz = -uz * (R - 1.0), plus = new THREE.Group();
    plus.add(box(1.5, 0.15, 0.32, '#f2f2f2')); plus.add(box(0.32, 0.15, 1.5, '#f2f2f2')); plus.position.set(px, 0.6 + H + 0.1, pz); g.add(plus);
    [a, b].forEach(p => wire(g, p[1] - mx, p[2] - my, BOT, 0.8, 0.25));
    register(c, g, { plus: W(a[1], a[2], 0.6 + H + 1.5), minus: W(b[1], b[2], 0.6 + H + 1.5) });
  }
  /* ---- bornera Phoenix PT-1,5 (entrada de cables = +y local del footprint) ---- */
  function mTerminal(c) {
    const n = c.p.length, p1 = padOf(c, 1), pn = padOf(c, n), cxy = [(p1[1] + pn[1]) / 2, (p1[2] + pn[2]) / 2];
    const F = frameAB(p1[1], p1[2], pn[1], pn[2], cxy), g = F.g, th = c.a * Math.PI / 180;
    const e = [Math.sin(th), Math.cos(th)];
    const zc = [Math.sin(F.th), Math.cos(F.th)];
    const se = Math.sign(e[0] * zc[0] + e[1] * zc[1]) || 1;
    const Lb = n * 5.0, Hb = 9.4, Db = 10.0, zo = 0.5 * se, y0 = 0.4;
    g.add(put(box(Lb, Hb, Db, '#2f9e57', { r: 0.5 }), 0, y0 + Hb / 2, zo));
    c.p.forEach((p, i) => {
      const [lx, lz] = F.loc(p[1], p[2]);
      g.add(put(box(3.1, 3.1, 0.5, '#101512'), lx, y0 + 3.3, zo + se * (Db / 2 + 0.01)));
      g.add(put(cyl(1.55, 1.55, 0.7, '#cfd4d7', { m: 0.8, r: 0.3 }), lx, y0 + Hb + 0.2, zo - se * 1.2));
      g.add(put(box(2.4, 0.2, 0.45, '#2a2f32'), lx, y0 + Hb + 0.58, zo - se * 1.2));
      if (i > 0) g.add(put(box(0.12, Hb * 0.86, Db * 0.9, '#1f7a43'), lx - 2.5, y0 + Hb / 2, zo));
      wire(g, lx, lz, BOT, y0 + 0.5, 0.45);
    });
    register(c, g, { entry: F.toW(0, y0 + 3.3, zo + se * (Db / 2 + 3.5)) });
  }
  /* ---- header de pines ---- */
  function mHeader(c) {
    const xsP = c.p.map(p => p[1]), ysP = c.p.map(p => p[2]);
    const x0 = Math.min(...xsP) - 1.27, x1 = Math.max(...xsP) + 1.27, y0 = Math.min(...ysP) - 1.27, y1 = Math.max(...ysP) + 1.27;
    const g = new THREE.Group(), bot = c.s === 'B', yb = bot ? BOT - 2.5 : 0;
    g.add(put(box(x1 - x0, 2.5, y1 - y0, '#17181a', { r: 0.5 }), (x0 + x1) / 2 - cx, yb + 1.25, (y0 + y1) / 2 - cy));
    c.p.forEach(p => {
      const lo = bot ? yb - 6 : BOT - 0.5, hi = bot ? 1.6 : 2.5 + 6;
      const m = box(0.64, hi - lo, 0.64, '#d6b24a', { m: 0.85, r: 0.3 }); m.position.set(p[1] - cx, (lo + hi) / 2, p[2] - cy); g.add(m);
    });
    const p1 = padOf(c, 1);
    register(c, g, { p1: W(p1[1], p1[2], bot ? BOT - 9.5 : 10) });
  }
  /* ---- D-sub 15 HD hembra, horizontal ---- */
  function mDsub(c) {
    const g = new THREE.Group(); g.position.set(c.x - cx, 0, c.y - cy); g.rotation.y = c.a * Math.PI / 180;
    const xc = -4.4, yb = 1.0, hh = 8.2;
    const trap = (wt, wb, h, ox = 0, oy = 0) => { const s = new THREE.Shape(); s.moveTo(-wb / 2 + ox, oy); s.lineTo(wb / 2 + ox, oy); s.lineTo(wt / 2 + ox, oy + h); s.lineTo(-wt / 2 + ox, oy + h); s.closePath(); return s; };
    const outer = trap(16.9, 14.4, hh, xc, yb); outer.holes.push(trap(15.2, 12.9, hh - 1.7, xc, yb + 0.85));
    const eg = new THREE.ExtrudeGeometry(outer, { depth: 9.0, bevelEnabled: false });
    const shell = new THREE.Mesh(eg, mat('#bfc6cb', { m: 0.9, r: 0.3 })); shell.position.z = 10.25; g.add(shell);
    g.add(put(box(31, 12.6, 0.9, '#aeb6bb', { m: 0.9, r: 0.35 }), xc, 6.3, 9.8));
    g.add(put(box(17.4, hh + 0.6, 9.4, '#2b2e31', { r: 0.6 }), xc, yb + (hh + 0.6) / 2, 5.0));
    const ins = new THREE.Mesh(new THREE.ExtrudeGeometry(trap(14.8, 12.5, hh - 2.1, xc, yb + 1.05), { depth: 6.8, bevelEnabled: false }), mat('#2f6fd0', { r: 0.5 })); ins.position.z = 10.4; g.add(ins);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) {
      const hx = xc + (k - 2) * 2.29 + (r === 1 ? 1.145 : 0) - 0.0, hy = yb + 1.05 + (hh - 2.1) / 2 + (1 - r) * 1.98;
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.55, 14), new THREE.MeshBasicMaterial({ color: 0x07131f })); hole.position.set(hx, hy, 17.22); g.add(hole);
    }
    const mouth = new THREE.Vector3(xc, yb + hh / 2, 19.6);
    const cs = Math.cos(g.rotation.y), sn = Math.sin(g.rotation.y);
    const toW = (lx, y, lz) => V(g.position.x + lx * cs + lz * sn, y, g.position.z - lx * sn + lz * cs);
    register(c, g, { mouth: toW(mouth.x, mouth.y + 1.5, mouth.z + 2) });
  }
  /* ---- Molex Micro-Fit 2x12, ángulo recto ---- */
  function mMolex(c) {
    const g = new THREE.Group(); g.position.set(c.x - cx, 0, c.y - cy); g.rotation.y = c.a * Math.PI / 180;
    const xm = 16.5, Lb = 37.6, Hb = 9.2, z0 = -9.3, z1 = 4.3;
    g.add(put(box(Lb, Hb, z1 - z0, '#ece8dc', { r: 0.6 }), xm, 0.4 + Hb / 2, (z0 + z1) / 2));
    for (let i = 0; i < 12; i++) for (let r = 0; r < 2; r++) {
      const hx = i * 3.0, hy = 0.4 + 2.9 + r * 3.0 + 0.4;
      g.add(put(box(2.5, 2.5, 0.5, '#1c1c1c'), hx, hy, z0 - 0.01));
    }
    g.add(put(box(Lb - 2, 0.9, 5.5, '#ddd8c9', { r: 0.7 }), xm, 0.4 + Hb + 0.3, z0 + 3.2));
    c.p.forEach(p => { const lx = c.lp[c.p.indexOf(p)][0], lz = c.lp[c.p.indexOf(p)][1]; if (p[0] !== '') wire(g, lx, lz, BOT, 0.6, 0.3); });
    const cs = Math.cos(g.rotation.y), sn = Math.sin(g.rotation.y);
    const toW = (lx, y, lz) => V(g.position.x + lx * cs + lz * sn, y, g.position.z - lx * sn + lz * cs);
    register(c, g, { mouth: toW(xm, 5, z0 - 3), p1: toW(0, 2.2, z0 - 1.5), p13: toW(0, 9.8, z0 - 1.5) });
  }
  /* ---- jack 3,5 mm horizontal ---- */
  function mJack(c) {
    const g = new THREE.Group(); g.position.set(c.x - cx, 0, c.y - cy); g.rotation.y = c.a * Math.PI / 180;
    g.add(put(box(6.4, 5.4, 13.0, '#1f2022', { r: 0.55 }), 1.0, 0.2 + 2.7, 5.0));
    const br = cyl(3.0, 3.0, 3.4, '#9aa1a6', { m: 0.85, r: 0.3 }, 28); br.rotation.x = Math.PI / 2; br.position.set(1.0, 3.2, -2.9); g.add(br);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(1.5, 20), new THREE.MeshBasicMaterial({ color: 0x050505 })); hole.rotation.y = Math.PI; hole.position.set(1.0, 3.2, -4.62); g.add(hole);
    const cs = Math.cos(g.rotation.y), sn = Math.sin(g.rotation.y);
    register(c, g, { mouth: V(g.position.x + 1.0 * cs + (-6.5) * sn, 6.5, g.position.z - 1.0 * sn + (-6.5) * cs) });
  }
  /* ---- cabezal de ventilador 1x4 ---- */
  function mFan(c) {
    const g = new THREE.Group(); g.position.set(c.x - cx, 0, c.y - cy); g.rotation.y = c.a * Math.PI / 180;
    g.add(put(box(10.4, 6.2, 5.8, '#ede9e0', { r: 0.6 }), 3.81, 0.4 + 3.1, 0.3));
    for (let i = 0; i < 4; i++) g.add(put(box(1.7, 0.2, 1.7, '#161616'), i * 2.54, 6.65, 0.3));
    g.add(put(box(10.4, 2.6, 1.0, '#d9d5ca', { r: 0.6 }), 3.81, 0.4 + 6.2 + 1.3 - 0.9, -2.7));
    const cs = Math.cos(g.rotation.y), sn = Math.sin(g.rotation.y);
    const toW = (lx, y, lz) => V(g.position.x + lx * cs + lz * sn, y, g.position.z - lx * sn + lz * cs);
    c.p.forEach((p, i) => { if (p[0] !== '') wire(g, c.lp[i][0], c.lp[i][1], BOT, 0.6, 0.3); });
    register(c, g, { key: toW(3.81, 9.5, -2.7) });
  }

  D.c.forEach(c => {
    if (/^H/.test(c.r) || /^(JP|TP)/.test(c.r)) { comps[c.r] = { g: null, c, anc: { c: W(c.x, c.y, c.s === 'B' ? BOT : 2) } }; return; }
    if (/DIP/.test(c.f)) return mDIP(c);
    if (/^R_Axial/.test(c.f)) return mAxial(c);
    if (/^C_Disc/.test(c.f)) return mDisc(c);
    if (/Crystal/.test(c.f)) return mCrystal(c);
    if (/^D_/.test(c.f)) return mDiode(c);
    if (/^CP_Radial/.test(c.f)) return mElectro(c);
    if (/^TerminalBlock/.test(c.f)) return mTerminal(c);
    if (/^PinHeader/.test(c.f)) return mHeader(c);
    if (/^DSUB/.test(c.f)) return mDsub(c);
    if (/^Molex/.test(c.f)) return mMolex(c);
    if (/^Jack/.test(c.f)) return mJack(c);
    if (/^FanPinHeader/.test(c.f)) return mFan(c);
  });
  /* pad por número, en coordenadas de la placa */
  root.updateMatrixWorld(true);
  const padW = (ref, n, h = 0) => { const p = padOf(getC(ref), n); return W(p[1], p[2], h); };
  return { key, root, comps, W, padW, size, cfg, anchors: (r, k) => comps[r].anc[k] };
}

/* ---------- pasos ---------- */
const G = '#0e8a5d', R = '#d93a2f', B = '#2563d6', O = '#b45309';
const CFG = {
  j20: { rotY: -Math.PI / 2, chip: { U1: ['ATMEGA328P-PU', 'AVR 20PU'], U2: ['LCC110', 'OptoMOS'] }, name: 'J20 · adaptador de video' },
  j22: { rotY: 0, chip: {}, name: 'J22 · audio, botón y LEDs' },
  dc: { rotY: 0, chip: {}, name: 'Down Converter' }
};
const hl = (...a) => a;
const STEPS = {
  j20: [
    { t: 'Vista general', f: 'all', d: 128, tilt: 62, hi: [], tags: [],
      b: '<p>La placa se ve como en su render: <b>bornera J1 arriba</b>, borde curvo con el header J2 a la derecha y DB15 abajo.</p><p>Los dos chips (U1 y U2) llevan el pin 1 hacia el <b>borde curvo</b>. Recorre los pasos para ver cada componente.</p>' },
    { t: 'U1 · ATmega328P', f: ['U1'], d: 52, tilt: 60, hi: ['U1'], tags: [{ a: ['U1', 'pin1'], t: 'Pin 1 · muesca', c: G }],
      b: '<p>Pin 1 (pad cuadrado) en el extremo derecho de la fila superior, la del lado de J1. La <b>muesca del chip apunta al borde curvo</b>.</p><p>Usa zócalo DIP-28: así puedes grabarlo en el protoboard y cambiarlo después.</p>' },
    { t: 'U2 · LCC110', f: ['U2'], d: 34, tilt: 60, hi: ['U2'], tags: [{ a: ['U2', 'pin1'], t: 'Pin 1 · muesca', c: G }],
      b: '<p>Misma orientación que U1: pin 1 a la derecha, <b>muesca hacia el borde curvo</b>. Es el relé de estado sólido; no se programa.</p>' },
    { t: 'D1 y D2 · diodos Schottky', f: ['D1', 'D2'], d: 40, tilt: 58, hi: ['D1', 'D2'],
      tags: [{ a: ['D1', 'k'], t: 'K · cátodo (franja)', c: R }, { a: ['D2', 'k'], t: 'K · cátodo (franja)', c: R }, { a: ['D1', 'a'], t: 'A', c: B }, { a: ['D2', 'a'], t: 'A', c: B }],
      b: '<p>La <b>franja plateada (cátodo, «K») va hacia la izquierda</b>, hacia el interior de la placa. El ánodo queda del lado del header J2. El pad cuadrado es el cátodo.</p>' },
    { t: 'C3 · 470 µF', f: ['C3'], d: 40, tilt: 58, hi: ['C3'], tags: [{ a: ['C3', 'plus'], t: '+ (pata larga)', c: R }, { a: ['C3', 'minus'], t: '− (franja)', c: B }],
      b: '<p>El <b>«+» (pad cuadrado, pata larga) va hacia arriba</b>, del lado de U2. La franja con «−» queda hacia el DB15.</p>' },
    { t: 'J1 · bornera de 6', f: ['J1'], d: 58, tilt: 50, az: 150, hi: ['J1'], tags: [{ p: ['J1', 1], h: 11, t: '1 · BOTON ENC.', c: G }, { p: ['J1', 6], h: 11, t: '6 · LED ENC.', c: B }, { a: ['J1', 'entry'], t: 'entrada de cables', c: O }],
      b: '<p>Los cables entran por el <b>borde superior</b> y los tornillos miran hacia arriba. Pin 1 = BOTON ENC. (a la derecha).</p><p>De derecha a izquierda: BOTON ENC., SENSE, −10V, PROT, DCO, LED ENC..</p>' },
    { t: 'J3 · cabezal ISP', f: ['J3'], d: 34, tilt: 58, hi: ['J3'], tags: [{ p: ['J3', 1], h: 11, t: '1 · MISO', c: G }, { p: ['J3', 2], h: 11, t: '2 · 5V', c: R }, { p: ['J3', 5], h: 11, t: '5 · RESET', c: B }],
      b: '<p>Pin 1 (cuadrado) = MISO. Pines 1–6: MISO, 5V, SCK, MOSI, RESET, GND (ICSP estándar). No tiene llave: guíate por el cuadrado y la serigrafía.</p>' },
    { t: 'J5 · cabezal 2×3', f: ['J5'], d: 34, tilt: 58, hi: ['J5'], tags: [{ p: ['J5', 1], h: 11, t: '1 · VGA SDA', c: G }, { p: ['J5', 6], h: 11, t: '6 · PB1', c: B }],
      b: '<p>Pin 1 (cuadrado) = VGA SDA. Pines 1–6: VGA SDA, VGA SCL, SERIAL RX, PB0, SERIAL TX, PB1. <b>No tiene GND</b>.</p>' },
    { t: 'J4 · DB15 hembra', f: ['J4'], d: 62, tilt: 48, az: -40, hi: ['J4'], tags: [{ a: ['J4', 'mouth'], t: 'boca (sale por el borde)', c: O }],
      b: '<p>Va en la cara superior, con la boca saliendo por el <b>borde diagonal inferior</b> (zona «VGA»). Solo encaja de una forma.</p>' },
    { t: 'J2 · cara inferior', f: ['J2'], d: 62, tilt: 40, bottom: true, hi: ['J2'], tags: [{ p: ['J2', 1], h: -10.5, t: '1 · SDA', c: G }, { p: ['J2', 19], h: -10.5, t: '19 · LINE SENSE', c: B }],
      b: '<p>El header 2×10 va en la <b>cara inferior</b>. Pin 1 (cuadrado) = SDA, en el extremo cercano al DB15.</p><p>Fila del pin 1: SDA, GND, DCO, PROT, H-SYNC, V-SYNC, BLUE, GREEN, RED, LINE SENSE.</p>' },
    { t: 'Sin polaridad', f: ['R1', 'R2', 'R3', 'R4', 'C1', 'C2', 'Y1'], d: 80, tilt: 58, hi: ['R1', 'R2', 'R3', 'R4', 'C1', 'C2', 'Y1'],
      tags: ['R1', 'R2', 'R3', 'R4', 'C1', 'C2', 'Y1'].map(r => ({ r, t: r, c: '#52625b' })),
      b: '<p>R1–R3 (10 k), R4 (220 Ω), C1/C2 (22 pF) y Y1 (cristal HC49-U de pie) se montan en cualquier sentido. Los solder jumpers JP1–JP3 tampoco tienen polaridad.</p>' }
  ],
  j22: [
    { t: 'Vista general', f: 'all', d: 96, tilt: 60, hi: [], tags: [],
      b: '<p>Terminal J2 abajo, jack J3 a la derecha y header J1 en la <b>cara inferior</b>. Esta vista corresponde al PCB Rev 2 del repo.</p>' },
    { t: 'J2 · bornera de 10', f: ['J2'], d: 66, tilt: 55, hi: ['J2'], tags: [{ p: ['J2', 1], h: 11, t: '1 · +AC', c: G }, { p: ['J2', 10], h: 11, t: '10 · +R', c: B }, { a: ['J2', 'entry'], t: 'entrada de cables', c: O }],
      b: '<p>Los cables entran por el <b>borde inferior</b> y los tornillos miran hacia arriba. Pin 1 (cuadrado) = +AC, a la izquierda.</p><p>De izquierda a derecha: +AC, −AC, LED VERDE, BOTON ENC., LED AMBAR, GND, −L, +L, −R, +R.</p>' },
    { t: 'J3 · jack 3,5 mm', f: ['J3'], d: 40, tilt: 52, hi: ['J3'], tags: [{ a: ['J3', 'mouth'], t: 'boca hacia el borde', c: O }],
      b: '<p>Pegado al borde derecho, con la boca hacia el <b>borde inferior</b>. Solo encaja de una forma (micrófono).</p>' },
    { t: 'J4 · cabezal 2×3', f: ['J4'], d: 34, tilt: 58, hi: ['J4'], tags: [{ p: ['J4', 1], h: 11, t: '1 · H2 RIGHT', c: G }, { p: ['J4', 6], h: 11, t: '6 · H1 LEFT', c: B }],
      b: '<p>Pin 1 (cuadrado) arriba a la izquierda. Pines 1–6: H2 RIGHT, H2 LEFT, H2 SENSE, H1 SENSE, H1 RIGHT, H1 LEFT.</p>' },
    { t: 'C1 · 1 µF', f: ['C1'], d: 30, tilt: 58, hi: ['C1'], tags: [{ a: ['C1', 'plus'], t: '+ (pata larga)', c: R }, { a: ['C1', 'minus'], t: '− (franja)', c: B }],
      b: '<p>El <b>«+» (pad cuadrado, pata larga) va hacia abajo</b>, del lado del terminal J2.</p>' },
    { t: 'J1 · cara inferior', f: ['J1'], d: 78, tilt: 40, bottom: true, hi: ['J1'], tags: [{ p: ['J1', 1], h: -10.5, t: '1 · pin 1 (cuadrado)', c: G }, { p: ['J1', 25], h: -10.5, t: '25', c: B }],
      b: '<p>El header 2×13 va en la <b>cara inferior</b>. Pin 1 (cuadrado) en el extremo derecho, fila inferior vista desde arriba.</p>' },
    { t: 'Sin polaridad y jumpers', f: ['R1', 'R2', 'R3', 'JP1', 'JP2', 'JP3'], d: 70, tilt: 56, bottom: true, hi: ['R1', 'R2', 'R3'],
      tags: [{ r: 'JP1', h: -4, t: 'JP1', c: '#52625b' }, { r: 'JP2', h: -4, t: 'JP2 · 3 pads', c: '#52625b' }, { r: 'JP3', h: -4, t: 'JP3 · no soldar', c: R }],
      b: '<p>R1, R2 (220 Ω) y R3 (2,2 k) no tienen polaridad. JP1–JP3 son solder jumpers en la cara inferior: JP2 tiene 3 pads con el central común, y <b>JP3 es solo de prueba</b> (no lo sueldes en uso normal).</p>' }
  ],
  dc: [
    { t: 'Vista general', f: 'all', d: 124, tilt: 60, hi: [], tags: [],
      b: '<p>Borneras J1 y J2 arriba, Molex J7 al centro y ventilador M1 con los puntos de prueba a la derecha.</p>' },
    { t: 'J1 · bornera de 10', f: ['J1'], d: 70, tilt: 50, az: 150, hi: ['J1'], tags: [{ p: ['J1', 1], h: 11, t: '1 · GND', c: G }, { p: ['J1', 10], h: 11, t: '10 · +15V STNBY', c: B }, { a: ['J1', 'entry'], t: 'entrada de cables', c: O }],
      b: '<p>Los cables entran por el <b>borde superior</b> y los tornillos miran hacia arriba. Pin 1 (cuadrado) = GND, a la derecha.</p><p>De derecha a izquierda: GND, +12V, +5V, +3.3V, +8V STNBY/+12V ON, +15V STNBY/+24 ON.</p>' },
    { t: 'J2 · bornera de 4', f: ['J2'], d: 38, tilt: 50, az: 150, hi: ['J2'], tags: [{ p: ['J2', 1], h: 11, t: '1 · DCO', c: G }, { p: ['J2', 4], h: 11, t: '4 · +AC', c: B }],
      b: '<p>Misma orientación que J1. Pin 1 (cuadrado) = DCO, a la derecha. De derecha a izquierda: DCO, PT, −AC, +AC.</p>' },
    { t: 'J7 · Molex Micro-Fit 2×12', f: ['J7'], d: 78, tilt: 50, hi: ['J7'], tags: [{ a: ['J7', 'p1'], t: '1 (fila inferior)', c: G }, { a: ['J7', 'p13'], t: '13 (fila superior)', c: B }, { a: ['J7', 'mouth'], t: 'boca de acoplamiento', c: O }],
      b: '<p>Ángulo recto: el cuerpo se extiende hacia el borde inferior y la <b>boca de acoplamiento mira hacia abajo</b>. Pin 1 en el extremo derecho.</p><p>Compra la serie <b>43045</b>; algunos listados genéricos traen 43020.</p>' },
    { t: 'M1 · ventilador 1×4', f: ['M1'], d: 30, tilt: 55, hi: ['M1'], tags: [{ p: ['M1', 1], h: 11, t: '1 · GND', c: G }, { a: ['M1', 'key'], t: 'guía / rampa', c: O }],
      b: '<p>Pin 1 (cuadrado) arriba. La guía del conector queda del <b>lado derecho</b>; el cable sale hacia el borde derecho. En la foto instalada, el cable negro (GND) va arriba.</p>' },
    { t: 'JP1 · 5 V / 12 V', f: ['JP1'], d: 34, tilt: 62, hi: [], tags: [{ p: ['JP1', 3], h: 3, t: '5V', c: G }, { p: ['JP1', 1], h: 3, t: '12V', c: B }, { p: ['JP1', 2], h: 8, t: 'al ventilador', c: '#52625b' }],
      b: '<p>El pad central va al ventilador. Suelda el lado <b>izquierdo</b> para 5 V o el <b>derecho</b> para 12 V.</p>' },
    { t: 'TP1 y TP2', f: ['TP1', 'TP2'], d: 36, tilt: 58, hi: [], tags: [{ r: 'TP1', h: 4, t: 'TP1', c: '#52625b' }, { r: 'TP2', h: 4, t: 'TP2', c: '#52625b' }],
      b: '<p>Puntos de prueba: no tienen orientación.</p>' }
  ]
};

/* ---------- interfaz ---------- */
let cur = 0, board = 'j20', showAll = false, autoMove = true, visible = true;
const goal = { p: V(0, 90, 80), t: V(0, 0, 0) };
const tags = [];
const stepsEl = $('obSteps');
const built = {};
function ensure(key) { if (!built[key]) built[key] = buildBoard(key, CFG[key]); return built[key]; }

function stepPos(B_, tg) {
  if (tg.a) return B_.root.localToWorld(B_.anchors(tg.a[0], tg.a[1]).clone());
  if (tg.p) return B_.root.localToWorld(B_.padW(tg.p[0], tg.p[1], tg.h));
  return B_.root.localToWorld(B_.anchors(tg.r, 'c').clone().setY(tg.h ?? 7));
}
function makeTags(B_, s) {
  labelsEl.innerHTML = ''; tags.length = 0;
  (s.tags || []).forEach(tg => {
    const el = document.createElement('div'); el.className = 'tag'; el.style.display = 'none'; el.style.setProperty('--c', tg.c); el.textContent = tg.t;
    labelsEl.appendChild(el); tags.push({ el, pos: stepPos(B_, tg), bottom: !!s.bottom });
  });
}
function focusPoint(B_, s) {
  if (s.f === 'all') return B_.root.localToWorld(V(0, 0, 0));
  const pts = s.f.map(r => B_.comps[r].anc.c.clone().setY(0));
  const c = pts.reduce((a, b) => a.add(b), V(0, 0, 0)).multiplyScalar(1 / pts.length);
  return B_.root.localToWorld(c);
}
function camGoal() {
  const B_ = ensure(board), s = STEPS[board][cur], t = focusPoint(B_, s);
  const w = viewerEl.clientWidth || 600, h = viewerEl.clientHeight || 400;
  const k = 1 + Math.max(0, 1.3 - w / h) * 0.8, tilt = (s.tilt || 58) * Math.PI / 180, d = s.d * k * (s.f === 'all' ? 1 : 1.3);
  const az = (s.az || 0) * Math.PI / 180, hz = d * Math.cos(tilt);
  goal.t.copy(t);
  goal.p.set(t.x + hz * Math.sin(az), t.y + (s.bottom ? -1 : 1) * d * Math.sin(tilt), t.z + hz * Math.cos(az));
  autoMove = true;
}
function setStep(i, scroll) {
  const L = STEPS[board]; cur = Math.max(0, Math.min(L.length - 1, i));
  stepsEl.querySelectorAll('.step').forEach((li, j) => {
    li.classList.toggle('active', j === cur);
    li.querySelector('.head').setAttribute('aria-expanded', j === cur ? 'true' : 'false');
  });
  $('obStep').textContent = `Paso ${cur + 1} de ${L.length}`;
  $('obTitle').textContent = L[cur].t;
  $('obPrev').disabled = cur === 0; $('obNext').disabled = cur === L.length - 1;
  makeTags(ensure(board), L[cur]);
  camGoal();
  if (scroll && window.innerWidth < 980) { const li = stepsEl.children[cur]; if (li) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}
function buildSteps() {
  stepsEl.innerHTML = '';
  STEPS[board].forEach((s, i) => {
    const li = document.createElement('li'); li.className = 'step';
    li.innerHTML = `<button class="head" type="button" aria-expanded="false"><span class="n">${i + 1}</span><span>${s.t}</span></button><div class="body">${s.b}</div>`;
    li.querySelector('.head').addEventListener('click', () => setStep(i, true));
    stepsEl.appendChild(li);
  });
}
function setBoard(key) {
  board = key; Object.keys(built).forEach(k => built[k].root.visible = false);
  ensure(key).root.visible = true;
  document.querySelectorAll('[data-board]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.board === key)));
  document.querySelectorAll('[data-board-tbl]').forEach(d => { d.hidden = d.dataset.boardTbl !== key; });
  buildSteps(); setStep(0);
  const t = camGoalSnap();
}
function camGoalSnap() { camera.position.copy(goal.p); controls.target.copy(goal.t); autoMove = false; }
document.querySelectorAll('[data-board]').forEach(b => b.addEventListener('click', () => { setBoard(b.dataset.board); }));
$('obPrev').addEventListener('click', () => setStep(cur - 1));
$('obNext').addEventListener('click', () => setStep(cur + 1));
const btnAll = $('obAll');
btnAll.addEventListener('click', () => {
  showAll = !showAll; btnAll.setAttribute('aria-pressed', String(showAll));
  const B_ = ensure(board);
  if (showAll) {
    labelsEl.innerHTML = ''; tags.length = 0;
    STEPS[board].forEach(s => (s.tags || []).forEach(tg => {
      const el = document.createElement('div'); el.className = 'tag'; el.style.display = 'none'; el.style.setProperty('--c', tg.c); el.textContent = tg.t;
      labelsEl.appendChild(el); tags.push({ el, pos: stepPos(B_, tg), bottom: !!s.bottom });
    }));
  } else makeTags(B_, STEPS[board][cur]);
});
$('obTop').addEventListener('click', () => { const B_ = ensure(board), t = B_.root.localToWorld(V(0, 0, 0)); goal.t.copy(t); goal.p.set(t.x, 150, t.z + 0.1); autoMove = true; });
$('obBottom').addEventListener('click', () => { const B_ = ensure(board), t = B_.root.localToWorld(V(0, 0, 0)); goal.t.copy(t); goal.p.set(t.x, -150, t.z + 0.1); autoMove = true; });
controls.addEventListener('start', () => { autoMove = false; });

function resize() {
  const w = viewerEl.clientWidth, h = viewerEl.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', () => { resize(); camGoal(); });
if (window.ResizeObserver) new ResizeObserver(resize).observe(viewerEl);
if (window.IntersectionObserver) new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.01 }).observe(viewerEl);

camera.position.set(0, 90, 80); resize();
setBoard('j20');
const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) camGoalSnap();
const clock = new THREE.Clock(), tmp = V(0, 0, 0);
function frame() {
  requestAnimationFrame(frame);
  if (!visible) return;
  const t = clock.getElapsedTime(), pulse = 0.5 + 0.5 * Math.sin(t * 4.2);
  if (autoMove) {
    if (reduce) { camera.position.copy(goal.p); controls.target.copy(goal.t); autoMove = false; }
    else { camera.position.lerp(goal.p, 0.08); controls.target.lerp(goal.t, 0.08); if (camera.position.distanceTo(goal.p) < 0.05) autoMove = false; }
  }
  controls.update();
  const B_ = built[board], hi = (STEPS[board][cur].hi || []);
  Object.keys(B_.comps).forEach(r => {
    const o = B_.comps[r].g; if (!o) return;
    const on = !showAll && hi.indexOf(r) >= 0, glow = on ? 0.12 + 0.3 * pulse : 0;
    o.traverse(m => { if (m.isMesh && m.material.emissive && m.material.emissiveIntensity !== undefined) m.material.emissiveIntensity = glow; });
  });
  const w = viewerEl.clientWidth, h = viewerEl.clientHeight;
  tags.forEach(tg => {
    if (tg.bottom !== (camera.position.y < 0)) { tg.el.style.display = 'none'; return; }
    tmp.copy(tg.pos).project(camera);
    if (tmp.z > 1 || Math.abs(tmp.x) > 1.1 || Math.abs(tmp.y) > 1.1) { tg.el.style.display = 'none'; return; }
    tg.el.style.display = '';
    tg.el.style.transform = `translate(${((tmp.x * 0.5 + 0.5) * w).toFixed(1)}px,${((-tmp.y * 0.5 + 0.5) * h).toFixed(1)}px) translate(-50%,-110%)`;
  });
  renderer.render(scene, camera);
}
frame();
window.__ob = { setBoard, setStep: i => setStep(i), snap: camGoalSnap, ready: true };
})();


}
}};
