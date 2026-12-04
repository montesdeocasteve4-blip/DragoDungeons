// Héroe de prueba: persigue, AVISA su golpe (zona roja), golpea y queda cansado (castigable).
function Heroe(){
 const h={x:C.sala.x+C.sala.w/2,y:C.sala.y+40,vida:C.heroe.vida,est:'persigue',t:0,flash:0,mov:false,face:-1,ax:0,ay:0};
 h.dano=(d,m)=>{h.vida-=d*(h.est==='cansado'?1.5:1)*(m||1);h.flash=.12;};
 h.actualizar=function(dt,dr,fx){
  h.flash=Math.max(0,h.flash-dt);h.sw=Math.max(0,(h.sw||0)-dt);h.t+=dt;h.mov=false;
  const dx=dr.x-h.x,dy=dr.y-h.y,d=Math.hypot(dx,dy)||1,s=C.sala,E=C.heroe;
  if(h.est==='persigue'){
   if(Math.abs(dx)>4)h.face=dx>0?1:-1;
   if(d>E.area*.7){h.x+=dx/d*E.vel*dt;h.y+=dy/d*E.vel*dt;h.mov=true;}
   else{h.est='aviso';h.t=0;h.ax=h.x+dx/d*24;h.ay=h.y+dy/d*24;}
  }else if(h.est==='aviso'){
   if(h.t>=E.aviso){if(Math.hypot(dr.x-h.ax,dr.y-h.ay)<E.area+C.dragon.r*.6)dr.dano(E.dano);fx(h.ax,h.ay);h.sw=.12;h.est='cansado';h.t=0;}
  }else if(h.est==='cansado'){if(h.t>=E.cansancio){h.est='persigue';h.t=0;}}
  h.x=Math.max(s.x+E.r,Math.min(s.x+s.w-E.r,h.x));h.y=Math.max(s.y+E.r+10,Math.min(s.y+s.h-E.r,h.y));
 };
 h.dibujar=function(g,t){
  if(h.est==='aviso'){const p=h.t/C.heroe.aviso;
   g.fillStyle='rgba(200,50,40,.25)';g.beginPath();g.arc(h.ax,h.ay,C.heroe.area,0,7);g.fill();
   g.fillStyle='rgba(220,60,40,.45)';g.beginPath();g.arc(h.ax,h.ay,C.heroe.area*p,0,7);g.fill();}
  D.heroe(g,h);
  if(h.est==='cansado'){g.fillStyle='#ffd35c';g.font='bold 14px sans-serif';g.textAlign='center';g.fillText('¡cansado!',h.x,h.y-78);}
 };
 return h;
}
