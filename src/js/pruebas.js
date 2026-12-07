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
 {id:'tor',n:'TORNADO',cd:9,usar(d){const v=TS.dir(d),s=C.sala;TS.fx.push({k:'tor',x:Math.max(s.x+60,Math.min(s.x+s.w-60,d.x+v.x*150)),y:Math.max(s.y+60,d.y+v.y*110),t:0,max:5,sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'col',n:'COLAZO',cd:3.5,usar(d){const v=TS.dir(d);TS.fx.push({k:'col',x:d.x,y:d.y,a0:Math.atan2(v.y,v.x)+2.2,t:0,max:.42,hit:new Set(),sala:C.salaDe(d.y)});S.choque&&S.choque();}},
 {id:'gar',n:'GARRAS',cd:2.5,usar(d){const v=TS.dir(d);TS.fx.push({k:'gar',a:Math.atan2(v.y,v.x),t:0,max:.7,n:0,sala:C.salaDe(d.y)});}},
 {id:'mor',n:'MORDISCO',cd:6,usar(d){const v=TS.dir(d),c=TS.vivos(d,130,d.x+v.x*50,d.y+v.y*40).sort((a,b)=>Math.hypot(a.x-d.x,a.y-d.y)-Math.hypot(b.x-d.x,b.y-d.y))[0];TS.fx.push({k:'mor',a:Math.atan2(v.y,v.x),h:c||null,t:0,max:1.1,lan:false,sala:C.salaDe(d.y)});if(S.golpe)S.golpe();}},
 {id:'ala',n:'ALA CORTANTE',cd:4,usar(d){const v=TS.dir(d);TS.fx.push({k:'ala',x:d.x+v.x*30,y:d.y-14+v.y*20,vx:v.x*540,vy:v.y*400,a:Math.atan2(v.y,v.x),t:0,max:1,hit:new Set(),sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'ant',n:'ALIENTO ANTIGUO',cd:10,usar(d){TS.fx.push({k:'ant',t:0,max:2.1,sala:C.salaDe(d.y)});S.carga&&S.carga();}},
 {id:'cri',n:'CRÍA DE FUEGO',cd:12,usar(d){const v=TS.dir(d);TS.fx.push({k:'cri',x:d.x+v.x*70,y:d.y+v.y*50,t:0,max:11,sh:0,at:0,sala:C.salaDe(d.y)});}},
 {id:'vue',n:'VUELO RASANTE',cd:6,usar(d){const v=TS.dir(d);TS.fx.push({k:'vue',vx:v.x,vy:v.y,t:0,max:.45,hit:new Set(),sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'gri',n:'GRIETA DE FUEGO',cd:7,usar(d){const v=TS.dir(d),n=7,pts=[];for(let i=0;i<n;i++)pts.push({x:d.x+v.x*(60+i*52),y:d.y+v.y*(40+i*38),b:false,l:0});TS.fx.push({k:'gri',pts,t:0,max:2.2,sala:C.salaDe(d.y)});S.choque&&S.choque();}}
];

// ===== entrar / salir =====
TS.entrar=function(){C.guardar();C.modo='test';const E=C.estado;E.salas=2;E.esb=0;E.ord=[];E.tip=[];E.niv=[];E.asc=[];E.lk=[];E.cal=[];E.rit=null;E.cuerpos=[];E.pris=[];E.deco=[];E.oleada=8;E.oro=0;
 C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();TS.fx.length=0;TS.sel=0;TS.cd={};TS.par.length=0;aviso={txt:'MODO TEST',t:2};};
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
 TS.tickPar(dt,d);};
TS.mueve=(h,x,y)=>{const ya=h.y,s=C.sala;h.x=Math.max(s.x+14,Math.min(s.x+s.w-14,x));h.y=Math.max(s.y+24,Math.min(s.y+s.h-12,y));C.chocar(h,ya);};
TS.paso={
 tor(f,dt,d){for(const h of TS.vivos(d)){const dx=f.x-h.x,dy=f.y-h.y,l=Math.hypot(dx,dy),ya=h.y;h.stun=Math.max(h.stun||0,.15);h.kx=h.ky=0;h.est='persigue';h.t=0;
   if(l>55){const sp=Math.min(l-40,230)*dt*Math.min(1,f.t/.5);TS.mueve(h,h.x+dx/l*sp,h.y+dy/l*sp);}
   else{const a=Math.atan2(h.y-f.y,h.x-f.x)+6.5*dt,r=Math.max(6,l-30*dt);TS.mueve(h,f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.7);}
   if(l<90)TS.golpe(h,TD()*1.1*dt,{cont:true,ard:2});}},
 col(f,dt,d){f.x=d.x;f.y=d.y;const p=Math.min(1,f.t/f.max);
  for(const h of TS.vivos(d,100,d.x,d.y)){if(f.hit.has(h))continue;const da=Math.atan2(h.y-12-(d.y-14),h.x-d.x),rel=((f.a0-da)%6.283+6.283)%6.283;if(rel<=p*5.2){f.hit.add(h);const l=Math.hypot(h.x-d.x,h.y-d.y)||1;TS.golpe(h,TD()*1.4,{ard:3,stun:.9,kx:(h.x-d.x)/l*620,ky:(h.y-d.y)/l*500});TS.sacude(.25);}}},
 gar(f,dt,d){const v=TS.dir(d);f.a=Math.atan2(v.y,v.x);while(f.n<3&&f.t>=f.n*.16){f.n++;S.golpe&&S.golpe();TS.sacude(.1);
   for(const h of TS.vivos(d,115,d.x,d.y-14)){let da=Math.abs(Math.atan2(h.y-12-(d.y-14),h.x-d.x)-f.a);if(da>Math.PI)da=6.283-da;if(da<.85){const l=Math.hypot(h.x-d.x,h.y-d.y)||1;TS.golpe(h,TD()*.75,{ard:1.2,stun:.2,kx:(h.x-d.x)/l*240,ky:(h.y-d.y)/l*200});}}}},
 mor(f,dt,d){const v=TS.dir(d),mx=d.x+Math.cos(f.a)*34,my=d.y-18+Math.sin(f.a)*20,h=f.h;if(!h||h.muerto){return;}
  h.stun=Math.max(h.stun||0,.25);h.kx=h.ky=0;h.est='persigue';h.t=0;
  if(f.t<.3){const q=f.t/.3;TS.mueve(h,h.x+(mx-h.x)*q*.6,h.y+(my+16-h.y)*q*.6);}
  else if(f.t<.7){h.x=mx+Math.sin(f.t*50)*3;h.y=my+16;h.dano(TD()*2.2*dt,true);if(Math.random()<.4)TS.sacude(.06);}
  else if(!f.lan){f.lan=true;TS.golpe(h,TD()*1.6,{stun:1.1,ard:2,kx:Math.cos(f.a)*1100,ky:Math.sin(f.a)*800});TS.sacude(.35);S.boom&&S.boom();}},
 ala(f,dt,d){const s=C.sala;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.x<s.x||f.x>s.x+s.w||f.y<s.y+10||C.salaDe(f.y)!==f.sala)f.t=f.max;
  const px=-Math.sin(f.a),py=Math.cos(f.a);for(const h of TS.vivos(d)){if(f.hit.has(h))continue;const rx=h.x-f.x,ry=h.y-12-f.y,along=rx*Math.cos(f.a)+ry*Math.sin(f.a),side=rx*px+ry*py;if(Math.abs(along)<26&&Math.abs(side)<62){f.hit.add(h);TS.golpe(h,TD()*1.5,{stun:.5,kx:Math.cos(f.a)*420,ky:Math.sin(f.a)*320});}}},
 ant(f,dt,d){const v=TS.dir(d);f.a=Math.atan2(v.y,v.x);if(f.t>.65){TS.sacude(.28);const bx=Math.cos(f.a),by=Math.sin(f.a),ox=d.x+bx*24,oy=d.y-18+by*14;
   for(const h of TS.vivos(d)){const rx=h.x-ox,ry=h.y-12-oy,along=rx*bx+ry*by,side=-rx*by+ry*bx;if(along>0&&along<340&&Math.abs(side)<42)TS.golpe(h,TD()*2.4*dt,{cont:true,ard:3,stun:.12});}}},
 cri(f,dt,d){f.sh=Math.max(0,f.sh-dt);if(f.t<1.1)return;if(f.t-dt<1.1){f.x0=f.x;f.y0=f.y;S.boom&&S.boom();}
  const hv=TS.vivos(d);let tg=null,bd=1e9;for(const h of hv){const q=Math.hypot(h.x-f.x,h.y-f.y);if(q<bd){bd=q;tg=h;}}
  if(tg){const dx=tg.x-f.x,dy=tg.y-f.y,l=Math.hypot(dx,dy)||1,gap=130;if(l>gap+20){f.x+=dx/l*120*dt;f.y+=dy/l*90*dt;}else if(l<gap-30){f.x-=dx/l*90*dt;f.y-=dy/l*60*dt;}
   f.at-=dt;if(f.at<=0&&l<320){f.at=.7;TS.fx.push({k:'bol',x:f.x,y:f.y-34,dx:tg.x,dy:tg.y-16,tg,t:0,max:.5,sala:f.sala});}}},
 bol(f,dt,d){const h=f.tg;if(h&&!h.muerto){const q=f.t/f.max;f.dx=h.x;f.dy=h.y-16;if(f.t+dt>=f.max&&!f.pum){f.pum=true;for(const o of TS.vivos(d,48,h.x,h.y))TS.golpe(o,TD()*.9,{ard:2,stun:.2});}}else f.t=f.max;},
 vue(f,dt,d){const sp=680;d.x+=f.vx*sp*dt;d.y+=f.vy*sp*dt*.8;d.inv=Math.max(d.inv||0,.2);
  TS.par.push({x:d.x,y:d.y,t:0,max:3.2,sala:f.sala});
  for(const h of TS.vivos(d,56,d.x,d.y)){if(f.hit.has(h))continue;f.hit.add(h);TS.golpe(h,TD()*1.6,{stun:.8,ard:3,kx:-f.vy*500+f.vx*200,ky:f.vx*400+f.vy*160});TS.sacude(.2);}},
 gri(f,dt,d){f.pts.forEach((p,i)=>{const t0=i*.13+.3;if(!p.b&&f.t>=t0+.35){p.b=true;p.l=0;TS.sacude(.14);S.golpe&&S.golpe();for(const h of TS.vivos(d,50,p.x,p.y))TS.golpe(h,TD()*1.5,{stun:.8,ard:2.5,kx:(h.x-p.x)*5,ky:(h.y-p.y)*4-120});}if(p.b)p.l+=dt;});}
};
TS.par=[]; // parches de fuego en el suelo (vuelo rasante)
TS.tickPar=function(dt,d){for(let i=TS.par.length-1;i>=0;i--){const p=TS.par[i];p.t+=dt;for(const h of TS.vivos(d,30,p.x,p.y))TS.golpe(h,TD()*.45*dt,{cont:true,ard:1.5});if(p.t>p.max)TS.par.splice(i,1);}};

// ===== dibujo (mundo) =====
const TG=g=>{g.save();g.globalCompositeOperation='lighter';};
TS.dibujar=function(g,d,t){if(!TS.activo())return;
 for(const p of TS.par){const a=Math.min(1,(p.max-p.t)/.8);g.save();g.globalAlpha=a;TG(g);K.orbe(g,p.x,p.y-4,22,.4);g.restore();D.llama(g,p.x,p.y+3,.9+Math.sin(t*6+p.x)*.15,t);g.restore();}
 for(const f of TS.fx)TS.pinta[f.k](g,f,d,t);
 // estados sobre los héroes
 for(const h of hs){if(h.muerto)continue;
  if(h.lento>0){g.fillStyle='rgba(140,210,255,.28)';g.beginPath();g.ellipse(h.x,h.y-14,15,22,0,0,7);g.fill();}
  if(h.ard>0){TG(g);K.orbe(g,h.x,h.y-16,20,.35);g.restore();D.llama(g,h.x-8,h.y-4,.7,t);D.llama(g,h.x+8,h.y-10,.6,t+1);}
  if(h.stun>0){g.strokeStyle='#ffe27a';g.lineWidth=1.6;for(let i=0;i<3;i++){const a=t*7+i*2.1;g.beginPath();g.arc(h.x+Math.cos(a)*10,h.y-52+Math.sin(a)*3,2.4,0,7);g.stroke();}}}};
TS.garra=function(g,x,y,a,k,s){g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';for(let i=-1;i<=1;i++){g.strokeStyle='rgba(255,'+(210-i*i*60)+',150,'+k+')';g.lineWidth=(6-Math.abs(i)*1.6)*s;g.beginPath();g.moveTo(-34,i*15-26*(1-k*.3));g.quadraticCurveTo(6,i*15-4,34,i*15+30);g.stroke();}g.restore();};
TS.pinta={
 tor(g,f,d,t){const a=Math.min(1,f.t/.5)*Math.min(1,(f.max-f.t)/.6);g.save();g.globalAlpha=a;g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(f.x,f.y,52,16,0,0,7);g.fill();
  for(let i=0;i<22;i++){const q=i/21,y=f.y-q*165,w=12+q*62+Math.sin(t*6+i)*3,ox=Math.sin(t*3+i*.6)*6*q;TG(g);g.strokeStyle='rgba(255,'+(110+q*120|0)+','+(30+q*50|0)+','+(.6-.2*q)+')';g.lineWidth=5.5-q*2.2;g.beginPath();g.ellipse(f.x+ox,y,w,w*.3,0,t*9+i,t*9+i+4.4);g.stroke();g.restore();}
  TG(g);K.orbe(g,f.x,f.y-12,50,.6);for(let i=0;i<18;i++){const q=(t*1.1+i/18)%1,an=t*10+i*1.7,r=12+q*64;g.fillStyle='rgba(255,'+(170+q*60|0)+',90,'+(1-q)+')';g.beginPath();g.arc(f.x+Math.cos(an)*r,f.y-q*150+Math.sin(an)*r*.3,2.4*(1-q)+1,0,7);g.fill();}
  g.strokeStyle='rgba(255,190,110,.18)';g.lineWidth=2;for(const h of hs){if(h.muerto||h.vida<=0||C.salaDe(h.y)!==f.sala)continue;g.beginPath();g.moveTo(h.x,h.y-14);g.quadraticCurveTo((h.x+f.x)/2+(h.y-f.y)*.25,(h.y+f.y)/2-30,f.x,f.y-20);g.stroke();}g.restore();g.restore();},
 col(g,f,d,t){const p=Math.min(1,f.t/f.max),a1=f.a0-p*5.2,cx=d.x,cy=d.y-14,R=96;
  TG(g);for(let i=0;i<14;i++){const q=i/14,a=a1+q*Math.min(p*5.2,2.4),al=(1-q)*.55*(1-Math.max(0,(f.t-f.max+.12)/.12));g.strokeStyle='rgba(255,'+(150+q*60|0)+',60,'+al+')';g.lineWidth=14*(1-q)+2;g.beginPath();g.arc(cx,cy,R*.85,a,a+.12);g.stroke();}g.restore();
  g.save();g.translate(cx,cy);g.rotate(a1);g.lineCap='round';g.lineJoin='round';g.strokeStyle='#2f6b34';g.lineWidth=11;g.beginPath();g.moveTo(10,0);g.quadraticCurveTo(R*.5,-12,R*.92,-2);g.stroke();g.strokeStyle='#4fa857';g.lineWidth=7;g.beginPath();g.moveTo(10,0);g.quadraticCurveTo(R*.5,-12,R*.92,-2);g.stroke();
  g.fillStyle='#e8f0b0';g.strokeStyle='#6a7a2a';g.lineWidth=1.2;g.beginPath();g.moveTo(R*.88,-8);g.lineTo(R*1.08,-2);g.lineTo(R*.88,6);g.closePath();g.fill();g.stroke();g.restore();},
 gar(g,f,d,t){TG(g);for(let i=0;i<3;i++){const q=f.t-i*.16;if(q<0||q>.3)continue;const k=1-q/.3,dist=64+i*8,s=1+i*.12;TS.garra(g,d.x+Math.cos(f.a)*dist,d.y-18+Math.sin(f.a)*dist*.7,f.a+(i%2?-.5:.4),k,s);}g.restore();},
 mor(g,f,d,t){const mx=d.x+Math.cos(f.a)*34,my=d.y-18+Math.sin(f.a)*20,op=f.t<.12?f.t/.12:f.t<.55?1:Math.max(0,1-(f.t-.55)/.2),sn=f.t>.12&&f.t<.5?Math.abs(Math.sin(f.t*18)):0;
  g.save();g.translate(mx,my);g.rotate(f.a);g.globalAlpha=Math.min(1,op*1.4);for(const s of[-1,1]){const o=(10+8*op)*(1-sn*.6);g.fillStyle='#f4ecd0';g.strokeStyle='#6a5a3a';g.lineWidth=1.3;g.beginPath();g.moveTo(0,s*o);for(let i=0;i<4;i++){g.lineTo(8+i*7,s*o*(.9-i*.08));g.lineTo(11+i*7,s*(o*(.9-i*.08)-6));}g.lineTo(34,s*2);g.lineTo(0,s*2);g.closePath();g.fill();g.stroke();}g.restore();
  if(f.t>.12&&f.t<.4){TG(g);K.orbe(g,mx+Math.cos(f.a)*26,my+Math.sin(f.a)*16,22,.6);g.restore();}},
 ala(g,f,d,t){const k=1-Math.max(0,(f.t-.7)/.3);g.save();g.translate(f.x,f.y);g.rotate(f.a);g.globalAlpha=k;TG(g);
  for(let i=0;i<6;i++){g.strokeStyle='rgba(215,240,255,'+(.5-i*.07)+')';g.lineWidth=14-i*2;g.lineCap='round';g.beginPath();g.arc(-i*9,0,60,-1.15,1.15);g.stroke();}
  g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3;g.beginPath();g.arc(0,0,60,-1.15,1.15);g.stroke();g.restore();g.restore();
  g.save();g.translate(f.x,f.y);g.rotate(f.a);g.strokeStyle='rgba(235,247,255,'+.6*k+')';g.lineWidth=1.6;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(-30-Math.abs(i)*8,i*16);g.lineTo(-90-Math.abs(i)*14,i*16);g.stroke();}g.restore();},
 ant(g,f,d,t){const bx=Math.cos(f.a),by=Math.sin(f.a),ox=d.x+bx*24,oy=d.y-18+by*14,ch=Math.min(1,f.t/.65);
  TG(g);if(f.t<=.65){K.plasma(g,ox,oy,4+16*ch,t,1);for(let i=0;i<8;i++){const an=t*8+i*.8,r=36*(1-ch)+8;g.fillStyle='rgba(255,200,100,.7)';g.beginPath();g.arc(ox+Math.cos(an)*r,oy+Math.sin(an)*r*.7,2,0,7);g.fill();}}
  else{const k=Math.min(1,(f.t-.65)/.18)*Math.min(1,(f.max-f.t)/.3),L=340*Math.min(1,(f.t-.65)/.2);g.save();g.translate(ox,oy);g.rotate(f.a);
   for(const[w,c]of[[84,'rgba(210,40,20,'+.35*k+')'],[62,'rgba(255,110,30,'+.5*k+')'],[40,'rgba(255,190,70,'+.7*k+')'],[18,'rgba(255,250,215,'+.95*k+')']]){g.fillStyle=c;g.beginPath();g.moveTo(0,-w*.2);for(let i=0;i<=20;i++){const x=L*i/20,ww=w*(.35+.65*i/20)*.5*(1+Math.sin(t*20+i)*.05);g.lineTo(x,-ww);}for(let i=20;i>=0;i--){const x=L*i/20,ww=w*(.35+.65*i/20)*.5*(1+Math.sin(t*20+i+2)*.05);g.lineTo(x,ww);}g.lineTo(0,w*.2);g.closePath();g.fill();}
   K.orbe(g,0,0,40*k,.9);for(let i=0;i<14;i++){const q=(t*2+i/14)%1;g.fillStyle='rgba(255,230,160,'+(1-q)*k+')';g.beginPath();g.arc(q*L,Math.sin(i*9+t*14)*28*q,3*(1-q)+1,0,7);g.fill();}g.restore();}g.restore();},
 cri(g,f,d,t){const sala=C.sala;
  if(f.t<1.1){const k=f.t/1.1,sw=Math.sin(f.t*(14+k*20))*.18*k;g.save();g.translate(f.x,f.y);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,2,12,4,0,0,7);g.fill();g.rotate(sw);g.beginPath();g.ellipse(0,-12,10,14,0,0,7);g.fillStyle='#f4ecd0';g.fill();g.strokeStyle='#6a5a3a';g.lineWidth=1.6;g.stroke();g.fillStyle='#ff8a2a';for(const[x,y,r]of[[-4,-16,2.4],[3,-9,2],[-2,-6,1.6]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();}
   if(k>.6){g.strokeStyle='#3a2a18';g.lineWidth=1.2;g.beginPath();g.moveTo(-8,-14);g.lineTo(-2,-11);g.lineTo(-5,-6);g.lineTo(1,-3);g.stroke();}g.restore();return;}
  const a=Math.min(1,(f.max-f.t)/.8),bob=Math.sin(t*6)*3,wing=Math.sin(t*22)*.7,fc=(f.tg&&f.tg>0?1:1);g.save();g.globalAlpha=a;g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(f.x,f.y+4,14,5,0,0,7);g.fill();
  g.translate(f.x,f.y-34+bob);for(const s of[-1,1]){g.save();g.rotate(s*(.5+wing));g.fillStyle='#ff9a3a';g.strokeStyle='#8a3a08';g.lineWidth=1.2;g.beginPath();g.moveTo(0,0);g.lineTo(s*20,-12);g.lineTo(s*17,2);g.lineTo(s*9,6);g.closePath();g.fill();g.stroke();g.restore();}
  g.fillStyle='#ff7a22';g.strokeStyle='#8a3a08';g.lineWidth=1.4;g.beginPath();g.ellipse(0,4,9,10,0,0,7);g.fill();g.stroke();g.fillStyle='#ffd88a';g.beginPath();g.ellipse(0,7,5,6,0,0,7);g.fill();
  g.beginPath();g.arc(0,-8,7,0,7);g.fillStyle='#ff7a22';g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(-2.4,-9,1.8,0,7);g.arc(2.4,-9,1.8,0,7);g.fill();g.fillStyle='#000';g.fillRect(-2.9,-9.5,1.2,2);g.fillRect(1.9,-9.5,1.2,2);
  g.fillStyle='#f4ecd0';g.beginPath();g.moveTo(-4,-14);g.lineTo(-6,-20);g.lineTo(-1,-15);g.moveTo(4,-14);g.lineTo(6,-20);g.lineTo(1,-15);g.fill();
  g.strokeStyle='#ff7a22';g.lineWidth=3;g.beginPath();g.moveTo(0,13);g.quadraticCurveTo(8,18,14,12);g.stroke();TG(g);K.orbe(g,0,16,12,.45);g.restore();g.restore();},
 bol(g,f,d,t){const k=f.t/f.max,x=f.x+((f.dx||f.x)-f.x)*k,y=f.y+((f.dy||f.y)-f.y)*k;TG(g);K.orbe(g,x,y,9,.95);K.orbe(g,x-(f.dx-f.x)*.06,y-(f.dy-f.y)*.06,6,.5);g.restore();
  if(f.pum){const q=(f.t-f.max)/.3;}},
 vue(g,f,d,t){TG(g);const a=Math.atan2(f.vy,f.vx);K.orbe(g,d.x,d.y-14,48,.5);for(let i=0;i<6;i++){K.orbe(g,d.x-f.vx*i*20,d.y-14-f.vy*i*16,34-i*4,.4-i*.05);}g.restore();},
 gri(g,f,d,t){f.pts.forEach((p,i)=>{const t0=i*.13+.3;if(f.t>t0-.3&&!p.b){const k=Math.min(1,(f.t-(t0-.3))/.65);g.strokeStyle='rgba(255,120,40,'+(.3+.5*k)+')';g.lineWidth=3;g.lineCap='round';g.beginPath();for(let j=-2;j<=2;j++){const x=p.x+j*9,y=p.y+Math.sin(j*2.3+i)*4;j===-2?g.moveTo(x,y):g.lineTo(x,y);}g.stroke();g.strokeStyle='rgba(20,10,6,.8)';g.lineWidth=1.4;g.stroke();}
  if(p.b&&p.l<.6){const k=p.l/.6,h=150*Math.sin(Math.min(1,p.l/.25)*1.57)*(1-k*.6);TG(g);const gr=g.createLinearGradient(0,p.y-h,0,p.y);gr.addColorStop(0,'rgba(255,230,150,0)');gr.addColorStop(.35,'rgba(255,170,60,'+.8*(1-k)+')');gr.addColorStop(1,'rgba(255,90,20,'+.9*(1-k)+')');g.fillStyle=gr;g.beginPath();g.moveTo(p.x-22*(1-k*.4),p.y);g.quadraticCurveTo(p.x-14,p.y-h*.6,p.x,p.y-h);g.quadraticCurveTo(p.x+14,p.y-h*.6,p.x+22*(1-k*.4),p.y);g.closePath();g.fill();K.orbe(g,p.x,p.y-8,40*(1-k),.7);g.restore();}});}
};

// ===== HUD del modo test (pantalla) =====
TS.icono=function(g,id,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 const I={
  tor(){g.strokeStyle='#ffb050';g.lineWidth=2.4;for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-9+i*6,3+i*3.2,1.8+i*.5,0,0,6.3);g.stroke();}},
  col(){g.strokeStyle='#4fa857';g.lineWidth=5;g.beginPath();g.arc(0,0,9,3.6,.4);g.stroke();g.strokeStyle='#ffb050';g.lineWidth=2;g.beginPath();g.arc(0,0,12,3.6,.4);g.stroke();},
  gar(){g.strokeStyle='#ffd8a0';g.lineWidth=2.6;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*6-5,-10);g.quadraticCurveTo(i*6+2,0,i*6+5,11);g.stroke();}},
  mor(){g.fillStyle='#f4ecd0';g.strokeStyle='#6a5a3a';g.lineWidth=1.2;for(const s of[-1,1]){g.beginPath();g.moveTo(-11,s*2);for(let i=0;i<4;i++){g.lineTo(-8+i*5,s*(9-i));g.lineTo(-6+i*5,s*3);}g.lineTo(11,s*2);g.closePath();g.fill();g.stroke();}},
  ala(){g.strokeStyle='#dff0ff';g.lineWidth=3.2;g.beginPath();g.arc(-5,0,11,-1.1,1.1);g.stroke();g.lineWidth=1.8;g.beginPath();g.arc(1,0,11,-1.1,1.1);g.stroke();g.beginPath();g.moveTo(-11,-3);g.lineTo(-15,-3);g.moveTo(-11,3);g.lineTo(-15,3);g.stroke();},
  ant(){g.fillStyle='#ff8a2a';g.beginPath();g.moveTo(-12,-3);g.lineTo(12,-10);g.lineTo(12,10);g.lineTo(-12,3);g.closePath();g.fill();g.fillStyle='#ffe9a0';g.beginPath();g.moveTo(-12,-1.2);g.lineTo(12,-4);g.lineTo(12,4);g.lineTo(-12,1.2);g.closePath();g.fill();},
  cri(){g.fillStyle='#f4ecd0';g.strokeStyle='#6a5a3a';g.lineWidth=1.4;g.beginPath();g.ellipse(0,1,7,10,0,0,7);g.fill();g.stroke();g.fillStyle='#ff8a2a';g.beginPath();g.arc(-2,-3,1.8,0,7);g.arc(2,3,1.5,0,7);g.fill();},
  vue(){g.fillStyle='#ff9a3a';g.beginPath();g.moveTo(-12,6);g.lineTo(0,-10);g.lineTo(12,6);g.lineTo(0,2);g.closePath();g.fill();g.strokeStyle='#ffe0a0';g.lineWidth=1.8;g.beginPath();g.moveTo(-13,10);g.lineTo(13,10);g.stroke();},
  gri(){g.strokeStyle='#1a0e08';g.lineWidth=3;g.beginPath();g.moveTo(-12,6);g.lineTo(-4,0);g.lineTo(2,5);g.lineTo(12,-2);g.stroke();g.strokeStyle='#ff8a2a';g.lineWidth=1.3;g.stroke();g.fillStyle='#ff8a2a';g.beginPath();g.moveTo(-3,-1);g.quadraticCurveTo(-5,-8,0,-12);g.quadraticCurveTo(5,-8,3,-1);g.fill();}};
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
