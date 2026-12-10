// Bucle principal: oleadas de héroes, oro, compra de salas, cámara que sigue al dragón y reinicio.
const cv=document.getElementById('c'),g=cv.getContext('2d'),cam={x:0,y:0};let MAPA,Q=1;
// Nitidez: el lienzo se dibuja a la resolución real de la pantalla (como Dragoncito), no a 360x640 estirado.
function ajustar(){const dpr=Math.min(devicePixelRatio||1,2),k=Math.min(innerWidth/C.W,innerHeight/C.H);
 cv.style.width=C.W*k+'px';cv.style.height=C.H*k+'px';Q=k*dpr;cv.width=Math.round(C.W*Q);cv.height=Math.round(C.H*Q);MAPA=D.mapa(Q);}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(ajustar,150);});ajustar();
let perdida=1,flechas=[],pots=[],dr,es,hs,cola,sp,limpia,fxs,txs,est,t=0,ult=0,tFin=0,espera=0,aviso={txt:'',t:0};
function iniciar(){
 const s=C.sala;
 dr={x:s.x+s.w/2,y:s.y+s.h-108,vx:0,vy:0,t:0,dirX:1,dirY:0,firing:false,face:1,vida:ARB.vmax(),vidaMax:ARB.vmax(),esb:false,espec:false,ce:null,ast:'idle',at:0,flash:0,dashT:0,dashCd:0,inv:0,kx:0,ky:0,dano:d=>{if(dr.espec||dr.inv>0)return;if(TS.fx.some(f=>f.k==='mor'))d*=.1;if(dr.ce){dr.ce.vida-=d;dr.vida=dr.ce.vida;}else dr.vida-=d;dr.flash=.15;S.golpe();}};
 pots=[];flechas=[];SP.l=[];BU.fx=[];BU.crema=0;oleadaNueva(true);fxs=[];txs=[];est='jugando';espera=0;L.reset();A.reset();K.reset();IN.tap=false;IN.compra=false;C.puertas=[];if(DG.activo())DG.preparar();
}
// Oleada: de 1 a 3 soldados (sube 1 cada 2 oleadas), entran separados 1.6 s.
const tipoHeroe=()=>{const o=C.estado.oleada,L=['soldado'];if(o>=2)L.push('lanza');if(o>=4)L.push('arquero');if(o>=5)L.push('escudo');if(o>=7)L.push('mago');return L[Math.floor(Math.random()*L.length)];}; // cada héroe es de un tipo al azar con la MISMA probabilidad entre los ya desbloqueados: lancero desde la oleada 2, arquero desde la 4, escudero desde la 5 (ninguno forzado)
const nSold=()=>Math.min(4,1+((C.estado.oleada-1)>>1));
function esbirrosNuevos(){es=[];const s=C.sala,cx=s.x+s.w/2;for(let i=0;i<C.estado.esb;i++){const e=Esbirro(i),so=CU.salaOrden(i);
  if(so!==null){const L=CU.limites(so);e.x=cx+(CU.puesto(i)?62:-62);e.y=(L.t+L.b)/2;} // empiezan en su sala, no junto al dragón
  es.push(e);}C.esbVivos=es;}
function esbirrosSigue(){if(!es||es.length!==C.estado.esb){esbirrosNuevos();return;}for(const e of es){e.muerto=false;e.vida=e.vidaMax;e.est='sigue';e.t=0;e.flash=0;}} // entre oleadas se quedan donde están (reviven curados)
function oleadaNueva(nuevos){if(nuevos)esbirrosNuevos();else esbirrosSigue();hs=[];EV.cola=[];EV.pend=null;cola=nSold();sp=0;limpia=false;espera=0;if(!nuevos&&C.modo==='normal'&&EV.sortea()){cola=0;} // si sale un evento, ESA es la oleada: no llegan héroes normales
}
const chispa=(x,y,tipo)=>{if(tipo==='humo')fxs.push({x,y,t:0,tipo});}; // sin chispas de golpe (el parpadeo del soldado ya marca el impacto)
function comprar(){
 const E=C.estado,c=C.costo();
 if(E.salas>=C.eco.max){aviso={txt:'Mazmorra al máximo',t:1.6};return;}
 if(E.oro<c){aviso={txt:'Te falta oro: '+(c-E.oro),t:1.6};return;}
 if(!conf2('sala',' Toca OTRA VEZ para comprar la sala ('+c+' oro)'))return; // doble toque: evita compras por accidente
 const antes=C.sala.h;E.oro-=c;E.salas++;C.recalc();desplazar(C.sala.h-antes,0); // la nueva sala va arriba: todo baja
 S.sala();MAPA=D.mapa(Q);C.guardar();aviso={txt:'¡Nueva sala! Mazmorra: '+E.salas+' salas',t:2.2};
}
function desplazar(dy,dx){for(const e of[dr,...(PET.p?[PET.p]:[]),...hs,...es,...pots,...C.estado.cuerpos,...C.estado.deco,...fxs,...L.p,...txs,...(K.bola?[K.bola]:[])]){e.y+=dy;e.x+=dx;}K.sala=C.salaDe(dr.y);}
function moverCal(i,r,sd){ // cambia un calabozo (con sus presos) a otra sala o al otro lado, gratis
 const E=C.estado,sa=C.sala;if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 const antes=sa.x;E.cal[i]={r,s:sd};C.recalc();desplazar(0,C.sala.x-antes);const s=C.sala;if(dr.x<s.x||dr.x>s.x+s.w){dr.x=s.x+s.w/2;}
 S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'Calabozo movido a la sala '+(E.salas-r),t:2};
}
function comprarRit(r,sd){ // el ritual = un cuarto lateral (como el calabozo), máx 1
 const E=C.estado,c=C.alma.ritual.costo;if(E.rit)return;
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 if(E.oro<c){aviso={txt:'Te falta oro: '+(c-E.oro),t:1.6};return;}
 const antes=C.sala.x;E.oro-=c;E.rit={r,s:sd,n:0,p:0,sk:[]};C.recalc();desplazar(0,C.sala.x-antes);
 S.sala();S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'¡Ritual de almas construido!',t:2.2};
}
function moverRit(r,sd){const E=C.estado,q=E.rit;if(!q||(q.r===r&&q.s===sd))return;
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 const antes=C.sala.x;q.r=r;q.s=sd;C.recalc();desplazar(0,C.sala.x-antes);const s=C.sala;if(dr.x<s.x||dr.x>s.x+s.w){dr.x=s.x+s.w/2;}
 S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'Ritual movido a la sala '+(E.salas-r),t:2};
}
function comprarCal(r,sd){ // un calabozo = un cuarto nuevo a un lado de la sala r (0 = la de abajo)
 const E=C.estado,c=C.prision.costo[E.cal.length];
 if(E.cal.length>=C.prision.max){aviso={txt:'Máximo '+C.prision.max+' calabozos',t:1.8};return;}
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 if(E.oro<c){aviso={txt:'Te falta oro: '+(c-E.oro),t:1.6};return;}
 const antes=C.sala.x;E.oro-=c;E.cal.push({r,s:sd});C.recalc();desplazar(0,C.sala.x-antes); // si es el primero de ese lado, el mundo crece y todo se corre
 S.sala();S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'¡Nuevo calabozo en la sala '+(E.salas-r)+'! 2 celdas',t:2.2};
}
function actualizar(dt){TS.tick(dt,dr);if(!DG.activo()&&(CU.ajT=(CU.ajT||0)+dt)>.5){CU.ajT=0;CU.ajustaTodos();}
 IN.leer();const s=C.sala,R=C.dragon.r;
 if(DG.activo()){IN.compra=IN.tienda=IN.eq=IN.mo=IN.cal=IN.ri=IN.sk=IN.ma=false;DG.ctrl();if(est!=='jugando')return;}
 if(IN.compra){IN.compra=false;comprar();}if(IN.tienda){IN.tienda=false;T.abrir();return;}if(IN.eq){IN.eq=false;MN.abre('esbirros');return;}if(IN.mo){IN.mo=false;MN.abre('mochila');return;}if(IN.cal){IN.cal=false;MN.abre('presos');return;}if(IN.stats){IN.stats=false;MN.abre('stats');return;}if(IN.ri){IN.ri=false;MN.abre('ritual');return;}if(IN.sk){IN.sk=false;MN.abre('almacen');return;}if(IN.ma){IN.ma=false;MN.abre('mascotas');return;}
 const l=Math.hypot(IN.dx,IN.dy);dr.t+=dt;const yAntes=dr.y,pAntes={x:dr.x,y:dr.y};
 if(l>.15){dr.vx=IN.dx*C.dragon.vel;dr.vy=IN.dy*C.dragon.vel*.8;if(Math.abs(IN.dx)>.15)dr.face=IN.dx>0?1:-1;const a=Math.atan2(IN.dy,IN.dx);dr.dirX=Math.cos(a);dr.dirY=Math.sin(a);}
 else{dr.vx=dr.vy=0;} // la dirección de disparo se queda donde soltaste el joystick
 const dMax=dr.esb||!C.hab('aleteo')?1:2;if(dr.dashC===undefined||dr.dashC>dMax)dr.dashC=dMax;dr.dMax=dMax;
 if(dr.dashC<dMax){dr.dashCd=Math.max(0,dr.dashCd-dt);if(dr.dashCd<=0){dr.dashC++;if(dr.dashC>=dMax)dr.dashCombo=false;dr.dashCd=dr.dashC<dMax?(dr.esb?C.dashE:C.dash).cd:0;}}
 dr.inv=Math.max(0,dr.inv-dt);
 if(IN.dash){IN.dash=false;if(dr.dashC>=1){const D0=dr.esb?C.dashE:C.dash,ax=dr.dirX,ay=dr.dirY,mini=dMax===2&&dr.dashC===1&&!!dr.dashCombo;if(dr.dashC===dMax)dr.dashCd=D0.cd;dr.dashC--;dr.dashCombo=dMax===2&&!mini&&dr.dashC===1;dr.dashMini=mini;dr.dashV={x:ax,y:ay};dr.dashT=mini?.12:D0.dur;if(mini){A.t=0;A.cd=0;A.usar();}dr.inv=.5;dr.dashHit=new Set();dr.fxd={gh:[],ln:[],ring:{x:dr.x,y:dr.y-10,t:0,a:Math.atan2(ay,ax)},gt:0};S.dash();}} // el dash va hacia donde miras (dirección de disparo)
 if(dr.dashT>0){dr.dashT-=dt;const D0=dr.esb?C.dashE:C.dash,F=dr.fxd;const vm=dr.dashMini?.55:1;dr.vx=dr.dashV.x*D0.vel*vm;dr.vy=dr.dashV.y*D0.vel*.8*vm;if(dr.dashV.x)dr.face=dr.dashV.x>0?1:-1;
  F.gt-=dt;if(F.gt<=0){F.gt=.025;F.gh.push({x:dr.x,y:dr.y,face:dr.face,t:0});}
  for(let i=0;i<2;i++){const o=(Math.random()-.5)*46;F.ln.push({x:dr.x-dr.dashV.x*(10+Math.random()*24)-dr.dashV.y*o,y:dr.y-12-dr.dashV.y*10+dr.dashV.x*o*.6,l:34+Math.random()*50,t:0});}
  for(const h of hs){if(h.muerto||dr.dashHit.has(h)||!DG.misma(h,dr))continue;if(Math.hypot(h.x-dr.x,h.y-dr.y)<D0.alcance+(h.tipo==='lanza'?C.lancero.r:C.heroe.r)){dr.dashHit.add(h);h.dano(D0.dano*(dr.mult||1));h.kx=dr.dashV.x*D0.empuje;h.ky=dr.dashV.y*D0.empuje;h.est='persigue';h.t=-.5;S.dashGolpe();}}}
 if(dr.fxd){const F=dr.fxd;for(const q of F.gh)q.t+=dt;for(const q of F.ln)q.t+=dt;if(F.ring)F.ring.t+=dt;F.gh=F.gh.filter(q=>q.t<.3);F.ln=F.ln.filter(q=>q.t<.22);if(F.ring&&F.ring.t>.3)F.ring=null;if(!F.gh.length&&!F.ln.length&&!F.ring&&dr.dashT<=0)dr.fxd=null;}
 dr.x+=dr.vx*dt;dr.y+=dr.vy*dt;if(dr.dashT>0)dr.kx=dr.ky=0;else{dr.x+=dr.kx*dt;dr.y+=dr.ky*dt;}{const fk=Math.pow(.01,dt);dr.kx*=fk;dr.ky*=fk;}
 if(dr.espec){dr.x=DG.home.x;dr.y=DG.home.y;dr.vx=dr.vy=0;dr.dashT=0;}
 C.limita(dr,R+8,pAntes);if(DG.activo())dr.x=Math.max(s.x+R,Math.min(s.x+s.w-R,dr.x));
 if(DG.activo()&&dr.ce){const k=dr.sala,cx=s.x+s.w/2,lo=k===0?s.y+R+30:C.divs[k-1]+10;let hi=s.y+s.h-12;
  if(k<C.divs.length){const d=C.divs[k],top=d-C.pared-8,aw=C.puerta-10;if(dr.y>top&&Math.abs(dr.x-cx)>aw)dr.y=top;else if(dr.y>top)dr.x=Math.max(cx-aw,Math.min(cx+aw,dr.x));hi=Math.abs(dr.x-cx)<=aw?d-8:top;} // dentro del arco no puedes salir de lado; fuera de él no puedes entrar: nada de saltos
  dr.y=Math.max(lo,Math.min(hi,dr.y));} // el esbirro que controlas no sube ni baja de sala: pared simple
 else if(dr.x>=s.x&&dr.x<=s.x+s.w)C.chocar(dr,yAntes); // dentro de la sala (no en los cuartos laterales: ahí los muros divisores no existen y te lanzaba arriba/abajo). En la Conquista no se entra a los calabozos (cambiaba de sala y perdías el control)
 dr.flash=Math.max(0,dr.flash-dt);aviso.t=Math.max(0,aviso.t-dt);
 if(dr.ce){dr.ce.x=dr.x;dr.ce.y=dr.y;dr.ce.face=dr.face;dr.vida=dr.ce.vida;} // el esbirro que controlas se mueve contigo
 dr.mult=C.bonoEsb(dr);
 if(dr.espec){IN.aleteo=IN.canon=IN.canonSuelta=IN.fire=false;IN.nu=null;S.llamas(false);}
 else if(dr.esb){IN.aleteo=IN.canon=IN.canonSuelta=false;IN.nu=null;DG.melee(dt);}
 else{if(C.oculto()){IN.fire=IN.aleteo=IN.canon=IN.canonSuelta=false;IN.nu=null;K.cargando=false;dr.firing=false;if(!(aviso.t>0))aviso={txt:'No puedes atacar escondido en una sala: ¡defiende la mazmorra!',t:1.6};} // arreglo: antes disparaba desde las salas laterales y los héroes solo esperaban
  S.llamas(dr.firing);L.actualizar(dt,dr,ENT.lista(hs),IN.fire&&!K.cargando,chispa);if(IN.aleteo){IN.aleteo=false;A.usar();}A.actualizar(dt,dr,ENT.lista(hs),chispa);if(IN.canon){IN.canon=false;IN.cT=performance.now();K.usar();}if(IN.canonSuelta){IN.canonSuelta=false;const toque=performance.now()-(IN.cT||0)<C.canon.min*1000;if(toque&&(TS.morder(dr)||TS.encola())){K.cargando=false;K.t=0;S.cargaFin&&S.cargaFin();}else K.soltar(dr);}K.actualizar(dt,dr,ENT.lista(hs),chispa);if(IN.nu){TS.usarId(IN.nu);IN.nu=null;}}
 EV.tick(dt);ENT.tick(dt);ARB.tick(dt);MI.tick(dt);
 if(cola>0&&!MN.tutPausa()){sp-=dt;if(sp<=0){hs.push(DG.activo()?DG.elite(Heroe(DG.nivel,hs.length,DG.grupo[hs.length])):Heroe(C.estado.oleada,hs.length,tipoHeroe()));cola--;sp=DG.activo()?1.1:1.6;}}
 for(const e of es)e.actualizar(dt,dr,hs,chispa);
 PET.tick(dt);GA.tick(dt);BU.tick(dt);SP.tick(dt);
 Rol.asigna();
 for(const he of hs){if(he.muerto)continue;he.actualizar(dt*(he.stun>0?0:he.lento>0?.45:1),dr,chispa,es);
  if(he.vida<=0){he.muerto=true;if(he.tipo==='bufon'){BU.cae(he);continue;}if(!DG.activo()&&C.modo==='normal'&&he.tipo!=='jugador')C.gem.mk=(C.gem.mk|0)+1;if(C.esJ(he.tipo))DG.cuerpoJefe(he.x,he.y,he.tipo);else if(he.tipo==='asedio')AS.rompe(he);else if(!DG.activo()&&he.tipo!=='jugador')CU.nuevo(he.x,he.y,he.tipo);const E=C.estado;if(he.carga&&!DG.activo()){E.oro+=he.carga.oro;if(he.carga.gem){C.gem.n+=he.carga.gem;C.guardarGem();}txs.push({x:he.x,y:he.y-80,t:0,txt:'+'+he.carga.oro+' recuperado'});he.carga=null;}const p=DG.activo()?0:C.premioOro();E.oro+=p;S.muere();S.moneda();if(!DG.activo()&&he.tipo!=='jugador'&&Math.random()<C.pocNaranja()){pots.push({x:he.x,y:he.y,k:'n'});if(pots.length>12)pots.shift();}else if(Math.random()<.1)pots.push({x:he.x,y:he.y}); // 10%: suelta una poción que cura 50%

   if(p>0)txs.push({x:he.x,y:he.y-60,t:0,txt:'+'+p});chispa(he.x,he.y-16,'humo');C.guardar();}}
 separa(dt); // separación firme entre héroes, esbirros y tú (sin amontonarse ni atravesar puertas)
 if(!limpia&&cola===0&&hs.length&&!EV.cola.length&&hs.every(h=>h.muerto)){if(DG.activo()){DG.victoria();return;}limpia=true;espera=3;const E=C.estado;aviso={txt:'¡Oleada '+E.oleada+' superada!',t:2.4};E.oleada++;if(!DG.activo()&&C.modo==='normal'){DG.faltan();C.gem.cqN=Math.min(C.cq.cada,(C.gem.cqN|0)+1);C.guardarGem();}if(!DG.activo()&&C.modo==='normal'){const cu=dr.vidaMax*.1;if(dr.vida<dr.vidaMax){dr.vida=Math.min(dr.vidaMax,dr.vida+cu);txs.push({x:dr.x,y:dr.y-70,t:0,txt:'+'+Math.round(cu)+' vida',vida:1});}}if(C.modo==='normal'){const mo=C.gem.maxOla||0;if(E.oleada>mo){C.gem.maxOla=E.oleada;C.guardarGem();for(const k in C.desbl)if(C.desbl[k]===E.oleada&&E.oleada>mo){aviso={txt:'¡Nueva habilidad: '+C.desblN[k]+'!',t:3.2};S.despierta&&S.despierta();}if(E.oleada===C.cq.desde)aviso={txt:'¡CONQUISTA desbloqueada! Asalta tu mazmorra',t:3.4};}}if(DG.lista())espera=6;C.guardar();}
 for(const f of flechas){f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(C.enMuro(f.x,f.y)||f.t>1.6||f.x<C.sala.x||f.x>C.sala.x+C.sala.w){f.dead=true;if(f.ar&&f.t>.15)SP.boom(f,null);continue;}f.sa=C.salaDe(f.y); // pasa por el arco de la puerta a la otra sala
  if(f.ally){for(const h of hs){if(h.muerto||C.salaDe(h.y)!==f.sa)continue;if(Math.hypot(h.x-f.x,h.y-f.y)<(C.esJ(h.tipo)?22:16)){h.dano(f.d);empuja(h,h.x-f.vx,h.y-f.vy,60);f.dead=true;if(f.ar)SP.boom(f,h);break;}}continue;} // flecha aliada: daña héroes
  for(const e of es){if(e.muerto||e.ctl||e.desp>0)continue;if(Math.hypot(e.x-f.x,e.y-f.y)<15){e.dano(f.d);empuja(e,e.x-f.vx,e.y-f.vy,70);f.dead=true;if(f.ar)SP.boom(f,e);break;}}
  if(!f.dead&&!dr.espec&&Math.hypot(dr.x-f.x,dr.y-f.y)<17){dr.dano(f.d);empuja(dr,dr.x-f.vx,dr.y-f.vy,70);f.dead=true;if(f.ar)SP.boom(f,dr);}}
 flechas=flechas.filter(f=>!f.dead);
 for(let i=pots.length-1;i>=0;i--){const q=pots[i];if(dr.vida<dr.vidaMax&&Math.hypot(q.x-dr.x,q.y-dr.y)<34){const nar=q.k==='n';dr.vida=Math.min(dr.vidaMax,dr.vida+dr.vidaMax*(nar?.3:.5));pots.splice(i,1);S.pocion();aviso={txt:nar?'¡Poción naranja! +30% de vida':'¡Poción! +50% de vida',t:1.8};chispa(dr.x,dr.y-16,'humo');}}
 if(!DG.activo())CU.revisar(dr);for(const pu of C.puertas)pu.fl=Math.max(0,(pu.fl||0)-dt);
 if(limpia&&!MN.tutPausa()){espera-=dt;if(espera<=0)oleadaNueva();}
 fxs.forEach(f=>f.t+=dt);fxs=fxs.filter(f=>f.t<.6);txs.forEach(x=>{x.t+=dt;x.y-=22*dt;});txs=txs.filter(x=>x.t<1.4);
 if(dr.ce)dr.vida=dr.ce.vida;
 if(dr.vida<=0&&!dr.ce&&!dr.espec){est='derrota';tFin=t;if(DG.activo())MN.cq().d++;perdida=C.estado.oleada;const o=C.estado.oleada;if(o>1&&!DG.activo()){const d=Math.min(2,o-1);for(const c of C.estado.cuerpos)c.o-=d;C.estado.oleada=o-d;} // al perder retrocedes solo 2 oleadas (mínimo la 1): conservas oro, salas, objetos, esqueletos y cuerpos (con su edad)
  C.guardar();}
}
// Repulsión entre unidades: corrección suave por cuadro (tope) para que no vibren; en la zona de puertas se limita el empuje lateral (cuello de botella del arco).
function separa(dt){const U=[],s=C.sala,tope=110*dt;
 for(const h of hs)if(!h.muerto)U.push({u:h,r:h.tipo==='asedio'?24:C.esJ(h.tipo)?C.jefe.r+4:12,y0:h.y,h:true});
 for(const e of es)if(!e.muerto&&!e.ctl&&!(e.desp>0))U.push({u:e,r:12,y0:e.y});
 const mueve=(o,ux,uy,p)=>{const lat=Pos.banda(o.u.y)?.3:1;o.u.x+=ux*p*lat;o.u.y+=uy*p;};
 for(let i=0;i<U.length;i++){const A=U[i];
  for(let j=i+1;j<U.length;j++){const B=U[j],R=A.r+B.r+12;let dx=A.u.x-B.u.x,dy=(A.u.y-B.u.y)*1.2,d=Math.hypot(dx,dy);if(d>=R)continue;if(d<.01){dx=Math.random()-.5;dy=Math.random()-.5;d=Math.hypot(dx,dy);}
   const p=Math.min((R-d)*.5,tope),ux=dx/d,uy=dy/d;const ja=C.fijo(A.u.tipo),jb=C.fijo(B.u.tipo);if(!ja)mueve(A,ux,uy,jb?p:p*.5);if(!jb)mueve(B,-ux,-uy,ja?p:p*.5);}  // el jefe es inamovible: los demás lo rodean
  if(!dr.espec&&A.u.tipo!=='jefe'&&A.u.tipo!=='asedio'){const R=A.r+C.dragon.r*.75+6;let dx=A.u.x-dr.x,dy=(A.u.y-dr.y)*1.2,d=Math.hypot(dx,dy);if(d<R){if(d<.01){dx=1;dy=0;d=1;}mueve(A,dx/d,dy/d,Math.min((R-d)*.5,tope));}}} // yo no me muevo: ellos me rodean
 for(const o of U){const u=o.u,m=o.h?(u.tipo==='asedio'?46:C.esJ(u.tipo)?C.jefe.r:12):14;u.x=Math.max(s.x+m,Math.min(s.x+s.w-m,u.x));u.y=Math.max(s.y+m+10,Math.min(s.y+s.h-12,u.y));C.chocar(u,o.y0);if(o.h)Pos.piso(u,o.y0);}} // dentro de la sala y sin cruzar puertas cerradas ni muros
function camara(){const M=C.mundo;
 const vw=C.W/C.zoom,vh=C.H/C.zoom;const T0=est==='jefe'?DG.home:(dr.espec&&DG.fh?DG.fh:dr),tx=Math.max(0,Math.min(M.w-vw,T0.x-vw/2)),ty=Math.max(-70,Math.min(M.h-vh+50,T0.y-vh*.55));
 if(DG.activo()&&!DG.snap){cam.x+=(tx-cam.x)*.12;cam.y+=(ty-cam.y)*.12;}else{cam.x=tx;cam.y=ty;DG.snap=false;} // en la Conquista la cámara se desliza (sin saltos al cambiar de sala)
}
function hpHeroes(){const base=Math.round(C.heroe.vida*(1+C.heroe.subeVida*(C.estado.oleada-1))),n=hs.length+cola;if(limpia||!n)return 0;let v=cola*base,m=n*base;for(const h of hs){m+=h.vidaMax-base;if(!h.muerto)v+=h.vida;}return Math.max(0,v/m);}
function hudDib(g){S.dibujar(g);
 g.fillStyle='rgba(25,20,36,.9)';g.fillRect(0,0,C.W,74);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,0,C.W,2);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,74,C.W,2);
 if(DG.activo()){DG.hud(g);return;}
 MN.hud(g);
}
// La barra superior es estática casi siempre: se guarda en un lienzo y se refresca a 10 Hz (en la Conquista se dibuja directa).
const HC={cv:null,g:null,q:0,ms:0};
function hud(){if(DG.activo()){hudDib(g);return;}
 const now=performance.now();if(!HC.cv||HC.q!==Q||now-HC.ms>100){if(!HC.cv||HC.q!==Q){HC.cv=document.createElement('canvas');HC.cv.width=Math.ceil(C.W*Q);HC.cv.height=Math.ceil(80*Q);HC.g=HC.cv.getContext('2d');HC.q=Q;}HC.g.setTransform(1,0,0,1,0,0);HC.g.clearRect(0,0,HC.cv.width,HC.cv.height);HC.g.setTransform(Q,0,0,Q,0,0);hudDib(HC.g);HC.ms=now;}
 g.drawImage(HC.cv,0,0,C.W,80);
 {const q=EV.quedan();if(q>0){g.fillStyle='#ff6a5a';g.font='14px '+FT;g.textAlign='center';g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=3.5;const tx='¡EMBOSCADA! Quedan '+q;g.strokeText(tx,C.W/2,164);g.fillText(tx,C.W/2,164);}} // aviso fijo mientras dure la emboscada
 {if(hs.some(h=>h.tipo==='jugador'&&!h.muerto)){g.fillStyle='#8fe3ff';g.font='13px '+FT;g.textAlign='center';g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=3.5;const y=TS.activo()?206:EV.quedan()>0?182:164,tx='The player ha llegado';g.strokeText(tx,C.W/2,y);g.fillText(tx,C.W/2,y);}} // aviso fijo hasta que el jugador cae
 if(aviso.t>0){g.globalAlpha=Math.min(1,aviso.t*2);g.fillStyle='#fff';g.font='17px '+FT;g.textAlign='center';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=4;g.strokeText(aviso.txt,C.W/2,142);g.fillText(aviso.txt,C.W/2,142);g.globalAlpha=1;}
}
function dibujar(){
 if(est==='intro'){g.setTransform(Q,0,0,Q,0,0);DG.introDibujar(g,DG.ti);return;}
 if(est==='pre'){g.setTransform(Q,0,0,Q,0,0);PRE.dibujar(g);return;}
 const fz=dr.firing;if(K.cargando)dr.firing=true; // boca abierta mientras carga el cañón
 g.setTransform(Q,0,0,Q,0,0);g.fillStyle=C.col.oscuro;g.fillRect(0,0,C.W,C.H);camara();
 g.save();if(est==='jefe'){const z=1+.55*Math.min(1,DG.tj/1.2),px=(DG.home.x-cam.x)*C.zoom,py=(DG.home.y-16-cam.y)*C.zoom;g.translate(px,py);g.scale(z,z);g.translate(-px,-py);}g.scale(C.zoom,C.zoom);g.translate(-cam.x+DG.sacude(),-cam.y+DG.sacude());g.drawImage(MAPA,0,0,C.mundo.w,C.mundo.h);D.sello(g,t);if(DG.activo())DG.puertasDibujar(g,t);for(const c of C.estado.cuerpos)D.cadaver(g,c,CU.etapa(c));MN.tutFlecha(g,t);for(const q of pots)D.pocion(g,q.x,q.y,t,q.k);if(C.estado.cal.length)D.calabozo(g,t);if(C.estado.rit)D.ritual(g,t);if(C.estado.ent)ENT.dibujar(g,t);if(C.estado.arb)ARB.dibujar(g,t);D.vivos(g,t);if(dr.fxd)D.dashBajo(g,dr);
 [...hs.map(h=>({y:h.tipo==='jefeE'?h.y+500:h.y,f:()=>h.dibujar(g)})),...es.map(e=>({y:e.y,f:()=>e.dibujar(g)})),...(PET.p?[{y:PET.p.y,f:()=>PET.dibujar(g)}]:[]),...(GA.p?[{y:GA.p.y,f:()=>GA.dibujar(g)}]:[]),...(ARB.q()?[{y:ARB.pos(C.estado.arb).y,f:()=>ARB.dibujarArbol(g,t)}]:[]),...flechas.map(f=>({y:f.y,f:()=>D.flecha(g,f)})),...(DG.activo()&&dr.espec?[{y:DG.home.y,f:()=>D.dragon(g,{x:DG.home.x,y:DG.home.y,vx:0,vy:0,t:t,face:1,dirX:1,dirY:0,firing:false,flash:0})}]:[]),{y:dr.y,f:()=>{if(dr.espec)return;if(dr.esb)DG.dibujarJugador(g);else if(dr.flash>0)D.destello(g,dr.x,dr.y-10,C.dragon.k,90,80,c=>drawDragon(c,Object.assign(Object.create(dr),{x:0,y:-3})),t);else D.dragon(g,dr);}}].sort((p,q)=>p.y-q.y).forEach(o=>o.f());
 if(dr.fxd)D.dashAlto(g,dr);L.dibujar(g);A.dibujar(g);K.dibujar(g,dr,t);TS.dibujar(g,dr,t);AS.fxDib(g);BU.fxDib(g);SP.dib(g);dr.firing=fz;T.fantasma(g,t);D.mira(g,dr);fxs.forEach(f=>D.humo(g,f.x,f.y,f.t/.6));if(DG.activo())DG.niebla(g);
 for(const x of txs){g.globalAlpha=Math.min(1,(1.4-x.t)*2);if(x.vida){g.fillStyle='#ff4a5e';g.beginPath();const hx=x.x-12,hy=x.y-7;g.moveTo(hx,hy+8);g.bezierCurveTo(hx-9,hy,hx-5,hy-8,hx,hy-3);g.bezierCurveTo(hx+5,hy-8,hx+9,hy,hx,hy+8);g.fill();}else D.moneda(g,x.x-16,x.y-5,1.6);g.fillStyle=x.vida?'#8be04a':'#ffe27a';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=3;g.font='20px '+FT;g.textAlign='left';g.strokeText(x.txt,x.x-6,x.y);g.fillText(x.txt,x.x-6,x.y);g.globalAlpha=1;}
 g.restore();BU.pantalla(g);if(est!=='jefe'){hud();DG.botones(g);}if(T.col)T.dibujarCol(g);else{if(!(DG.activo()&&(dr.espec||est==='jefe')))IN.dibujar(g,L.fuel,L.over>0,0,dr.dashC>=dr.dMax?1:1-dr.dashCd/C.dash.cd);CU.dibujarAviso(g,t);TS.hud(g);ENT.hud(g);ARB.hud(g);MI.hud(g,t);}if(T.abierta)T.dibujar(g,t);if(CU.abierto!==null)CU.dibujar(g,t);if(EQ.abierto)EQ.dibujar(g,t);if(MO.abierto)MO.dibujar(g,t);if(CA.abierto)CA.dibujar(g,t);if(DM.abierto)DM.dibujar(g,t);if(MN.v)MN.dibujar(g,t);if(ST.abierto)ST.dibujar(g,t);if(RI.abierto)RI.dibujar(g,t);if(SK.abierto)SK.dibujar(g,t);if(MA.abierto)MA.dibujar(g,t);if(ARB.abierto)ARB.panel(g,t);if(MI.abierto)MI.panel(g,t);if(GE.abierto)GE.dibujar(g,t);MN.sobre(g);UI.sobre(g);MN.tutCartel(g,t);if(est==='jefe')DG.jefeDibujar(g,DG.tj);
 if(est==='victoria'||(est==='derrota'&&DG.activo()))DG.finDibujar(g);else if(est==='derrota')panelFin(g,{ola:perdida,vuelve:C.estado.oleada});
}
function bucle(ms){const dt=Math.min(.05,(ms-ult)/1000||0);ult=ms;t+=dt;if(est==='jugando')RI.tick((ms-(RI._u||ms))/1000);RI._u=ms;if(est!=='jugando'||T.abierta||T.col||CU.abierto!==null||EQ.abierto||MO.abierto||CA.abierto||DM.abierto||MN.v||GE.abierto||ST.abierto||RI.abierto||SK.abierto||ARB.abierto||MI.abierto)S.llamas(false);
 if(est==='pre')PRE.tick(dt);
 if(est==='intro'){DG.ti+=dt;if((IN.tap&&DG.ti>3)||DG.ti>DG.tiMax)est='jugando';}else if(est==='jefe'){DG.tj+=dt;dr.t+=dt;dr.firing=DG.tj>1.5&&DG.tj<2.9&&Math.floor(DG.tj*6)%2===0;if(DG.tj>DG.tjMax){est='jugando';dr.firing=false;}}
 if(est==='jugando'&&!T.abierta&&!T.col&&CU.abierto===null&&!EQ.abierto&&!MO.abierto&&!CA.abierto&&!DM.abierto&&!MN.v&&!GE.abierto&&!ST.abierto&&!RI.abierto&&!SK.abierto&&!MA.abierto&&!ARB.abierto&&!MI.abierto)actualizar(dt);else if(est==='jugando'&&(IN.tienda||IN.eq||IN.mo||IN.cal||IN.stats||IN.ri||IN.sk||IN.ma)){IN.tienda=IN.eq=IN.mo=IN.cal=IN.ri=IN.sk=IN.ma=false;}else if((est==='derrota'||est==='victoria')&&IN.tap&&t-tFin>3){if(DG.activo())DG.salir();else iniciar();}
 IN.tap=false;dibujar();requestAnimationFrame(bucle);}
iniciar();if(PRE.debe&&C.modo==='normal')PRE.empezar();RI.offline();if(RI.off){const m=Math.floor(RI.off.s/60);aviso={txt:'Mientras no estabas: +'+RI.off.a+' almas ('+(m>=60?Math.floor(m/60)+' h '+m%60+' min':m+' min')+')',t:4.5};}requestAnimationFrame(bucle);
