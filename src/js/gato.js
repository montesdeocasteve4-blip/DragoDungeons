// ===== GATO NEGRO (se compra en la TIENDA › MASCOTAS, muy caro) =====
// Vive en tu mazmorra (C.estado.gato = 1). Mismo estilo que los esqueletos: ojos verdes que brillan.
//  - x2 de oro por héroe (C.premioOro).
//  - Busca cosas por las salas: monedas (a menudo), pociones, gemas rojas; poción maldita y poción del tiempo (raras).
//  - A veces salta sobre un héroe cercano (no muy seguido). Los enemigos lo ignoran.
//  - AURA: de vez en cuando se sienta y cura +3/s a todos los aliados de su sala durante unos segundos.
// Animaciones: camina, se sienta y parpadea, olfatea, se lame la pata, se estira, salta y menea la cola.
C.gato={costo:60000,vel:70,buscaCada:[18,30],olfatea:2.2,aura:{cura:3,dur:7,cada:[35,55]},salto:{cd:9,prob:.35,rango:110,mult:2.2}};
const GA={p:null,hall:[]};
GA.tiene=()=>!!C.estado.gato;
GA.activa=()=>GA.tiene()&&C.modo==='normal'&&!DG.activo();
GA.rnd=(a,b)=>a+Math.random()*(b-a);
GA.nuevo=()=>{const p={x:dr.x-40,y:dr.y+20,face:1,t:0,st:'pasea',et:0,mov:false,z:0,parp:0,tb:GA.rnd(...C.gato.buscaCada),ta:GA.rnd(...C.gato.aura.cada),ts:4,aur:0,obj:null,cola:0};return p;};
GA.comprar=function(){const E=C.estado,c=C.gato.costo;if(E.gato){aviso={txt:'Ya tienes al gato negro',t:1.6};return;}if(E.oro<c){aviso={txt:'Te falta oro: '+(c-E.oro),t:1.6};return;}
 if(!conf2('gato','Toca otra vez: comprar el gato negro ('+c+' oro)'))return;E.oro-=c;E.gato=1;GA.p=GA.nuevo();C.guardar();S.moneda&&S.moneda();aviso={txt:'¡Un gato negro llega a tu mazmorra! Oro x2',t:3};T.cerrar();};
// punto al azar en una sala (suelo transitable)
GA.punto=function(sala){const s=C.sala,y0=sala===0?s.y+60:C.divs[sala-1]+30,y1=sala<C.divs.length?C.divs[sala]-C.pared-24:s.y+s.h-30;return{x:s.x+40+Math.random()*(s.w-80),y:y0+Math.random()*Math.max(10,y1-y0)};};
GA.ir=(p,tx,ty,v,dt)=>PET.ir(p,tx,ty,v,dt);
GA.cuantoOro=()=>Math.round((25+C.estado.oleada*6)*(.7+Math.random()*.6));
GA.halla=function(p){const r=Math.random(),E=C.estado;let tx; // lo común: monedas y pociones; lo raro: gemas, poción maldita, poción del tiempo
 if(r<.45){const o=GA.cuantoOro();E.oro+=o;tx='+'+o+' oro';S.moneda&&S.moneda();}
 else if(r<.70){pots.push({x:p.x+p.face*14,y:p.y});tx='¡Encontró una poción!';}
 else if(r<.85){pots.push({x:p.x+p.face*14,y:p.y,k:'n'});tx='¡Encontró una poción naranja!';}
 else if(r<.94){C.gem.n++;C.guardarGem();tx='¡Encontró 1 gema roja!';}
 else if(r<.985){C.gem.pm=(C.gem.pm|0)+1;C.guardarGem();tx='¡Encontró una poción maldita!';}
 else{C.gem.pt=(C.gem.pt|0)+1;C.guardarGem();tx='¡¡Encontró una poción del tiempo!!';}
 if(pots.length>12)pots.shift();GA.hall.push({x:p.x,y:p.y,t:0});txs.push({x:p.x,y:p.y-50,t:0,txt:tx});C.guardar();};
GA.tick=function(dt){if(!GA.activa()){GA.p=null;return;}if(!GA.p)GA.p=GA.nuevo();const p=GA.p,G=C.gato;dt=Math.min(dt,.1);p.t+=dt;p.et+=dt;p.mov=false;p.cola+=dt;
 for(const h of GA.hall)h.t+=dt;GA.hall=GA.hall.filter(h=>h.t<1.2);
 p.parp-=dt;if(p.parp<-3.2-Math.random()*2)p.parp=.14; // parpadeo
 p.tb-=dt;p.ta-=dt;p.ts-=dt;
 const sala=C.salaDe(p.y),cura=G.aura.cura*dt;
 if(p.st==='aura'){if(p.et>G.aura.dur){p.st='sienta';p.et=0;p.ta=GA.rnd(...G.aura.cada);}
  else{if(dr.vida>0&&dr.vida<dr.vidaMax&&!dr.espec&&C.salaDe(dr.y)===sala)dr.vida=Math.min(dr.vidaMax,dr.vida+cura);for(const e of es)if(!e.muerto&&e.vida>0&&e.vida<e.vidaMax&&C.salaDe(e.y)===sala)e.vida=Math.min(e.vidaMax,e.vida+cura);}return;}
 if(p.st==='salta'){const q=p.obj,u=Math.min(1,p.et/.42);if(q&&!q.muerto){p.x+=(q.x-p.face*10-p.x)*Math.min(1,dt*9);p.y+=(q.y-p.y)*Math.min(1,dt*9);}p.z=Math.sin(u*Math.PI)*26;
  if(u>=1){p.z=0;if(q&&!q.muerto&&Math.hypot(q.x-p.x,q.y-p.y)<40){const d=C.esbirro.dano*G.salto.mult*(1+.08*(C.estado.oleada-1));q.dano(d);empuja(q,p.x,p.y,180);}p.st='pasea';p.et=0;}return;}
 // aura: se sienta a curar (mejor si hay alguien herido en su sala)
 if(p.ta<=0&&p.st!=='busca'){p.st='aura';p.et=0;S.pocion&&S.pocion();return;}
 // salto sobre un héroe cercano (no muy seguido)
 if(p.ts<=0){p.ts=G.salto.cd*GA.rnd(.7,1.3);if(Math.random()<G.salto.prob){let b=null,bd=G.salto.rango;for(const h of hs){if(h.muerto||C.salaDe(h.y)!==sala||h.tipo==='asedio')continue;const d=Math.hypot(h.x-p.x,h.y-p.y);if(d<bd){bd=d;b=h;}}
  if(b){p.st='salta';p.et=0;p.obj=b;p.face=b.x>p.x?1:-1;return;}}}
 if(p.st==='busca'){const d=GA.ir(p,p.obj.x,p.obj.y,G.vel,dt);if(d<6){p.st='olfatea';p.et=0;}return;}
 if(p.st==='olfatea'){if(p.et>G.olfatea){GA.halla(p);p.st='sienta';p.et=0;p.tb=GA.rnd(...G.buscaCada);}return;}
 if(p.tb<=0&&(p.st==='pasea'||p.st==='sienta'||p.st==='lame')){const n=C.estado.salas;p.obj=GA.punto(Math.floor(Math.random()*n));p.st='busca';p.et=0;return;}
 // ratos libres: sigue de lejos al dragón; se sienta, se lame la pata o se estira
 if(p.st==='pasea'){const tx=dr.x-(dr.face||1)*70,ty=dr.y+26,d=Math.hypot(tx-p.x,ty-p.y);if(d>60||C.salaDe(ty)!==sala)GA.ir(p,tx,ty,G.vel*(d>200?1.6:1),dt);else if(p.et>1.5){const r=Math.random();p.st=r<.55?'sienta':r<.8?'lame':'estira';p.et=0;}}
 else if(p.st==='sienta'||p.st==='lame'||p.st==='estira'){const lim=p.st==='estira'?1.6:p.st==='lame'?3:4.5,tx=dr.x-(dr.face||1)*70,ty=dr.y+26;if(p.et>lim||Math.hypot(tx-p.x,ty-p.y)>150){p.st='pasea';p.et=0;}}};
// ===== DIBUJO =====
// Gato chibi de lado (mira a la derecha, pies en y=0): negro azulado con brillo arriba-izquierda, contorno oscuro del mismo tono,
// orejas con interior rosado, collar rojo con cascabel dorado y ojos verdes que brillan (como los esqueletos).
GA.cuerpo=function(g,o){const O='#0c0a12',B='#2a2634',L='#4a4458',st=o.st,t=o.t,mv=o.mov,ph=t*11,sienta=st==='sienta'||st==='lame'||st==='aura';
 const pata=(x,y0,y1,w)=>{g.beginPath();g.roundRect(x-w/2,y0,w,y1-y0,w/2);g.fillStyle=B;g.fill();g.strokeStyle=O;g.lineWidth=1.6;g.stroke();};
 const cola=(x0,y0,pts)=>{g.lineCap='round';g.strokeStyle=O;g.lineWidth=6.4;g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(...pts);g.stroke();g.strokeStyle=B;g.lineWidth=3.8;g.stroke();};
 const cabeza=(hx,hy,inc)=>{g.save();g.translate(hx,hy);g.rotate(inc||0);
  for(const[a,b,c]of[[[-6,-4],[-5,-14],[1,-7]],[[0,-7],[6,-14],[6.5,-3]]]){g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.closePath();g.fillStyle=B;g.fill();g.strokeStyle=O;g.lineWidth=1.6;g.stroke();g.beginPath();g.moveTo(a[0]*.7+b[0]*.3+.8,a[1]*.7+b[1]*.3);g.lineTo(b[0]*.85+.4,b[1]*.85);g.lineTo(c[0]*.7+b[0]*.3-.6,c[1]*.7+b[1]*.3);g.closePath();g.fillStyle='#e88aa8';g.fill();} // orejas
  const gr=g.createRadialGradient(-3,-4,1,0,0,9.5);gr.addColorStop(0,L);gr.addColorStop(1,B);g.fillStyle=gr;g.beginPath();g.ellipse(0,0,8.6,7.6,0,0,7);g.fill();g.strokeStyle=O;g.lineWidth=1.7;g.stroke();
  g.fillStyle=B;g.beginPath();g.ellipse(6.2,1.8,3.6,2.8,0,0,7);g.fill();g.strokeStyle=O;g.lineWidth=1.2;g.stroke(); // hocico
  g.fillStyle='#e88aa8';g.beginPath();g.moveTo(8.6,.6);g.lineTo(10,.6);g.lineTo(9.3,1.7);g.closePath();g.fill(); // nariz
  g.strokeStyle='rgba(220,220,235,.55)';g.lineWidth=.6;for(const dy of[-.6,1.2]){g.beginPath();g.moveTo(8,2+dy*.4);g.lineTo(14,1.2+dy*1.6);g.stroke();}
  const cerr=o.parp>0||st==='lame'&&Math.sin(t*6)>0;
  for(const[ex,r]of[[1.6,1],[5.6,.8]]){if(cerr){g.strokeStyle='#7dff8a';g.lineWidth=1.1;g.beginPath();g.moveTo(ex-1.6*r,-1.4);g.quadraticCurveTo(ex,-.4,ex+1.6*r,-1.4);g.stroke();continue;}
   g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(125,255,138,.28)';g.beginPath();g.arc(ex,-1.6,3.4*r,0,7);g.fill();g.restore(); // brillo
   g.fillStyle='#14110c';g.beginPath();g.ellipse(ex,-1.6,2.3*r,2.6*r,0,0,7);g.fill();g.fillStyle=HU.v;g.beginPath();g.ellipse(ex,-1.6,1.7*r,2.1*r,0,0,7);g.fill();
   g.fillStyle='#0c2a10';g.beginPath();g.ellipse(ex+.2,-1.6,.45*r,1.6*r,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(ex-.6*r,-2.6,.45,0,7);g.fill();}
  g.restore();};
 const collar=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a||0);g.fillStyle='#c4303a';g.beginPath();g.roundRect(-1.6,-4.4,3.4,8.8,1.6);g.fill();g.fillStyle='#f2c230';g.strokeStyle='#8f640c';g.lineWidth=.8;g.beginPath();g.arc(2.4,2.6,2,0,7);g.fill();g.stroke();g.restore();};
 if(sienta){ // sentado: tronco erguido, cola enroscada por delante
  const sw=Math.sin(t*1.6)*1.5;cola(-5,-2,[-16,-2,-14,6+sw,6,3]);
  pata(-6,-8,0,5.6);
  const gr=g.createLinearGradient(-8,-24,8,0);gr.addColorStop(0,L);gr.addColorStop(.5,B);gr.addColorStop(1,'#1c1924');g.fillStyle=gr;g.beginPath();g.ellipse(-1,-10,8.6,11,-.12,0,7);g.fill();g.strokeStyle=O;g.lineWidth=1.7;g.stroke();
  pata(4,-9,0,4.2);if(st==='lame'){const u=Math.sin(t*6)*.5+.5;g.save();g.translate(7,-10);g.rotate(-1.9+u*.3);pata(0,0,9,4);g.restore();}else pata(7,-9,0,4.2);
  g.fillStyle=B;g.beginPath();g.ellipse(5,-.3,3,1.6,0,0,7);g.fill();
  collar(3.5,-17.5,.25);cabeza(5,-24,st==='lame'?.35+Math.sin(t*6)*.08:Math.sin(t*.9)*.06);return;}
 if(st==='estira'){const u=Math.min(1,o.et/.6)*(o.et<1.1?1:Math.max(0,(1.6-o.et)/.5));cola(-12,-12,[-20,-20-u*6,-24,-26,-18,-30]);pata(-9,-12,0,5);pata(-5,-12,0,5);
  g.fillStyle=B;g.beginPath();g.ellipse(1,-10+u*2,14+u*2,7-u,-.25*u,0,7);g.fill();g.strokeStyle=O;g.lineWidth=1.7;g.stroke();pata(12+u*4,-6,0,4.4);pata(16+u*5,-5,0,4.4);collar(11,-11+u*3,.4);cabeza(17+u*4,-13+u*6,.3*u);return;}
 // de pie / caminando / olfateando / saltando
 const amp=mv?3:0,olf=st==='olfatea',sal=st==='salta';const sw=Math.sin(t*(olf?6:2.2))*(olf?4:2.6);
 cola(-13,-12,sal?[-22,-14,-28,-12,-32,-16]:[-20,-16,-24,-26+sw,-18+sw,-32]);
 const l1=Math.sin(ph)*amp,l2=-l1;
 pata(-10+l1*.6,-10,0+(sal?-3:0),4.6);pata(8+l2*.6,-10,0+(sal?-3:0),4.4); // patas de atrás (lejanas)
 const gr=g.createLinearGradient(-12,-20,12,-4);gr.addColorStop(0,L);gr.addColorStop(.5,B);gr.addColorStop(1,'#1c1924');g.fillStyle=gr;
 g.beginPath();g.ellipse(-1,-12+(mv?Math.abs(Math.sin(ph))*-.8:0),sal?16:14,sal?6:7.4,sal?-.12:0,0,7);g.fill();g.strokeStyle=O;g.lineWidth=1.7;g.stroke();
 g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(-4,-16,7,2,-.1,0,7);g.fill();
 pata(-7+l2*.6,-9,0+(sal?-4:0),5);pata(11+l1*.6,-9,0+(sal?-4:0),4.8); // patas de delante (cercanas)
 collar(10,-15,.35);
 cabeza(olf?16:15,olf?-11+Math.sin(t*14)*.6:-20,olf?.55:sal?-.2:0);};
GA.dibujar=function(g){const p=GA.p;if(!p)return;const k=1.25,t=p.t;
 g.save();g.translate(p.x,p.y);
 if(p.st==='aura'){const u=Math.min(1,p.et/.4)*Math.min(1,(C.gato.aura.dur-p.et)/.4),pu=.6+.4*Math.sin(t*4);g.save();g.globalCompositeOperation='lighter';
  g.strokeStyle='rgba(125,255,138,'+(.5*u*pu)+')';g.lineWidth=2.5;g.beginPath();g.ellipse(0,0,30+4*pu,10+1.5*pu,0,0,7);g.stroke();g.fillStyle='rgba(125,255,138,'+(.12*u)+')';g.beginPath();g.ellipse(0,0,30,10,0,0,7);g.fill();
  for(let i=0;i<7;i++){const ph=(t*.6+i/7)%1,x=Math.sin(i*2.4+t)*24,y=-ph*46;g.fillStyle='rgba(170,255,190,'+(u*Math.sin(ph*Math.PI)*.8)+')';g.beginPath();g.arc(x,y,1.8,0,7);g.fill();}g.restore();}
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,1,13*k*(p.z>0?.7:1),3.6*k,0,0,7);g.fill();
 g.translate(0,-p.z);g.scale(p.face*k,k);GA.cuerpo(g,{st:p.st,t,mov:p.mov,parp:p.parp,et:p.et});g.restore();
 for(const h of GA.hall){const u=h.t/1.2;g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,230,140,'+(1-u)*.8+')';for(let i=0;i<6;i++){const a=i*1.047+u*2,r=8+u*22;g.beginPath();g.arc(h.x+Math.cos(a)*r,h.y-14+Math.sin(a)*r*.6,2,0,7);g.fill();}g.restore();}};
// vista para la tienda (pasea, se sienta, se lame y se estira en bucle)
GA.prev=function(g,x,y,k,t){const c=t%10,st=c<3?'pasea':c<5.5?'sienta':c<7.5?'lame':c<8.6?'estira':'olfatea';g.save();g.translate(x,y);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,1,13*k,3.6*k,0,0,7);g.fill();g.scale(k,k);
 GA.cuerpo(g,{st,t,mov:st==='pasea',parp:(t%3.7)<.14?1:0,et:c-7.5});g.restore();};
