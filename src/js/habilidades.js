// Habilidades del dragón. BRASA REBOTE: bola de fuego que rebota en las paredes y daña al héroe en cada choque.
const H={bolas:[],cd:0};
H.reset=()=>{H.bolas.length=0;H.cd=0;};
H.usar=function(dr){
 if(H.cd>0)return false;H.cd=C.brasa.cd;
 const vx=dr.dirX,vy=dr.dirY;
 H.bolas.push({x:dr.x+dr.dirX*24,y:dr.y-24,vx:vx*C.brasa.vel,vy:vy*C.brasa.vel,n:C.brasa.rebotes,gol:0,est:[]});return true;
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

// LANZALLAMAS (de Dragoncito): mantener = chorro de partículas; el tanque se vacía y hay sobrecalentamiento.
const L={p:[],acc:0,fuel:1,over:0};
L.reset=()=>{L.p.length=0;L.acc=0;L.fuel=1;L.over=0;};
L.soplar=function(d){const k=C.dragon.k,mx=d.x+d.dirX*14*k+(d.dirY===0?0:d.face*4*k),my=d.y-17*k+d.dirY*10*k;
 for(let i=0;i<3;i++){const a=Math.atan2(d.dirY,d.dirX)+(Math.random()-.5)*.45,sp=(170+Math.random()*80)*k;
  L.p.push({x:mx,y:my,vx:Math.cos(a)*sp+d.vx*.5,vy:Math.sin(a)*sp+d.vy*.5,life:0,max:.4+Math.random()*.2,size:(3+Math.random()*2)*k});}};
L.actualizar=function(dt,d,heroe,pide,fx){const E=C.lanza;
 if(L.over>0){L.over-=dt;L.fuel=Math.min(1,L.fuel+dt*.35);d.firing=false;}
 else if(pide&&L.fuel>0){d.firing=true;L.fuel-=dt/E.tanque;if(L.fuel<=0){L.fuel=0;L.over=E.enfria;d.firing=false;}}
 else{d.firing=false;L.fuel=Math.min(1,L.fuel+dt*E.recarga);}
 if(d.firing){L.acc+=dt*60;while(L.acc>=1){L.acc-=1;L.soplar(d);}
  const dx=heroe.x-d.x,dy=(heroe.y-22)-(d.y-17*C.dragon.k),dist=Math.hypot(dx,dy);
  if(heroe.vida>0&&dist<E.alcance){let da=Math.abs(Math.atan2(dy,dx)-Math.atan2(d.dirY,d.dirX));if(da>Math.PI)da=2*Math.PI-da;
   if(da<E.cono||dist<40)heroe.dano(E.dano*dt);}}
 for(let i=L.p.length-1;i>=0;i--){const q=L.p[i];q.life+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.985;q.vy*=.985;q.vy-=20*dt;if(q.life>q.max)L.p.splice(i,1);}
};
L.color=k=>k<.2?[255,250,200]:k<.45?[255,210,70]:k<.7?[255,120,30]:[200,50,20];
L.dibujar=function(g){g.globalCompositeOperation='lighter';
 for(const q of L.p){const k=q.life/q.max,c=L.color(k);g.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${.55*(1-k*.8)})`;g.beginPath();g.arc(q.x,q.y,q.size,0,7);g.fill();}
 g.globalCompositeOperation='source-over';};
