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
    if(da<E.cono||dist<40){heroe.dano(E.dano*dt*(d.mult||1),true);heroe.kx=d.dirX*E.empuje;heroe.ky=d.dirY*E.empuje;}}}}
 for(let i=L.p.length-1;i>=0;i--){const q=L.p[i];q.life+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.985;q.vy*=.985;q.vy-=20*dt;if(q.life>q.max)L.p.splice(i,1);}
};
L.color=k=>k<.2?[255,250,200]:k<.45?[255,210,70]:k<.7?[255,120,30]:[200,50,20];
L.dibujar=function(g){g.globalCompositeOperation='lighter';
 for(const q of L.p){const k=q.life/q.max,c=L.color(k);g.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${.55*(1-k*.8)})`;g.beginPath();g.arc(q.x,q.y,q.size,0,7);g.fill();}
 g.globalCompositeOperation='source-over';};

// ALETEO: el dragón levanta las alas y da 2 batidas seguidas; cada una suelta una ráfaga de viento en cono que empuja y daña.
const A={cd:0,rec:2.6,dur:.55,t:0,pulsos:[.17,.38],n:0,alcance:175,cono:.8,dano:[13,9],empuje:[560,440],aturde:.45,ondas:[],vientos:[],polvo:[]};
A.reset=()=>{A.cd=0;A.t=0;A.ondas.length=0;A.vientos.length=0;A.polvo.length=0;};
A.usar=function(){if(A.cd>0||A.t>0)return false;A.cd=A.rec;A.t=.0001;A.n=0;S.ale();return true;};
A.pulso=function(d,hs,fx,n){const k=C.dragon.k,ox=d.x+d.dirX*12*k,oy=d.y-12*k,ang=Math.atan2(d.dirY,d.dirX);
 A.ondas.push({x:ox,y:oy,a:ang,t:0,bolas:Array.from({length:9},()=>({a:ang+(Math.random()-.5)*A.cono*1.7,d:A.alcance*(.4+Math.random()*.6),s:6+Math.random()*9,t:Math.random()-.5}))});
 for(let i=0;i<18;i++){const a=ang+(Math.random()-.5)*A.cono*2,sp=260+Math.random()*320;A.vientos.push({x:ox+Math.cos(a)*10,y:oy+Math.sin(a)*10,a,sp,r:Math.random()*20,life:0,max:.2+Math.random()*.3,len:8+Math.random()*34,w:(Math.random()-.5)*16,gr:1.2+Math.random()*2.2});}
 for(let i=0;i<7;i++){const a=ang+(Math.random()-.5)*A.cono*1.5,sp=120+Math.random()*120;A.polvo.push({x:d.x+Math.cos(a)*16,y:d.y+4+Math.sin(a)*8,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.5,life:0,max:.45+Math.random()*.25,r:4+Math.random()*4});}
 for(const heroe of hs){if(heroe.muerto||heroe.vida<=0||C.salaDe(heroe.y)!==C.salaDe(d.y))continue;
  const dx=heroe.x-d.x,dy=(heroe.y-22)-oy,dist=Math.hypot(dx,dy);let da=Math.abs(Math.atan2(dy,dx)-ang);if(da>Math.PI)da=2*Math.PI-da;
  if(dist<A.alcance&&(da<A.cono||dist<45)){heroe.dano(A.dano[n]*(d.mult||1));const l=Math.hypot(dx,dy)||1;heroe.kx=dx/l*A.empuje[n];heroe.ky=dy/l*A.empuje[n]*.8;
   heroe.est='persigue';heroe.t=-A.aturde;heroe.slam=.9;fx(heroe.x,heroe.y-20);}}};
A.actualizar=function(dt,d,hs,fx){A.cd=Math.max(0,A.cd-dt);
 if(A.t>0){A.t+=dt;while(A.n<A.pulsos.length&&A.t>=A.pulsos[A.n]){A.pulso(d,hs,fx,A.n);A.n++;}if(A.t>=A.dur)A.t=0;}
 d.ale=A.t>0?A.t/A.dur:0;
 for(const o of A.ondas)o.t+=dt;A.ondas=A.ondas.filter(o=>o.t<.35);
 for(const v of A.vientos){v.life+=dt;v.r+=v.sp*dt;v.sp*=.97;}A.vientos=A.vientos.filter(v=>v.life<v.max);
 for(const p of A.polvo){p.life+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.95;p.vy*=.95;}A.polvo=A.polvo.filter(p=>p.life<p.max);};
A.dibujar=function(g){
 for(const p of A.polvo){const k=p.life/p.max;g.fillStyle=`rgba(200,190,165,${.4*(1-k)})`;g.beginPath();g.arc(p.x,p.y,p.r*(1+k*1.6),0,7);g.fill();}
 for(const o of A.ondas){const k=o.t/.35; // ráfagas irregulares: soplos sueltos, sin forma geométrica perfecta
  for(const b of o.bolas){const r=b.d*(.25+k*.9);g.fillStyle=`rgba(235,247,255,${.22*(1-k)})`;g.beginPath();g.ellipse(o.x+Math.cos(b.a)*r,o.y+Math.sin(b.a)*r,b.s*(1+k),b.s*.6*(1+k),b.a+b.t,0,7);g.fill();}}
 g.lineCap='round';g.lineJoin='round';
 for(const v of A.vientos){const k=v.life/v.max,c=Math.cos(v.a),s=Math.sin(v.a),px=-s,py=c;
  const x1=v.x+c*v.r,y1=v.y+s*v.r,x0=x1-c*v.len,y0=y1-s*v.len,mx=(x0+x1)/2+px*v.w*.5,my=(y0+y1)/2+py*v.w*.5; // quiebre irregular en el medio
  g.strokeStyle=`rgba(238,249,255,${.8*(1-k)})`;g.lineWidth=v.gr*(1-k*.5);g.beginPath();g.moveTo(x0,y0);g.lineTo(mx,my);g.lineTo(x1+px*v.w*.2,y1+py*v.w*.2);g.stroke();}};

// Habilidad del dragón: CAÑÓN DE FUEGO. Mantén el botón: acumula fuego en la boca; al soltar dispara UNA bola que explota en área.
// Daño = 350% del daño/s del lanzallamas por cada segundo cargado (máx x6.5); la recarga también crece con la carga.
const K={cd:0,t:0,cargando:false,bola:null,ondas:[],chispas:[],cdMax:1};
K.reset=()=>{K.cd=0;K.t=0;K.cargando=false;K.bola=null;K.ondas.length=0;K.chispas.length=0;};
K.mult=()=>Math.min(C.canon.multMax,C.canon.multSeg*K.t);
K.frac=()=>Math.min(1,K.mult()/C.canon.multMax);
K.usar=()=>{if(K.cd>0||K.cargando||K.bola)return;K.cargando=true;K.t=0;S.carga();};
K.soltar=function(d){if(!K.cargando)return;K.cargando=false;S.cargaFin();
 if(K.t<C.canon.min){K.t=0;return;} // toque muy corto: se cancela sin gastar recarga
 const m=K.mult();K.cd=K.cdMax=C.canon.recSeg*m;K.sala=C.salaDe(d.y);
 K.bola={x:d.x+d.dirX*30,y:d.y+d.dirY*22,dx:d.dirX,dy:d.dirY,rec:0,alt:17*C.dragon.k-d.dirY*6,estela:[],m,f:m/C.canon.multMax};S.canon();};
K.boca=d=>{const k=C.dragon.k;return{x:d.x+d.dirX*14*k+(d.dirY===0?0:d.face*4*k),y:d.y-17*k+d.dirY*10*k};};
K.explotar=function(b,d,hs,fx){const E=C.canon,x=b.x,y=b.y,rad=E.radio*(1+.35*b.f),dm=C.lanza.dano*b.m*(d.mult||1);S.boom();
 K.ondas.push({x,y,t:0,r:rad});for(let i=0;i<22+30*b.f;i++){const a=Math.random()*7,v=60+Math.random()*(190+120*b.f);K.chispas.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,life:0,max:.35+Math.random()*.35,s:2+Math.random()*3});}
 for(const h of hs){if(h.muerto||h.vida<=0||C.salaDe(h.y)!==K.sala)continue;const dx=h.x-x,dy=h.y-y,dist=Math.hypot(dx,dy);
  if(dist<rad+10){h.dano(dm);const l=dist||1;h.kx=dx/l*E.empuje;h.ky=dy/l*E.empuje*.8;fx(h.x,h.y-20);}}};
K.actualizar=function(dt,d,hs,fx){const E=C.canon,s=C.sala;K.cd=Math.max(0,K.cd-dt);
 if(K.cargando){K.t=Math.min(E.tMax,K.t+dt);const m=K.boca(d),p=K.frac(),r=5+20*p;
  for(let i=0;i<2&&Math.random()<dt*60*(.5+p);i++){const a=Math.random()*7,q=r+26+Math.random()*30;K.chispas.push({x:m.x+Math.cos(a)*q,y:m.y+Math.sin(a)*q*.8,vx:-Math.cos(a)*q*3,vy:-Math.sin(a)*q*2.4,life:0,max:.3,s:1.8}); // chispas que entran a la boca
   }
  if(Math.random()<dt*30*p)K.chispas.push({x:d.x+(Math.random()-.5)*30,y:d.y-8,vx:(Math.random()-.5)*20,vy:-50-Math.random()*60,life:0,max:.7,s:2.2}); // brasas que suben del dragón
  d.vx*=1;}
 const b=K.bola;if(b){const v=E.vel*dt;b.x+=b.dx*v;b.y+=b.dy*v*.8;b.rec+=v;b.estela.push({x:b.x,y:b.y});
  let boom=b.rec>=E.alcance||b.x<s.x+10||b.x>s.x+s.w-10||b.y<s.y+24||b.y>s.y+s.h-8||C.salaDe(b.y)!==K.sala;
  if(!boom)for(const h of hs)if(!h.muerto&&h.vida>0&&C.salaDe(h.y)===K.sala&&Math.hypot(h.x-b.x,h.y-b.y)<30){boom=true;break;}
  if(boom){K.explotar(b,d,hs,fx);K.bola=null;}
  else if(Math.random()<.6)K.chispas.push({x:b.x,y:b.y-b.alt,vx:(Math.random()-.5)*50,vy:(Math.random()-.5)*50,life:0,max:.3,s:3});}
 for(const o of K.ondas)o.t+=dt;K.ondas=K.ondas.filter(o=>o.t<.55);
 for(const c of K.chispas){c.life+=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;}K.chispas=K.chispas.filter(c=>c.life<c.max);};
K.orbe=function(g,x,y,r,f){const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,255,240,'+f+')');gr.addColorStop(.35,'rgba(255,214,90,'+f*.95+')');gr.addColorStop(.7,'rgba(255,120,40,'+f*.7+')');gr.addColorStop(1,'rgba(255,70,20,0)');
 g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
// Esfera de plasma: núcleo blanco, lenguas de fuego que giran y halo; tamaño r.
K.plasma=function(g,x,y,r,t,f){K.orbe(g,x,y,r*2.1,.22*f);
 for(let i=0;i<7;i++){const a=t*(5+i%3)+i*0.9,rr=r*(.55+.35*Math.sin(t*9+i*2)),px=x+Math.cos(a)*rr*.55,py=y+Math.sin(a)*rr*.55;
  g.save();g.translate(px,py);g.rotate(a+1.57);const gr=g.createLinearGradient(0,-r*.7,0,r*.5);gr.addColorStop(0,'rgba(255,90,20,0)');gr.addColorStop(.5,'rgba(255,150,40,'+.55*f+')');gr.addColorStop(1,'rgba(255,230,140,'+.7*f+')');g.fillStyle=gr;
  g.beginPath();g.moveTo(0,-r*.75);g.quadraticCurveTo(r*.42,-r*.05,0,r*.45);g.quadraticCurveTo(-r*.42,-r*.05,0,-r*.75);g.fill();g.restore();}
 K.orbe(g,x,y,r,f);K.orbe(g,x,y,r*.45,f);};
K.dibujar=function(g,d,t){const E=C.canon;g.save();g.globalCompositeOperation='lighter';t=t||0;
 if(K.cargando&&d){const m=K.boca(d),p=K.frac(),r=5+20*p,max=K.mult()>=E.multMax-.001;
  // calor alrededor del dragón y aro en el suelo que se contrae hacia él
  const cy=d.y-18,hr=40+55*p+Math.sin(t*14)*3*p;let gr=g.createRadialGradient(d.x,cy,6,d.x,cy,hr);gr.addColorStop(0,'rgba(255,170,70,'+(.18+.3*p)+')');gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.beginPath();g.arc(d.x,cy,hr,0,7);g.fill();
  for(let i=0;i<3;i++){const q=((t*1.4+i/3)%1),rr=(1-q)*(60+40*p)+14;g.strokeStyle='rgba(255,190,90,'+(q*.5*(.3+p))+')';g.lineWidth=2;g.beginPath();g.ellipse(d.x,d.y+4,rr,rr*.35,0,0,7);g.stroke();}
  K.plasma(g,m.x,m.y,r*(1+Math.sin(t*38)*.07),t,1);
  if(max){const pu=.5+.5*Math.sin(t*22);g.strokeStyle='rgba(255,240,180,'+(.5+.4*pu)+')';g.lineWidth=2.5;g.beginPath();g.arc(m.x,m.y,r*1.5+pu*4,0,7);g.stroke();}}
 const b=K.bola;if(b){const n=b.estela.length,R=11+11*b.f;b.estela.forEach((e,i)=>{if(i%2)return;K.orbe(g,e.x,e.y-b.alt,(4+.7*R)*i/n+2,.35*i/n);});if(n>14)b.estela.splice(0,n-14);
  K.plasma(g,b.x,b.y-b.alt,R,t,1);K.orbe(g,b.x,b.y-b.alt,R*2,.3);}
 for(const c of K.chispas){const f=1-c.life/c.max;g.fillStyle='rgba(255,'+(150+f*90|0)+',60,'+f+')';g.beginPath();g.arc(c.x,c.y,c.s*f+.5,0,7);g.fill();}
 for(const o of K.ondas){const f=o.t/.55,r=o.r*(.35+.75*Math.sqrt(f));K.orbe(g,o.x,o.y-8,r,(1-f)*.95);g.strokeStyle='rgba(255,220,140,'+(1-f)+')';g.lineWidth=5*(1-f)+1;g.beginPath();g.ellipse(o.x,o.y,r,r*.6,0,0,7);g.stroke();}
 g.restore();};
