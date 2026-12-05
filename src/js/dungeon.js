// Modo Dungeon: infinito, empieza de cero cada vez (no toca tu progreso real). Juegas como un esbirro con x1.5 de vida y daño.
// Ganas gemas rojas (1 por oleada, +1 más cada 3 oleadas) que valen en ambos mapas: tienda de gemas con el Orbe de la vida.
const DG={total:0,costoOrbe:20,kd:1.5};
DG.activo=()=>C.modo==='dungeon';
DG.gemasOleada=w=>1+Math.floor((w-1)/3);
DG.gana=function(w){const n=DG.gemasOleada(w),nueva=!C.gem.desbl;C.gem.n+=n;DG.total+=n;C.gem.desbl=true;if(w>C.gem.mejor)C.gem.mejor=w;C.guardarGem();return{n,nueva};};
DG.entrar=function(){C.guardar();C.modo='dungeon';C.estado=C.estadoNuevo();DG.total=0;C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();aviso={txt:'¡Dungeon! Defiende con tu esbirro',t:2.4};};
DG.salir=function(){C.modo='normal';C.cargar();C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();};
// Cuerpo a cuerpo del esbirro jugador: alza .12 s, tajo .1 s, recupera .2 s; el golpe cae al empezar el tajo.
DG.melee=function(dt){const E=C.esbirro;dr.at=(dr.at||0)+dt;dr.ast=dr.ast||'idle';
 if(dr.ast==='idle'){if(IN.fire&&dr.at>=.1){dr.ast='alza';dr.at=0;}}
 else if(dr.ast==='alza'){if(dr.at>=.12){dr.ast='tajo';dr.at=0;S.golpe2&&S.golpe2();
   for(const h of hs){if(h.muerto)continue;const dx=h.x-dr.x,dy=h.y-dr.y;if(Math.hypot(dx,dy)<70&&dx*dr.face>-14){h.dano(E.dano*(dr.mult||1));h.kx=dr.face*110;h.ky=0;}}}}
 else if(dr.ast==='tajo'){if(dr.at>=.1){dr.ast='recupera';dr.at=0;}}
 else if(dr.at>=.2){dr.ast='idle';dr.at=0;}};
DG.dibujarJugador=function(g){const e={x:dr.x,y:dr.y,k:1.55,face:dr.face,est:dr.ast==='alza'||dr.ast==='tajo'||dr.ast==='recupera'?dr.ast:'sigue',mov:Math.hypot(dr.vx,dr.vy)>5,t:dr.t,idx:0};
 if(dr.flash>0)D.destello(g,dr.x,dr.y-12*1.55,1.55,70,70,c=>D.esbirro(c,{x:0,y:12,k:1,face:dr.face,est:e.est,mov:e.mov,t:dr.t,idx:0}),dr.t);else D.esbirro(g,e);};
// ===== Iconos =====
D.gema=function(g,x,y,s){s=s||1;g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';
 g.beginPath();g.moveTo(-7,-3);g.lineTo(-4,-8);g.lineTo(4,-8);g.lineTo(7,-3);g.lineTo(0,8);g.closePath();g.fillStyle='#d8243a';g.fill();g.strokeStyle='#4a0a14';g.lineWidth=1.3;g.stroke();
 g.beginPath();g.moveTo(-7,-3);g.lineTo(7,-3);g.moveTo(-2,-3);g.lineTo(0,8);g.moveTo(2,-3);g.lineTo(0,8);g.moveTo(-4,-8);g.lineTo(-2,-3);g.moveTo(4,-8);g.lineTo(2,-3);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.stroke();
 g.fillStyle='rgba(255,210,215,.85)';g.beginPath();g.moveTo(-4,-7);g.lineTo(-1,-7);g.lineTo(-2.5,-4);g.closePath();g.fill();g.restore();};
D.orbe=function(g,x,y,s){s=s||1;g.save();g.translate(x,y);g.scale(s,s);const gr=g.createRadialGradient(-4,-5,2,0,0,16);gr.addColorStop(0,'#eaffd0');gr.addColorStop(.45,'#5fd16a');gr.addColorStop(1,'#1c6a34');
 g.beginPath();g.arc(0,0,15,0,7);g.fillStyle=gr;g.fill();g.strokeStyle='#0f3a1c';g.lineWidth=2;g.stroke();
 g.fillStyle='#fff';g.fillRect(-1.6,-7,3.2,14);g.fillRect(-7,-1.6,14,3.2); // cruz de vida
 g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-6,-8,4,2.4,-.6,0,7);g.fill();g.restore();};
D.puertaIco=function(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.beginPath();g.moveTo(-8,9);g.lineTo(-8,-3);g.arc(0,-3,8,Math.PI,0);g.lineTo(8,9);g.closePath();g.fillStyle='#2a2036';g.fill();g.strokeStyle='#d6c9a8';g.lineWidth=2;g.stroke();
 g.beginPath();g.moveTo(-4,9);g.lineTo(-4,-2);g.arc(0,-2,4,Math.PI,0);g.lineTo(4,9);g.closePath();g.fillStyle='#d8243a';g.fill();g.restore();};
IN.bModo={x:8,y:80,w:34,h:28};IN.bGem={x:46,y:80,w:62,h:28};
DG.botones=function(g){
 for(const[b,ic]of[[IN.bModo,0],[IN.bGem,1]]){if(ic&&!C.gem.desbl)continue;const on=ic?true:DG.activo();
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle=on&&!ic?'#5a1a24':'#2a2530';g.fill();g.strokeStyle=ic?'#d8243a':on?'#ff8a6a':'#8a7a9a';g.lineWidth=1.8;g.stroke();
  if(ic){D.gema(g,b.x+16,b.y+14,1.05);g.fillStyle='#ffd8dc';g.font='bold 13px sans-serif';g.textAlign='left';g.fillText(C.gem.n,b.x+29,b.y+19);}else D.puertaIco(g,b.x+17,b.y+15,.95);}
 if(DG.activo()){g.fillStyle='#ff8a6a';g.font='bold 9px sans-serif';g.textAlign='left';g.fillText('DUNGEON',112,98);}};
// ===== Panel de modos =====
const DM={abierto:false,bCerrar:{x:110,y:578,w:140,h:34},bAccion:{x:36,y:500,w:288,h:56}};
DM.abrir=()=>{DM.abierto=true;};DM.cerrar=()=>{DM.abierto=false;};
DM.tocar=function(x,y){const p={x,y};if(dentro(p,DM.bCerrar)||x<10||x>350||y<30||y>630){DM.cerrar();return;}
 if(dentro(p,DM.bAccion)){if(DG.activo())DG.salir();else DG.entrar();}};
DM.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'MODOS',DG.activo()?'Estás en el Dungeon':'Estás en tu mazmorra');
 g.beginPath();g.roundRect(28,98,304,360,12);g.fillStyle='#2a1c2e';g.fill();g.strokeStyle='#d8243a';g.lineWidth=2.4;g.stroke();
 g.fillStyle='#ffd8dc';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText('DUNGEON',180,128);
 g.save();g.translate(180,206);g.scale(1.2,1.2);D.esbirro(g,{x:0,y:12,k:1.55,face:1,est:'sigue',mov:false,t:t,idx:0});g.restore();
 g.textAlign='left';g.font='bold 12px sans-serif';let y=262;
 for(const[ic,tx]of[[0,'Juegas como un esbirro: vida y daño x1.5'],[1,'Modo infinito: empieza de cero cada vez'],[2,'Tu progreso real no se toca'],[3,'1 gema por oleada, +1 más cada 3 oleadas']]){
  g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.roundRect(40,y-14,280,28,8);g.fill();
  if(ic===0)D.craneo(g,58,y,6);else if(ic===1){g.strokeStyle='#ffd8dc';g.lineWidth=2.4;g.beginPath();g.arc(58,y,6,.5,5.8);g.stroke();g.fillStyle='#ffd8dc';g.beginPath();g.moveTo(64,y-6);g.lineTo(66,y+1);g.lineTo(59,y-1);g.fill();}else if(ic===2){g.strokeStyle='#7dff8a';g.lineWidth=2.4;g.beginPath();g.moveTo(52,y);g.lineTo(57,y+5);g.lineTo(65,y-5);g.stroke();}else D.gema(g,58,y,.8);
  g.fillStyle='#f4e6e8';g.font='bold 11px sans-serif';g.textAlign='left';g.fillText(tx,76,y+4);y+=36;}
 D.gema(g,70,418,1.1);g.fillStyle='#ffd8dc';g.font='bold 13px sans-serif';g.fillText('Gemas: '+C.gem.n+'   ·   Mejor oleada: '+C.gem.mejor,86,423);
 const b=DM.bAccion,dun=DG.activo();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,12);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,dun?'#e6c878':'#e0566a');gr.addColorStop(1,dun?'#caa650':'#a8243a');g.fillStyle=gr;g.fill();g.strokeStyle=dun?'#8f640c':'#4a0a14';g.lineWidth=3;g.stroke();
 g.fillStyle=dun?'#4a2c14':'#fff';g.font='bold 15px sans-serif';g.textAlign='center';g.fillText(dun?'VOLVER A MI MAZMORRA':'ENTRAR AL DUNGEON',b.x+b.w/2+10,b.y+b.h/2+5);D.puertaIco(g,b.x+30,b.y+b.h/2,1);
 botonX(g,DM.bCerrar);avisoPanel(g,556);};
// ===== Tienda de gemas rojas =====
const GE={abierto:false,bCerrar:{x:110,y:578,w:140,h:34},bComprar:{x:50,y:386,w:260,h:54}};
GE.abrir=()=>{if(C.gem.desbl)GE.abierto=true;};GE.cerrar=()=>{GE.abierto=false;};
GE.tocar=function(x,y){const p={x,y};if(dentro(p,GE.bCerrar)||x<10||x>350||y<30||y>630){GE.cerrar();return;}
 if(dentro(p,GE.bComprar)){if(C.gem.orbe){aviso={txt:'Ya tienes el Orbe de la vida',t:1.6};return;}if(C.gem.n<DG.costoOrbe){aviso={txt:'Te faltan '+(DG.costoOrbe-C.gem.n)+' gemas',t:1.8};return;}
  C.gem.n-=DG.costoOrbe;C.gem.orbe=true;C.guardarGem();S.pocion();aviso={txt:'¡Orbe de la vida! Cura 0.5%/s y daño x1.2',t:2.4};}};
GE.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'GEMAS ROJAS','Mejoras para ti, en todos los mapas');
 g.beginPath();g.roundRect(110,96,140,30,15);g.fillStyle='#2a1c2e';g.fill();g.strokeStyle='#d8243a';g.lineWidth=2;g.stroke();D.gema(g,134,111,1.2);g.fillStyle='#ffd8dc';g.font='bold 17px sans-serif';g.textAlign='left';g.fillText(C.gem.n,152,117);
 g.beginPath();g.roundRect(30,146,300,226,14);const gr=g.createLinearGradient(0,146,0,372);gr.addColorStop(0,'#f4ead0');gr.addColorStop(1,'#dccca2');g.fillStyle=gr;g.fill();g.strokeStyle='#7a5a34';g.lineWidth=2.4;g.stroke();
 const gl=g.createRadialGradient(180,206,4,180,206,60);gl.addColorStop(0,'rgba(120,255,140,.45)');gl.addColorStop(1,'rgba(120,255,140,0)');g.fillStyle=gl;g.fillRect(100,146,160,120);
 D.orbe(g,180,206+Math.sin(t*2)*2,2);
 g.fillStyle='#4a2c14';g.textAlign='center';g.font='bold 17px sans-serif';g.fillText('ORBE DE LA VIDA',180,262);
 g.font='bold 12px sans-serif';g.fillText('Cura 0.5% de tu vida por segundo',180,292);g.fillText('Daño general x1.2 (todos los mapas)',180,314);
 g.fillStyle='#6a4a2a';g.font='bold 10px sans-serif';g.fillText(C.gem.orbe?'ACTIVO':'Se queda para siempre',180,346);
 const b=GE.bComprar,ok=!C.gem.orbe&&C.gem.n>=DG.costoOrbe;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,12);const g2=g.createLinearGradient(0,b.y,0,b.y+b.h);g2.addColorStop(0,C.gem.orbe?'#7acb5a':ok?'#e0566a':'#b8b0a0');g2.addColorStop(1,C.gem.orbe?'#4f9a3a':ok?'#a8243a':'#9a9284');g.fillStyle=g2;g.fill();g.strokeStyle=C.gem.orbe?'#2f6a1e':ok?'#4a0a14':'#6a6258';g.lineWidth=3;g.stroke();
 if(C.gem.orbe){g.fillStyle='#fff';g.font='bold 16px sans-serif';g.fillText('COMPRADO',b.x+b.w/2,b.y+b.h/2+6);}else{D.gema(g,b.x+b.w/2-24,b.y+b.h/2,1.5);g.fillStyle=ok?'#fff':'#6a2a20';g.font='bold 22px sans-serif';g.textAlign='left';g.fillText(DG.costoOrbe,b.x+b.w/2-4,b.y+b.h/2+8);}
 botonX(g,GE.bCerrar);avisoPanel(g,556);};
