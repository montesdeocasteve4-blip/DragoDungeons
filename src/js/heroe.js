// Héroe: Soldado Raso. Solo un ataque básico, con las fases originales: alzar .25 s, tajo .12 s, recuperar .5 s.
// Entra por la puerta de arriba y baja por las salas (pasando por las puertas de los muros divisores) hasta el dragón.
function Heroe(oleada,i,tipo){
 const E=tipo==='lanza'?C.lancero:C.heroe,s=C.sala,vida=Math.round(E.vida*(1+E.subeVida*((oleada||1)-1)));
 const h={tipo:tipo||'soldado',x:s.x+s.w/2+((i||0)%3-1)*36,y:C.entrada(),vida,vidaMax:vida,est:'persigue',t:0,flash:0,mov:false,face:-1,kx:0,ky:0,muerto:false};
 h.fc=0;h.dano=(d,cont)=>{h.vida-=d;if(!cont){h.flash=.15;S.golpe();}else if(h.fc<=0){h.flash=.1;h.fc=.4;}}; // fuego continuo: parpadeo espaciado (si no, redibujaba el soldado cada cuadro = lag)
 h.actualizar=function(dt,dr0,fx,es){
  h.fc=Math.max(0,h.fc-dt);let dr=dr0,sh=C.salaDe(h.y);
  if(es&&es.length){let best=Math.hypot(dr0.x-h.x,dr0.y-h.y)+(C.salaDe(dr0.y)===sh?0:999);for(const e of es){if(e.muerto||e.desp>0)continue;const q=Math.hypot(e.x-h.x,e.y-h.y)+(C.salaDe(e.y)===sh?0:999);if(q<best-20){best=q;dr=e;}}} // ataca al más cercano: dragón o esbirro
  h.flash=Math.max(0,h.flash-dt);h.t+=dt;h.mov=false;const yAntes=h.y;
  const cx=s.x+s.w/2,a=C.salaDe(h.y),b=C.salaDe(dr.y);let mx=dr.x,my=dr.y;
  if(a!==b){const dv=C.divs[b>a?a:a-1];mx=cx;my=b>a?dv+16:dv-C.pared-16;} // primero a la puerta
  const dx=dr.x-h.x,dy=dr.y-h.y,d=Math.hypot(dx,dy)||1;
  if(h.est==='persigue'){
   if(Math.abs(dx)>4)h.face=dx>0?1:-1;
   if(a===b&&d<=E.alcance*.9){if(h.t>=E.pausa){h.est='alza';h.t=0;}} // pausa entre ataques (cooldown)
   else{const ex=mx-h.x,ey=my-h.y,l=Math.hypot(ex,ey)||1;h.x+=ex/l*E.vel*dt;h.y+=ey/l*E.vel*dt;h.mov=true;}
  }else if(h.est==='alza'){
   if(h.t>=E.alza){h.est='tajo';h.t=0; // el golpe cae al empezar el tajo: alcanza lo que esté delante
    if(Math.hypot(dx,dy)<E.alcance+C.dragon.r*.5&&dx*h.face>-12){dr.dano(E.dano);fx(dr.x,dr.y-20);}}
  }else if(h.est==='tajo'){if(h.t>=E.tajo){h.est='recupera';h.t=0;}}
  else if(h.est==='recupera'){if(h.t>=E.recupera){h.est='persigue';h.t=0;}}
  h.x+=h.kx*dt;h.y+=h.ky*dt;const f=Math.pow(.01,dt);h.kx*=f;h.ky*=f; // empuje del fuego
  const x0=h.x,y0=h.y;h.x=Math.max(s.x+E.r,Math.min(s.x+s.w-E.r,h.x));h.y=Math.max(s.y+E.r+10,Math.min(s.y+s.h-E.r,h.y));C.chocar(h,yAntes);
  if(h.slam>0){h.slam-=dt;if((Math.abs(h.x-x0)>.5||Math.abs(h.y-y0)>.5)&&Math.hypot(h.kx,h.ky)>90){const v=Math.hypot(h.kx,h.ky);h.slam=0;h.dano(C.aleteo.choque*Math.max(.7,Math.min(1.5,v/420))*(h.slamM||1));h.est='persigue';h.t=-C.aleteo.aturdeChoque;h.kx=h.ky=0;fx(h.x,h.y-20,'golpe');S.choque();}} // Aleteo: si el viento lo estrella contra un muro, daño extra y aturdido más tiempo
 };
 h.dibujar=function(g){if(h.muerto)return;D.heroe(g,h);
  rr(g,h.x-14,h.y-60,28,5,2.5,'#1d1a22','#000',.8);rr(g,h.x-13,h.y-59,26*Math.max(0,h.vida/h.vidaMax),3,1.5,C.col.heroe);}; // mini barra sobre la cabeza
 return h;
}
