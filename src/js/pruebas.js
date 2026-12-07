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

// ===== lista de habilidades (las que el usuario dejó para pulir) =====
TS.hab=[
 {id:'bra',n:'LLUVIA DE BRASAS',cd:8,usar(d){const v=TS.dir(d),s=C.sala,cx=Math.max(s.x+60,Math.min(s.x+s.w-60,d.x+v.x*150)),cy=Math.max(s.y+60,Math.min(s.y+s.h-30,d.y+v.y*105)),em=[];
   for(let k=0;k<7;k++){const an=k*2.4,r=k?18+k*5:0;em.push({t0:.3+k*.1,tx:Math.max(s.x+20,Math.min(s.x+s.w-20,cx+Math.cos(an)*r)),ty:Math.max(s.y+30,Math.min(s.y+s.h-14,cy+Math.sin(an)*r*.7)),ya:false});}
   TS.fx.push({k:'bra',t:0,max:4.2,em,pu:[],fc:Math.abs(v.x)>.2?(v.x>0?1:-1):(d.face||1),sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'gar',n:'GARRAS',cd:2.5,usar(d){TS.fx.push({k:'gar',t:0,max:.8,n:0,m:[],sala:C.salaDe(d.y)});}},
 {id:'ant',n:'ALIENTO ANTIGUO',cd:10,usar(d){const v=TS.dir(d);TS.fx.push({k:'ant',t:0,max:2.75,a:Math.atan2(v.y,v.x),L:340,sala:C.salaDe(d.y)});S.carga&&S.carga();}},
 {id:'mor',n:'MORDIDA',cd:7,usar(d){const v=TS.dir(d);if(Math.abs(v.x)>.2)d.face=v.x>0?1:-1;TS.fx.push({k:'mor',t:0,max:1.3,vx:v.x,vy:v.y,sala:C.salaDe(d.y)});S.ale&&S.ale();}}
];

// ===== entrar / salir =====
TS.entrar=function(){C.guardar();C.modo='test';const E=C.estado;E.salas=2;E.esb=0;E.ord=[];E.tip=[];E.niv=[];E.asc=[];E.lk=[];E.cal=[];E.rit=null;E.cuerpos=[];E.pris=[];E.deco=[];E.oleada=8;E.oro=0;
 C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();TS.fx.length=0;TS.sel=0;TS.cd={};aviso={txt:'MODO TEST',t:2};};
TS.salir=function(){S.cargaFin&&S.cargaFin();dr.pz=-1;dr.furia=0;dr.pecho=0;dr.aleT=0;dr.serio=0;dr.boca=0;dr.esc=1;C.modo='normal';C.cargar();C.recalc();DM.cerrar();C.puertas=[];MAPA=D.mapa(Q);iniciar();TS.fx.length=0;};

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
TS.tick=function(dt,d){if(S.cg&&!K.cargando&&!TS.fx.some(f=>f.k==='ant'&&f.t<.65))S.cargaFin&&S.cargaFin();d.pz=-1;d.furia=0;d.pecho=0;d.aleT=0;d.serio=0;d.boca=0;d.esc=1;if(!TS.activo())return;TS.t+=dt;TS.sac=Math.max(0,TS.sac-dt*1.4);d.vida=d.vidaMax;
 for(const k in TS.cd)TS.cd[k]=Math.max(0,TS.cd[k]-dt);
 const s=C.sala;
 for(const h of hs){if(h.muerto)continue;
  if(h.ard>0){h.ard-=dt;h.dano(TD()*.22*dt,true);}
  if(h.lento>0)h.lento-=dt;
  if(h.alz>0)h.alz=Math.max(0,h.alz-260*dt);
  if(h.miedo>0){h.miedo-=dt;const dx=h.x-d.x,dy=h.y-d.y,l=Math.hypot(dx,dy)||1;h.x+=dx/l*80*dt;h.y+=dy/l*60*dt;h.est='persigue';h.t=-.2;h.face=dx>0?-1:1;}
  if(h.stun>0){h.stun-=dt;const ya=h.y;h.x+=(h.kx||0)*dt;h.y+=(h.ky||0)*dt;const f=Math.pow(.02,dt);h.kx*=f;h.ky*=f;h.x=Math.max(s.x+14,Math.min(s.x+s.w-14,h.x));h.y=Math.max(s.y+24,Math.min(s.y+s.h-12,h.y));C.chocar(h,ya);}}
 for(let i=TS.fx.length-1;i>=0;i--){const f=TS.fx[i];f.t+=dt;TS.paso[f.k](f,dt,d);if(f.t>=f.max)TS.fx.splice(i,1);}};
TS.mueve=(h,x,y)=>{const ya=h.y,s=C.sala;h.x=Math.max(s.x+14,Math.min(s.x+s.w-14,x));h.y=Math.max(s.y+24,Math.min(s.y+s.h-12,y));C.chocar(h,ya);};
TS.largo=(f,x,y,a,max)=>{const s=C.sala;let L=0;while(L<max){const px=x+Math.cos(a)*(L+8),py=y+Math.sin(a)*(L+8)*.8;if(px<s.x+4||px>s.x+s.w-4||py<s.y+16||C.salaDe(py+14)!==f.sala)break;L+=8;}return Math.max(40,L);};
TS.paso={
 // TORNADO: fijo; atrae a todos al centro, los levanta y los hace girar; al terminar los lanza hacia afuera
 // LLUVIA DE BRASAS: el dragón escupe brasas en arco; cada una explota y deja un charco de fuego un rato
 bra(f,dt,d){const t=f.t,K=C.dragon.k;if(t<.9){d.furia=1;d.pecho=Math.min(1,t/.3)*(t>.7?Math.max(0,1-(t-.7)/.2):1);}if(f.fc)d.face=f.fc;
  for(const e of f.em){if(!e.ya&&t>=e.t0+.55){e.ya=true;TS.sacude(.12);S.choque&&S.choque();f.pu.push({x:e.tx,y:e.ty,t:0,life:2.6,b:t});
   for(const h of TS.vivos(d,46,e.tx,e.ty)){const dx=h.x-e.tx,dy=h.y-e.ty,l=Math.hypot(dx,dy)||1;TS.golpe(h,TD()*1.8,{stun:.25,kx:dx/l*190,ky:dy/l*140});}}}
  for(const q of f.pu){q.t+=dt;if(q.t<q.life)for(const h of TS.vivos(d,34,q.x,q.y)){h.dano(TD()*1.1*dt,true);h.lento=Math.max(h.lento||0,.3);}}},
 // GARRAS: tres zarpazos cortos con la pata delantera; cada uno da un pasito
 gar(f,dt,d){const v=TS.dir(d),P=.22,n=Math.min(2,Math.floor(f.t/P)),q=f.t-n*P,s=C.sala;d.pz=Math.min(1,q/P);d.furia=1;
  if(q>.06&&q<.12){d.x=Math.max(s.x+20,Math.min(s.x+s.w-20,d.x+v.x*240*dt));d.y=Math.max(s.y+30,Math.min(s.y+s.h-14,d.y+v.y*180*dt));}
  while(f.n<3&&f.t>=f.n*P+.085){f.n++;S.golpe&&S.golpe();TS.sacude(.1);const cx=d.x+v.x*34,cy=d.y-16+v.y*24;f.m.push({x:cx,y:cy,a:Math.atan2(v.y,v.x),n:f.n,t0:f.t});
   for(const h of TS.vivos(d,62,cx,cy)){const l=Math.hypot(h.x-d.x,h.y-d.y)||1,k=f.n===3;TS.golpe(h,TD()*(k?1.3:.8),{stun:.2,kx:(h.x-d.x)/l*(k?320:160),ky:(h.y-d.y)/l*(k?250:120)});}}},
 // ALIENTO ANTIGUO: el rayo gira despacio hacia donde apuntas (más fácil de controlar)
 ant(f,dt,d){const v=TS.dir(d),want=Math.atan2(v.y,v.x);let da=want-f.a;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;const lim=(f.t<.65?6:1.9)*dt;f.a+=Math.max(-lim,Math.min(lim,da));
  const bx=Math.cos(f.a),by=Math.sin(f.a),ox=d.x+(d.face||1)*28+bx*4,oy=d.y-27+by*4;d.furia=1;d.pecho=f.t<.65?f.t/.65:.55+.15*Math.sin(f.t*20);f.ox=ox;f.oy=oy;f.L=TS.largo(f,ox,oy,f.a,340);
  const TE=2.3;f.ex=ox+bx*f.L;f.ey=oy+by*f.L;f.hh=[];
  if(f.t>=.65&&!f.on){f.on=1;f.hit=new Set();S.cargaFin&&S.cargaFin();S.boom&&S.boom();}
  if(f.on&&f.t<TE){TS.sacude(.22);f.sn=(f.sn||0)-dt;if(f.sn<=0){f.sn=.16;if(S.ctx){S.ruidoFx(.3,1500,500,.4,'bandpass',.7);S.tono(80,55,.25,'sawtooth',.22);}}
   for(const h of TS.vivos(d)){const rx=h.x-ox,ry=h.y-12-oy,along=rx*bx+ry*by,side=-rx*by+ry*bx;if(along>0&&along<f.L&&Math.abs(side)<44){
    f.hh.push([h.x,h.y-18]);h.dano(TD()*3.6*dt,true);h.stun=Math.max(h.stun||0,.12);h.est='persigue';h.t=0;h.kx=bx*300;h.ky=by*230;
    if(!f.hit.has(h)){f.hit.add(h);h.dano(TD()*1.2);h.kx=bx*560;h.ky=by*420;}}}}
  if(!f.bl&&f.t>=TE){f.bl=1;TS.sacude(.55);S.boom&&S.boom();S.choque&&S.choque();
   for(const h of TS.vivos(d,95,f.ex,f.ey-10)){const dx=h.x-f.ex,dy=h.y-f.ey,l=Math.hypot(dx,dy)||1;TS.golpe(h,TD()*3,{stun:.7,kx:dx/l*520+bx*200,ky:dy/l*380+by*150});}}},
 // MORDIDA: el dragón se pone serio (crece, mirada fiera), abre las fauces, avanza y muerde con todo
 mor(f,dt,d){const s=C.sala,t=f.t;
  if(t>.5&&t<.7){d.x=Math.max(s.x+20,Math.min(s.x+s.w-20,d.x+f.vx*400*dt));d.y=Math.max(s.y+30,Math.min(s.y+s.h-14,d.y+f.vy*300*dt));}
  if(t>.3&&t<.9)d.pecho=Math.min(1,(t-.3)/.2)*(t>.7?Math.max(0,1-(t-.7)/.2):1);
  if(!f.hit&&t>=.7){f.hit=1;f.cx=d.x+f.vx*58;f.cy=d.y-16+f.vy*40;f.th=t;TS.sacude(.5);S.choque&&S.choque();
   for(const h of TS.vivos(d,82,f.cx,f.cy)){const l=Math.hypot(h.x-d.x,h.y-d.y)||1;TS.golpe(h,TD()*4.2,{stun:1,kx:(h.x-d.x)/l*380,ky:(h.y-d.y)/l*290});}}}
};

// ===== dibujo (mundo) =====
TS.dibujar=function(g,d,t){if(!TS.activo())return;
 for(const f of TS.fx)TS.pinta[f.k](g,f,d,t);
 for(const h of hs){if(h.muerto)continue; // estados sobre los héroes (baratos: una llama y las estrellitas)
  if(h.ard>0)D.llama(g,h.x,h.y-4-(h.alz||0),.8,t);
  if(h.stun>0){g.strokeStyle='#ffe27a';g.lineWidth=1.6;for(let i=0;i<3;i++){const a=t*7+i*2.1;g.beginPath();g.arc(h.x+Math.cos(a)*10,h.y-52-(h.alz||0)+Math.sin(a)*3,2.4,0,7);g.stroke();}}}};
// Impacto del rayo (pared o final): estrella plana, anillos de choque, escombros y chispas
TS.impacto=function(g,x,y,t,k,pw,ang,wall){g.save();g.translate(x,y);g.lineJoin='round';g.lineCap='round';const c=Math.cos(ang),sn=Math.sin(ang),bk=ang+Math.PI;
 if(!wall){const gl=g.createRadialGradient(0,-4,1,0,-4,34*k+8);gl.addColorStop(0,'rgba(255,230,150,.6)');gl.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gl;g.beginPath();g.arc(0,-4,34*k+8,0,7);g.fill();g.restore();return;}
 // quemadura sobre la pared/suelo (alargada, perpendicular al rayo) y resplandor
 g.save();g.rotate(ang+1.5708);g.fillStyle='rgba(20,10,6,.3)';g.beginPath();g.ellipse(0,2,34*k,9*k,0,0,7);g.fill();
 for(let j=0;j<2;j++){const q=(t*3+j*.5)%1;g.strokeStyle='rgba(255,243,196,'+(1-q)+')';g.lineWidth=3*(1-q)+.6;g.beginPath();g.ellipse(0,-3,(12+q*54)*k,(4+q*13)*k,0,0,7);g.stroke();}g.restore();
 const gl=g.createRadialGradient(0,-6,2,0,-6,44*k);gl.addColorStop(0,'rgba(255,230,150,.7)');gl.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gl;g.beginPath();g.ellipse(0,-6,44*k,32*k,0,0,7);g.fill();
 // lenguas de fuego que salpican hacia atrás en abanico (largo y movimiento distintos cada una)
 const n=13;for(let i=0;i<n;i++){const ba=bk+(i/(n-1)-.5)*2.7+Math.sin(t*3+i)*.1,len=(14+(i%4)*7+7*Math.sin(t*17+i*2.1))*k*pw,w=(4.2+(i%3))*k,cb=Math.cos(ba),sb=Math.sin(ba);
  g.beginPath();g.moveTo(-sb*w,cb*w*.8-5);g.quadraticCurveTo(cb*len*.55-sb*w*1.2,sb*len*.5-5+cb*w,cb*len,sb*len*.8-5);g.quadraticCurveTo(cb*len*.55+sb*w*1.2,sb*len*.5-5-cb*w,sb*w,-cb*w*.8-5);g.closePath();
  g.fillStyle=i%2?'#ffd24a':'#ff8a2a';g.fill();g.strokeStyle='#a8341a';g.lineWidth=1.1;g.stroke();}
 // chispas que salen disparadas con gravedad
 for(let i=0;i<12;i++){const u=(t*2.9+i*.29)%1,ba=bk+(i*.53%2.6-1.3),r0=(8+u*66)*k,r1=(8+Math.max(0,u-.12)*66)*k,gy=u*u*16*k;g.strokeStyle='rgba(255,'+(190+i%3*20)+',74,'+(1-u)+')';g.lineWidth=2*(1-u*.5);g.beginPath();g.moveTo(Math.cos(ba)*r1,Math.sin(ba)*r1*.8-6+gy*.8);g.lineTo(Math.cos(ba)*r0,Math.sin(ba)*r0*.8-6+gy);g.stroke();}
 // escombros arrancados
 for(let i=0;i<8;i++){const u=(t*2.2+i*.37)%1,an=bk+(i*.9%2.4-1.2),dd=u*(42+i%3*10)*k,hh=Math.sin(u*Math.PI)*(22+i%2*10)*k;g.save();g.translate(Math.cos(an)*dd,Math.sin(an)*dd*.5-hh);g.rotate(u*9+i);g.globalAlpha=1-u*.7;g.fillStyle='#7a6a60';g.strokeStyle='#1e1612';g.lineWidth=1;g.fillRect(-2.6,-2,5.2,4);g.strokeRect(-2.6,-2,5.2,4);g.restore();}
 // núcleo irregular que late
 g.beginPath();for(let i=0;i<=16;i++){const an=i/16*6.283,rr=(11+3.5*Math.sin(t*28+i*2.3)+2*Math.sin(an*3+t*9))*k*pw;i?g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr*.8-6):g.moveTo(Math.cos(an)*rr,Math.sin(an)*rr*.8-6);}
 g.closePath();g.fillStyle='#ffe9a0';g.strokeStyle='#ff8a2a';g.lineWidth=2;g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.ellipse(0,-6,5.5*k*pw,4.4*k*pw,0,0,7);g.fill();
 g.restore();};
TS.pinta={
 bra(g,f,d,t){const K=C.dragon.k,mx=d.x+(f.fc||1)*17*K*.9,my=d.y-24*K*.9;g.save();g.lineJoin='round';g.lineCap='round';
  // marcas rojas donde va a caer cada brasa
  for(const e of f.em){if(e.ya)continue;const u=Math.max(0,(f.t-e.t0)/.55),a=Math.min(1,f.t/.3)*.9;g.strokeStyle='rgba(200,40,20,'+a+')';g.lineWidth=2;g.fillStyle='rgba(255,90,40,'+(.16+.12*u)+')';g.beginPath();g.ellipse(e.tx,e.ty,17+4*Math.sin(t*10),9+2*Math.sin(t*10),0,0,7);g.fill();g.stroke();}
  // charcos de fuego (planos, con contorno)
  for(const q of f.pu){const fa=Math.min(1,q.t/.15)*Math.min(1,(q.life-q.t)/.6);if(fa<=0)continue;const R=(24+2.5*Math.sin(t*6+q.x))*fa;g.save();g.translate(q.x,q.y);
   g.fillStyle='#e0501c';g.strokeStyle='#6e1a0a';g.lineWidth=1.8;g.beginPath();for(let i=0;i<=14;i++){const an=i/14*6.283,r=R*(1+.12*Math.sin(an*3+q.x)),x=Math.cos(an)*r,y=Math.sin(an)*r*.55;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();g.fill();g.stroke();
   g.fillStyle='#ff9a2e';g.beginPath();g.ellipse(-2,-1,R*.66,R*.34,0,0,7);g.fill();g.fillStyle='#ffd966';g.beginPath();g.ellipse(-4,-2,R*.3,R*.15,0,0,7);g.fill();
   for(const[ox,oy,k]of[[-R*.45,2,.9],[R*.35,4,1],[0,-3,1.15]])D.llama(g,ox,oy+3,k*fa,t+ox);g.restore();}
  // brasas en vuelo
  for(const e of f.em){const u=(f.t-e.t0)/.55;if(u<0||u>1)continue;const pos=w=>({x:mx+(e.tx-mx)*w,y:my+(e.ty-my)*w-110*Math.sin(w*Math.PI)*(1-.2*w)});const P=pos(u);
   g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(mx+(e.tx-mx)*u,d.y+(e.ty-d.y)*u,8-3*Math.sin(u*Math.PI),3.5,0,0,7);g.fill();
   for(let k=3;k>=1;k--){const Q=pos(Math.max(0,u-k*.05));g.fillStyle=k===1?'#ff8a2a':k===2?'#ee5a1c':'#c8401a';g.beginPath();g.arc(Q.x,Q.y,7-k*1.5,0,7);g.fill();}
   g.fillStyle='#ff8a2a';g.strokeStyle='#8a1d0c';g.lineWidth=1.8;g.beginPath();g.arc(P.x,P.y,8,0,7);g.fill();g.stroke();g.fillStyle='#ffd966';g.beginPath();g.arc(P.x-1.5,P.y-1.5,4.8,0,7);g.fill();g.fillStyle='#fff3c4';g.beginPath();g.arc(P.x-2.6,P.y-2.8,1.9,0,7);g.fill();}
  // explosión plana al caer
  for(const q of f.pu){const k=q.t/.35;if(k>=1)continue;g.save();g.translate(q.x,q.y-6);g.globalAlpha=1-k*.6;const r=14+k*30;g.beginPath();for(let i=0;i<16;i++){const an=i/16*6.283,rr=i%2?r*.55:r;i?g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr*.7):g.moveTo(Math.cos(an)*rr,Math.sin(an)*rr*.7);}g.closePath();g.fillStyle='#fff3c4';g.strokeStyle='#ff8a2a';g.lineWidth=2.4*(1-k)+1;g.fill();g.stroke();g.restore();}
  g.restore();},
 gar(g,f,d,t){for(const m of f.m){const q=f.t-m.t0;if(q>.3)continue;const p=Math.min(1,q/.06),fa=q<.1?1:1-(q-.1)/.2,big=m.n===3?1.25:1;
   g.save();g.translate(m.x,m.y);g.rotate(m.a+[.55,-.55,0][m.n-1]);g.lineCap='round';
   if(q<.12){g.fillStyle='rgba(255,255,255,'+(.2*(1-q/.12))+')';g.beginPath();g.ellipse(-2,0,13*big,28*big,0,-1.45,1.45);g.ellipse(-9,0,8*big,24*big,0,1.45,-1.45,true);g.fill();}
   for(let j=-1;j<=1;j++){const N=10,pts=[];for(let i=0;i<=N;i++){const u=p*i/N,sn=Math.sin(u*Math.PI);pts.push([j*6.5+5*sn,(-1+2*u)*24*big,1.9*big*Math.pow(Math.max(0,Math.sin(u/Math.max(p,.01)*Math.PI*.5+(u>0?.0:0))*sn),.6)*(j?.85:1.1)]);}
    g.globalAlpha=fa*.35;g.strokeStyle='#ff7a3a';g.lineWidth=4;g.beginPath();pts.forEach((q2,i)=>i?g.lineTo(q2[0],q2[1]):g.moveTo(q2[0],q2[1]));g.stroke();
    g.globalAlpha=fa;g.beginPath();for(const q2 of pts)g.lineTo(q2[0]-q2[2],q2[1]);for(let i=N;i>=0;i--)g.lineTo(pts[i][0]+pts[i][2],pts[i][1]);g.closePath();g.fillStyle='#fffaf0';g.fill();g.strokeStyle='#a8141a';g.lineWidth=.8;g.stroke();
    if(q<.1){const e=pts[N];g.strokeStyle='#ffd27a';g.lineWidth=1;for(let k=0;k<3;k++){const an=k*2.1+q*40;g.beginPath();g.moveTo(e[0],e[1]);g.lineTo(e[0]+Math.cos(an)*4,e[1]+Math.sin(an)*4);g.stroke();}}}
   g.restore();}},
 ant(g,f,d,t){const ox=f.ox===undefined?d.x:f.ox,oy=f.oy===undefined?d.y-18:f.oy,ch=Math.min(1,f.t/.65);g.save();
  if(f.t<=.65){ // carga: marca de puntería y esfera pequeña
   g.setLineDash([6,8]);g.strokeStyle='rgba(255,170,90,.55)';g.lineWidth=2;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.cos(f.a)*f.L,oy+Math.sin(f.a)*f.L);g.stroke();g.setLineDash([]);
   g.fillStyle='#ffb04a';g.strokeStyle='#fff3c0';g.lineWidth=1.6;g.beginPath();g.arc(ox,oy,3+9*ch,0,7);g.fill();g.stroke();for(let i=0;i<6;i++){const an=i*1.047+t*5,r=30*(1-ch)+10;g.strokeStyle='rgba(255,210,120,.7)';g.lineWidth=1.4;g.beginPath();g.moveTo(ox+Math.cos(an)*r,oy+Math.sin(an)*r*.7);g.lineTo(ox+Math.cos(an)*(r-8),oy+Math.sin(an)*(r-8)*.7);g.stroke();}}
  else{const k=Math.max(0,Math.min(1,(f.t-.65)/.15)*Math.min(1,(2.3-f.t)/.3)),L=f.L*Math.min(1,(f.t-.65)/.18),N=30;g.translate(ox,oy);g.rotate(f.a);g.globalAlpha=k;
   const wall=f.L<328,hw0=i=>(14+i/N*34)*(1+Math.sin(t*18+i*.9)*.05);
   const hw=i=>{let w=hw0(i);if(wall){const m=Math.max(0,(i-(N-5))/5);w*=1+(.3+.06*Math.sin(t*22))*m*m;}else{const m=Math.max(0,(i-(N-8))/8);w*=Math.sqrt(Math.max(0,1-m*m*m));}return w;};
   const shape=(sc)=>{for(let i=0;i<=N;i++)g.lineTo(L*i/N,-hw(i)*sc);if(wall){const cl=hw(N)*sc*.42,hh=hw(N)*sc;for(let j=1;j<8;j++){const an=-1.5708+3.1416*j/8;g.lineTo(L+cl*Math.cos(an)*(1+.1*Math.sin(t*25+j)),hh*Math.sin(an));}}for(let i=N;i>=0;i--)g.lineTo(L*i/N,hw(i)*sc);};
   const poly=(sc,col)=>{g.fillStyle=col;g.beginPath();shape(sc);g.closePath();g.fill();};
   poly(1,'rgba(176,34,18,.8)');poly(.78,'rgba(246,106,26,.92)');poly(.52,'rgba(255,190,64,.95)');poly(.26,'rgba(255,246,208,1)');
   g.lineCap='round';for(const[ph,col,wd]of[[0,'rgba(255,232,150,.9)',2],[3.14,'rgba(255,232,150,.9)',2],[1.57,'rgba(120,20,10,.55)',1.6],[4.71,'rgba(120,20,10,.55)',1.6]]){g.strokeStyle=col;g.lineWidth=wd;g.beginPath();for(let i=0;i<=N;i++){const x=L*i/N,y=Math.sin(i*.55-t*16+ph)*hw(i)*.58;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
   g.setLineDash([16,22]);g.lineDashOffset=-t*420;g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3.2;g.beginPath();g.moveTo(8,0);g.lineTo(L,0);g.stroke();g.setLineDash([]);
   g.strokeStyle='rgba(60,10,6,.55)';g.lineWidth=1.3;g.beginPath();shape(1);g.closePath();g.stroke();
   for(let i=1;i<=3;i++){g.strokeStyle='rgba(255,230,160,'+(.8-i*.2)+')';g.lineWidth=2.4;g.beginPath();g.arc(2,0,8+i*7,-1.2,1.2);g.stroke();}}
  g.restore();
  if(f.on&&f.t<2.3&&f.ex!==undefined){const ap=Math.min(1,(f.t-.65)/.12)*Math.min(1,(2.3-f.t)/.25);TS.impacto(g,f.ex,f.ey,t,(f.L<328?1.25:.45)*ap,1,f.a,f.L<328);}
  if(f.hh)for(const h of f.hh){g.save();g.translate(h[0],h[1]);g.beginPath();const R=8+3*Math.sin(t*40+h[0]);for(let i=0;i<10;i++){const an=i/10*6.283+t*5,rr=i%2?R*.5:R;i?g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr):g.moveTo(Math.cos(an)*rr,Math.sin(an)*rr);}g.closePath();g.fillStyle='#fff3c4';g.strokeStyle='#ff8a2a';g.lineWidth=1.6;g.fill();g.stroke();g.restore();}
  if(f.bl){const q=(f.t-2.3)/.45;if(q<1){TS.impacto(g,f.ex,f.ey,t,1.6*(1-q*.5),1.3,f.a,true);}}},
 mor(g,f,d,t){const v={x:f.vx,y:f.vy},a=Math.atan2(v.y,v.x),T=f.t,K=C.dragon.k,fa=T<.3?T/.3:T>1?Math.max(0,1-(T-1)/.3):1,L=(x,y,w)=>x+(y-x)*w;
  if(fa<=0)return;
  let r,lift;
  if(T<.3){r=-10;lift=26;}else if(T<.5){const u=(T-.3)/.2;r=L(-10,-34,u);lift=L(26,30,u);}else if(T<.7){const u=Math.pow((T-.5)/.2,2.2);r=L(-34,58,u);lift=L(30,12,u);}else{r=58+(T-.7)*18;lift=12;}
  const hx=d.x+v.x*r*1.1,hy=d.y-4-lift+v.y*r*.75,ax=d.x-v.x*18,ay=d.y-6,open=T<.3?0:T<.5?(T-.3)/.2:T<.7?1:Math.max(0,1-(T-.7)/.07);
  const OR='#ff8a2a',OR2='#e2401c',DK='#7a1a0c',CR='#fff1c9',CRD='#b98d4a',w2=Math.sin(t*5);
  g.save();g.lineJoin='round';g.lineCap='round';g.globalAlpha=fa*.9;
  // armadura de energía alrededor del dragón: cúpula plana con lengüetas de fuego redondeadas
  {const al=Math.min(1,T/.35);g.save();g.translate(d.x,d.y-12*K);g.scale(K*.95,K*.95);g.globalAlpha=fa*al*.55;
   g.beginPath();g.moveTo(-31,17);g.quadraticCurveTo(-42,-14,-20,-33);g.quadraticCurveTo(0,-43,20,-33);g.quadraticCurveTo(42,-14,31,17);g.quadraticCurveTo(0,23,-31,17);g.closePath();
   g.fillStyle='rgba(255,120,40,.3)';g.fill();g.strokeStyle=DK;g.lineWidth=2;g.stroke();
   g.strokeStyle='rgba(255,236,170,.8)';g.lineWidth=2.2;g.beginPath();g.moveTo(-26,-14);g.quadraticCurveTo(-24,-28,-8,-34);g.stroke();
   for(let i=0;i<5;i++){const x=-22+i*11,h=7+2.5*Math.sin(t*9+i*1.7),y0=-33+Math.abs(x)*.28;g.beginPath();g.moveTo(x-4,y0+3);g.quadraticCurveTo(x-3,y0-h*.5,x+Math.sin(t*7+i)*1.5,y0-h);g.quadraticCurveTo(x+3,y0-h*.5,x+4,y0+3);g.closePath();g.fillStyle=OR;g.fill();g.strokeStyle=DK;g.lineWidth=1.2;g.stroke();}
   g.restore();}
  // cuello: tira gruesa y redondeada de energía
  {g.save();g.globalAlpha=fa*.42;const nk=Math.max(.1,Math.min(1,T/.3)),N=16,pts=[];for(let i=0;i<=N;i++){const q=i/N,u=1-q,cx=ax+(hx-ax)*.5,cy=Math.min(ay,hy)-30;pts.push([u*u*ax+2*u*q*cx+q*q*hx,u*u*ay+2*u*q*cy+q*q*hy+Math.sin(q*5+t*4)*2*(1-q)]);}
   const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));};
   path();g.strokeStyle=DK;g.lineWidth=17*nk;g.stroke();path();g.strokeStyle=OR2;g.lineWidth=13*nk;g.stroke();path();g.strokeStyle=OR;g.lineWidth=8*nk;g.stroke();
   g.save();g.translate(-2,-3);path();g.strokeStyle='rgba(255,236,170,.75)';g.lineWidth=2.6*nk;g.stroke();g.restore();
   for(let i=3;i<N-1;i+=3){const p=pts[i],n=pts[i+1],an=Math.atan2(n[1]-p[1],n[0]-p[0])-1.57;g.beginPath();g.moveTo(p[0]-Math.cos(an)*3.5,p[1]-Math.sin(an)*3.5);g.lineTo(p[0]+Math.cos(an)*12*nk,p[1]+Math.sin(an)*12*nk);g.lineTo(p[0]+Math.cos(an)*0+Math.cos(an+1.57)*5,p[1]+Math.sin(an+1.57)*5);g.closePath();g.fillStyle=CR;g.fill();g.strokeStyle=CRD;g.lineWidth=1;g.stroke();}g.restore();}
  // CABEZA: dragón de película (hocico largo, frente con cresta, cuernos hacia atrás, aletas de oreja, mandíbula pesada y colmillos)
  g.translate(hx,hy);g.rotate(a);if(Math.cos(a)<0)g.scale(1,-1);const S0=1.25*Math.min(1,.3+T*2.4);g.scale(S0,S0);g.globalAlpha=fa*.5;
  {const ag=g.createRadialGradient(20,-8,6,20,-8,100);ag.addColorStop(0,'rgba(255,140,50,.45)');ag.addColorStop(1,'rgba(255,100,30,0)');g.fillStyle=ag;g.beginPath();g.ellipse(20,-8,100,76,0,0,7);g.fill();}
  const gr=g.createLinearGradient(-26,-36,62,12);gr.addColorStop(0,'#ffa23c');gr.addColorStop(.55,'#ee5420');gr.addColorStop(1,'#b82b12');
  const ol=(w)=>{g.strokeStyle=DK;g.lineWidth=w||2;g.stroke();g.strokeStyle='rgba(255,238,175,.85)';g.lineWidth=(w||2)*.36;g.stroke();},HC='#ffd990',HD='#b98d4a',W1=Math.sin(t*5)*4,W2=Math.sin(t*4+1.3)*4;
  // aletas de oreja (como las de un dragón nocturno) con espinas
  for(let k=0;k<2;k++){g.beginPath();g.moveTo(-14,-24+k*13);g.quadraticCurveTo(-40,-46+k*28+W1,-70-k*10,-30+k*30+W2);g.quadraticCurveTo(-46,-20+k*28,-14,-8+k*13);g.closePath();g.fillStyle=k?'#d9481a':'#ff8a2a';g.fill();ol(1.8);
   g.strokeStyle='rgba(255,224,150,.85)';g.lineWidth=1.6;for(let j=0;j<3;j++){const u=.28+j*.26;g.beginPath();g.moveTo(-16,-20+k*11+j);g.quadraticCurveTo(-16-54*u,-30+k*26+W1*u,-16-(48+k*10)*u-8,-27+k*27+(j-1)*5+W2*u);g.stroke();}}
  // cuernos: dos largos hacia atrás, uno pequeño sobre el ojo
  for(const[x0,y0,cx,cy,ex,ey]of[[-14,-28,-34,-60,-56,-62],[2,-33,-14,-68,-30,-80]]){g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,ex,ey);g.quadraticCurveTo(cx+10,cy+16,x0+16,y0+3);g.closePath();g.fillStyle=HC;g.fill();ol(1.8);g.strokeStyle=HD;g.lineWidth=1.2;g.stroke();}
  g.beginPath();g.moveTo(20,-31);g.quadraticCurveTo(30,-46,44,-47);g.quadraticCurveTo(38,-37,36,-26);g.closePath();g.fillStyle=HC;g.fill();ol(1.6);
  // mandíbula inferior pesada con púas en la barbilla
  g.save();g.translate(-8,6);g.rotate(open*.56);g.beginPath();g.moveTo(-14,-3);g.quadraticCurveTo(-20,16,2,19);g.lineTo(44,16);g.quadraticCurveTo(66,13,74,-1);g.lineTo(4,0);g.closePath();g.fillStyle='#cf3c16';g.fill();ol(2.2);
  g.fillStyle=HC;for(const x of[18,34,50]){g.beginPath();g.moveTo(x-5,17);g.lineTo(x+1,28+W1*.2);g.lineTo(x+5,16);g.closePath();g.fill();g.strokeStyle=HD;g.lineWidth=1.2;g.stroke();}
  g.fillStyle='#a31e22';g.beginPath();g.ellipse(34,-2,22,3.4,0,Math.PI,0);g.fill();
  for(const[x,L3,w]of[[70,13,5.5],[55,10,5],[42,7,4],[30,6,3.5],[18,5,3.2],[8,4,3]]){g.fillStyle='#fff6df';g.beginPath();g.moveTo(x-w,.8);g.quadraticCurveTo(x-w*.6,-L3*.55,x+.5,-L3);g.quadraticCurveTo(x+w*.5,-L3*.5,x+w,.6);g.closePath();g.fill();g.strokeStyle=HD;g.lineWidth=1.1;g.stroke();}
  g.restore();
  // interior de la boca con brasas
  if(open>.08){g.beginPath();g.moveTo(-2,6);g.lineTo(72,3);g.lineTo(68+open*12,4+open*31);g.quadraticCurveTo(26,4+open*36,-4,6+open*9);g.closePath();g.fillStyle='#3a0806';g.fill();g.fillStyle='rgba(255,122,42,.55)';g.beginPath();g.ellipse(34,10+open*10,20*open+4,5+open*7,0,0,7);g.fill();}
  // cráneo y hocico
  g.beginPath();g.moveTo(-28,-2);g.bezierCurveTo(-30,-24,-14,-36,2,-35);g.bezierCurveTo(12,-34,16,-32,22,-29);g.bezierCurveTo(32,-25,40,-22,52,-21);g.bezierCurveTo(66,-20,76,-17,78,-9);g.bezierCurveTo(78,-2,74,3,66,4);g.lineTo(-2,8);g.bezierCurveTo(-18,8,-28,4,-28,-2);g.closePath();
  g.fillStyle=gr;g.fill();ol(2.4);
  g.fillStyle='rgba(255,236,170,.5)';g.beginPath();g.ellipse(-8,-27,13,4.5,-.3,0,7);g.fill();g.beginPath();g.ellipse(50,-17,15,2.6,-.06,0,7);g.fill();
  g.fillStyle='rgba(110,22,8,.3)';g.beginPath();g.ellipse(34,3,34,3.4,0,0,7);g.fill();
  // espinas sobre el hocico y escamas
  for(const x of[36,48,60]){g.beginPath();g.moveTo(x-4,-22+(x-36)*.08);g.lineTo(x,-30+(x-36)*.1);g.lineTo(x+4,-21+(x-36)*.08);g.closePath();g.fillStyle=HC;g.fill();g.strokeStyle=HD;g.lineWidth=1.1;g.stroke();}
  g.strokeStyle='rgba(110,22,8,.5)';g.lineWidth=1.2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(40+i*8,-10);g.quadraticCurveTo(44+i*8,-7,48+i*8,-10);g.stroke();}
  // placa de la mejilla
  g.beginPath();g.moveTo(-24,-3);g.quadraticCurveTo(-8,-15,10,-8);g.quadraticCurveTo(4,6,-24,7);g.closePath();g.fillStyle='#d9481a';g.fill();ol(1.8);g.strokeStyle='rgba(255,224,150,.7)';g.lineWidth=1.3;g.beginPath();g.moveTo(-18,0);g.quadraticCurveTo(-6,-6,4,-3);g.stroke();
  // colmillos superiores
  for(const[x,L3,w]of[[68,18,6.5],[50,13,6],[34,8,4.2],[22,6,3.6],[12,5,3.2]]){g.fillStyle='#fff6df';g.beginPath();g.moveTo(x-w,5);g.quadraticCurveTo(x-w*.6,5+L3*.55,x+1,5+L3);g.quadraticCurveTo(x+w*.5,5+L3*.5,x+w,4.6);g.closePath();g.fill();g.strokeStyle=HD;g.lineWidth=1.3;g.stroke();}
  // nariz con humo de brasas
  g.fillStyle=DK;g.beginPath();g.ellipse(72,-12,3.2,2.2,.35,0,7);g.fill();
  g.fillStyle='rgba(255,170,60,.8)';g.beginPath();g.moveTo(75,-14);g.quadraticCurveTo(80+W1,-20,82+W2,-26);g.quadraticCurveTo(76,-20,73,-13);g.closePath();g.fill();
  // ojo de reptil, brillante y rasgado, bajo una ceja marcada
  g.fillStyle='#fff2a0';g.strokeStyle=DK;g.lineWidth=1.8;g.beginPath();g.moveTo(8,-12);g.quadraticCurveTo(22,-26,40,-14);g.quadraticCurveTo(22,-8,8,-12);g.closePath();g.fill();g.stroke();
  g.fillStyle='#e0420c';g.beginPath();g.ellipse(26,-15,3.4,5,0,0,7);g.fill();g.fillStyle='#220504';g.beginPath();g.ellipse(26,-15,1.3,5,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(22.5,-17,1.4,0,7);g.fill();
  g.beginPath();g.moveTo(4,-31);g.quadraticCurveTo(24,-34,46,-12);g.lineTo(42,-9);g.quadraticCurveTo(24,-22,4,-20);g.closePath();g.fillStyle='#c23812';g.fill();ol(1.9);
  // bigotes largos de energía que cuelgan y ondean bajo la mandíbula
  for(const s2 of[0,1]){const x0=70,y0=-6+s2*3;g.beginPath();g.moveTo(x0,y0);for(let i=1;i<=14;i++){const q=i/14;g.lineTo(x0-q*(95+s2*30)+Math.sin(t*5+q*6+s2*2)*5*q,y0+q*q*(34+s2*16)+q*12+Math.sin(t*4+q*5)*4*q);}
   g.strokeStyle='rgba(120,26,10,.8)';g.lineWidth=4.2;g.stroke();g.strokeStyle='rgba(255,226,150,.95)';g.lineWidth=2;g.stroke();}
  g.restore();
  // impacto plano de la mordida
  if(f.th){const q=(T-f.th)/.45;if(q<1){g.save();g.translate(f.cx,f.cy);g.globalAlpha=1-q;const R2=16+q*34;g.beginPath();for(let i=0;i<20;i++){const an=i/20*6.283,rr=i%2?R2*.55:R2;i?g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr*.7):g.moveTo(Math.cos(an)*rr,Math.sin(an)*rr*.7);}g.closePath();g.fillStyle='#fff3c4';g.strokeStyle=OR;g.lineWidth=3*(1-q)+1;g.fill();g.stroke();g.restore();}}}
};

// ===== HUD del modo test (pantalla) =====
TS.icono=function(g,id,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 const I={
  bra(){g.fillStyle='#ffb13a';g.strokeStyle='#fff3c4';g.lineWidth=1.6;for(const[x,y,r]of[[-6,-4,3.6],[2,-8,3.2],[7,0,3.6],[-1,5,3.2]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();}g.strokeStyle='#ff7a2a';g.lineWidth=2;g.beginPath();g.moveTo(-12,-2);g.lineTo(-9,-4);g.moveTo(-3,-11);g.lineTo(0,-9);g.stroke();},
  gar(){g.strokeStyle='#ffd8a0';g.lineWidth=2.6;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*6-5,-10);g.quadraticCurveTo(i*6+2,0,i*6+5,11);g.stroke();}},
  ant(){g.fillStyle='#ff8a2a';g.beginPath();g.moveTo(-12,-3);g.lineTo(12,-10);g.lineTo(12,10);g.lineTo(-12,3);g.closePath();g.fill();g.fillStyle='#ffe9a0';g.beginPath();g.moveTo(-12,-1.2);g.lineTo(12,-4);g.lineTo(12,4);g.lineTo(-12,1.2);g.closePath();g.fill();},
  mor(){g.fillStyle='#fffaf0';g.strokeStyle='#ffb050';g.lineWidth=1.6;for(const s of[-1,1]){g.beginPath();g.moveTo(-11,s*3);g.quadraticCurveTo(0,s*12,11,s*3);g.stroke();for(let i=0;i<4;i++){const x=-7.5+i*5;g.beginPath();g.moveTo(x-2,s*(4+2));g.lineTo(x,s*1);g.lineTo(x+2,s*(4+2));g.closePath();g.fill();}}},
  esp_(){g.strokeStyle='#8feaff';g.lineWidth=2;g.beginPath();g.ellipse(0,-5,7,6,0,0,7);g.stroke();g.beginPath();g.moveTo(-9,3);g.lineTo(-12,10);g.moveTo(9,3);g.lineTo(12,10);g.moveTo(-5,6);g.lineTo(5,6);g.stroke();g.fillStyle='#fff';g.fillRect(-4,-7,2.4,2.4);g.fillRect(2,-7,2.4,2.4);}};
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
