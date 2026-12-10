// Héroe: Soldado Raso (y lancero, arquero y el jefe). Solo un ataque básico, con las fases originales: alzar .25 s, tajo .12 s, recuperar .5 s.
// Entra por la puerta de arriba y baja por las salas (pasando por las puertas de los muros divisores) hasta el dragón. En la Conquista las puertas están cerradas: las golpea hasta romperlas.
// Posición por clase: soldado = cuerpo a cuerpo directo; lancero = se queda a media distancia, detrás de la primera línea; arquero = distancia larga, retrocede y busca ángulo libre.
const Pos={ piso:function(h,yA){if(!DG.activo())return;const r=C.salaDe(h.y);if(!(r<=h.piso))h.piso=r;else if(r<h.piso&&yA>C.divs[h.piso-1]){h.y=C.divs[h.piso-1]+1;if(h.ky<0)h.ky=0;}}, // en la Conquista los héroes no retroceden a una sala anterior: se frenan en la línea del muro (antes se les teletransportaba al otro lado)
 
 banda:y=>C.divs.some(d=>y>d-C.pared-36&&y<d+34), // zona de las puertas: ahí no se aplican sesgos (evita atascos)
 pared:function(u,v,dt){if(Pos.banda(u.y))return;const s=C.sala,l=u.x-s.x,r=s.x+s.w-u.x;if(Math.min(l,r)>80)return;u.x+=(l<r?1:-1)*v*dt;}, // aleja suavemente de la pared más cercana (no pegarse)
 bloqueo:function(a,b,lista){const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy||1;for(const o of lista){if(o===a||o===b||o.muerto)continue;const t=((o.x-a.x)*dx+(o.y-a.y)*dy)/L2;if(t<.1||t>.95)continue;const px=a.x+dx*t-o.x,py=a.y+dy*t-o.y;if(px*px+py*py<225)return((o.x-a.x)*(-dy)+(o.y-a.y)*dx)>0?-1:1;}return 0;} // 0 = línea libre; ±1 = hacia qué lado desplazarse
};
Pos.tesoro=()=>{const s=C.sala;return{x:s.x+s.w/2,y:s.y+s.h-70};}; // el oro de abajo
// ROLES (sin esbirros vivos): si no defiendes (lejos del oro o fuera de la sala) todos los héroes van a ROBAR; si defiendes, uno te ataca y otro roba (alternan) y el rol no cambia aunque caiga uno, salvo que te alejes demasiado del oro.
// Explosiones de los orbes del mago: SP.boom daña en área (50%) y deja un destello que se desvanece.
const SP={l:[]};
SP.boom=function(f,vic){const r=f.ar;SP.l.push({x:f.x,y:f.y-14,t:0,r});const sa=C.salaDe(f.y),d2=f.d*.5;
 if(f.ally){for(const h of hs)if(!h.muerto&&h!==vic&&C.salaDe(h.y)===sa&&Math.hypot(h.x-f.x,h.y-f.y)<r)h.dano(d2);}
 else{if(!dr.espec&&dr!==vic&&C.salaDe(dr.y)===sa&&Math.hypot(dr.x-f.x,dr.y-f.y)<r)dr.dano(d2);for(const e of es)if(!e.muerto&&!e.ctl&&!(e.desp>0)&&e!==vic&&C.salaDe(e.y)===sa&&Math.hypot(e.x-f.x,e.y-f.y)<r)e.dano(d2);}
 S.choque&&S.choque();};
SP.tick=dt=>{for(const q of SP.l)q.t+=dt;if(SP.l.length)SP.l=SP.l.filter(q=>q.t<.45);};
SP.dib=g=>{for(const q of SP.l){const u=q.t/.45;g.save();g.globalCompositeOperation='lighter';const R=q.r*(.35+.65*Math.min(1,u*2.2));g.fillStyle='rgba(110,215,255,'+(.5*(1-u))+')';g.beginPath();g.ellipse(q.x,q.y+10,R,R*.62,0,0,7);g.fill();g.strokeStyle='rgba(220,250,255,'+(1-u)+')';g.lineWidth=2.4*(1-u)+.6;g.stroke();for(let i=0;i<6;i++){const a=i*1.047+u*2,rr2=R*(.3+u*.7);g.fillStyle='rgba(200,240,255,'+(1-u)+')';g.fillRect(q.x+Math.cos(a)*rr2-1.2,q.y+10+Math.sin(a)*rr2*.62-1.2,2.4,2.4);}g.restore();}};
const Rol={R:380,
 asigna:function(){if(DG.activo()||TS.activo()||!dr)return;
 if(es.some(e=>!e.muerto&&!e.ctl))return;if(C.estado.oleada<=C.eco.sinRobo){for(const h of hs)if(!h.muerto&&!C.fijo(h.tipo))h.rol='ataca';return;} // primeras oleadas: nadie va a por tu oro
 const s=C.sala,T=Pos.tesoro(),def=dr.x>=s.x&&dr.x<=s.x+s.w&&Math.hypot(dr.x-T.x,dr.y-T.y)<Rol.R;let na=0,nr=0;
  for(const h of hs){if(h.muerto||C.fijo(h.tipo))continue;if(h.rol==='ataca')na++;else if(h.rol==='roba')nr++;}
  for(const h of hs){if(h.muerto||C.fijo(h.tipo))continue;if(!def){if(h.rol!=='roba'){h.rol='roba';}}else if(!h.rol){if(na<=nr){h.rol='ataca';na++;}else{h.rol='roba';nr++;}}}},
 roba:function(h){const E=C.estado,oro=Math.min(E.oro,Math.max(30,Math.round(E.oro*.05))),gem=C.gem.n>0&&Math.random()<.35?1:0;E.oro-=oro;if(gem){C.gem.n--;C.guardarGem();}h.carga={oro,gem};C.guardar();
  txs.push({x:h.x,y:h.y-60,t:0,txt:'-'+oro+(gem?' y 1 gema':'')});aviso={txt:'¡Un héroe robó '+oro+' de oro'+(gem?' y 1 gema':'')+'! Mátalo antes de que escape',t:2.6};},
 escapa:function(h){h.muerto=true;h.escapo=true;const c=h.carga;aviso={txt:'¡Un héroe escapó con '+c.oro+' de oro'+(c.gem?' y 1 gema':'')+'!',t:2.6};}};
// Micro-retroceso seco al recibir un golpe (velocidad px/s, se amortigua rápido en cada unidad; máx 200).
function empuja(u,sx,sy,m){if(!u||u.espec||u.inv>0)return;const dx=u.x-sx,dy=u.y-sy,l=Math.hypot(dx,dy)||1;u.kx=(u.kx||0)+dx/l*m;u.ky=(u.ky||0)+dy/l*m*.8;const v=Math.hypot(u.kx,u.ky);if(v>200){u.kx*=200/v;u.ky*=200/v;}}
function Heroe(oleada,i,tipo){
 const E=tipo==='jugador'?C.jugador:tipo==='escudo'?C.escudero:tipo==='jefeE'?C.jefeE:tipo==='jefeL'?C.jefeL:tipo==='jefeA'?C.jefeA:tipo==='mago'?C.mago:tipo==='jefe'?C.jefe:tipo==='lanza'?C.lancero:tipo==='arquero'?C.arquero:C.heroe,s=C.sala,vida=Math.round(E.vida*(1+E.subeVida*((oleada||1)-1))),dm=1+(E.subeDano===undefined?E.subeVida:E.subeDano)*((oleada||1)-1); // cada oleada: +10% de vida Y de daño
 const h={dm,tipo:tipo||'soldado',x:s.x+s.w/2+((i||0)%3-1)*36,y:s.y+40,vida,vidaMax:vida,est:'persigue',t:0,flash:0,mov:false,face:-1,kx:0,ky:0,muerto:false,pu:null,huT:0,stT:0,slot:((i||0)%3-1)*14};
 h.fc=0;h.dano=(d,cont)=>{if(C.oculto())return;h.vida-=d; // si estás en una sala lateral los héroes no te alcanzan: tus ataques no les hacen daño (la sala de entrenamiento sigue funcionando)
 if(!cont){h.flash=.15;S.golpe();}else if(h.fc<=0){h.flash=.1;h.fc=.4;}}; // fuego continuo: parpadeo espaciado (si no, redibujaba el soldado cada cuadro = lag)
 if(tipo==='jefeA'){const d0=h.dano;h.prot=0;h.dano=(d,cont)=>{const sa=C.salaDe(h.y);let p=null,bd=120;for(const q of hs)if((q.tipo==='escudo'||q.tipo==='jefeE')&&!q.muerto&&q.vida>0&&C.salaDe(q.y)===sa){const w=Math.hypot(q.x-h.x,q.y-h.y);if(w<bd){bd=w;p=q;}} // SUPER ARQUERO: el escudero más cercano recibe el 80% del golpe
  if(p){p.dano(d*.8,cont);h.prot=.4;h.protBy=p;d*=.2;}d0(d,cont);};}
 h.actualizar=function(dt,dr0,fx,es){
  h.fc=Math.max(0,h.fc-dt);if(h.prot>0)h.prot-=dt;if(h.lz>0)h.lz-=dt;if(h.suelta>0)h.suelta-=dt;let dr=dr0,sh=C.salaDe(h.y);
  if(es&&es.length){let best=Math.hypot(dr0.x-h.x,dr0.y-h.y)+(C.salaDe(dr0.y)===sh?0:999);for(const e of es){if(e.muerto||e.ctl||e.desp>0)continue;const q=Math.hypot(e.x-h.x,e.y-h.y)+(C.salaDe(e.y)===sh?0:999);if(q<best-20){best=q;dr=e;}}} // ataca al más cercano: dragón o esbirro
  h.flash=Math.max(0,h.flash-dt);h.t+=dt;h.mov=false;const yAntes=h.y;
  const cx=s.x+s.w/2,a=C.salaDe(h.y),b=C.salaDe(dr.y);let mx=dr.x,my=dr.y,cerrada=false;
  if(a!==b){const k=b>a?a:a-1,dv=C.divs[k],pu=C.puertas[k];cerrada=!!(pu&&pu.hp>0);if(cerrada){mx=cx+h.slot;my=b>a?dv-12:dv+14;h.puK=pu;h.pk=k;let n=0;const dh=Math.abs(h.y-my);for(const q of hs)if(q!==h&&!q.muerto&&q.pk===k&&q.puK===pu&&C.salaDe(q.y)===a&&Math.abs(q.y-my)<dh)n++; // cola en la puerta: 3 la golpean, los demás esperan detrás en filas
   if(n>=3){const f=Math.floor((n-3)/3)+1;mx=cx+((n%3)-1)*36;my+=(b>a?-1:1)*f*40;}}else{mx=cx+h.slot;my=b>a?dv+16:dv-C.pared-16;}} // primero a la puerta (si está cerrada, la golpea); cada uno por su carril del arco
  const dx=dr.x-h.x,dy=dr.y-h.y,d=Math.hypot(dx,dy)||1,mismo=a===b;
  if(E.front){const q=Math.atan2(dy,Math.max(4,Math.abs(dx)));h.aim=h.aim==null?q:h.aim+(q-h.aim)*Math.min(1,dt*12);} // lancero: la lanza apunta hacia donde está el enemigo
  if(h.rol==='roba'&&!DG.activo()&&h.est==='persigue'){h.atT=(h.atT||0)+dt; // el ladrón también se defiende: ataca si te acercas (el arquero dispara sin dejar de robar)
   if(mismo&&h.atT>=E.pausa&&d<=(E.flecha?E.alcance*.95:E.alcance*.9)){h.atT=0;h.face=dx>0?1:-1;h.est='alza';h.t=0;h.huT=0;}}
  if(h.rol==='roba'&&!DG.activo()&&h.est==='persigue'){ // ladrón: va al oro de abajo y luego corre a la entrada
   const T=Pos.tesoro(),S0=C.sala,cxs=S0.x+S0.w/2;let tx,ty;if(!h.carga){tx=T.x+h.slot*2;ty=T.y;}else{tx=cxs+h.slot;ty=S0.y+34;}
   const a2=C.salaDe(h.y),b2=C.salaDe(ty);if(a2!==b2){const k=b2>a2?a2:a2-1,dv=C.divs[k];tx=cxs+h.slot;ty=b2>a2?dv+16:dv-C.pared-16;}
   const ex=tx-h.x,ey=ty-h.y,l=Math.hypot(ex,ey)||1,vm=E.vel*(h.carga?1.3:1);if(l>4){h.x+=ex/l*vm*dt;h.y+=ey/l*vm*dt;h.mov=true;if(Math.abs(ex)>3)h.face=ex>0?1:-1;}
   h.est='persigue';h.t=0;if(!h.carga&&Math.hypot(T.x-h.x,T.y-h.y)<46)Rol.roba(h);else if(h.carga&&a2===0&&h.y<S0.y+58){Rol.escapa(h);return;}
  }else if(h.est==='persigue'){
   if(Math.abs(dx)>4)h.face=dx>0?1:-1;
   if(cerrada&&Math.hypot(mx-h.x,my-h.y)<18){if(h.t>=E.pausa){h.est='alza';h.t=0;h.pu=h.puK;}}
   else if(mismo&&d<=E.alcance*.9){ // en rango
    if(E.flecha&&d<E.huye){h.x-=dx/d*E.vel*.4*dt;h.y-=dy/d*E.vel*.4*dt;h.mov=true;} // arquero: retrocede MUY despacio (sin perseguirlo) y sigue disparando
    if(E.huye&&!E.flecha&&d<E.huye&&h.huT<.9){h.huT+=dt;h.x-=dx/d*E.vel*.9*dt;h.y-=dy/d*E.vel*.9*dt;h.mov=true;} // lancero/arquero: se aleja si el objetivo se pega (máx .9 s: si está acorralado, ataca igual)
    else if(h.t>=E.pausa){const lado=E.flecha&&!E.rafaga?Pos.bloqueo(h,dr,hs):0; // el super arquero dispara por encima de sus escuderos
     if(lado&&h.stT<1.2){h.stT+=dt;h.x+=-dy/d*lado*E.vel*.7*dt;h.y+=dx/d*lado*E.vel*.7*dt;h.mov=true;} // arquero: se desplaza buscando ángulo libre
     else{h.est='alza';h.t=0;h.huT=0;h.stT=0;}}
    else if(E.flecha||E.front)Pos.pared(h,16,dt); // espera su turno lejos de la pared
   }
   else{let hold=false;
    if((h.tipo==='escudo'||h.tipo==='jefeE')&&mismo){let ar=null,bd=1e9;for(const q of hs)if(C.esA(q.tipo)&&!q.muerto&&C.salaDe(q.y)===a){const w=Math.hypot(dr.x-q.x,dr.y-q.y)-(q.tipo==='jefeA'?1e5:0);if(w<bd){bd=w;ar=q;}}
     if(ar){bd=Math.hypot(dr.x-ar.x,dr.y-ar.y);let ang=Math.atan2(dr.y-ar.y,dr.x-ar.x);if(ar.tipo==='jefeA'){let n=0,i=0;for(const q of hs)if((q.tipo==='escudo'||q.tipo==='jefeE')&&!q.muerto&&C.salaDe(q.y)===a){if(q===h)i=n;n++;}ang+=(i-(n-1)/2)*.62;} // al super arquero lo rodean en arco: muro de escudos
      const g=Math.min(E.guardia,Math.max(10,bd-26));mx=ar.x+Math.cos(ang)*g;my=ar.y+Math.sin(ang)*g;if(Math.hypot(mx-h.x,my-h.y)<8)hold=true;
      if(h.tipo==='jefeE'&&h.est==='persigue'){h.thCd=(h.thCd==null?1.5:h.thCd)-dt;if(h.thCd<=0&&d>90&&d<320){h.thCd=C.jefeE.lanzaCd;h.face=dx>0?1:-1;flechas.push({x:h.x+h.face*12,y:h.y,vx:dx/d*340,vy:dy/d*340,t:0,d:C.jefeE.dagaDano*h.dm,sa:sh,daga:true});S.ctx&&S.ruidoFx&&S.ruidoFx(.12,2800,90);}}}} // JEFE ESCUDERO: mientras cubre a un arquero lanza una daga a distancia cada cierto tiempo // Escudero: se planta entre el enemigo y su arquero (sin arqueros ataca como un soldado normal)
    if(E.front&&mismo){let ad=1e9;for(const q of hs)if(q!==h&&!q.muerto&&(q.tipo==='soldado'||C.esJ(q.tipo))&&C.salaDe(q.y)===a)ad=Math.min(ad,Math.hypot(dr.x-q.x,dr.y-q.y));if(ad<1e9&&d<ad-12)hold=true;} // el lancero no se adelanta a la primera línea
    if(h.tipo==='arquero'&&DG.activo()){const bj=hs.find(q=>q.tipo==='jefeE'&&!q.muerto);if(bj&&(C.salaDe(h.y)>C.salaDe(bj.y)||(C.salaDe(h.y)===C.salaDe(bj.y)&&h.y>bj.y-40)))hold=true;} // nivel 2: los arqueros no pasan al jefe escudero
    if(h.tipo==='jefeA'){let ld=null;for(const q of hs)if((q.tipo==='escudo'||q.tipo==='jefeE')&&!q.muerto&&(!ld||C.salaDe(q.y)>C.salaDe(ld.y)||(C.salaDe(q.y)===C.salaDe(ld.y)&&q.y>ld.y)))ld=q; // el super arquero no se adelanta a sus escuderos
     if(ld){const sl=C.salaDe(ld.y);if(mismo){let m=1e9;for(const q of hs)if((q.tipo==='escudo'||q.tipo==='jefeE')&&!q.muerto&&C.salaDe(q.y)===a)m=Math.min(m,Math.hypot(dr.x-q.x,dr.y-q.y));if(m<1e9?d<m+30:sl<a)hold=true;}else if(a>sl||(a===sl&&h.y>ld.y-30))hold=true;}}
    if(!hold){const ex=mx-h.x,ey=my-h.y,l=Math.hypot(ex,ey)||1;h.x+=ex/l*E.vel*dt;h.y+=ey/l*E.vel*dt;h.mov=true;if(mismo&&d>E.alcance*1.4)Pos.pared(h,16,dt);}}
  }else if(h.est==='alza'){
   if(h.t>=E.alza){h.est='tajo';h.t=0; // el golpe cae al empezar el tajo: alcanza lo que esté delante
    if(h.pu){if(h.pu.hp>0){const sd=!DG.defiende(h.pk);h.pu.sd=sd;h.pu.hp-=E.dano*h.dm*(C.esJ(h.tipo)?2:1)*(sd?3:1);h.pu.fl=.2;S.choque();}h.pu=null;}
    else if(E.flecha){if(a===b){const l=Math.hypot(dx,dy)||1,n=E.rafaga||1,a0=Math.atan2(dy,dx);for(let j=0;j<n;j++){const an=a0+(j-(n-1)/2)*(E.abre||0);flechas.push({x:h.x+h.face*12,y:h.y,vx:Math.cos(an)*E.flecha,vy:Math.sin(an)*E.flecha,t:0,d:E.dano*h.dm,sa:a,luz:n>1,mag:!!E.area,ar:E.area||0});}if(n>1){h.suelta=.25;S.ctx&&S.ruidoFx&&S.ruidoFx(.16,3400,1400,.35,'bandpass',.5);}}}
    else if(h.tipo==='jefeL'){const an=h.aim||0,ux=h.face*Math.cos(an),uy=Math.sin(an);h.lz=.32;S.choque&&S.choque(); // estocada perforante: todo lo que esté en la línea de la lanza
     for(const u of[dr0,...(es||[])]){if(!u||u.muerto||u.espec||u.desp>0||u.ctl&&u!==dr0||!DG.misma(h,u))continue;const rx=u.x-h.x,ry=(u.y-12)-(h.y-12),al=rx*ux+ry*uy,pe=Math.abs(-rx*uy+ry*ux);
      if(al>-8&&al<E.alcance+34&&pe<E.ancho){u.dano(E.dano*h.dm);empuja(u,h.x,h.y,180);fx(u.x,u.y-20);}}}
    else if(DG.misma(h,dr)&&Math.hypot(dx,dy)<E.alcance+C.dragon.r*.5&&dx*h.face>-12){dr.dano(E.dano*h.dm);empuja(dr,h.x,h.y,C.esJ(h.tipo)?150:E.dano>16?120:100);fx(dr.x,dr.y-20);}}
  }else if(h.est==='tajo'){if(h.t>=E.tajo){h.est='recupera';h.t=0;}}
  else if(h.est==='recupera'){if(h.t>=E.recupera){h.est='persigue';h.t=0;}}
  if(C.esJ(h.tipo))h.kx=h.ky=0; // el jefe no retrocede ni tiembla al ser empujado
  h.x+=h.kx*dt;h.y+=h.ky*dt;const f=Math.pow(.01,dt);h.kx*=f;h.ky*=f; // empuje (fuego, golpes): se amortigua rápido
  const x0=h.x,y0=h.y;h.x=Math.max(s.x+E.r,Math.min(s.x+s.w-E.r,h.x));h.y=Math.max(s.y+E.r+10,Math.min(s.y+s.h-E.r,h.y));C.chocar(h,yAntes);Pos.piso(h,yAntes);
  if(h.slam>0){h.slam-=dt;if((Math.abs(h.x-x0)>.5||Math.abs(h.y-y0)>.5)&&Math.hypot(h.kx,h.ky)>90){const v=Math.hypot(h.kx,h.ky);h.slam=0;h.dano(C.aleteo.choque*Math.max(.7,Math.min(1.5,v/420))*(h.slamM||1));h.est='persigue';h.t=-C.aleteo.aturdeChoque;h.kx=h.ky=0;S.choque();}} // Aleteo: si el viento lo estrella contra un muro, daño extra y aturdido más tiempo
 };
 h.dibujar=function(g){if(h.muerto)return;
  if(h.elite){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(h.x,h.y+4,2,h.x,h.y+4,22);gl.addColorStop(0,'rgba(255,200,80,.45)');gl.addColorStop(1,'rgba(255,170,40,0)');g.fillStyle=gl;g.beginPath();g.ellipse(h.x,h.y+4,22,9,0,0,7);g.fill();g.restore();} // lancero de élite: aura dorada a los pies
  if(h.alz>.5){g.save();g.translate(0,-h.alz);D.heroe(g,h);g.restore();}else D.heroe(g,h);
  if(h.prot>0&&h.protBy&&!h.protBy.muerto){const q=Math.min(1,h.prot/.4),p=h.protBy;g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.setLineDash([5,4]);g.lineDashOffset=-h.t*40;g.strokeStyle='rgba(110,180,255,'+(.8*q)+')';g.lineWidth=2.2;g.beginPath();g.moveTo(p.x,p.y-20);g.lineTo(h.x,h.y-26);g.stroke();g.setLineDash([]); // lazo: el escudero se lleva el golpe
   g.strokeStyle='rgba(150,210,255,'+(.75*q)+')';g.lineWidth=2;g.beginPath();g.ellipse(h.x,h.y-26,24,30,0,0,7);g.stroke();g.fillStyle='rgba(80,150,255,'+(.14*q)+')';g.fill();
   g.fillStyle='rgba(160,215,255,'+q+')';g.beginPath();g.moveTo(p.x,p.y-48);g.lineTo(p.x+6,p.y-45);g.lineTo(p.x+5,p.y-39);g.lineTo(p.x,p.y-36);g.lineTo(p.x-5,p.y-39);g.lineTo(p.x-6,p.y-45);g.closePath();g.fill();g.restore();}
  if(h.carga){g.save();g.translate(h.x+(h.face>0?-13:13),h.y-20);g.fillStyle='#8a5a2a';g.beginPath();g.arc(0,0,7.5,0,7);g.fill();g.strokeStyle='#4a2f18';g.lineWidth=1.5;g.stroke();D.moneda(g,0,-1,1.2);g.restore();}
  if(h.lz>0&&h.tipo==='jefeL'){const an=h.aim||0,ux=h.face*Math.cos(an),uy=Math.sin(an),q=h.lz/.32,L=(C.jefeL.alcance+34)*(1.15-q*.4),ox=h.x+ux*40,oy=h.y-14+uy*40;g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
   g.strokeStyle='rgba(90,170,255,'+(.55*q)+')';g.lineWidth=16*q+2;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+ux*L,oy+uy*L);g.stroke();g.strokeStyle='rgba(235,248,255,'+(.9*q)+')';g.lineWidth=4*q+1;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+ux*L,oy+uy*L);g.stroke();
   g.fillStyle='rgba(200,235,255,'+q+')';g.beginPath();g.moveTo(ox+ux*(L+14),oy+uy*(L+14));g.lineTo(ox+ux*L-uy*8,oy+uy*L+ux*8);g.lineTo(ox+ux*L+uy*8,oy+uy*L-ux*8);g.closePath();g.fill();g.restore();} // la estocada se ve como una lanza de energía
  const jf=C.esJ(h.tipo),w=jf?46:28,y0=jf?h.y-84:h.y-60;rr(g,h.x-w/2,y0,w,jf?7:5,2.5,'#1d1a22','#000',.8);rr(g,h.x-w/2+1,y0+1,(w-2)*Math.max(0,h.vida/h.vidaMax),jf?5:3,1.5,jf||h.elite?'#e0a824':C.col.heroe);}; // mini barra sobre la cabeza
 MN.visto('h',h.tipo);if(tipo==='jugador')JU.ajusta(h);
 return h;
}
