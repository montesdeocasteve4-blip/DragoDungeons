// Bucle principal, cámara que sigue al dragón, estados (jugando/victoria/derrota) y reinicio.
const cv=document.getElementById('c'),g=cv.getContext('2d'),cam={x:0,y:0};let MAPA,Q=1;
// Nitidez: el lienzo se dibuja a la resolución real de la pantalla (como Dragoncito), no a 360x640 estirado.
function ajustar(){const dpr=Math.min(devicePixelRatio||1,3),k=Math.min(innerWidth/C.W,innerHeight/C.H);
 cv.style.width=C.W*k+'px';cv.style.height=C.H*k+'px';Q=k*dpr;cv.width=Math.round(C.W*Q);cv.height=Math.round(C.H*Q);MAPA=D.mapa(Q);}
addEventListener('resize',ajustar);ajustar();
let dr,he,fxs,est,t=0,ult=0,tFin=0;
function iniciar(){
 const s=C.sala;
 dr={x:s.x+s.w/2,y:s.y+s.h-120,vx:0,vy:0,t:0,dirX:1,dirY:0,firing:false,face:1,vida:C.dragon.vida,cdM:0,flash:0,dano:d=>{dr.vida-=d;dr.flash=.15;}};
 he=Heroe();fxs=[];est='jugando';H.reset();L.reset();IN.tap=false;IN.skill=false;
}
const chispa=(x,y)=>fxs.push({x,y,t:0});
function actualizar(dt){
 IN.leer();const s=C.sala,R=C.dragon.r;
 if(IN.skill){H.usar(dr);IN.skill=false;}
 const l=Math.hypot(IN.dx,IN.dy);dr.t+=dt;
 if(l>.15){dr.vx=IN.dx*C.dragon.vel;dr.vy=IN.dy*C.dragon.vel*.8;if(Math.abs(IN.dx)>.15)dr.face=IN.dx>0?1:-1;const a=Math.atan2(IN.dy,IN.dx);dr.dirX=Math.cos(a);dr.dirY=Math.sin(a);}
 else{dr.vx=dr.vy=0;dr.dirX=dr.face;dr.dirY=0;}
 dr.x+=dr.vx*dt;dr.y+=dr.vy*dt;
 dr.x=Math.max(s.x+R+8,Math.min(s.x+s.w-R-8,dr.x));dr.y=Math.max(s.y+R+30,Math.min(s.y+s.h-12,dr.y));
 dr.flash=Math.max(0,dr.flash-dt);dr.cdM=Math.max(0,dr.cdM-dt);
 const M=C.dragon.mordida;
 if(dr.cdM<=0&&Math.hypot(he.x-dr.x,he.y-dr.y)<M.rango){he.dano(M.dano);dr.cdM=M.cd;chispa((he.x+dr.x)/2,(he.y+dr.y)/2-20);}
 L.actualizar(dt,dr,he,IN.fire,chispa);he.actualizar(dt,dr,chispa);H.actualizar(dt,he,chispa);
 fxs.forEach(f=>f.t+=dt);fxs=fxs.filter(f=>f.t<.6);
 if(he.vida<=0)est='victoria';else if(dr.vida<=0)est='derrota';if(est!=='jugando')tFin=t;
}
function camara(){const M=C.mundo;
 cam.x=Math.max(0,Math.min(M.w-C.W,dr.x-C.W/2));cam.y=Math.max(-60,Math.min(M.h-C.H+90,dr.y-C.H*.55));}
function dibujar(){
 g.setTransform(Q,0,0,Q,0,0);g.fillStyle=C.col.oscuro;g.fillRect(0,0,C.W,C.H);camara();
 g.save();g.translate(-Math.round(cam.x),-Math.round(cam.y));g.drawImage(MAPA,0,0,C.mundo.w,C.mundo.h);
 [{y:he.y,f:()=>he.dibujar(g,t)},{y:dr.y,f:()=>{g.globalAlpha=dr.flash>0?.55:1;D.dragon(g,dr);g.globalAlpha=1;}}].sort((p,q)=>p.y-q.y).forEach(o=>o.f());
 L.dibujar(g);H.dibujar(g,t);fxs.forEach(f=>D.explosion(g,f.x,f.y,f.t/.6));
 g.restore();
 g.fillStyle='rgba(25,20,36,.8)';g.fillRect(0,0,C.W,58);
 D.barra(g,20,24,150,dr.vida/C.dragon.vida,'#54bc5a','DRAGÓN');D.barra(g,190,24,150,he.vida/C.heroe.vida,C.col.ropa,'HÉROE');
 g.fillStyle='#fff';g.font='11px sans-serif';g.textAlign='center';g.fillText('Esquiva la zona roja · mantén FUEGO · BRASA rebota',C.W/2,52);
 IN.dibujar(g,H.cd,L.fuel,L.over>0);
 if(est!=='jugando'){g.fillStyle='rgba(20,16,28,.7)';g.fillRect(0,0,C.W,C.H);g.fillStyle='#fff';g.textAlign='center';
  g.font='bold 34px sans-serif';g.fillText(est==='victoria'?'¡VICTORIA!':'DERROTA',C.W/2,290);
  g.font='16px sans-serif';g.fillText('Toca para reiniciar',C.W/2,330);}
}
function bucle(ms){const dt=Math.min(.05,(ms-ult)/1000||0);ult=ms;t+=dt;
 if(est==='jugando')actualizar(dt);else if(IN.tap&&t-tFin>.8)iniciar();
 IN.tap=false;dibujar();requestAnimationFrame(bucle);}
iniciar();requestAnimationFrame(bucle);
