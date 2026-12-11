// Cuerpos de soldados caídos (oleada 3), su descomposición, el panel de esqueleto y los esbirros reclutados.
const CU={abierto:null,cerca:null,bAbrir:{x:8,y:126,w:120,h:30}};
CU.ord=i=>{const o=C.estado.ord[i];return o===undefined?-1:o;}; // orden de cada esbirro: -1 = sigue al dragón; n = vigila la sala n contando desde la de abajo (0 = sala del dragón)
CU.salaOrden=i=>{const o=CU.ord(i);if(o<0)return DG.activo()?C.estado.salas-1:null;return o>=C.estado.salas?null:C.estado.salas-1-o;}; // en la Conquista el que 'sigue al dragón' guarda la sala del dragón
CU.puesto=i=>{let n=0;const o=CU.ord(i);for(let j=0;j<i;j++)if(CU.ord(j)===o)n++;return n;}; // 0 o 1: a qué lado de la sala se queda
CU.cupo=()=>1+3*C.estado.salas; // 1 sigue + 3 por sala
CU.libre=function(){const E=C.estado;if(!E.ord.includes(-1))return -1;for(let r=0;r<E.salas;r++)if(E.ord.filter(o=>o===r).length<3)return r;return null;};
CU.limites=k=>{const s=C.sala;return{t:k===0?s.y+30:C.divs[k-1]+36,b:k===C.divs.length?s.y+s.h-30:C.divs[k]-C.pared-14};};
CU.edad=c=>C.estado.oleada-c.o;
CU.etapa=c=>{const a=CU.edad(c);return a<=1?0:a===2?1:a<C.cuerpo.listo?2:3;}; // cuerpo → esqueleto con ropa → restos → huesos
CU.listo=c=>CU.edad(c)>=C.cuerpo.listo;
// Un cuerpo nunca queda dentro de un muro/puerta ni fuera de la sala: se mueve al lugar abierto más cercano (así el perro siempre llega).
CU.ajusta=function(c){const s=C.sala,cx=s.x+s.w/2;let x=Math.max(s.x+34,Math.min(s.x+s.w-34,c.x)),y=Math.max(s.y+30,Math.min(s.y+s.h-14,c.y));
 for(const d of C.divs){const a=d-C.pared-8-16,b=d+10+16;if(y>a&&y<b)y=(y-a<b-y)?a:b;}
 x=Math.round(x);y=Math.round(y);if(x!==c.x||y!==c.y){c.x=x;c.y=y;return true;}return false;};
CU.ajustaTodos=function(){let m=false;for(const c of C.estado.cuerpos)if(CU.ajusta(c))m=true;if(m)C.guardar();};
CU.nuevo=function(x,y,tipo){const s=C.sala,L=C.estado.cuerpos,K=C.cuerpo;const forz=MN.tutForza(tipo);if(!forz&&(C.estado.oleada<K.desde||L.length>=K.max||L.filter(c=>c.o===C.estado.oleada).length>=K.porOleada||Math.random()>=K.prob))return;if(forz)MN.tutInicia(); // 10% por héroe, máx 2 por oleada
 {const c={x:Math.round(Math.max(s.x+34,Math.min(s.x+s.w-34,x))),y:Math.round(y),o:C.estado.oleada,f:Math.random()<.5?-1:1,t:tipo||'soldado'};CU.ajusta(c);L.push(c);}};
CU.celdaLibre=()=>C.estado.pris.length<C.estado.cal.length*3;
CU.revisar=function(d){CU.cerca=null;CU.carcel=null;if(CU.abierto!==null)return;let m=64,m2=64;
 C.estado.cuerpos.forEach((c,i)=>{const q=Math.hypot(c.x-d.x,c.y-d.y);
  if(CU.listo(c)){if(q<m){m=q;CU.cerca=i;}}
  else if(CU.etapa(c)===0&&CU.celdaLibre()&&q<m2){m2=q;CU.carcel=i;}}); // cuerpo aún 100% suyo: se puede encarcelar
 if(CU.cerca!==null)CU.carcel=null;};
CU.carcel=null;
CU.encarcelar=function(){const c=C.estado.cuerpos[CU.carcel];if(!c||!CU.celdaLibre())return;
 C.estado.pris.push({t:c.t||'soldado'});C.estado.cuerpos.splice(CU.carcel,1);CU.carcel=null;C.guardar();S.reja();aviso={txt:'¡'+SK.nombre(c.t)+' encarcelado! '+C.prisTxt(c.t)[0],t:2.2};};
CU.abrir=function(){if(CU.cerca!==null)CU.abierto=CU.cerca;};
CU.decoracion=function(){const c=C.estado.cuerpos[CU.abierto];if(!c)return;
 if(C.estado.deco.length>=40){aviso={txt:'Mazmorra llena de decoración',t:1.8};return;}
 C.estado.deco.push({t:'craneo',x:c.x,y:c.y});C.estado.cuerpos.splice(CU.abierto,1);CU.abierto=null;MAPA=D.mapa(Q);C.guardar();aviso={txt:'Cabeza colocada como decoración',t:1.8};};
CU.hueco=()=>C.estado.esb<C.cuerpo.esbirros&&CU.libre()!==null; // ¿cabe como esbirro activo? (1 te sigue + 3 por sala)
CU.reclutar=function(){const c=C.estado.cuerpos[CU.abierto],E=C.estado;if(!c)return;
 const r={t:c.t||'soldado',nv:1,as:0},o=CU.hueco()?CU.libre():null; // con hueco: pelea YA (en el primer puesto libre); sin hueco: va al ALMACÉN
 if(o===null&&E.sk.length>=C.alma.almacen){aviso={txt:'Sin sitio: libera un hueco en ESBIRROS o en el ALMACÉN',t:2.4};return;}
 E.cuerpos.splice(CU.abierto,1);CU.abierto=null;
 if(o!==null){C.esbAnade(r,o);esbirrosNuevos();aviso={txt:'¡Esbirro reclutado! '+(o<0?'Te sigue a todas partes':'Defiende la sala '+(o+1))+' (cámbialo en SALAS > ESBIRROS)',t:3};}
 else{E.sk.push(r);aviso={txt:'Reclutado: sin hueco, va al ALMACÉN (SALAS > ESBIRROS)',t:3};}
 C.guardar();S.despierta();};
CU.bCerrar={x:110,y:468,w:140,h:32};CU.bRec={x:30,y:178,w:300,h:214};CU.bRecB={x:44,y:340,w:272,h:42};CU.bDeco={x:30,y:400,w:300,h:56};
CU.tocar=function(x,y){const p={x,y};
 if(dentro(p,CU.bCerrar)||x<14||x>346||y<120||y>484){CU.abierto=null;return;}
 if(dentro(p,CU.bRec))CU.reclutar();else if(dentro(p,CU.bDeco)&&conf2('cuDeco','Toca otra vez: solo será un adorno (no pelea)'))CU.decoracion();};
CU.dibujarAviso=function(g,t){if((CU.cerca===null&&CU.carcel===null)||CU.abierto!==null)return;const b=CU.bAbrir,p=1+Math.sin(t*6)*.04;
 g.save();g.translate(b.x+b.w/2,b.y+b.h/2);g.scale(p,p);g.translate(-b.w/2,-b.h/2);
 g.beginPath();g.roundRect(0,0,b.w,b.h,9);g.fillStyle='#d9a21b';g.fill();g.strokeStyle='#8f640c';g.lineWidth=2;g.stroke();
 g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.roundRect(3,3,b.w-6,8,5);g.fill();
 D.craneo(g,18,b.h/2,7.5);g.fillStyle='#2a1a05';g.font='12px '+FT;g.textAlign='left';g.fillText(CU.carcel!==null&&CU.cerca===null?'ENCARCELAR':'RECLUTAR',34,b.h/2+4.5);g.restore();};
// Panel del cuerpo: RECLUTAR es la opción grande y destacada (MEJOR OPCIÓN: retrato animado, vida/daño y lo que hace); DECORACIÓN es una fila pequeña y apagada que pide doble toque.
CU.estrella=(g,x,y,r,c)=>{g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}g.closePath();g.fillStyle=c;g.fill();};
CU.dibujar=function(g,t){const c=C.estado.cuerpos[CU.abierto];if(!c)return;
 g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:20,y:128,w:320,h:352},'NUEVO ESBIRRO',SK.nombre(c.t)+' de la oleada '+c.o);
 const E=C.estado,ok=E.sk.length<C.alma.almacen||CU.hueco(),b=CU.bRec,B=SK.base(c.t),pu=.5+.5*Math.sin(t*3);
 // tarjeta grande: RECLUTAR (con borde dorado que brilla)
 if(ok){g.save();g.shadowColor='rgba(255,210,80,'+(.45+.35*pu)+')';g.shadowBlur=16;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,14);g.fillStyle='#3f2614';g.fill();g.restore();}
 MN.tarjeta(g,b,ok?['#4f6a2e','#2a3c18','#e0b030']:null);
 g.save();g.beginPath();g.roundRect(b.x+12,b.y+14,108,118,10);g.fillStyle='#22202a';g.fill();g.clip();
 const lg=g.createRadialGradient(b.x+66,b.y+96,4,b.x+66,b.y+96,80);lg.addColorStop(0,'rgba(125,255,138,'+(.35+.15*pu)+')');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(b.x+12,b.y+14,108,118);
 g.strokeStyle='rgba(125,255,138,.7)';g.lineWidth=1.6;g.beginPath();g.ellipse(b.x+66,b.y+118,30,8,0,0,7);g.stroke();
 g.translate(b.x+66,b.y+96+Math.sin(t*3)*1.2);const jf=C.esJ(c.t),k=jf?2.1:2.4;g.scale(k,k);D.esqHuesos(g,{vivo:true,a:-.35+Math.sin(t*2.4)*.12,lanza:(c.t==='lanza'||c.t==='jefeL'),jefe:jf,arq:C.esA(c.t),mag:c.t==='mago',esc:c.t==='escudo'||c.t==='jefeE',aim:-.1});g.restore();
 g.beginPath();g.roundRect(b.x+12,b.y+14,108,118,10);g.strokeStyle='#14100a';g.lineWidth=2;g.stroke();
 // cinta MEJOR OPCIÓN
 if(ok){g.save();g.translate(b.x+b.w-104,b.y-6);g.beginPath();g.moveTo(-8,0);g.lineTo(108,0);g.lineTo(108,22);g.lineTo(-8,22);g.lineTo(0,11);g.closePath();g.fillStyle='#e0b030';g.fill();g.strokeStyle='#6a440a';g.lineWidth=1.5;g.stroke();CU.estrella(g,10,11,6,'#fff6d0');fx(g,'MEJOR OPCIÓN',60,15,'#3a2205',8,'center','rgba(0,0,0,0)',FT2);g.restore();}
 const x0=b.x+132;fx(g,'ESBIRRO',x0,b.y+40,'#fff',17,'left','rgba(20,8,2,.9)',FT2);fx(g,'Lucha por ti para siempre',x0,b.y+56,'#d8f0b8',9,'left','rgba(20,8,2,.8)');
 [['VIDA',B.vida,'#ff6a7a'],['DAÑO',B.dano,'#ffd35c']].forEach(([n,v,col],i)=>{const sx=x0+i*80,sy=b.y+64;g.beginPath();g.roundRect(sx,sy,74,26,8);g.fillStyle='rgba(0,0,0,.3)';g.fill();fx(g,n,sx+8,sy+17,col,8,'left','rgba(0,0,0,0)',FT2);fx(g,String(v),sx+68,sy+18,'#fff',12,'right','rgba(0,0,0,.6)',FT2);});
 ['Pelea a tu lado o guarda una sala','Sube de nivel y se hace más fuerte','También puede oficiar el ritual'].forEach((s2,i)=>{const yy=b.y+106+i*14;g.strokeStyle='#7dff8a';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(x0+1,yy-4);g.lineTo(x0+4,yy-1);g.lineTo(x0+9,yy-8);g.stroke();fx(g,s2,x0+13,yy,'#f4ecd8',8.5,'left','rgba(0,0,0,.7)');});
 {const hu=CU.hueco();btn(g,CU.bRecB,ok||hu?{txt:'RECLUTAR',sub:hu?'pelea ahora mismo en tu mazmorra':'sin hueco: va al ALMACÉN ('+E.sk.length+'/'+C.alma.almacen+')',col:['#8be04a','#4f9a24','#1f4a10']}:{txt:'SIN SITIO',sub:'libera un hueco o espacio en el ALMACÉN',on:false});}
 // fila pequeña: DECORACIÓN (apagada)
 const d=CU.bDeco,cf=confOn('cuDeco');g.beginPath();g.roundRect(d.x,d.y,d.w,d.h,10);g.fillStyle=cf?'#5a2a24':'rgba(60,48,40,.9)';g.fill();g.strokeStyle=cf?'#c0392b':'#2a2018';g.lineWidth=1.5;g.stroke();
 D.craneo(g,d.x+28,d.y+d.h/2+2,11);fx(g,'Solo decoración',d.x+52,d.y+24,'#cfc4b4',11,'left','rgba(0,0,0,.6)');fx(g,cf?'Toca otra vez para confirmar':'Su cabeza como adorno: no pelea',d.x+52,d.y+40,cf?'#ffb0a0':'#9a8f80',8.5,'left','rgba(0,0,0,0)');
 g.beginPath();g.roundRect(d.x+d.w-74,d.y+16,62,24,8);g.fillStyle='rgba(255,255,255,.08)';g.fill();fx(g,'ADORNO',d.x+d.w-43,d.y+32,'#bfb3a2',9,'center','rgba(0,0,0,0)');
 botonX(g,CU.bCerrar);};
// Esbirro: esqueleto aliado. Sigue al dragón y ataca al soldado más cercano de su sala.
function Esbirro(i){const tp=C.estado.tip[i]||'soldado';MN.visto('e',tp);const E=tp==='lanza'?C.esbirroL:tp==='jefeE'?C.esbirroJE:tp==='jefeL'?C.esbirroJL:tp==='jefeA'?C.esbirroJA:tp==='mago'?C.esbirroM:tp==='jefe'?C.esbirroJ:tp==='arquero'?C.esbirroA:tp==='escudo'?C.esbirroE:C.esbirro,s=C.sala;
 const e={E,arq:C.esA(tp),mag:tp==='mago',mag:tp==='mago',esc:tp==='escudo'||tp==='jefeE'||tp==='jefeE',jefe:C.esJ(tp)||tp==='jefeE',k:C.esJ(tp)?1.9:1.55,ctl:false,lanza:tp==='lanza'||tp==='jefeL',x:dr.x+(i%2?-1:1)*(34+i*10),y:dr.y+14,lv:C.lvMult(C.estado.niv[i]||1,C.estado.asc[i]),vida:Math.round(E.vida*C.lvMult(C.estado.niv[i]||1)*C.prisBono().vida),vidaMax:Math.round(E.vida*C.lvMult(C.estado.niv[i]||1)*C.prisBono().vida),est:'sigue',t:0,face:1,flash:0,mov:false,muerto:false,idx:i,kx:0,ky:0,huT:0,stT:0};
 e.dano=d=>{if(e.desp>0)return;e.vida-=d;e.flash=.15;S.golpe();};
 e.actualizar=function(dt,dr,hs,fx){if(e.muerto||e.ctl)return;e.flash=Math.max(0,e.flash-dt);e.t+=dt;e.mov=false;const yA=e.y,sa=C.salaDe(e.y),so=CU.salaOrden(i);
  if(e.desp>0){e.desp-=dt;if(e.desp<=0){e.desp=0;e.est='sigue';e.t=0;}return;} // despertando: aún no pelea
  let ob=null,m=so===null?240:300;for(const h of hs){if(h.muerto)continue;const q=Math.hypot(h.x-e.x,h.y-e.y);const sh=C.salaDe(h.y),pu=C.puertas[Math.min(sa,sh)];if(q<m&&(sh===sa||(Math.abs(sh-sa)===1&&q<Math.min(m,280)&&!(pu&&pu.hp>0)))){m=q;ob=h;}} // también persigue a un héroe pegado al arco de la sala vecina (antes se quedaba a la puerta mientras el arquero le disparaba)
  if(e.lanza){if(ob){const q=Math.atan2(ob.y-e.y,Math.max(4,Math.abs(ob.x-e.x)));e.aim=e.aim==null?q:e.aim+(q-e.aim)*Math.min(1,dt*12);}else e.aim=null;} // la lanza apunta al enemigo
  const mover=(tx,ty,v)=>{const dx=tx-e.x,dy=ty-e.y,l=Math.hypot(dx,dy)||1;const st=Math.min(l,v*dt);e.x+=dx/l*st;e.y+=dy/l*st;e.mov=true;if(Math.abs(dx)>3)e.face=dx>0?1:-1;};
  if(e.est==='sigue'){
   const bd=C.divs.findIndex(d=>e.y>d-C.pared-8&&e.y<d+10); // dentro del muro (cruzando el arco): termina de cruzar antes de decidir otra cosa
   if(bd>=0&&!(ob&&Math.hypot(ob.x-e.x,ob.y-e.y)<150)){const d=C.divs[bd],bb=ob?C.salaDe(ob.y):so===null?C.salaDe(dr.y):so;mover(s.x+s.w/2,bb<=bd?d-C.pared-16:d+16,E.vel);}
   else if(ob){const dx=ob.x-e.x,dy=ob.y-e.y,l=Math.hypot(dx,dy)||1;if(Math.abs(dx)>3)e.face=dx>0?1:-1;
    if(l<=E.alcance){const f0=e.face;
     if(e.arq&&l<E.huye){mover(e.x-dx/l*40,e.y-dy/l*40,E.vel*.4);e.face=f0;} // arquero: mantiene la distancia retrocediendo despacio (40% de su velocidad) y sigue disparando
     if(E.huye&&!e.arq&&l<E.huye&&e.huT<.9){e.huT+=dt;mover(e.x-dx/l*40,e.y-dy/l*40,E.vel*.9);e.face=f0;} // lancero/arquero: retrocede si el enemigo se pega (si está acorralado, ataca igual)
     else if(e.t>=E.pausa/C.prisBono().vel){const lado=e.arq?Pos.bloqueo(e,ob,es):0;
      if(lado&&e.stT<1.2){e.stT+=dt;mover(e.x-dy/l*lado*40,e.y+dx/l*lado*40,E.vel*.7);e.face=f0;} // arquero: busca ángulo libre
      else{e.est='alza';e.t=0;e.huT=0;e.stT=0;}}
     else if(E.huye)Pos.pared(e,16,dt);
    }else if(C.salaDe(ob.y)!==sa){const b2=C.salaDe(ob.y),dv=C.divs[b2>sa?sa:sa-1];mover(s.x+s.w/2,b2>sa?dv+16:dv-C.pared-16,E.vel);} // el enemigo está al otro lado del arco: sale por el arco a atacarlo
    else{const Lb=so===null?null:CU.limites(sa);const fuera=Lb&&(ob.y<Lb.t-4||ob.y>Lb.b+4)&&l<280; // el héroe está en el arco/pared de la puerta: sale a atacarlo (antes el límite de la sala le impedía llegar)
     const ty=Lb&&!fuera?Math.max(Lb.t,Math.min(Lb.b,ob.y)):ob.y,tx=Lb&&!fuera&&ty!==ob.y?ob.x+(CU.puesto(i)?20:-20):ob.x;if(Math.hypot(tx-e.x,ty-e.y)>4)mover(tx,ty,E.vel);}} // espera en el borde de su zona, un guardián a cada lado (sin vibrar) // el guardián de sala no entra al arco de la puerta: espera al enemigo en su zona (antes entraba, lo devolvían y se repetía)
   else{const b=so===null?C.salaDe(dr.y):so,cx=s.x+s.w/2;
    if(sa!==b){const dv=C.divs[b>sa?sa:sa-1];mover(cx,b>sa?dv+16:dv-C.pared-16,E.vel);}
    else{let tx,ty;if(so===null){tx=dr.x+(i%2?-1:1)*(40+i*12);ty=dr.y+10;}else{tx=null;}
     if(so===null){if(Math.hypot(tx-e.x,ty-e.y)>26)mover(tx,ty,E.vel);}
     else{ // vigila la sala: da vueltas tranquilo alrededor de su puesto cuando no pelea
      const L=CU.limites(b),hx=cx+(CU.puesto(i)?62:-62),hy=(L.t+L.b)/2,cl=(v,a,z)=>Math.max(a,Math.min(z,v));
      if(e.wx===undefined||e.wb!==b){e.wx=hx;e.wy=hy;e.wb=b;e.wt=0;}
      const dd=Math.hypot(e.wx-e.x,e.wy-e.y);
      const pick=()=>{e.wt=.8+Math.random()*2.2;e.wa=0;e.wx=cl(hx+(Math.random()-.5)*150+(hx<cx?1:-1)*22,s.x+30,s.x+s.w-30);e.wy=cl(hy+(Math.random()-.5)*140,L.t,L.b);};
      if(dd>6){e.wa=(e.wa||0)+dt;if(e.wa>2.2)pick();else mover(e.wx,e.wy,Math.hypot(hx-e.x,hy-e.y)>150?E.vel:30);} // si no llega a su punto (choca con otro esbirro) en 2 s, elige otro: ya no se quedan trabados
      else{e.wa=0;e.wt-=dt;if(e.wt<=0)pick();}}}}
  }else if(e.est==='alza'){if(e.t>=E.alza/C.prisBono().vel){e.est='tajo';e.t=0;if(e.arq){if(ob){const n=E.rafaga||1,a0=Math.atan2(ob.y-e.y,ob.x-e.x);for(let j=0;j<n;j++){const an=a0+(j-(n-1)/2)*.14;flechas.push({ally:true,luz:n>1,mag:e.mag,ar:E.area||0,x:e.x+e.face*12,y:e.y,vx:Math.cos(an)*(e.mag?230:300),vy:Math.sin(an)*(e.mag?230:300),t:0,d:E.dano*C.bonoEsb(e),sa:C.salaDe(e.y)});}}}else if(ob&&Math.hypot(ob.x-e.x,ob.y-e.y)<E.alcance+12){ob.dano(E.dano*C.bonoEsb(e));empuja(ob,e.x,e.y,90);}}}
  else if(e.est==='tajo'){if(e.t>=E.tajo/C.prisBono().vel){e.est='recupera';e.t=0;}}
  else if(e.est==='recupera'){if(e.t>=E.recupera/C.prisBono().vel){e.est='sigue';e.t=0;}}
  e.x+=e.kx*dt;e.y+=e.ky*dt;{const ff=Math.pow(.01,dt);e.kx*=ff;e.ky*=ff;}
  e.x=Math.max(s.x+14,Math.min(s.x+s.w-14,e.x));e.y=Math.max(s.y+24,Math.min(s.y+s.h-12,e.y));C.chocar(e,yA);
  if(e.vida<=0)e.muerto=true;};
 e.dibujar=function(g){if(e.muerto||e.ctl)return;{const v=C.prisBono().vel;e.pa=e.est==='alza'?Math.min(1,e.t/(E.alza/v)):e.est==='tajo'?Math.min(1,e.t/(E.tajo/v)):e.est==='recupera'?Math.min(1,e.t/(E.recupera/v)):0;}
  if(e.flash>0)D.destello(g,e.x,e.y-12*e.k,e.k,70,70,c=>D.esbirro(c,{x:0,y:12,k:1,face:e.face,est:e.est,mov:e.mov,t:e.t,desp:e.desp,idx:e.idx,lanza:e.lanza,jefe:e.jefe,arq:e.arq,mag:e.mag,esc:e.esc,pa:e.pa,aim:e.aim}),e.t);else D.esbirro(g,e);
  const bo=C.bonoEsb(e);if(bo>1.001){g.fillStyle='#ffd35c';g.font='8px '+FT;g.textAlign='left';g.fillText('x'+bo.toFixed(1),e.x+15,e.y-52.5);}
  rr(g,e.x-14,e.y-58,28,5,2.5,'#1d1a22','#000',.8);rr(g,e.x-13,e.y-57,26*Math.max(0,e.vida/e.vidaMax),3,1.5,'#7dff8a');};
 return e;}
