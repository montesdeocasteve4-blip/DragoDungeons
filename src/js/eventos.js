// ===== EVENTOS ALEATORIOS (entre oleadas) =====
// Cada evento es una entrada de EV.lista: {id, nombre, desde (oleada mínima), prob (0-1), ok() (¿se puede dar?), inicia() (lo ejecuta)}.
// Al terminar una oleada (oleadaNueva) EV.sortea() prueba los eventos en orden; si sale uno, tras 2 s se ejecuta y ESA es la oleada siguiente (no llegan héroes normales; sin recompensas extras por ahora).
// Para añadir un evento: una entrada más en EV.lista.
const EV={
 lista:[
  {id:'emboscada',nombre:'¡Emboscada!',desde:2,prob:.2,desc:'Soldados salen por sorpresa',
   ok:()=>C.estado.salas>1||TS.activo(), // necesita al menos una sala además de la de entrada (la del Héroe)
   inicia:()=>{ // 2 soldados en cada sala menos la de la entrada (sala 0)
    const s=C.sala;let n=0;
    if(C.estado.salas<=1){for(let j=0;j<4;j++){const h=Heroe(C.estado.oleada,hs.length,'soldado');h.emb=true;h.x=s.x+60+Math.random()*(s.w-120);h.y=s.y+50+Math.random()*(s.h-200);EV.cola.push({t:.3+Math.random()*2.4,h});}} // sala única (modo test): 4 soldados repartidos
    else for(let k=1;k<C.estado.salas;k++){
     const y0=C.divs[k-1],y1=k<C.divs.length?C.divs[k]-C.pared:s.y+s.h;
     for(let j=0;j<2;j++){const h=Heroe(C.estado.oleada,hs.length,'soldado');h.emb=true;h.x=s.x+60+Math.random()*(s.w-120);h.y=y0+30+Math.random()*Math.max(10,y1-y0-80);EV.cola.push({t:.3+Math.random()*3.4,h});n++;}
    }
    S.alarma&&S.alarma();}},
  {id:'jugador',nombre:'The player',desde:5,prob:.15,desc:'Esquiva, dash y pociones',ok:()=>true, // un solo héroe-jugador: esquiva, hace dash y se cura (inventario limitado)
   inicia:()=>{hs.push(Heroe(C.estado.oleada,hs.length,'jugador'));S.alarma&&S.alarma();}}
 ],
 quedan:()=>hs.filter(h=>h.emb&&!h.muerto).length+EV.cola.length, // emboscadores vivos: mientras haya, se muestra el aviso
 cola:[], // emboscadores que aún no han llegado: entran uno a uno con tiempos desiguales
 forzar:function(id){const e=EV.lista.find(q=>q.id===id);if(!e||!TS.activo()||!e.ok())return false;EV.pend={e,t:.4};return true;}, // solo en modo test
 pend:null, // evento ya elegido que espera su retraso (2 s tras terminar la oleada anterior)
 sortea:function(forzar){if(DG.activo())return false;const o=C.estado.oleada;
  if(forzar){const e=EV.lista.find(q=>q.id===forzar);if(!e||!e.ok())return false;EV.pend={e,t:2};return e.id;}
  let r=Math.random();for(const e of EV.lista){if(o<e.desde||!e.ok())continue;if(r<e.prob){EV.pend={e,t:2};return e.id;}r-=e.prob;} // un solo dado: cada evento ocupa su tramo (sin prioridad entre ellos)
  return false;},
 tick:function(dt){for(const c of EV.cola)c.t-=dt;if(EV.cola.some(c=>c.t<=0)){for(const c of EV.cola)if(c.t<=0)hs.push(c.h);EV.cola=EV.cola.filter(c=>c.t>0);}const q=EV.pend;if(!q)return;q.t-=dt;if(q.t<=0){EV.pend=null;q.e.inicia();}} // se llama cada cuadro de juego
};

// ===== EL JUGADOR (héroe-evento) =====
// Se envuelve actualizar/dibujar del Heroe normal: ataca y avanza como un soldado (vida y daño suben con la oleada igual que los demás héroes), pero además:
//  - esquiva flechas (pasos laterales o dash) y golpes cuerpo a cuerpo (dash/retroceso); solo tiene un tiempo de reacción humano (C.jugador.reac);
//  - dash propio (dashVel/dashDur, recarga dashCd), sin invulnerabilidad ni debilidades añadidas;
//  - inventario limitado: 1 cura total, 2 pociones de +30 vida, 1 poción de velocidad temporal. Bebe andando (sin pararse); se ve la botella y los efectos.
const JU={
 ajusta:function(h){const E=C.jugador;h.pot={full:1,p30:2,vel:2,rev:1};h.dCh=2;h.dGap=0;h.dRec=0;h.thCd=1.5;h.tg=null;h.xp={};h.ep=null;h.kiteT=0;h.estP=null;h.dashT=0;h.dashV=null;h.velT=0;h.beb=0;h.bebT=.9;h.bebK=null;h.potCd=0;h.rt=0;h.gh=[];h.lado=1;h.ft=null;h.rtN=E.reac;h.say=null;h.sayCd=0;h.mira=.9;h.vPrev=h.vida;h.fase=Math.random()*6;
  const org=h.actualizar,dib0=h.dibujar,dano0=h.dano;
  h.dano=function(d,c){dano0(d,c);if(h.vida<=0&&h.pot.rev>0)JU.revive(h);}; // poción de revivir: si cae, se levanta con media vida (una vez)
  h.dibujar=function(g){if(h.muerto)return;
   for(const q of h.gh){const c=Object.create(h);c.x=q.x;c.y=q.y;c.flash=0;g.save();g.globalAlpha=Math.max(0,.4*(1-q.t/.28));D.heroe(g,c);g.restore();}
   if(h.velT>0){g.save();g.strokeStyle='rgba(255,224,90,.7)';g.lineWidth=2;g.lineCap='round';for(let i=0;i<3;i++){const u=(h.t*3+i*.33)%1,yy=h.y-10-i*10;g.globalAlpha=1-u;g.beginPath();g.moveTo(h.x-h.face*(12+u*14),yy);g.lineTo(h.x-h.face*(24+u*20),yy);g.stroke();}g.restore();}
   if(h.beb>0)JU.dibBebe(g,h,0); // aura y anillo detrás
   dib0(g);
   if(h.beb>0)JU.dibBebe(g,h,1); // botella, burbujas y chispas delante
   g.fillStyle='#8fe3ff';g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=3;g.font='10px '+FT;g.textAlign='center';g.strokeText('JUGADOR',h.x,h.y-78);g.fillText('JUGADOR',h.x,h.y-78);{const nv=JU.nivel(h),w0=g.measureText('JUGADOR').width/2;for(let i=0;i<nv;i++){const sx=h.x+w0+8+i*8,sy=h.y-81;g.fillStyle='#ffd23c';g.strokeStyle='#5a3a08';g.lineWidth=1;g.beginPath();for(let q=0;q<10;q++){const r=q%2?1.9:4.2,a=-1.5708+q*.6283;g.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r);}g.closePath();g.fill();g.stroke();}} // estrellas = lo que ha aprendido
   const it=[];for(let i=0;i<h.pot.full;i++)it.push('#e0504a');for(let i=0;i<h.pot.p30;i++)it.push('#5ad06a');for(let i=0;i<h.pot.vel;i++)it.push('#ffd23c');for(let i=0;i<h.pot.rev;i++)it.push('#d9a8ff');
   it.forEach((c,i)=>{const x=h.x+(i-(it.length-1)/2)*9,y=h.y-67;g.fillStyle=c;g.strokeStyle='#000';g.lineWidth=1.3;g.beginPath();g.arc(x,y,3.6,0,7);g.fill();g.stroke();});
   for(let i=0;i<2;i++){g.fillStyle=i<h.dCh?'#8fe3ff':'rgba(20,16,30,.8)';g.strokeStyle='#000';g.lineWidth=1;g.beginPath();g.arc(h.x+16+i*7,h.y-67,2.6,0,7);g.fill();g.stroke();} // puntos celestes = cargas de dash
   if(h.say&&h.say.t<h.say.d){const tx=h.say.txt;g.save();g.font='10px '+FT;const w=g.measureText(tx).width+14,x=h.x-w/2+6,y=h.y-126;g.globalAlpha=Math.min(1,(h.say.d-h.say.t)*3,h.say.t*8+.2);
    g.fillStyle='#fffdf4';g.strokeStyle='#2a2330';g.lineWidth=1.4;g.beginPath();g.roundRect(x,y,w,17,7);g.fill();g.stroke();g.beginPath();g.moveTo(h.x+1,y+16);g.lineTo(h.x-4,y+22);g.lineTo(h.x+7,y+16);g.fill();g.fillStyle='#2a2330';g.textAlign='center';g.fillText(tx,x+w/2,y+12);g.restore();} // globo de chat
   if(h.ft&&h.ft.t<1.3){const f=h.ft;g.save();g.globalAlpha=Math.min(1,(1.3-f.t)*1.6);g.fillStyle=f.col;g.strokeStyle='rgba(0,0,0,.85)';g.lineWidth=3.5;g.font='13px '+FT;g.textAlign='center';g.strokeText(f.txt,h.x,h.y-92-f.t*22);g.fillText(f.txt,h.x,h.y-92-f.t*22);g.restore();}};
  h.actualizar=function(dt,dr,fx,es){
   h.dGap=Math.max(0,h.dGap-dt);if(h.dCh<2){h.dRec+=dt;if(h.dRec>=E.dashCd){h.dRec=0;h.dCh++;}}h.thCd=Math.max(0,h.thCd-dt);h.potCd=Math.max(0,h.potCd-dt);h.velT=Math.max(0,h.velT-dt);h.beb=Math.max(0,h.beb-dt);if(h.ft)h.ft.t+=dt;h.sayCd=Math.max(0,h.sayCd-dt);if(h.say)h.say.t+=dt;
   for(const q of h.gh)q.t+=dt;h.gh=h.gh.filter(q=>q.t<.28);
   const sh=C.salaDe(h.y),s=C.sala,yA=h.y;
   let cerca=1e9,cx=0,cy=0;for(const e of es){if(e.muerto||e.ctl||e.desp>0)continue;const d=Math.hypot(e.x-h.x,e.y-h.y);if(C.salaDe(e.y)===sh&&d<cerca){cerca=d;cx=e.x;cy=e.y;}}
   if(!dr.espec){const d=Math.hypot(dr.x-h.x,dr.y-h.y);if(C.salaDe(dr.y)===sh&&d<cerca){cerca=d;cx=dr.x;cy=dr.y;}}
   if(h.vida<h.vPrev-1)JU.dice(h,['¡Ay!','Auch','¡Hey!','Uf'],.35);h.vPrev=h.vida;
   if(h.mira>0){h.mira-=dt;if(cerca<200)h.mira=0;else{if(!h.dijo){h.dijo=1;JU.dice(h,['¿Dónde está?','Vaya sitio...'],1);}h.mov=false;return;}} // al entrar mira un instante a su alrededor
   if(h.dashT>0){ // en pleno dash: solo se mueve él
    h.dashT-=dt;h.x+=h.dashV.x*E.dashVel*dt;h.y+=h.dashV.y*E.dashVel*.8*dt;h.mov=true;if(h.dashV.x)h.face=h.dashV.x>0?1:-1;
    h.gh.push({x:h.x,y:h.y,t:0});
    h.kx=h.ky=0;h.x=Math.max(s.x+E.r,Math.min(s.x+s.w-E.r,h.x));h.y=Math.max(s.y+E.r+10,Math.min(s.y+s.h-E.r,h.y));C.chocar(h,yA);Pos.piso(h,yA);return;}
   // --- pociones (bebe andando, sin pararse) ---
   const pct=h.vida/h.vidaMax,mal=pct<.3;
   if(h.potCd<=0){
    if(h.pot.full>0&&pct<.28){h.pot.full--;h.vida=h.vidaMax;JU.bebe(h,'¡CURA TOTAL!','#ff6a60','full');}
    else if(h.pot.p30>0&&h.vida<=h.vidaMax-E.curaP&&pct<.6){h.pot.p30--;h.vida=Math.min(h.vidaMax,h.vida+E.curaP);JU.bebe(h,'+'+E.curaP,'#6fe07e','p30');}
    else if(h.pot.vel>0&&h.velT<=0&&(pct<.5||(cerca<200&&Math.random()<dt*.5))){h.pot.vel--;h.velT=E.velDur;JU.bebe(h,'¡VELOCIDAD!','#ffd23c','vel');}}
   if(pct<.3&&h.pot.full+h.pot.p30===0)JU.dice(h,['Sin pociones','Feo...'],.01);
   // --- amenazas: flechas, golpes de esbirros Y ataques del dragón (fuego, cañón, aleteo, dash) ---
   const lf=k=>JU.lf(h,k),ray=(ox,oy,ux,uy)=>{const cr=ux*(h.y-oy)-uy*(h.x-ox);let sg=cr===0?h.lado:cr>0?1:-1;const ex=-uy*sg,ey=ux*sg,qx=h.x+ex*48,qy=h.y+ey*48;if(qx<s.x+22||qx>s.x+s.w-22||qy<s.y+34||qy>s.y+s.h-22)sg=-sg;return{ex:-uy*sg,ey:ux*sg};}; // elige el lado con espacio (no se esquiva contra la pared) // dirección perpendicular hacia el lado donde ya está
   let amen=null,tt=9;const pon=(a,t)=>{if(t<tt){tt=t;amen=a;}};
   for(const f of flechas){if(!f.ally||f.dead||f.sa!==sh)continue;const rx=f.x-h.x,ry=f.y-h.y,v2=f.vx*f.vx+f.vy*f.vy||1,t0=-(rx*f.vx+ry*f.vy)/v2;if(t0<0||t0>.55+.25*lf('f'))continue;const mx=rx+f.vx*t0,my=ry+f.vy*t0;if(Math.hypot(mx,my)<24){const l=Math.hypot(f.vx,f.vy)||1;pon({k:'f',...ray(f.x,f.y,f.vx/l,f.vy/l)},t0);}}
   for(const e of es){if(e.muerto||e.ctl||C.salaDe(e.y)!==sh)continue;if(e.est==='alza'&&!e.arq&&Math.hypot(e.x-h.x,e.y-h.y)<92){const dx=h.x-e.x,dy=h.y-e.y,l=Math.hypot(dx,dy)||1,ex=dx/l+(-dy/l)*h.lado*.6,ey=dy/l+(dx/l)*h.lado*.6,m=Math.hypot(ex,ey)||1;pon({k:'m',ex:ex/m,ey:ey/m},.2);}}
   if(!dr.espec&&C.salaDe(dr.y)===sh){const ul=Math.hypot(dr.dirX,dr.dirY)||1,ux=dr.dirX/ul,uy=dr.dirY/ul,ox=dr.x,oy=dr.y-17*C.dragon.k,dx=h.x-ox,dy=(h.y-22)-oy,dist=Math.hypot(dx,dy)||1;
    let da=Math.abs(Math.atan2(dy,dx)-Math.atan2(uy,ux));if(da>Math.PI)da=2*Math.PI-da;
    if(dr.firing&&dist<C.lanza.alcance+25&&da<C.lanza.cono+.3+.15*lf('fuego'))pon({k:'fuego',...ray(ox,oy,ux,uy),dist},dist<85?.25:.5); // lanzallamas: sale del cono
    if(K.cargando&&K.t>.3-.2*lf('cañon')&&dist<C.canon.alcance+40&&da<.28)pon({k:'cañon',...ray(ox,oy,ux,uy)},.55); // ve cómo cargas el cañón apuntándole y se quita de la línea
    if(A.t>0&&dist<A.alcance+20&&da<A.cono+.3)pon({k:'aleteo',...ray(ox,oy,ux,uy)},.2); // aleteo: sale del cono de viento
    if(dr.dashT>0&&dr.dashV&&dist<150&&dx*dr.dashV.x+dy*dr.dashV.y>0&&Math.abs(dx*dr.dashV.y-dy*dr.dashV.x)<40)pon({k:'dash',...ray(dr.x,dr.y,dr.dashV.x,dr.dashV.y)},.25);}
   for(const f of TS.fx){if(f.sala!==sh)continue;
    if(f.k==='ant'&&f.ox!==undefined&&(f.on||(lf('ant')>.4&&f.t>.3))){const bx=Math.cos(f.a),by=Math.sin(f.a),rx=h.x-f.ox,ry=h.y-12-f.oy,al=rx*bx+ry*by,sd=-rx*by+ry*bx;
     if(al>-30&&al<(f.L||340)+60&&Math.abs(sd)<70){const pn=!!(f.hit&&f.hit.has(h))||h.flash>0;pon({k:'ant',...ray(f.ox,f.oy,bx,by),panic:pn},.15);}} // aliento antiguo: sale del haz; si ya le dio, escapa YA (dash o corriendo)
    if(f.k==='mor'&&f.t<.85){const cx0=dr.x+f.vx*90,cy0=dr.y-16+f.vy*60;if(Math.hypot(h.x-cx0,h.y-12-cy0)<115)pon({k:'mor',...ray(dr.x,dr.y,f.vx,f.vy),panic:false},.3);}} // mordida: se aparta de la zona de las fauces
   {const b=K.bola;if(b&&K.sala===sh){const l=Math.hypot(b.dx,b.dy*.8)||1,vx=b.dx/l*C.canon.vel,vy=b.dy*.8/l*C.canon.vel,rx=b.x-h.x,ry=b.y-h.y,v2=vx*vx+vy*vy||1,t0=-(rx*vx+ry*vy)/v2;
    if(t0>0&&t0<.8&&Math.hypot(rx+vx*t0,ry+vy*t0)<44+16*b.f)pon({k:'bola',...ray(b.x,b.y,vx/Math.sqrt(v2),vy/Math.sqrt(v2))},t0);}} // bola del cañón: se aparta de su trayectoria (explota al tocarlo)
   if(amen&&!h.ep)h.ep={k:amen.k,v:h.vida};if(!amen&&h.ep){const hurt=h.vida<h.ep.v-1;JU.aprende(h,h.ep.k,hurt?2:1,hurt);h.ep=null;} // aprende de cada ataque: esquivarlo suma, que le peguen suma más y cambia de lado
   if(amen){if(h.rt===0)h.rtN=amen.panic?0:E.reac*(.7+Math.random()*.9)*(1-.55*lf(amen.k));h.rt+=dt;if(h.rt>=h.rtN){ // reaccionó (tiempo de reacción distinto cada vez, como una persona)
     const ex=amen.ex,ey=amen.ey,urgente=amen.panic||tt<.3||amen.k==='m'||amen.k==='aleteo'||amen.k==='dash'||(amen.k==='fuego'&&(h.flash>0||amen.dist<85));
     if(amen.panic&&!JU.dashOk(h)&&h.pot.vel>0&&h.velT<=0&&h.potCd<=0){h.pot.vel--;h.velT=E.velDur;JU.bebe(h,'¡VELOCIDAD!','#ffd23c','vel');} // sin dash: poción de velocidad para huir
     if(JU.dashOk(h)&&urgente){h.dashT=E.dashDur;h.dashV={x:ex,y:ey};JU.gasta(h);h.est='persigue';h.t=0;h.pu=null;h.lado=-h.lado;S.dash&&S.dash();h.rt=0;JU.dice(h,['¡Casi!','¡Jaja!','Lento','¡Uy!'],.45);return;}
     h.x+=ex*E.vel*(h.velT>0?E.velMult:1)*(amen.panic?2.1:1.5)*dt;h.y+=ey*E.vel*(amen.panic?2.1:1.5)*dt;h.mov=true; // sin dash: paso lateral (más rápido si ya le dieron)
     }}else h.rt=0;
   // --- movimiento normal (soldado) + velocidad extra ---
   if(mal&&h.pot.p30+h.pot.full>0&&cerca<90){const dx=h.x-cx,dy=h.y-cy,l=Math.hypot(dx,dy)||1;h.x+=dx/l*E.vel*1.2*dt;h.y+=dy/l*E.vel*.9*dt;} // herido con pociones: se aleja para beber con calma
   // --- HIT & RUN: tras golpear se aparta en arco (strafe) mirando al enemigo; si lo agobian, dash de desenganche; si el esbirro acaba de fallar, entra veloz a castigar ---
   if(h.est==='recupera'&&h.estP!=='recupera')h.kiteT=.55+Math.random()*.2;h.estP=h.est;
   let ne=null,nd=1e9,nn=0;for(const e of es){if(e.muerto||e.ctl||e.desp>0||C.salaDe(e.y)!==sh)continue;const d=Math.hypot(e.x-h.x,e.y-h.y);if(d<130)nn++;if(!e.arq&&d<nd){nd=d;ne=e;}}
   if(h.kiteT>0&&ne&&nd<170){h.kiteT-=dt;const dx=h.x-ne.x,dy=h.y-ne.y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l;
    if(JU.dashOk(h)&&nd<75&&(pct<.7||nn>=2||h.dCh>=2)){h.dashT=E.dashDur;h.dashV={x:ux*.85-uy*h.lado*.5,y:uy*.85+ux*h.lado*.5};JU.gasta(h);h.est='persigue';h.t=0;h.lado=-h.lado;S.dash&&S.dash();JU.dice(h,['¡Hit & run!','¡Fuera!'],.4);return;}
    const v=E.vel*(h.velT>0?E.velMult:1)*1.1;h.x+=(ux+(-uy)*h.lado*.5)*v*dt;h.y+=(uy+ux*h.lado*.5)*v*.8*dt;h.mov=true;h.face=ne.x>h.x?1:-1;h.t+=dt;h.flash=Math.max(0,h.flash-dt);h.fc=Math.max(0,h.fc-dt);
    if(h.est==='recupera'&&h.t>=E.recupera){h.est='persigue';h.t=0;}
    h.x+=h.kx*dt;h.y+=h.ky*dt;{const f=Math.pow(.01,dt);h.kx*=f;h.ky*=f;}JU.fija(h,yA);return;}
   else h.kiteT=0;
   if(ne&&(ne.est==='tajo'||ne.est==='recupera')&&nd<150&&h.est==='persigue'){const dx=ne.x-h.x,dy=ne.y-h.y,l=Math.hypot(dx,dy)||1;h.t=Math.max(h.t,E.pausa);h.x+=dx/l*E.vel*.8*dt;h.y+=dy/l*E.vel*.6*dt;} // contraataque: el esbirro acaba de fallar
   const tg=JU.objetivo(h,dr,es);
   if(h.thCd<=0&&h.est==='persigue'&&tg&&C.salaDe(tg.y)===sh){const dx=tg.x-h.x,dy=tg.y-h.y,d=Math.hypot(dx,dy)||1;if(d>110&&d<300&&Pos.bloqueo(h,tg,es)===0){ // ataque a distancia: daga arrojadiza (enfriamiento C.jugador.lanzaCd)
     h.face=dx>0?1:-1;h.thCd=E.lanzaCd;flechas.push({x:h.x+h.face*12,y:h.y,vx:dx/d*340,vy:dy/d*340,t:0,d:E.dano*1.8*h.dm,sa:sh,daga:true});S.ctx&&S.ruidoFx&&S.ruidoFx(.12,2800,900,.4,'bandpass',.6);}}
   const x0=h.x,y0=h.y;org(dt,tg,fx,tg===dr?es:[]);
   {const mx=h.x-x0,my=h.y-y0;if(h.est==='persigue'&&Math.hypot(mx,my)>.01){const sw=Math.sin(h.t*2.2+h.fase)*.32;h.x+=-my*sw;h.y+=mx*sw;}} // no camina recto: serpentea un poco
   if(h.velT>0){h.x+=(h.x-x0)*(E.velMult-1);h.y+=(h.y-y0)*(E.velMult-1);}
  };},
 dashOk:h=>h.dCh>=1&&h.dGap<=0,
 gasta:function(h){if(h.dCh>=2)h.dRec=0;h.dCh--;h.dGap=C.jugador.dashGap;}, // 2 cargas de dash; la 2ª se puede usar a los 0.2 s (para encadenar esquiva + hit & run)
 objetivo:function(h,dr,es){const sh=C.salaDe(h.y),c=es.filter(e=>!e.muerto&&!e.ctl&&!(e.desp>0)&&C.salaDe(e.y)===sh);if(!c.length)return dr;if(!dr.espec&&C.salaDe(dr.y)===sh&&Math.hypot(dr.x-h.x,dr.y-h.y)<80)return dr;
  const a=c.filter(e=>e.arq),pool=a.length?a:c;let b=pool[0];for(const e of pool)if(e.vida<b.vida)b=e;if(h.tg&&pool.includes(h.tg)&&h.tg.vida<=b.vida*1.3)b=h.tg;h.tg=b;return b;}, // caza primero a los arqueros y, si no hay, al esbirro con menos vida
 fija:function(h,yA){const s=C.sala,r=C.jugador.r;h.x=Math.max(s.x+r,Math.min(s.x+s.w-r,h.x));h.y=Math.max(s.y+r+10,Math.min(s.y+s.h-r,h.y));C.chocar(h,yA);Pos.piso(h,yA);},
 lf:(h,k)=>Math.min(1,(h.xp[k]||0)/8),
 nivel:h=>Math.min(5,Math.floor(Object.values(h.xp).reduce((a,b)=>a+b,0)/6)),
 aprende:function(h,k,n,hurt){const a=h.xp[k]||0;h.xp[k]=a+n;if(hurt)h.lado=-h.lado;if(Math.floor((a+n)/4)>Math.floor(a/4)){h.sayCd=0;JU.dice(h,['Ya lo pillé','Lo sé'],1);}}, // cada 4 puntos en un tipo de ataque dice que lo entendió
 revive:function(h){h.pot.rev--;h.pot.p30=2;h.pot.vel=2;h.vida=h.vidaMax*.5;h.beb=h.bebT;h.bebK='rev';h.ft={txt:'¡REVIVE!',col:'#d9a8ff',t:0};h.sayCd=0;JU.dice(h,['¡Aún no!','Otra vez'],1);h.dCh=2;h.dGap=0;S.alarma&&S.alarma();},
 dice:function(h,lista,prob){if(h.sayCd>0||Math.random()>=prob)return;h.say={txt:lista[Math.floor(Math.random()*lista.length)],t:0,d:2.1};h.sayCd=5;}, // globo de chat (con enfriamiento)
 bebe:function(h,txt,col,k){h.beb=h.bebT;h.bebK=k;h.potCd=1.4;h.ft={txt,col,t:0};S.moneda&&S.moneda();JU.dice(h,k==='full'?['Menos mal']:k==='vel'?['¡Turbo!','¡Corre!']:['Glup','Ahh'],.5);},
 // Animación de beber: sube la botella a la boca, la inclina y el líquido baja; burbujas y chispas del color de la poción, anillo de luz en los pies.
 dibBebe:function(g,h,capa){const k=h.bebK,col=k==='rev'?'#c58cff':k==='full'?'#e0504a':k==='vel'?'#ffd23c':'#5ad06a',luz=k==='rev'?'200,150,255':k==='full'?'255,110,100':k==='vel'?'255,226,90':'110,235,130',p=1-h.beb/h.bebT,f=h.face;
  const e=u=>u*u*(3-2*u),sube=e(Math.min(1,p/.25)),baja=e(Math.max(0,Math.min(1,(p-.78)/.22))),al=sube-baja,incl=al*(p>.25&&p<.78?1:Math.min(1,al));
  g.save();
  if(capa===0){ // detrás: halo y anillo en el suelo
   const a=Math.sin(Math.min(1,p)*Math.PI);const gr=g.createRadialGradient(h.x,h.y-24,4,h.x,h.y-24,44);gr.addColorStop(0,'rgba('+luz+','+(.5*a)+')');gr.addColorStop(1,'rgba('+luz+',0)');g.fillStyle=gr;g.beginPath();g.arc(h.x,h.y-24,44,0,7);g.fill();
   g.strokeStyle='rgba('+luz+','+(.8*(1-p))+')';g.lineWidth=2.5;g.beginPath();g.ellipse(h.x,h.y+2,10+p*30,4+p*11,0,0,7);g.stroke();
  }else{ // delante: botella + burbujas + chispas
   const bx=h.x+f*(11-3*al),by=h.y-14-al*21,ang=f*(-incl*2.1); // tumba hacia la boca
   g.save();g.translate(bx,by);g.rotate(ang);
   const lv=p<.25?1:p>.78?.12:1-(p-.25)/.53*.88; // nivel del líquido
   g.fillStyle='rgba(215,240,255,.55)';g.strokeStyle='#0d0a12';g.lineWidth=1.5;
   g.beginPath();g.moveTo(-2,-9);g.lineTo(2,-9);g.lineTo(2,-5);g.quadraticCurveTo(6.5,-3,6.5,2);g.lineTo(6.5,5);g.quadraticCurveTo(6.5,8,3.5,8);g.lineTo(-3.5,8);g.quadraticCurveTo(-6.5,8,-6.5,5);g.lineTo(-6.5,2);g.quadraticCurveTo(-6.5,-3,-2,-5);g.closePath();g.fill();
   g.save();g.clip();g.fillStyle=col;g.fillRect(-8,8-14*lv,16,16);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(-8,8-14*lv,16,1.6);g.restore();
   g.stroke();g.fillStyle='#8a5a2a';g.fillRect(-2.6,-12,5.2,3.6);g.strokeRect(-2.6,-12,5.2,3.6);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(-4.6,0,1.8,5);
   g.restore();
   // burbujas que suben desde la botella y chispas alrededor
   const nb=k==='full'?9:6;for(let i=0;i<nb;i++){const u=(p*1.6+i/nb)%1,a=Math.sin(u*Math.PI),x=h.x+Math.sin(i*2.3+p*6)*(14+i%3*4),y=h.y-10-u*46;g.globalAlpha=a;
    if(k==='vel'){g.strokeStyle='rgba('+luz+',.9)';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x-f*7,y+3);g.stroke();}
    else if(i%2){g.fillStyle='rgba('+luz+',.95)';const r=2.2+a*1.6;g.fillRect(x-r/3,y-r,r*.66,r*2);g.fillRect(x-r,y-r/3,r*2,r*.66);} // crucecitas de curación
    else{g.strokeStyle='rgba('+luz+',.9)';g.lineWidth=1.3;g.beginPath();g.arc(x,y,1.8+a*1.8,0,7);g.stroke();}}
  }
  g.restore();}
};

// ===== Panel EVENTOS (EVT): entrar/salir del modo TEST y forzar eventos para probarlos (solo con el modo TEST activo) =====
const EVT={abierto:false,bBtn:{x:112,y:84,w:74,h:28},bCerrar:{x:110,y:578,w:140,h:34},bTest:{x:40,y:176,w:280,h:40}};
EVT.bFor=i=>({x:226,y:288+i*82+30,w:84,h:32});
EVT.tocar=function(x,y){const p={x,y};
 if(dentro(p,EVT.bCerrar)||x<10||x>350||y<30||y>630){EVT.abierto=false;return;}
 if(dentro(p,EVT.bTest)){EVT.abierto=false;if(TS.activo())TS.salir();else TS.entrar();return;}
 EV.lista.forEach((e,i)=>{if(dentro(p,EVT.bFor(i))){if(!TS.activo()){aviso={txt:'Entra al modo TEST para forzar eventos',t:2};return;}if(EV.forzar(e.id)){EVT.abierto=false;aviso={txt:'Evento: '+e.nombre,t:2};}}});};
EVT.boton=function(g){if(DG.activo())return;const b=EVT.bBtn,on=TS.activo();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle=on?'#2f6a3a':'#2a2530';g.fill();g.strokeStyle=on?'#7dff8a':'#ffb84a';g.lineWidth=1.8;g.stroke();
 g.fillStyle='#ffb84a';g.beginPath();g.moveTo(b.x+13,b.y+6);g.lineTo(b.x+8,b.y+16);g.lineTo(b.x+13,b.y+16);g.lineTo(b.x+11,b.y+23);g.lineTo(b.x+19,b.y+12);g.lineTo(b.x+14,b.y+12);g.lineTo(b.x+17,b.y+6);g.closePath();g.fill(); // rayo
 g.fillStyle='#fff3d8';g.font='11px '+FT;g.textAlign='left';g.fillText('EVENTOS',b.x+23,b.y+18);};
EVT.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'EVENTOS',TS.activo()?'Modo TEST activo':'Modo test y eventos de oleada');
 const on=TS.activo();
 g.beginPath();g.roundRect(28,98,304,128,12);g.fillStyle='#2a1c2e';g.fill();g.strokeStyle=on?'#7dff8a':'#ffb84a';g.lineWidth=2.2;g.stroke();
 fx(g,'MODO TEST',44,124,on?'#7dff8a':'#ffe9b8',16);
 fx(g,'Una sola sala grande; los héroes van directo',44,146,'#cfc0d8',10);fx(g,'a atacarte (sin robar). No guarda tu partida.',44,160,'#cfc0d8',10);
 btn(g,EVT.bTest,{txt:on?'SALIR DEL TEST':'ENTRAR AL TEST',col:on?['#e0705a','#a8362a','#4a110e']:['#7ad04a','#3f8a24','#1a4a10']});
 fx(g,'EVENTOS DE OLEADA',44,262,'#ffe9b8',13);
 EV.lista.forEach((e,i)=>{const y=288+i*82;g.beginPath();g.roundRect(28,y,304,74,12);g.fillStyle='#2f2236';g.fill();g.strokeStyle='#6a5a70';g.lineWidth=1.6;g.stroke();
  fx(g,e.nombre.replace('¡','').replace('!',''),44,y+24,'#fff',15);fx(g,e.desc||'',44,y+44,'#cfc0d8',10);fx(g,'desde la oleada '+e.desde+' · '+Math.round(e.prob*100)+'%',44,y+62,'#9a8aa4',9);
  btn(g,EVT.bFor(i),{txt:'FORZAR',on,col:['#f2c230','#c4860f','#6a440a']});});
 if(!on)fx(g,'Para forzar un evento entra primero al TEST',C.W/2,552,'#ffb84a',10,'center');
 botonX(g,EVT.bCerrar);avisoPanel(g,566);};
{const b0=DG.botones;DG.botones=function(g){b0(g);EVT.boton(g);};}
