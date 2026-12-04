// Habilidades del dragón. Cada una: {cd, usar(), actualizar(dt), dibujar(g)}.
// BRASA REBOTE: bola de fuego que rebota en las paredes y daña al héroe en cada choque.
const H={bolas:[],cd:0};
H.reset=()=>{H.bolas.length=0;H.cd=0;};
H.usar=function(dr,heroe){
 if(H.cd>0)return;H.cd=C.brasa.cd;
 let dx=dr.fx,dy=dr.fy;const l=Math.hypot(dx,dy)||1;
 H.bolas.push({x:dr.x,y:dr.y-40,vx:dx/l*C.brasa.vel,vy:dy/l*C.brasa.vel,n:C.brasa.rebotes,gol:0});
};
H.actualizar=function(dt,heroe,fx){
 H.cd=Math.max(0,H.cd-dt);const s=C.sala,r=C.brasa.r;
 for(const b of H.bolas){
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.gol-=dt;
  let reb=false;
  if(b.x<s.x+r){b.x=s.x+r;b.vx=Math.abs(b.vx);reb=true;}
  if(b.x>s.x+s.w-r){b.x=s.x+s.w-r;b.vx=-Math.abs(b.vx);reb=true;}
  if(b.y<s.y+r){b.y=s.y+r;b.vy=Math.abs(b.vy);reb=true;}
  if(b.y>s.y+s.h-r){b.y=s.y+s.h-r;b.vy=-Math.abs(b.vy);reb=true;}
  if(reb){b.n--;fx(b.x,b.y);}
  if(heroe.vida>0&&b.gol<=0&&Math.hypot(b.x-heroe.x,b.y-heroe.y+8)<r+C.heroe.r+4){heroe.dano(C.brasa.dano);b.gol=.4;fx(b.x,b.y);}
 }
 H.bolas=H.bolas.filter(b=>b.n>=0);
};
H.dibujar=function(g,t){for(const b of H.bolas)D.fuego(g,b.x,b.y,C.brasa.r,t);};
