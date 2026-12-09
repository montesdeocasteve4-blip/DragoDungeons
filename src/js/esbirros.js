// Cuerpos de soldados caídos (oleada 3), su descomposición, el panel de esqueleto y los esbirros reclutados.
const CU={abierto:null,cerca:null,bAbrir:{x:8,y:126,w:120,h:30}};
CU.ord=i=>{const o=C.estado.ord[i];return o===undefined?-1:o;}; // orden de cada esbirro: -1 = sigue al dragón; n = vigila la sala n contando desde la de abajo (0 = sala del dragón)
CU.salaOrden=i=>{const o=CU.ord(i);if(o<0)return DG.activo()?C.estado.salas-1:null;return o>=C.estado.salas?null:C.estado.salas-1-o;}; // en la Conquista el que 'sigue al dragón' guarda la sala del dragón
CU.puesto=i=>{let n=0;const o=CU.ord(i);for(let j=0;j<i;j++)if(CU.ord(j)===o)n++;return n;}; // 0 o 1: a qué lado de la sala se queda
CU.cupo=()=>1+2*C.estado.salas; // 1 sigue + 2 por sala
CU.libre=function(){const E=C.estado;if(!E.ord.includes(-1))return -1;for(let r=0;r<E.salas;r++)if(E.ord.filter(o=>o===r).length<2)return r;return null;};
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
CU.reclutar=function(){const c=C.estado.cuerpos[CU.abierto],E=C.estado;if(!c)return;
 if(E.sk.length>=C.alma.almacen){aviso={txt:'El panel de esqueletos está lleno ('+C.alma.almacen+')',t:2};return;}
 E.sk.push({t:c.t||'soldado',nv:1,as:0}); // ya no despierta al instante: se guarda en el panel de esqueletos (ALMACÉN)
 E.cuerpos.splice(CU.abierto,1);CU.abierto=null;C.guardar();aviso={txt:'Esqueleto guardado en el ALMACÉN',t:2};S.despierta();};
CU.bCerrar={x:110,y:468,w:140,h:32};CU.bDeco={x:30,y:292,w:150,h:164};CU.bRec={x:180,y:292,w:150,h:164};
CU.tocar=function(x,y){const p={x,y};
 if(dentro(p,CU.bCerrar)||x<14||x>346||y<120||y>512){CU.abierto=null;return;}
 const b1={x:CU.bDeco.x,y:CU.bDeco.y,w:CU.bDeco.w-4,h:CU.bDeco.h},b2={x:CU.bRec.x+4,y:CU.bRec.y,w:CU.bRec.w-4,h:CU.bRec.h};
 if(dentro(p,b1))CU.decoracion();else if(dentro(p,b2))CU.reclutar();};
CU.dibujarAviso=function(g,t){if((CU.cerca===null&&CU.carcel===null)||CU.abierto!==null)return;const b=CU.bAbrir,p=1+Math.sin(t*6)*.04;
 g.save();g.translate(b.x+b.w/2,b.y+b.h/2);g.scale(p,p);g.translate(-b.w/2,-b.h/2);
 g.beginPath();g.roundRect(0,0,b.w,b.h,9);g.fillStyle='#d9a21b';g.fill();g.strokeStyle='#8f640c';g.lineWidth=2;g.stroke();
 g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.roundRect(3,3,b.w-6,8,5);g.fill();
 D.craneo(g,18,b.h/2,7.5);g.fillStyle='#2a1a05';g.font='12px '+FT;g.textAlign='left';g.fillText(CU.carcel!==null&&CU.cerca===null?'ENCARCELAR':'ESQUELETO',34,b.h/2+4.5);g.restore();};
// Panel del esqueleto: vista previa sobre piedra con brillo, y dos tarjetas con su dibujo (cráneo decorativo / esqueleto compañero).
CU.dibujar=function(g,t){const c=C.estado.cuerpos[CU.abierto];if(!c)return;
 g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:20,y:128,w:320,h:384},'ESQUELETO','Un valiente de la oleada '+c.o);
 // vista previa: piedra con luz
 g.save();g.beginPath();g.roundRect(60,184,240,96,12);g.fillStyle='#3a3441';g.fill();g.clip();
 let lg=g.createRadialGradient(180,236,4,180,236,120);lg.addColorStop(0,'rgba(140,200,120,.45)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(60,184,240,96);
 g.save();g.translate(180,246);g.scale(1.7,1.7);D.cadaver(g,{x:0,y:0,f:1,t:c.t},3);g.restore();g.restore();
 g.beginPath();g.roundRect(60,184,240,96,12);g.strokeStyle='#241309';g.lineWidth=2.5;g.stroke();
 const E=C.estado,ok2=E.sk.length<C.alma.almacen;
 for(const[b,ok,tit,l1,l2,dib]of[[CU.bDeco,true,'DECORACIÓN','Solo su cabeza','como adorno',g=>{g.translate(0,10);D.craneo(g,0,-4,15);}],
   [CU.bRec,ok2,'ESQUELETO','Se guarda en el panel','ALMACÉN ('+E.sk.length+'/'+C.alma.almacen+')',g=>{g.translate(0,26);g.scale(2,2);D.esqHuesos(g,{vivo:true,a:-.35,lanza:(c.t==='lanza'||c.t==='jefeL'),jefe:C.esJ(c.t),arq:C.esA(c.t),esc:c.t==='escudo'||c.t==='jefeE'});}]]){
  const bx=b.x+(b===CU.bRec?4:0),bw=b.w-4;
  g.beginPath();g.roundRect(bx,b.y,bw,b.h,12);let gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,ok?'#f8eed0':'#d7ccb0');gr.addColorStop(1,ok?'#eadbb0':'#c0b595');g.fillStyle=gr;g.fill();g.strokeStyle=ok?'#7a5a34':'#8a8068';g.lineWidth=2.5;g.stroke();
  g.save();g.beginPath();g.roundRect(bx+10,b.y+10,bw-20,78,9);g.fillStyle='#3a3441';g.fill();g.clip();
  lg=g.createRadialGradient(bx+bw/2,b.y+56,2,bx+bw/2,b.y+56,60);lg.addColorStop(0,ok?'rgba(150,210,130,.4)':'rgba(120,120,120,.25)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(bx+10,b.y+10,bw-20,78);
  g.save();g.translate(bx+bw/2,b.y+54);dib(g);g.restore();g.restore();
  g.beginPath();g.roundRect(bx+10,b.y+10,bw-20,78,9);g.strokeStyle='#241309';g.lineWidth=2;g.stroke();
  g.textAlign='center';g.fillStyle=ok?'#4a2c14':'#7a7058';g.font='13px '+FT;g.fillText(tit,bx+bw/2,b.y+108);
  g.font='10.5px '+FT;g.fillStyle=ok?'#7a5a3a':'#8a8068';g.fillText(l1,bx+bw/2,b.y+124);g.fillText(l2,bx+bw/2,b.y+137);
  g.beginPath();g.roundRect(bx+24,b.y+144,bw-48,14,7);g.fillStyle=ok?'#d9a21b':'#a69880';g.fill();g.strokeStyle=ok?'#8f640c':'#756a58';g.lineWidth=1.5;g.stroke();
  g.fillStyle=ok?'#2a1a05':'#e8dfc8';g.font='9px '+FT;g.fillText(ok?'ELEGIR':'SIN LUGAR',bx+bw/2,b.y+154.5);}
 boton(g,CU.bCerrar,'CERRAR','#d9a21b','#8f640c',true);};
// Esbirro: esqueleto aliado. Sigue al dragón y ataca al soldado más cercano de su sala.
function Esbirro(i){const tp=C.estado.tip[i]||'soldado';MN.visto('e',tp);const E=tp==='lanza'?C.esbirroL:tp==='jefeE'?C.esbirroJE:tp==='jefeL'?C.esbirroJL:tp==='jefeA'?C.esbirroJA:tp==='jefe'?C.esbirroJ:tp==='arquero'?C.esbirroA:tp==='escudo'?C.esbirroE:C.esbirro,s=C.sala;
 const e={E,arq:C.esA(tp),esc:tp==='escudo'||tp==='jefeE'||tp==='jefeE',jefe:C.esJ(tp)||tp==='jefeE',k:C.esJ(tp)?1.9:1.55,ctl:false,lanza:tp==='lanza'||tp==='jefeL',x:dr.x+(i%2?-1:1)*(34+i*10),y:dr.y+14,lv:C.lvMult(C.estado.niv[i]||1,C.estado.asc[i]),vida:Math.round(E.vida*C.lvMult(C.estado.niv[i]||1)*C.prisBono().vida),vidaMax:Math.round(E.vida*C.lvMult(C.estado.niv[i]||1)*C.prisBono().vida),est:'sigue',t:0,face:1,flash:0,mov:false,muerto:false,idx:i,kx:0,ky:0,huT:0,stT:0};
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
  }else if(e.est==='alza'){if(e.t>=E.alza/C.prisBono().vel){e.est='tajo';e.t=0;if(e.arq){if(ob){const n=E.rafaga||1,a0=Math.atan2(ob.y-e.y,ob.x-e.x);for(let j=0;j<n;j++){const an=a0+(j-(n-1)/2)*.14;flechas.push({ally:true,luz:n>1,x:e.x+e.face*12,y:e.y,vx:Math.cos(an)*300,vy:Math.sin(an)*300,t:0,d:E.dano*C.bonoEsb(e),sa:C.salaDe(e.y)});}}}else if(ob&&Math.hypot(ob.x-e.x,ob.y-e.y)<E.alcance+12){ob.dano(E.dano*C.bonoEsb(e));empuja(ob,e.x,e.y,90);}}}
  else if(e.est==='tajo'){if(e.t>=E.tajo/C.prisBono().vel){e.est='recupera';e.t=0;}}
  else if(e.est==='recupera'){if(e.t>=E.recupera/C.prisBono().vel){e.est='sigue';e.t=0;}}
  e.x+=e.kx*dt;e.y+=e.ky*dt;{const ff=Math.pow(.01,dt);e.kx*=ff;e.ky*=ff;}
  e.x=Math.max(s.x+14,Math.min(s.x+s.w-14,e.x));e.y=Math.max(s.y+24,Math.min(s.y+s.h-12,e.y));C.chocar(e,yA);
  if(e.vida<=0)e.muerto=true;};
 e.dibujar=function(g){if(e.muerto||e.ctl)return;{const v=C.prisBono().vel;e.pa=e.est==='alza'?Math.min(1,e.t/(E.alza/v)):e.est==='tajo'?Math.min(1,e.t/(E.tajo/v)):e.est==='recupera'?Math.min(1,e.t/(E.recupera/v)):0;}
  if(e.flash>0)D.destello(g,e.x,e.y-12*e.k,e.k,70,70,c=>D.esbirro(c,{x:0,y:12,k:1,face:e.face,est:e.est,mov:e.mov,t:e.t,desp:e.desp,idx:e.idx,lanza:e.lanza,jefe:e.jefe,arq:e.arq,esc:e.esc,pa:e.pa,aim:e.aim}),e.t);else D.esbirro(g,e);
  const bo=C.bonoEsb(e);if(bo>1.001){g.fillStyle='#ffd35c';g.font='8px '+FT;g.textAlign='left';g.fillText('x'+bo.toFixed(1),e.x+15,e.y-52.5);}
  rr(g,e.x-14,e.y-58,28,5,2.5,'#1d1a22','#000',.8);rr(g,e.x-13,e.y-57,26*Math.max(0,e.vida/e.vidaMax),3,1.5,'#7dff8a');};
 return e;}
