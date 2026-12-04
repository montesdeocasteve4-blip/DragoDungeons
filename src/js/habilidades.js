// Habilidad del dragón: LANZALLAMAS (de Dragoncito). Agregar nuevas habilidades aquí.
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
   if(da<E.cono||dist<40){heroe.dano(E.dano*dt);heroe.kx=d.dirX*E.empuje;heroe.ky=d.dirY*E.empuje;}}}
 for(let i=L.p.length-1;i>=0;i--){const q=L.p[i];q.life+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.985;q.vy*=.985;q.vy-=20*dt;if(q.life>q.max)L.p.splice(i,1);}
};
L.color=k=>k<.2?[255,250,200]:k<.45?[255,210,70]:k<.7?[255,120,30]:[200,50,20];
L.dibujar=function(g){g.globalCompositeOperation='lighter';
 for(const q of L.p){const k=q.life/q.max,c=L.color(k);g.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${.55*(1-k*.8)})`;g.beginPath();g.arc(q.x,q.y,q.size,0,7);g.fill();}
 g.globalCompositeOperation='source-over';};

// ALETEO: el dragón agita las alas y lanza una ráfaga de viento en cono hacia donde apunta: empuja y daña a los enemigos.
const A={cd:0,rec:2.6,alcance:170,cono:.85,dano:20,empuje:420,aturde:.5,ondas:[],vientos:[]};
A.reset=()=>{A.cd=0;A.ondas.length=0;A.vientos.length=0;};
A.usar=function(d,heroe,fx){if(A.cd>0)return false;A.cd=A.rec;const k=C.dragon.k,ox=d.x+d.dirX*10*k,oy=d.y-14*k,ang=Math.atan2(d.dirY,d.dirX);
 A.ondas.push({x:ox,y:oy,a:ang,t:0});A.ondas.push({x:ox,y:oy,a:ang,t:-.08});
 for(let i=0;i<16;i++){const a=ang+(Math.random()-.5)*A.cono*1.7,sp=260+Math.random()*220;A.vientos.push({x:ox,y:oy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:0,max:.3+Math.random()*.2,len:14+Math.random()*16});}
 if(!heroe.muerto&&heroe.vida>0&&C.salaDe(heroe.y)===C.salaDe(d.y)){const dx=heroe.x-d.x,dy=(heroe.y-22)-oy,dist=Math.hypot(dx,dy);
  let da=Math.abs(Math.atan2(dy,dx)-ang);if(da>Math.PI)da=2*Math.PI-da;
  if(dist<A.alcance&&(da<A.cono||dist<45)){heroe.dano(A.dano);const l=Math.hypot(dx,dy)||1;heroe.kx=dx/l*A.empuje;heroe.ky=dy/l*A.empuje*.8;
   heroe.est='persigue';heroe.t=-A.aturde;fx(heroe.x,heroe.y-20);}}
 return true;};
A.actualizar=function(dt){A.cd=Math.max(0,A.cd-dt);
 for(const o of A.ondas)o.t+=dt;A.ondas=A.ondas.filter(o=>o.t<.4);
 for(const v of A.vientos){v.life+=dt;v.x+=v.vx*dt;v.y+=v.vy*dt;}A.vientos=A.vientos.filter(v=>v.life<v.max);};
A.dibujar=function(g){
 for(const o of A.ondas){if(o.t<0)continue;const k=o.t/.4,r=24+k*A.alcance;g.strokeStyle=`rgba(225,245,255,${.75*(1-k)})`;g.lineWidth=7*(1-k)+1.5;g.lineCap='round';
  g.beginPath();g.arc(o.x,o.y,r,o.a-A.cono,o.a+A.cono);g.stroke();}
 for(const v of A.vientos){const k=v.life/v.max,l=Math.hypot(v.vx,v.vy);g.strokeStyle=`rgba(235,248,255,${.8*(1-k)})`;g.lineWidth=2.2;g.lineCap='round';
  g.beginPath();g.moveTo(v.x,v.y);g.lineTo(v.x-v.vx/l*v.len,v.y-v.vy/l*v.len);g.stroke();}};
