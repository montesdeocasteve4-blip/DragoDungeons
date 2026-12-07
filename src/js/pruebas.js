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
 {id:'mor',n:'MORDIDA',cd:7,usar(d){const v=TS.dir(d);if(Math.abs(v.x)>.2)d.face=v.x>0?1:-1;TS.fx.push({k:'mor',t:0,max:1.2,vx:v.x,vy:v.y,sala:C.salaDe(d.y)});S.carga&&S.carga();}}
];

// ===== entrar / salir =====
TS.entrar=function(){C.guardar();C.modo='test';const E=C.estado;E.salas=2;E.esb=0;E.ord=[];E.tip=[];E.niv=[];E.asc=[];E.lk=[];E.cal=[];E.rit=null;E.cuerpos=[];E.pris=[];E.deco=[];E.oleada=8;E.oro=0;
 C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();TS.fx.length=0;TS.sel=0;TS.cd={};aviso={txt:'MODO TEST',t:2};};
TS.salir=function(){dr.pz=-1;dr.furia=0;dr.pecho=0;dr.aleT=0;dr.serio=0;dr.boca=0;dr.esc=1;C.modo='normal';C.cargar();C.recalc();DM.cerrar();C.puertas=[];MAPA=D.mapa(Q);iniciar();TS.fx.length=0;};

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
TS.tick=function(dt,d){d.pz=-1;d.furia=0;d.pecho=0;d.aleT=0;d.serio=0;d.boca=0;d.esc=1;if(!TS.activo())return;TS.t+=dt;TS.sac=Math.max(0,TS.sac-dt*1.4);d.vida=d.vidaMax;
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
 // MORDIDA: el dragón se pone serio (crece, mirada fiera), abre las fauces, avanza y muerde con todo
 mor(f,dt,d){const s=C.sala,t=f.t,on=Math.min(1,t/.3)*(t>.95?Math.max(0,1-(t-.95)/.25):1);d.serio=on;d.esc=1+.22*on;
  d.boca=t<.35?0:t<.6?(t-.35)/.25:t<.66?1-(t-.6)/.06:0;
  if(t>.4&&t<.64){d.x=Math.max(s.x+20,Math.min(s.x+s.w-20,d.x+f.vx*430*dt));d.y=Math.max(s.y+30,Math.min(s.y+s.h-14,d.y+f.vy*330*dt));}
  if(!f.hit&&t>=.64){f.hit=1;f.cx=d.x+f.vx*40;f.cy=d.y-16+f.vy*28;f.mx=d.x+(d.face||1)*18*C.dragon.k*(d.esc||1)+f.vx*22;f.my=d.y-17*C.dragon.k*(d.esc||1)+f.vy*14;f.th=t;TS.sacude(.45);S.choque&&S.choque();
   for(const h of TS.vivos(d,70,f.cx,f.cy)){const l=Math.hypot(h.x-d.x,h.y-d.y)||1;TS.golpe(h,TD()*4.2,{stun:1,kx:(h.x-d.x)/l*380,ky:(h.y-d.y)/l*290});}}}
};

// ===== dibujo (mundo) =====
TS.dibujar=function(g,d,t){if(!TS.activo())return;
 for(const f of TS.fx)TS.pinta[f.k](g,f,d,t);
 for(const h of hs){if(h.muerto)continue; // estados sobre los héroes (baratos: una llama y las estrellitas)
  if(h.ard>0)D.llama(g,h.x,h.y-4-(h.alz||0),.8,t);
  if(h.stun>0){g.strokeStyle='#ffe27a';g.lineWidth=1.6;for(let i=0;i<3;i++){const a=t*7+i*2.1;g.beginPath();g.arc(h.x+Math.cos(a)*10,h.y-52-(h.alz||0)+Math.sin(a)*3,2.4,0,7);g.stroke();}}}};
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
  // embudo (contorno oscuro como el resto del juego)
  const H=82*form*(1-col),G=Math.max(.01,form*(1-col*.6));
  const puf=fr=>{for(let i=0;i<11;i++){const an=t*4.2+i*.571,f2=Math.sin(an)>0;if(f2!==fr)continue;const r=(20+(i%3)*7)*G+8*pre,x=Math.cos(an)*r,y=Math.sin(an)*r*.42-2,z=(4.5+(i%2)*2.2)*(.4+.6*G);
   g.fillStyle=f2?'#c9bca8':'#9d907d';g.strokeStyle='#4a3f35';g.lineWidth=1.2;g.beginPath();g.arc(x,y,z,0,7);g.fill();g.stroke();}};
  puf(false);
  if(H>4){const N=16,P=[];for(let i=0;i<=N;i++){const q=i/N;P.push([Math.sin(t*2.6+q*2.4)*5*(1-q)+Math.sin(t*1.4)*3*q,-q*H,(4+30*Math.pow(q,1.35))*G]);}
   const at=q=>{const k=Math.min(N-1,Math.floor(q*N)),u=q*N-k,A=P[k],B=P[k+1];return[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u];};
   const gr=g.createLinearGradient(-36,0,36,0);gr.addColorStop(0,'#8796a0');gr.addColorStop(.35,'#e9eff3');gr.addColorStop(.7,'#b9c6ce');gr.addColorStop(1,'#73838d');
   g.beginPath();for(const p of P)g.lineTo(p[0]-p[2],p[1]);const T=P[N];g.ellipse(T[0],T[1],T[2],T[2]*.28,0,Math.PI,0,false);for(let i=N;i>=0;i--)g.lineTo(P[i][0]+P[i][2],P[i][1]);g.closePath();g.fillStyle=gr;g.fill();
   // franjas que suben girando
   g.save();g.clip();for(let k=0;k<7;k++){const q0=((t*1.3+k/7)%1)*.95;const A=at(q0),B=at(Math.min(1,q0+.1));g.beginPath();g.moveTo(A[0]-A[2],A[1]);g.quadraticCurveTo((A[0]+B[0])/2,(A[1]+B[1])/2+B[2]*.32,B[0]+B[2],B[1]);
    g.strokeStyle=k%2?'rgba(255,255,255,.85)':'rgba(70,88,100,.45)';g.lineWidth=k%2?1.8:1.4;g.stroke();}g.restore();
   g.beginPath();for(const p of P)g.lineTo(p[0]-p[2],p[1]);g.ellipse(T[0],T[1],T[2],T[2]*.28,0,Math.PI,0,false);for(let i=N;i>=0;i--)g.lineTo(P[i][0]+P[i][2],P[i][1]);g.closePath();g.strokeStyle='#2f3d46';g.lineWidth=1.6;g.stroke();
   // boca de arriba
   g.fillStyle='#f4f8fa';g.beginPath();g.ellipse(T[0],T[1],T[2],T[2]*.28,0,0,7);g.fill();g.stroke();g.strokeStyle='rgba(90,110,122,.7)';g.lineWidth=1.2;g.beginPath();g.ellipse(T[0],T[1],T[2]*.6,T[2]*.16,0,t*8,t*8+3.6);g.stroke();
   // piedritas girando alrededor
   for(let i=0;i<5;i++){const q=.2+i*.15,A=at(q),an=t*(6+i)+i*1.3,x=A[0]+Math.cos(an)*(A[2]+6),y=A[1]+Math.sin(an)*(A[2]+6)*.28;if(Math.sin(an)<0)continue;g.save();g.translate(x,y);g.rotate(an*2);g.fillStyle='#7a6a60';g.strokeStyle='#1e1612';g.lineWidth=1;g.fillRect(-2.5,-1.8,5,3.6);g.strokeRect(-2.5,-1.8,5,3.6);g.restore();}}
  puf(true);
  if(col>0){const r=30+col*100;g.strokeStyle='rgba(230,225,215,'+(1-col)+')';g.lineWidth=4*(1-col)+1;g.beginPath();g.ellipse(0,0,r,r*Y,0,0,7);g.stroke();}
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
  else{const k=Math.min(1,(f.t-.65)/.15)*Math.min(1,(f.max-f.t)/.3),L=f.L*Math.min(1,(f.t-.65)/.18),N=30;g.translate(ox,oy);g.rotate(f.a);g.globalAlpha=k;
   const hw=i=>(14+i/N*34)*(1+Math.sin(t*18+i*.9)*.05);
   const poly=(sc,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<=N;i++)g.lineTo(L*i/N,-hw(i)*sc);for(let i=N;i>=0;i--)g.lineTo(L*i/N,hw(i)*sc);g.closePath();g.fill();};
   poly(1,'rgba(176,34,18,.8)');poly(.78,'rgba(246,106,26,.92)');poly(.52,'rgba(255,190,64,.95)');poly(.26,'rgba(255,246,208,1)');
   g.lineCap='round';for(const[ph,col,wd]of[[0,'rgba(255,232,150,.9)',2],[3.14,'rgba(255,232,150,.9)',2],[1.57,'rgba(120,20,10,.55)',1.6],[4.71,'rgba(120,20,10,.55)',1.6]]){g.strokeStyle=col;g.lineWidth=wd;g.beginPath();for(let i=0;i<=N;i++){const x=L*i/N,y=Math.sin(i*.55-t*16+ph)*hw(i)*.58;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
   g.setLineDash([16,22]);g.lineDashOffset=-t*420;g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3.2;g.beginPath();g.moveTo(8,0);g.lineTo(L,0);g.stroke();g.setLineDash([]);
   g.strokeStyle='rgba(60,10,6,.55)';g.lineWidth=1.3;g.beginPath();for(let i=0;i<=N;i++)g.lineTo(L*i/N,-hw(i));for(let i=N;i>=0;i--)g.lineTo(L*i/N,hw(i));g.closePath();g.stroke();
   for(let i=1;i<=3;i++){g.strokeStyle='rgba(255,230,160,'+(.8-i*.2)+')';g.lineWidth=2.4;g.beginPath();g.arc(2,0,8+i*7,-1.2,1.2);g.stroke();}}
  g.restore();},
 mor(g,f,d,t){const v={x:f.vx,y:f.vy},a=Math.atan2(v.y,v.x),K=C.dragon.k*(d.esc||1),fc=d.face||1;
  if(f.t>.38&&f.t<.8){const on=Math.min(1,(f.t-.38)/.08)*(f.t>.68?Math.max(0,1-(f.t-.68)/.12):1),op=f.t<.6?Math.min(1,(f.t-.38)/.2):f.t<.66?1-(f.t-.6)/.06:0,cx=d.x+fc*18*K+v.x*16,cy=d.y-17*K+v.y*10;
   g.save();g.translate(cx,cy);g.rotate(a);g.globalAlpha=on;g.lineJoin='round';
   for(const s2 of[-1,1]){const o=s2*(3+op*17);g.save();g.translate(0,o);g.rotate(s2*-.25*op);
    g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(10,s2*7,30,s2*1);g.lineTo(30,s2*5);g.quadraticCurveTo(10,s2*12,-6,s2*6);g.closePath();g.fillStyle='#7a1d1d';g.fill();g.strokeStyle='#3a0e0e';g.lineWidth=1.2;g.stroke();
    g.fillStyle='#fffaf0';g.strokeStyle='#3a1a14';g.lineWidth=1;for(let i=0;i<5;i++){const x=-1+i*6.5,yb=s2*(1.5+Math.sin((i+.5)/5*Math.PI)*4.5),L=i===0?8:5.5;g.beginPath();g.moveTo(x-2.4,yb);g.lineTo(x+.5,yb-s2*L);g.lineTo(x+2.4,yb);g.closePath();g.fill();g.stroke();}
    g.restore();}
   g.restore();}
  if(f.th){const q=(f.t-f.th)/.5;if(q<1){g.save();g.translate(f.mx,f.my);g.rotate(a);g.globalAlpha=1-q;
   g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3*(1-q)+1;g.beginPath();g.ellipse(0,0,16+q*34,10+q*20,0,0,7);g.stroke();
   g.fillStyle='#a8141a';for(const s2 of[-1,1])for(let i=0;i<6;i++){const x=-18+i*7.2;g.beginPath();g.ellipse(x,s2*7,1.6,2.6,0,0,7);g.fill();}
   g.restore();}}}
};

// ===== HUD del modo test (pantalla) =====
TS.icono=function(g,id,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 const I={
  tor(){g.strokeStyle='#ffb050';g.lineWidth=2.4;for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-9+i*6,3+i*3.2,1.8+i*.5,0,0,6.3);g.stroke();}},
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
