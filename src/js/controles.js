// Joystick virtual (mitad izquierda), botón FUEGO (mantener = lanzallamas) y botón BRASA (toque).
// Teclado: WASD mover, ESPACIO mantener = fuego, E = brasa.
const IN={dx:0,dy:0,skill:false,fire:false,tap:false,_o:null,_id:null,_fid:null,_k:{}};
IN.bFuego={x:296,y:566,r:38};IN.bBrasa={x:222,y:598,r:28};
(function(){
 const cv=document.getElementById('c');
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*C.W/r.width,y:(e.clientY-r.top)*C.H/r.height};};
 const en=(p,b)=>Math.hypot(p.x-b.x,p.y-b.y)<b.r+10;
 cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=pos(e);IN.tap=true;
  if(en(p,IN.bFuego)){IN.fire=true;IN._fid=e.pointerId;cv.setPointerCapture(e.pointerId);return;}
  if(en(p,IN.bBrasa)){IN.skill=true;return;}
  if(p.x<C.W*.62&&IN._id===null){IN._id=e.pointerId;IN._o=p;cv.setPointerCapture(e.pointerId);}});
 cv.addEventListener('pointermove',e=>{if(e.pointerId!==IN._id)return;const p=pos(e),dx=p.x-IN._o.x,dy=p.y-IN._o.y,l=Math.hypot(dx,dy),m=Math.min(l,40);
  IN.dx=l>6?dx/l*m/40:0;IN.dy=l>6?dy/l*m/40:0;});
 const fin=e=>{if(e.pointerId===IN._id){IN._id=null;IN._o=null;IN.dx=IN.dy=0;}if(e.pointerId===IN._fid){IN._fid=null;IN.fire=false;}};
 cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
 addEventListener('keydown',e=>{const k=e.key.toLowerCase();IN._k[k]=1;if(k===' '){IN.fire=true;e.preventDefault();}if(k==='e')IN.skill=true;IN.tap=true;});
 addEventListener('keyup',e=>{const k=e.key.toLowerCase();IN._k[k]=0;if(k===' ')IN.fire=false;});
})();
IN.leer=function(){
 if(IN._id===null){const k=IN._k;IN.dx=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0);IN.dy=(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);
  const l=Math.hypot(IN.dx,IN.dy);if(l>1){IN.dx/=l;IN.dy/=l;}}
};
IN.dibujar=function(g,cdBrasa,combustible,sobrecalent){
 if(IN._o){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(IN._o.x,IN._o.y,40,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(IN._o.x+IN.dx*40,IN._o.y+IN.dy*40,16,0,7);g.fill();}
 const f=IN.bFuego,b=IN.bBrasa;
 g.fillStyle=sobrecalent?'#3f3844':IN.fire?'#ffd35c':'#fc8a3a';g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill();
 g.strokeStyle='#ffd98a';g.lineWidth=3;g.stroke();
 g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=5;g.beginPath();g.arc(f.x,f.y,f.r-8,-Math.PI/2,-Math.PI/2+Math.PI*2*combustible);g.stroke();
 g.fillStyle='#fff';g.font='bold 12px sans-serif';g.textAlign='center';g.fillText(sobrecalent?'ENFRIA':'FUEGO',f.x,f.y+4);
 g.fillStyle=cdBrasa>0?'#3f3844':'#8a4a94';g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();g.strokeStyle='#5f976e';g.lineWidth=3;g.stroke();
 g.fillStyle='#fff';g.font='bold 10px sans-serif';g.fillText('BRASA',b.x,b.y-1);g.fillText(cdBrasa>0?cdBrasa.toFixed(1):'REBOTE',b.x,b.y+11);
};
