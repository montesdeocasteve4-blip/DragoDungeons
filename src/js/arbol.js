// EL ÁRBOL DIVINO (cuarto lateral como el ritual, máx 1; se compra/mueve en el panel SALAS).
// - Da UNA fruta cada mucho tiempo (C.arb.interv; no se acumulan: con una lista el reloj se detiene). Al acercarte la comes: +10-20 de VIDA MÁXIMA permanente (al azar).
// - Cura una cantidad FIJA por segundo (C.arb.regen, plana, no %) a ti y a tus esbirros dentro de su sala: con más vida máxima se vuelve irrelevante.
// - SUPER MEJORA con oro (C.arb.sup): una sola por rango (cada 10 oleadas); sube todo un poco. Cura 3/s en su sala y +1/s en las demás.
// - Al construirlo regala una fruta de prueba. Estado guardado en C.estado.arb {r,s,n comidas,c,j,h,a mejoras,p progreso s,f fruta lista (valor),b vida máx ganada,g regalo}.
const ARB={abierto:false,fx:[],cT:0,dsT:3,btn:{x:8,y:186,w:112,h:44},k:1.1};
ARB.q=()=>C.modo==='normal'&&!DG.activo()?C.estado.arb:null;
ARB.intervalo=(q,c)=>C.arb.interv*Math.pow(C.arb.sup.crec,c===undefined?q.c:c);
ARB.rango=(q,c)=>{c=c===undefined?q.c:c;return[C.arb.min+C.arb.sup.jugo*c,C.arb.max+C.arb.sup.jugo*c];};
ARB.cura=(q,c)=>C.arb.regen+C.arb.sup.savia*(c===undefined?q.c:c);
ARB.alien=(q,c)=>Math.min(1,C.arb.sup.alien*(c===undefined?q.c:c)); // comer la fruta cura este % de la vida máx
ARB.sorteo=q=>{const[a,b]=ARB.rango(q);return a+Math.floor(Math.random()*(b-a+1));};
ARB.vmax=()=>C.dragon.vida+(C.estado.arb?C.estado.arb.b:0); // vida máxima del dragón con las frutas
ARB.lista=()=>{const q=C.estado.arb;return !!q&&q.f>0;};
ARB.mmss=s=>{s=Math.max(0,Math.ceil(s));const m=Math.floor(s/60);return m>=60?Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min':m+':'+String(s%60).padStart(2,'0');};
ARB.kk=q=>{const g=C.calGeo(q);return Math.min(1,(g.y1-g.y0)*.8/372);}; // escala del árbol: cabe en el cuarto
ARB.pos=q=>{const g=C.calGeo(q);return{x:(g.x0+g.x1)/2,y:g.y0+(g.y1-g.y0)*.8};}; // base del tronco
ARB.dentro=(q,e)=>{const g=C.calGeo(q);return e.x>g.x0&&e.x<g.x1&&e.y>g.y0&&e.y<g.y1;};
ARB.salaN=q=>C.estado.salas-1-q.r; // índice (C.salaDe) de la sala donde está el árbol
ARB.cubre=(q,e)=>ARB.dentro(q,e)||(C.salaDe(e.y)===ARB.salaN(q)&&e.x>=C.sala.x&&e.x<=C.sala.x+C.sala.w); // cura en su cuarto y en la sala a la que está pegado
// ===== lógica =====
ARB.tick=function(dt){ARB.descubre(dt);const q=ARB.q();ARB.fx.forEach(f=>f.t+=dt);ARB.fx=ARB.fx.filter(f=>f.t<1.3);ARB.curando=false;if(!q)return;dt=Math.min(dt,.1);
 if(q.f<=0){q.p+=dt;if(q.p>=ARB.intervalo(q)){q.p=0;q.f=ARB.sorteo(q);aviso={txt:'¡El Árbol Divino dio una fruta!',t:3};S.sala&&S.sala();C.guardar();}}
 const P=ARB.pos(q),k=ARB.kk(q),tu=!!dr&&!dr.esb&&!dr.espec,den=tu&&ARB.dentro(q,dr);
 if(den){const R0=46*k,dx=dr.x-P.x,dy=(dr.y-P.y)*2,l=Math.hypot(dx,dy);if(l<R0){const f=R0/(l||1);dr.x=P.x+(l?dx*f:R0);dr.y=P.y+(l?dy*f:0)/2;}} // el tronco no se atraviesa
 ARB.al+=((den&&dr.y<P.y-6&&Math.abs(dr.x-P.x)<175*k?.42:1)-ARB.al)*Math.min(1,dt*8); // la copa se vuelve translúcida si pasas por detrás
 if(den&&q.f>0&&Math.hypot(dr.x-P.x,(dr.y-P.y)*1.4)<ARB.rEat*k)ARB.comer(q);
 const hp=ARB.cura(q)*dt;let curo=false;ARB.cT+=dt;
 const hg=C.arb.glob*dt; // +1/s en todas las demás salas
 if(tu&&dr.vida>0&&dr.vida<dr.vidaMax){const c=ARB.cubre(q,dr);dr.vida=Math.min(dr.vidaMax,dr.vida+(c?hp:hg));if(c)curo=ARB.curando=true;}
 for(const e of es)if(!e.muerto&&!e.ctl&&e.vida>0&&e.vida<e.vidaMax){const c=ARB.cubre(q,e);e.vida=Math.min(e.vidaMax,e.vida+(c?hp:hg));if(c)curo=true;}
 if(curo&&ARB.cT>=1){ARB.cT=0;if(ARB.curando)txs.push({x:dr.x,y:dr.y-70,t:0,txt:'+'+ARB.cura(q),vida:1});}};
ARB.rEat=100;ARB.al=1;
ARB.comer=function(q){if(!dr||dr.esb||dr.espec){aviso={txt:'Solo el dragón puede comer la fruta',t:1.8};return;}const v=q.f;q.f=0;q.p=0;q.b+=v;q.n++;q.g=0;dr.vidaMax=ARB.vmax();dr.vida=Math.min(dr.vidaMax,dr.vida+v+dr.vidaMax*ARB.alien(q));
 ARB.fx.push({t:0,x:dr.x,y:dr.y});txs.push({x:dr.x,y:dr.y-86,t:0,txt:'+'+v+' vida máx',vida:1});
 aviso={txt:'¡Fruta divina! Vida máxima +'+v+' → '+Math.round(dr.vidaMax),t:3.4};S.pocion&&S.pocion();S.moneda&&S.moneda();C.guardar();};
ARB.precio=q=>Math.round(C.arb.sup.base*Math.pow(C.arb.sup.sube,q.c)/100)*100; // super mejora: sube con cada rango
ARB.olaSup=q=>C.arb.sup.cada*(q.c+1); // oleada desde la que se abre la siguiente
ARB.mejorar=function(){const q=C.estado.arb;if(!q)return;if(q.c>=C.arb.sup.max){aviso={txt:'El árbol ya está al máximo',t:1.6};return;}
 const o=ARB.olaSup(q);if(C.estado.oleada<o){aviso={txt:'La próxima super mejora se abre en la oleada '+o,t:2};return;}
 const c=ARB.precio(q);if(C.estado.oro<c){aviso={txt:'Te falta oro: '+(c-C.estado.oro),t:1.6};return;}
 C.estado.oro-=c;q.c++;S.sala&&S.sala();C.guardar();ARB.fx.push({t:0,x:dr.x,y:dr.y});aviso={txt:'¡Super mejora '+q.c+'! El árbol se fortalece',t:2.4};};
// Descubrimiento: avisa una sola vez cuando ya te alcanza para construir cada sala (y marca el Menú con !). "vs" = ya viste esa sala en el panel.
ARB.nuevas=()=>C.salasExtra.some(o=>{const c=o.costo();return c!==null&&C.estado.oro>=c&&!((MN.d().vs||{})[o.id]);});
ARB.descubre=function(dt){if(C.modo!=='normal'||DG.activo()||est!=='jugando')return;ARB.dsT-=dt;if(ARB.dsT>0)return;ARB.dsT=6;const E=C.estado,m=MN.d();m.a=m.a||{};
 for(const o of C.salasExtra){const c=o.costo();if(c!==null&&E.oro>=c&&!m.a[o.id]){m.a[o.id]=1;C.guardarGem();aviso={txt:'¡Ya puedes construir: '+o.n+'! Menú › Salas',t:4.2};S.sala&&S.sala();return;}}};
{const _c=CA.cerrar;CA.cerrar=function(){const m=MN.d();m.vs=m.vs||{};for(const o of C.salasExtra)m.vs[o.id]=1;C.guardarGem();return _c.apply(this,arguments);};}
// Ausente (pestaña oculta o juego cerrado): el reloj de la fruta sigue corriendo (máx. una fruta).
{const _o=RI.offline;RI.offline=function(){const ts=C.estado.ts;_o.apply(this,arguments);ARB.offline(ts);};}
ARB.offline=function(ts){const q=C.estado.arb;if(C.modo!=='normal'||!q||!ts||q.f>0)return;const s=Math.min(Math.max(0,(Date.now()-ts)/1000),86400);if(s<2)return;
 q.p+=s;if(q.p>=ARB.intervalo(q)){q.p=0;q.f=ARB.sorteo(q);aviso={txt:'Mientras no estabas, el Árbol Divino dio una fruta',t:4};}C.guardar();};

// ===== HUD: botón ÁRBOL dentro de su cuarto; aviso de curación en su sala =====
ARB.hud=function(g){const q=ARB.q();if(!q||!dr||dr.esb)return;
 if(ARB.dentro(q,dr)){btn(g,ARB.btn,{txt:'ÁRBOL',sub:q.f>0?'¡FRUTA LISTA!':'fruta en '+ARB.mmss(ARB.intervalo(q)-q.p),col:['#3fbf8a','#1f7a5c','#0a3a2c']});
  fx(g,'Curando +'+ARB.cura(q)+' vida / s',8,248,'#8ff5c8',11,'left');}
 else if(ARB.curando){ARB.ico(g,16,248,.62,'#8ff5c8');fx(g,'Árbol: +'+ARB.cura(q)+' vida / s',28,252,'#8ff5c8',10,'left');}};
ARB.toque=p=>{if(est!=='jugando')return false;const q=ARB.q();if(!q||!dr||dr.esb||!ARB.dentro(q,dr))return false;if(dentro(p,ARB.btn)){ARB.abrir();return true;}return false;};
// ===== dibujo del árbol (sirve para el mundo, el panel y los iconos) =====
// Árbol grande y frondoso (original, inspirado en árboles mágicos de cine y anime): raíces enormes, tronco con hueco luminoso,
// copa en 3 capas de racimos con volumen, flores que brillan, lianas de luz colgando, espíritus que suben y pétalos que caen.
// Lo estático (tronco y 3 capas de copa) se dibuja UNA vez por escala en lienzos (ARB.capas); cada cuadro solo se mueven las capas y los efectos.
ARB.ico=(g,x,y,k,col)=>{g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle=col||'#d8fff0';g.fillStyle=g.strokeStyle;g.lineWidth=2.2;g.lineCap='round';
 g.beginPath();g.moveTo(0,11);g.lineTo(0,-1);g.moveTo(0,5);g.lineTo(-5,0);g.moveTo(0,3);g.lineTo(5,-2);g.moveTo(0,11);g.lineTo(-5,13);g.moveTo(0,11);g.lineTo(5,13);g.stroke();
 for(const[cx,cy,r]of[[-6,-5,5.5],[6,-5,5.5],[0,-10,6.5]]){g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();}g.beginPath();g.arc(7,1,2.2,0,7);g.fill();g.restore();};
ARB.CX=0;ARB.CY=-236;ARB.RX=168;ARB.RY=104; // copa (coordenadas del árbol: base del tronco en 0,0)
ARB.borde=x=>ARB.CY+ARB.RY*.86*Math.sqrt(Math.max(0,1-(x/ARB.RX)*(x/ARB.RX))); // borde de abajo de la copa
ARB.capas=function(Z){const M=ARB._cap=ARB._cap||{};if(M[Z])return M[Z];
 const W=400,H=430,mk=()=>{const c=document.createElement('canvas');c.width=Math.ceil(W*Z);c.height=Math.ceil(H*Z);const g=c.getContext('2d');g.scale(Z,Z);g.translate(200,388);g.lineJoin='round';g.lineCap='round';return{c,g};};
 const R=rng(7331),L={tronco:mk(),fondo:mk(),medio:mk(),frente:mk(),flores:[]};
 // --- raíces y tronco ---
 {const g=L.tronco.g,cort=(x0,y0,cx,cy,x1,y1,w0)=>{const A=[],B=[];for(let i=0;i<=12;i++){const u=i/12,x=(1-u)*(1-u)*x0+2*(1-u)*u*cx+u*u*x1,y=(1-u)*(1-u)*y0+2*(1-u)*u*cy+u*u*y1,dx=2*(1-u)*(cx-x0)+2*u*(x1-cx),dy=2*(1-u)*(cy-y0)+2*u*(y1-cy),l=Math.hypot(dx,dy)||1,w=w0*(1-u*.9)/2;A.push([x-dy/l*w,y+dx/l*w]);B.push([x+dy/l*w,y-dx/l*w]);}
   g.beginPath();g.moveTo(A[0][0],A[0][1]);for(const p of A)g.lineTo(p[0],p[1]);for(let i=B.length-1;i>=0;i--)g.lineTo(B[i][0],B[i][1]);g.closePath();g.fill();g.stroke();};
  const bark=(x0,x1)=>{const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'#3a2a22');gr.addColorStop(.42,'#7a5c46');gr.addColorStop(1,'#33251d');return gr;};
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,8,150,24,0,0,7);g.fill(); // sombra
  g.strokeStyle='#21160f';g.lineWidth=2.6;
  // ramas que entran en la copa
  for(const[x1,y1,w]of[[-128,-226,26],[124,-232,26],[-60,-292,22],[52,-298,22],[0,-262,30]]){g.fillStyle=bark(x1-20,x1+20);cort(x1*.12,-176,x1*.45,-196+(y1+190)*.2,x1,y1,w);}
  // raíces (detrás y delante del tronco)
  for(const[s,a,len,ey,w]of[[-1,30,142,10,30],[1,30,148,8,30],[-1,22,96,22,24],[1,22,100,20,24],[-1,14,62,28,18],[1,12,58,30,18],[-1,36,176,-6,14],[1,36,172,-4,14]]){g.fillStyle=bark(-30,30);cort(s*a,-14,s*len*.55,-26,s*len,ey,w);}
  g.fillStyle=bark(-56,56);g.beginPath();g.moveTo(-60,8);g.bezierCurveTo(-32,-8,-24,-52,-28,-100);g.bezierCurveTo(-32,-142,-48,-168,-62,-196);g.lineTo(62,-196);g.bezierCurveTo(48,-168,32,-142,30,-100);g.bezierCurveTo(26,-52,34,-8,62,8);g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(160,124,90,.55)';g.lineWidth=2.2;for(const[x,c]of[[-16,-7],[-4,6],[10,-5],[20,7]]){g.beginPath();g.moveTo(x*1.6,0);g.bezierCurveTo(x+c,-50,x-c,-110,x*1.8,-190);g.stroke();} // vetas de la corteza
  g.strokeStyle='rgba(20,12,8,.35)';g.lineWidth=1.3;for(let i=0;i<26;i++){const y=-8-R()*182,hw=30+(-y/196)*20,x=(R()-.5)*hw*1.4,l=6+R()*10;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(R()-.5)*4,y-l/2,x+(R()-.5)*3,y-l);g.stroke();} // grietas de la corteza
 g.strokeStyle='rgba(20,12,8,.45)';g.lineWidth=1.6;for(const[x,y]of[[-14,-40],[16,-132],[-20,-160]]){g.beginPath();g.ellipse(x,y,5,3,0,0,7);g.stroke();} // nudos
  g.fillStyle='#160e09';g.strokeStyle='#3a2a22';g.lineWidth=3;g.beginPath();g.ellipse(4,-84,12,19,0,0,7);g.fill();g.stroke(); // hueco del tronco (brilla, ver ARB.arbol)
  for(const[x,y,rx,ry]of[[-34,-6,18,6],[30,-4,16,5],[-12,-30,9,4],[-26,-128,8,12],[24,-150,7,10],[-90,2,14,4],[86,0,12,4]]){g.fillStyle='#4f9a5a';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='rgba(160,240,150,.35)';g.beginPath();g.ellipse(x-rx*.3,y-ry*.3,rx*.5,ry*.4,0,0,7);g.fill();} // musgo
 }
 // --- copa: racimos con volumen (contorno del mismo tono, luz arriba-izquierda) ---
 const lobos=(x,y,r)=>[[x,y,r],[x-r*.62,y+r*.16,r*.64],[x+r*.62,y+r*.12,r*.62],[x-r*.28,y-r*.52,r*.6],[x+r*.32,y-r*.5,r*.58],[x,y+r*.42,r*.6]];
 // copa más natural: 6 grandes macizos (cada uno al final de una rama) con huecos entre ellos, sombra por debajo y hojitas con luz arriba
 const capa=(o,lista,col,luz,osc,lin)=>{const g=o.g;g.fillStyle=lin;for(const[x,y,r]of lista)for(const[a,b,c]of lobos(x,y,r)){g.beginPath();g.arc(a,b,c+2.4,0,7);g.fill();}
  for(const[x,y,r]of lista){const gr=g.createRadialGradient(x-r*.45,y-r*.6,r*.1,x,y,r*1.3);gr.addColorStop(0,luz);gr.addColorStop(.5,col);gr.addColorStop(1,osc);g.fillStyle=gr;
   g.save();g.beginPath();for(const[a,b,c]of lobos(x,y,r)){g.moveTo(a+c,b);g.arc(a,b,c,0,7);}g.fill();g.clip();
   g.fillStyle='rgba(4,26,14,.3)';g.beginPath();g.ellipse(x+r*.1,y+r*.95,r*1.3,r*.6,0,0,7);g.fill(); // sombra de abajo (volumen)
   for(let i=0;i<7;i++){const a=x+(R()-.5)*r*1.5,b=y+(R()-.5)*r*1.2,up=b<y,lr=3+R()*2.4,an=R()*3;g.fillStyle=up?'rgba(230,255,200,.22)':'rgba(5,30,15,.22)';g.beginPath();g.ellipse(a,b,lr,lr*.5,an,0,7);g.fill();} // hojitas
   g.restore();}};
 const M6=[[-142,-206,70],[140,-212,70],[-70,-288,72],[66,-294,72],[0,-240,76],[-4,-316,50],[-150,-262,50],[148,-268,50]],fondo=[],medio=[],frente=[];
 for(const[cx,cy,r]of M6){for(let i=0;i<4;i++){const a=i/4*6.283+.4+R()*.4;fondo.push([cx+Math.cos(a)*r*.45,cy-10+Math.sin(a)*r*.36,r*.62+R()*r*.06]);}
  for(let i=0;i<2;i++){const a=i*3.14+R();medio.push([cx+Math.cos(a)*r*.25,cy-4+Math.sin(a)*r*.2,r*.56]);}
  for(let i=0;i<3;i++){const a=Math.PI*(.22+.56*i/2);frente.push([cx+Math.cos(a)*r*.5,cy+Math.sin(a)*r*.38,r*.42+R()*r*.05]);}}
 capa(L.fondo,fondo,'#1d5a3c','#2f7c52','#0e3322','#0a2418');
 capa(L.medio,medio,'#2c7c4c','#5aae6c','#1a5232','#0f3824');
 capa(L.frente,frente,'#3c9856','#92d88c','#25663c','#143e26');
 // flores que brillan (pétalos rosados) dentro de los macizos; se guardan sus posiciones para el brillo animado
 for(const[o,n]of[[L.medio,16],[L.frente,16]])for(let i=0;i<n;i++){const m=M6[Math.floor(R()*M6.length)],a=R()*6.283,d=Math.sqrt(R())*m[2]*.7,x=m[0]+Math.cos(a)*d,y=m[1]+Math.sin(a)*d*.7+(o===L.frente?m[2]*.25:0),s=2.4+R()*1.4,g=o.g;
  g.fillStyle='#ffe2f2';g.strokeStyle='#c07aa0';g.lineWidth=.8;for(let p=0;p<5;p++){const q=p*1.2566;g.beginPath();g.ellipse(x+Math.cos(q)*s,y+Math.sin(q)*s,s*.85,s*.55,q,0,7);g.fill();g.stroke();}g.fillStyle='#ffd35a';g.beginPath();g.arc(x,y,s*.5,0,7);g.fill();L.flores.push([x,y,o===L.frente?1:.6]);}
 {const c=document.createElement('canvas');c.width=L.frente.c.width;c.height=L.frente.c.height;const g=c.getContext('2d');for(const o of[L.tronco,L.fondo,L.medio,L.frente])g.drawImage(o.c,0,0);L.todo={c};} // todo junto en UNA imagen (una sola copia por cuadro: menos lag)
 for(const k of['tronco','fondo','medio','frente'])L[k]=null;
 M[Z]=L;return L;};
ARB.fruta=function(g,x,y,s,t){const pul=.85+.15*Math.sin(t*2.6); // fruta divina: melocotón dorado con hoja (también en el panel)
 g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineCap='round';g.globalAlpha*=.8; // un poco transparente
 g.save();g.globalCompositeOperation='lighter';let gr=g.createRadialGradient(0,0,4,0,0,28*pul);gr.addColorStop(0,'rgba(255,215,120,.22)');gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,30,0,7);g.fill();g.restore(); // brillo suave
 g.strokeStyle='#5a3a24';g.lineWidth=2.4;g.beginPath();g.moveTo(0,-9);g.quadraticCurveTo(-1,-13,1,-16);g.stroke(); // rabito
 g.fillStyle='#4cc488';g.strokeStyle='#1b5e40';g.lineWidth=1.4;g.beginPath();g.moveTo(1,-13);g.bezierCurveTo(5,-20,13,-19,16,-15);g.bezierCurveTo(12,-10,5,-10,1,-13);g.closePath();g.fill();g.stroke(); // hoja
 g.strokeStyle='rgba(27,94,64,.7)';g.lineWidth=1;g.beginPath();g.moveTo(2,-13);g.quadraticCurveTo(9,-15,15,-15);g.stroke();
 g.beginPath();g.moveTo(0,-9);g.bezierCurveTo(7,-14,15,-6,13,3);g.bezierCurveTo(11,11,5,14,0,13);g.bezierCurveTo(-5,14,-11,11,-13,3);g.bezierCurveTo(-15,-6,-7,-14,0,-9);g.closePath(); // cuerpo
 gr=g.createRadialGradient(-4,-4,1,0,1,16);gr.addColorStop(0,'#fbeec0');gr.addColorStop(.4,'#f2c05a');gr.addColorStop(.85,'#e08a3c');gr.addColorStop(1,'#c25a2e');g.fillStyle=gr;g.fill();g.strokeStyle='#8a3a14';g.lineWidth=1.8;g.stroke();
 g.save();g.clip();gr=g.createRadialGradient(7,7,0,7,7,10);gr.addColorStop(0,'rgba(255,100,120,.45)');gr.addColorStop(1,'rgba(255,100,120,0)');g.fillStyle=gr;g.fillRect(-14,-10,28,24);g.restore(); // rubor
 g.strokeStyle='rgba(170,70,30,.45)';g.lineWidth=1.3;g.beginPath();g.moveTo(0,-8);g.bezierCurveTo(3,-3,3,4,1,10);g.stroke(); // surco
 g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(-6,-3,2.6,4,.5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(-3,-7,1.1,0,7);g.fill(); // brillo
 g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const ph=(t*.7+i/3)%1,a=Math.sin(ph*Math.PI),sx=[-15,16,10][i],sy=[-8,2,-18][i],r=3.5*a;if(r<.3)continue;g.fillStyle='rgba(255,245,200,'+(a*.6)+')';g.beginPath();g.moveTo(sx,sy-r*1.6);g.lineTo(sx+r*.35,sy-r*.35);g.lineTo(sx+r*1.6,sy);g.lineTo(sx+r*.35,sy+r*.35);g.lineTo(sx,sy+r*1.6);g.lineTo(sx-r*.35,sy+r*.35);g.lineTo(sx-r*1.6,sy);g.lineTo(sx-r*.35,sy-r*.35);g.closePath();g.fill();} // destellos
 g.restore();};
ARB.arbol=function(g,x,y,k,t,fr,al){ // x,y = base del tronco; fr = valor de la fruta lista (0 = ninguna); al = opacidad de la copa
 al=al===undefined?1:al;const sw=Math.sin(t*.8)*2.2,pul=.75+.25*Math.sin(t*2.2);
 g.save();g.translate(x,y);g.scale(k,k);
 const Z=Math.max(1,Math.min(4,Math.round(g.getTransform().a*2)/2)),L=ARB.capas(Z),dib=(o,dx)=>g.drawImage(o.c,-200+dx,-388,400,430);
 let gr; // (sin halo ni rayos de luz: daban lag)
 g.globalAlpha=Math.max(al,.45);dib(L.todo,0);g.globalAlpha=1; // tronco y copa ya unidos (sin balanceo)
 g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(110,255,215,'+(.3+.4*pul)+')';g.lineWidth=2.2;g.beginPath();g.moveTo(-8,-4);g.bezierCurveTo(-14,-40,-4,-60,-6,-66);g.moveTo(14,-6);g.bezierCurveTo(18,-50,10,-70,14,-104);g.moveTo(-6,-104);g.bezierCurveTo(-16,-130,-10,-140,-18,-150);g.moveTo(-60,-6);g.quadraticCurveTo(-90,-18,-120,2);g.moveTo(58,-6);g.quadraticCurveTo(90,-18,124,2);g.stroke(); // vetas de energía
 gr=g.createRadialGradient(4,-84,1,4,-84,26);gr.addColorStop(0,'rgba(170,255,230,'+(.7*pul)+')');gr.addColorStop(1,'rgba(120,255,210,0)');g.fillStyle=gr;g.beginPath();g.arc(4,-84,26,0,7);g.fill();g.restore(); // luz del hueco
 g.globalAlpha=al;
 // lianas de luz colgando
 for(let i=0;i<17;i++){const x0=-150+i*18.7+((i*37)%11-5),y0=ARB.borde(x0)-6,l=40+((i*53)%70),s=Math.sin(t*1.2+i*.8)*7;
  g.strokeStyle='rgba(40,120,90,.8)';g.lineWidth=1.8;g.beginPath();g.moveTo(x0+sw*1.5,y0);g.quadraticCurveTo(x0+sw*1.5+s*.4,y0+l*.55,x0+sw*1.5+s,y0+l);g.stroke();
  g.save();g.globalCompositeOperation='lighter';
  for(const u of[.35,.68]){g.fillStyle='rgba(180,255,230,.7)';g.beginPath();g.arc(x0+sw*1.5+s*u*u,y0+l*u,1.6,0,7);g.fill();}
  const ox=x0+sw*1.5+s,oy=y0+l,pp=.6+.4*Math.sin(t*3+i);g.fillStyle='rgba(160,255,220,'+pp*.35+')';g.beginPath();g.arc(ox,oy,6,0,7);g.fill();g.fillStyle='rgba(235,255,245,'+pp+')';g.beginPath();g.arc(ox,oy,2.6,0,7);g.fill();g.restore();}
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<L.flores.length;i+=2){const[fx0,fy0,d]=L.flores[i],a=(.25+.35*Math.sin(t*2+i*1.7))*d;g.fillStyle='rgba(255,210,240,'+a+')';g.beginPath();g.arc(fx0+sw*(d>.8?1.5:1),fy0,5,0,7);g.fill();}
 for(let i=0;i<10;i++){const a=i*2.1+t*.45,rr=40+(i*23%90),px=Math.cos(a)*rr*1.2,py=ARB.CY+Math.sin(a*1.3)*rr*.5;g.fillStyle='rgba(190,255,225,'+(.3+.3*Math.sin(t*3+i))+')';g.beginPath();g.arc(px,py,2.2,0,7);g.fill();}g.restore(); // luciérnagas
 g.globalAlpha=1;
 // fruta colgando (o brote si aún no hay)
 const vx=52+sw*1.5,vy=ARB.borde(52)-8,fy=vy+30+Math.sin(t*1.6)*2;
 g.strokeStyle='#2e6a46';g.lineWidth=2;g.beginPath();g.moveTo(vx,vy);g.quadraticCurveTo(vx+4,(vy+fy)/2,vx,fy-(fr?16:6));g.stroke();
 if(fr)ARB.fruta(g,vx,fy,.85,t);else{g.fillStyle='#8ff0c8';g.strokeStyle='#0f4a34';g.lineWidth=1.6;g.beginPath();g.ellipse(vx,fy-2,4.6,6.4,0,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(vx-1.4,fy-4,1.3,2,0,0,7);g.fill();}
 // espíritus que suben y pétalos que caen
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<11;i++){const ph=(t*.1+i*.091)%1,px=Math.sin(i*2.3+t*.6)*(50+i*11),py=-6-ph*320,a=Math.sin(ph*Math.PI)*.8;g.fillStyle='rgba(200,255,235,'+a*.5+')';g.beginPath();g.arc(px,py,4,0,7);g.fill();}g.restore();
 for(let i=0;i<8;i++){const ph=(t*.07+i*.125)%1,px=-140+((i*67)%280)+Math.sin(t*1.4+i)*16,py=ARB.borde(0)-10+ph*150;g.save();g.translate(px,py);g.rotate(t*2+i);g.globalAlpha=(1-ph)*.9;g.fillStyle='#ffd0e8';g.beginPath();g.ellipse(0,0,3.4,1.8,0,0,7);g.fill();g.restore();}
 g.restore();};

// ===== mundo (dinámico) =====
ARB.visible=q=>{const o=C.calGeo(q),vw=C.W/C.zoom,vh=C.H/C.zoom;return!(o.x1+60<cam.x||o.x0-60>cam.x+vw||o.y1+30<cam.y||o.y0-60>cam.y+vh);};
ARB.dibujar=function(g,t){const q=ARB.q();if(!q||!ARB.visible(q))return;const P=ARB.pos(q),k=ARB.kk(q),pul=.7+.3*Math.sin(t*2.4); // bajo los personajes: luz del suelo
 g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(P.x,P.y+6,4,P.x,P.y+6,150*k);gr.addColorStop(0,'rgba(110,255,205,'+(.28*pul)+')');gr.addColorStop(1,'rgba(110,255,205,0)');g.fillStyle=gr;g.beginPath();g.ellipse(P.x,P.y+6,150*k,60*k,0,0,7);g.fill();g.restore();
 for(const f of ARB.fx){const u=f.t/1.3;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,226,120,'+(1-u)+')';g.lineWidth=4*(1-u)+1;g.beginPath();g.ellipse(f.x,f.y+6,10+70*u,5+32*u,0,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*.785+u*2;g.fillStyle='rgba(255,236,150,'+(1-u)+')';g.beginPath();g.arc(f.x+Math.cos(a)*(14+50*u),f.y-6-u*50+Math.sin(a)*10,2.4*(1-u)+.6,0,7);g.fill();}g.restore();}};
ARB.dibujarArbol=function(g,t){const q=ARB.q();if(!q||!ARB.visible(q))return;const o=C.calGeo(q),P=ARB.pos(q),cx=(o.x0+o.x1)/2; // se ordena con los personajes (por la base del tronco)
 ARB.arbol(g,P.x,P.y,ARB.kk(q),t,q.f,ARB.al);
 fx(g,'EL ÁRBOL DIVINO',cx,o.y1-44,'#d8fff0',12,'center','rgba(5,40,30,.9)',FT2);
 if(q.f>0)fx(g,'¡FRUTA LISTA! Acércate al tronco',cx,o.y1-29,'#ffe27a',10,'center','rgba(60,30,0,.9)');
 else fx(g,'Próxima fruta en '+ARB.mmss(ARB.intervalo(q)-q.p),cx,o.y1-29,'#bff5e0',10,'center','rgba(5,40,30,.9)');
 fx(g,'Cura +'+ARB.cura(q)+' vida/s aquí y en la sala '+(C.estado.salas-q.r),cx,o.y1-14,'#8ff5c8',9,'center','rgba(5,40,30,.9)');};
// ===== decoración (estática, se dibuja en el mapa prerenderizado: D.mapa llama a D.arbolDeco) =====
D.arbolDeco=function(g,c){const q=C.calGeo(c),R=rng(91+c.r*3+c.s),P=ARB.pos(c),w=q.x1-q.x0,dir=q.L?1:-1,wx=q.L?q.x1:q.x0,yc=(q.gy0+q.gy1)/2;
 // césped místico alrededor del árbol
 g.save();g.beginPath();g.rect(q.x0,q.y0,w,q.y1-q.y0);g.clip();
 let gr=g.createRadialGradient(P.x,P.y,10,P.x,P.y,150);gr.addColorStop(0,'#3c8a5e');gr.addColorStop(.7,'#2c6a4c');gr.addColorStop(1,'rgba(36,86,62,0)');g.fillStyle=gr;g.beginPath();g.ellipse(P.x,P.y,w*.58,150,0,0,7);g.fill();
 for(let i=0;i<150;i++){const a=R()*6.283,r=R()*130,x=P.x+Math.cos(a)*r*1.05,y=P.y+Math.sin(a)*r*.95;g.strokeStyle=R()<.5?'rgba(120,230,170,.55)':'rgba(30,90,60,.7)';g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*4,y-3-R()*5);g.stroke();}
 // camino de piedras desde el arco
 for(let i=0;i<5;i++){const x=wx+dir*(24+i*(Math.abs(P.x-wx)-40)/5),y=yc+(P.y-yc)*(i/5)+(R()-.5)*8;rr(g,x-9,y-6,18,12,5,'#8d958a','#3b4239',1.6);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-6,y-4,8,2);}
 // círculo rúnico bajo el árbol
 g.save();g.translate(P.x,P.y+6);g.scale(1,.46);g.strokeStyle='rgba(120,255,215,.55)';g.lineWidth=3;g.beginPath();g.arc(0,0,92,0,7);g.stroke();g.lineWidth=1.6;g.beginPath();g.arc(0,0,76,0,7);g.stroke();
 for(let i=0;i<12;i++){const a=i*Math.PI/6;g.save();g.rotate(a);g.translate(84,0);g.strokeStyle='rgba(150,255,225,.7)';g.lineWidth=2;g.beginPath();g.moveTo(-3,-5);g.lineTo(3,0);g.lineTo(-3,5);g.moveTo(3,-5);g.lineTo(3,5);g.stroke();g.restore();}g.restore();
 // setas luminosas y flores
 for(let i=0;i<9;i++){const side=R()<.5?-1:1,x=P.x+side*(70+R()*(w/2-86)),y=q.y0+60+R()*(q.y1-q.y0-110);if(Math.hypot(x-P.x,(y-P.y)*1.6)<50)continue;
  const hue=R()<.5?'#6fe8d0':'#d79bff';g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y+5,6,2.4,0,0,7);g.fill();g.fillStyle='#e8e0f0';g.fillRect(x-1.6,y-1,3.2,6);g.fillStyle=hue;g.strokeStyle='rgba(10,40,40,.8)';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y-2,6.5,4.6,0,Math.PI,0);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(x-2,y-4,1,0,7);g.arc(x+2,y-3,.8,0,7);g.fill();}
 for(let i=0;i<16;i++){const x=q.x0+20+R()*(w-40),y=q.y0+50+R()*(q.y1-q.y0-90);if(Math.hypot(x-P.x,(y-P.y)*1.6)<70)continue;g.fillStyle=['#ffd0e8','#fff0a0','#d0f0ff'][i%3];g.beginPath();g.arc(x,y,2.2,0,7);g.fill();g.fillStyle='#ffb040';g.beginPath();g.arc(x,y,.9,0,7);g.fill();}
 // enredaderas colgando del muro de arriba
 for(let i=0;i<9;i++){const x=q.x0+14+R()*(w-28),l=18+R()*34;g.strokeStyle='#2e7a4e';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(x,q.y0);g.bezierCurveTo(x+6,q.y0+l*.4,x-6,q.y0+l*.7,x+2,q.y0+l);g.stroke();g.fillStyle='#4cc488';for(let k=1;k<4;k++){g.beginPath();g.ellipse(x+(k%2?3:-3),q.y0+l*k/4,3.2,1.7,k,0,7);g.fill();}}
 g.restore();
 // cristales de luz en las esquinas del fondo
 for(const[x,y]of[[q.x0+22,q.y0+22],[q.x1-22,q.y0+22],[q.x0+22,q.y1-22],[q.x1-22,q.y1-22]]){g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x+2,y+12,12,4,0,0,7);g.fill();
  g.fillStyle='#5fe0d0';g.strokeStyle='#14584e';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y-18);g.lineTo(x+8,y-2);g.lineTo(x+4,y+10);g.lineTo(x-4,y+10);g.lineTo(x-8,y-2);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(x-1,y-15);g.lineTo(x+4,y-3);g.lineTo(x,y+2);g.closePath();g.fill();}};

// ===== comprar / mover (igual que el ritual) =====
function comprarArb(r,sd){const E=C.estado,c=C.arb.costoOro;if(E.arb)return;
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 if(E.oro<c){aviso={txt:'Te falta oro: '+(c-E.oro),t:1.6};return;}
 const antes=C.sala.x;E.oro-=c;E.arb={r,s:sd,n:0,c:0,j:0,h:0,a:0,p:0,f:0,b:0,g:1};E.arb.f=ARB.sorteo(E.arb);C.recalc();desplazar(0,C.sala.x-antes);
 S.sala();S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'¡Árbol Divino plantado! Tu primera fruta es un regalo: acércate a comerla',t:3.6};}
function moverArb(r,sd){const E=C.estado,q=E.arb;if(!q||(q.r===r&&q.s===sd))return;
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 const antes=C.sala.x;q.r=r;q.s=sd;C.recalc();desplazar(0,C.sala.x-antes);const s=C.sala;if(dr.x<s.x||dr.x>s.x+s.w){dr.x=s.x+s.w/2;}
 S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'Árbol Divino movido a la sala '+(E.salas-r),t:2};}

// ===== PANEL =====
ARB.abrir=()=>{ARB.abierto=true;};ARB.cerrar=()=>{ARB.abierto=false;C.guardar();};
ARB.bSup={x:40,y:506,w:280,h:40};
ARB.icono=(g,id,x,y)=>{({crec:()=>{g.strokeStyle='#d8fff0';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(x,y+7);g.lineTo(x,y-5);g.moveTo(x,y);g.lineTo(x-6,y-5);g.moveTo(x,y-3);g.lineTo(x+6,y-7);g.stroke();},
 jugo:()=>ARB.fruta(g,x,y+1,.42,performance.now()/1000),savia:()=>MN.corazon(g,x,y+1,1.4,'#7dff8a'),
 alien:()=>{g.strokeStyle='#d8fff0';g.lineWidth=2;g.lineCap='round';for(const a of[-.5,0,.5]){g.beginPath();g.moveTo(x-8,y+a*10);g.bezierCurveTo(x-3,y-4+a*10,x+2,y+4+a*10,x+8,y+a*10);g.stroke();}}})[id]();};
ARB.tocar=function(x,y){const p={x,y},q=C.estado.arb;if(!q){ARB.cerrar();return;}
 if(dentro(p,CA.bCerrar)||x<10||x>350||y<30||y>630){ARB.cerrar();return;}
 if(q.f>0&&dentro(p,ARB.bRec)){ARB.comer(q);return;}
 if(q.f<=0&&dentro(p,ARB.bPt)){MI.usar('arb');return;}
 if(dentro(p,ARB.bSup))ARB.mejorar();};
ARB.bPt={x:252,y:318,w:76,h:44};ARB.bRec={x:252,y:322,w:78,h:38}; // recoger la fruta desde el panel // poción del tiempo (dentro de la tarjeta de la fruta)
ARB.panel=function(g,t){const q=C.estado.arb;if(!q){ARB.abierto=false;return;}const iv=ARB.intervalo(q),sn=C.estado.salas-q.r;
 g.fillStyle='rgba(10,8,14,.86)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'EL ÁRBOL DIVINO','Una fruta cada mucho tiempo · más vida máxima');
 // escena: el árbol de noche en un claro
 const s={x:24,y:92,w:312,h:160};piedra(g,s,10);g.save();g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,10);g.clip();
 let gr=g.createLinearGradient(0,s.y,0,s.y+s.h);gr.addColorStop(0,'#0b1d30');gr.addColorStop(.6,'#10363a');gr.addColorStop(1,'#15483a');g.fillStyle=gr;g.fillRect(s.x,s.y,s.w,s.h);
 for(let i=0;i<30;i++){const sx=s.x+(i*53%304)+4,sy=s.y+5+(i*29%70);g.fillStyle='rgba(255,255,255,'+(.3+.35*Math.sin(t*2+i))+')';g.fillRect(sx,sy,1.6,1.6);}
 g.fillStyle='rgba(20,60,50,.9)';for(const[x,r]of[[40,40],[90,30],[270,42],[318,34]]){g.beginPath();g.arc(s.x+x-24,s.y+s.h-14,r,Math.PI,0);g.fill();} // arbustos lejanos
 g.fillStyle='#1d6a4a';g.beginPath();g.ellipse(180,s.y+s.h+6,170,26,0,0,7);g.fill();
 ARB.arbol(g,180,s.y+s.h-12,(s.h-18)/392,t,q.f,1);g.restore();g.strokeStyle='#241309';g.lineWidth=2;g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,10);g.stroke();
 // datos
 const c1={x:24,y:258,w:152,h:44},c2={x:184,y:258,w:152,h:44};UI.caja(g,c1,'verde');UI.caja(g,c2,'verde');
 fx(g,'VIDA MÁXIMA EXTRA',c1.x+c1.w/2,c1.y+14,'#2f6a34',9,'center','rgba(0,0,0,0)',FT2);fx(g,'+'+q.b+(q.n?'  ('+q.n+' frutas)':''),c1.x+c1.w/2,c1.y+36,'#fff',15,'center','rgba(20,60,24,.95)',FT2);
 fx(g,'CURA EN LA SALA '+sn,c2.x+c2.w/2,c2.y+14,'#2f6a34',9,'center','rgba(0,0,0,0)',FT2);fx(g,'+'+ARB.cura(q)+' vida / s',c2.x+c2.w/2,c2.y+36,'#fff',15,'center','rgba(20,60,24,.95)',FT2);
 // la fruta: grande cuando está lista; si no, el brote creciendo y el tiempo
 const fb={x:24,y:308,w:312,h:66};
 if(q.f>0){UI.caja(g,fb,'oro');const gl=.5+.5*Math.sin(t*3);g.save();g.strokeStyle='rgba(255,210,80,'+(.4+.5*gl)+')';g.lineWidth=3;g.beginPath();g.roundRect(fb.x-2,fb.y-2,fb.w+4,fb.h+4,12);g.stroke();g.restore();
  g.save();g.beginPath();g.roundRect(fb.x,fb.y,fb.w,fb.h,10);g.clip();ARB.fruta(g,62,fb.y+36,1.35,t);g.restore();
  fx(g,q.g?'¡FRUTA DE REGALO!':'¡FRUTA LISTA!',104,fb.y+20,'#8f4a04',12,'left','rgba(0,0,0,0)',FT2);
  fx(g,'+'+q.f+' VIDA MÁX',104,fb.y+42,'#fff',15,'left','rgba(110,50,4,.95)',FT2);
  fx(g,'Recógela aquí o en el árbol',104,fb.y+58,'#7a4a0a',8.5,'left','rgba(0,0,0,0)');
  {const b=ARB.bRec,pu=1+.04*Math.sin(t*6);g.save();g.translate(b.x+b.w/2,b.y+b.h/2);g.scale(pu,pu);g.translate(-b.x-b.w/2,-b.y-b.h/2);btn(g,b,{txt:'RECOGER',sub:'¡cómela!',col:['#7fd08a','#3a9c4a','#1f5a28']});g.restore();}}
 else{UI.caja(g,fb,'clara');const pr=Math.min(1,q.p/iv),bs=.55+.75*pr;
  g.save();g.translate(62,fb.y+40);g.strokeStyle='#2e6a46';g.lineWidth=2;g.beginPath();g.moveTo(0,-26);g.lineTo(0,-8*bs);g.stroke();g.scale(bs,bs);g.fillStyle='#8ff0c8';g.strokeStyle='#0f4a34';g.lineWidth=1.6;g.beginPath();g.ellipse(0,0,7,10,0,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-2,-3,2,3,0,0,7);g.fill();g.restore();
  fx(g,'FRUTA CRECIENDO',104,fb.y+18,'#4a2c14',10,'left','rgba(0,0,0,0)',FT2);
  fx(g,'Lista en '+ARB.mmss(iv-q.p),104,fb.y+37,'#2f6a34',14,'left','rgba(0,0,0,0)',FT2);
  UI.barra(g,104,fb.y+44,138,7,pr,'#5fe0b0','#2a2430');
  {const b=ARB.bPt,n=C.gem.pt|0;btn(g,b,{txt:'',on:n>0});MI.pocion(g,b.x+16,b.y+b.h/2,.95);fx(g,'x'+n,b.x+30,b.y+19,n?'#fff':'#cfcad8',11,'left');fx(g,'+20 min',b.x+30,b.y+32,n?'#fff6c8':'#bdb8c8',8.5,'left');}
  const rg=ARB.rango(q);fx(g,'Dará '+rg[0]+'-'+rg[1]+' vida máx · 1 a la vez',104,fb.y+61,'#6a4a2a',8.5,'left','rgba(0,0,0,0)');}
 // SUPER MEJORA única del rango actual: sube todo un poco
 {const S=C.arb.sup,mx=q.c>=S.max,o=ARB.olaSup(q),lk=C.estado.oleada<o,c=ARB.precio(q),ok=!mx&&!lk&&C.estado.oro>=c,n=q.c+1;
  UI.titulo(g,24,390,'SUPER MEJORA',null,true,'una por cada '+S.cada+' oleadas');
  const r={x:24,y:398,w:312,h:156};UI.caja(g,r,'clara');
  fx(g,mx?'ÁRBOL AL MÁXIMO':'RANGO '+q.c+' → '+n,r.x+12,r.y+18,'#4a2c14',11,'left','rgba(0,0,0,0)',FT2);
  fx(g,'Sube todo un poco',r.x+r.w-12,r.y+18,'#8f640c',9,'right','rgba(0,0,0,0)');
  const r0=ARB.rango(q),r1=ARB.rango(q,n),L=[['crec','Fruta cada',ARB.mmss(ARB.intervalo(q)),ARB.mmss(ARB.intervalo(q,n))],['jugo','Fruta da',r0[0]+'-'+r0[1],r1[0]+'-'+r1[1]],['savia','Cura en su sala',ARB.cura(q)+'/s',ARB.cura(q,n)+'/s'],['alien','Comer cura',Math.round(ARB.alien(q)*100)+'%',Math.round(ARB.alien(q,n)*100)+'%']];
  L.forEach(([id,tx,a0,a1],i)=>{const x=r.x+10+(i%2)*150,y=r.y+30+Math.floor(i/2)*34;g.beginPath();g.roundRect(x,y,144,30,7);g.fillStyle='rgba(60,40,20,.08)';g.fill();
   g.beginPath();g.arc(x+15,y+15,11,0,7);g.fillStyle='#1d4a3e';g.fill();g.strokeStyle='#5fe0b0';g.lineWidth=1.4;g.stroke();g.save();g.translate(x+15,y+15);g.scale(.8,.8);ARB.icono(g,id,0,0);g.restore();
   fx(g,tx,x+31,y+12,'#6a4a2a',8.5,'left','rgba(0,0,0,0)');fx(g,a0+(mx?'':'  →  '),x+31,y+25,'#4a2c14',9.5,'left','rgba(0,0,0,0)',FT2);if(!mx){g.font='9.5px '+FT2;fx(g,a1,x+31+g.measureText(a0+'  →  ').width,y+25,'#2f8a3f',9.5,'left','rgba(0,0,0,0)',FT2);}});
  const b=ARB.bSup;if(mx)btn(g,b,{txt:'MÁXIMO',on:false});else if(lk){btn(g,b,{txt:'',on:false});candado(g,b.x+22,b.y+b.h/2+1,.9,'#cfcad8');fx(g,'SE ABRE EN LA OLEADA '+o,b.x+b.w/2+10,b.y+b.h/2+4,'#e8e2f0',11,'center');}
  else{btn(g,b,{txt:'',on:ok});fx(g,'SUPER MEJORAR',b.x+16,b.y+b.h/2+4,ok?'#fff':'#cfcad8',12,'left');D.moneda(g,b.x+b.w-66,b.y+b.h/2,1);fx(g,c>=10000?(c/1000).toFixed(c>=100000?0:1)+'k':String(c),b.x+b.w-54,b.y+b.h/2+4,ok?'#fff6c8':'#bdb8c8',12,'left');}}
 botonX(g,CA.bCerrar);avisoPanel(g,566);};
HUDIC.ar=(g,x,y)=>ARB.ico(g,x,y+1,.85,'#d8fff0');
