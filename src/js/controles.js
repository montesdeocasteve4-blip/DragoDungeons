// Joystick virtual (mitad izquierda) y botón FUEGO (mantener = lanzallamas).
// Teclado: WASD mover, ESPACIO mantener = fuego.
const IN={dx:0,dy:0,fire:false,tap:false,_o:null,_id:null,_fid:null,_k:{}};
// Botón de habilidad aún bloqueada: gris con candado y la oleada en que se desbloquea.
IN.bloq=function(g,b,k){IN.base(g,b,'#6a6478','#3a3644','#8a8596',false,false);candado(g,b.x,b.y-3,1.05,'#cfc9dc');g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=3;g.font='11px '+FT;g.textAlign='center';g.strokeText(C.desbl[k],b.x,b.y+b.r-9);g.fillText(C.desbl[k],b.x,b.y+b.r-9);};
IN.bCal={x:62,y:38,w:32,h:30};IN.bSk={x:98,y:38,w:32,h:30};IN.bMo={x:134,y:38,w:32,h:30};IN.bRi={x:170,y:38,w:32,h:30};IN.bStats={x:206,y:38,w:32,h:30};IN.bMa={x:242,y:38,w:32,h:30};IN.bFuego={x:292,y:556,r:42};IN.bCanon={x:306,y:474,r:28};IN.nu=null;IN.nuevas=[{k:'garra',id:'gar',b:{x:238,y:458,r:24},c:['#ffd98a','#b8741a','#fff0c8']},{k:'mordida',id:'mor',b:{x:240,y:402,r:24},c:['#ff8a6a','#a82a1a','#ffd0c0']},{k:'aliento',id:'ant',b:{x:306,y:408,r:26},c:['#ffb25a','#c4300f','#ffe0a0']}];IN.bDash={x:226,y:520,r:24};IN.dash=false;IN.canon=false;IN.canonSuelta=false;IN._kid=null;IN.sk=false;IN.ri=false;IN.stats=false;IN.eq=false;IN.mo=false;IN.cal=false;IN.bCompra={x:278,y:38,w:72,h:30};IN.compra=false;IN.tienda=false;IN.aleteo=false;IN.bAleteo={x:222,y:594,r:30};IN.bTienda={x:6,y:38,w:52,h:30}; // botón de comprar sala (arriba, en el HUD)
(function(){
 const cv=document.getElementById('c');
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*C.W/r.width,y:(e.clientY-r.top)*C.H/r.height};};
 const en=(p,b)=>Math.hypot(p.x-b.x,p.y-b.y)<b.r+10;
 cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=pos(e);IN.tap=true;S.init();
  if(dentro(p,S.bMute)){S.silencio();return;}
  if(T.abierta||EQ.abierto||MO.abierto||CA.abierto||DM.abierto||GE.abierto||ST.abierto||RI.abierto||SK.abierto||MA.abierto||CU.abierto!==null)S.click();
  if(ST.abierto){ST.tocar(p.x,p.y);return;}
  if(MA.abierto){MA.tocar(p.x,p.y);return;}
  if(RI.abierto){RI.tocar(p.x,p.y);return;}
  if(SK.abierto){SK.tocar(p.x,p.y);return;}
  if(T.abierta){T.tocar(p.x,p.y);return;}
  if(EQ.abierto){EQ.tocar(p.x,p.y);return;}
  if(MO.abierto){MO.tocar(p.x,p.y);return;}
  if(CA.abierto){CA.tocar(p.x,p.y);return;}
  if(DM.abierto){DM.tocar(p.x,p.y);return;}
  if(GE.abierto){GE.tocar(p.x,p.y);return;}
  if(CU.abierto!==null){CU.tocar(p.x,p.y);return;}
  if(CU.cerca!==null||CU.carcel!==null){const b=CU.bAbrir;if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){if(CU.cerca!==null)CU.abrir();else CU.encarcelar();return;}}
  if(T.col){IN._cid=e.pointerId;cv.setPointerCapture(e.pointerId);T.toqueCol(p,true);return;}
  if(TS.toque(p))return;
  if(dentro(p,IN.bModo)){DM.abrir();return;}
  if(C.gem.desbl&&dentro(p,IN.bGem)){GE.abrir();return;}
  if(!DG.esbJ()&&C.hab('aleteo')&&en(p,IN.bAleteo)){IN.aleteo=true;return;}
  if(C.hab('dash')&&en(p,IN.bDash)){IN.dash=true;return;}
  if(!DG.esbJ()&&C.modo!=='test')for(const n of IN.nuevas)if(C.hab(n.k)&&en(p,n.b)){IN.nu=n.id;return;}
  if(!DG.esbJ()&&C.hab('canon')&&en(p,IN.bCanon)){IN.canon=true;IN._kid=e.pointerId;cv.setPointerCapture(e.pointerId);return;}
  if(dentro(p,IN.bMo)){IN.mo=true;return;}
  if(dentro(p,IN.bCal)){IN.cal=true;return;}
  if(dentro(p,IN.bStats)){IN.stats=true;return;}
  if(dentro(p,IN.bSk)){IN.sk=true;return;}
  if(dentro(p,IN.bRi)){IN.ri=true;return;}
  if(dentro(p,IN.bMa)){IN.ma=true;return;}
  const tb=IN.bTienda;if(p.x>tb.x&&p.x<tb.x+tb.w&&p.y>tb.y&&p.y<tb.y+tb.h){IN.tienda=true;return;}
  const c=IN.bCompra;if(p.x>c.x&&p.x<c.x+c.w&&p.y>c.y&&p.y<c.y+c.h){IN.compra=true;return;}
  if(en(p,IN.bFuego)){IN.fire=true;IN._fid=e.pointerId;cv.setPointerCapture(e.pointerId);return;}
  if(p.x<C.W*.62&&IN._id===null){IN._id=e.pointerId;IN._o=p;cv.setPointerCapture(e.pointerId);}});
 cv.addEventListener('pointermove',e=>{if(T.col&&e.pointerId===IN._cid){T.toqueCol(pos(e),false);return;}if(e.pointerId!==IN._id)return;const p=pos(e),dx=p.x-IN._o.x,dy=p.y-IN._o.y,l=Math.hypot(dx,dy),m=Math.min(l,40);
  IN.dx=l>6?dx/l*m/40:0;IN.dy=l>6?dy/l*m/40:0;});
 const fin=e=>{if(e.pointerId===IN._id){IN._id=null;IN._o=null;IN.dx=IN.dy=0;}if(e.pointerId===IN._fid){IN._fid=null;IN.fire=false;}if(e.pointerId===IN._kid){IN._kid=null;IN.canonSuelta=true;}};
 cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
 addEventListener('keydown',e=>{const k=e.key.toLowerCase();S.init();if(k==='m')S.silencio();if(C.modo==='test'){const n=+k;if(n>=1&&n<=3)TS.usar(TS.slot[n-1]);}IN._k[k]=1;if(k===' '){IN.fire=true;e.preventDefault();}if(k==='b')IN.compra=true;if(k==='t')IN.tienda=true;if(k==='e'&&C.hab('aleteo'))IN.aleteo=true;if((k==='shift'||k==='x')&&!e.repeat&&C.hab('dash'))IN.dash=true;if(k==='r'&&!e.repeat&&C.hab('canon'))IN.canon=true;if(k==='q')IN.eq=true;if(k==='i')IN.mo=true;if(k==='c')IN.cal=true;if(k==='escape'){if(T.abierta)T.cerrar();EQ.abierto=false;MO.abierto=false;CA.abierto=false;DM.abierto=false;GE.abierto=false;ST.abierto=false;}if(k==='p')IN.stats=true;IN.tap=true;});
 addEventListener('keyup',e=>{const k=e.key.toLowerCase();IN._k[k]=0;if(k===' ')IN.fire=false;if(k==='r')IN.canonSuelta=true;});
})();
IN.leer=function(){
 if(IN._id===null){const k=IN._k;IN.dx=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0);IN.dy=(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);
  const l=Math.hypot(IN.dx,IN.dy);if(l>1){IN.dx/=l;IN.dy/=l;}}
};
// Botones de ataque: círculos de piedra/color con ícono dibujado (sin texto), anillo de recarga y sombra de enfriamiento.
// Habilidades de dragón (garras, mordida, aliento antiguo): botón con ícono y anillo de recarga. Solo se ve la siguiente por desbloquear.
IN.dibNuevas=function(g){if(DG.esbJ())return;let sig=false;for(const n of IN.nuevas){const b=n.b;
 if(!C.hab(n.k)){if(sig)continue;sig=true;IN.bloq(g,b,n.k);continue;}
 const h=TS.hab.find(q=>q.id===n.id),cd=TS.cd[n.id]||0,lis=cd<=0;IN.base(g,b,n.c[0],n.c[1],n.c[2],lis,false);g.save();g.translate(b.x,b.y);if(!lis)g.globalAlpha=.55;TS.icono(g,n.id,0,0,b.r>25?1.5:1.35);g.restore();if(!lis)IN.anillo(g,b,1-cd/h.cd,'rgba(255,255,255,.9)');}};
IN.base=function(g,b,c1,c2,borde,lista,pres){
 g.save();g.translate(b.x,b.y);if(pres)g.scale(.94,.94);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,b.r*.9,b.r*.9,b.r*.28,0,0,7);g.fill();
 const gr=g.createRadialGradient(-b.r*.35,-b.r*.4,2,0,0,b.r*1.1);gr.addColorStop(0,lista?c1:'#5a5362');gr.addColorStop(1,lista?c2:'#2c2733');
 g.fillStyle=gr;g.beginPath();g.arc(0,0,b.r,0,7);g.fill();g.strokeStyle=lista?borde:'#6a6272';g.lineWidth=3;g.stroke();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,b.r-4,0,7);g.stroke();
 g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(-b.r*.3,-b.r*.5,b.r*.45,b.r*.2,-.5,0,7);g.fill();g.restore();};
IN.anillo=function(g,b,p,col){g.save();g.translate(b.x,b.y);g.strokeStyle=col;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(0,0,b.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*p);g.stroke();g.restore();};
IN.icoLlama=function(g,s,col){g.save();g.scale(s,s);
 g.beginPath();g.moveTo(0,-15);g.bezierCurveTo(10,-6,13,2,8,9);g.bezierCurveTo(5,14,-5,14,-8,9);g.bezierCurveTo(-12,2,-7,-4,-3,-8);g.bezierCurveTo(-3,-4,-1,-4,0,-15);g.closePath();
 g.fillStyle=col||'#fff3c8';g.fill();g.strokeStyle='#9a3a10';g.lineWidth=1.6;g.stroke();
 g.beginPath();g.moveTo(0,-2);g.bezierCurveTo(5,3,6,7,3,10);g.bezierCurveTo(0,12,-4,10,-4,6);g.bezierCurveTo(-4,3,-1,2,0,-2);g.closePath();g.fillStyle='#ff9a2a';g.fill();g.restore();};
IN.icoAla=function(g,s){g.save();g.scale(s,s);
 for(const f of[1,-1]){g.save();g.scale(f,1);g.translate(2,2);
  g.beginPath();g.moveTo(0,6);g.bezierCurveTo(2,-8,10,-14,18,-14);g.bezierCurveTo(15,-9,16,-6,13,-3);g.bezierCurveTo(14,0,11,3,8,4);g.bezierCurveTo(8,7,4,9,0,6);g.closePath();
  g.fillStyle='#e8f6ff';g.fill();g.strokeStyle='#2f6f98';g.lineWidth=1.6;g.stroke();
  g.strokeStyle='#8cc4e4';g.lineWidth=1.1;g.beginPath();g.moveTo(3,4);g.lineTo(13,-8);g.moveTo(3,5);g.lineTo(10,-1);g.stroke();g.restore();}
 g.restore();};
IN.icoCanon=function(g,s){g.save();g.scale(s,s);
 g.beginPath();g.moveTo(-14,-7);g.bezierCurveTo(-6,-6,-2,-3,0,0);g.bezierCurveTo(-2,3,-6,6,-14,7);g.bezierCurveTo(-11,3,-11,-3,-14,-7);g.closePath();g.fillStyle='#ff8a2a';g.fill();g.strokeStyle='#9a3a10';g.lineWidth=1.3;g.stroke();
 g.beginPath();g.arc(4,0,10,0,7);g.fillStyle='#ffd35c';g.fill();g.strokeStyle='#9a3a10';g.lineWidth=1.8;g.stroke();
 g.beginPath();g.arc(4,0,5.5,0,7);g.fillStyle='#fffbe0';g.fill();
 g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(1,-4,3,1.6,-.5,0,7);g.fill();g.restore();};
IN.icoEspada=function(g,s){g.save();g.scale(s,s);g.rotate(-.78);g.lineCap='round';g.lineJoin='round';g.fillStyle='#e8eef4';g.strokeStyle='#1f2a35';g.lineWidth=2;g.beginPath();g.moveTo(0,-15);g.lineTo(3.4,-9);g.lineTo(3.4,5);g.lineTo(-3.4,5);g.lineTo(-3.4,-9);g.closePath();g.fill();g.stroke();g.fillStyle='#d9a21b';g.beginPath();g.roundRect(-8,5,16,3.6,1.5);g.fill();g.stroke();g.fillStyle='#7a4b2a';g.beginPath();g.roundRect(-2,8.6,4,7,1.5);g.fill();g.stroke();g.restore();};
IN.icoDash=function(g,s){g.save();g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 for(const x of[-7,3]){g.beginPath();g.moveTo(x,-8);g.lineTo(x+8,0);g.lineTo(x,8);g.strokeStyle='#1f3d52';g.lineWidth=5.5;g.stroke();g.strokeStyle='#eaf8ff';g.lineWidth=3;g.stroke();}
 g.strokeStyle='rgba(234,248,255,.8)';g.lineWidth=1.8;for(const y of[-6,0,6]){g.beginPath();g.moveTo(-15,y);g.lineTo(-11,y);g.stroke();}g.restore();};
IN.dibujar=function(g,combustible,sobrecalent,aleteo,dash){
 if(IN._o){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(IN._o.x,IN._o.y,40,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(IN._o.x+IN.dx*40,IN._o.y+IN.dy*40,16,0,7);g.fill();}
 // LANZALLAMAS (mantener): anillo = combustible
 let b=IN.bFuego;if(DG.esbJ()){IN.base(g,b,'#e8e2d0','#7a7488','#fff',true,IN.fire);g.save();g.translate(b.x,b.y);IN.icoEspada(g,1.5);g.restore();
  b=IN.bDash;const ld=dash>=1;IN.base(g,b,'#9ad8f2','#2b7aa0','#d6f1ff',ld,false);g.save();g.translate(b.x,b.y);if(!ld)g.globalAlpha=.55;IN.icoDash(g,.85);g.restore();if(!ld)IN.anillo(g,b,dash,'rgba(255,255,255,.9)');return;}
 IN.base(g,b,'#ffb25a','#e0561c','#ffd98a',!sobrecalent,IN.fire);
 g.save();g.translate(b.x,b.y+2);IN.icoLlama(g,1.25,sobrecalent?'#8a8290':'#fff3c8');g.restore();
 IN.anillo(g,b,combustible,sobrecalent?'#ff6a5a':'rgba(255,255,255,.9)');
 if(C.modo==='test')return; // en el modo TEST estos tres botones los dibuja TS.hud con las habilidades nuevas
 IN.dibNuevas(g);
 // ALETEO: ícono de alas, el anillo se llena al recargar
 b=IN.bAleteo;const la=aleteo>=1;
 if(!C.hab('aleteo'))IN.bloq(g,b,'aleteo');else{IN.base(g,b,'#8fd4f4','#2f7fb0','#d6f1ff',la,false);
 g.save();g.translate(b.x,b.y+1);IN.icoAla(g,1.15);g.restore();if(!la)IN.anillo(g,b,aleteo,'rgba(255,255,255,.9)');}
 // DASH: chevrones de velocidad; el anillo se llena al recargar
 b=IN.bDash;const ld=dash>=1;
 if(!C.hab('dash'))IN.bloq(g,b,'dash');else{IN.base(g,b,'#9ad8f2','#2b7aa0','#d6f1ff',ld,false);g.save();g.translate(b.x,b.y);if(!ld)g.globalAlpha=.55;IN.icoDash(g,.85);g.restore();if(!ld)IN.anillo(g,b,dash,'rgba(255,255,255,.9)');}
 // CAÑÓN DE FUEGO: bola de fuego; mientras carga el anillo es dorado
 b=IN.bCanon;const lc=K.cd<=0&&!K.cargando&&!K.bola,pc=K.cargando?K.frac():1-K.cd/K.cdMax;
 if(!C.hab('canon')){IN.bloq(g,b,'canon');return;}
 IN.base(g,b,'#ff9d6a','#b8321a','#ffcf9a',lc,K.cargando);
 g.save();g.translate(b.x,b.y);if(!lc&&!K.cargando)g.globalAlpha=.55;IN.icoCanon(g,1);g.restore();
 if(K.cargando){g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=3;g.font='12px '+FT;g.textAlign='center';const tx='x'+K.mult().toFixed(1);g.strokeText(tx,b.x,b.y-b.r-9);g.fillText(tx,b.x,b.y-b.r-9);}
 if(!lc)IN.anillo(g,b,Math.max(0,Math.min(1,pc)),K.cargando?'#ffd35c':'rgba(255,255,255,.9)');
 if(!lc&&!K.cargando&&K.cd>0){g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=3;g.font='13px '+FT;g.textAlign='center';const tx=Math.ceil(K.cd);g.strokeText(tx,b.x,b.y+5);g.fillText(tx,b.x,b.y+5);}
};
