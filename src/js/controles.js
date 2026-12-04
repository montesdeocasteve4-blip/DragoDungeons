// Joystick virtual (mitad izquierda) y botón FUEGO (mantener = lanzallamas).
// Teclado: WASD mover, ESPACIO mantener = fuego.
const IN={dx:0,dy:0,fire:false,tap:false,_o:null,_id:null,_fid:null,_k:{}};
IN.bFuego={x:290,y:560,r:44};IN.bCompra={x:240,y:40,w:100,h:28};IN.compra=false;IN.tienda=false;IN.aleteo=false;IN.bAleteo={x:222,y:592,r:30};IN.bTienda={x:78,y:40,w:70,h:28}; // botón de comprar sala (arriba, en el HUD)
(function(){
 const cv=document.getElementById('c');
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*C.W/r.width,y:(e.clientY-r.top)*C.H/r.height};};
 const en=(p,b)=>Math.hypot(p.x-b.x,p.y-b.y)<b.r+10;
 cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=pos(e);IN.tap=true;
  if(T.abierta){T.tocar(p.x,p.y);return;}
  if(CU.abierto!==null){CU.tocar(p.x,p.y);return;}
  if(C.estado.esb>0){const b=CU.bOrden;if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){CU.ciclar();return;}}
  if(CU.cerca!==null){const b=CU.bAbrir;if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){CU.abrir();return;}}
  if(T.col){IN._cid=e.pointerId;cv.setPointerCapture(e.pointerId);T.toqueCol(p,true);return;}
  if(en(p,IN.bAleteo)){IN.aleteo=true;return;}
  const tb=IN.bTienda;if(p.x>tb.x&&p.x<tb.x+tb.w&&p.y>tb.y&&p.y<tb.y+tb.h){IN.tienda=true;return;}
  const c=IN.bCompra;if(p.x>c.x&&p.x<c.x+c.w&&p.y>c.y&&p.y<c.y+c.h){IN.compra=true;return;}
  if(en(p,IN.bFuego)){IN.fire=true;IN._fid=e.pointerId;cv.setPointerCapture(e.pointerId);return;}
  if(p.x<C.W*.62&&IN._id===null){IN._id=e.pointerId;IN._o=p;cv.setPointerCapture(e.pointerId);}});
 cv.addEventListener('pointermove',e=>{if(T.col&&e.pointerId===IN._cid){T.toqueCol(pos(e),false);return;}if(e.pointerId!==IN._id)return;const p=pos(e),dx=p.x-IN._o.x,dy=p.y-IN._o.y,l=Math.hypot(dx,dy),m=Math.min(l,40);
  IN.dx=l>6?dx/l*m/40:0;IN.dy=l>6?dy/l*m/40:0;});
 const fin=e=>{if(e.pointerId===IN._id){IN._id=null;IN._o=null;IN.dx=IN.dy=0;}if(e.pointerId===IN._fid){IN._fid=null;IN.fire=false;}};
 cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
 addEventListener('keydown',e=>{const k=e.key.toLowerCase();IN._k[k]=1;if(k===' '){IN.fire=true;e.preventDefault();}if(k==='b')IN.compra=true;if(k==='t')IN.tienda=true;if(k==='e')IN.aleteo=true;if(k==='q'&&C.estado.esb>0)CU.ciclar();if(k==='escape'&&T.abierta)T.cerrar();IN.tap=true;});
 addEventListener('keyup',e=>{const k=e.key.toLowerCase();IN._k[k]=0;if(k===' ')IN.fire=false;});
})();
IN.leer=function(){
 if(IN._id===null){const k=IN._k;IN.dx=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0);IN.dy=(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);
  const l=Math.hypot(IN.dx,IN.dy);if(l>1){IN.dx/=l;IN.dy/=l;}}
};
IN.dibujar=function(g,combustible,sobrecalent,aleteo){
 if(IN._o){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(IN._o.x,IN._o.y,40,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(IN._o.x+IN.dx*40,IN._o.y+IN.dy*40,16,0,7);g.fill();}
 const f=IN.bFuego;
 g.fillStyle=sobrecalent?'#3f3844':IN.fire?'#ffd35c':'#fc8a3a';g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill();
 g.strokeStyle='#ffd98a';g.lineWidth=3;g.stroke();
 g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=5;g.beginPath();g.arc(f.x,f.y,f.r-8,-Math.PI/2,-Math.PI/2+Math.PI*2*combustible);g.stroke();
 g.fillStyle='#fff';g.font='bold 12px sans-serif';g.textAlign='center';g.fillText(sobrecalent?'ENFRIA':'FUEGO',f.x,f.y+4);
 const a=IN.bAleteo,lista=aleteo>=1;
 g.fillStyle=lista?'#5fb7e6':'#3a4654';g.beginPath();g.arc(a.x,a.y,a.r,0,7);g.fill();g.strokeStyle=lista?'#d6f1ff':'#6a7a8a';g.lineWidth=3;g.stroke();
 if(!lista){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;g.beginPath();g.arc(a.x,a.y,a.r-6,-Math.PI/2,-Math.PI/2+Math.PI*2*aleteo);g.stroke();}
 g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText('ALETEO',a.x,a.y+4);
};

