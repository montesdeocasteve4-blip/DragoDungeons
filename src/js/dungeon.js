// Modo Conquista: UNA super oleada contra tu mazmorra (tu mapa, tus salas, esbirros y calabozos) con todas las puertas cerradas.
// Los héroes avanzan sala por sala rompiendo puertas. Controlas a un esbirro de la sala donde pelean; en la última sala, al dragón (con mini intro de jefe).
// No toca tu progreso real, salvo el cuerpo del héroe jefe (una sola vez). Gemas rojas al vencer; la tienda vende poción maldita y veneno.
const DG={total:0,kd:1,home:{x:0,y:0},ti:0,tiMax:8.4,tj:0,tjMax:4.4,fh:null,jefeVisto:false,gemas:5,nivel:3,jefeNuevo:false};
DG.niveles=[{n:'NIVEL 1',t:'HÉROE JEFE',jefe:'jefe',niv:8,hp:120,g:['soldado','escudo','lanza','arquero','soldado','lanza','arquero','soldado','lanza','arquero','jefe']},{n:'NIVEL 2',t:'JEFE ESCUDERO',jefe:'jefeE',niv:12,hp:160,g:['jefeE','arquero','arquero','arquero','arquero','arquero','arquero','arquero','arquero','arquero','arquero']},{n:'NIVEL 3',t:'SUPER LANCERO',jefe:'jefeL',niv:16,hp:200,gem:8,elite:true,g:['jefeL','lanza','lanza','lanza','lanza','lanza','lanza','lanza','lanza','lanza','lanza']},{n:'NIVEL 4',t:'SUPER ARQUERO',jefe:'jefeA',niv:18,hp:240,gem:10,g:['escudo','escudo','escudo','jefeA','escudo','escudo','escudo','arquero','lanza','arquero','lanza']}]; // el jefe va delante y, detrás, los arqueros
DG.mapa=0;DG.grupo=DG.niveles[0].g;
DG.activo=()=>C.modo==='conquista';
DG.elite=h=>{const q=DG.niveles[DG.mapa];if(DG.activo()&&q.elite&&h.tipo==='lanza'){h.vida=h.vidaMax=Math.round(h.vidaMax*1.7);h.dm*=1.5;h.elite=1;}if(h.tipo==='jefeA')aviso={txt:'¡Sus escuderos le protegen! Rómpelos primero',t:3.2};return h;}; // nivel 3: lanceros de élite (más vida y daño, aura dorada)
// Disponibilidad: se desbloquea en la oleada C.cq.desde; tras jugarla se recarga al superar C.cq.cada oleadas (C.gem.cqN); solo se entra sin héroes vivos (entre oleadas).
C.cq={desde:8,cada:5};
DG.desbl=()=>Math.max(C.gem.maxOla||0,C.estado.oleada)>=C.cq.desde||MN.cq().v+MN.cq().d>0;
DG.faltan=()=>{if(C.gem.cqN===undefined)C.gem.cqN=C.cq.cada-Math.max(0,(C.gem.cqProx||0)-C.estado.oleada);return Math.max(0,C.cq.cada-C.gem.cqN);}; // carga: oleadas SUPERADAS desde la última conquista (perder no la descarga; una vez llena se queda llena)
DG.libre=()=>true; // siempre hay una oleada en curso: se puede entrar en cualquier momento (la oleada en curso se reinicia al volver)
DG.lista=()=>C.modo==='normal'&&DG.desbl()&&DG.faltan()===0;
DG.motivo=()=>!DG.desbl()?'se desbloquea en la oleada '+C.cq.desde:DG.faltan()>0?'se recarga en '+DG.faltan()+(DG.faltan()>1?' oleadas':' oleada'):!DG.libre()?'termina la oleada primero':'';
DG.esbJ=()=>!!(typeof dr!=='undefined'&&dr&&dr.esb&&!dr.espec); // botones de esbirro (espada) en vez de los del dragón
DG.sacude=()=>est==='jefe'&&DG.tj>1.3&&DG.tj<2.9?(Math.random()-.5)*7:TS.sac>0?(Math.random()-.5)*TS.sac*12:0;
DG.misma=(a,b)=>!DG.activo()||C.salaDe(a.y)===C.salaDe(b.y); // en la Conquista nadie golpea a través de una puerta cerrada
DG.preparar=function(){DG.nivel=DG.niveles[DG.mapa].niv;DG.gemas=DG.niveles[DG.mapa].gem||5;const hp=DG.niveles[DG.mapa].hp;C.puertas=C.divs.map(()=>({hp,max:hp,fl:0}));dr.espec=true;dr.ce=null;DG.home={x:dr.x,y:dr.y};cola=DG.grupo.length;sp=1;DG.jefeVisto=false;DG.total=0;DG.fh=null;DG.jefeNuevo=false;};
DG.reparte=function(){const E=C.estado,n=E.salas,cnt=r=>E.ord.filter(o=>o===r).length;
 for(let i=E.esb-1;i>=0;i--){if(E.ord[i]>0&&E.ord[i]<n)continue; // ord 0 y -1 = sala del dragón: se reparten por las otras
  if(n<2){E.ord.splice(i,1);E.tip.splice(i,1);E.niv.splice(i,1);E.asc.splice(i,1);E.lk.splice(i,1);E.esb--;continue;} // una sola sala: el dragón pelea solo
  let r=1;while(r<n&&cnt(r)>=3)r++;E.ord[i]=r<n?r:1;}}; // la primera con lugar, empezando por la de arriba del dragón; si todas están llenas, también a esa
DG.snap=true;
DG.entrar=function(){if(!DG.lista()||!DG.libre()){aviso={txt:'Conquista: '+DG.motivo(),t:2};return;}C.gem.cqN=0;C.guardarGem();DG.grupo=DG.niveles[DG.mapa].g;DG.snap=true;C.guardar();C.modo='conquista';DG.reparte();C.recalc();DM.cerrar();MAPA=D.mapa(Q);iniciar();est='intro';DG.ti=0;};
DG.salir=function(){DG.snap=true;C.modo='normal';C.cargar();C.recalc();DM.cerrar();C.puertas=[];MAPA=D.mapa(Q);iniciar();};
// Sala donde está la vanguardia de los héroes (0 = la de arriba). null = ya no quedan.
DG.sala=function(){let m=-1;for(const h of hs)if(!h.muerto)m=Math.max(m,C.salaDe(h.y),h.piso||0);return m<0?(cola>0?0:null):m;};
DG.tomar=function(e){e.ctl=true;dr.ce=e;dr.esb=true;dr.espec=false;dr.x=e.x;dr.y=e.y;dr.face=e.face||1;dr.sala=C.salaDe(e.y);dr.vida=e.vida;dr.vidaMax=e.vidaMax;dr.ast='idle';dr.at=0;dr.dashT=0;aviso={txt:'Controlas a un esbirro',t:1.6};};
DG.soltar=function(){const e=dr.ce;if(e){e.ctl=false;e.x=dr.x;e.y=dr.y;e.est='sigue';e.t=0;}dr.ce=null;dr.esb=false;dr.espec=true;dr.x=DG.home.x;dr.y=DG.home.y;dr.vx=dr.vy=0;dr.vida=dr.vidaMax=C.dragon.vida;};
// Quién controlas: un esbirro de la sala de la vanguardia; si no hay, miras; en la última sala, el dragón.
DG.ctrl=function(){DG.fh=null;let mx=-1;for(const h of hs)if(!h.muerto){const r=C.salaDe(h.y);if(!DG.fh||r>mx||(r===mx&&h.y>DG.fh.y)){mx=r;DG.fh=h;}}
 const v=DG.sala();if(v===null)return;const ult=C.estado.salas-1;
 if(dr.ce){const sa=C.salaDe(dr.ce.y);if(dr.ce.vida<=0||dr.ce.muerto||v===ult||(sa!==v&&!hs.some(h=>!h.muerto&&C.salaDe(h.y)===sa))){if(dr.ce.vida<=0)dr.ce.muerto=true;DG.soltar();}} // solo pierdes el control cuando ya no quedan héroes en tu sala
 if(v===ult){if(dr.esb||dr.espec){DG.soltar();dr.esb=false;dr.espec=false;if(!DG.jefeVisto){DG.jefeVisto=true;est='jefe';DG.tj=0;}}}
 else if(!dr.ce){const e=es.find(q=>!q.muerto&&!(q.desp>0)&&C.salaDe(q.y)===v);if(e)DG.tomar(e);}};
// Cuerpo del héroe jefe: se queda como los demás; la primera vez se guarda también en tu mazmorra real.
DG.cuerpoJefe=function(x,y,tp){tp=tp||'jefe';const s=C.sala,c={x:Math.round(Math.max(s.x+34,Math.min(s.x+s.w-34,x))),y:Math.round(y),o:C.estado.oleada,f:-1,t:tp};CU.ajusta(c);C.estado.cuerpos.push(c);
 if(!C.gem[tp]){C.gem[tp]=true;DG.jefeNuevo=tp;C.guardarGem();try{const r=JSON.parse(localStorage.getItem(KS(SLOT))||'{}');if(!Array.isArray(r.cuerpos))r.cuerpos=[];r.cuerpos.push(c);localStorage.setItem(KS(SLOT),JSON.stringify(r));}catch(e){}}};
DG.abierto=i=>i===0||(C.gem.cqW|0)>=i||!!C.gem[DG.niveles[i-1].jefe]; // hay que ganar el nivel anterior
DG.victoria=function(){est='victoria';C.gem.cqW=Math.max(C.gem.cqW|0,DG.mapa+1);{const q=MN.cq();q.v++;q.g+=DG.gemas;} tFin=t;DG.nuevaTienda=!C.gem.desbl;C.gem.n+=DG.gemas;C.gem.desbl=true;DG.total=DG.gemas;C.guardarGem();};
// Cuerpo a cuerpo del esbirro jugador: alza .12 s, tajo .1 s, recupera .2 s; el golpe cae al empezar el tajo.
DG.melee=function(dt){const E=dr.ce?dr.ce.E:C.esbirro,v=C.prisBono().vel;dr.at=(dr.at||0)+dt;dr.ast=dr.ast||'idle';
 if(dr.ast==='idle'){if(IN.fire&&dr.at>=.1){dr.ast='alza';dr.at=0;}}
 else if(dr.ast==='alza'){if(dr.at>=.12/v){dr.ast='tajo';dr.at=0;S.golpe2&&S.golpe2();
   if(dr.ce&&dr.ce.arq){const n=E.rafaga||1,a0=Math.atan2(dr.dirY,dr.dirX);for(let j=0;j<n;j++){const an=a0+(j-(n-1)/2)*.14;flechas.push({ally:true,luz:n>1,mag:dr.ce.mag,ar:E.area||0,x:dr.x+dr.face*12,y:dr.y,vx:Math.cos(an)*(dr.ce.mag?230:300),vy:Math.sin(an)*(dr.ce.mag?230:300),t:0,d:E.dano*(dr.mult||1),sa:C.salaDe(dr.y)});}}else
   if(dr.ce&&dr.ce.lanza){const ux=dr.dirX||dr.face,uy=dr.dirY||0,ul=Math.hypot(ux,uy)||1,L=(E.alcance||60)+34; // lancero: pincha en línea hacia donde miras
    for(const h of hs){if(h.muerto||!DG.misma(h,dr))continue;const rx=h.x-dr.x,ry=h.y-dr.y,al=(rx*ux+ry*uy)/ul,sd=Math.abs(-rx*uy+ry*ux)/ul;if(al>-6&&al<L&&sd<24){h.dano(E.dano*(dr.mult||1));empuja(h,dr.x,dr.y,140);}}}
   else for(const h of hs){if(h.muerto)continue;const dx=h.x-dr.x,dy=h.y-dr.y;if(DG.misma(h,dr)&&Math.hypot(dx,dy)<70&&dx*dr.face>-14){h.dano(E.dano*(dr.mult||1));empuja(h,dr.x,dr.y,120);}}}}
 else if(dr.ast==='tajo'){if(dr.at>=.1/v){dr.ast='recupera';dr.at=0;}}
 else if(dr.at>=.2/v){dr.ast='idle';dr.at=0;}};
DG.dibujarJugador=function(g){const ce=dr.ce,jf=!!(ce&&ce.jefe),lz=!!(ce&&ce.lanza),ar=!!(ce&&ce.arq),mg=!!(ce&&ce.mag),es2=!!(ce&&ce.esc),k=jf?1.9:1.55,est2=dr.ast==='alza'||dr.ast==='tajo'||dr.ast==='recupera'?dr.ast:'sigue',mov=Math.hypot(dr.vx,dr.vy)>5,v=C.prisBono().vel,pa=dr.ast==='alza'?Math.min(1,dr.at/(.12/v)):dr.ast==='tajo'?Math.min(1,dr.at/(.1/v)):dr.ast==='recupera'?Math.min(1,dr.at/(.2/v)):0;const aim=lz?Math.max(-1.4,Math.min(1.4,Math.atan2(dr.dirY||0,Math.max(.12,Math.abs(dr.dirX||1))))):undefined; // la lanza apunta a donde miras

 if(dr.flash>0)D.destello(g,dr.x,dr.y-12*k,k,70,70,c=>D.esbirro(c,{x:0,y:12,k:1,face:dr.face,est:est2,mov,t:dr.t,idx:0,lanza:lz,jefe:jf,arq:ar,mag:mg,esc:es2,pa,aim}),dr.t);else D.esbirro(g,{x:dr.x,y:dr.y,k,face:dr.face,est:est2,mov,t:dr.t,idx:0,lanza:lz,jefe:jf,arq:ar,mag:mg,esc:es2,pa,aim});
 const by=dr.y-(jf?72:58);rr(g,dr.x-14,by,28,5,2.5,'#1d1a22','#000',.8);rr(g,dr.x-13,by+1,26*Math.max(0,dr.vida/dr.vidaMax),3,1.5,'#7dff8a');};
// ===== Puertas cerradas (madera con refuerzos de hierro, se agrietan y muestran su vida) =====
D.puertaCerrada=function(g,x,y,f,fl,sd){const w=84,h=86,ry=y-h+w/2,sh=fl>0?(Math.random()-.5)*2.6:0;
 g.save();g.translate(sh,0);g.lineJoin='round';
 g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,ry);g.arc(x,ry,w/2,Math.PI,0);g.lineTo(x+w/2,y);g.closePath();g.fillStyle='#5a3418';g.fill();
 g.save();g.clip();
 for(let i=0;i<5;i++){const px=x-w/2+i*w/5,gr=g.createLinearGradient(px,0,px+w/5,0);gr.addColorStop(0,'#9a6434');gr.addColorStop(1,'#6a3f22');g.fillStyle=gr;g.fillRect(px,y-h,w/5,h);g.strokeStyle='#2c1809';g.lineWidth=1.4;g.beginPath();g.moveTo(px,y-h);g.lineTo(px,y);g.stroke();}
 for(const by of[y-20,y-54]){g.fillStyle='#4a4f58';g.fillRect(x-w/2,by,w,7);g.strokeStyle='#1f2228';g.lineWidth=1;g.strokeRect(x-w/2,by,w,7);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x-w/2,by+1,w,1.6);for(const rx of[-30,-10,10,30]){g.fillStyle='#c8ced6';g.beginPath();g.arc(x+rx,by+3.5,1.4,0,7);g.fill();}}
 g.strokeStyle='#1a0e06';g.lineWidth=1.7;g.lineCap='round';
 if(f<.75){g.beginPath();g.moveTo(x-14,y-72);g.lineTo(x-8,y-54);g.lineTo(x-17,y-40);g.lineTo(x-12,y-26);g.stroke();}
 if(f<.45){g.beginPath();g.moveTo(x+16,y-74);g.lineTo(x+9,y-58);g.lineTo(x+18,y-44);g.moveTo(x+2,y-30);g.lineTo(x+8,y-12);g.stroke();}
 if(f<.2){g.fillStyle='#0d0805';g.beginPath();g.moveTo(x-6,y-62);g.lineTo(x+4,y-58);g.lineTo(x+1,y-46);g.lineTo(x-8,y-50);g.closePath();g.fill();}
 g.restore();
 g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,ry);g.arc(x,ry,w/2,Math.PI,0);g.lineTo(x+w/2,y);g.closePath();g.strokeStyle='#2c1809';g.lineWidth=2.4;g.stroke();
 g.beginPath();g.arc(x+13,y-38,4.6,0,7);g.strokeStyle='#d6dae0';g.lineWidth=2;g.stroke();
 if(f<1){rr(g,x-24,y-102,48,7,3.5,'#1d1a22','#000',.8);rr(g,x-23,y-101,46*Math.max(0,f),5,2.5,sd?'#e0563a':f>.5?'#d9a21b':'#e08a3a');if(sd){g.fillStyle='#ff6a5a';g.font='8px '+FT;g.textAlign='center';g.fillText('SIN DEFENSA',x,y-106);}}
 g.restore();};
// Una puerta cae 3 veces más rápido si nadie defiende la sala donde están los héroes (ningún esbirro vivo ahí).
DG.defiende=k=>es.some(e=>!e.muerto&&(e.ctl||C.salaDe(e.y)===k));
DG.puertasDibujar=function(g,t){const cx=C.sala.x+C.sala.w/2;C.divs.forEach((d,k)=>{const pu=C.puertas[k];if(pu&&pu.hp>0)D.puertaCerrada(g,cx,d,pu.hp/pu.max,pu.fl,pu.sd&&!DG.defiende(k));});};
// Las salas de más abajo no se ven hasta que los héroes llegan a ellas.
DG.niebla=function(g){const v=DG.sala();if(v===null||v>=C.estado.salas-1)return;const y0=C.divs[v];g.fillStyle='#0e0c11';g.fillRect(-60,y0,C.mundo.w+120,C.mundo.h-y0+120);};
// ===== Iconos =====
D.gema=function(g,x,y,s){s=s||1;g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';
 g.beginPath();g.moveTo(-7,-3);g.lineTo(-4,-8);g.lineTo(4,-8);g.lineTo(7,-3);g.lineTo(0,8);g.closePath();g.fillStyle='#d8243a';g.fill();g.strokeStyle='#4a0a14';g.lineWidth=1.3;g.stroke();
 g.beginPath();g.moveTo(-7,-3);g.lineTo(7,-3);g.moveTo(-2,-3);g.lineTo(0,8);g.moveTo(2,-3);g.lineTo(0,8);g.moveTo(-4,-8);g.lineTo(-2,-3);g.moveTo(4,-8);g.lineTo(2,-3);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.stroke();
 g.fillStyle='rgba(255,210,215,.85)';g.beginPath();g.moveTo(-4,-7);g.lineTo(-1,-7);g.lineTo(-2.5,-4);g.closePath();g.fill();g.restore();};
// Frascos de la tienda: poción maldita (morada con cráneo) y veneno (verde con gota).
D.frasco=function(g,x,y,s,tipo){const ven=tipo==='veneno',c=ven?['#d9ffb0','#6bd04a','#1f6a1c','#0f3a10']:['#e6c8ff','#a45ad8','#4a1a7a','#2a0a4a'];g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';
 g.beginPath();g.moveTo(-4,-14);g.lineTo(-4,-8);g.bezierCurveTo(-15,-4,-15,13,0,13);g.bezierCurveTo(15,13,15,-4,4,-8);g.lineTo(4,-14);g.closePath();
 const gr=g.createRadialGradient(-5,-2,2,0,2,18);gr.addColorStop(0,c[0]);gr.addColorStop(.45,c[1]);gr.addColorStop(1,c[2]);g.fillStyle=gr;g.fill();g.strokeStyle=c[3];g.lineWidth=2;g.stroke();
 g.fillStyle='#b98a52';g.fillRect(-5,-19,10,6);g.strokeStyle='#5a3a1c';g.lineWidth=1.4;g.strokeRect(-5,-19,10,6);
 g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-8,0,2,4.2,.3,0,7);g.fill();
 if(ven){g.fillStyle='#eaffd0';g.beginPath();g.moveTo(0,-2);g.quadraticCurveTo(6,6,0,10);g.quadraticCurveTo(-6,6,0,-2);g.fill();g.strokeStyle=c[3];g.lineWidth=1;g.stroke();}else D.craneo(g,0,3,5,true);
 g.restore();};
D.puertaIco=function(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.beginPath();g.moveTo(-8,9);g.lineTo(-8,-3);g.arc(0,-3,8,Math.PI,0);g.lineTo(8,9);g.closePath();g.fillStyle='#2a2036';g.fill();g.strokeStyle='#d6c9a8';g.lineWidth=2;g.stroke();
 g.beginPath();g.moveTo(-4,9);g.lineTo(-4,-2);g.arc(0,-2,4,Math.PI,0);g.lineTo(4,9);g.closePath();g.fillStyle='#d8243a';g.fill();g.restore();};
IN.bModo={x:8,y:84,w:112,h:36};IN.bGem={x:124,y:84,w:64,h:36};
DG.verBoton=()=>!TS.activo()&&(DG.activo()||DG.desbl());
// mini castillo (icono del botón)
DG.castilloIco=function(g,x,y,s,on){g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';const O=on?'#3a0a12':'#2a2630',P1=on?'#d9d2bc':'#9a96a3',P2=on?'#b3ab92':'#7a7684';
 g.fillStyle=P2;g.strokeStyle=O;g.lineWidth=1.6;for(const tx of[-9,9]){g.beginPath();g.rect(tx-4,-8,8,17);g.fill();g.stroke();g.beginPath();g.moveTo(tx-5,-8);g.lineTo(tx,-15);g.lineTo(tx+5,-8);g.closePath();g.fillStyle=on?'#c4283c':'#6a6272';g.fill();g.stroke();g.fillStyle=P2;}
 g.fillStyle=P1;g.beginPath();g.rect(-6,-4,12,13);g.fill();g.stroke();for(const bx of[-6,-1,4]){g.beginPath();g.rect(bx,-7,2.6,3);g.fill();g.stroke();}
 g.beginPath();g.moveTo(-3,9);g.lineTo(-3,3);g.arc(0,3,3,Math.PI,0);g.lineTo(3,9);g.closePath();g.fillStyle=on?'#ff9a3a':'#3a3444';g.fill();
 g.strokeStyle=O;g.lineWidth=1.2;g.beginPath();g.moveTo(0,-4);g.lineTo(0,-19);g.stroke();g.fillStyle=on?'#ffd35c':'#8a8596';g.beginPath();g.moveTo(0,-19);g.lineTo(8,-16.5);g.lineTo(0,-14);g.closePath();g.fill();g.restore();};
DG.botones=function(g){const t=performance.now()/1000;
 if(DG.verBoton()){const b=IN.bModo,dun=DG.activo(),ok=dun||(DG.lista()&&DG.libre()),rec=!dun&&DG.faltan()>0;
  g.save();if(ok&&!dun){g.shadowColor='rgba(255,80,70,.95)';g.shadowBlur=7+5*Math.sin(t*4);}
  const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);if(dun){gr.addColorStop(0,'#f2c230');gr.addColorStop(1,'#a8700c');}else if(ok){gr.addColorStop(0,'#e0566a');gr.addColorStop(1,'#7a1020');}else{gr.addColorStop(0,'#5e5868');gr.addColorStop(1,'#34303e');}
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle=gr;g.fill();g.restore();
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.strokeStyle=dun?'#6a440a':ok?'#ffd35c':'#8a8596';g.lineWidth=2;g.stroke();
  g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.roundRect(b.x+4,b.y+3,b.w-8,b.h*.32,6);g.fill();
  DG.castilloIco(g,b.x+19,b.y+20,.95,ok||dun);
  fx(g,dun?'SALIR':'CONQUISTA',b.x+72,b.y+17,ok||dun?'#fff':'#d8d2e0',dun?13:11.5,'center',dun?'rgba(90,50,4,.95)':ok?'rgba(70,6,16,.95)':'rgba(20,16,28,.9)',FT2);
  fx(g,dun?'de la conquista':ok?'¡LISTA!':rec?'en '+DG.faltan()+(DG.faltan()>1?' oleadas':' oleada'):'tras la oleada',b.x+72,b.y+30,dun?'#5a3a06':ok?'#ffe27a':'#bfb6cc',8,'center',dun?'rgba(0,0,0,0)':null);
  if(rec){const p=1-DG.faltan()/C.cq.cada;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.roundRect(b.x+38,b.y+b.h-5,b.w-46,3,2);g.fill();g.fillStyle='#ff8a6a';g.beginPath();g.roundRect(b.x+38,b.y+b.h-5,Math.max(2,(b.w-46)*p),3,2);g.fill();}}
 if(C.gem.desbl&&!TS.activo()){const b=IN.bGem;b.x=DG.verBoton()?IN.bModo.x+IN.bModo.w+4:8;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle='#2a2530';g.fill();g.strokeStyle='#d8243a';g.lineWidth=1.8;g.stroke();D.gema(g,b.x+17,b.y+18,1.1);fx(g,String(C.gem.n),b.x+31,b.y+23,'#ffd8dc',13,'left');}};
// HUD de la Conquista
DG.hud=function(g){
 D.barra(g,12,20,150,dr.espec?0:dr.vida/dr.vidaMax,dr.esb?'#c9d4c0':C.col.dragon,dr.espec?'SIN ESBIRRO':dr.esb?'ESBIRRO':'DRAGÓN');
 const vivos=hs.filter(h=>!h.muerto).length+cola,v=DG.sala(),roto=C.puertas.filter(p=>p.hp<=0).length;
 g.textAlign='right';g.fillStyle='#ff8a6a';g.font='12px '+FT;g.fillText('CONQUISTA',322,24);
 g.textAlign='left';g.fillStyle='#fff';g.font='11px '+FT;g.fillText('HÉROES  '+vivos,12,50);g.fillText('SALA  '+((v===null?C.estado.salas:v+1))+' / '+C.estado.salas,100,50);g.fillText('PUERTAS  '+roto+' / '+C.puertas.length,12,66);
 botonHud(g,IN.bStats,'st',0,true);
 if(aviso.t>0){g.globalAlpha=Math.min(1,aviso.t*2);g.fillStyle='#fff';g.font='17px '+FT;g.textAlign='center';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=4;g.strokeText(aviso.txt,C.W/2,124);g.fillText(aviso.txt,C.W/2,124);g.globalAlpha=1;}};
// ===== Mini animación inicial: los héroes se reúnen en el bosque y se topan con tu mazmorra =====
DG.arbol=function(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,2,26,7,0,0,7);g.fill();
 g.fillStyle='#5a3a22';g.fillRect(-5,-34,10,36);g.strokeStyle='#2c1a0e';g.lineWidth=1.6;g.strokeRect(-5,-34,10,36);
 for(const[cx,cy,r,c]of[[-14,-44,19,'#2f5a30'],[14,-46,18,'#2f5a30'],[0,-62,22,'#3a6e38']]){g.beginPath();g.arc(cx,cy,r,0,7);g.fillStyle=c;g.fill();g.strokeStyle='#17301a';g.lineWidth=1.8;g.stroke();g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.arc(cx-r*.3,cy-r*.35,r*.45,0,7);g.fill();}
 g.restore();};
DG.entrada=function(g,x,y,t){g.save();g.translate(x,y);g.lineJoin='round';const O='#1c2019';
 const bloques=(x0,y0,w,h)=>{g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();g.strokeStyle='rgba(28,32,25,.55)';g.lineWidth=1.2;for(let r=0;r*14<h;r++){const yy=y0+r*14;g.beginPath();g.moveTo(x0,yy);g.lineTo(x0+w,yy);for(let c=(r%2)*11;c<w;c+=22){g.moveTo(x0+c,yy);g.lineTo(x0+c,yy+14);}g.stroke();}g.restore();};
 const torre=(cx,w,h)=>{const x0=cx-w/2,gr=g.createLinearGradient(x0,0,x0+w,0);gr.addColorStop(0,'#8a9084');gr.addColorStop(.55,'#6a7068');gr.addColorStop(1,'#4a5246');
  g.fillStyle=gr;g.fillRect(x0,-h,w,h);bloques(x0,-h,w,h);g.strokeStyle=O;g.lineWidth=2.6;g.strokeRect(x0,-h,w,h);
  for(let i=0;i<3;i++){g.fillStyle=gr;g.fillRect(x0+i*(w/3)+1,-h-12,w/3-4,14);g.strokeRect(x0+i*(w/3)+1,-h-12,w/3-4,14);} // almenas
  g.beginPath();g.moveTo(x0-4,-h-12);g.lineTo(cx,-h-58);g.lineTo(x0+w+4,-h-12);g.closePath();g.fillStyle='#8f1e30';g.fill();g.stroke(); // techo rojo
  g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x0,-h-12);g.lineTo(cx,-h-58);g.lineTo(cx-6,-h-12);g.fill();
  g.beginPath();g.roundRect(cx-5,-h*.6,10,20,5);g.fillStyle='#ffb04a';g.fill();g.stroke();}; // ventana con luz
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,4,150,16,0,0,7);g.fill();
 // cuerpo central
 const gr=g.createLinearGradient(-90,0,90,0);gr.addColorStop(0,'#868c80');gr.addColorStop(.5,'#6a7068');gr.addColorStop(1,'#52594e');g.fillStyle=gr;g.fillRect(-92,-130,184,130);bloques(-92,-130,184,130);g.strokeStyle=O;g.lineWidth=2.6;g.strokeRect(-92,-130,184,130);
 for(let i=0;i<5;i++){g.fillStyle=gr;g.fillRect(-92+i*37,-144,30,16);g.strokeRect(-92+i*37,-144,30,16);}
 torre(-108,46,176);torre(108,46,176);
 // calavera de dragón sobre la puerta
 g.save();g.translate(0,-108);g.beginPath();g.arc(0,0,17,0,7);g.fillStyle='#f4efdc';g.fill();g.stroke();for(const s of[-1,1]){g.beginPath();g.moveTo(s*11,-9);g.quadraticCurveTo(s*24,-14,s*21,-26);g.quadraticCurveTo(s*15,-18,s*8,-14);g.fillStyle='#e8e0c4';g.fill();g.stroke();g.beginPath();g.ellipse(s*6,-1,3.6,4.4,0,0,7);g.fillStyle='#8f1e30';g.fill();}g.restore();
 // arco de entrada con dovelas
 for(let i=0;i<9;i++){const a=Math.PI+i/9*Math.PI,a2=Math.PI+(i+1)/9*Math.PI;g.beginPath();g.arc(0,-46,50,a,a2);g.arc(0,-46,34,a2,a,true);g.closePath();g.fillStyle=i%2?'#9aa094':'#868c80';g.fill();g.strokeStyle=O;g.lineWidth=1.6;g.stroke();}
 g.beginPath();g.moveTo(-34,0);g.lineTo(-34,-46);g.arc(0,-46,34,Math.PI,0);g.lineTo(34,0);g.closePath();const gl=g.createRadialGradient(0,-24,4,0,-24,50);gl.addColorStop(0,'#ff9a3a');gl.addColorStop(.4,'#8a2a14');gl.addColorStop(1,'#140a08');g.fillStyle=gl;g.fill();g.strokeStyle=O;g.lineWidth=2.4;g.stroke();
 g.save();g.clip();g.strokeStyle='#2a2630';g.lineWidth=3;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*9,-84);g.lineTo(i*9,-6);g.stroke();}for(const yy of[-62,-34]){g.beginPath();g.moveTo(-34,yy);g.lineTo(34,yy);g.stroke();}g.restore(); // rastrillo
 // escalones
 for(let i=0;i<3;i++){g.fillStyle=i%2?'#7a8074':'#8a9084';g.fillRect(-48-i*8,i*5,96+i*16,6);g.strokeStyle=O;g.lineWidth=1.6;g.strokeRect(-48-i*8,i*5,96+i*16,6);}
 // estandartes y antorchas
 for(const s of[-1,1]){const bx=s*62;g.fillStyle='#8f1e30';g.beginPath();g.moveTo(bx-9,-122);g.lineTo(bx+9,-122);g.lineTo(bx+9,-62);g.lineTo(bx,-70);g.lineTo(bx-9,-62);g.closePath();g.fill();g.strokeStyle='#4f0f1c';g.lineWidth=1.4;g.stroke();g.fillStyle='#f6c93c';g.beginPath();g.arc(bx,-100,5,0,7);g.fill();g.strokeStyle='#8f640c';g.stroke();
  const fl=1+Math.sin(t*12+s)*.15,tx=s*44;g.fillStyle='#5a3a22';g.fillRect(tx-2.5,-34,5,16);g.strokeStyle=O;g.lineWidth=1;g.strokeRect(tx-2.5,-34,5,16);g.fillStyle='#ff8a2a';g.beginPath();g.ellipse(tx,-40,5.5*fl,9*fl,0,0,7);g.fill();g.fillStyle='#ffe27a';g.beginPath();g.ellipse(tx,-38,2.6*fl,5*fl,0,0,7);g.fill();}
 g.restore();};
DG.introDibujar=function(g,tt){if(DG.mapa===1)return DG.intro2(g,tt);if(DG.mapa===2)return DG.intro3(g,tt);if(DG.mapa===3)return DG.intro4(g,tt);const W=C.W,H=C.H,pan=Math.min(1,Math.max(0,(tt-3)/2.4)),ease=pan*pan*(3-2*pan);
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1b2438');gr.addColorStop(.42,'#3a4a4a');gr.addColorStop(1,'#1d2a1c');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='#e8e4c8';g.beginPath();g.arc(70,92,22,0,7);g.fill();g.fillStyle='#1b2438';g.beginPath();g.arc(79,87,19,0,7);g.fill();
 g.save();g.translate(-ease*190,0);
 g.fillStyle='#1f2f1c';g.fillRect(-100,330,W+500,H);
 g.fillStyle='#4a3a28';g.beginPath();g.moveTo(-100,420);g.lineTo(W+400,404);g.lineTo(W+400,474);g.lineTo(-100,494);g.closePath();g.fill();g.strokeStyle='#2c2218';g.lineWidth=2;g.stroke();
 for(let i=0;i<14;i++)DG.arbol(g,-80+i*58+(i%3)*9,352+(i%2)*14,.6);
 DG.entrada(g,420,436,tt);
 const lst=DG.grupo.map((tp,i)=>{const jf=C.esJ(tp),fx=70+(i%5)*38+(tp==='jefeE'?120:jf?18:0),fy=440+Math.floor(i/5)*36;let x,y=fy;
  const arr=Math.min(1,Math.max(0,(tt-i*.12)/2.3)),marcha=Math.max(0,tt-5.3);x=Math.min(fx-330*(1-arr*(2-arr))+marcha*95,400+((i%5)-2)*9);
  const mov=arr<1||marcha>0,prep=!mov&&tt>2.6&&tt<5.2,ph=prep?(tt*1.4+i*.37)%1:0,state=prep?(ph<.35?'windup':ph<.5?'swing':'walk'):'walk',st=prep?(ph<.35?ph:ph-.35):0;
  return{y,f:()=>{const k=jf?2.1*.95:1.6*.95;g.save();g.translate(x,y-12*k);g.scale(k,k);dibH(tp)(g,{x:0,y:0,face:1,vx:mov?20:0,vy:0,t:tt+i,state,st});g.restore();}};});
 lst.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 for(let i=0;i<6;i++)DG.arbol(g,-30+i*170,600+(i%2)*10,1.1);
 g.restore();
 const bar=Math.min(1,tt/.6)*46;g.fillStyle='#000';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);
 g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;g.font='17px '+FT;
 const tx=tt<2.6?'Los héroes se reúnen en el bosque…':tt<5.2?'…y encuentran la mazmorra del dragón':'¡Al ataque!';g.strokeText(tx,W/2,H-62);g.fillText(tx,W/2,H-62);
 g.font='11px '+FT;g.fillStyle='#cfc7b4';if(tt>3)g.fillText('Toca para saltar',W/2,H-18);
 if(tt>DG.tiMax-.7){g.fillStyle='rgba(0,0,0,'+Math.min(1,(tt-(DG.tiMax-.7))/.7)+')';g.fillRect(0,0,W,H);}};
// Intro del nivel 2: anochecer rojizo, páramo de rocas. El jefe escudero llega primero y se planta; sus arqueros se quedan detrás. Solo la mazmorra (DG.entrada) es igual.
DG.roca=function(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,2,24,6,0,0,7);g.fill();g.beginPath();g.moveTo(-22,0);g.lineTo(-15,-18);g.lineTo(-3,-26);g.lineTo(11,-20);g.lineTo(22,-4);g.lineTo(19,0);g.closePath();g.fillStyle='#4a3a40';g.fill();g.strokeStyle='#1f1519';g.lineWidth=1.8;g.stroke();g.fillStyle='rgba(255,170,120,.18)';g.beginPath();g.moveTo(-15,-18);g.lineTo(-3,-26);g.lineTo(-6,-10);g.closePath();g.fill();g.restore();};
DG.intro2=function(g,tt){const W=C.W,H=C.H,pan=Math.min(1,Math.max(0,(tt-3.4)/2.2)),ease=pan*pan*(3-2*pan);
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a0f2a');gr.addColorStop(.4,'#7a2f3a');gr.addColorStop(.55,'#d8703a');gr.addColorStop(1,'#2a1a1a');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='#ffb060';g.beginPath();g.arc(250,300,46,0,7);g.fill();g.fillStyle='rgba(255,200,120,.25)';g.beginPath();g.arc(250,300,70,0,7);g.fill();
 g.fillStyle='#2a1624';g.beginPath();g.moveTo(0,340);for(let i=0;i<=8;i++)g.lineTo(i*50,300+((i*37)%5)*16-(i%2)*20);g.lineTo(W,340);g.closePath();g.fill();
 g.save();g.translate(-ease*190,0);
 g.fillStyle='#2a1c1c';g.fillRect(-100,340,W+500,H);
 g.fillStyle='#5a4036';g.beginPath();g.moveTo(-100,432);g.lineTo(W+400,420);g.lineTo(W+400,486);g.lineTo(-100,502);g.closePath();g.fill();g.strokeStyle='#2a1810';g.lineWidth=2;g.stroke();
 for(let i=0;i<9;i++)DG.roca(g,-60+i*86+(i%3)*14,372+(i%2)*14,.7+(i%3)*.12);
 DG.entrada(g,420,436,tt);
 const marcha=Math.max(0,tt-5.6),ent=Math.min(1,tt/3.2),pe=ent*(2-ent);
 const lst=DG.grupo.map((tp,i)=>{const jf=tp==='jefeE',j=i-1,fy=jf?474:(420+(j%2)*30),stop=jf?410:(322-Math.floor(j/2)*44),x0=jf?60:-30-Math.floor(j/2)*44;
  let x=x0+(stop-x0)*pe;if(marcha>0)x=Math.min(stop+(jf?44:30),x+marcha*40);
  const mov=ent<1||marcha>0,prep=!mov&&tt>3.2&&tt<5.6,state=prep?(jf?'windup':'windup'):'walk',st=prep?Math.min(.3,(tt-3.2)*.5):0;
  return{y:jf?fy+400:fy,f:()=>{const k=jf?2.3:1.5;g.save();g.translate(x,fy-12*k);g.scale(k,k);dibH(tp)(g,{x:0,y:0,face:1,vx:mov?20:0,vy:0,t:tt+i,state,st});g.restore();}};});
 lst.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 for(let i=0;i<5;i++)DG.roca(g,-20+i*190,600+(i%2)*10,1.5);
 g.restore();
 for(let i=0;i<14;i++){const ex=(i*97+tt*30)%W,ey=H-((i*61+tt*45)%H);g.fillStyle='rgba(255,170,80,.5)';g.fillRect(ex,ey,2,2);}
 const bar=Math.min(1,tt/.6)*46;g.fillStyle='#000';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);
 g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;g.font='17px '+FT;
 const tx=tt<3.2?'Un jefe de acero guía a sus arqueros…':tt<5.6?'…se plantan ante la mazmorra del dragón':'¡Al ataque!';g.strokeText(tx,W/2,H-62);g.fillText(tx,W/2,H-62);
 g.font='11px '+FT;g.fillStyle='#cfc7b4';if(tt>1)g.fillText('Toca para saltar',W/2,H-18);
 if(tt>DG.tiMax-.7){g.fillStyle='rgba(0,0,0,'+Math.min(1,(tt-(DG.tiMax-.7))/.7)+')';g.fillRect(0,0,W,H);}};
// Intro del nivel 3: amanecer frío en las montañas, vista desde atrás. Los lanceros bajan por un sendero en zigzag hacia la mazmorra, que se ve a lo lejos en el valle; luego la cámara se acerca a su entrada (DG.entrada, la misma de siempre).
DG.monte=function(g,x,y,w,h,c,n){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w*.12,y-h*.82);g.lineTo(x,y-h);g.lineTo(x+w*.18,y-h*.7);g.lineTo(x+w/2,y);g.closePath();g.fillStyle=c;g.fill();if(n){g.beginPath();g.moveTo(x-w*.12,y-h*.82);g.lineTo(x,y-h);g.lineTo(x+w*.18,y-h*.7);g.lineTo(x+w*.08,y-h*.74);g.lineTo(x,y-h*.8);g.lineTo(x-w*.06,y-h*.72);g.closePath();g.fillStyle=n;g.fill();}};
DG.camino=[[300,700],[330,612],[110,560],[96,520],[300,486],[296,462],[232,446]];
DG.enCamino=u=>{const P=DG.camino,n=P.length-1,f=Math.max(0,Math.min(1,u))*n,i=Math.min(n-1,Math.floor(f)),r=f-i,a=P[i],b=P[i+1];return{x:a[0]+(b[0]-a[0])*r,y:a[1]+(b[1]-a[1])*r,f:b[0]>a[0]?1:-1};};
DG.intro3=function(g,tt){const W=C.W,H=C.H,zm=Math.min(1,Math.max(0,(tt-4.6)/2.4)),ez=zm*zm*(3-2*zm),Z=1+ez*1.9,cx=232,cy=430;
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#16203a');gr.addColorStop(.35,'#4a5f86');gr.addColorStop(.6,'#c8a890');gr.addColorStop(1,'#2a3040');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.translate(cx,cy);g.scale(Z,Z);g.translate(-cx,-cy);
 g.fillStyle='rgba(255,220,170,.5)';g.beginPath();g.arc(110,330,30,0,7);g.fill();
 for(let i=0;i<6;i++)DG.monte(g,-20+i*80,372,180,150+(i%3)*40,'#3a4866','#c8d4e8');
 for(let i=0;i<5;i++)DG.monte(g,20+i*90,410,200,110+(i%2)*30,'#2a3450');
 g.fillStyle='#24302a';g.fillRect(-60,400,W+120,H);
 g.fillStyle='rgba(200,210,230,.22)';g.fillRect(-60,404,W+120,22); // neblina del valle
 g.strokeStyle='#6a5a48';g.lineCap='round';g.lineJoin='round';const P=DG.camino;
 for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];g.lineWidth=Math.max(3,42*((a[1]-440)/260));g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();}
 g.save();g.translate(cx,446);g.scale(.42,.42);DG.entrada(g,0,0,tt);g.restore();
 for(const[x,y,s]of[[60,470,.45],[350,478,.5],[20,540,.8],[380,560,.9]])DG.arbol(g,x,y,s);
 const lst=DG.grupo.map((tp,i)=>{const jf=tp==='jefeL',d=jf?0:1+i*.42,u=Math.min(1,Math.max(0,(tt-d*.5)*.15+(jf?.08:0))),p=DG.enCamino(u),
   k=(jf?1.25:1)*Math.max(.18,(p.y-430)/150),sx=((i%2)*2-1)*6*k;
  return{y:p.y,f:()=>{if(p.y>H/Z+cy)return;g.save();g.translate(p.x+sx,p.y-12*k);g.scale(k,k);dibH(tp)(g,{x:0,y:0,face:p.f,vx:u<1?20:0,vy:0,t:tt*1.4+i,state:'walk',st:0});g.restore();}};});
 lst.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 g.restore();
 for(let i=0;i<10;i++){const ex=(i*83+tt*22)%(W+40)-20,ey=(i*57)%H;g.fillStyle='rgba(235,240,255,.35)';g.fillRect(ex,ey+Math.sin(tt+i)*6,2,2);} // copos/brillo frío
 const bar=Math.min(1,tt/.6)*46;g.fillStyle='#000';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);
 g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;g.font='17px '+FT;
 const tx=tt<3?'Desde las montañas, el super lancero…':tt<5.8?'…divisa la mazmorra del dragón a lo lejos':'¡Al ataque!';g.strokeText(tx,W/2,H-62);g.fillText(tx,W/2,H-62);
 g.font='11px '+FT;g.fillStyle='#cfc7b4';if(tt>1)g.fillText('Toca para saltar',W/2,H-18);
 if(tt>DG.tiMax-.7){g.fillStyle='rgba(0,0,0,'+Math.min(1,(tt-(DG.tiMax-.7))/.7)+')';g.fillRect(0,0,W,H);}};
// Intro del nivel 4: noche de luna llena. El super arquero, en lo alto de una colina, tensa su arco rúnico y dispara 3 flechas de luz que cruzan el cielo y se clavan en la puerta de la mazmorra; delante, sus escuderos forman un muro de escudos.
DG.intro4=function(g,tt){const W=C.W,H=C.H,pan=Math.min(1,Math.max(0,(tt-3)/2.2)),ease=pan*pan*(3-2*pan),Q=C.jefeA;
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#08141e');gr.addColorStop(.45,'#163a44');gr.addColorStop(.62,'#2a5a5a');gr.addColorStop(1,'#0e1a1c');g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(let i=0;i<22;i++){const sx=(i*67)%W,sy=40+((i*41)%220),a=.3+.35*Math.sin(tt*2+i*1.7);g.fillStyle='rgba(220,255,250,'+a+')';g.fillRect(sx,sy,1.6,1.6);} // estrellas
 g.save();g.translate(-ease*70,0);{const mg=g.createRadialGradient(150,250,40,150,250,140);mg.addColorStop(0,'rgba(200,255,240,.35)');mg.addColorStop(1,'rgba(200,255,240,0)');g.fillStyle=mg;g.fillRect(0,100,W,300);
  g.fillStyle='#e8f4ec';g.beginPath();g.arc(150,250,74,0,7);g.fill();g.fillStyle='rgba(150,190,180,.35)';for(const[x,y,r]of[[124,232,13],[176,270,9],[168,222,6],[132,282,7]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();}}g.restore(); // luna llena
 g.save();g.translate(-ease*190,0);
 g.fillStyle='#10262a';g.beginPath();g.moveTo(-100,380);for(let i=0;i<=10;i++)g.lineTo(-100+i*70,352+((i*31)%4)*10);g.lineTo(W+500,380);g.lineTo(W+500,H);g.lineTo(-100,H);g.closePath();g.fill(); // colinas lejanas
 g.fillStyle='#162e2c';g.fillRect(-100,400,W+600,H);
 g.fillStyle='#2e3e36';g.beginPath();g.moveTo(-100,452);g.lineTo(W+400,436);g.lineTo(W+400,500);g.lineTo(-100,516);g.closePath();g.fill();g.strokeStyle='#14201c';g.lineWidth=2;g.stroke(); // camino
 g.fillStyle='#1c3832';g.beginPath();g.moveTo(10,470);g.quadraticCurveTo(40,404,120,398);g.quadraticCurveTo(196,402,226,470);g.closePath();g.fill();g.strokeStyle='#0c1c18';g.lineWidth=2;g.stroke(); // la colina del arquero
 g.fillStyle='rgba(200,255,240,.12)';g.beginPath();g.moveTo(60,420);g.quadraticCurveTo(110,400,150,404);g.quadraticCurveTo(110,410,70,428);g.closePath();g.fill();
 DG.entrada(g,430,446,tt);
 const sh=tt>=2.8?Math.min(1,(tt-2.8)/.9):0,hit=tt>=3.7; // flechas de luz: salen a los 2.8 s y se clavan en la puerta
 const bx=120+30,by=398-34,tx=420,ty=410;
 if(sh>0){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let j=-1;j<=1;j++){const ex=tx+j*8,ey=ty+j*10,x=bx+(ex-bx)*sh,y=by+(ey-by)*sh-Math.sin(sh*Math.PI)*60,an=Math.atan2((ey-by)-Math.cos(sh*Math.PI)*60*Math.PI*.25,ex-bx);
   g.strokeStyle='rgba(95,240,208,.35)';g.lineWidth=7;g.beginPath();g.moveTo(x-Math.cos(an)*26,y-Math.sin(an)*26);g.lineTo(x,y);g.stroke();g.strokeStyle='#eafffa';g.lineWidth=2;g.beginPath();g.moveTo(x-Math.cos(an)*14,y-Math.sin(an)*14);g.lineTo(x+Math.cos(an)*4,y+Math.sin(an)*4);g.stroke();}
  if(hit){const q=Math.min(1,(tt-3.7)/.6);g.fillStyle='rgba(160,255,230,'+(1-q)*.7+')';g.beginPath();g.arc(tx,ty,10+q*50,0,7);g.fill();g.strokeStyle='rgba(200,255,240,'+(1-q)+')';g.lineWidth=3;g.beginPath();g.arc(tx,ty,14+q*70,0,7);g.stroke();}g.restore();}
 const marcha=Math.max(0,tt-5.4);let ie=0,io=0;
 const lst=DG.grupo.map((tp,i)=>{const jf=tp==='jefeA',es=tp==='escudo';let fx2,fy;if(jf){fx2=120;fy=400;}else if(es){fx2=64+ie*34;fy=490+(ie%2)*8;ie++;}else{fx2=10+io*30;fy=446+(io%2)*10;io++;}
  const arr=jf?1:Math.min(1,Math.max(0,(tt-i*.08)/1.6));let x=fx2-260*(1-arr*(2-arr))+marcha*(jf?70:90),y=fy;if(jf&&marcha>0){y=Math.min(470,fy+marcha*50);}
  const mov=(!jf&&arr<1)||marcha>0;let state='walk',st=0;
  if(jf&&!mov){if(tt>1.2&&tt<2.8){state='windup';st=Math.min(Q.alza,(tt-1.2)/1.6*Q.alza);}else if(tt>=2.8&&tt<2.8+Q.tajo){state='swing';st=tt-2.8;}else if(tt>=2.8+Q.tajo&&tt<3.5){state='recover';st=tt-2.8-Q.tajo;}}
  else if(es&&!mov&&tt>1.4){state='windup';st=Math.min(.3,(tt-1.4)*.4);} // muro de escudos
  return{y:jf?y-60:y,f:()=>{const k=jf?2.4:1.55;g.save();g.translate(x,y-12*k);g.scale(k,k);dibH(tp)(g,{x:0,y:0,face:1,vx:mov?20:0,vy:0,t:tt+i,state,st});g.restore();}};});
 lst.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 g.restore();
 for(let i=0;i<12;i++){const u=(tt*.12+i*.083)%1,ex=(i*71)%W+Math.sin(tt+i)*8,ey=H-90-u*300;g.fillStyle='rgba(150,255,220,'+(Math.sin(u*Math.PI)*.6)+')';g.fillRect(ex,ey,2,2);} // luciérnagas
 const bar=Math.min(1,tt/.6)*46;g.fillStyle='#000';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);
 g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;g.font='17px '+FT;
 const tx2=tt<2.8?'Bajo la luna, el super arquero apunta…':tt<5.4?'…y sus escuderos le cubren':'¡Al ataque!';g.strokeText(tx2,W/2,H-62);g.fillText(tx2,W/2,H-62);
 if(tt>5.4){g.font='12px '+FT;g.fillStyle='#8ff5dc';g.strokeText('Rompe a los escuderos: se llevan sus golpes',W/2,H-40);g.fillText('Rompe a los escuderos: se llevan sus golpes',W/2,H-40);}
 g.font='11px '+FT;g.fillStyle='#cfc7b4';if(tt>1)g.fillText('Toca para saltar',W/2,H-18);
 if(tt>DG.tiMax-.7){g.fillStyle='rgba(0,0,0,'+Math.min(1,(tt-(DG.tiMax-.7))/.7)+')';g.fillRect(0,0,W,H);}};
// ===== Intro del jefe final (el dragón despierta) =====
DG.jefeDibujar=function(g,tt){const W=C.W,H=C.H,T=DG.tjMax,sal=Math.min(1,Math.max(0,(T-tt)/.5)),ent=Math.min(1,tt/.5),px=(DG.home.x-cam.x)*C.zoom,py=(DG.home.y-16-cam.y)*C.zoom;
 // foco: todo oscuro menos tu dragón
 {const r=150+Math.sin(tt*3)*6,gr=g.createRadialGradient(px,py,r*.35,px,py,r*1.6);gr.addColorStop(0,'rgba(10,4,6,0)');gr.addColorStop(1,'rgba(10,4,6,'+(.78*ent*sal)+')');g.fillStyle=gr;g.fillRect(0,0,W,H);}
 // brasas que suben alrededor
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const u=(tt*.45+i*.137)%1,x=px+Math.sin(i*2.3+tt*.8)*(60+i*4),y=py+60-u*260,a=Math.sin(u*Math.PI)*ent*sal;g.fillStyle='rgba(255,'+(120+i*4)+',60,'+a*.8+')';g.beginPath();g.arc(x,y,1.4+(i%3)*.7,0,7);g.fill();}
 // rugido: destello y ondas de choque
 if(tt>1.4){const q=tt-1.4;if(q<.25){g.fillStyle='rgba(255,240,220,'+(1-q/.25)*.6+')';g.fillRect(0,0,W,H);}
  for(let k=0;k<3;k++){const v=q-k*.22;if(v<0||v>1)continue;g.strokeStyle='rgba(255,170,80,'+(1-v)*.8+')';g.lineWidth=6*(1-v)+1;g.beginPath();g.ellipse(px,py,30+v*260,(30+v*260)*.6,0,0,7);g.stroke();}}
 g.restore();
 // franjas de cine
 const bar=ent*62*sal;g.fillStyle='#000';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);
 // cinta del nombre: entra en diagonal desde la izquierda
 if(tt>1.55){const e=Math.min(1,(tt-1.55)/.35),ee=1-Math.pow(1-e,3),ox=(1-ee)*-W*1.2+(1-sal)*W*1.2,cy=H*.7;
  g.save();g.translate(ox,0);g.translate(W/2,cy);g.rotate(-.06);
  g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.moveTo(-W*.6,-38);g.lineTo(W*.6,-46);g.lineTo(W*.6,46);g.lineTo(-W*.6,52);g.closePath();g.fill();
  let gr=g.createLinearGradient(0,-34,0,34);gr.addColorStop(0,'#c4453a');gr.addColorStop(1,'#6a1a18');g.fillStyle=gr;g.beginPath();g.moveTo(-W*.6,-32);g.lineTo(W*.6,-38);g.lineTo(W*.6,36);g.lineTo(-W*.6,42);g.closePath();g.fill();
  g.strokeStyle='#f2c230';g.lineWidth=2;g.beginPath();g.moveTo(-W*.6,-26);g.lineTo(W*.6,-32);g.moveTo(-W*.6,36);g.lineTo(W*.6,30);g.stroke();
  // letras que caen una a una
  const N='DRAGÓN';g.font='42px '+FT2;g.textAlign='center';g.lineJoin='round';const ws=[...N].map(c=>g.measureText(c).width),tot=ws.reduce((a,b)=>a+b,0)+(N.length-1)*3;let x=-tot/2;
  [...N].forEach((c,i)=>{const lt=tt-1.75-i*.07,k=lt<0?0:Math.min(1,lt/.16),sc=k<1?2.4-1.4*k:1;x+=ws[i]/2;if(k>0){g.save();g.translate(x,10);g.scale(sc,sc);g.globalAlpha=Math.min(1,k*1.5);g.lineWidth=8;g.strokeStyle='#2a0508';g.strokeText(c,0,0);g.fillStyle='#ffd35c';g.fillText(c,0,0);g.fillStyle='rgba(255,255,255,.35)';g.fillText(c,0,-2);g.restore();}x+=ws[i]/2+3;});
  if(tt>2.3){const a=Math.min(1,(tt-2.3)/.3);g.globalAlpha=a;fx(g,'GUARDIÁN DE LA MAZMORRA',0,30,'#ffe9b8',11,'center','rgba(40,6,6,.95)');}
  g.restore();
  // fichas: vida y daño
  if(tt>2.5){const a=Math.min(1,(tt-2.5)/.3)*sal;g.save();g.globalAlpha=a;[['VIDA',Math.round(dr.vidaMax)],['DAÑO','x'+(dr.mult||1).toFixed(1)]].forEach(([n,v],i)=>{const b={x:W/2-118+i*124,y:cy+58,w:112,h:30};g.fillStyle='rgba(20,10,12,.85)';g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fill();g.strokeStyle='#f2c230';g.lineWidth=1.6;g.stroke();
   fx(g,n,b.x+10,b.y+19,'#ffcf6a',10,'left','rgba(0,0,0,0)');fx(g,String(v),b.x+b.w-10,b.y+20,'#fff',14,'right','rgba(40,6,6,.95)',FT2);});g.restore();}}};
DG.finDibujar=function(g){const v=est==='victoria';if(!v)return panelFin(g,{cq:1,ola:Math.max(0,(DG.grupo||[]).length-hs.filter(h=>!h.muerto).length-cola)+' / '+(DG.grupo||[]).length,gem:DG.total||0});g.fillStyle='rgba(20,16,28,.72)';g.fillRect(0,0,C.W,C.H);g.textAlign='center';g.fillStyle=v?'#ffe27a':'#fff';
 g.font='30px '+FT;g.fillText(v?'¡MAZMORRA DEFENDIDA!':'EL DRAGÓN HA CAÍDO',C.W/2,270);g.font='16px '+FT;g.fillStyle='#fff';
 if(v){g.fillStyle='#ffd8dc';D.gema(g,C.W/2-48,314,1.3);g.fillText('+'+DG.total+' gemas rojas',C.W/2+8,320);if(DG.jefeNuevo){g.fillStyle='#ffe27a';g.fillText(({jefeE:'¡Cayó el jefe escudero! Su cuerpo te espera',jefeL:'¡Cayó el super lancero! Su cuerpo te espera',jefeA:'¡Cayó el super arquero! Su cuerpo te espera'}[DG.jefeNuevo]||'¡Cayó el héroe jefe! Su cuerpo te espera'),C.W/2,358);g.fillText('en tu mazmorra',C.W/2,380);}if(DG.nuevaTienda){g.fillStyle='#ffd8dc';g.fillText('¡Tienda de gemas desbloqueada!',C.W/2,DG.jefeNuevo?412:358);}}
 else{g.fillText('Los héroes saquearon tu tesoro',C.W/2,320);}
 g.fillStyle='#fff';if(t-tFin>3)g.fillText('Toca para volver a tu mazmorra',C.W/2,450);};
// ===== Panel de modos =====
const DM={abierto:false,pg:false,bCerrar:{x:110,y:578,w:140,h:34},bAccion:{x:36,y:522,w:288,h:50},bPart:{x:28,y:578,w:76,h:34},bTest:{x:256,y:578,w:76,h:34}};
DM.abrir=()=>{DM.abierto=true;DM.pg=false;};DM.cerrar=()=>{DM.abierto=false;DM.pg=false;};
// ----- PARTIDAS: 3 guardados independientes (probar cosas o balance sin tocar tu partida) -----
DM.resumen=n=>{try{const a=JSON.parse(localStorage.getItem(KS(n))||'null'),b=JSON.parse(localStorage.getItem(KG(n))||'{}');if(!a&&!b.n&&!b.desbl)return null;return{ola:a?a.oleada||1:1,salas:a?a.salas||1:1,oro:a?a.oro||0:0,gem:b.n||0};}catch(e){return null;}};
DM.bSlot=(i,k)=>k?({x:226,y:104+i*118+60,w:90,h:34}):({x:44,y:104+i*118+60,w:176,h:34});
DM.cambiar=n=>{if(C.modo==='normal')C.guardar();try{localStorage.setItem('dd_slot',String(n));}catch(e){}location.reload();};
DM.borrar=n=>{try{localStorage.removeItem(KS(n));localStorage.removeItem(KG(n));}catch(e){}if(n===SLOT){try{localStorage.setItem('dd_slot',String(n));}catch(e){}C.modo='x';location.reload();}else aviso={txt:'Partida '+n+' borrada',t:1.6};};
DM.tocarPg=function(p){for(let i=1;i<=3;i++){const j=i-1;if(i!==SLOT&&dentro(p,DM.bSlot(j,0))){DM.cambiar(i);return;}
  if(DM.resumen(i)&&dentro(p,DM.bSlot(j,1))){if(conf2('slb'+i,'Toca otra vez: BORRAR la partida '+i))DM.borrar(i);return;}}};
DM.dibujarPg=function(g,t){
 for(let i=1;i<=3;i++){const j=i-1,y=104+j*118,r=DM.resumen(i),on=i===SLOT;
  g.beginPath();g.roundRect(40,y,280,108,12);g.fillStyle=on?'#4a2a3a':'#2f2236';g.fill();g.strokeStyle=on?'#ffd35c':'#6a5a70';g.lineWidth=on?3:1.6;g.stroke();
  fx(g,'PARTIDA '+i,52,y+24,on?'#ffe9b8':'#e0d0e8',16);if(on)fx(g,'ACTUAL',308,y+22,'#7dff8a',11,'right');
  fx(g,r?'Ola '+(r.ola)+'  ·  Salas '+r.salas+'  ·  Oro '+r.oro+'  ·  Gemas '+r.gem:'Vacía (partida nueva)',52,y+46,'#cfc0d8',10);
  if(on)btn(g,DM.bSlot(j,0),{txt:'JUGANDO AQUÍ',on:false});else btn(g,DM.bSlot(j,0),{txt:r?'CONTINUAR':'EMPEZAR',col:['#7ad04a','#3f8a24','#1a4a10']});
  btn(g,DM.bSlot(j,1),{txt:'BORRAR',on:!!r,conf:confOn('slb'+i),col:['#e0705a','#a8362a','#4a110e']});}};
DM.tocar=function(x,y){const p={x,y};if(dentro(p,DM.bCerrar)||x<10||x>350||y<30||y>630){if(DM.pg&&dentro(p,DM.bCerrar)){DM.pg=false;return;}DM.cerrar();return;}
 if(DM.pg&&dentro(p,DM.bPart)){DM.pg=false;return;}
 if(DM.pg){DM.tocarPg(p);return;}
 if(!DG.activo())pestanasR(DG.niveles.length,200).forEach((b,i)=>{if(dentro(p,b)&&DG.mapa!==i){if(!DG.abierto(i)){aviso={txt:'Gana el '+DG.niveles[i-1].n+' para desbloquearlo',t:2};return;}DG.mapa=i;CONF.k=null;}});
 if(dentro(p,DM.bAccion)){if(DG.activo()){if(conf2('cqs','Toca otra vez: sales SIN terminar'))DG.salir();}else if(!DG.abierto(DG.mapa))aviso={txt:'Gana el '+DG.niveles[DG.mapa-1].n+' primero',t:2};else if(!DG.lista()||!DG.libre())aviso={txt:'Conquista: '+DG.motivo(),t:2};else if(conf2('cqe','Toca otra vez para empezar la Conquista'))DG.entrar();}};
// Panel MODOS: pestañas de nivel, ficha del jefe con premio, pasos numerados, marcador y botón grande (doble toque).
DM.dibujar=function(g,t){const E=C.estado,dun=DG.activo(),q=DG.niveles[DG.mapa],n2=DG.mapa===1,got=!!C.gem[q.jefe],ok=dun||(DG.lista()&&DG.libre());
 g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:578},'CONQUISTA',dun?'Estás en plena Conquista':'Asalta tu propia mazmorra');
 if(DM.pg){g.beginPath();g.roundRect(28,90,304,380,12);g.fillStyle='#2a1c2e';g.fill();DM.dibujarPg(g,t);btn(g,DM.bPart,{txt:'VOLVER',col:['#9a8ab0','#6a5a88','#2a1f44']});botonX(g,DM.bCerrar);avisoPanel(g);return;}
 // escena: noche, bosque y la entrada de tu mazmorra; los héroes marchan hacia ella
 {const S={x:24,y:88,w:312,h:104};g.save();g.beginPath();g.roundRect(S.x,S.y,S.w,S.h,12);g.clip();
  let gr=g.createLinearGradient(0,S.y,0,S.y+S.h);gr.addColorStop(0,'#1b2438');gr.addColorStop(.6,'#3a4a4a');gr.addColorStop(1,'#1d2a1c');g.fillStyle=gr;g.fillRect(S.x,S.y,S.w,S.h);
  for(let i=0;i<14;i++){const sx=S.x+((i*53)%S.w),sy=S.y+6+((i*29)%40),a=.4+.4*Math.sin(t*2+i);g.fillStyle='rgba(255,250,220,'+a+')';g.fillRect(sx,sy,1.6,1.6);}
  g.fillStyle='#e8e4c8';g.beginPath();g.arc(S.x+34,S.y+24,11,0,7);g.fill();g.fillStyle='#1b2438';g.beginPath();g.arc(S.x+39,S.y+21,9.5,0,7);g.fill();
  g.fillStyle='#1f2f1c';g.fillRect(S.x,S.y+82,S.w,30);for(let i=0;i<9;i++)DG.arbol(g,S.x+8+i*38+(i%2)*6,S.y+88+(i%2)*4,.3);
  g.save();g.translate(S.x+S.w*.62,S.y+98);g.scale(.36,.36);DG.entrada(g,0,0,t);g.restore();
  g.save();g.translate(0,S.y+S.h-6);for(let i=0;i<3;i++){const hx=S.x+24+((t*16+i*30)%110);g.save();g.translate(hx,0);g.scale(.55,.55);D.heroe(g,{tipo:i===1?'lanza':'soldado',x:0,y:0,vida:1,vidaMax:1,est:'persigue',t:t+i,flash:0,mov:true,face:1,muerto:false});g.restore();}g.restore();
  g.restore();g.beginPath();g.roundRect(S.x,S.y,S.w,S.h,12);g.strokeStyle='#4a2c14';g.lineWidth=2.4;g.stroke();
  if(dun){UI.caja(g,{x:S.x+8,y:S.y+8,w:150,h:22},'roja',8);fx(g,'EN CURSO · '+q.n,S.x+83,S.y+23,'#ffd8dc',10,'center');}}
 if(!dun){if(!DG.abierto(DG.mapa))DG.mapa=0;pestanas(g,DG.niveles.map(v=>v.n),DG.mapa,200);pestanasR(DG.niveles.length,200).forEach((b,i)=>{if(DG.abierto(i))return;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle='rgba(40,30,20,.55)';g.fill();candado(g,b.x+16,b.y+14,1,'#e8dcc0');});}
 // ficha del jefe
 const A={x:24,y:232,w:312,h:124};UI.caja(g,A,'oscura',12);
 g.save();g.beginPath();g.roundRect(A.x,A.y,A.w,A.h,12);g.clip();const lg=g.createRadialGradient(80,A.y+92,6,80,A.y+92,84);lg.addColorStop(0,'rgba(216,36,58,.45)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(A.x,A.y,A.w,A.h);
 g.beginPath();g.ellipse(80,A.y+110,42,8,0,0,7);g.fillStyle='rgba(0,0,0,.45)';g.fill();
 g.translate(80,A.y+78);g.scale(.95,.95);D.heroe(g,{tipo:q.jefe,x:0,y:30,vida:1,vidaMax:1,est:'persigue',t,flash:0,mov:false,face:1,muerto:false});g.restore();
 fx(g,q.t,148,A.y+22,'#ffd8dc',13,'left',null,FT2);
 [['Héroes',q.g.length+' (nivel '+q.niv+')'],['Puertas',q.hp+' de vida c/u'],['Tú tienes',E.esb+' esbirro'+(E.esb===1?'':'s')]].forEach((r,i)=>{fx(g,r[0],148,A.y+42+i*16,'#bfb0c8',9,'left');fx(g,r[1],326,A.y+42+i*16,'#f4e6e8',10,'right');});
 g.beginPath();g.roundRect(144,A.y+88,184,28,9);g.fillStyle='rgba(255,255,255,.07)';g.fill();fx(g,'PREMIO',152,A.y+106,'#ffe27a',8,'left',null,FT2);
 D.gema(g,202,A.y+101,.8);fx(g,'+'+(q.gem||5),212,A.y+106,'#ff9aa8',11,'left');
 fx(g,got?'jefe: ya es tuyo':'+ cuerpo del jefe',322,A.y+106,got?'#9adf8a':'#ffe27a',8.5,'right');
 // cómo se juega (3 pasos)
 UI.titulo(g,24,380,'CÓMO SE JUEGA');
 ['Tus puertas se cierran: rompen una por sala','Mueves un esbirro de la sala de delante','En la última sala peleas tú, el dragón'].forEach((r,i)=>{const y=402+i*18;g.beginPath();g.arc(40,y-4,7.5,0,7);g.fillStyle='#d8243a';g.fill();fx(g,String(i+1),40,y,'#fff',9.5,'center',null,FT2);fx(g,r,54,y,'#4a2c14',9.5,'left','rgba(0,0,0,0)');});
 if(!E.esb&&!dun){UI.caja(g,{x:24,y:448,w:312,h:20},'roja',8);fx(g,'Sin esbirros: solo pelea el dragón. ¡Recluta antes!',180,462,'#ffd8dc',9,'center');}
 // marcador
 const M=MN.cq();[['VICTORIAS',M.v,'#2f7a3a'],['DERROTAS',M.d,'#b0281e'],['GEMAS GANADAS',M.g,'#a8243a']].forEach((r,i)=>{const b={x:24+i*106,y:474,w:100,h:40};UI.caja(g,b,'clara',10);fx(g,r[0],b.x+b.w/2,b.y+14,'#8a6a3a',7.5,'center','rgba(0,0,0,0)',FT2);fx(g,String(r[1]),b.x+b.w/2,b.y+33,r[2],15,'center','rgba(0,0,0,0)',FT2);});
 // botón principal (o motivo por el que aún no se puede)
 const cf=confOn(dun?'cqs':'cqe');
 const lk=!dun&&!DG.abierto(DG.mapa);
 btn(g,DM.bAccion,lk?{txt:'BLOQUEADO',sub:'gana el '+(DG.niveles[DG.mapa-1]||{}).n+' primero',on:false}:dun?{txt:'VOLVER A MI MAZMORRA',sub:'no cuenta como derrota',conf:cf,col:['#e6c878','#caa650','#8f640c']}:ok?{txt:'ENTRAR A LA CONQUISTA',sub:'luego se recarga en '+C.cq.cada+' oleadas',conf:cf,col:['#e0566a','#a8243a','#4a0a14']}:{txt:'AÚN NO DISPONIBLE',sub:DG.motivo(),on:false});
 botonX(g,DM.bCerrar);avisoPanel(g);};
// ===== Tienda de gemas rojas: objetos para tu mazmorra =====
const GE={abierto:false,bCerrar:{x:110,y:578,w:140,h:34}};
GE.items=[{id:'pm',tipo:'maldita',nombre:'POCIÓN MALDITA',costo:2,desc:['Devuelve a la vida a un esbirro','para usarlo de preso','(se usa en SALAS > ESBIRROS)'],ok:'¡Poción maldita!'},
 {id:'ve',tipo:'veneno',nombre:'VENENO',costo:2,desc:['Envenena a un preso y lo','vuelve esbirro otra vez','(se usa en SALAS > PRESOS)'],ok:'¡Veneno!'},
 {id:'perro',tipo:'mascota',nombre:'PERRO ESQUELETO',costo:8,desc:['Mascota: recoge cadáveres,','muerde y da x1.5 vida','(equípalo en MASCOTAS)'],ok:'¡Perro esqueleto!'}];
GE.card=i=>({x:24,y:128+i*124,w:312,h:116});GE.btn=i=>{const c=GE.card(i);return{x:c.x+196,y:c.y+c.h-46,w:106,h:38};};
GE.abrir=()=>{if(C.gem.desbl)GE.abierto=true;};GE.cerrar=()=>{GE.abierto=false;};
GE.tiene=it=>it.tipo==='mascota'?(C.gem.pets.includes(it.id)?1:0):C.gem[it.id];
GE.tocar=function(x,y){const p={x,y};if(dentro(p,GE.bCerrar)||x<10||x>350||y<30||y>630){GE.cerrar();return;}
 GE.items.forEach((it,i)=>{if(!dentro(p,GE.btn(i)))return;if(it.tipo==='mascota'&&GE.tiene(it)){aviso={txt:'Ya lo tienes: equípalo en MASCOTAS',t:2};return;}
  if(C.gem.n<it.costo){aviso={txt:'Te faltan '+(it.costo-C.gem.n)+' gemas · gánalas en la Conquista',t:2.2};return;}
  if(!conf2('ge'+i,'Toca otra vez: '+it.costo+' gemas por '+it.nombre.toLowerCase()))return;
  C.gem.n-=it.costo;if(it.tipo==='mascota'){C.gem.pets.push(it.id);C.guardarGem();S.pocion();aviso={txt:it.ok+' Equípalo en MASCOTAS',t:2.6};return;}
  C.gem[it.id]++;C.guardarGem();S.pocion();aviso={txt:it.ok+' Tienes '+C.gem[it.id],t:2.4};});};
// Panel de gemas: tarjeta por objeto (vista, para qué sirve, cuántos tienes) y botón de compra con doble toque.
GE.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:578},'GEMAS ROJAS','Objetos especiales');
 UI.caja(g,{x:24,y:86,w:120,h:30},'oscura',15);D.gema(g,46,101,1.2);fx(g,String(C.gem.n),62,107,'#ffd8dc',16,'left');
 fx(g,'Se ganan en la CONQUISTA',336,105,'#6a4a2a',10,'right','rgba(0,0,0,0)');
 GE.items.forEach((it,i)=>{const c=GE.card(i),b=GE.btn(i),k=GE.tiene(it),pet=it.tipo==='mascota',ok=C.gem.n>=it.costo&&!(pet&&k);
  UI.caja(g,c,'clara',12);const P={x:c.x+8,y:c.y+8,w:92,h:c.h-16};piedra(g,P,9);
  g.save();g.beginPath();g.roundRect(P.x,P.y,P.w,P.h,9);g.clip();const gl=g.createRadialGradient(P.x+46,P.y+56,4,P.x+46,P.y+56,56);gl.addColorStop(0,it.tipo==='maldita'?'rgba(190,120,255,.5)':it.tipo==='veneno'?'rgba(120,255,140,.45)':'rgba(255,230,190,.35)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(P.x,P.y,P.w,P.h);
  if(pet){g.translate(P.x+42,P.y+74);g.scale(1.5,1.5);D.perro(g,{x:0,y:0,face:1,t,mov:false,est:'idle',pa:0});}else D.frasco(g,P.x+46,P.y+58+Math.sin(t*2+i)*2,1.7,it.tipo);g.restore();
  fx(g,it.nombre,c.x+110,c.y+24,'#4a2c14',12,'left','rgba(0,0,0,0)',FT2);
  it.desc.slice(0,2).forEach((d,j)=>fx(g,d,c.x+110,c.y+42+j*13,'#6a4a2a',10,'left','rgba(0,0,0,0)'));
  fx(g,it.desc[2]||'',c.x+110,c.y+68,'#8a6a3a',9,'left','rgba(0,0,0,0)');
  g.beginPath();g.roundRect(c.x+110,c.y+80,80,22,11);g.fillStyle=k?'#4f8a3a':'rgba(60,45,30,.15)';g.fill();fx(g,pet?(k?'¡Es tuyo!':'No lo tienes'):'Tienes '+k,c.x+150,c.y+95,k?'#fff':'#6a4a2a',9,'center','rgba(0,0,0,0)');
  0;btn(g,b,{txt:pet&&k?'COMPRADO':'COMPRAR',sub:' ',on:ok,conf:confOn('ge'+i),col:['#e0566a','#a8243a','#4a0a14'],subf:(g,x,y,w,h)=>{if(pet&&k)return;D.gema(g,x+w/2-10,y+h/2+8,.7);fx(g,String(it.costo),x+w/2-2,y+h/2+12,'#fff6c8',10,'left');}});});
 UI.ayuda(g,502,[['ESBIRRO','luchan por ti en las oleadas'],['PRESO','encerrado, da bonos a la mazmorra']],'ESBIRRO O PRESO',100);
 botonX(g,GE.bCerrar);avisoPanel(g);};
