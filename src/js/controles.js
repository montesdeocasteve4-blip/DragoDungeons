// Joystick virtual (mitad izquierda) y botón FUEGO (mantener = lanzallamas).
// Teclado: WASD mover, ESPACIO mantener = fuego.
const IN={dx:0,dy:0,fire:false,tap:false,_o:null,_id:null,_fid:null,_k:{}};
IN.bCal={x:62,y:38,w:32,h:30};IN.bSk={x:98,y:38,w:32,h:30};IN.bMo={x:134,y:38,w:32,h:30};IN.bRi={x:170,y:38,w:32,h:30};IN.bStats={x:206,y:38,w:32,h:30};IN.bMa={x:242,y:38,w:32,h:30};IN.bFuego={x:292,y:556,r:42};IN.bCanon={x:290,y:478,r:27};IN.nu=null;IN.nuevas=[{k:'garra',id:'gar',b:{x:232,y:500,r:25},c:['#e0605a','#5a1410','#ffd0c0']},{k:'aliento',id:'ant',b:{x:244,y:434,r:26},c:['#ffb25a','#c4300f','#ffe0a0']}];IN.bDash={x:208,y:556,r:26};IN.dash=false;IN.canon=false;IN.canonSuelta=false;IN._kid=null;IN.sk=false;IN.ri=false;IN.stats=false;IN.eq=false;IN.mo=false;IN.cal=false;IN.bCompra={x:278,y:38,w:72,h:30};IN.compra=false;IN.tienda=false;IN.aleteo=false;IN.bAleteo={x:222,y:606,r:25};IN.bTienda={x:6,y:38,w:52,h:30}; // botón de comprar sala (arriba, en el HUD)
IN.tocaPanel=function(p){S.click();
  if(UI.tocaAyuda(p))return;
  if(MN.volv()&&dentro(p,MN.bVolver)){MN.volver();return;}
  if(MN.v){MN.tocar(p.x,p.y);return;}
  if(ST.abierto){ST.tocar(p.x,p.y);return;}
  if(MA.abierto){MA.tocar(p.x,p.y);return;}
  if(ARB.abierto){ARB.tocar(p.x,p.y);return;}
  if(MI.abierto){MI.tocar(p.x,p.y);return;}
  if(RI.abierto){RI.tocar(p.x,p.y);return;}
  if(SK.abierto){SK.tocar(p.x,p.y);return;}
  if(T.abierta){T.tocar(p.x,p.y);return;}
  if(EQ.abierto){EQ.tocar(p.x,p.y);return;}
  if(MO.abierto){MO.tocar(p.x,p.y);return;}
  if(CA.abierto){CA.tocar(p.x,p.y);return;}
  if(DM.abierto){DM.tocar(p.x,p.y);return;}
  if(GE.abierto){GE.tocar(p.x,p.y);return;}
  if(CU.abierto!==null){CU.tocar(p.x,p.y);return;}
};
(function(){
 const cv=document.getElementById('c');
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*C.W/r.width,y:(e.clientY-r.top)*C.H/r.height};};
 const en=(p,b)=>Math.hypot(p.x-b.x,p.y-b.y)<b.r+10;
 cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=pos(e);IN.tap=true;S.init();
  if(est==='pre'){PRE.toque(p);return;} // presentación de partida nueva
  const pan=T.abierta||EQ.abierto||MO.abierto||CA.abierto||DM.abierto||MN.v||GE.abierto||ST.abierto||RI.abierto||SK.abierto||MA.abierto||ARB.abierto||MI.abierto||CU.abierto!==null; // con un panel abierto, la esquina de arriba a la derecha es su X (no el botón de sonido)
  if(!pan&&dentro(p,S.bMute)){S.silencio();return;}
  if(pan){IN._pd={x:p.x,y:p.y,id:e.pointerId,drag:false,sc:MN.sc||0};return;} // con un panel abierto, el toque vale al SOLTAR sin arrastrar (arrastrar desplaza el menú)
  if(CU.cerca!==null||CU.carcel!==null){const b=CU.bAbrir;if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){if(CU.cerca!==null)CU.abrir();else CU.encarcelar();return;}}
  if(T.col){IN._cid=e.pointerId;cv.setPointerCapture(e.pointerId);T.toqueCol(p,true);return;}
  if(MN.tutToca(p))return;
  if(MN.toqueHud(p))return;
  if(MI.toque(p))return;
  if(ENT.toque(p))return;
  if(ARB.toque(p))return;
  if(TS.toque(p))return;
  if(DG.verBoton()&&dentro(p,IN.bModo)){DM.abrir();return;}
  if(C.gem.desbl&&dentro(p,IN.bGem)){GE.abrir();return;}
  {const esb=DG.esbJ(),c=[];{if(C.hab('dash'))c.push(['dash',IN.bDash]);if(!esb){if(C.hab('canon'))c.push(['canon',IN.bCanon]);for(const n of IN.nuevas)if(C.hab(n.k))c.push([n.id,n.b]);}}
   let best=null,bd=1e9;for(const[k,b]of c){const d=Math.hypot(p.x-b.x,p.y-b.y)-b.r;if(d<12&&d<bd){bd=d;best=k;}}
   if(best){if(best==='dash')IN.dash=true;else if(best==='aleteo')IN.aleteo=true;else if(best==='canon'){IN.canon=true;IN._kid=e.pointerId;cv.setPointerCapture(e.pointerId);}else IN.nu=best;return;}}
  const tb=IN.bTienda;if(p.x>tb.x&&p.x<tb.x+tb.w&&p.y>tb.y&&p.y<tb.y+tb.h){IN.tienda=true;return;}
  if(D.selloToca(p)){IN.compra=true;return;}
  if(en(p,IN.bFuego)){IN.fire=true;IN._fid=e.pointerId;cv.setPointerCapture(e.pointerId);return;}
  if(p.x<C.W*.62&&IN._id===null){IN._id=e.pointerId;IN._o=p;cv.setPointerCapture(e.pointerId);}});
 cv.addEventListener('pointermove',e=>{if(T.col&&e.pointerId===IN._cid){T.toqueCol(pos(e),false);return;}if(e.pointerId!==IN._id)return;const p=pos(e),dx=p.x-IN._o.x,dy=p.y-IN._o.y,l=Math.hypot(dx,dy),m=Math.min(l,40);
  IN.dx=l>6?dx/l*m/40:0;IN.dy=l>6?dy/l*m/40:0;});
 const fin=e=>{if(e.pointerId===IN._id){IN._id=null;IN._o=null;IN.dx=IN.dy=0;}if(e.pointerId===IN._fid){IN._fid=null;IN.fire=false;}if(e.pointerId===IN._kid){IN._kid=null;IN.canonSuelta=true;}};
 cv.addEventListener('pointermove',e=>{const d=IN._pd;if(!d||e.pointerId!==d.id)return;const p=pos(e);if(Math.hypot(p.x-d.x,p.y-d.y)>9)d.drag=true;if(d.drag&&MN.v==='hub')MN.sc=d.sc-(p.y-d.y);});
 const finPan=e=>{const d=IN._pd;if(!d||e.pointerId!==d.id)return;IN._pd=null;if(!d.drag&&e.type==='pointerup')IN.tocaPanel(pos(e));};
 cv.addEventListener('pointerup',finPan);cv.addEventListener('pointercancel',finPan);
 cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
 addEventListener('keydown',e=>{const k=e.key.toLowerCase();S.init();if(k==='m')S.silencio();IN._k[k]=1;if(k===' '){IN.fire=true;e.preventDefault();}if(k==='b')IN.compra=true;if(k==='t')IN.tienda=true;if(k==='e'&&C.hab('aleteo'))IN.aleteo=true;if((k==='shift'||k==='x')&&!e.repeat&&C.hab('dash'))IN.dash=true;if(k==='r'&&!e.repeat&&C.hab('canon'))IN.canon=true;if(k==='q')IN.eq=true;if(k==='i')IN.mo=true;if(k==='c')IN.cal=true;if(k==='escape'){if(T.abierta)T.cerrar();EQ.abierto=false;MO.abierto=false;CA.abierto=false;DM.abierto=false;MN.cerrar();GE.abierto=false;ST.abierto=false;}if(k==='p')IN.stats=true;IN.tap=true;});
 addEventListener('keyup',e=>{const k=e.key.toLowerCase();IN._k[k]=0;if(k===' ')IN.fire=false;if(k==='r')IN.canonSuelta=true;});
})();
IN.leer=function(){
 if(IN._id===null){const k=IN._k;IN.dx=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0);IN.dy=(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);
  const l=Math.hypot(IN.dx,IN.dy);if(l>1){IN.dx/=l;IN.dy/=l;}}
};
// Botones de ataque: círculos de piedra/color con ícono dibujado (sin texto), anillo de recarga y sombra de enfriamiento.
IN.base=function(g,b,c1,c2,borde,lista,pres){
 g.save();g.translate(b.x,b.y);if(pres)g.scale(.94,.94);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,b.r*.9,b.r*.9,b.r*.28,0,0,7);g.fill();
 const gr=g.createRadialGradient(-b.r*.35,-b.r*.4,2,0,0,b.r*1.1);gr.addColorStop(0,lista?c1:'#5a5362');gr.addColorStop(1,lista?c2:'#2c2733');
 g.fillStyle=gr;g.beginPath();g.arc(0,0,b.r,0,7);g.fill();g.strokeStyle=lista?borde:'#6a6272';g.lineWidth=3;g.stroke();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,b.r-4,0,7);g.stroke();
 g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(-b.r*.3,-b.r*.5,b.r*.45,b.r*.2,-.5,0,7);g.fill();g.restore();};
IN.anillo=function(g,b,p,col){g.save();g.translate(b.x,b.y);g.strokeStyle=col;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(0,0,b.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*p);g.stroke();g.restore();};
IN.dibujar=function(g,combustible,sobrecalent,aleteo,dash){
 if(IN._o){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(IN._o.x,IN._o.y,40,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(IN._o.x+IN.dx*40,IN._o.y+IN.dy*40,16,0,7);g.fill();}
 IN.dibBotones(g,combustible,sobrecalent,aleteo,dash);
};
