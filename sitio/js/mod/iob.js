/* Identificación y conexión de los botones del panel IO (generado). */
(window.MBMOD=window.MBMOD||{}).iob={css:":host{--card:#fff;--tx:#1d2129;--mu:#5d6572;--bd:#d9dde3;--brd:#e8ebef;--ac:#2563eb;display:block;color:var(--tx);font:15px/1.45 system-ui,sans-serif}\n:host([data-theme=\"dark\"]){--card:#1e2127;--tx:#eceef2;--mu:#a0a8b5;--bd:#333843;--brd:#262b33;--ac:#6ea0ff}\n*{box-sizing:border-box}\nmain{max-width:1100px;margin:auto;padding:18px}h1{font-size:21px;margin:0 0 4px}h2{font-size:16px;margin:0 0 8px}\np{margin:4px 0}.mu{color:var(--mu);font-size:13px}\n.card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px;margin-top:14px}\n.tabs button{font:inherit;padding:6px 18px;border:1px solid var(--bd);background:var(--card);color:var(--tx);border-radius:20px;cursor:pointer;margin-right:6px}\n.tabs button[aria-pressed=true]{background:var(--ac);border-color:var(--ac);color:#fff}\n#v2 text{paint-order:stroke;stroke:var(--brd);stroke-width:4px}#v2 rect+text{stroke:none}.pl{overflow-x:auto;margin-bottom:14px}.pl svg{width:100%;min-width:680px;display:block}.pl h3{font-size:14px;margin:10px 0 6px}#v2{overflow-x:auto}#v2 svg{min-width:760px;width:100%;display:block}#v3{height:520px;touch-action:none;cursor:grab}#v3 canvas{display:block}\ntable{border-collapse:collapse;width:100%}td{padding:7px 6px;border-top:1px solid var(--brd);vertical-align:top;font-size:14px}\ntr.w{cursor:pointer}tr.w.on{background:var(--brd)}.dot{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;border:1px solid #8886}\nselect{font:inherit;background:var(--card);color:var(--tx);border:1px solid var(--bd);border-radius:8px;padding:3px}\n.roles label{display:inline-block;margin:6px 16px 0 0}.warn{border-left:4px solid #e8912d}ul{margin:6px 0;padding-left:20px}\n",html:"<div class=\"card\"><h2>Identificar los cables del panel IO</h2>\n<p>El orden de los hilos del conector no está documentado. Mídelo en tu placa antes de conectar nada.</p>\n<svg viewBox=\"0 0 420 150\" style=\"max-width:420px;width:100%\" role=\"img\" aria-label=\"Conector rojo con el hilo azul en un extremo y tres grises\">\n<rect x=\"20\" y=\"14\" width=\"60\" height=\"124\" rx=\"6\" fill=\"#c9505a\"/>\n<g stroke-width=\"7\" fill=\"none\"><path d=\"M70 36 H200\" stroke=\"#2f6fe0\"/><path d=\"M70 62 H200\" stroke=\"#9aa1ab\"/><path d=\"M70 88 H200\" stroke=\"#868d97\"/><path d=\"M70 114 H200\" stroke=\"#727983\"/></g>\n<g fill=\"#e8c35a\"><circle cx=\"52\" cy=\"36\" r=\"6\"/><circle cx=\"52\" cy=\"62\" r=\"6\"/><circle cx=\"52\" cy=\"88\" r=\"6\"/><circle cx=\"52\" cy=\"114\" r=\"6\"/></g>\n<g font-size=\"14\" fill=\"var(--tx)\"><text x=\"212\" y=\"41\">Azul</text><text x=\"212\" y=\"67\">Gris 1 (junto al azul)</text><text x=\"212\" y=\"93\">Gris 2</text><text x=\"212\" y=\"119\">Gris 3</text></g></svg>\n<ol><li>Desconecta el cable de todo. La placa de botones queda enchufada a su cable.</li>\n<li>Pon el multímetro en continuidad (símbolo de sonido) y junta las puntas: debe sonar.</li>\n<li>Toca dos contactos del conector rojo. Si las puntas no entran, usa una aguja o un pin Dupont en cada una, sin que se toquen entre sí.</li>\n<li>Con cada par, prueba tres veces: sin pulsar, pulsando ▶ y pulsando el botón de onda. Anota cuándo suena.</li></ol>\n<table id=\"meas\"></table><p id=\"res\" style=\"font-weight:700\"></p>\n<p class=\"mu\">Si nada suena en ningún par, mide en ohmios (puede haber una resistencia en serie): busca el par cuyo valor cambia al pulsar.</p>\n<h2 style=\"margin-top:14px\">Asignación</h2><p class=\"mu\">Se completa sola con la tabla; también puedes cambiarla a mano. <b>En el montaje de referencia: ▶ Gris 1, onda Gris 2, común Gris 3; el azul queda libre.</b> Tus colores pueden ser otros.</p>\n<div class=\"roles\" id=\"roles\"></div><p class=\"mu\" id=\"dup\" style=\"color:#d9480f\"></p></div>\n<div class=\"card\"><div class=\"tabs\"><button id=\"b2\" aria-pressed=\"true\">Esquema 2D</button><button id=\"b3\" aria-pressed=\"false\">Modelo 3D</button></div>\n<div id=\"v2\"></div><div id=\"v3\" hidden></div><p class=\"mu\" id=\"info\">3D: arrastra para girar, rueda o pellizco para acercar. Las posiciones son esquemáticas.</p></div>\n<div class=\"card\"><h2>Dónde va cada cable</h2><p class=\"mu\">Los colores son los de los cables Dupont del montaje de referencia. Toca una etiqueta para resaltarlo; en el teléfono, desliza hacia los lados.</p><div id=\"pl\"></div></div>\n<div class=\"card\"><h2>Lista de cables</h2><p class=\"mu\">Marca cada uno al terminarlo.</p><table id=\"tab\"></table>\n<ul><li><b>Divisor:</b> J5-5 sale a 5 V. 2,2 kΩ en serie hacia el pin 10 y otra de 2,2 kΩ del pin 10 al pin 20 (GND). Con dos de 10 kΩ también sirve; no mezcles los valores.</li>\n<li><b>Común de los botones:</b> va al pin 9 de la Pi. Es la misma tierra que J3-6, porque J3-6 se une al pin 14.</li></ul></div>",data:null,run:function(document,window,requestAnimationFrame,getComputedStyle,localStorage){

const IMG={j20:[1616,1034,'sitio/img/io_j20.jpg']};
const HN=["Azul","Gris 1","Gris 2","Gris 3"], HC=["#2f6fe0","#9aa1ab","#868d97","#727983"];
let st={roles:{play:1,com:3,b2:2},done:{},m:{}};
try{const s=JSON.parse(localStorage.getItem("mbiob"));if(s&&s.roles)st=Object.assign(st,s)}catch(e){}
const save=()=>{try{localStorage.setItem("mbiob",JSON.stringify(st))}catch(e){}};
let sel=null;
// terminal: [x2,y2, x3,y3,z3, texto]
const T={
 "p4":[800,110,"Pin 4"],"p6":[800,150,"Pin 6"],"p8":[800,200,"Pin 8"],"p9":[800,265,"Pin 9"],"p10":[800,240,"Pin 10"],"p16":[800,385,"Pin 16"],"p20":[800,412,"Pin 20"],"j225":[460,505,"J2-5"],"p11":[800,290,"Pin 11"],"p14":[800,340,"Pin 14"],"j2":[800,440,"J2"],
 "j53":[460,190,"J5-3 RX"],"j54":[460,230,"J5-4 ▶"],"j55":[460,150,"J5-5 TX"],"j36":[460,290,"J3-6 GND"],"j11":[460,360,"J1-1"],
 "j224":[460,480,"J2-4"],"vcc":[800,540,"VCC"],"gnd":[800,580,"GND"],
 "h0":[190,190,""],"h1":[190,230,""],"h2":[190,270,""],"h3":[190,310,""]};
const pin=n=>[-31+Math.floor((n-1)/2)*4-6, 9, (n%2?-22:-18)];
const P3={p4:pin(4),p6:pin(6),p8:pin(8),p9:pin(9),p10:pin(10),p16:pin(16),p20:pin(20),j225:[-48,14,-66],p11:pin(11),p14:pin(14),j2:[-36,7,20],
 j55:[62,14,-72],j53:[78,14,-72],j54:[70,14,-72],j36:[88,14,-60],j11:[52,14,-60],j224:[-60,14,-66],vcc:[88,8,46],gnd:[88,8,58],
 h0:[-104,9,42],h1:[-104,9,48],h2:[-104,9,54],h3:[-104,9,60]};
function wires(){const r=st.roles;const ids=['pl','cm','b2','sg','rx','tx'];return [
 {id:"v",a:"p4",b:"vcc",c:"#e03131",n:"+5 V al amplificador",f:"Pi pin 4",t:"Amplificador VCC",x:900},
 {id:"g",a:"p6",b:"gnd",c:"#555b66",n:"GND del amplificador",f:"Pi pin 6",t:"Amplificador GND",x:930},
 {id:"rx",a:"j55",b:"p10",c:"#e0a800",n:"Serie: J20 → Pi",f:"J20 J5-5",t:"Pi pin 10, con divisor a pin 20",x:640},
 {id:"tx",a:"p8",b:"j53",c:"#2f9e44",n:"Serie: Pi → J20",f:"Pi pin 8",t:"J20 J5-3",x:610},
 {id:"sg",a:"p14",b:"j36",c:"#343a40",n:"Tierra común",f:"Pi pin 14",t:"J20 J3-6",x:580},
 {id:"pl",a:"h"+r.play,b:"j54",c:"#7b2ff2",n:"Botón ▶",f:"Panel IO, "+HN[r.play],t:"J20 J5-4",x:320},
 {id:"cm",a:"h"+r.com,b:"p9",c:"#8d6e53",n:"Común de botones",f:"Panel IO, "+HN[r.com],t:"Pi pin 9 (GND)",x:350},
 {id:"b2",a:"h"+r.b2,b:"p11",c:"#f76707",n:"Botón 2 (onda)",f:"Panel IO, "+HN[r.b2],t:"Pi pin 11 (GPIO17)",x:680,path:y=>`M190 ${y} H260 V400 H680 V290 H800`},
 {id:"am",a:"p16",b:"j225",c:"#d6336c",n:"LED ámbar (opcional)",f:"Pi pin 16 (GPIO23)",t:"J22 J2-5",x:665,path:y=>`M800 ${y} H665 V505 H460`},
 {id:"fr",a:"j224",b:"j2",c:"#1c7ed6",n:"Botón frontal a la Pi",f:"J22 J2-4",t:"Pi J2, con diodo D2",x:640},
 {id:"fd",a:"j224",b:"j11",c:"#0c9c9c",n:"Frontal a la J20 (verifica que esté)",f:"J22 J2-4",t:"J20 J1-1, directo",x:540}].filter(w=>ids.includes(w.id))}
function ends(w){return [w.a,w.b]}
function draw2(){
 const W=wires(),on=sel&&W.find(w=>w.id===sel);
 const box=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--brd)" stroke="var(--bd)"/><text x="${x+w/2}" y="${y+19}" text-anchor="middle" font-weight="700" font-size="13" fill="var(--tx)">${t}</text>`;
 let s=`<svg viewBox="0 0 960 620" font-family="system-ui">`+box(40,140,150,200,"Panel IO")+box(400,110,120,280,"Placa J20")+box(800,60,80,400,"Pi 5");
 W.forEach(w=>{const a=T[w.a],b=T[w.b],o=!sel||sel===w.id;
  let d=w.path?w.path(a[1]):`M${a[0]} ${a[1]} H${w.x} V${b[1]} H${b[0]}`;
  if(w.id==="fd")d=`M460 480 H540 V360 H460`;
  s+=`<g data-w="${w.id}" style="cursor:pointer" opacity="${o?1:.12}"><path d="${d}" fill="none" stroke="transparent" stroke-width="14"/><path d="${d}" fill="none" stroke="${w.c}" stroke-width="${sel===w.id?6:3.5}" stroke-linejoin="round"/>`;
  if(w.id==="rx")s+=`<rect x="538" y="141" width="44" height="18" rx="3" fill="var(--card)" stroke="${w.c}" stroke-width="2"/><text x="560" y="154" font-size="11" text-anchor="middle" fill="var(--tx)">2,2 kΩ</text><path d="M740 240 V268 M740 298 V412 H800" fill="none" stroke="${w.c}" stroke-width="2.5" stroke-dasharray="5 4"/><rect x="718" y="268" width="44" height="30" rx="3" fill="var(--card)" stroke="${w.c}" stroke-width="2"/><text x="740" y="287" font-size="11" text-anchor="middle" fill="var(--tx)">2,2 kΩ</text><circle cx="740" cy="240" r="4" fill="${w.c}"/>`;
  if(w.id==="fr")s+=`<g transform="translate(720,440)"><rect x="-22" y="-11" width="44" height="22" rx="3" fill="#222"/><rect x="-16" y="-11" width="7" height="22" fill="#ddd"/><text y="28" font-size="12" text-anchor="middle" fill="var(--tx)">D2 · banda ← J22</text></g>`;
  s+=`</g>`;});
 Object.keys(T).filter(k=>/^(h\d|j5\d|j36|p8|p9|p10|p11|p14|p20)$/.test(k)).forEach(k=>{const t=T[k],hi=on&&ends(on).concat(on.id==="rx"?["p20"]:[]).includes(k),h=k[0]==="h"&&k.length===2;
  let fill="var(--card)";if(hi)fill=on.c;
  s+=`<circle cx="${t[0]}" cy="${t[1]}" r="${hi?9:6}" fill="${h&&!hi?HC[+k[1]]:fill}" stroke="${hi?"var(--tx)":"var(--mu)"}" stroke-width="2"/>`;
  if(h){const i=+k[1],r=st.roles,role=r.play===i?"▶":r.com===i?"COM":r.b2===i?"Botón 2":"libre";s+=`<text x="${t[0]-14}" y="${t[1]+4}" text-anchor="end" font-size="12.5" fill="var(--tx)">${HN[i]} · ${role}</text>`;}
  else{const left=t[0]===460;s+=`<text x="${left?t[0]+12:t[0]+12}" y="${t[1]+4}" font-size="12.5" font-weight="${hi?700:400}" fill="var(--tx)">${t[2]}</text>`;}});
 document.getElementById("v2").innerHTML=s+"</svg>";
}
let R,S,C,G,hits=[],th=-.35,ph=.92,ra=330;
function label(t){const c=document.createElement("canvas"),x=c.getContext("2d");x.font="bold 30px system-ui";const w=x.measureText(t).width+22;c.width=w;c.height=44;x.font="bold 30px system-ui";x.fillStyle="rgba(20,22,28,.85)";x.fillRect(0,0,w,44);x.fillStyle="#fff";x.fillText(t,11,33);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));s.scale.set(w*.17,44*.17,1);s.renderOrder=9;return s}
const V=a=>new THREE.Vector3(a[0],a[1],a[2]);
function box(p,w,h,d,col){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:col}));m.position.set(p[0],p[1],p[2]);return m}
function init3(){
 const host=document.getElementById("v3");R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));host.appendChild(R.domElement);
 S=new THREE.Scene();C=new THREE.PerspectiveCamera(40,1,1,2000);S.add(new THREE.HemisphereLight(0xffffff,0x444455,.95));const d=new THREE.DirectionalLight(0xffffff,.45);d.position.set(100,200,150);S.add(d);
 S.add(box([0,-2,0],260,2,180,0x9aa1ab));
 [[-6,1,0,90,2,56,0x1f7a4d],[70,6,-66,56,3,30,0x2a8a55],[-104,2,51,26,3,44,0x7a5a2e]].forEach(a=>S.add(box(a.slice(0,3),a[3],a[4],a[5],a[6])));
 S.add(box([-13,4,-20],84,5,10,0x15171b));[[30,9,16],[30,9,-2],[30,9,-18]].forEach(p=>S.add(box(p,17,14,13,0xb8bec8)));
 S.add(box([-106,6,32],8,6,8,0x15171b));S.add(box([-106,6,70],8,6,8,0x15171b));
 [["Panel IO",-104,30,51],["J20",70,34,-78],["Raspberry Pi 5",10,30,14]].forEach(a=>{const s=label(a[0]);s.position.set(a[1],a[2],a[3]);S.add(s)});
 let drag=null,mv=0;const el=R.domElement,pts=new Map();let pd=0;
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);drag=[e.clientX,e.clientY];mv=0;pd=0};
 el.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,e);
  if(pts.size===2){const [a,b]=[...pts.values()],n=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pd)ra=Math.max(90,Math.min(600,ra*pd/n));pd=n;mv=99;cam();return}
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=[e.clientX,e.clientY];mv+=Math.abs(dx)+Math.abs(dy);th-=dx*.007;ph=Math.max(.15,Math.min(1.45,ph-dy*.006));cam()};
 el.onpointerup=el.onpointercancel=e=>{pts.delete(e.pointerId);if(e.type==="pointerup"&&mv<6){const r=el.getBoundingClientRect(),m=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(m,C);const h=rc.intersectObjects(hits)[0];pick(h?h.object.userData.w:null)}};
 el.addEventListener("wheel",e=>{e.preventDefault();ra=Math.max(90,Math.min(600,ra*(e.deltaY>0?1.1:.9)));cam()},{passive:false});
 window.addEventListener("resize",size);draw3();size();
}
function size(){if(!R)return;const h=document.getElementById("v3");if(!h.clientWidth)return;R.setSize(h.clientWidth,h.clientHeight);C.aspect=h.clientWidth/h.clientHeight;C.updateProjectionMatrix();if(C.aspect<1.2)ra=Math.max(ra,330/C.aspect*.9);cam()}
function cam(){C.position.set(ra*Math.sin(ph)*Math.sin(th),ra*Math.cos(ph),ra*Math.sin(ph)*Math.cos(th));C.lookAt(0,0,0);R.render(S,C)}
function draw3(){
 if(!R)return;if(G)S.remove(G);G=new THREE.Group();hits=[];
 const W=wires(),on=sel&&W.find(w=>w.id===sel),used=new Set();
 const tube=(pts,col,id,rad)=>{const o=!sel||sel===id,m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,rad,8),new THREE.MeshLambertMaterial({color:col,transparent:!o,opacity:o?1:.1}));m.userData.w=id;G.add(m);hits.push(m)};
 W.forEach((w,i)=>{const a=V(P3[w.a]),b=V(P3[w.b]),up=26+i*4,m=a.clone().add(b).multiplyScalar(.5);m.y=up+14;const rad=sel===w.id?2.1:1.3;
  tube([a,a.clone().add(new THREE.Vector3(0,14,0)),m,b.clone().add(new THREE.Vector3(0,14,0)),b],w.c,w.id,rad);ends(w).forEach(k=>used.add(k));
  if(w.id==="rx"){const g=V(P3.p20);tube([b,b.clone().add(new THREE.Vector3(14,16,-8)),g.clone().add(new THREE.Vector3(-8,12,8)),g],w.c,w.id,.8)}
  if(w.id==="fr"){const s=label("D2");s.position.copy(m);s.position.y-=2;s.material.opacity=!sel||sel==="fr"?1:.15;G.add(s)}
  if(w.id==="rx"){const s=label("2 × 2,2 kΩ");s.position.copy(m);s.material.opacity=!sel||sel==="rx"?1:.15;G.add(s)}});
 Object.keys(P3).filter(k=>/^(h\d|j5\d|j36|p8|p9|p10|p11|p14|p20)$/.test(k)).forEach(k=>{const hi=on&&ends(on).concat(on.id==="rx"?["p20"]:[]).includes(k),h=k[0]==="h";
  const m=new THREE.Mesh(new THREE.SphereGeometry(hi?3.4:1.8,12,10),new THREE.MeshLambertMaterial({color:hi?on.c:h?HC[+k[1]]:0xe8c35a,emissive:hi?on.c:0}));m.position.copy(V(P3[k]));G.add(m);
  if(hi){const s=label(h?HN[+k[1]]:(k[0]==="p"?T[k][2]:T[k][2]));s.position.copy(V(P3[k]));s.position.y+=9;G.add(s)}});
 S.add(G);R.render(S,C);
}
const PAIRS=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const OPT=[["","sin medir"],["no","no suena"],["play","al pulsar ▶"],["onda","al pulsar onda"],["si","siempre"]];
function meas(){
 document.getElementById("meas").innerHTML=PAIRS.map(([a,b])=>{const k=a+""+b;return `<tr><td>${HN[a]} + ${HN[b]}</td><td>Suena: <select data-m="${k}" aria-label="${HN[a]} + ${HN[b]}">${OPT.map(([v,t])=>`<option value="${v}" ${(st.m[k]||"")===v?"selected":""}>${t}</option>`).join("")}</select></td></tr>`}).join("");
 document.getElementById("res").textContent=deduce().msg;
}
function deduce(){
 const f=v=>PAIRS.filter(([a,b])=>st.m[a+""+b]===v),P=f("play"),O=f("onda"),S=f("si"),nm=p=>p.map(i=>HN[i]).join(" + ");
 const fix=S.length?" Ojo: "+S.map(nm).join(", ")+" suena siempre; esos hilos ya están unidos.":"";
 if(!P.length||!O.length) return {msg:(Object.values(st.m).some(Boolean)?"Falta encontrar el par de ▶ o el de onda.":"")+fix};
 if(P.length>1||O.length>1) return {msg:"Hay más de un par para un mismo botón: repite la medición."+fix};
 const com=P[0].filter(i=>O[0].includes(i));
 if(com.length===1){const c=com[0],r={com:c,play:P[0].find(i=>i!==c),b2:O[0].find(i=>i!==c)};
  return {r,msg:`Común: ${HN[c]} · ▶: ${HN[r.play]} · Onda: ${HN[r.b2]}.`+fix}}
 if(!com.length) return {msg:`Los botones no comparten hilo. Une un hilo de ${nm(P[0])} con uno de ${nm(O[0])}: ese empalme es el común (J3-6). Los otros dos van a J5-4 (el de ▶) y al pin 11 (el de onda).`+fix};
 return {msg:"Los dos botones dan el mismo par: repite la medición."+fix};
}
function places(){
 const C={};wires().forEach(w=>C[w.id]=w.c);
 const op=id=>!sel||sel===id?1:.15;
 const tag=(id,px,py,tx,ty,text,fs,rad)=>{const w=text.length*fs*.56+fs*1.6,h=fs*1.8;
  return `<g data-w="${id}" style="cursor:pointer" opacity="${op(id)}"><path d="M${px} ${py} L${tx} ${ty}" stroke="#fff" stroke-width="${fs*.3}"/><path d="M${px} ${py} L${tx} ${ty}" stroke="${C[id]}" stroke-width="${fs*.17}"/><circle cx="${px}" cy="${py}" r="${rad}" fill="none" stroke="#fff" stroke-width="${rad*.62}"/><circle cx="${px}" cy="${py}" r="${rad}" fill="none" stroke="${C[id]}" stroke-width="${rad*.42}"/><rect x="${tx-w/2}" y="${ty-h/2}" width="${w}" height="${h}" rx="${h/4}" fill="${C[id]}" stroke="#fff" stroke-width="${fs*.09}"/><text x="${tx}" y="${ty+fs*.35}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${id==="rx"?"#111":"#fff"}">${text}</text></g>`};
 const img=(k,vb,label,body)=>`<h3>${label}</h3><div class="pl"><svg viewBox="${vb}" font-family="system-ui"><image href="${IMG[k][2]}" width="${IMG[k][0]}" height="${IMG[k][1]}"/>${body}</svg></div>`;
 let h=img("j20","0 0 1616 1200","Placa J20",
   tag("sg",664,804,300,1070,"J3-6 GND → pin 14",34,21)+
   tag("tx",870,845,760,1070,"J5-3 RX ← pin 8",34,19)+
   tag("rx",870,889,850,1150,"J5-5 TX → 2,2 kΩ",34,19)+
   tag("pl",914,845,1300,1070,"J5-4 ← Gris 1 (▶)",34,19));
 const used={8:["tx","J20 J5-3"],9:["cm","Gris 3, común"],10:["rx","J20 J5-5 (divisor)"],11:["b2","Gris 2, onda"],14:["sg","J20 J3-6"],20:["rx","Resistencia 2,2 kΩ (tierra)"]};
 let p=`<rect x="300" y="20" width="80" height="404" rx="6" fill="#15171b"/>`;
 for(let n=1;n<=20;n++){const x=n%2?320:360,y=40+Math.floor((n-1)/2)*40,u=used[n];
  p+=`<g ${u?`data-w="${u[0]}" style="cursor:pointer" opacity="${op(u[0])}"`:""}><circle cx="${x}" cy="${y}" r="13" fill="${u?C[u[0]]:"#c9a94a"}" stroke="#fff" stroke-width="${u?3:0}"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" font-weight="700" fill="${u&&u[0]!=="rx"?"#fff":"#111"}">${n}</text>${u?`<text x="${n%2?285:395}" y="${y+5}" text-anchor="${n%2?"end":"start"}" font-size="15" fill="var(--tx)">Pin ${n} · ${u[1]}</text>`:""}</g>`}
 h+=`<h3>Raspberry Pi 5 (pines 1 a 20)</h3><p class="mu">El pin 1 está en el extremo opuesto a los puertos USB. El orden de los agujeros de J2 en el dibujo es solo ilustrativo: mídelo.</p><div class="pl"><svg viewBox="0 0 680 440" font-family="system-ui" style="max-width:680px">${p}</svg></div>`;
 document.getElementById("pl").innerHTML=h;
}
function table(){
 document.getElementById("tab").innerHTML=wires().map(w=>`<tr class="w${sel===w.id?" on":""}" data-w="${w.id}"><td><input type="checkbox" data-d="${w.id}" ${st.done[w.id]?"checked":""} aria-label="Hecho: ${w.n}"></td><td><span class="dot" style="background:${w.c}"></span>${w.n}</td><td>${w.f} → ${w.t}</td></tr>`).join("");
}
function roles(){
 document.getElementById("roles").innerHTML=[["play","Botón ▶"],["com","Común"],["b2","Botón 2 (onda)"]].map(([k,n])=>`<label>${n} <select data-r="${k}">${HN.map((h,i)=>`<option value="${i}" ${st.roles[k]===i?"selected":""}>${h}</option>`).join("")}</select></label>`).join("");
 const r=st.roles;document.getElementById("dup").textContent=new Set([r.play,r.com,r.b2]).size<3?"Hay un hilo asignado dos veces.":"";
}
const all=()=>{draw2();draw3();table();roles();meas();places()};
function pick(id){sel=sel===id?null:id;all()}
document.addEventListener("click",e=>{if(e.target.matches("input,select"))return;const w=e.target.closest("[data-w]");if(w)pick(w.dataset.w);else if(e.target.closest("#v2"))pick(null)});
document.addEventListener("change",e=>{const d=e.target.dataset;if(d.r){st.roles[d.r]=+e.target.value;save();all()}if(d.m){st.m[d.m]=e.target.value;const r=deduce().r;if(r)st.roles=r;save();all()}if(d.d){st.done[d.d]=e.target.checked;save()}});
function view(three){document.getElementById("v2").hidden=three;document.getElementById("v3").hidden=!three;document.getElementById("b2").setAttribute("aria-pressed",!three);document.getElementById("b3").setAttribute("aria-pressed",three);
 if(three){if(!window.THREE){document.getElementById("v3").textContent="No se pudo cargar el visor 3D.";return}if(!R)init3();else size()}}
document.getElementById("b2").onclick=()=>view(false);document.getElementById("b3").onclick=()=>view(true);all();

}};
