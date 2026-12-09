// MISIONES: guía del juego en orden (sustituye a las explicaciones del tutorial). Una misión activa a la vez; al cumplirla se reclama el premio
// (oro, gemas rojas o POCIONES DEL TIEMPO, estas solo en las más difíciles). Algunas se repiten con más cantidad.
// Se pueden dejar en pantalla (tarjeta arriba a la derecha) u ocultar. Estado en C.gem.mi {i: misión actual, ver: en pantalla}; C.gem.mk = héroes quemados; C.gem.pt = pociones del tiempo.
// POCIÓN DEL TIEMPO: adelanta 20 min en una sala con tiempo (Árbol Divino: la fruta; Ritual: las almas).
const MI={abierto:false,_av:-1,_g:0,_mk:0,bT:{x:196,y:78,w:156,h:40},bX:{x:338,y:70,w:20,h:20},bMini:{x:322,y:78,w:30,h:30},bVer:{x:232,y:88,w:104,h:24},
 bArb:{x:150,y:520,w:88,h:30},bRit:{x:244,y:520,w:88,h:30},seg:1200};
MI.d=()=>{const m=C.gem.mi=C.gem.mi||{i:0,ver:1};return m;};
const _mE=()=>C.estado,_rec=()=>{const E=_mE();return E.esb+E.sk.length+(E.rit?E.rit.sk.length:0);};
MI.lista=[ // t = misión, a = pista corta, v() = valor actual, m = meta, p = premio {oro, gem, pt}
 {t:'Quema a 10 héroes',a:'Mantén pulsado el botón de FUEGO',v:()=>C.gem.mk|0,m:10,p:{oro:50}},
 {t:'Supera la oleada 3',a:'Derrota a todos los héroes de cada oleada',v:()=>mOla()-1,m:3,p:{oro:80}},
 {t:'Recluta a un soldado esqueleto',a:'Un soldado caído se vuelve esqueleto en unas oleadas: acércate a él',v:_rec,m:1,p:{oro:100}},
 {t:'Activa a tu esqueleto como esbirro',a:'MENÚ › Almacén › toca el esqueleto › ACTIVAR',v:()=>_mE().esb,m:1,p:{oro:100}},
 {t:'Pon a tu esbirro a defender una sala',a:'MENÚ › Esbirros › toca tu esbirro y luego una sala',v:()=>_mE().ord.some(v=>v>=0)?1:0,m:1,p:{oro:120}},
 {t:'Abre una sala nueva',a:'Toca 2 veces la puerta sellada de arriba',v:()=>_mE().salas-1,m:1,p:{oro:150}},
 {t:'Compra una decoración',a:'Botón TIENDA',v:()=>_mE().deco.length+_mE().inv.length,m:1,p:{oro:100}},
 {t:'Quema a 50 héroes',a:'Usa también el aleteo y el cañón',v:()=>C.gem.mk|0,m:50,p:{oro:250}},
 {t:'Supera la oleada 8',a:'En la oleada 8 se desbloquea la CONQUISTA',v:()=>mOla()-1,m:8,p:{gem:1}},
 {t:'Construye un calabozo',a:'MENÚ › Salas › toca un + al lado de una sala',v:()=>_mE().cal.length,m:1,p:{oro:200}},
 {t:'Gana una Conquista',a:'Botón CONQUISTA entre oleadas: gana gemas rojas',v:()=>MN.cq().v,m:1,p:{gem:2}},
 {t:'Encierra a un preso',a:'MENÚ › Presos: la poción maldita vuelve preso a un esbirro',v:()=>_mE().pris.length,m:1,p:{gem:1}},
 {t:'Ten 3 esbirros',a:'Recluta más soldados caídos',v:()=>_mE().esb,m:3,p:{oro:400}},
 {t:'Construye el Árbol Divino',a:'MENÚ › Salas › +: da frutas de vida máxima',v:()=>_mE().arb?1:0,m:1,p:{oro:400}},
 {t:'Come una fruta divina',a:'Acércate al tronco cuando la fruta esté lista',v:()=>_mE().arb?_mE().arb.n:0,m:1,p:{gem:1}},
 {t:'Construye la sala de entrenamiento',a:'MENÚ › Salas › +: x1.3 de daño en su sala',v:()=>_mE().ent?1:0,m:1,p:{oro:600}},
 {t:'Logra un entrenamiento',a:'Dentro de la sala: ENTRENAR y quema al peluche',v:()=>_mE().ent?_mE().ent.n:0,m:1,p:{gem:2}},
 {t:'Construye el ritual',a:'MENÚ › Salas › +: los oficiantes juntan almas',v:()=>_mE().rit?1:0,m:1,p:{oro:600}},
 {t:'Junta 50 almas',a:'Pon esqueletos como oficiantes del ritual',v:()=>_mE().alm|0,m:50,p:{gem:2}},
 {t:'Quema a 300 héroes',a:'¡Sigue defendiendo tu mazmorra!',v:()=>C.gem.mk|0,m:300,p:{oro:1500}},
 {t:'Supera la oleada 20',a:'Mejora tu vida con el Árbol y tu daño con el entrenamiento',v:()=>mOla()-1,m:20,p:{gem:3,pt:1}},
 {t:'Ten 6 esbirros',a:'Cada esbirro de la sala sube el daño de los demás',v:()=>_mE().esb,m:6,p:{gem:3}},
 {t:'Gana 3 Conquistas',a:'Prueba los niveles más difíciles',v:()=>MN.cq().v,m:3,p:{pt:1}},
 {t:'Come 5 frutas divinas',a:'Usa pociones del tiempo en el árbol',v:()=>_mE().arb?_mE().arb.n:0,m:5,p:{gem:4}},
 {t:'Supera la oleada 30',a:'Las oleadas altas pegan muy fuerte',v:()=>mOla()-1,m:30,p:{gem:5,pt:1}},
 {t:'Quema a 1000 héroes',a:'Leyenda de la mazmorra',v:()=>C.gem.mk|0,m:1000,p:{pt:1}},
 {t:'Ten 10 esbirros',a:'Un ejército de huesos',v:()=>_mE().esb,m:10,p:{gem:6}},
 {t:'Supera la oleada 40',a:'El reto final… por ahora',v:()=>mOla()-1,m:40,p:{pt:2}}];
MI.act=()=>MI.lista[MI.d().i]||null;
MI.fin=()=>MI.d().i>=MI.lista.length;
MI.prog=o=>Math.max(0,Math.min(o.m,o.v()|0));
MI.hecha=o=>!!o&&MI.prog(o)>=o.m;
MI.reclamable=()=>C.modo==='normal'&&MI.hecha(MI.act());
MI.premioTxt=p=>[p.oro?p.oro+' oro':'',p.gem?p.gem+(p.gem>1?' gemas':' gema'):'',p.pt?p.pt+(p.pt>1?' pociones del tiempo':' poción del tiempo'):''].filter(Boolean).join(' + ');
MI.reclamar=function(){const o=MI.act();if(!MI.hecha(o))return;const p=o.p,E=C.estado;
 if(p.oro)E.oro+=p.oro;if(p.gem)C.gem.n+=p.gem;if(p.pt)C.gem.pt=(C.gem.pt|0)+p.pt;MI.d().i++;C.guardar();C.guardarGem();
 S.moneda&&S.moneda();S.sala&&S.sala();aviso={txt:'¡Premio: '+MI.premioTxt(p)+'!',t:2.8};};
MI.tick=function(dt){if(C.modo!=='normal'||DG.activo())return;const i=MI.d().i;
 if(MI.reclamable()&&MI._av!==i){MI._av=i;aviso={txt:'¡Misión cumplida! Reclama tu premio',t:2.8};S.sala&&S.sala();}
 MI._g+=dt;if(MI._g>8&&(C.gem.mk|0)!==MI._mk){MI._g=0;MI._mk=C.gem.mk|0;C.guardarGem();}};
// ----- poción del tiempo -----
MI.pocion=function(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';
 g.fillStyle='#8a5a2a';g.strokeStyle='#3a2210';g.lineWidth=1.2;g.beginPath();g.roundRect(-3.5,-15,7,5,1.5);g.fill();g.stroke(); // corcho
 g.fillStyle='rgba(210,230,255,.55)';g.strokeStyle='#2a3a6a';g.lineWidth=1.6;g.beginPath();g.moveTo(-3,-10);g.lineTo(-3,-6);g.arc(0,3,9.5,-Math.PI/2-.33,Math.PI*1.5+.33);g.lineTo(3,-10);g.closePath();g.fill();g.stroke();
 g.save();g.beginPath();g.arc(0,3,8.4,0,7);g.clip();const gr=g.createLinearGradient(0,-2,0,12);gr.addColorStop(0,'#7fc8ff');gr.addColorStop(1,'#3a6ad8');g.fillStyle=gr;g.fillRect(-10,0,20,13);g.restore(); // líquido
 g.fillStyle='#ffd35a';g.strokeStyle='#8f640c';g.lineWidth=.9;g.beginPath();g.moveTo(-3.6,-1);g.lineTo(3.6,-1);g.lineTo(0,3.4);g.lineTo(3.6,7.8);g.lineTo(-3.6,7.8);g.lineTo(0,3.4);g.closePath();g.fill();g.stroke(); // reloj de arena
 g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(-4.5,0,1.6,3,.4,0,7);g.fill();g.restore();};
MI.usar=function(sala){const n=C.gem.pt|0,E=C.estado;if(n<=0){aviso={txt:'No tienes pociones del tiempo (se ganan en misiones difíciles)',t:2.4};return;}
 if(sala==='arb'){const q=E.arb;if(!q){aviso={txt:'Aún no tienes el Árbol Divino',t:2};return;}if(q.f>0){aviso={txt:'Ya hay una fruta lista: cómela primero',t:2.2};return;}
  if(!conf2('ptA','Toca otra vez: adelantar 20 min el árbol'))return;
  q.p+=MI.seg;let tx='El árbol avanzó 20 minutos';if(q.p>=ARB.intervalo(q)){q.p=0;q.f=ARB.sorteo(q);tx='¡El árbol dio una fruta!';}C.gem.pt=n-1;aviso={txt:tx,t:2.6};}
 else{const q=E.rit;if(!q){aviso={txt:'Aún no tienes el Ritual',t:2};return;}const v=RI.ritmo();if(!v){aviso={txt:'El ritual no tiene oficiantes',t:2};return;}
  if(!conf2('ptR','Toca otra vez: adelantar 20 min el ritual'))return;
  const tot=q.p+v*MI.seg,k=Math.floor(tot);let a=0;q.p=tot-k;for(let i=0;i<k;i++){let w=1+(q.ex|0);if(Math.random()<C.supProb(q))w*=2;a+=w;}E.alm+=a;C.gem.pt=n-1;aviso={txt:'Ritual: +'+a+' almas (20 minutos)',t:2.6};}
 S.pocion&&S.pocion();C.guardar();C.guardarGem();};
// ----- HUD: tarjeta de la misión (o botoncito si está oculta) -----
MI.verHud=()=>C.modo==='normal'&&!DG.activo()&&est==='jugando'&&!dr.esb;
MI.ico=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k||1,k||1);g.fillStyle='#f4e6c0';g.strokeStyle='#6a440a';g.lineWidth=1.3;g.beginPath();g.roundRect(-7,-9,14,18,2);g.fill();g.stroke();
 g.fillStyle='#c49a4a';g.beginPath();g.roundRect(-9,-11,18,4,2);g.fill();g.stroke();g.beginPath();g.roundRect(-9,7,18,4,2);g.fill();g.stroke();
 g.strokeStyle='#8a6a3a';g.lineWidth=1.2;for(const yy of[-3,1,5]){g.beginPath();g.moveTo(-4,yy);g.lineTo(4,yy);g.stroke();}g.restore();};
MI.cabe=(g,txt,w,px,fn)=>{g.font=px+'px '+(fn||FT);const m=g.measureText(txt).width;return m>w?Math.max(7,Math.floor(px*w/m)):px;};
MI.hud=function(g,t){if(!MI.verHud())return;const d=MI.d(),o=MI.act(),ok=MI.reclamable();
 if(!d.ver||!o){const b=MI.bMini;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle='#4a3a2e';g.fill();g.strokeStyle=ok?'#f2c230':'#7a6a58';g.lineWidth=2;g.stroke();MI.ico(g,b.x+b.w/2,b.y+b.h/2,.95);if(ok)MN.punto(g,b.x+b.w-3,b.y+3,7);return;}
 const b=MI.bT,pul=.5+.5*Math.sin(t*5);g.save();g.beginPath();g.roundRect(b.x,b.y+2,b.w,b.h,9);g.fillStyle='rgba(0,0,0,.3)';g.fill();
 g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,ok?'#ffe58a':'#4a3a2e');gr.addColorStop(1,ok?'#d9a21b':'#2e241c');g.fillStyle=gr;g.fill();g.strokeStyle=ok?'rgba(255,250,210,'+(.6+.4*pul)+')':'#c49a4a';g.lineWidth=ok?2.6:1.8;g.stroke();
 MI.ico(g,b.x+14,b.y+20,.8);
 fx(g,ok?'¡MISIÓN CUMPLIDA!':'MISIÓN '+(d.i+1),b.x+28,b.y+13,ok?'#5a3204':'#ffd98a',8,'left',ok?'rgba(0,0,0,0)':'rgba(0,0,0,.7)',FT2);
 const px=MI.cabe(g,o.t,b.w-34,9);fx(g,o.t,b.x+28,b.y+25,ok?'#3a2004':'#fff',px,'left',ok?'rgba(0,0,0,0)':'rgba(0,0,0,.8)');
 if(ok)fx(g,'Toca para reclamar',b.x+28,b.y+36,'#6a3a04',8,'left','rgba(0,0,0,0)');
 else{UI.barra(g,b.x+28,b.y+30,b.w-60,6,MI.prog(o)/o.m,'#7dff8a','#120e0a');fx(g,MN.num(MI.prog(o))+'/'+MN.num(o.m),b.x+b.w-6,b.y+36,'#e8dcc0',8,'right','rgba(0,0,0,.8)');}
 g.restore();
 {const x=MI.bX;g.beginPath();g.arc(x.x+x.w/2,x.y+x.h/2,7,0,7);g.fillStyle='#2e241c';g.fill();g.strokeStyle='#c49a4a';g.lineWidth=1.3;g.stroke();g.strokeStyle='#e8dcc0';g.lineWidth=1.6;g.beginPath();g.moveTo(x.x+x.w/2-3,x.y+x.h/2);g.lineTo(x.x+x.w/2+3,x.y+x.h/2);g.stroke();}};
MI.toque=p=>{if(!MI.verHud())return false;const d=MI.d();
 if(!d.ver||!MI.act()){if(dentro(p,MI.bMini)){MI.abrir();return true;}return false;}
 if(dentro(p,MI.bX)){d.ver=0;C.guardarGem();aviso={txt:'Misiones ocultas: las verás en MENÚ › Misiones',t:2.2};return true;}
 if(dentro(p,MI.bT)){if(MI.reclamable())MI.reclamar();else MI.abrir();return true;}return false;};
// ----- PANEL -----
MI.abrir=()=>{MI.abierto=true;};MI.cerrar=()=>{MI.abierto=false;C.guardarGem();};
MI.filas=()=>{const i=MI.d().i,a=Math.max(0,Math.min(i-2,MI.lista.length-7));return Array.from({length:7},(_,k)=>a+k).filter(j=>j<MI.lista.length);};
MI.fila=k=>({x:24,y:120+k*50,w:312,h:46});MI.bRec=k=>{const r=MI.fila(k);return{x:r.x+r.w-88,y:r.y+8,w:80,h:30};};
MI.tocar=function(x,y){const p={x,y};if(dentro(p,CA.bCerrar)||x<10||x>350||y<30||y>630){MI.cerrar();return;}
 if(dentro(p,MI.bVer)){const d=MI.d();d.ver=d.ver?0:1;C.guardarGem();return;}
 if(dentro(p,MI.bArb)){MI.usar('arb');return;}if(dentro(p,MI.bRit)){MI.usar('rit');return;}
 MI.filas().forEach((j,k)=>{if(j===MI.d().i&&MI.reclamable()&&dentro(p,MI.bRec(k)))MI.reclamar();});};
MI.premioDib=(g,p,x,y,col)=>{let xx=x;const it=[];if(p.pt)it.push(['pt',p.pt]);if(p.gem)it.push(['gem',p.gem]);if(p.oro)it.push(['oro',p.oro]); // de derecha a izquierda
 for(const[k,n]of it){const tx=k==='oro'?MN.num(n):'x'+n;g.font='10px '+FT;const w=g.measureText(tx).width;fx(g,tx,xx,y+4,col,10,'right','rgba(0,0,0,0)');xx-=w+12;
  if(k==='oro')D.moneda(g,xx+5,y,1);else if(k==='gem')D.gema(g,xx+5,y,null,1.1);else MI.pocion(g,xx+5,y+1,.62);xx-=10;}};
MI.panel=function(g,t){const d=MI.d(),N=MI.lista.length;g.fillStyle='rgba(10,8,14,.86)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'MISIONES','Tu guía de la mazmorra · en orden');
 fx(g,MI.fin()?'¡Todas completadas!':'Misión '+(d.i+1)+' de '+N,28,98,'#4a2c14',11,'left','rgba(0,0,0,0)',FT2);UI.barra(g,28,104,190,7,Math.min(1,d.i/N),'#d9a21b','#c9bb90');
 btn(g,MI.bVer,{txt:d.ver?'EN PANTALLA: SÍ':'EN PANTALLA: NO',on:!!d.ver,col:['#7fd08a','#3a9c4a','#1f5a28']});
 MI.filas().forEach((j,k)=>{const o=MI.lista[j],r=MI.fila(k),hecha=j<d.i,cur=j===d.i,ok=cur&&MI.reclamable(),fut=j>d.i;
  UI.caja(g,r,hecha?'verde':cur?'oro':'hueco');
  g.beginPath();g.arc(r.x+20,r.y+23,12,0,7);g.fillStyle=hecha?'#3a9c4a':cur?'#d9a21b':'#b4ac98';g.fill();g.strokeStyle=hecha?'#1f5a28':cur?'#6a440a':'#8a8270';g.lineWidth=1.6;g.stroke();
  if(hecha){g.strokeStyle='#fff';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(r.x+14,r.y+23);g.lineTo(r.x+19,r.y+28);g.lineTo(r.x+27,r.y+17);g.stroke();}
  else fx(g,String(j+1),r.x+20,r.y+27,fut?'#6a6272':'#2a1a05',11,'center','rgba(0,0,0,0)',FT2);
  const tw=cur?r.w-140:r.w-120,px=MI.cabe(g,o.t,tw,11,FT2);fx(g,o.t,r.x+40,r.y+18,fut?'#8a7a5a':'#4a2c14',px,'left','rgba(0,0,0,0)',FT2);
  if(cur&&!ok){fx(g,o.a,r.x+40,r.y+30,'#6a4a2a',MI.cabe(g,o.a,r.w-48,8),'left','rgba(0,0,0,0)');UI.barra(g,r.x+40,r.y+35,r.w-130,6,MI.prog(o)/o.m,'#3a9c4a','#d8c89a');fx(g,MN.num(MI.prog(o))+' / '+MN.num(o.m),r.x+r.w-82,r.y+41,'#4a2c14',8.5,'left','rgba(0,0,0,0)');}
  else if(!ok)fx(g,hecha?'Completada':o.a,r.x+40,r.y+32,hecha?'#2f6a34':'#9a8a6a',MI.cabe(g,hecha?'Completada':o.a,tw,8.5),'left','rgba(0,0,0,0)');
  if(ok){const b=MI.bRec(k),pu=1+.04*Math.sin(t*6);g.save();g.translate(b.x+b.w/2,b.y+b.h/2);g.scale(pu,pu);g.translate(-b.x-b.w/2,-b.y-b.h/2);btn(g,b,{txt:'RECLAMAR',col:['#7fd08a','#3a9c4a','#1f5a28']});g.restore();fx(g,'Premio: '+MI.premioTxt(o.p),r.x+40,r.y+34,'#6a3a04',MI.cabe(g,'Premio: '+MI.premioTxt(o.p),r.w-140,8.5),'left','rgba(0,0,0,0)');}
  else MI.premioDib(g,o.p,r.x+r.w-8,r.y+(cur?14:22),hecha?'#2f6a34':fut?'#8a7a5a':'#5a3204');});
 // pociones del tiempo
 const pb={x:24,y:480,w:312,h:80},n=C.gem.pt|0;UI.caja(g,pb,'oscura');MI.pocion(g,52,pb.y+40,1.5);
 fx(g,'POCIONES DEL TIEMPO: '+n,78,pb.y+20,'#bfe0ff',11,'left',null,FT2);fx(g,'Adelantan 20 min en una sala. Se ganan en misiones difíciles',78,pb.y+33,'#d8d0e4',MI.cabe(g,'Adelantan 20 min en una sala. Se ganan en misiones difíciles',250,8.5),'left');
 btn(g,MI.bArb,{txt:'ÁRBOL',sub:'fruta',on:n>0&&!!C.estado.arb,col:['#3fbf8a','#1f7a5c','#0a3a2c']});btn(g,MI.bRit,{txt:'RITUAL',sub:'almas',on:n>0&&!!C.estado.rit,col:['#9a7aff','#5a3aa8','#2a1858']});
 fx(g,'Usar en:',78,pb.y+58,'#bfe0ff',9,'left');
 botonX(g,CA.bCerrar);avisoPanel(g,566);};
HUDIC.mi=(g,x,y)=>MI.ico(g,x,y,1);
