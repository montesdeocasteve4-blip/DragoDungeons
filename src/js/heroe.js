// Héroe: Soldado Raso. Solo un ataque básico, con las fases originales: alzar .25 s, tajo .12 s, recuperar .5 s.
function Heroe(){
 const E=C.heroe,h={x:C.sala.x+C.sala.w/2,y:C.sala.y+40,vida:E.vida,est:'persigue',t:0,flash:0,mov:false,face:-1,kx:0,ky:0};
 h.dano=d=>{h.vida-=d;h.flash=.12;};
 h.actualizar=function(dt,dr,fx){
  h.flash=Math.max(0,h.flash-dt);h.t+=dt;h.mov=false;
  const dx=dr.x-h.x,dy=dr.y-h.y,d=Math.hypot(dx,dy)||1,s=C.sala;
  if(h.est==='persigue'){
   if(Math.abs(dx)>4)h.face=dx>0?1:-1;
   if(d<=E.alcance*.9&&h.t<E.pausa){} // pausa entre ataques (cooldown)
   else if(d>E.alcance*.9){h.x+=dx/d*E.vel*dt;h.y+=dy/d*E.vel*dt;h.mov=true;}
   else{h.est='alza';h.t=0;}
  }else if(h.est==='alza'){
   if(h.t>=E.alza){h.est='tajo';h.t=0; // el golpe cae al empezar el tajo: alcanza lo que esté delante
    if(Math.hypot(dx,dy)<E.alcance+C.dragon.r*.5&&dx*h.face>-12){dr.dano(E.dano);fx(dr.x,dr.y-20);}}
  }else if(h.est==='tajo'){if(h.t>=E.tajo){h.est='recupera';h.t=0;}}
  else if(h.est==='recupera'){if(h.t>=E.recupera){h.est='persigue';h.t=0;}}
  h.x+=h.kx*dt;h.y+=h.ky*dt;const f=Math.pow(.01,dt);h.kx*=f;h.ky*=f; // empuje del fuego
  h.x=Math.max(s.x+E.r,Math.min(s.x+s.w-E.r,h.x));h.y=Math.max(s.y+E.r+10,Math.min(s.y+s.h-E.r,h.y));
 };
 h.dibujar=function(g){D.heroe(g,h);};
 return h;
}
