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
 {id:'tor',n:'TORNADO',cd:9,usar(d){const v=TS.dir(d),s=C.sala;TS.fx.push({k:'tor',x:Math.max(s.x+60,Math.min(s.x+s.w-60,d.x+v.x*150)),y:Math.max(s.y+60,d.y+v.y*110),t:0,max:5,sala:C.salaDe(d.y)});S.ale&&S.ale();}},
 {id:'gar',n:'GARRAS',cd:2.5,usar(d){const v=TS.dir(d);TS.fx.push({k:'gar',a:Math.atan2(v.y,v.x),t:0,max:.9,n:0,sala:C.salaDe(d.y)});}},
 {id:'ant',n:'ALIENTO ANTIGUO',cd:10,usar(d){const v=TS.dir(d);TS.fx.push({k:'ant',t:0,max:2.3,a:Math.atan2(v.y,v.x),L:340,sala:C.salaDe(d.y)});S.carga&&S.carga();}},
 {id:'esp',n:'ESPÍRITU DRAGÓN',cd:16,usar(d){{const v=TS.dir(d);TS.fx.push({k:'esp',t:0,max:8,nx:.6,lado:1,ar:[],vx:v.x,vy:v.y,hit:new Set(),sala:C.salaDe(d.y)});}S.boom&&S.boom();TS.sacude(.3);}}
];

// ===== entrar / salir =====
TS.entrar=function(){C.guardar();C.modo='test';const E=C.estado;E.salas=2;E.esb=0;E.ord=[];E.tip=[];E.niv=[];E.asc=[];E.lk=[];E.cal=[];E.rit=null;E.cuerpos=[];E.pris=[];E.deco=[];E.oleada=8;E.oro=0;
 C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();TS.fx.length=0;TS.sel=0;TS.cd={};aviso={txt:'MODO TEST',t:2};};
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
  if(h.alz>0)h.alz=Math.max(0,h.alz-260*dt);
  if(h.miedo>0){h.miedo-=dt;const dx=h.x-d.x,dy=h.y-d.y,l=Math.hypot(dx,dy)||1;h.x+=dx/l*80*dt;h.y+=dy/l*60*dt;h.est='persigue';h.t=-.2;h.face=dx>0?-1:1;}
  if(h.stun>0){h.stun-=dt;const ya=h.y;h.x+=(h.kx||0)*dt;h.y+=(h.ky||0)*dt;const f=Math.pow(.02,dt);h.kx*=f;h.ky*=f;h.x=Math.max(s.x+14,Math.min(s.x+s.w-14,h.x));h.y=Math.max(s.y+24,Math.min(s.y+s.h-12,h.y));C.chocar(h,ya);}}
 for(let i=TS.fx.length-1;i>=0;i--){const f=TS.fx[i];f.t+=dt;TS.paso[f.k](f,dt,d);if(f.t>=f.max)TS.fx.splice(i,1);}};
TS.mueve=(h,x,y)=>{const ya=h.y,s=C.sala;h.x=Math.max(s.x+14,Math.min(s.x+s.w-14,x));h.y=Math.max(s.y+24,Math.min(s.y+s.h-12,y));C.chocar(h,ya);};
TS.largo=(f,x,y,a,max)=>{const s=C.sala;let L=0;while(L<max){const px=x+Math.cos(a)*(L+8),py=y+Math.sin(a)*(L+8)*.8;if(px<s.x+4||px>s.x+s.w-4||py<s.y+16||C.salaDe(py+14)!==f.sala)break;L+=8;}return Math.max(40,L);};
TS.paso={
 // TORNADO: fijo; atrae a todos al centro, los levanta y los hace girar; al terminar los lanza hacia afuera
 tor(f,dt,d){const fin=f.t+dt>=f.max;for(const h of TS.vivos(d,170,f.x,f.y)){const dx=f.x-h.x,dy=f.y-h.y,l=Math.hypot(dx,dy);h.stun=Math.max(h.stun||0,.15);h.kx=h.ky=0;h.est='persigue';h.t=0;
   if(l>40){const sp=Math.min(l-30,200)*dt*Math.min(1,f.t/.4);TS.mueve(h,h.x+dx/l*sp,h.y+dy/l*sp);}
   else{const an=Math.atan2(h.y-f.y,h.x-f.x)+7*dt,r=Math.max(5,l-20*dt);TS.mueve(h,f.x+Math.cos(an)*r,f.y+Math.sin(an)*r*.7);}
   h.alz=Math.max(h.alz||0,Math.max(0,1-l/90)*Math.min(1,f.t/.6)*22);
   if(l<60)TS.golpe(h,TD()*1.3*dt,{cont:true});
   if(fin&&l<110){const lx=h.x-f.x||1,ly=h.y-f.y||1,q=Math.hypot(lx,ly)||1;TS.golpe(h,TD()*2,{stun:1,kx:lx/q*680,ky:ly/q*520});}}
  if(fin){TS.sacude(.3);S.boom&&S.boom();}},
 // GARRAS: tres zarpazos seguidos; cada uno avanza un poco
 gar(f,dt,d){const v=TS.dir(d);f.a=Math.atan2(v.y,v.x);const n=Math.min(2,Math.floor(f.t/.2)),q=f.t-n*.2;
  if(q<.12&&f.t<.6){d.x+=v.x*250*dt;d.y+=v.y*190*dt;}
  while(f.n<3&&f.t>=f.n*.2+.05){f.n++;S.golpe&&S.golpe();TS.sacude(.12);
   for(const h of TS.vivos(d,125,d.x,d.y-14)){let da=Math.abs(Math.atan2(h.y-12-(d.y-14),h.x-d.x)-f.a);if(da>Math.PI)da=6.283-da;if(da<.9){const l=Math.hypot(h.x-d.x,h.y-d.y)||1;TS.golpe(h,TD()*(f.n===3?1.1:.7),{stun:.2,kx:(h.x-d.x)/l*(f.n===3?420:230),ky:(h.y-d.y)/l*(f.n===3?330:180)});}}}},
 // ALIENTO ANTIGUO: el rayo gira despacio hacia donde apuntas (más fácil de controlar)
 ant(f,dt,d){const v=TS.dir(d),want=Math.atan2(v.y,v.x);let da=want-f.a;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;const lim=(f.t<.65?6:1.9)*dt;f.a+=Math.max(-lim,Math.min(lim,da));
  const bx=Math.cos(f.a),by=Math.sin(f.a),ox=d.x+bx*24,oy=d.y-18+by*14;f.ox=ox;f.oy=oy;f.L=TS.largo(f,ox,oy,f.a,340);
  if(f.t>.65){TS.sacude(.12);for(const h of TS.vivos(d)){const rx=h.x-ox,ry=h.y-12-oy,along=rx*bx+ry*by,side=-rx*by+ry*bx;if(along>0&&along<f.L&&Math.abs(side)<44){h.dano(TD()*2.4*dt,true);}}}},
 // ESPÍRITU DRAGÓN: un dragón espectral te envuelve; sus garras golpean solas y nadie se acerca
 esp(f,dt,d){f.nx-=dt;
  if(f.t<.45){d.x+=f.vx*560*dt;d.y+=f.vy*420*dt;TS.sacude(.08);for(const h of TS.vivos(d,58,d.x,d.y-10)){if(f.hit.has(h))continue;f.hit.add(h);const l=Math.hypot(f.vx,f.vy)||1;TS.golpe(h,TD()*2.5,{stun:.7,ard:1.5,kx:f.vx/l*560,ky:f.vy/l*420});S.choque&&S.choque();}}
  const vv=TS.vivos(d,140,d.x,d.y);
  if(f.nx<=0&&f.t<f.max-1&&vv.length){const h=vv.sort((a,b)=>Math.hypot(a.x-d.x,a.y-d.y)-Math.hypot(b.x-d.x,b.y-d.y))[0];f.ar.push({lado:f.lado,tx:h.x,ty:h.y,t:0,hit:false});f.lado*=-1;f.nx=.8;}
  for(const a of f.ar){a.t+=dt;if(!a.hit&&a.t>=.2){a.hit=true;TS.sacude(.2);S.choque&&S.choque();for(const h of TS.vivos(d,55,a.tx,a.ty)){const l=Math.hypot(h.x-a.tx,h.y-a.ty)||1;TS.golpe(h,TD()*2.2,{stun:.8,ard:1.5,kx:(h.x-a.tx)/l*260+(h.x-d.x)*.5,ky:(h.y-a.ty)/l*200});}}}
  f.ar=f.ar.filter(a=>a.t<.65);
  for(const h of TS.vivos(d,45,d.x,d.y)){const dx=h.x-d.x,dy=h.y-d.y,l=Math.hypot(dx,dy)||1;TS.mueve(h,h.x+dx/l*90*dt,h.y+dy/l*80*dt);}}
};

// ===== dibujo (mundo) =====
TS.dibujar=function(g,d,t){if(!TS.activo())return;
 for(const f of TS.fx)TS.pinta[f.k](g,f,d,t);
 for(const h of hs){if(h.muerto)continue; // estados sobre los héroes (baratos: una llama y las estrellitas)
  if(h.ard>0)D.llama(g,h.x,h.y-4-(h.alz||0),.8,t);
  if(h.stun>0){g.strokeStyle='#ffe27a';g.lineWidth=1.6;for(let i=0;i<3;i++){const a=t*7+i*2.1;g.beginPath();g.arc(h.x+Math.cos(a)*10,h.y-52-(h.alz||0)+Math.sin(a)*3,2.4,0,7);g.stroke();}}}};
// Pata del dragón con tres garras (para el zarpazo)
TS.pata=function(g,x,y,a,k){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);g.fillStyle='#4fa857';g.strokeStyle='#2f6b34';g.lineWidth=1.6;g.beginPath();g.ellipse(0,0,6.5,5.5,0,0,7);g.fill();g.stroke();
 for(const o of[-4,0,4]){g.fillStyle='#f4ecd0';g.strokeStyle='#7a6a4a';g.lineWidth=1;g.beginPath();g.moveTo(5,o-1.5);g.quadraticCurveTo(11,o-1,14,o+2.5);g.quadraticCurveTo(9,o+1.5,5,o+1.5);g.closePath();g.fill();g.stroke();}g.restore();};
TS.pinta={
 tor(g,f,d,t){const a=Math.min(1,f.t/.4)*Math.min(1,(f.max-f.t)/.4),R=62,Y=.62;g.save();g.globalAlpha=a;g.translate(f.x,f.y);g.lineCap='round';
  g.fillStyle='rgba(30,20,16,.35)';g.beginPath();g.ellipse(0,0,R+8,(R+8)*Y,0,0,7);g.fill();
  for(let b=0;b<4;b++){const a0=t*7+b*1.571;g.beginPath();for(let i=0;i<=22;i++){const q=i/22,an=a0+q*4.2,r=R*(1-q*.92);i?g.lineTo(Math.cos(an)*r,Math.sin(an)*r*Y):g.moveTo(Math.cos(an)*r,Math.sin(an)*r*Y);}
   g.strokeStyle='rgba(60,70,80,.55)';g.lineWidth=9;g.stroke();g.strokeStyle='rgba(215,230,240,.85)';g.lineWidth=4.5;g.stroke();g.strokeStyle='#fff';g.lineWidth=1.3;g.stroke();}
  g.fillStyle='rgba(10,10,16,.75)';g.beginPath();g.ellipse(0,0,8,5,0,0,7);g.fill();
  for(let i=0;i<9;i++){const an=t*(5+i%3)+i*.7,r=R*(.35+.6*((i*.37+t*.25)%1));g.save();g.translate(Math.cos(an)*r,Math.sin(an)*r*Y-6*Math.sin(t*3+i));g.rotate(an*2);g.fillStyle='#7a6a60';g.strokeStyle='#1e1612';g.lineWidth=1;g.fillRect(-3.5,-2.2,7,4.4);g.strokeRect(-3.5,-2.2,7,4.4);g.restore();}
  g.restore();},
 gar(g,f,d,t){for(let n=0;n<3;n++){const t0=n*.2,q=f.t-t0;if(q<0||q>.34)continue;const p=Math.min(1,q/.13),fa=1-Math.max(0,(q-.13)/.21),big=n===2?1.25:1,dir=n===1?-1:1;
   const cx=d.x+Math.cos(f.a)*(48+n*12),cy=d.y-18+Math.sin(f.a)*(40+n*9);g.save();g.translate(cx,cy);g.rotate(f.a+(n===1?.5:-.5)*dir*.0);g.scale(1,dir);
   // 3 marcas curvas, afiladas en las puntas; solo se dibuja lo ya recorrido (se ve el movimiento)
   for(let j=-1;j<=1;j++){const N=14,u1=p,u0=Math.max(0,p-.62),pts=[];for(let i=0;i<=N;i++){const u=u0+(u1-u0)*i/N;pts.push({x:j*13*big-8+22*Math.sin(u*Math.PI)*big*.6+u*10,y:(-40+80*u)*big,w:(i/N)*(3.6-Math.abs(j)*.5)*big*Math.sin(Math.min(1,(u*1.05+.02))*Math.PI)});}
    g.globalAlpha=fa;g.beginPath();for(const q2 of pts)g.lineTo(q2.x-q2.w,q2.y);for(let i=N;i>=0;i--)g.lineTo(pts[i].x+pts[i].w,pts[i].y);g.closePath();g.fillStyle='#fff7e0';g.fill();g.strokeStyle='#ff9a3a';g.lineWidth=1.3;g.stroke();
    g.beginPath();pts.forEach((q2,i)=>i?g.lineTo(q2.x,q2.y):g.moveTo(q2.x,q2.y));g.strokeStyle='rgba(255,120,40,.9)';g.lineWidth=.9;g.stroke();}
   g.globalAlpha=fa;{const u=Math.min(1,p),hx=-8+22*Math.sin(u*Math.PI)*big*.6+u*10,hy=(-40+80*u)*big,wx=d.x-cx,wy=d.y-18-cy,c0=Math.cos(-f.a),s0=Math.sin(-f.a),sx=wx*c0-wy*s0,sy=(wx*s0+wy*c0)*dir,mx=(sx+hx)/2-6,my=(sy+hy)/2;
    g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(mx,my+10*dir,hx,hy);g.strokeStyle='#2f6b34';g.lineWidth=12;g.stroke();g.strokeStyle='#4fa857';g.lineWidth=8.5;g.stroke();g.strokeStyle='rgba(190,235,150,.6)';g.lineWidth=2;g.stroke();
    TS.pata(g,hx,hy,Math.atan2(hy-my,hx-mx),1.15*big);}g.globalAlpha=1;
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
 esp(g,f,d,t){const gr=Math.min(1,f.t/.7),fa=Math.min(1,(f.max-f.t)/.8),k=gr*fa*.4,cx=d.x,cy=d.y-26,br=1+Math.sin(t*2.4)*.025;if(k<=0)return;
  g.save();g.translate(cx,cy);g.scale(k*br,k*br);g.lineJoin='round';g.lineCap='round';
  const hu='rgba(140,235,255,',ed='rgba(222,255,255,',ln=(a,l,w)=>{g.strokeStyle=ed+(a)+')';g.lineWidth=w||1.6;g.stroke();};
  const aura=g.createRadialGradient(0,0,10,0,0,120);aura.addColorStop(0,hu+'.0)');aura.addColorStop(.7,hu+'.14)');aura.addColorStop(1,hu+'0)');g.fillStyle=aura;g.beginPath();g.ellipse(0,0,120,95,0,0,7);g.fill();
  // alas de huesos con membrana
  for(const s of[-1,1]){const fl=Math.sin(t*2.6)*.12;const tips=[];for(let i=0;i<4;i++){const an=-1.95+i*.42+fl;tips.push({x:s*(Math.cos(an)*(105-i*8)+s*0),y:Math.sin(an)*(105-i*8)*.9-30});}
   g.beginPath();g.moveTo(s*14,-28);for(const q of tips)g.lineTo(q.x,q.y);g.lineTo(s*30,10);g.closePath();g.fillStyle=hu+'.17)';g.fill();
   for(const q of tips){g.beginPath();g.moveTo(s*14,-28);g.quadraticCurveTo(q.x*.55,q.y*.8-12,q.x,q.y);ln(.75,0,2.2);}
   g.beginPath();g.moveTo(tips[3].x,tips[3].y);for(let i=3;i>0;i--)g.quadraticCurveTo((tips[i].x+tips[i-1].x)/2,(tips[i].y+tips[i-1].y)/2+10,tips[i-1].x,tips[i-1].y);ln(.5,0,1.2);}
  // caja torácica y columna
  g.beginPath();g.moveTo(0,-74);g.lineTo(0,34);ln(.5,0,3);for(let i=0;i<6;i++){g.beginPath();g.arc(0,-60+i*18,3,0,7);g.fillStyle=ed+'.7)';g.fill();}
  for(let i=0;i<5;i++){const y=-34+i*13,rx=34+Math.sin(i*.7+.4)*7;for(const s of[-1,1]){g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(s*rx*1.1,y-6,s*rx*.95,y+14);ln(.7,0,2.2);}}
  // cráneo grande
  const jw=Math.max(0,Math.sin(t*1.8))*7;g.save();g.translate(0,-98);
  g.beginPath();g.ellipse(0,0,26,21,0,0,7);g.fillStyle=hu+'.28)';g.fill();ln(.85,0,2);
  g.beginPath();g.moveTo(-14,10);g.lineTo(-10,24);g.lineTo(10,24);g.lineTo(14,10);g.closePath();g.fillStyle=hu+'.24)';g.fill();ln(.8,0,1.8);
  g.beginPath();g.moveTo(-11,26+jw);g.lineTo(11,26+jw);g.lineTo(8,33+jw);g.lineTo(-8,33+jw);g.closePath();g.fillStyle=hu+'.24)';g.fill();ln(.8,0,1.6);
  for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*4.4-1.6,24);g.lineTo(i*4.4,29+jw*.4);g.lineTo(i*4.4+1.6,24);g.fillStyle=ed+'.85)';g.fill();}
  for(const s of[-1,1]){g.beginPath();g.ellipse(s*10,-3,6,7,s*.3,0,7);g.fillStyle='rgba(10,30,50,.65)';g.fill();g.beginPath();g.arc(s*10,-3,2.6+Math.sin(t*5)*.4,0,7);g.fillStyle='#fff';g.fill();
   g.beginPath();g.moveTo(s*18,-12);g.quadraticCurveTo(s*40,-18,s*36,-44);g.quadraticCurveTo(s*26,-26,s*14,-17);g.closePath();g.fillStyle=hu+'.3)';g.fill();ln(.85,0,1.6);}
  g.restore();
  // brazos: reposo o golpeando
  for(const s of[-1,1]){const sx=s*38,sy=-40;let hx=s*74,hy=6,ex=s*66,ey=-14,ex0=0;
   const a=f.ar.filter(q=>q.lado===s).slice(-1)[0];if(a){const p=a.t<.2?a.t/.2:a.t<.3?1:1-(a.t-.3)/.35,tx=(a.tx-cx)/(k*br),ty=(a.ty-14-cy)/(k*br);hx+=(tx-hx)*p;hy+=(ty-hy)*p;ex=(sx+hx)/2+s*10;ey=(sy+hy)/2-24*(1-p*.4);}
   g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(ex,ey,hx,hy);g.strokeStyle=hu+'.5)';g.lineWidth=9;g.stroke();g.strokeStyle=ed+'.75)';g.lineWidth=2;g.stroke();
   g.beginPath();g.arc(hx,hy,8,0,7);g.fillStyle=hu+'.38)';g.fill();ln(.85,0,1.6);for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(hx+i*5,hy+5);g.lineTo(hx+i*6,hy+15);g.lineTo(hx+i*3.2,hy+6);g.fillStyle=ed+'.9)';g.fill();}}
  g.restore();
  for(const a of f.ar){if(a.t>=.2&&a.t<.5){const q=(a.t-.2)/.3;g.strokeStyle='rgba(180,245,255,'+(1-q)+')';g.lineWidth=3.4*(1-q)+1;g.beginPath();g.ellipse(a.tx,a.ty,70*q+10,42*q+6,0,0,7);g.stroke();}}}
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
