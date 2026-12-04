// Bucle principal, cámara que sigue al dragón, estados (jugando/victoria/derrota) y reinicio.
const cv=document.getElementById('c'),g=cv.getContext('2d'),MAPA=D.mapa(),cam={x:0,y:0};
let dr,he,fxs,est,t=0,ult=0,tFin=0;
function iniciar(){
 const s=C.sala;
 dr={x:s.x+s.w/2,y:s.y+s.h-120,fx:0,fy:-1,face:1,vida:C.dragon.vida,cdM:0,flash:0,mov:false,aliento:0,dano:d=>{dr.vida-=d;dr.flash=.15;}};
 he=Heroe();fxs=[];est='jugando';H.reset();IN.tap=false;IN.skill=false;
}
const chispa=(x,y)=>fxs.push({x,y,t:0});
function actualizar(dt){
 IN.leer();const s=C.sala,R=C.dragon.r;
 if(IN.skill){if(H.usar(dr))dr.aliento=.35;IN.skill=false;}
 const l=Math.hypot(IN.dx,IN.dy);dr.mov=l>.05;
 if(dr.mov){dr.x+=IN.dx*C.dragon.vel*dt;dr.y+=IN.dy*C.dragon.vel*dt;dr.fx=IN.dx/l;dr.fy=IN.dy/l;if(Math.abs(IN.dx)>.1)dr.face=IN.dx>0?1:-1;}
 dr.x=Math.max(s.x+R+8,Math.min(s.x+s.w-R-8,dr.x));dr.y=Math.max(s.y+R+30,Math.min(s.y+s.h-12,dr.y));
 dr.flash=Math.max(0,dr.flash-dt);dr.cdM=Math.max(0,dr.cdM-dt);dr.aliento=Math.max(0,dr.aliento-dt);
 const M=C.dragon.mordida;
 if(dr.cdM<=0&&Math.hypot(he.x-dr.x,he.y-dr.y)<M.rango){he.dano(M.dano);dr.cdM=M.cd;chispa((he.x+dr.x)/2,(he.y+dr.y)/2-20);}
 he.actualizar(dt,dr,chispa);H.actualizar(dt,he,chispa);
 fxs.forEach(f=>f.t+=dt);fxs=fxs.filter(f=>f.t<.6);
 if(he.vida<=0)est='victoria';else if(dr.vida<=0)est='derrota';if(est!=='jugando')tFin=t;
}
function camara(){const M=C.mundo;
 cam.x=Math.max(0,Math.min(M.w-C.W,dr.x-C.W/2));cam.y=Math.max(-60,Math.min(M.h-C.H+90,dr.y-C.H*.55));}
function dibujar(){
 g.fillStyle=C.col.oscuro;g.fillRect(0,0,C.W,C.H);camara();
 g.save();g.translate(-Math.round(cam.x),-Math.round(cam.y));g.drawImage(MAPA,0,0);
 const anim=dr.aliento>0?'aliento':dr.mov?'camina':'quieto';
 [{y:he.y,f:()=>he.dibujar(g,t)},{y:dr.y,f:()=>{g.globalAlpha=dr.flash>0?.55:1;D.dragon(g,dr.x,dr.y,dr.face,anim,t);g.globalAlpha=1;}}].sort((p,q)=>p.y-q.y).forEach(o=>o.f());
 H.dibujar(g,t);fxs.forEach(f=>D.explosion(g,f.x,f.y,f.t/.6));
 g.restore();
 g.fillStyle='rgba(25,20,36,.8)';g.fillRect(0,0,C.W,58);
 D.barra(g,20,24,150,dr.vida/C.dragon.vida,'#54bc5a','DRAGÓN');D.barra(g,190,24,150,he.vida/C.heroe.vida,C.col.ropa,'HÉROE');
 g.fillStyle='#fff';g.font='11px sans-serif';g.textAlign='center';g.fillText('Esquiva la zona roja · muerde y usa Brasa Rebote',C.W/2,52);
 IN.dibujar(g,H.cd);
 if(est!=='jugando'){g.fillStyle='rgba(20,16,28,.7)';g.fillRect(0,0,C.W,C.H);g.fillStyle='#fff';g.textAlign='center';
  g.font='bold 34px sans-serif';g.fillText(est==='victoria'?'¡VICTORIA!':'DERROTA',C.W/2,290);
  g.font='16px sans-serif';g.fillText('Toca para reiniciar',C.W/2,330);}
}
function bucle(ms){const dt=Math.min(.05,(ms-ult)/1000||0);ult=ms;t+=dt;
 if(est==='jugando')actualizar(dt);else if(IN.tap&&t-tFin>.8)iniciar();
 IN.tap=false;dibujar();requestAnimationFrame(bucle);}
iniciar();requestAnimationFrame(bucle);
