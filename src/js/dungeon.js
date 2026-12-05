// Modo Dungeon: infinito, empieza de cero cada vez (no toca tu progreso real). Juegas como un esbirro con x1.5 de vida y daño.
// Ganas gemas rojas (1 por oleada, +1 más cada 3 oleadas) que valen en ambos mapas: tienda de gemas con el Orbe de la vida.
const DG={total:0,kd:1.5};
DG.activo=()=>C.modo==='dungeon';
DG.esbJ=()=>DG.activo()&&C.estado.esb>0; // controlas un esbirro solo si ya tienes uno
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
D.orbe=function(g,x,y,s,tipo){s=s||1;const dan=tipo==='dano',c=dan?['#fff0c8','#ff8a3a','#8a2a0c','#4a1604']:['#eaffd0','#5fd16a','#1c6a34','#0f3a1c'];g.save();g.translate(x,y);g.scale(s,s);const gr=g.createRadialGradient(-4,-5,2,0,0,16);gr.addColorStop(0,c[0]);gr.addColorStop(.45,c[1]);gr.addColorStop(1,c[2]);
 g.beginPath();g.arc(0,0,15,0,7);g.fillStyle=gr;g.fill();g.strokeStyle=c[3];g.lineWidth=2;g.stroke();g.fillStyle='#fff';
 if(dan){g.beginPath();g.moveTo(0,-9);g.lineTo(5,-1);g.lineTo(1.6,-1);g.lineTo(3,8);g.lineTo(-5,0);g.lineTo(-1.6,0);g.closePath();g.fill();} // rayo
 else{g.fillRect(-1.6,-7,3.2,14);g.fillRect(-7,-1.6,14,3.2);} // cruz de vida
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
 for(const[ic,tx]of[[0,'Empiezas de dragón; con un esbirro, lo controlas (x1.5)'],[1,'Modo infinito: empieza de cero cada vez'],[2,'Tu progreso real no se toca'],[3,'1 gema por oleada, +1 más cada 3 oleadas']]){
  g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.roundRect(40,y-14,280,28,8);g.fill();
  if(ic===0)D.craneo(g,58,y,6);else if(ic===1){g.strokeStyle='#ffd8dc';g.lineWidth=2.4;g.beginPath();g.arc(58,y,6,.5,5.8);g.stroke();g.fillStyle='#ffd8dc';g.beginPath();g.moveTo(64,y-6);g.lineTo(66,y+1);g.lineTo(59,y-1);g.fill();}else if(ic===2){g.strokeStyle='#7dff8a';g.lineWidth=2.4;g.beginPath();g.moveTo(52,y);g.lineTo(57,y+5);g.lineTo(65,y-5);g.stroke();}else D.gema(g,58,y,.8);
  g.fillStyle='#f4e6e8';g.font='bold 11px sans-serif';g.textAlign='left';g.fillText(tx,76,y+4);y+=36;}
 D.gema(g,70,418,1.1);g.fillStyle='#ffd8dc';g.font='bold 13px sans-serif';g.fillText('Gemas: '+C.gem.n+'   ·   Mejor oleada: '+C.gem.mejor,86,423);
 const b=DM.bAccion,dun=DG.activo();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,12);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,dun?'#e6c878':'#e0566a');gr.addColorStop(1,dun?'#caa650':'#a8243a');g.fillStyle=gr;g.fill();g.strokeStyle=dun?'#8f640c':'#4a0a14';g.lineWidth=3;g.stroke();
 g.fillStyle=dun?'#4a2c14':'#fff';g.font='bold 15px sans-serif';g.textAlign='center';g.fillText(dun?'VOLVER A MI MAZMORRA':'ENTRAR AL DUNGEON',b.x+b.w/2+10,b.y+b.h/2+5);D.puertaIco(g,b.x+30,b.y+b.h/2,1);
 botonX(g,DM.bCerrar);avisoPanel(g,556);};
// ===== Tienda de gemas rojas: lo comprado aquí NO se reinicia con el Dungeon y vale en ambos mapas =====
const GE={abierto:false,bCerrar:{x:110,y:578,w:140,h:34}};
GE.items=[{id:'orbeD',tipo:'dano',nombre:'ORBE DE DAÑO',costo:1,desc:['Multiplica tu daño x1.5','en todos los mapas'],ok:'¡Orbe de daño! Daño x1.5'},
 {id:'orbeV',tipo:'vida',nombre:'ORBE DE LA VIDA',costo:1,desc:['Cura 0.5% de tu vida por segundo','en todos los mapas'],ok:'¡Orbe de la vida! Cura 0.5%/s'}];
GE.costo=it=>it.id==='orbeV'?C.costoV(C.gem.vidaN+1):it.costo;
GE.card=i=>({x:26,y:140+i*214,w:308,h:200});GE.btn=i=>{const c=GE.card(i);return{x:c.x+34,y:c.y+c.h-58,w:c.w-68,h:46};};
GE.abrir=()=>{if(C.gem.desbl)GE.abierto=true;};GE.cerrar=()=>{GE.abierto=false;};
GE.tocar=function(x,y){const p={x,y};if(dentro(p,GE.bCerrar)||x<10||x>350||y<30||y>630){GE.cerrar();return;}
 GE.items.forEach((it,i)=>{if(!dentro(p,GE.btn(i)))return;const lv=it.id==='orbeV';if(!lv&&C.gem[it.id]){aviso={txt:'Ya lo tienes',t:1.4};return;}const co=GE.costo(it);if(C.gem.n<co){aviso={txt:'Te faltan '+(co-C.gem.n)+' gemas',t:1.8};return;}
  C.gem.n-=co;if(lv){C.gem.vidaN++;C.gem.orbeV=true;it=Object.assign({},it,{ok:'¡Orbe de la vida nivel '+C.gem.vidaN+'! Cura '+(C.gem.vidaN*.5)+'%/s'});}else C.gem[it.id]=true;C.guardarGem();S.pocion();aviso={txt:it.ok,t:2.4};});};
GE.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'GEMAS ROJAS','Mejoras permanentes · valen en todos los mapas');
 g.beginPath();g.roundRect(110,92,140,30,15);g.fillStyle='#2a1c2e';g.fill();g.strokeStyle='#d8243a';g.lineWidth=2;g.stroke();D.gema(g,134,107,1.2);g.fillStyle='#ffd8dc';g.font='bold 17px sans-serif';g.textAlign='left';g.fillText(C.gem.n,152,113);
 GE.items.forEach((it,i)=>{const c=GE.card(i),own=it.id!=='orbeV'&&C.gem[it.id],b=GE.btn(i),co=GE.costo(it),ok=!own&&C.gem.n>=co;
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,14);let gr=g.createLinearGradient(0,c.y,0,c.y+c.h);gr.addColorStop(0,'#f4ead0');gr.addColorStop(1,'#dccca2');g.fillStyle=gr;g.fill();g.strokeStyle='#7a5a34';g.lineWidth=2.4;g.stroke();
  const gl=g.createRadialGradient(c.x+62,c.y+58,4,c.x+62,c.y+58,50);gl.addColorStop(0,it.tipo==='dano'?'rgba(255,150,70,.45)':'rgba(120,255,140,.45)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(c.x+10,c.y+8,104,100);
  D.orbe(g,c.x+62,c.y+58+Math.sin(t*2+i)*2,1.9,it.tipo);
  g.fillStyle='#4a2c14';g.textAlign='left';g.font='bold 15px sans-serif';g.fillText(it.nombre,c.x+112,c.y+42);g.font='bold 11px sans-serif';(it.id==='orbeV'?['Cura '+(C.gem.vidaN*.5)+'% de vida por segundo','Nivel '+C.gem.vidaN+' → '+(C.gem.vidaN+1)+' (+0.5%/s)']:it.desc).forEach((d,k)=>g.fillText(d,c.x+112,c.y+64+k*16));
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,12);const g2=g.createLinearGradient(0,b.y,0,b.y+b.h);g2.addColorStop(0,own?'#7acb5a':ok?'#e0566a':'#b8b0a0');g2.addColorStop(1,own?'#4f9a3a':ok?'#a8243a':'#9a9284');g.fillStyle=g2;g.fill();g.strokeStyle=own?'#2f6a1e':ok?'#4a0a14':'#6a6258';g.lineWidth=3;g.stroke();
  if(own){g.fillStyle='#fff';g.font='bold 16px sans-serif';g.textAlign='center';g.fillText('COMPRADO',b.x+b.w/2,b.y+b.h/2+6);}else{D.gema(g,b.x+b.w/2-22,b.y+b.h/2,1.4);g.fillStyle=ok?'#fff':'#6a2a20';g.font='bold 22px sans-serif';g.textAlign='left';g.fillText(co,b.x+b.w/2-4,b.y+b.h/2+8);}});
 botonX(g,GE.bCerrar);avisoPanel(g,556);};
