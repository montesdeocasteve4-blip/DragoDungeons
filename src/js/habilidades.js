// Habilidad del dragón: LANZALLAMAS (de Dragoncito). Agregar nuevas habilidades aquí.
const L={p:[],acc:0,fuel:1,over:0};
L.reset=()=>{L.p.length=0;L.acc=0;L.fuel=1;L.over=0;};
L.soplar=function(d){const k=C.dragon.k,mx=d.x+d.dirX*14*k+(d.dirY===0?0:d.face*4*k),my=d.y-17*k+d.dirY*10*k;
 for(let i=0;i<3;i++){const a=Math.atan2(d.dirY,d.dirX)+(Math.random()-.5)*.45,sp=(170+Math.random()*80)*k;
  L.p.push({x:mx,y:my,vx:Math.cos(a)*sp+d.vx*.5,vy:Math.sin(a)*sp+d.vy*.5,life:0,max:.4+Math.random()*.2,size:(3+Math.random()*2)*k});}};
L.actualizar=function(dt,d,hs,pide,fx){const E=C.lanza;
 if(L.over>0){L.over-=dt;L.fuel=Math.min(1,L.fuel+dt*.35);d.firing=false;}
 else if(pide&&L.fuel>0){d.firing=true;L.fuel-=dt/E.tanque;if(L.fuel<=0){L.fuel=0;L.over=E.enfria;d.firing=false;}}
 else{d.firing=false;L.fuel=Math.min(1,L.fuel+dt*E.recarga);}
 if(d.firing){L.acc+=dt*60;while(L.acc>=1){L.acc-=1;L.soplar(d);}
  for(const heroe of hs){if(heroe.muerto||heroe.vida<=0)continue;const dx=heroe.x-d.x,dy=(heroe.y-22)-(d.y-17*C.dragon.k),dist=Math.hypot(dx,dy);
   if(dist<E.alcance){let da=Math.abs(Math.atan2(dy,dx)-Math.atan2(d.dirY,d.dirX));if(da>Math.PI)da=2*Math.PI-da;
    if(da<E.cono||dist<40){heroe.dano(E.dano*dt);heroe.kx=d.dirX*E.empuje;heroe.ky=d.dirY*E.empuje;}}}}
 for(let i=L.p.length-1;i>=0;i--){const q=L.p[i];q.life+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.985;q.vy*=.985;q.vy-=20*dt;if(q.life>q.max)L.p.splice(i,1);}
};
L.color=k=>k<.2?[255,250,200]:k<.45?[255,210,70]:k<.7?[255,120,30]:[200,50,20];
L.dibujar=function(g){g.globalCompositeOperation='lighter';
 for(const q of L.p){const k=q.life/q.max,c=L.color(k);g.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${.55*(1-k*.8)})`;g.beginPath();g.arc(q.x,q.y,q.size,0,7);g.fill();}
 g.globalCompositeOperation='source-over';};

// ALETEO: el dragón levanta las alas y da 2 batidas seguidas; cada una suelta una ráfaga de viento en cono que empuja y daña.
const A={cd:0,rec:2.6,dur:.55,t:0,pulsos:[.17,.38],n:0,alcance:175,cono:.8,dano:[13,9],empuje:[330,260],aturde:.45,ondas:[],vientos:[],polvo:[]};
A.reset=()=>{A.cd=0;A.t=0;A.ondas.length=0;A.vientos.length=0;A.polvo.length=0;};
A.usar=function(){if(A.cd>0||A.t>0)return false;A.cd=A.rec;A.t=.0001;A.n=0;return true;};
A.pulso=function(d,hs,fx,n){const k=C.dragon.k,ox=d.x+d.dirX*12*k,oy=d.y-12*k,ang=Math.atan2(d.dirY,d.dirX);
 A.ondas.push({x:ox,y:oy,a:ang,t:0});
 for(let i=0;i<22;i++){const a=ang+(Math.random()-.5)*A.cono*1.8,sp=300+Math.random()*260;A.vientos.push({x:ox+Math.cos(a)*10,y:oy+Math.sin(a)*10,a,sp,r:0,life:0,max:.28+Math.random()*.22,len:16+Math.random()*26,ph:Math.random()*6,w:(Math.random()-.5)*10});}
 for(let i=0;i<7;i++){const a=ang+(Math.random()-.5)*A.cono*1.5,sp=120+Math.random()*120;A.polvo.push({x:d.x+Math.cos(a)*16,y:d.y+4+Math.sin(a)*8,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.5,life:0,max:.45+Math.random()*.25,r:4+Math.random()*4});}
 for(const heroe of hs){if(heroe.muerto||heroe.vida<=0||C.salaDe(heroe.y)!==C.salaDe(d.y))continue;
  const dx=heroe.x-d.x,dy=(heroe.y-22)-oy,dist=Math.hypot(dx,dy);let da=Math.abs(Math.atan2(dy,dx)-ang);if(da>Math.PI)da=2*Math.PI-da;
  if(dist<A.alcance&&(da<A.cono||dist<45)){heroe.dano(A.dano[n]);const l=Math.hypot(dx,dy)||1;heroe.kx=dx/l*A.empuje[n];heroe.ky=dy/l*A.empuje[n]*.8;
   heroe.est='persigue';heroe.t=-A.aturde;fx(heroe.x,heroe.y-20);}}};
A.actualizar=function(dt,d,hs,fx){A.cd=Math.max(0,A.cd-dt);
 if(A.t>0){A.t+=dt;while(A.n<A.pulsos.length&&A.t>=A.pulsos[A.n]){A.pulso(d,hs,fx,A.n);A.n++;}if(A.t>=A.dur)A.t=0;}
 d.ale=A.t>0?A.t/A.dur:0;
 for(const o of A.ondas)o.t+=dt;A.ondas=A.ondas.filter(o=>o.t<.35);
 for(const v of A.vientos){v.life+=dt;v.r+=v.sp*dt;v.sp*=.97;}A.vientos=A.vientos.filter(v=>v.life<v.max);
 for(const p of A.polvo){p.life+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.95;p.vy*=.95;}A.polvo=A.polvo.filter(p=>p.life<p.max);};
A.dibujar=function(g){
 for(const p of A.polvo){const k=p.life/p.max;g.fillStyle=`rgba(200,190,165,${.4*(1-k)})`;g.beginPath();g.arc(p.x,p.y,p.r*(1+k*1.6),0,7);g.fill();}
 for(const o of A.ondas){const k=o.t/.35,r=20+k*A.alcance;g.save();g.translate(o.x,o.y);g.rotate(o.a);
  const gr=g.createRadialGradient(0,0,r*.35,0,0,r);gr.addColorStop(0,'rgba(220,242,255,0)');gr.addColorStop(.8,`rgba(220,242,255,${.2*(1-k)})`);gr.addColorStop(1,`rgba(255,255,255,${.5*(1-k)})`);
  g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-A.cono,A.cono);g.closePath();g.fill();g.restore();}
 g.lineCap='round';
 for(const v of A.vientos){const k=v.life/v.max,c=Math.cos(v.a),s=Math.sin(v.a),off=Math.sin(v.ph+v.r*.04)*v.w,px=-s,py=c;
  const x1=v.x+c*v.r+px*off,y1=v.y+s*v.r+py*off,x0=x1-c*v.len,y0=y1-s*v.len;
  g.strokeStyle=`rgba(238,249,255,${.85*(1-k)})`;g.lineWidth=2.4*(1-k*.5);g.beginPath();g.moveTo(x0,y0);
  g.quadraticCurveTo((x0+x1)/2+px*4*Math.sin(v.ph),(y0+y1)/2+py*4*Math.sin(v.ph),x1,y1);g.stroke();}};
