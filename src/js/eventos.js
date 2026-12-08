// ===== EVENTOS ALEATORIOS (entre oleadas) =====
// Cada evento es una entrada de EV.lista: {id, nombre, desde (oleada mínima), prob (0-1), ok() (¿se puede dar?), inicia() (lo ejecuta)}.
// Al terminar una oleada (oleadaNueva) EV.sortea() prueba los eventos en orden; si sale uno, tras 2 s se ejecuta y ESA es la oleada siguiente (no llegan héroes normales; sin recompensas extras por ahora).
// Para añadir un evento: una entrada más en EV.lista.
const EV={
 lista:[
  {id:'emboscada',nombre:'¡Emboscada!',desde:2,prob:.2,
   ok:()=>C.estado.salas>1, // necesita al menos una sala además de la de entrada (la del Héroe)
   inicia:()=>{ // 2 soldados en cada sala menos la de la entrada (sala 0)
    const s=C.sala;let n=0;
    for(let k=1;k<C.estado.salas;k++){
     const y0=C.divs[k-1],y1=k<C.divs.length?C.divs[k]-C.pared:s.y+s.h;
     for(let j=0;j<2;j++){const h=Heroe(C.estado.oleada,hs.length,'soldado');h.emb=true;h.x=s.x+60+Math.random()*(s.w-120);h.y=y0+30+Math.random()*Math.max(10,y1-y0-80);EV.cola.push({t:.3+Math.random()*3.4,h});n++;}
    }
    S.alarma&&S.alarma();}},
  {id:'jugador',nombre:'¡El jugador!',desde:3,prob:.12,ok:()=>true, // un solo héroe-jugador: esquiva, hace dash y se cura (inventario limitado)
   inicia:()=>{hs.push(Heroe(C.estado.oleada,hs.length,'jugador'));aviso={txt:'¡Un JUGADOR entra a tu mazmorra!',t:3};S.alarma&&S.alarma();}}
 ],
 quedan:()=>hs.filter(h=>h.emb&&!h.muerto).length+EV.cola.length, // emboscadores vivos: mientras haya, se muestra el aviso
 cola:[], // emboscadores que aún no han llegado: entran uno a uno con tiempos desiguales
 pend:null, // evento ya elegido que espera su retraso (2 s tras terminar la oleada anterior)
 sortea:function(forzar){if(DG.activo())return false;const o=C.estado.oleada;
  for(const e of EV.lista){if(forzar&&forzar!==e.id)continue;if(!forzar&&(o<e.desde||Math.random()>=e.prob))continue;if(!e.ok())continue;EV.pend={e,t:2};return e.id;}
  return false;},
 tick:function(dt){for(const c of EV.cola)c.t-=dt;if(EV.cola.some(c=>c.t<=0)){for(const c of EV.cola)if(c.t<=0)hs.push(c.h);EV.cola=EV.cola.filter(c=>c.t>0);}const q=EV.pend;if(!q)return;q.t-=dt;if(q.t<=0){EV.pend=null;q.e.inicia();}} // se llama cada cuadro de juego
};

// ===== EL JUGADOR (héroe-evento) =====
// Se envuelve actualizar/dano/dibujar del Heroe normal: ataca y avanza como un soldado, pero además:
//  - esquiva flechas (pasos laterales o dash) y golpes cuerpo a cuerpo (dash/retroceso) con un pequeño tiempo de reacción (C.jugador.reac);
//  - dash propio (dashVel/dashDur, recarga dashCd) con invulnerabilidad breve; no puede esquivar si ya está golpeando (tajo);
//  - inventario limitado: 1 cura total, 2 pociones de +30 vida, 1 poción de velocidad temporal. Bebe cuando no hay enemigos cerca (o si está muy mal).
const JU={
 ajusta:function(h){const E=C.jugador;h.pot={full:1,p30:2,vel:1};h.dCd=1;h.dashT=0;h.dashV=null;h.velT=0;h.beb=0;h.potCd=0;h.rt=0;h.ev=null;h.inv0=0;h.gh=[];h.lado=1;
  const org=h.actualizar,dano0=h.dano,dib0=h.dibujar;
  h.dano=function(d,cont){if(h.inv0>0)return;dano0(d,cont);}; // invulnerable durante el dash
  h.dibujar=function(g){if(h.muerto)return;
   for(const q of h.gh){const c=Object.create(h);c.x=q.x;c.y=q.y;c.flash=0;g.save();g.globalAlpha=Math.max(0,.4*(1-q.t/.28));D.heroe(g,c);g.restore();}
   dib0(g);
   g.fillStyle='#8fe3ff';g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=3;g.font='10px '+FT;g.textAlign='center';g.strokeText('JUGADOR',h.x,h.y-78);g.fillText('JUGADOR',h.x,h.y-78);
   const it=[];for(let i=0;i<h.pot.full;i++)it.push('#e0504a');for(let i=0;i<h.pot.p30;i++)it.push('#5ad06a');for(let i=0;i<h.pot.vel;i++)it.push('#ffd23c');
   it.forEach((c,i)=>{const x=h.x+(i-(it.length-1)/2)*9,y=h.y-67;g.fillStyle=c;g.strokeStyle='#000';g.lineWidth=1.3;g.beginPath();g.arc(x,y,3.6,0,7);g.fill();g.stroke();});
   if(h.beb>0){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();g.arc(h.x,h.y-14,18-h.beb*14,0,7);g.stroke();}
   if(h.dCd<=0){g.fillStyle='#8fe3ff';g.beginPath();g.arc(h.x+17,h.y-67,2.4,0,7);g.fill();}}; // punto celeste = dash listo
  h.actualizar=function(dt,dr,fx,es){
   h.dCd=Math.max(0,h.dCd-dt);h.potCd=Math.max(0,h.potCd-dt);h.inv0=Math.max(0,h.inv0-dt);h.velT=Math.max(0,h.velT-dt);h.beb=Math.max(0,h.beb-dt);
   for(const q of h.gh)q.t+=dt;h.gh=h.gh.filter(q=>q.t<.28);
   const sh=C.salaDe(h.y),s=C.sala,yA=h.y;
   const arr=[];for(const e of es)if(!e.muerto&&!e.ctl&&!(e.desp>0))arr.push(e);if(!arr.includes(dr)&&!dr.espec)arr.push(dr);
   let cerca=1e9,cx=0,cy=0;for(const e of arr){const d=Math.hypot(e.x-h.x,e.y-h.y);if(C.salaDe(e.y)===sh&&d<cerca){cerca=d;cx=e.x;cy=e.y;}}
   if(h.dashT>0){ // en pleno dash: solo se mueve él
    h.dashT-=dt;h.x+=h.dashV.x*E.dashVel*dt;h.y+=h.dashV.y*E.dashVel*.8*dt;h.mov=true;if(h.dashV.x)h.face=h.dashV.x>0?1:-1;
    if(Math.random()<.9)h.gh.push({x:h.x,y:h.y,t:0});
    h.kx=h.ky=0;h.x=Math.max(s.x+E.r,Math.min(s.x+s.w-E.r,h.x));h.y=Math.max(s.y+E.r+10,Math.min(s.y+s.h-E.r,h.y));C.chocar(h,yA);Pos.piso(h,yA);return;}
   if(h.beb>0){h.mov=false;h.flash=Math.max(0,h.flash-dt);h.x+=h.kx*dt;h.y+=h.ky*dt;const f=Math.pow(.01,dt);h.kx*=f;h.ky*=f;return;} // bebiendo: quieto un instante (vulnerable)
   // --- pociones ---
   const pct=h.vida/h.vidaMax,peligro=cerca<90,mal=pct<.3;
   if(h.potCd<=0&&(!peligro||pct<.22)){
    if(h.pot.full>0&&pct<.28){h.pot.full--;h.vida=h.vidaMax;JU.bebe(h,'¡CURA TOTAL!','#e0504a');}
    else if(h.pot.p30>0&&h.vida<=h.vidaMax-E.curaP&&pct<.6){h.pot.p30--;h.vida=Math.min(h.vidaMax,h.vida+E.curaP);JU.bebe(h,'+'+E.curaP,'#5ad06a');}
    else if(h.pot.vel>0&&h.velT<=0&&(pct<.5||(cerca<200&&dr.vida>0&&C.salaDe(dr.y)===sh&&Math.random()<dt*.5))){h.pot.vel--;h.velT=E.velDur;JU.bebe(h,'¡VELOCIDAD!','#ffd23c');}
    if(h.beb>0)return;}
   // --- amenazas ---
   let amen=null,tt=9,ur=false;
   for(const f of flechas){if(!f.ally||f.dead||f.sa!==sh)continue;const rx=f.x-h.x,ry=f.y-h.y,v2=f.vx*f.vx+f.vy*f.vy||1,t0=-(rx*f.vx+ry*f.vy)/v2;if(t0<0||t0>.55)continue;const mx=rx+f.vx*t0,my=ry+f.vy*t0;if(Math.hypot(mx,my)<24&&t0<tt){tt=t0;amen={k:'f',f,mx,my};}}
   if(!amen)for(const e of es){if(e.muerto||e.ctl||C.salaDe(e.y)!==sh)continue;if(e.est==='alza'&&Math.hypot(e.x-h.x,e.y-h.y)<(e.arq?0:92)){const d=Math.hypot(e.x-h.x,e.y-h.y);amen={k:'m',e,d};tt=.2;break;}}
   if(amen&&h.est!=='tajo'){h.rt+=dt;if(h.rt>=E.reac){ // reaccionó
     let ex,ey;
     if(amen.k==='f'){const f=amen.f,l=Math.hypot(f.vx,f.vy)||1,px=-f.vy/l,py=f.vx/l,sg=(amen.mx*px+amen.my*py)>=0?-1:1;ex=px*sg;ey=py*sg;} // perpendicular a la flecha, hacia el lado donde ya iba a pasar de largo
     else{const dx=h.x-amen.e.x,dy=h.y-amen.e.y,l=Math.hypot(dx,dy)||1;ex=dx/l+(-dy/l)*h.lado*.6;ey=dy/l+(dx/l)*h.lado*.6;const m=Math.hypot(ex,ey)||1;ex/=m;ey/=m;} // golpe cuerpo a cuerpo: se echa atrás en diagonal
     const urgente=tt<.3||amen.k==='m';
     if(h.dCd<=0&&urgente&&(amen.k==='f'||Math.random()<.75)){h.dashT=E.dashDur;h.dashV={x:ex,y:ey};h.dCd=E.dashCd;h.inv0=E.dashDur+.08;h.est='persigue';h.t=0;h.pu=null;h.lado=-h.lado;S.dash&&S.dash();h.rt=0;return;}
     h.x+=ex*E.vel*(h.velT>0?E.velMult:1)*1.5*dt;h.y+=ey*E.vel*1.5*dt;h.mov=true; // sin dash: paso lateral (si la flecha está muy cerca ya no llega)
     }}else if(!amen)h.rt=0;
   // --- movimiento normal (soldado) + velocidad extra ---
   if(mal&&h.pot.p30+h.pot.full>0&&peligro&&cerca<1e9){const dx=h.x-cx,dy=h.y-cy,l=Math.hypot(dx,dy)||1;h.x+=dx/l*E.vel*1.2*dt;h.y+=dy/l*E.vel*.9*dt;} // herido con pociones: se aleja para poder beber
   const x0=h.x,y0=h.y;org(dt,dr,fx,es);
   if(h.velT>0){h.x+=(h.x-x0)*(E.velMult-1);h.y+=(h.y-y0)*(E.velMult-1);}
  };},
 bebe:function(h,txt,col){h.beb=.5;h.potCd=1.4;h.est='persigue';h.t=0;h.pu=null;h.mov=false;txs.push({x:h.x,y:h.y-82,t:0,txt});}
};
