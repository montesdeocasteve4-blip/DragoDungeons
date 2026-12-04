// Joystick virtual (mitad izquierda) + botón de habilidad. Teclado WASD/Espacio para PC.
const IN={dx:0,dy:0,skill:false,tap:false,_o:null,_id:null,_k:{}};
IN.btn={x:296,y:570,r:36};
(function(){
 const cv=document.getElementById('c');
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*C.W/r.width,y:(e.clientY-r.top)*C.H/r.height};};
 cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=pos(e);IN.tap=true;
  if(Math.hypot(p.x-IN.btn.x,p.y-IN.btn.y)<IN.btn.r+10){IN.skill=true;return;}
  if(p.x<C.W*.62&&IN._id===null){IN._id=e.pointerId;IN._o=p;IN.cur=p;cv.setPointerCapture(e.pointerId);}});
 cv.addEventListener('pointermove',e=>{if(e.pointerId!==IN._id)return;const p=pos(e),dx=p.x-IN._o.x,dy=p.y-IN._o.y,l=Math.hypot(dx,dy),m=Math.min(l,40);
  IN.cur=p;IN.dx=l>6?dx/l*m/40:0;IN.dy=l>6?dy/l*m/40:0;});
 const fin=e=>{if(e.pointerId===IN._id){IN._id=null;IN._o=null;IN.dx=IN.dy=0;}};
 cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
 addEventListener('keydown',e=>{IN._k[e.key.toLowerCase()]=1;if(e.key===' ')IN.skill=true;IN.tap=true;});
 addEventListener('keyup',e=>{IN._k[e.key.toLowerCase()]=0;});
})();
IN.leer=function(){
 if(IN._id===null){const k=IN._k;IN.dx=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0);IN.dy=(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);
  const l=Math.hypot(IN.dx,IN.dy);if(l>1){IN.dx/=l;IN.dy/=l;}}
};
IN.dibujar=function(g,cd){
 if(IN._o){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(IN._o.x,IN._o.y,40,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(IN._o.x+IN.dx*40,IN._o.y+IN.dy*40,16,0,7);g.fill();}
 const b=IN.btn;g.fillStyle=cd>0?'#495443':C.col.fuego;g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();
 g.strokeStyle=C.col.aro;g.lineWidth=4;g.stroke();
 g.fillStyle='#fff';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText('BRASA',b.x,b.y-2);g.fillText(cd>0?cd.toFixed(1):'REBOTE',b.x,b.y+12);
};
