// Habilidades del dragón. BRASA REBOTE: bola de fuego que rebota en las paredes y daña al héroe en cada choque.
const H={bolas:[],cd:0};
H.reset=()=>{H.bolas.length=0;H.cd=0;};
H.usar=function(dr){
 if(H.cd>0)return false;H.cd=C.brasa.cd;
 const l=Math.hypot(dr.fx,dr.fy)||1,vx=dr.fx/l,vy=dr.fy/l;
 H.bolas.push({x:dr.x+dr.face*30,y:dr.y-38,vx:vx*C.brasa.vel,vy:vy*C.brasa.vel,n:C.brasa.rebotes,gol:0,est:[]});return true;
};
H.actualizar=function(dt,heroe,fx){
 H.cd=Math.max(0,H.cd-dt);const s=C.sala,r=C.brasa.r;
 for(const b of H.bolas){
  b.est.unshift({x:b.x,y:b.y});if(b.est.length>12)b.est.pop();
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.gol-=dt;let reb=false;
  if(b.x<s.x+r){b.x=s.x+r;b.vx=Math.abs(b.vx);reb=true;}
  if(b.x>s.x+s.w-r){b.x=s.x+s.w-r;b.vx=-Math.abs(b.vx);reb=true;}
  if(b.y<s.y+r){b.y=s.y+r;b.vy=Math.abs(b.vy);reb=true;}
  if(b.y>s.y+s.h-r){b.y=s.y+s.h-r;b.vy=-Math.abs(b.vy);reb=true;}
  if(reb){b.n--;fx(b.x,b.y);}
  if(heroe.vida>0&&b.gol<=0&&Math.hypot(b.x-heroe.x,b.y-(heroe.y-22))<r+C.heroe.r+8){heroe.dano(C.brasa.dano);b.gol=.4;fx(b.x,b.y);}
 }
 H.bolas=H.bolas.filter(b=>b.n>=0);
};
H.dibujar=function(g,t){for(const b of H.bolas){D.luz(g,b.x,b.y+20,55);
 b.est.forEach((e,i)=>i%3==2&&D.fuego(g,e.x,e.y,C.brasa.r*(.8-i*.05),t+i,.75-i*.05));D.fuego(g,b.x,b.y,C.brasa.r,t);}};
