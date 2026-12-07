// MODO TEST: 2 salas, héroes sin parar y una paleta de habilidades NUEVAS para probar. Nada de esto toca tu partida (no guarda).
// Cada habilidad: {id,n,cd,usar(d)}. Los efectos viven en TS.fx y se actualizan/dibujan aquí. Estados de héroe: h.ard (quema), h.lento, h.stun, h.miedo.
const TS={fx:[],sel:0,slot:[0,1,2],asig:0,cd:{},sac:0,t:0,met:[]};
TS.activo=()=>C.modo==='test';
const TD=()=>C.lanza.dano*(dr.mult||1); // daño base por segundo del lanzallamas
TS.vivos=(d,r,x,y)=>hs.filter(h=>!h.muerto&&h.vida>0&&C.salaDe(h.y)===C.salaDe(d.y)&&(r===undefined||Math.hypot(h.x-x,h.y-12-y)<=r));
TS.dir=d=>{const l=Math.hypot(d.dirX,d.dirY);return l>.01?{x:d.dirX/l,y:d.dirY/l}:{x:d.face||1,y:0};};
TS.golpe=(h,dm,o)=>{o=o||{};if(dm)h.dano(dm,!!o.cont);if(o.ard)h.ard=Math.max(h.ard||0,o.ard);if(o.lento)h.lento=Math.max(h.lento||0,o.lento);if(o.stun){h.stun=Math.max(h.stun||0,o.stun);h.est='persigue';h.t=0;}if(o.miedo)h.miedo=Math.max(h.miedo||0,o.miedo);
 if(o.kx!==undefined){h.kx=o.kx;h.ky=o.ky;}};
TS.sacude=a=>{TS.sac=Math.max(TS.sac,a);};

// ===== lista de habilidades =====
TS.hab=[
 {id:'tor',n:'TORNADO',cd:7,usar(d){const v=TS.dir(d);TS.fx.push({k:'tor',x:d.x+v.x*40,y:d.y+v.y*40,vx:v.x*85,vy:v.y*85,t:0,max:3.6,sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'col',n:'COLAZO',cd:3.5,usar(d){const v=TS.dir(d);TS.fx.push({k:'col',x:d.x,y:d.y,a0:Math.atan2(v.y,v.x)+2.2,t:0,max:.42,hit:new Set(),sala:C.salaDe(d.y)});S.choque&&S.choque();}},
 {id:'rug',n:'RUGIDO',cd:6,usar(d){TS.fx.push({k:'rug',x:d.x,y:d.y-14,t:0,max:.75,hit:new Set(),sala:C.salaDe(d.y)});TS.sacude(.45);S.boom&&S.boom();}},
 {id:'pis',n:'PISOTÓN',cd:5,usar(d){const cr=[];for(let i=0;i<11;i++){const a=i/11*6.283+Math.random()*.3,pts=[];let x=0,y=0,r=0;for(let j=0;j<6;j++){r+=14+Math.random()*12;pts.push({x:Math.cos(a+(Math.random()-.5)*.35)*r,y:Math.sin(a+(Math.random()-.5)*.35)*r*.7});}cr.push(pts);}
  TS.fx.push({k:'pis',x:d.x,y:d.y,t:0,max:1.3,cr,hit:false,sala:C.salaDe(d.y)});TS.sacude(.6);S.choque&&S.choque();}},
 {id:'ray',n:'RAYOS',cd:3,usar(d){const v=TS.dir(d),c=TS.vivos(d,300,d.x,d.y).map(h=>({h,s:Math.hypot(h.x-d.x,h.y-d.y)+(Math.abs(Math.atan2(h.y-d.y,h.x-d.x)-Math.atan2(v.y,v.x))>1.2?120:0)})).sort((a,b)=>a.s-b.s);
  if(!c.length){TS.fx.push({k:'ray',seg:[],t:0,max:.25,cad:[],i:0,d,x0:d.x+v.x*30,y0:d.y-22});TS.fx[TS.fx.length-1].lib=[{x:d.x+v.x*30,y:d.y-22},{x:d.x+v.x*230,y:d.y-22+v.y*110}];return;}
  const cad=[c[0].h];while(cad.length<6){const u=cad[cad.length-1],n=TS.vivos(d,140,u.x,u.y).filter(h=>!cad.includes(h)).sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0];if(!n)break;cad.push(n);}
  TS.fx.push({k:'ray',t:0,max:.2*cad.length+.35,cad,i:0,nx:0,x0:d.x+v.x*24,y0:d.y-22,bolts:[]});S.ale&&S.ale();}},
 {id:'hie',n:'ALIENTO HELADO',cd:5,usar(d){const v=TS.dir(d);TS.fx.push({k:'hie',x:d.x,y:d.y-16,a:Math.atan2(v.y,v.x),t:0,max:1.1,ps:[],sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'mur',n:'MURO DE FUEGO',cd:8,usar(d){const v=TS.dir(d),cx=d.x+v.x*120,cy=d.y+v.y*90;TS.fx.push({k:'mur',x:cx,y:cy,px:-v.y,py:v.x,len:150,t:0,max:6,sala:C.salaDe(d.y)});S.boom&&S.boom();}},
 {id:'esc',n:'ESCAMAS ARDIENTES',cd:11,usar(d){TS.fx.push({k:'esc',t:0,max:7,sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'asc',n:'LLUVIA DE ASCUAS',cd:11,usar(d){TS.fx.push({k:'asc',t:0,max:4.6,nx:0,sala:C.salaDe(d.y)});}}
];

// ===== entrar / salir =====
TS.entrar=function(){C.guardar();C.modo='test';const E=C.estado;E.salas=2;E.esb=0;E.ord=[];E.tip=[];E.niv=[];E.asc=[];E.lk=[];E.cal=[];E.rit=null;E.cuerpos=[];E.pris=[];E.deco=[];E.oleada=8;E.oro=0;
 C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();TS.fx.length=0;TS.sel=0;TS.cd={};TS.met.length=0;aviso={txt:'MODO TEST',t:2};};
TS.salir=function(){C.modo='normal';C.cargar();C.recalc();DM.cerrar();C.puertas=[];MAPA=D.mapa(Q);iniciar();TS.fx.length=0;};

// ===== botones (pantalla) =====
TS.bPal=i=>({x:6+i*39,y:112,w:36,h:34});
TS.bS=()=>[IN.bAleteo,IN.bDash,IN.bCanon];TS.bHer={x:8,y:480,w:64,h:28};TS.bJef={x:8,y:512,w:64,h:28};TS.bLim={x:8,y:448,w:64,h:28};
TS.toque=function(p){if(!TS.activo())return false;let ok=false;
 if(dentro(p,IN.bModo)){TS.salir();return true;}
 for(let i=0;i<TS.hab.length;i++)if(dentro(p,TS.bPal(i))){const ya=TS.slot.indexOf(i);if(ya>=0)TS.asig=ya;else{TS.slot[TS.asig]=i;TS.asig=(TS.asig+1)%3;}TS.sel=i;return true;} // la paleta equipa la habilidad en el siguiente botón
 TS.bS().forEach((b,k)=>{if(Math.hypot(p.x-b.x,p.y-b.y)<b.r+10){TS.usar(TS.slot[k]);ok=true;}});if(ok)return true;
 if(dentro(p,TS.bHer)){for(let i=0;i<3;i++)hs.push(Heroe(C.estado.oleada,hs.length,tipoHeroe()));return true;}
 if(dentro(p,TS.bJef)){hs.push(Heroe(C.estado.oleada,hs.length,'jefeE'));for(let i=0;i<3;i++)hs.push(Heroe(C.estado.oleada,hs.length,'arquero'));return true;}
 if(dentro(p,TS.bLim)){for(const h of hs)h.muerto=true;return true;}
 return false;};
TS.usar=function(i){const h=TS.hab[i===undefined?TS.sel:i];if((TS.cd[h.id]||0)>0||dr.espec||dr.esb)return;TS.cd[h.id]=h.cd;h.usar(dr);};

// ===== estado de los héroes y efectos =====
TS.tick=function(dt,d){if(!TS.activo())return;TS.t+=dt;TS.sac=Math.max(0,TS.sac-dt*1.4);d.vida=d.vidaMax;
 for(const k in TS.cd)TS.cd[k]=Math.max(0,TS.cd[k]-dt);
 const s=C.sala;
 for(const h of hs){if(h.muerto)continue;
  if(h.ard>0){h.ard-=dt;h.dano(TD()*.22*dt,true);}
  if(h.lento>0)h.lento-=dt;
  if(h.miedo>0){h.miedo-=dt;const dx=h.x-d.x,dy=h.y-d.y,l=Math.hypot(dx,dy)||1;h.x+=dx/l*80*dt;h.y+=dy/l*60*dt;h.est='persigue';h.t=-.2;h.face=dx>0?-1:1;}
  if(h.stun>0){h.stun-=dt;const ya=h.y;h.x+=(h.kx||0)*dt;h.y+=(h.ky||0)*dt;const f=Math.pow(.02,dt);h.kx*=f;h.ky*=f;h.x=Math.max(s.x+14,Math.min(s.x+s.w-14,h.x));h.y=Math.max(s.y+24,Math.min(s.y+s.h-12,h.y));C.chocar(h,ya);}}
 for(let i=TS.fx.length-1;i>=0;i--){const f=TS.fx[i];f.t+=dt;TS.paso[f.k](f,dt,d);if(f.t>=f.max)TS.fx.splice(i,1);}
 TS.tickMet(dt,d);};
TS.sinPared=(h,ya)=>{C.chocar(h,ya);};

TS.paso={
 tor(f,dt,d){const s=C.sala;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.x<s.x+50||f.x>s.x+s.w-50)f.vx*=-1;if(C.salaDe(f.y)!==f.sala||f.y<s.y+50){f.vy*=-1;f.y+=f.vy*dt*2;}
  for(const h of TS.vivos(d,75,f.x,f.y)){const dx=f.x-h.x,dy=f.y-h.y;h.x+=dx*dt*1.8;h.y+=dy*dt*1.4;TS.golpe(h,TD()*.9*dt,{cont:true,ard:2,stun:.25});h.kx=-dy*1.4;h.ky=dx*1.4;}},
 col(f,dt,d){f.x=d.x;f.y=d.y;const p=Math.min(1,f.t/f.max),a1=f.a0-p*5.2;
  for(const h of TS.vivos(d,100,d.x,d.y)){if(f.hit.has(h))continue;let da=Math.atan2(h.y-12-(d.y-14),h.x-d.x);let rel=((f.a0-da)%6.283+6.283)%6.283;if(rel<=p*5.2){f.hit.add(h);const l=Math.hypot(h.x-d.x,h.y-d.y)||1;TS.golpe(h,TD()*1.4,{ard:3,stun:.9,kx:(h.x-d.x)/l*620,ky:(h.y-d.y)/l*500});TS.sacude(.25);}}},
 rug(f,dt,d){const r=200*Math.min(1,f.t/f.max*1.3);for(const h of TS.vivos(d,r,f.x,f.y)){if(f.hit.has(h))continue;f.hit.add(h);const l=Math.hypot(h.x-f.x,h.y-f.y)||1;TS.golpe(h,TD()*.7,{stun:1.4,miedo:2.2,kx:(h.x-f.x)/l*300,ky:(h.y-f.y)/l*240});}},
 pis(f,dt,d){if(!f.hit&&f.t>.12){f.hit=true;for(const h of TS.vivos(d,130,f.x,f.y)){const l=Math.hypot(h.x-f.x,h.y-f.y)||1;TS.golpe(h,TD()*1.1,{stun:1.6,kx:(h.x-f.x)/l*220,ky:(h.y-f.y)/l*180});}}},
 ray(f,dt,d){f.x0=d.x+TS.dir(d).x*24;f.y0=d.y-22;if(f.lib)return;
  while(f.i<f.cad.length&&f.t>=f.i*.2){const h=f.cad[f.i],pr=f.i?f.cad[f.i-1]:{x:f.x0,y:f.y0+22};if(!h.muerto){TS.golpe(h,TD()*1.3,{stun:.6,ard:1.5});}
   f.bolts.push({a:{x:f.i?pr.x:f.x0,y:f.i?pr.y-18:f.y0},b:{x:h.x,y:h.y-18},t:0,seed:Math.random()*99});f.i++;TS.sacude(.12);S.golpe&&S.golpe();}
  for(const b of f.bolts)b.t+=dt;},
 hie(f,dt,d){f.x=d.x;f.y=d.y-16;if(f.t<.7)for(let i=0;i<4;i++){const a=f.a+(Math.random()-.5)*.7,v=170+Math.random()*130;f.ps.push({x:f.x,y:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,l:0,m:.45+Math.random()*.3,s:2+Math.random()*3});}
  for(const p of f.ps){p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy*=.97;}f.ps=f.ps.filter(p=>p.l<p.m);
  if(f.t<.7)for(const h of TS.vivos(d,200,d.x,d.y)){const dx=h.x-d.x,dy=h.y-12-f.y;let da=Math.abs(Math.atan2(dy,dx)-f.a);if(da>Math.PI)da=6.283-da;if(da<.5||Math.hypot(dx,dy)<40)TS.golpe(h,TD()*.45*dt,{cont:true,lento:3.5});}},
 mur(f,dt,d){for(const h of TS.vivos(d)){const rx=h.x-f.x,ry=h.y-f.y,u=rx*f.px+ry*f.py,w=rx*-f.py+ry*f.px;if(Math.abs(u)<f.len/2&&Math.abs(w)<18)TS.golpe(h,TD()*.8*dt,{cont:true,ard:2});}},
 esc(f,dt,d){for(const h of TS.vivos(d,85,d.x,d.y))TS.golpe(h,TD()*.6*dt,{cont:true,ard:1.5});},
 asc(f,dt,d){const s=C.sala;f.nx-=dt;if(f.nx<=0&&f.t<f.max-.9){f.nx=.2;const hv=TS.vivos(d),h=hv.length&&Math.random()<.65?hv[Math.floor(Math.random()*hv.length)]:null;
   TS.met.push({x:h?h.x+(Math.random()-.5)*30:s.x+60+Math.random()*(s.w-120),y:h?h.y+(Math.random()-.5)*20:s.y+60+Math.random()*(s.h-120),t:0,sala:f.sala});}}
};
// meteoros: aviso .75 s, caída y explosión
TS.tickMet=function(dt,d){for(let i=TS.met.length-1;i>=0;i--){const m=TS.met[i];m.t+=dt;if(!m.bum&&m.t>=.8){m.bum=true;TS.sacude(.18);S.boom&&S.boom();for(const h of hs){if(h.muerto||C.salaDe(h.y)!==m.sala)continue;if(Math.hypot(h.x-m.x,(h.y-m.y)*1.3)<62)TS.golpe(h,TD()*1.5,{ard:3,stun:.5,kx:(h.x-m.x)*5,ky:(h.y-m.y)*4});}}
  if(m.t>1.4)TS.met.splice(i,1);}};

// ===== dibujo (mundo) =====
const TG=g=>{g.save();g.globalCompositeOperation='lighter';};
TS.dibujar=function(g,d,t){if(!TS.activo())return;
 for(const f of TS.fx)TS.pinta[f.k](g,f,d,t);
 for(const m of TS.met){if(m.t<.8){const k=m.t/.8;g.strokeStyle='rgba(255,70,40,'+(.3+.5*k)+')';g.lineWidth=2.4;g.beginPath();g.ellipse(m.x,m.y,62*k,38*k,0,0,7);g.stroke();g.fillStyle='rgba(255,60,30,'+(.12*k)+')';g.fill();
   const fy=m.y-(1-k)*380;TG(g);K.orbe(g,m.x+(1-k)*170,fy,12+8*k,1);for(let j=1;j<6;j++)K.orbe(g,m.x+(1-k)*170+j*10*(1-k),fy-j*18*(1-k),9-j,.4);g.restore();}
  else{const k=(m.t-.8)/.6;TG(g);K.orbe(g,m.x,m.y-6,70*(1-k*.5),.8*(1-k));g.strokeStyle='rgba(255,200,100,'+(1-k)+')';g.lineWidth=4*(1-k);g.beginPath();g.ellipse(m.x,m.y,70*k+10,42*k+6,0,0,7);g.stroke();g.restore();}}
 // estados sobre los héroes
 for(const h of hs){if(h.muerto)continue;
  if(h.lento>0){g.fillStyle='rgba(140,210,255,.28)';g.beginPath();g.ellipse(h.x,h.y-14,15,22,0,0,7);g.fill();g.strokeStyle='#cdeeff';g.lineWidth=1.4;g.beginPath();for(let i=0;i<3;i++){const a=i*1.047;g.moveTo(h.x+Math.cos(a)*6,h.y-46+Math.sin(a)*6);g.lineTo(h.x-Math.cos(a)*6,h.y-46-Math.sin(a)*6);}g.stroke();}
  if(h.ard>0){TG(g);K.orbe(g,h.x,h.y-16,20,.35);g.restore();D.llama(g,h.x-8,h.y-4,.7,t);D.llama(g,h.x+8,h.y-10,.6,t+1);}
  if(h.stun>0){g.strokeStyle='#ffe27a';g.lineWidth=1.6;for(let i=0;i<3;i++){const a=t*7+i*2.1;g.beginPath();g.arc(h.x+Math.cos(a)*10,h.y-52+Math.sin(a)*3,2.4,0,7);g.stroke();}}
  if(h.miedo>0){g.fillStyle='#fff';g.font='14px '+FT;g.textAlign='center';g.fillText('!',h.x,h.y-56);}}};

TS.pinta={
 tor(g,f,d,t){const a=Math.min(1,f.t/.4)*Math.min(1,(f.max-f.t)/.5);g.save();g.globalAlpha=a;g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(f.x,f.y,48,15,0,0,7);g.fill();
  for(let i=0;i<20;i++){const q=i/19,y=f.y-q*150,w=14+q*58+Math.sin(t*6+i)*3,ox=Math.sin(t*5+i*.7)*5*q;TG(g);g.strokeStyle='rgba('+(255)+','+(120+q*110|0)+','+(30+q*40|0)+','+(.55-.15*q)+')';g.lineWidth=5-q*2;g.beginPath();g.ellipse(f.x+ox,y,w,w*.3,0,t*8+i,t*8+i+4.2);g.stroke();g.restore();}
  TG(g);K.orbe(g,f.x,f.y-10,44,.5);for(let i=0;i<14;i++){const q=(t*1.3+i/14)%1,ang=t*9+i*1.9,r=10+q*60;g.fillStyle='rgba(255,'+(170+q*60|0)+',80,'+(1-q)+')';g.beginPath();g.arc(f.x+Math.cos(ang)*r,f.y-q*140+Math.sin(ang)*r*.3,2.4*(1-q)+1,0,7);g.fill();}g.restore();g.restore();},
 col(g,f,d,t){const p=Math.min(1,f.t/f.max),a1=f.a0-p*5.2,cx=d.x,cy=d.y-14,R=96;
  TG(g);for(let i=0;i<14;i++){const q=i/14,a=a1+q*Math.min(p*5.2,2.4),al=(1-q)*.55*(1-Math.max(0,(f.t-f.max+.12)/.12));g.strokeStyle='rgba(255,'+(150+q*60|0)+',60,'+al+')';g.lineWidth=14*(1-q)+2;g.beginPath();g.arc(cx,cy,R*.85,a,a+.12);g.stroke();}g.restore();
  g.save();g.translate(cx,cy);g.rotate(a1);g.lineCap='round';g.lineJoin='round';g.strokeStyle='#2f6b34';g.lineWidth=11;g.beginPath();g.moveTo(10,0);g.quadraticCurveTo(R*.5,-12,R*.92,-2);g.stroke();g.strokeStyle='#4fa857';g.lineWidth=7;g.beginPath();g.moveTo(10,0);g.quadraticCurveTo(R*.5,-12,R*.92,-2);g.stroke();
  g.fillStyle='#e8f0b0';g.strokeStyle='#6a7a2a';g.lineWidth=1.2;g.beginPath();g.moveTo(R*.88,-8);g.lineTo(R*1.08,-2);g.lineTo(R*.88,6);g.closePath();g.fill();g.stroke();g.restore();},
 rug(g,f,d,t){const k=f.t/f.max,r=200*Math.min(1,k*1.3);TG(g);for(let i=0;i<3;i++){const rr=r-i*22;if(rr<8)continue;g.strokeStyle='rgba(220,240,255,'+(.55*(1-k)*(1-i*.25))+')';g.lineWidth=7-i*2;g.beginPath();g.ellipse(f.x,f.y+14,rr,rr*.62,0,0,7);g.stroke();}
  K.orbe(g,f.x,f.y,60*(1-k),.5*(1-k));g.restore();},
 pis(g,f,d,t){const k=Math.min(1,f.t/.3),al=1-Math.max(0,(f.t-.8)/.5);g.save();g.globalAlpha=al;g.lineCap='round';g.lineJoin='round';
  for(const c of f.cr){const n=Math.max(1,Math.floor(c.length*k));g.strokeStyle='#14100c';g.lineWidth=3.4;g.beginPath();g.moveTo(f.x,f.y);for(let j=0;j<n;j++)g.lineTo(f.x+c[j].x,f.y+c[j].y);g.stroke();g.strokeStyle='rgba(255,140,50,.8)';g.lineWidth=1.1;g.stroke();}
  g.restore();TG(g);const w=Math.min(1,f.t/.5);g.strokeStyle='rgba(255,210,150,'+(.5*(1-w))+')';g.lineWidth=5*(1-w)+1;g.beginPath();g.ellipse(f.x,f.y,135*w,85*w,0,0,7);g.stroke();
  for(let i=0;i<10;i++){const a=i*.63,r=(20+f.t*130)*(.4+(i%3)*.3);g.fillStyle='rgba(190,170,140,'+(.35*(1-w))+')';g.beginPath();g.arc(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.6-f.t*20,6+f.t*8,0,7);g.fill();}g.restore();},
 ray(g,f,d,t){TG(g);if(f.lib){const k=1-f.t/f.max;TS.rayo(g,f.lib[0],f.lib[1],k,f.t*40);g.restore();return;}
  for(const b of f.bolts){const k=Math.max(0,1-b.t/.3);if(k>0)TS.rayo(g,b.a,b.b,k,b.seed);}g.restore();},
 hie(g,f,d,t){TG(g);for(const p of f.ps){const k=p.l/p.m;g.fillStyle='rgba('+(190+k*40|0)+','+(230)+',255,'+(.55*(1-k))+')';g.beginPath();g.arc(p.x,p.y,p.s*(1+k),0,7);g.fill();}g.restore();
  for(const p of f.ps)if(p.s>3.6){g.save();g.translate(p.x,p.y);g.rotate(p.l*3);g.fillStyle='rgba(225,247,255,'+(.8*(1-p.l/p.m))+')';g.beginPath();g.moveTo(0,-5);g.lineTo(2.4,0);g.lineTo(0,5);g.lineTo(-2.4,0);g.closePath();g.fill();g.restore();}},
 mur(g,f,d,t){const a=Math.min(1,f.t/.4)*Math.min(1,(f.max-f.t)/.7);g.save();g.globalAlpha=a;TG(g);for(let i=-4;i<=4;i++){const x=f.x+f.px*i*f.len/8,y=f.y+f.py*i*f.len/8;K.orbe(g,x,y-14,26,.5);}g.restore();
  g.save();g.globalAlpha=a;for(let i=-4;i<=4;i++){const x=f.x+f.px*i*f.len/8,y=f.y+f.py*i*f.len/8;D.llama(g,x,y+4,1.5+Math.sin(t*5+i)*.2,t);}g.restore();},
 esc(g,f,d,t){const a=Math.min(1,f.t/.35)*Math.min(1,(f.max-f.t)/.6);g.save();g.globalAlpha=a;TG(g);const g2=g.createRadialGradient(d.x,d.y-14,10,d.x,d.y-14,85);g2.addColorStop(0,'rgba(255,150,40,0)');g2.addColorStop(.8,'rgba(255,140,40,.22)');g2.addColorStop(1,'rgba(255,200,90,.5)');g.fillStyle=g2;g.beginPath();g.ellipse(d.x,d.y-14,85,60,0,0,7);g.fill();g.restore();
  g.save();g.globalAlpha=a;for(let i=0;i<14;i++){const an=t*1.8+i*.449,x=d.x+Math.cos(an)*78,y=d.y-14+Math.sin(an)*52;g.save();g.translate(x,y);g.rotate(an+1.57);g.fillStyle='#ff9a2a';g.strokeStyle='#7a2a08';g.lineWidth=1.2;g.beginPath();g.moveTo(0,-7);g.lineTo(5,0);g.lineTo(0,7);g.lineTo(-5,0);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,240,170,.8)';g.beginPath();g.moveTo(0,-4);g.lineTo(2.4,0);g.lineTo(0,2);g.closePath();g.fill();g.restore();}g.restore();},
 asc(g,f,d,t){}
};
// rayo con zigzag
TS.rayo=function(g,a,b,k,seed){const n=9,dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
 for(const[w,c]of[[7,'rgba(110,170,255,'+.45*k+')'],[3,'rgba(190,225,255,'+.9*k+')'],[1.3,'rgba(255,255,255,'+k+')']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();g.moveTo(a.x,a.y);
  for(let i=1;i<n;i++){const q=i/n,j=(Math.sin(seed*13.7+i*5.1)*.5+Math.cos(seed*7.3+i*3.3)*.5)*16*(1-Math.abs(q-.5)*.6);g.lineTo(a.x+dx*q+nx*j,a.y+dy*q+ny*j);}g.lineTo(b.x,b.y);g.stroke();}
 K.orbe(g,b.x,b.y,16,.7*k);};

// ===== HUD del modo test (pantalla) =====
TS.icono=function(g,id,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 const I={
  tor(){g.strokeStyle='#ffb050';g.lineWidth=2.4;for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-9+i*6,3+i*3.2,1.8+i*.5,0,0,6.3);g.stroke();}},
  col(){g.strokeStyle='#4fa857';g.lineWidth=5;g.beginPath();g.arc(0,0,9,3.6,.4);g.stroke();g.strokeStyle='#ffb050';g.lineWidth=2;g.beginPath();g.arc(0,0,12,3.6,.4);g.stroke();},
  rug(){g.strokeStyle='#dff0ff';g.lineWidth=2.4;for(let i=1;i<=3;i++){g.beginPath();g.arc(-4,0,i*5,-.9,.9);g.stroke();}g.fillStyle='#dff0ff';g.beginPath();g.arc(-6,0,2.6,0,7);g.fill();},
  pis(){g.strokeStyle='#ffb050';g.lineWidth=2.2;g.beginPath();g.moveTo(0,-2);g.lineTo(-6,-9);g.moveTo(0,-2);g.lineTo(8,-6);g.moveTo(0,-2);g.lineTo(-9,4);g.lineTo(-13,3);g.moveTo(0,-2);g.lineTo(5,9);g.stroke();g.fillStyle='#ffb050';g.beginPath();g.arc(0,-2,2.6,0,7);g.fill();},
  ray(){g.fillStyle='#bfe0ff';g.strokeStyle='#4a7ad0';g.lineWidth=1.4;g.beginPath();g.moveTo(3,-11);g.lineTo(-5,1);g.lineTo(0,1);g.lineTo(-3,11);g.lineTo(6,-3);g.lineTo(1,-3);g.closePath();g.fill();g.stroke();},
  hie(){g.strokeStyle='#cfeeff';g.lineWidth=2;for(let i=0;i<3;i++){const a=i*1.047;g.beginPath();g.moveTo(Math.cos(a)*10,Math.sin(a)*10);g.lineTo(-Math.cos(a)*10,-Math.sin(a)*10);g.stroke();}},
  mur(){for(let i=-1;i<=1;i++){g.fillStyle=i?'#ff8a2a':'#ffd35c';g.beginPath();g.moveTo(i*7-4,10);g.quadraticCurveTo(i*7-5,0,i*7,-10);g.quadraticCurveTo(i*7+5,0,i*7+4,10);g.closePath();g.fill();}},
  esc(){g.fillStyle='#ff9a2a';g.strokeStyle='#7a2a08';g.lineWidth=1.2;for(const[x,y]of[[0,-7],[-6,0],[6,0],[0,7]]){g.beginPath();g.moveTo(x,y-4.5);g.lineTo(x+3.6,y);g.lineTo(x,y+4.5);g.lineTo(x-3.6,y);g.closePath();g.fill();g.stroke();}},
  asc(){g.fillStyle='#ff8a2a';g.beginPath();g.arc(4,4,5.5,0,7);g.fill();g.strokeStyle='rgba(255,200,100,.9)';g.lineWidth=2.4;g.beginPath();g.moveTo(-10,-10);g.lineTo(1,1);g.moveTo(-6,-12);g.lineTo(0,-6);g.stroke();}};
 (I[id]||(()=>{}))();g.restore();};
TS.hud=function(g){if(!TS.activo())return;
 // botón de salir (sobre el de modos)
 const b=IN.bModo;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle='#2f6a3a';g.fill();g.strokeStyle='#7dff8a';g.lineWidth=1.8;g.stroke();g.strokeStyle='#fff';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(b.x+12,b.y+9);g.lineTo(b.x+b.w-12,b.y+b.h-9);g.moveTo(b.x+b.w-12,b.y+9);g.lineTo(b.x+12,b.y+b.h-9);g.stroke();
 fx(g,'TEST',54,104,'#7dff8a',11);
 TS.hab.forEach((h,i)=>{const q=TS.bPal(i),on=TS.slot.includes(i),cd=TS.cd[h.id]||0;g.beginPath();g.roundRect(q.x,q.y,q.w,q.h,8);g.fillStyle=on?'#6a4a1a':'#2a2530';g.fill();g.strokeStyle=on?'#ffd35c':'#6a5a70';g.lineWidth=on?2.6:1.4;g.stroke();
  g.save();if(cd>0)g.globalAlpha=.45;TS.icono(g,h.id,q.x+q.w/2,q.y+q.h/2,.95);g.restore();if(cd>0){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(q.x+3,q.y+q.h-6,(q.w-6)*(1-cd/h.cd),3);}});
 fx(g,TS.hab[TS.sel].n,180,158,'#ffe9b8',11,'center');
 TS.bS().forEach((u,k)=>{const h=TS.hab[TS.slot[k]],cd=TS.cd[h.id]||0,lis=cd<=0;IN.base(g,u,'#ffb25a','#e0561c','#ffd98a',lis,false);g.save();g.translate(u.x,u.y);if(!lis)g.globalAlpha=.55;TS.icono(g,h.id,0,0,u.r>30?1.7:1.25);g.restore();if(!lis)IN.anillo(g,u,1-cd/h.cd,'rgba(255,255,255,.9)');
  if(k===TS.asig){g.strokeStyle='#ffd35c';g.lineWidth=2.4;g.setLineDash([4,3]);g.beginPath();g.arc(u.x,u.y,u.r+6,0,7);g.stroke();g.setLineDash([]);}});
 for(const[bb,tx,col]of[[TS.bHer,'HÉROES',['#e0705a','#a8362a','#4a110e']],[TS.bJef,'JEFE',['#7ab0d8','#3f6f98','#1a3550']],[TS.bLim,'LIMPIAR',['#9a8ab0','#6a5a88','#2a1f44']]]){const o={x:bb.x,y:bb.y,w:bb.w,h:bb.h};btn(g,o,{txt:tx,col});}};
