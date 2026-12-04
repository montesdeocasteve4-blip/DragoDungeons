// Bucle principal, estados (jugando/victoria/derrota) y reinicio.
const cv=document.getElementById('c'),g=cv.getContext('2d'),FONDO=D.sala();
let dr,he,fxs,est,t=0,ult=0,tFin=0;
function iniciar(){
 dr={x:180,y:420,fx:0,fy:-1,face:1,vida:C.dragon.vida,cdM:0,flash:0,mov:false,dano:d=>{dr.vida-=d;dr.flash=.15;}};
 he=Heroe();fxs=[];est='jugando';H.reset();IN.tap=false;IN.skill=false;
}
const chispa=(x,y)=>fxs.push({x,y,t:.25});
function actualizar(dt){
 IN.leer();const s=C.sala,R=C.dragon.r;
 if(IN.skill){H.usar(dr,he);IN.skill=false;}
 const l=Math.hypot(IN.dx,IN.dy);dr.mov=l>.05;
 if(dr.mov){dr.x+=IN.dx*C.dragon.vel*dt;dr.y+=IN.dy*C.dragon.vel*dt;dr.fx=IN.dx/l;dr.fy=IN.dy/l;if(Math.abs(IN.dx)>.1)dr.face=IN.dx>0?1:-1;}
 dr.x=Math.max(s.x+R,Math.min(s.x+s.w-R,dr.x));dr.y=Math.max(s.y+R,Math.min(s.y+s.h-R,dr.y));
 dr.flash=Math.max(0,dr.flash-dt);dr.cdM=Math.max(0,dr.cdM-dt);
 const M=C.dragon.mordida;
 if(dr.cdM<=0&&Math.hypot(he.x-dr.x,he.y-dr.y)<M.rango){he.dano(M.dano);dr.cdM=M.cd;chispa((he.x+dr.x)/2,(he.y+dr.y)/2);}
 he.actualizar(dt,dr,chispa);H.actualizar(dt,he,chispa);
 fxs.forEach(f=>f.t-=dt);fxs=fxs.filter(f=>f.t>0);
 if(he.vida<=0)est='victoria';else if(dr.vida<=0)est='derrota';if(est!=='jugando')tFin=t;
}
function dibujar(){
 g.clearRect(0,0,C.W,C.H);g.drawImage(FONDO,0,0);
 const a=[{y:he.y,f:()=>he.dibujar(g,t)},{y:dr.y,f:()=>{g.globalAlpha=dr.flash>0?.55:1;D.dragon(g,dr.x,dr.y,dr.face,t,dr.mov);g.globalAlpha=1;}}].sort((p,q)=>p.y-q.y);
 a.forEach(o=>o.f());H.dibujar(g,t);
 fxs.forEach(f=>{g.fillStyle='rgba(255,211,92,'+f.t*3+')';g.beginPath();g.arc(f.x,f.y,6+(.25-f.t)*50,0,7);g.fill();});
 D.barra(g,20,28,150,dr.vida/C.dragon.vida,C.col.dragon,'DRAGÓN');
 D.barra(g,190,28,150,he.vida/C.heroe.vida,C.col.ropa,'HÉROE');
 g.fillStyle='#fff';g.font='11px sans-serif';g.textAlign='center';g.fillText('Esquiva la zona roja · muerde y usa Brasa Rebote',C.W/2,66);
 IN.dibujar(g,H.cd);
 if(est!=='jugando'){g.fillStyle='rgba(20,16,12,.7)';g.fillRect(0,0,C.W,C.H);g.fillStyle='#fff';g.textAlign='center';
  g.font='bold 34px sans-serif';g.fillText(est==='victoria'?'¡VICTORIA!':'DERROTA',C.W/2,290);
  g.font='16px sans-serif';g.fillText('Toca para reiniciar',C.W/2,330);}
}
function bucle(ms){const dt=Math.min(.05,(ms-ult)/1000||0);ult=ms;t+=dt;
 if(est==='jugando')actualizar(dt);else if(IN.tap&&t-tFin>.8)iniciar();
 IN.tap=false;dibujar();requestAnimationFrame(bucle);}
iniciar();requestAnimationFrame(bucle);
