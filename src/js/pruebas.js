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
 {id:'tor',n:'TORNADO',cd:9,usar(d){const v=TS.dir(d),s=C.sala;TS.fx.push({k:'tor',x:Math.max(s.x+70,Math.min(s.x+s.w-70,d.x+v.x*150)),y:Math.max(s.y+70,Math.min(s.y+s.h-40,d.y+v.y*110)),t:0,max:5.6,sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'gar',n:'GARRAS',cd:2.5,usar(d){TS.fx.push({k:'gar',t:0,max:.8,n:0,m:[],sala:C.salaDe(d.y)});}},
 {id:'ant',n:'ALIENTO ANTIGUO',cd:10,usar(d){const v=TS.dir(d);TS.fx.push({k:'ant',t:0,max:2.3,a:Math.atan2(v.y,v.x),L:340,sala:C.salaDe(d.y)});S.carga&&S.carga();}},
 {id:'esp',n:'ESPÍRITU DRAGÓN',cd:12,usar(d){TS.fx.push({k:'esp',t:0,max:2.1,sala:C.salaDe(d.y)});S.carga&&S.carga();}}
];

// ===== entrar / salir =====
TS.entrar=function(){C.guardar();C.modo='test';const E=C.estado;E.salas=2;E.esb=0;E.ord=[];E.tip=[];E.niv=[];E.asc=[];E.lk=[];E.cal=[];E.rit=null;E.cuerpos=[];E.pris=[];E.deco=[];E.oleada=8;E.oro=0;
 C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();TS.fx.length=0;TS.sel=0;TS.cd={};aviso={txt:'MODO TEST',t:2};};
TS.salir=function(){dr.pz=-1;dr.furia=0;dr.pecho=0;dr.aleT=0;C.modo='normal';C.cargar();C.recalc();DM.cerrar();C.puertas=[];MAPA=D.mapa(Q);iniciar();TS.fx.length=0;};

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
TS.tick=function(dt,d){d.pz=-1;d.furia=0;d.pecho=0;d.aleT=0;if(!TS.activo())return;TS.t+=dt;TS.sac=Math.max(0,TS.sac-dt*1.4);d.vida=d.vidaMax;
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
 tor(f,dt,d){const F0=.55,E=f.max-.6,on=f.t>F0&&f.t<E,fin=f.t<E&&f.t+dt>=E,R=Math.min(1,Math.max(0,(f.t-F0)/.7));
  if(f.t<.65)d.aleT=Math.max(.001,f.t/.65); // el dragón bate las alas para invocarlo
  if(on||fin)for(const h of TS.vivos(d,170,f.x,f.y)){const dx=f.x-h.x,dy=f.y-h.y,l=Math.hypot(dx,dy);
   if(fin){if(l<110){const q=l||1;TS.golpe(h,TD()*2,{stun:1,kx:-dx/q*680,ky:-dy/q*520});}continue;}
   h.stun=Math.max(h.stun||0,.15);h.kx=h.ky=0;h.est='persigue';h.t=0;
   if(l>40){const sp=Math.min(l-30,200)*dt*R;TS.mueve(h,h.x+dx/l*sp,h.y+dy/l*sp);}
   else{const an=Math.atan2(h.y-f.y,h.x-f.x)+7*dt,r=Math.max(5,l-20*dt);TS.mueve(h,f.x+Math.cos(an)*r,f.y+Math.sin(an)*r*.7);}
   h.alz=Math.max(h.alz||0,Math.max(0,1-l/90)*R*22);
   if(l<60*R+8)TS.golpe(h,TD()*1.3*dt,{cont:true});}
  if(fin){TS.sacude(.3);S.boom&&S.boom();}},
 // GARRAS: tres zarpazos cortos con la pata delantera; cada uno da un pasito
 gar(f,dt,d){const v=TS.dir(d),P=.22,n=Math.min(2,Math.floor(f.t/P)),q=f.t-n*P,s=C.sala;d.pz=Math.min(1,q/P);d.furia=1;
  if(q>.06&&q<.12){d.x=Math.max(s.x+20,Math.min(s.x+s.w-20,d.x+v.x*240*dt));d.y=Math.max(s.y+30,Math.min(s.y+s.h-14,d.y+v.y*180*dt));}
  while(f.n<3&&f.t>=f.n*P+.085){f.n++;S.golpe&&S.golpe();TS.sacude(.1);const cx=d.x+v.x*34,cy=d.y-16+v.y*24;f.m.push({x:cx,y:cy,a:Math.atan2(v.y,v.x),n:f.n,t0:f.t});
   for(const h of TS.vivos(d,62,cx,cy)){const l=Math.hypot(h.x-d.x,h.y-d.y)||1,k=f.n===3;TS.golpe(h,TD()*(k?1.3:.8),{stun:.2,kx:(h.x-d.x)/l*(k?320:160),ky:(h.y-d.y)/l*(k?250:120)});}}},
 // ALIENTO ANTIGUO: el rayo gira despacio hacia donde apuntas (más fácil de controlar)
 ant(f,dt,d){const v=TS.dir(d),want=Math.atan2(v.y,v.x);let da=want-f.a;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;const lim=(f.t<.65?6:1.9)*dt;f.a+=Math.max(-lim,Math.min(lim,da));
  const bx=Math.cos(f.a),by=Math.sin(f.a),ox=d.x+(d.face||1)*28+bx*4,oy=d.y-27+by*4;d.furia=1;d.pecho=f.t<.65?f.t/.65:.55+.15*Math.sin(f.t*20);f.ox=ox;f.oy=oy;f.L=TS.largo(f,ox,oy,f.a,340);
  if(f.t>.65){TS.sacude(.12);for(const h of TS.vivos(d)){const rx=h.x-ox,ry=h.y-12-oy,along=rx*bx+ry*by,side=-rx*by+ry*bx;if(along>0&&along<f.L&&Math.abs(side)<44){h.dano(TD()*2.4*dt,true);}}}},
 // ESPÍRITU DRAGÓN: se envuelve en una armadura de fuego y se lanza solo contra el héroe más cercano (daño en área)
 esp(f,dt,d){const T=1.38,s=C.sala;d.furia=1;if(f.t<1)d.pecho=f.t;
  if(!f.obj&&f.t>=1){f.obj=1;const v=TS.vivos(d,240,d.x,d.y-12).sort((a,b)=>Math.hypot(a.x-d.x,a.y-d.y)-Math.hypot(b.x-d.x,b.y-d.y))[0];let tx,ty;
   if(v){const dx=v.x-d.x,dy=v.y-d.y,l=Math.hypot(dx,dy)||1;tx=v.x-dx/l*Math.min(24,l);ty=v.y-dy/l*Math.min(18,l);}else{const u=TS.dir(d);tx=d.x+u.x*110;ty=d.y+u.y*80;}
   f.tx=Math.max(s.x+22,Math.min(s.x+s.w-22,tx));f.ty=Math.max(s.y+34,Math.min(s.y+s.h-14,ty));f.sx=d.x;f.sy=d.y;f.tr=[];if(Math.abs(f.tx-f.sx)>2)f.fc=f.tx>f.sx?1:-1;S.ale&&S.ale();}
  if(f.obj&&!f.boom){const q=Math.min(1,(f.t-1)/(T-1)),e=q*q;d.x=f.sx+(f.tx-f.sx)*e;d.y=f.sy+(f.ty-f.sy)*e;if(f.fc)d.face=f.fc;f.tr.push({x:d.x,y:d.y,fc:d.face||1});if(f.tr.length>4)f.tr.shift();}
  if(!f.boom&&f.t>=T){f.boom=1;f.tr=null;TS.sacude(.55);S.boom&&S.boom();
   for(const h of TS.vivos(d,95,f.tx,f.ty-12)){const dx=h.x-f.tx,dy=h.y-f.ty,l=Math.hypot(dx,dy)||1;TS.golpe(h,TD()*3.2,{stun:.9,ard:2,kx:dx/l*420,ky:dy/l*320});}}}
};

// ===== dibujo (mundo) =====
TS.dibujar=function(g,d,t){if(!TS.activo())return;
 for(const f of TS.fx)TS.pinta[f.k](g,f,d,t);
 for(const h of hs){if(h.muerto)continue; // estados sobre los héroes (baratos: una llama y las estrellitas)
  if(h.ard>0)D.llama(g,h.x,h.y-4-(h.alz||0),.8,t);
  if(h.stun>0){g.strokeStyle='#ffe27a';g.lineWidth=1.6;for(let i=0;i<3;i++){const a=t*7+i*2.1;g.beginPath();g.arc(h.x+Math.cos(a)*10,h.y-52-(h.alz||0)+Math.sin(a)*3,2.4,0,7);g.stroke();}}}};
// Armadura de fuego que envuelve al dragón (tipo susano: capas translúcidas con estrías, bordes que arden). Sin cabeza propia.
// s0 anillo de fuego, s1 costillas, s2 placas. Unidades del dibujo del dragón (mira a +x).
TS.armadura=function(g,x,y,fc,t,s0,s1,s2,al,sc){if(al<=0)return;const K=C.dragon.k*.85*(sc||1);g.save();g.translate(x,y+4);g.scale(fc*K,K);g.globalAlpha=al;g.lineJoin='round';g.lineCap='round';
 const sh=()=>{g.beginPath();g.moveTo(-30,13);g.quadraticCurveTo(-40,-12,-22,-34);g.quadraticCurveTo(-4,-48,16,-38);g.quadraticCurveTo(31,-30,33,-12);g.quadraticCurveTo(35,4,26,14);g.quadraticCurveTo(0,19,-30,13);g.closePath();};

 if(s0>0){g.fillStyle='rgba(255,90,20,'+(.35*s0)+')';g.beginPath();g.ellipse(0,13,26*s0+4,8*s0+1.5,0,0,7);g.fill();
  for(let i=0;i<10;i++){const an=i*.628+t*1.5,px=Math.cos(an)*24*s0,py=13+Math.sin(an)*7.5*s0,h=(5+3*Math.sin(t*11+i*1.7))*s0;g.fillStyle='rgba(255,'+(110+40*(i%3))+',30,.7)';g.beginPath();g.moveTo(px-2.2,py);g.quadraticCurveTo(px-1,py-h*.6,px+Math.sin(t*8+i)*1.2,py-h);g.quadraticCurveTo(px+1,py-h*.6,px+2.2,py);g.fill();}}
 if(s1>0){g.strokeStyle='rgba(255,165,70,'+(.85*s1)+')';g.lineWidth=1.5;g.beginPath();g.moveTo(-26,10);g.quadraticCurveTo(-34,-24,4,-38);g.stroke();
  for(let i=0;i<5;i++){const u=.2+i*.17,a=1-u,bx=a*a*-26+2*a*u*-34+u*u*4,by=a*a*10+2*a*u*-24+u*u*-38,ex=22+i*1.5,ey=-26+i*9;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx+30*s1,by-8,bx+(ex-bx)*s1,by+(ey-by)*s1);g.stroke();}}
 if(s2>0){g.fillStyle='rgba(255,80,20,'+(.22*s2)+')';sh();g.fill();
  g.save();sh();g.clip();g.strokeStyle='rgba(255,190,110,'+(.15*s2)+')';g.lineWidth=.6;g.beginPath();for(let i=-70;i<50;i+=3.2){g.moveTo(i,-50);g.lineTo(i+28,20);}g.stroke();
   for(const k of[.82,.64]){g.save();g.translate(0,-12);g.scale(k,k);g.translate(0,12);sh();g.restore();g.strokeStyle='rgba(255,150,60,'+(.45*s2)+')';g.lineWidth=1.1;g.stroke();}g.restore();
  for(const[bx,by,an,i]of[[-35,-8,-2.75,0],[-30,-24,-2.35,1],[-19,-37,-2,2],[-4,-45,-1.7,3],[11,-43,-1.35,4]]){const L=(9+2*Math.sin(t*7+i))*s2,c=Math.cos(an),sn=Math.sin(an);g.beginPath();g.moveTo(bx-sn*3,by+c*3);g.lineTo(bx+c*L,by+sn*L);g.lineTo(bx+sn*3,by-c*3);g.closePath();g.fillStyle='rgba(255,120,35,'+(.5*s2)+')';g.fill();g.strokeStyle='rgba(255,220,140,'+(.7*s2)+')';g.lineWidth=.7;g.stroke();}
  for(let i=0;i<3;i++){g.beginPath();g.ellipse(20-i*2,-26+i*5,12-i*1.5,6-i,-.35,Math.PI,0);g.closePath();g.fillStyle='rgba(255,110,30,'+(.4*s2)+')';g.fill();g.strokeStyle='rgba(255,215,130,'+(.8*s2)+')';g.lineWidth=.9;g.stroke();}
  g.beginPath();g.moveTo(22,-8);g.lineTo(30,-2);g.lineTo(34,8);g.lineTo(28,10);g.lineTo(20,2);g.closePath();g.fillStyle='rgba(255,100,25,'+(.45*s2)+')';g.fill();g.strokeStyle='rgba(255,215,130,'+(.8*s2)+')';g.lineWidth=.9;g.stroke();
  for(let i=0;i<3;i++){const cx=29+i*2.6;g.beginPath();g.moveTo(cx,9);g.quadraticCurveTo(cx+4,11,cx+5,17);g.quadraticCurveTo(cx+1.5,13,cx-1.2,10);g.closePath();g.fillStyle='rgba(255,226,160,'+(.9*s2)+')';g.fill();}
  for(const[px,py,an,i]of[[-37,0,3.1,0],[-37,-14,-2.7,1],[-28,-29,-2.3,2],[-13,-42,-1.9,3],[4,-45,-1.6,4],[20,-38,-1.1,5],[30,-26,-.7,6],[34,-10,-.2,7],[33,4,.3,8]]){const L=(4+3*Math.sin(t*10+i*1.3))*s2,c=Math.cos(an),sn=Math.sin(an),w=Math.sin(t*13+i)*1.5;
   g.beginPath();g.moveTo(px-sn*2.4,py+c*2.4);g.quadraticCurveTo(px+c*L*.6-sn*w,py+sn*L*.6+c*w,px+c*L,py+sn*L);g.quadraticCurveTo(px+c*L*.6+sn*w,py+sn*L*.6-c*w,px+sn*2.4,py-c*2.4);g.closePath();g.fillStyle='rgba(255,150,40,'+(.55*s2)+')';g.fill();}}
 g.globalCompositeOperation='source-over';
 if(s2>0){sh();g.strokeStyle='rgba(150,25,8,'+(.5*s2)+')';g.lineWidth=2.6;g.stroke();g.strokeStyle='rgba(255,195,95,'+(.95*s2)+')';g.lineWidth=1;g.stroke();}
 g.restore();};
TS.pinta={
 tor(g,f,d,t){const F0=.55,F1=1.25,E=f.max-.6,form=Math.max(0,Math.min(1,(f.t-F0)/(F1-F0))),col=f.t>E?Math.min(1,(f.t-E)/.6):0,R=64*form*(1-col*.9),Y=.6,K=R/64;g.save();g.lineCap='round';g.lineJoin='round';
  // ráfagas de viento que salen de las alas hacia el punto
  if(f.t<F1){const sx=d.x,sy=d.y-30,mx=(sx+f.x)/2,my=(sy+f.y)/2,nx=-(f.y-sy),ny=f.x-sx,nl=Math.hypot(nx,ny)||1,fa=Math.min(1,(F1-f.t)/.4);
   for(let i=0;i<4;i++){if(f.t<i*.09)continue;const q=Math.min(1.25,(f.t-i*.09)*2.2),b=(i%2?1:-1)*(18+i*6),cxp=mx+nx/nl*b,cyp=my+ny/nl*b;g.beginPath();
    for(let k=0;k<=10;k++){const u=Math.max(0,q-.35)+Math.min(q,.35)*k/10;if(u>1)break;const a=1-u;g.lineTo(a*a*sx+2*a*u*cxp+u*u*f.x,a*a*sy+2*a*u*cyp+u*u*f.y);}
    g.strokeStyle='rgba(235,245,255,'+(.55*fa)+')';g.lineWidth=2.2;g.stroke();}}
  g.translate(f.x,f.y);
  // polvo que empieza a girar antes de que nazca
  const pre=Math.min(1,f.t/F0)*(1-col);
  const sg=g.createRadialGradient(0,0,4,0,0,R+22);sg.addColorStop(0,'rgba(10,8,6,.55)');sg.addColorStop(1,'rgba(10,8,6,0)');g.fillStyle=sg;g.save();g.scale(1,Y);g.beginPath();g.arc(0,0,R+22,0,7);g.fill();g.restore();
  g.setLineDash([5,9]);g.lineDashOffset=-t*90;g.strokeStyle='rgba(200,185,160,'+(.5*pre)+')';g.lineWidth=1.6;g.beginPath();g.ellipse(0,0,R+10+(1-form)*18,(R+10+(1-form)*18)*Y,0,0,7);g.stroke();g.setLineDash([]);
  // brazos en espiral (vistos desde arriba)
  if(R>3){for(let b=0;b<5;b++){const a0=t*6.5+b*1.2566,N=16,P=[];for(let i=0;i<=N;i++){const q=i/N,an=a0+q*3.6,r=R*Math.pow(1-q,1.1),w=(9*(1-q)+1.2)*K;P.push([Math.cos(an),Math.sin(an),r,w]);}
    for(const[m,col2]of[[1.6,'rgba(110,100,92,.45)'],[1,'rgba(205,210,215,.75)']]){g.fillStyle=col2;g.beginPath();for(const p of P)g.lineTo(p[0]*(p[2]+p[3]*m),p[1]*(p[2]+p[3]*m)*Y);for(let i=N;i>=0;i--){const p=P[i];g.lineTo(p[0]*(p[2]-p[3]*m*.6),p[1]*(p[2]-p[3]*m*.6)*Y);}g.closePath();g.fill();}
    g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.2;g.beginPath();for(const p of P)g.lineTo(p[0]*p[2],p[1]*p[2]*Y);g.stroke();}}
  // motas de polvo que entran en espiral (con estela)
  for(let i=0;i<22;i++){const k=(t*.55+i*.618)%1,rr=(R+20*pre)*(1-k)+4,an=i*2.4+k*9+t*2,an2=an-.35,a=Math.min(1,k*4)*(1-k)*pre;
   g.strokeStyle='rgba(205,185,150,'+a+')';g.lineWidth=1.8*(1-k*.5);g.beginPath();g.moveTo(Math.cos(an2)*(rr+5),Math.sin(an2)*(rr+5)*Y);g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr*Y);g.stroke();}
  // piedritas arrastradas
  for(let i=0;i<7;i++){const an=t*(5+i%3)+i*.9,rr=R*(.3+.6*((i*.37+t*.25)%1));if(rr<4)continue;g.save();g.translate(Math.cos(an)*rr,Math.sin(an)*rr*Y-5*Math.abs(Math.sin(t*3+i)));g.rotate(an*2);g.fillStyle='#7a6a60';g.strokeStyle='#1e1612';g.lineWidth=1;g.fillRect(-3,-2,6,4);g.strokeRect(-3,-2,6,4);g.restore();}
  // ojo del remolino
  if(R>3){g.fillStyle='rgba(8,8,14,.8)';g.beginPath();g.ellipse(0,0,7*K,4.5*K,0,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1;g.beginPath();g.ellipse(0,0,4*K,2.5*K,0,t*9,t*9+3.5);g.stroke();}
  // estallido al deshacerse
  if(col>0){const r=30+col*110;g.strokeStyle='rgba(230,225,215,'+(1-col)+')';g.lineWidth=4*(1-col)+1;g.beginPath();g.ellipse(0,0,r,r*Y,0,0,7);g.stroke();}
  g.restore();},
 // marcas de garra: tres cortes finos, afilados en las puntas, que se trazan en el aire delante del dragón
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
  else{const k=Math.min(1,(f.t-.65)/.15)*Math.min(1,(f.max-f.t)/.3),L=f.L*Math.min(1,(f.t-.65)/.18),N=30;g.translate(ox,oy);g.rotate(f.a);g.globalAlpha=k;
   const hw=i=>(14+i/N*34)*(1+Math.sin(t*18+i*.9)*.05);
   const poly=(sc,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<=N;i++)g.lineTo(L*i/N,-hw(i)*sc);for(let i=N;i>=0;i--)g.lineTo(L*i/N,hw(i)*sc);g.closePath();g.fill();};
   poly(1,'rgba(176,34,18,.8)');poly(.78,'rgba(246,106,26,.92)');poly(.52,'rgba(255,190,64,.95)');poly(.26,'rgba(255,246,208,1)');
   g.lineCap='round';for(const[ph,col,wd]of[[0,'rgba(255,232,150,.9)',2],[3.14,'rgba(255,232,150,.9)',2],[1.57,'rgba(120,20,10,.55)',1.6],[4.71,'rgba(120,20,10,.55)',1.6]]){g.strokeStyle=col;g.lineWidth=wd;g.beginPath();for(let i=0;i<=N;i++){const x=L*i/N,y=Math.sin(i*.55-t*16+ph)*hw(i)*.58;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
   g.setLineDash([16,22]);g.lineDashOffset=-t*420;g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3.2;g.beginPath();g.moveTo(8,0);g.lineTo(L,0);g.stroke();g.setLineDash([]);
   g.strokeStyle='rgba(60,10,6,.55)';g.lineWidth=1.3;g.beginPath();for(let i=0;i<=N;i++)g.lineTo(L*i/N,-hw(i));for(let i=N;i>=0;i--)g.lineTo(L*i/N,hw(i));g.closePath();g.stroke();
   for(let i=1;i<=3;i++){g.strokeStyle='rgba(255,230,160,'+(.8-i*.2)+')';g.lineWidth=2.4;g.beginPath();g.arc(2,0,8+i*7,-1.2,1.2);g.stroke();}}
  g.restore();},
 esp(g,f,d,t){const T=1.38,K=C.dragon.k,s0=Math.min(1,f.t/.3),s1=Math.max(0,Math.min(1,(f.t-.3)/.35)),s2=Math.max(0,Math.min(1,(f.t-.6)/.4)),out=f.t>T?Math.min(1,(f.t-T)/.7):0;
  if(f.tr)f.tr.forEach((p,i)=>TS.armadura(g,p.x,p.y-13*K,p.fc,t,0,0,1,.1+.07*i,1));
  if(out<1)TS.armadura(g,d.x,d.y-13*K,d.face||1,t,s0*(1-out),s1,s2,1-out,1+out*.18);
  if(f.boom){const q=Math.min(1,(f.t-T)/.72);g.save();g.translate(f.tx,f.ty);
   for(let i=0;i<7;i++){const an=i*.9+.3;g.beginPath();g.moveTo(0,0);for(let k=1;k<=4;k++){const r=k*16*(.4+.6*Math.min(1,q*3)),w=Math.sin(i*7+k*3)*.25;g.lineTo(Math.cos(an+w)*r,Math.sin(an+w)*r*.6);}
    g.strokeStyle='rgba(25,10,5,'+(.8*(1-q))+')';g.lineWidth=2.6;g.stroke();g.strokeStyle='rgba(255,150,50,'+(1-q)+')';g.lineWidth=1;g.stroke();}
   g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,110,30,'+(.45*(1-q))+')';g.beginPath();g.ellipse(0,0,95*q+10,57*q+6,0,0,7);g.fill();
   g.strokeStyle='rgba(255,210,120,'+(1-q)+')';g.lineWidth=5*(1-q)+1;g.beginPath();g.ellipse(0,0,100*q+12,60*q+7,0,0,7);g.stroke();g.globalCompositeOperation='source-over';
   if(q<.8)for(let i=0;i<6;i++){const an=i*1.047+.5,r=30+q*40;D.llama(g,Math.cos(an)*r,Math.sin(an)*r*.6,1.1*(1-q),t+i);}
   g.restore();}}
};

// ===== HUD del modo test (pantalla) =====
TS.icono=function(g,id,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 const I={
  tor(){g.strokeStyle='#ffb050';g.lineWidth=2.4;for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-9+i*6,3+i*3.2,1.8+i*.5,0,0,6.3);g.stroke();}},
  gar(){g.strokeStyle='#ffd8a0';g.lineWidth=2.6;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*6-5,-10);g.quadraticCurveTo(i*6+2,0,i*6+5,11);g.stroke();}},
  ant(){g.fillStyle='#ff8a2a';g.beginPath();g.moveTo(-12,-3);g.lineTo(12,-10);g.lineTo(12,10);g.lineTo(-12,3);g.closePath();g.fill();g.fillStyle='#ffe9a0';g.beginPath();g.moveTo(-12,-1.2);g.lineTo(12,-4);g.lineTo(12,4);g.lineTo(-12,1.2);g.closePath();g.fill();},
  esp(){g.strokeStyle='#8feaff';g.lineWidth=2;g.beginPath();g.ellipse(0,-5,7,6,0,0,7);g.stroke();g.beginPath();g.moveTo(-9,3);g.lineTo(-12,10);g.moveTo(9,3);g.lineTo(12,10);g.moveTo(-5,6);g.lineTo(5,6);g.stroke();g.fillStyle='#fff';g.fillRect(-4,-7,2.4,2.4);g.fillRect(2,-7,2.4,2.4);}};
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
