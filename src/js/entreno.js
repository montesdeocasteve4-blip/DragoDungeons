// SALA DE ENTRENAMIENTO del dragón (cuarto lateral como el ritual, máx 1; se compra/mueve en el panel SALAS).
// 1) Dummy: pégale con cualquier habilidad y mide el daño por segundo (DPS).
// 2) Peluche de héroe que corre por la sala: dale con ráfagas cortas de fuego antes de que acabe el tiempo. El 1er intento es gratis;
//    cada intento LOGRADO sube el multiplicador personal (+0.1: x1.1, x1.2, x1.3...) y el siguiente intento cuesta más gemas rojas.
// El multiplicador lo LLEVAS TÚ: vale para el dragón y los esbirros de la sala donde estás. Cambiarlo a otra sala tarda 1 s (ENT.cd).
const ENT={cd:0,sal:-1,objs:[],reg:[],dps:0,mx:0,dummy:null,pl:null,btn:{x:8,y:186,w:112,h:44},_g:0};
ENT.q=()=>C.modo==='normal'&&!DG.activo()?C.estado.ent:null;
ENT.m=q=>1+C.ent.paso*(q?q.n:0); // multiplicador personal
ENT.mult=y=>{const q=ENT.q();let m=q&&q.n>0&&ENT.sal>=0&&C.salaDe(y)===ENT.sal?ENT.m(q):1;if(q&&C.salaDe(y)===C.estado.salas-1-q.r)m*=C.ent.sala;return m;}; // + x1.3 fijo en la sala donde está el entrenamiento // lo usa C.bonoEsb (dragón y esbirros de tu sala)
ENT.costo=q=>C.ent.gemas[Math.min(q.n,C.ent.gemas.length-1)];
ENT.lista=h=>ENT.objs.length?h.concat(ENT.objs):h; // héroes + dummy/peluche cuando estás dentro del cuarto
ENT.dentro=()=>{const q=ENT.q();if(!q||!dr)return false;const g=C.calGeo(q);return dr.x>g.x0&&dr.x<g.x1&&dr.y>g.y0&&dr.y<g.y1;};
ENT.split=g=>g.L?g.x0+C.ent.zd:g.x1-C.ent.zd; // línea que separa la zona del dummy (fondo) de la arena del peluche (hacia la puerta)
ENT.enDummy=g=>g.L?dr.x<ENT.split(g):dr.x>ENT.split(g);
ENT.dummyPos=g=>({x:g.L?g.x0+C.ent.zd/2+8:g.x1-C.ent.zd/2-8,y:(g.y0+g.y1)/2});
ENT.nuevoDummy=g=>{const{x,y}=ENT.dummyPos(g);
 return{x,y,vida:1e9,vidaMax:1e9,muerto:false,kx:0,ky:0,est:'',t:0,flash:0,tipo:'dummy',
  dano(d){this.vida=1e9;ENT.reg.push({t:performance.now(),d});this.flash=.12;}};};
ENT.nuevoPeluche=(g,q)=>{const h=Heroe(1,0,'soldado');h.vida=h.vidaMax=1e9;h.x=g.L?g.x1-90:g.x0+90;h.y=(g.y0+g.y1)/2;h.face=1;h.est='persigue';h.mov=true;h.tipo='soldado';
 h.ac=0;h.meta=C.ent.meta+C.ent.metaSube*q.n;h.rest=C.ent.dur;h.fase='run';h.dirT=0;h.vx=h.vy=0;h.fin=0;
 h.dano=function(d){if(h.fase!=='run')return;h.ac+=d/((C.lanza.dano*(dr.mult||1))||1);h.flash=.1;};return h;};
ENT.empezar=function(){const q=ENT.q();if(!q||!ENT.dentro()||(ENT.pl&&ENT.pl.fase==='run'))return;
 if(q.n>=C.ent.max){aviso={txt:'Entrenamiento al máximo (x'+ENT.m(q).toFixed(1)+')',t:2};return;}
 const c=ENT.costo(q);if(C.gem.n<c){aviso={txt:'Te faltan '+(c-C.gem.n)+' gemas rojas',t:2};return;}
 if(c){C.gem.n-=c;C.guardarGem();}
 ENT.pl=ENT.nuevoPeluche(C.calGeo(q),q);aviso={txt:'¡Quema al peluche con ráfagas cortas!',t:2};S.sala&&S.sala();};
ENT.toque=p=>{if(est!=='jugando'||!ENT.dentro())return false;if(dentro(p,ENT.btn)){ENT.empezar();return true;}return false;};
ENT.tick=function(dt){const q=ENT.q();ENT.cd=Math.max(0,ENT.cd-dt);
 if(!q){ENT.sal=-1;ENT.objs.length=0;ENT.pl=null;return;}
 const sd=C.salaDe(dr.y);if(ENT.sal<0)ENT.sal=sd;else if(sd!==ENT.sal&&ENT.cd<=0){ENT.sal=sd;ENT.cd=1;} // el multiplicador cambia de sala con 1 s de espera
 const g=C.calGeo(q),en=ENT.dentro();
 if(!en){if(ENT.objs.length){ENT.objs.length=0;ENT.reg.length=0;ENT.dps=0;if(ENT.pl&&ENT.pl.fase==='run'){aviso={txt:'Entrenamiento cancelado',t:2};}ENT.pl=null;if(q.mx<ENT.mx){q.mx=ENT.mx;C.guardar();}}return;}
 if(!ENT.dummy)ENT.dummy=ENT.nuevoDummy(g);Object.assign(ENT.dummy,ENT.dummyPos(g));
 const d=ENT.dummy;d.flash=Math.max(0,d.flash-dt);d.vida=1e9;
 const now=performance.now();while(ENT.reg.length&&now-ENT.reg[0].t>2000)ENT.reg.shift();
 let s=0;for(const r of ENT.reg)s+=r.d;ENT.dps=s/2;if(ENT.dps>ENT.mx)ENT.mx=ENT.dps;
 const pl=ENT.pl,zd=ENT.enDummy(g);ENT.objs.length=0;if(zd)ENT.objs.push(d); // el dummy solo se golpea desde su zona; el peluche, desde la arena
 if(pl){
  pl.flash=Math.max(0,pl.flash-dt);pl.t+=dt;pl.fc=Math.max(0,(pl.fc||0)-dt);
  if(pl.fase==='run'){if(!zd)ENT.objs.push(pl);pl.rest-=dt;pl.dirT-=dt;
   const sp=Math.min(C.ent.velMax,C.ent.vel+C.ent.velSube*q.n),esq=Math.min(1,.12+.1*q.n); // esq = ganas de esquivar (sube con cada logro)
   if(pl.dirT<=0){const a=Math.random()*6.283;pl.vx=Math.cos(a)*sp;pl.vy=Math.sin(a)*sp*.8;pl.dirT=.7+Math.random()*.9;}
   const ddx=pl.x-dr.x,ddy=pl.y-dr.y,dist=Math.hypot(ddx,ddy)||1;
   pl.eCd=Math.max(0,(pl.eCd||0)-dt);pl.eT=Math.max(0,(pl.eT||0)-dt);pl.eCk=(pl.eCk||0)-dt;
   const ap=Math.hypot(dr.dirX,dr.dirY)||1,cosA=(dr.dirX*ddx+dr.dirY*ddy)/(ap*dist),apunta=cosA>.9&&dist<C.lanza.alcance+60&&(dr.firing||K.cargando||IN.fire);
   if(apunta&&pl.eCd<=0&&pl.eCk<=0){pl.eCk=.2;if(Math.random()<esq){const sg=(dr.dirX*ddy-dr.dirY*ddx)>0?1:-1;pl.ex=-dr.dirY/ap*sg;pl.ey=dr.dirX/ap*sg;pl.eT=.22;pl.eCd=Math.max(.45,1.7-1.2*esq);S.ale&&S.ale();}} // esquiva: salto lateral al verte apuntar
   let mvx=pl.vx,mvy=pl.vy;
   if(dist<200){const f=(1-dist/200)*(40+210*esq);mvx+=ddx/dist*f;mvy+=ddy/dist*f*.8;} // huye de ti (más cuanto más difícil)
   if(pl.eT>0){mvx=pl.ex*360;mvy=pl.ey*300;}
   const ar=C.calGeo(q),sx=ENT.split(ar),xa=ar.L?sx+26:ar.x0+34,xb=ar.L?ar.x1-34:sx-26,y0=ar.y0+100,y1=ar.y1-40;let nx=pl.x+mvx*dt,ny=pl.y+mvy*dt;
   if(nx<xa||nx>xb){pl.vx=-pl.vx;nx=Math.max(xa,Math.min(xb,nx));}if(ny<y0||ny>y1){pl.vy=-pl.vy;ny=Math.max(y0,Math.min(y1,ny));}
   pl.x=nx;pl.y=ny;if(Math.abs(mvx)>8)pl.face=mvx>0?1:-1;
   if(pl.ac>=pl.meta){pl.fase='ok';pl.fin=1.4;q.n=Math.min(C.ent.max,q.n+1);C.guardar();S.sala&&S.sala();S.moneda&&S.moneda();aviso={txt:'¡LOGRADO! Multiplicador x'+ENT.m(q).toFixed(1),t:2.6};}
   else if(pl.rest<=0){pl.fase='mal';pl.fin=1.4;aviso={txt:'Se acabó el tiempo. Inténtalo de nuevo',t:2.2};}}
  else{pl.fin-=dt;if(pl.fin<=0)ENT.pl=null;}}
 ENT._g+=dt;if(ENT._g>6&&ENT.mx>q.mx){ENT._g=0;q.mx=ENT.mx;C.guardar();}};

// ===== dibujo (mundo) =====
ENT.ico=(g,x,y,k,col)=>{g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle=col||'#ffe9b8';g.lineWidth=2.2;for(const r of[11,6.5]){g.beginPath();g.arc(0,0,r,0,7);g.stroke();}g.fillStyle=g.strokeStyle;g.beginPath();g.arc(0,0,2,0,7);g.fill();g.restore();};
ENT.dibDummy=function(g,d,t){const x=d.x,y=d.y,sh=d.flash>0?Math.sin(t*90)*2:0;
 g.save();g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x,y+26,26,8,0,0,7);g.fill();
 g.fillStyle='#6b6f66';g.strokeStyle='#1c2019';g.lineWidth=2;g.beginPath();g.ellipse(x,y+22,22,9,0,0,7);g.fill();g.stroke(); // base de piedra
 g.translate(x+sh,0);g.fillStyle='#8a6a3c';g.strokeStyle='#3a2810';g.lineWidth=2;g.beginPath();g.roundRect(-5,y-18,10,42,3);g.fill();g.stroke(); // poste
 g.beginPath();g.roundRect(-24,y-8,48,9,4);g.fill();g.stroke(); // brazos
 g.fillStyle='#d9bb6a';g.strokeStyle='#6a5320';g.beginPath();g.ellipse(0,y-6,15,19,0,0,7);g.fill();g.stroke(); // cuerpo de paja
 for(const[r,c]of[[12,'#f4ead0'],[8.5,'#d5453a'],[5,'#f4ead0'],[2.4,'#d5453a']]){g.fillStyle=c;g.beginPath();g.arc(0,y-6,r,0,7);g.fill();}
 g.strokeStyle='#6a5320';g.lineWidth=1.2;g.beginPath();g.arc(0,y-6,12,0,7);g.stroke();
 g.fillStyle='#e6c778';g.strokeStyle='#6a5320';g.lineWidth=2;g.beginPath();g.arc(0,y-34,10,0,7);g.fill();g.stroke(); // cabeza
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-3,y-38,4,2.4,-.5,0,7);g.fill();
 if(d.flash>0){g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(0,y-6,15,19,0,0,7);g.fill();}
 g.restore();
 fx(g,'DPS '+Math.round(ENT.dps),x,y-58,'#ffe27a',13,'center');
 fx(g,'máx '+Math.round(Math.max(ENT.mx,C.estado.ent.mx||0)),x,y-44,'#bfb6cc',9,'center');};
ENT.dibujar=function(g,t){const q=ENT.q();if(!q)return;const o=C.calGeo(q),vw=C.W/C.zoom,vh=C.H/C.zoom;
 if(o.x1+30<cam.x||o.x0-30>cam.x+vw||o.y1+30<cam.y||o.y0-30>cam.y+vh)return;
 if(!ENT.dummy)ENT.dummy=ENT.nuevoDummy(o);const d=ENT.dummy;Object.assign(d,ENT.dummyPos(o));
 ENT.dibDummy(g,d,t);
 {const sx=ENT.split(o),ax=(sx+(o.L?o.x1:o.x0))/2,dx=(sx+(o.L?o.x0:o.x1))/2;g.save();g.strokeStyle='rgba(240,200,120,.55)';g.lineWidth=3;g.setLineDash([10,9]);g.beginPath();g.moveTo(sx,o.y0+28);g.lineTo(sx,o.y1-28);g.stroke();g.restore(); // línea pintada en el piso
 fx(g,'x'+C.ent.sala+' DE DAÑO EN LA SALA '+(C.estado.salas-q.r),(o.x0+o.x1)/2,o.y1-12,'#ffe27a',10,'center',null,FT2);fx(g,'PRUEBA DE DAÑO',dx,o.y0+56,'#ffe9b8',11,'center',null,FT2);fx(g,'ARENA DEL PELUCHE',ax,o.y0+56,'#ffb35a',11,'center',null,FT2);
  fx(g,'RÉCORD',ENT.dummyPos(o).x,o.y0+84,'#ffe9b8',10,'center',null,FT2);fx(g,String(Math.round(Math.max(ENT.mx,C.estado.ent.mx||0))),ENT.dummyPos(o).x,o.y0+104,'#ffe27a',15,'center');ENT.brillo(g,o,t);}
 const pl=ENT.pl;if(pl){D.heroe(g,pl);
  g.save();g.translate(pl.x,pl.y);g.strokeStyle='#e8364f';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(-3,-22);g.lineTo(3,-16);g.moveTo(3,-22);g.lineTo(-3,-16);g.stroke();g.restore(); // puntada de peluche
  if(pl.fase==='run'){const w=44,p=Math.min(1,pl.ac/pl.meta),bx=pl.x-w/2,by=pl.y-52;g.fillStyle='rgba(20,14,10,.7)';g.beginPath();g.roundRect(bx-2,by-2,w+4,9,4);g.fill();g.fillStyle='#ff7a3a';g.beginPath();g.roundRect(bx,by,Math.max(2,w*p),5,3);g.fill();}
  else fx(g,pl.fase==='ok'?'¡LOGRADO!':'¡Fallaste!',pl.x,pl.y-50,pl.fase==='ok'?'#8be04a':'#ff8a7a',13,'center');}};

// ===== HUD (pantalla): botón ENTRENAR, tiempo y multiplicador, solo dentro del cuarto =====
ENT.hud=function(g){const q=ENT.q();if(!q||!ENT.dentro())return;const pl=ENT.pl,run=pl&&pl.fase==='run',max=q.n>=C.ent.max,c=ENT.costo(q);
 btn(g,ENT.btn,{txt:run?'EN CURSO':max?'MÁXIMO':'ENTRENAR',sub:run?Math.ceil(pl.rest)+' s':max?'x'+ENT.m(q).toFixed(1):c?c+' gemas':'GRATIS',on:!run&&!max&&C.gem.n>=c,col:['#f08a3a','#b04a14','#5a2008']});
 fx(g,'Multiplicador x'+ENT.m(q).toFixed(1)+'  ('+q.n+'/'+C.ent.max+')',8,248,'#ffb35a',11,'left');
 if(ENT.cd>0&&ENT.sal>=0)fx(g,'cambiando de sala '+ENT.cd.toFixed(1)+' s',8,264,'#bfb6cc',9,'left');
 if(!max&&q.n>0)fx(g,'Siguiente intento: '+c+' gemas rojas',8,ENT.cd>0?280:264,'#ffd8dc',9,'left');};

// ===== comprar / mover (igual que el ritual) =====
function comprarEnt(r,sd){const E=C.estado,c=C.ent.costoOro;if(E.ent)return;
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 if(E.oro<c){aviso={txt:'Te falta oro: '+(c-E.oro),t:1.6};return;}
 const antes=C.sala.x;E.oro-=c;E.ent={r,s:sd,n:0,mx:0};C.recalc();desplazar(0,C.sala.x-antes);
 S.sala();S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'¡Sala de entrenamiento construida!',t:2.2};}
function moverEnt(r,sd){const E=C.estado,q=E.ent;if(!q||(q.r===r&&q.s===sd))return;
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 const antes=C.sala.x;q.r=r;q.s=sd;C.recalc();desplazar(0,C.sala.x-antes);const s=C.sala;if(dr.x<s.x||dr.x>s.x+s.w){dr.x=s.x+s.w/2;}
 S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'Entrenamiento movido a la sala '+(E.salas-r),t:2};}

// ===== decoración (estática, se dibuja en el mapa prerenderizado: D.mapa llama a D.entrenoDeco) =====
ENT.zonas=q=>{const sx=ENT.split(q);return{sx,a0:q.L?sx:q.x0,a1:q.L?q.x1:sx,d0:q.L?q.x0:sx,d1:q.L?sx:q.x1};}; // arena (puerta) y zona del dummy (fondo)
ENT.luces=q=>{const z=ENT.zonas(q),m=30,ys=[q.y0+22,q.y1-22];return[[z.d0+m,ys[0]],[z.d1-m,ys[0]],[z.d0+m,ys[1]],[z.d1-m,ys[1]],[(z.a0+z.a1)/2,ys[0]],[(z.a0+z.a1)/2,ys[1]]];};
ENT.peluchito=function(g,x,y,k,hue){g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle='#3a2a20';g.lineWidth=1.2;
 rr(g,-6,0,12,10,4,hue,'#3a2a20',1.2);g.fillStyle='#f2c9a0';g.beginPath();g.arc(0,-3,6.5,0,7);g.fill();g.stroke(); // cuerpo y cabeza de trapo
 g.fillStyle='#9aa3ad';g.beginPath();g.arc(0,-5,6.5,Math.PI,0);g.closePath();g.fill();g.stroke();g.fillStyle='#e8364f';g.beginPath();g.ellipse(0,-12,2,3.4,0,0,7);g.fill(); // yelmo y penacho
 g.fillStyle='#2a1c14';for(const sx of[-2.4,2.4]){g.beginPath();g.arc(sx,-2,1,0,7);g.fill();} // ojos de botón
 g.strokeStyle='#e8364f';g.lineWidth=.9;g.beginPath();g.moveTo(-1.5,3);g.lineTo(1.5,6);g.moveTo(1.5,3);g.lineTo(-1.5,6);g.stroke();g.restore();};
D.entrenoDeco=function(g,c){const q=C.calGeo(c),z=ENT.zonas(q),R=rng(77+c.r),dp=ENT.dummyPos(q),w=q.x1-q.x0,h=q.y1-q.y0,dir=q.L?1:-1; // dir: del fondo hacia la puerta
 // tatamis de la arena: dos tonos y marco rojo apagado
 {const x0=z.a0+(q.L?22:30),x1=z.a1-(q.L?30:22),y0=q.y0+96,y1=q.y1-52,s=44;g.save();g.beginPath();g.roundRect(x0,y0,x1-x0,y1-y0,10);g.clip();
  for(let y=y0,j=0;y<y1;y+=s,j++)for(let x=x0,i=0;x<x1;x+=s,i++){g.fillStyle=(i+j)%2?'#7c8767':'#6f7a5c';g.fillRect(x,y,s,s);g.strokeStyle='rgba(28,32,25,.55)';g.lineWidth=1.2;g.strokeRect(x+.5,y+.5,s-1,s-1);g.fillStyle='rgba(255,255,255,.06)';g.fillRect(x+2,y+2,s-4,3);}
  g.fillStyle='rgba(0,0,0,.14)';for(let i=0;i<26;i++)g.fillRect(x0+R()*(x1-x0),y0+R()*(y1-y0),2+R()*5,1.4);g.restore();
  g.strokeStyle='#8e2f2a';g.lineWidth=4;g.beginPath();g.roundRect(x0,y0,x1-x0,y1-y0,10);g.stroke();g.strokeStyle='rgba(255,230,190,.25)';g.lineWidth=1.2;g.beginPath();g.roundRect(x0+3,y0+3,x1-x0-6,y1-y0-6,8);g.stroke();
  const cx=(x0+x1)/2,cy=(y0+y1)/2;g.strokeStyle='rgba(190,60,48,.55)';g.lineWidth=3;g.beginPath();g.arc(cx,cy,56,0,7);g.stroke();g.beginPath();g.arc(cx,cy,26,0,7);g.stroke();g.fillStyle='rgba(190,60,48,.55)';g.beginPath();g.arc(cx,cy,5,0,7);g.fill();} // blanco pintado
 // arena de arena del dummy: círculo rastrillado
 {g.save();g.translate(dp.x,dp.y+14);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(3,5,78,50,0,0,7);g.fill();g.fillStyle='#b8a06a';g.strokeStyle='#5f4d2a';g.lineWidth=2.4;g.beginPath();g.ellipse(0,0,76,48,0,0,7);g.fill();g.stroke();
  g.strokeStyle='rgba(95,77,42,.45)';g.lineWidth=1.3;for(let i=1;i<=4;i++){g.beginPath();g.ellipse(0,0,76-i*14,48-i*9,0,0,7);g.stroke();}
  g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(-16,-18,38,10,-.2,0,7);g.fill();g.restore();}
 // marcas de quemadura (el fuego viene desde la puerta) y zarpazos
 for(let i=0;i<7;i++){const bx=dp.x+dir*(34+R()*80),by=dp.y+(R()-.5)*120,r=9+R()*16,gr=g.createRadialGradient(bx,by,1,bx,by,r);gr.addColorStop(0,'rgba(14,10,8,.55)');gr.addColorStop(1,'rgba(14,10,8,0)');g.fillStyle=gr;g.beginPath();g.ellipse(bx,by,r*1.4,r,0,0,7);g.fill();}
 g.strokeStyle='rgba(20,14,12,.6)';g.lineWidth=2.2;g.lineCap='round';for(let k=0;k<3;k++){g.beginPath();g.moveTo(dp.x+dir*60+k*7,dp.y-70+k*3);g.lineTo(dp.x+dir*86+k*7,dp.y-34+k*3);g.stroke();}
 // pared del fondo: estandartes y rack de armas
 D.estandarte(g,z.d0+(q.L?30:46)+0,q.y0+2);D.estandarte(g,z.d1-(q.L?46:30),q.y0+2);
 {const rx=(z.d0+z.d1)/2,ry=q.y0+14;rr(g,rx-34,ry+10,68,7,3,P.madera,P.maderaO,1.3);rr(g,rx-34,ry-2,68,6,3,P.madera,P.maderaO,1.3);
  for(const[ox,a]of[[-22,-.05],[-8,.04],[8,-.04]]){g.save();g.translate(rx+ox,ry+4);g.rotate(Math.PI/2+a);g.fillStyle='#cfd6dc';g.strokeStyle='#5d6670';g.lineWidth=1;g.beginPath();g.roundRect(-14,-2,26,4,1.5);g.fill();g.stroke();g.fillStyle='#d4a020';g.fillRect(-18,-3.4,5,6.8);g.restore();}
  rr(g,rx+20,ry-1,13,16,5,'#8a97a4','#3b434b',1.4);g.fillStyle='#d5453a';g.fillRect(rx+25,ry+2,3,10);}
 // repisa con peluches de héroe (en la arena)
 {const sx0=(z.a0+z.a1)/2-44,sy=q.y0+30;rr(g,sx0,sy+11,88,6,3,P.madera,P.maderaO,1.3);ENT.peluchito(g,sx0+16,sy+3,.9,'#2f5fb3');ENT.peluchito(g,sx0+44,sy+3,.9,'#b3532f');ENT.peluchito(g,sx0+72,sy+3,.9,'#4b8a3a');}
 // abajo: barriles con espadas de madera, pacas de paja y banco
 {const by=q.y1-24;D.barril(g,z.d0+(q.L?26:60),by);D.barril(g,z.d1-(q.L?60:26),by-2);
  for(const[hx,hy]of[[z.d0+(q.L?62:26),by+2],[z.d1-(q.L?26:62),by+2]]){g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(hx+3,hy+9,18,6,0,0,7);g.fill();rr(g,hx-17,hy-9,34,18,5,'#d2b45e','#6f5a1e',1.6);g.strokeStyle='rgba(111,90,30,.7)';g.lineWidth=1;for(let i=-10;i<=10;i+=5){g.beginPath();g.moveTo(hx+i,hy-7);g.lineTo(hx+i+2,hy+7);g.stroke();}g.strokeStyle='#8e2f2a';g.lineWidth=2.4;g.beginPath();g.moveTo(hx-6,hy-9);g.lineTo(hx-6,hy+9);g.moveTo(hx+6,hy-9);g.lineTo(hx+6,hy+9);g.stroke();}
  const bx=(z.a0+z.a1)/2;rr(g,bx-30,by-4,60,10,3,P.madera,P.maderaO,1.4);for(const o of[-24,24])rr(g,bx+o-2,by+4,4,8,1,P.maderaO,null);D.espada(g,bx,by-8,.02);}
 // tablero de récord (el texto se dibuja aparte, ENT.dibujar)
 {const bx=dp.x,by=q.y0+78;rr(g,bx-3,by+30,6,26,2,P.maderaO,null);rr(g,bx-44,by-12,88,46,6,P.madera,P.maderaO,2);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(bx-40,by-9,80,4);elip(g,bx-38,by-8,2,2,P.oro,P.oroO,1);elip(g,bx+38,by-8,2,2,P.oro,P.oroO,1);}
 // braseros en las esquinas del fondo
 const ys=q.y1-14,yt=q.y0+10;D.brasero(g,z.d0+(q.L?10:14),yt+16);D.brasero(g,z.d1-(q.L?14:10),yt+16);};
// brillo y llamas de braseros/antorchas (dinámico)
ENT.brillo=function(g,q,t){g.save();g.globalCompositeOperation='lighter';for(const[x,y]of ENT.luces(q)){const f=.75+.25*Math.sin(t*9+x*.3),r=58*f,lg=g.createRadialGradient(x,y,2,x,y,r);lg.addColorStop(0,'rgba(255,170,80,.22)');lg.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=lg;g.beginPath();g.arc(x,y,r,0,7);g.fill();}g.restore();};
