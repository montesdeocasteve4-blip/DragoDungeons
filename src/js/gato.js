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
// Gato negro místico (original, inspirado en gatos "épicos" de fantasía: pantera esbelta, orejas altas, ojos que brillan).
// De lado, mira a la derecha, pies en y=0. Mismo estilo: formas redondeadas, contorno oscuro del mismo tono, brillo arriba-izquierda.
// Detalles: luna creciente verde en la frente, collar dorado con esmeralda, llamas espectrales verdes en la punta de la cola y el lomo,
// luz de borde verde en la espalda. En el AURA: círculo de runas girando bajo él, pilar de luz y ojos más intensos.
GA.C={O:'#08060d',B:'#1c1826',L:'#3c3652',F:'#120f19',V:'#7dff8a'};
GA.llama=function(g,x,y,s,t,a){g.save();g.translate(x,y);g.scale(s,s);g.globalCompositeOperation='lighter'; // llama espectral verde (lengüetas que suben)
 for(let i=0;i<3;i++){const f=Math.sin(t*9+i*2.1),h=7+i*2+f*1.6,w=3.2-i*.7,dx=(i-1)*1.6+Math.sin(t*5+i)*.8;g.fillStyle='rgba('+(110+i*50)+',255,'+(150+i*30)+','+(a*(.35+i*.18))+')';
  g.beginPath();g.moveTo(dx-w,0);g.quadraticCurveTo(dx-w*.9,-h*.55,dx+Math.sin(t*7+i)*1.4,-h);g.quadraticCurveTo(dx+w*.9,-h*.55,dx+w,0);g.quadraticCurveTo(dx,w*.9,dx-w,0);g.fill();}
 g.restore();};
GA.pata=function(g,P,w,col){const C=GA.C;g.lineCap='round';g.lineJoin='round';for(const[c,lw]of[[C.O,w+2.6],[col,w]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)g.lineTo(P[i][0],P[i][1]);g.stroke();}
 const e=P[P.length-1];g.fillStyle=col;g.strokeStyle=C.O;g.lineWidth=1.3;g.beginPath();g.ellipse(e[0]+1,e[1]-1,w*.75,w*.5,0,0,7);g.fill();g.stroke();};
// ===== CARA (3/4 de lado, mira a la derecha) =====
// Ideas tomadas de gatos de anime/cine: párpado de arriba pesado y recto que cae fuerte hacia la nariz (mirada seria),
// sombra del párpado sobre el iris, pupila rasgada fina, un solo brillo; silueta negra separada con luz de borde fría (azul-violeta),
// orejas altas con mechón en la punta, mejillas con pelo en picos, hocico marcado. La marca de la frente es una runa propia.
GA.cara=function(g){ // perfil del cráneo (cabeza + hocico + mejillas)
 g.beginPath();g.moveTo(-6.6,5.6);g.bezierCurveTo(-9.4,1,-8.4,-6,-3.4,-7.8);g.bezierCurveTo(.6,-9.2,5,-7.6,7.2,-4.8);
 g.bezierCurveTo(8.6,-3.2,10.4,-1.8,12.4,-.4);g.quadraticCurveTo(13.8,.6,13.1,1.9);g.quadraticCurveTo(12.6,3,11.2,3.4);
 g.quadraticCurveTo(10.8,5.4,8.6,6);g.quadraticCurveTo(6.4,6.8,4.6,6.4);
 g.lineTo(3.2,8.6);g.lineTo(1.6,6.8);g.lineTo(-.4,9);g.lineTo(-1.8,6.9);g.lineTo(-4,8.4);g.lineTo(-4.6,6.4);g.closePath();};
GA.oreja=function(g,x0,y0,x1,y1,x2,y2,col,inn,t){const C=GA.C;
 g.fillStyle=col;g.strokeStyle=C.O;g.lineWidth=1.5;g.lineJoin='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0-.6,(y0+y1)/2,x1,y1);g.quadraticCurveTo((x1+x2)/2+1.4,(y1+y2)/2,x2,y2);g.closePath();g.fill();g.stroke();
 if(inn){const ig=g.createLinearGradient(x1,y1,x1,y0);ig.addColorStop(0,'#2a1a30');ig.addColorStop(1,'#6a4470');g.fillStyle=ig;g.beginPath();g.moveTo(x0+1.4,y0-.6);g.quadraticCurveTo(x0+.8,(y0+y1)/2,x1+.6,y1+3);g.quadraticCurveTo((x1+x2)/2+.6,(y1+y2)/2,x2-1.6,y2-.2);g.closePath();g.fill();
  g.strokeStyle='rgba(210,200,235,.55)';g.lineWidth=.45;g.lineCap='round';for(const[k,l]of[[.25,4.4],[.5,5.4],[.75,3.8]]){const bx=x0+(x2-x0)*k,by=y0+(y2-y0)*k;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx-.4,by-l*.6,bx+(x1-bx)*.25,by-l);g.stroke();}
  g.strokeStyle='rgba(150,150,235,.7)';g.lineWidth=.7;g.beginPath();g.moveTo(x0+.3,y0-1.2);g.quadraticCurveTo(x0-.3,(y0+y1)/2,x1,y1+.6);g.stroke();}
 // mechón en la punta
 g.strokeStyle=C.O;g.lineWidth=1.1;g.lineCap='round';const w=Math.sin(t*2.2+x1)*.4;g.beginPath();g.moveTo(x1,y1+.6);g.quadraticCurveTo(x1+.2,y1-1.6,x1+.9+w,y1-3.2);g.stroke();};
// ojo: (ex,ey) centro, r tamaño, a = abierto 0..1, fu = fuerza del brillo (aura)
GA.ojo=function(g,ex,ey,r,t,a,fu){const C=GA.C,au=fu>1;
 g.save();g.translate(ex,ey);g.scale(r,r);
 // halo verde suave (más fuerte en el aura)
 g.save();g.globalCompositeOperation='lighter';const R=(4.6+.5*Math.sin(t*1.6))*fu,hg=g.createRadialGradient(.4,0,0,.4,0,R);hg.addColorStop(0,'rgba(125,255,138,'+(.35*Math.max(a,.3)*fu)+')');hg.addColorStop(1,'rgba(125,255,138,0)');g.fillStyle=hg;g.beginPath();g.arc(.4,0,R,0,7);g.fill();g.restore();
 // forma: esquina de atrás, arco de arriba casi recto que cae fuerte hacia la nariz; abajo, curva suave
 const top=-.6-2.0*a,ojo=()=>{g.beginPath();g.moveTo(-3,-.5);g.bezierCurveTo(-2.2,top,.2,top-.2,1.6,top+.5);g.quadraticCurveTo(2.6,-.6,3.4,.5);g.bezierCurveTo(2.2,2.2,-1.4,2.2,-3,-.5);g.closePath();};
 if(a>.08){
  g.fillStyle='#03140a';ojo();g.fill();g.save();ojo();g.clip();
  // iris: abajo claro, arriba más oscuro (luz desde abajo, como en el anime)
  const ig=g.createLinearGradient(0,-2.4,0,2);ig.addColorStop(0,'#0e6a2c');ig.addColorStop(.45,C.V);ig.addColorStop(.85,au?'#f2ffd8':'#c9ff9e');ig.addColorStop(1,au?'#ffffff':'#e8ffd0');g.fillStyle=ig;g.beginPath();g.arc(.5,.2,2.25,0,7);g.fill();
  g.strokeStyle='rgba(0,40,14,.8)';g.lineWidth=.35;g.beginPath();g.arc(.5,.2,2.2,0,7);g.stroke();
  // rayitas del iris
  g.strokeStyle='rgba(230,255,210,.35)';g.lineWidth=.18;for(let i=0;i<10;i++){const an=i/10*6.28;g.beginPath();g.moveTo(.5+Math.cos(an)*.6,.2+Math.sin(an)*.6);g.lineTo(.5+Math.cos(an)*1.9,.2+Math.sin(an)*1.9);g.stroke();}
  // pupila rasgada (en el aura se vuelve luz)
  const pw=.34+.06*Math.sin(t*.7);g.fillStyle=au?'rgba(3,30,10,.35)':'#020b05';g.beginPath();g.moveTo(.55,-2.6);g.quadraticCurveTo(.55+pw*1.8,.2,.55,2.6);g.quadraticCurveTo(.55-pw*1.8,.2,.55,-2.6);g.fill();
  // sombra del párpado sobre el iris
  const sg=g.createLinearGradient(0,top-.2,0,top+1.6);sg.addColorStop(0,'rgba(2,10,6,.85)');sg.addColorStop(1,'rgba(2,10,6,0)');g.fillStyle=sg;g.fillRect(-3.5,top-1,7.5,2.8);
  // brillo
  g.fillStyle='#fff';g.beginPath();g.ellipse(-.5,-.3,.55,.42,-.4,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(1.6,1.1,.22,0,7);g.fill();
  g.restore();
  // línea de pestañas: gruesa arriba, con rabillo hacia atrás; fina abajo
  g.strokeStyle=C.O;g.lineCap='round';g.lineJoin='round';g.lineWidth=1.05;g.beginPath();g.moveTo(-3.8,-.2-.7*a);g.lineTo(-3,-.5);g.bezierCurveTo(-2.2,top,.2,top-.2,1.6,top+.5);g.quadraticCurveTo(2.6,-.6,3.5,.5);g.stroke();
  g.lineWidth=.45;g.beginPath();g.moveTo(-2.8,-.3);g.bezierCurveTo(-1.4,2,2.2,2.2,3.4,.5);g.stroke();
 }else{ // cerrado: línea seria con rabillo
  g.strokeStyle=C.O;g.lineCap='round';g.lineWidth=1.05;g.beginPath();g.moveTo(-3.8,-.8);g.lineTo(-3,-.4);g.quadraticCurveTo(0,1.1,3.4,.4);g.stroke();
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(125,255,138,.35)';g.lineWidth=.5;g.beginPath();g.moveTo(-2.6,-.1);g.quadraticCurveTo(0,1.3,3,.6);g.stroke();g.restore();}
 g.restore();};
GA.cabeza=function(g,hx,hy,rot,o){const C=GA.C,t=o.t,fu=o.st==='aura'?1.5:1;
 // apertura del ojo: parpadeo, lamerse (ojos cerrados de gusto), olfatear (entrecerrados)
 const lam=o.st==='lame'&&Math.sin(t*6)>-.3,a=o.parp>0||lam?0:o.st==='olfatea'?.55:o.st==='sienta'?.8:1;
 g.save();g.translate(hx,hy);g.rotate(rot||0);g.scale(1.12,1.12);
 // oreja de atrás
 GA.oreja(g,3.4,-6.6,7.4,-17.2,8.8,-4.2,C.F,false,t);
 // cráneo: luz de borde fría arriba-izquierda, cuerpo con degradado, contorno
 g.save();GA.cara(g);g.clip();g.fillStyle='#55528a';g.fill();g.translate(.7,.9);GA.cara(g);const gr=g.createRadialGradient(-2,-5,1,1,-1,11);gr.addColorStop(0,C.L);gr.addColorStop(.55,C.B);gr.addColorStop(1,C.F);g.fillStyle=gr;g.fill();g.restore();
 g.save();GA.cara(g);g.clip();
 // hocico un poco más claro y sombra bajo la mandíbula
 g.fillStyle='rgba(120,110,160,.18)';g.beginPath();g.ellipse(10.4,1.6,3.4,2.4,.2,0,7);g.fill();
 g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(2,7.8,8,2.8,0,0,7);g.fill();
 // pelo de la mejilla
 g.strokeStyle='rgba(150,140,200,.35)';g.lineWidth=.45;g.lineCap='round';for(const[x,y]of[[-4.6,3.4],[-2.6,4.4],[-.6,4.8],[1.6,5]]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-.2,y+1.4,x-.8,y+2.4);g.stroke();}
 // ceja: arista oscura sobre el ojo, cae hacia la nariz; con luz fría encima
 g.fillStyle='rgba(4,3,8,.55)';g.beginPath();g.moveTo(.6,-5.2);g.quadraticCurveTo(4.6,-5.4,8.4,-2.6);g.lineTo(8,-1.6);g.quadraticCurveTo(4.4,-4,1,-3.6);g.closePath();g.fill();
 g.strokeStyle='rgba(140,140,230,.55)';g.lineWidth=.5;g.beginPath();g.moveTo(.8,-5.4);g.quadraticCurveTo(4.6,-5.7,8.4,-2.8);g.stroke();
 g.restore();
 g.strokeStyle=C.O;g.lineWidth=1.6;g.lineJoin='round';GA.cara(g);g.stroke();
 // oreja de delante (alta, interior violeta y mechones)
 GA.oreja(g,-5.6,-5.4,-3.2,-19.4,2.2,-7.8,C.B,true,t);
 // runa de la frente (marca propia: rombo con dos puntos), late despacio
 g.save();g.globalCompositeOperation='lighter';const ra=(.45+.25*Math.sin(t*2.1))*fu;g.fillStyle='rgba(125,255,138,'+ra+')';g.beginPath();g.moveTo(2,-7.6);g.lineTo(2.8,-6);g.lineTo(2,-4.6);g.lineTo(1.2,-6);g.closePath();g.fill();
 g.beginPath();g.arc(.2,-5.4,.38,0,7);g.arc(3.8,-5.4,.38,0,7);g.fill();g.restore();
 // ojos: el lejano (pequeño, junto al puente de la nariz) y el cercano
 GA.ojo(g,9.4,-1.3,.5,t,a,fu);GA.ojo(g,4.2,-1.4,.95,t,a,fu);
 // bigotes de la ceja
 g.strokeStyle='rgba(225,228,245,.55)';g.lineWidth=.35;g.beginPath();g.moveTo(5.4,-4.6);g.quadraticCurveTo(6,-7.4,8.6,-9.2);g.moveTo(6.6,-4.2);g.quadraticCurveTo(7.6,-6.4,10.2,-7.4);g.stroke();
 // nariz con brillo, línea del labio y barbilla
 g.fillStyle='#2b2030';g.strokeStyle=C.O;g.lineWidth=.6;g.beginPath();g.moveTo(12.2,.1);g.quadraticCurveTo(13.6,.3,13.3,1.3);g.quadraticCurveTo(12.7,2,12,1.4);g.closePath();g.fill();g.stroke();
 g.fillStyle='rgba(200,190,240,.6)';g.beginPath();g.arc(12.7,.5,.3,0,7);g.fill();
 g.strokeStyle=C.O;g.lineWidth=.7;g.lineCap='round';g.beginPath();g.moveTo(12.4,1.7);g.lineTo(12.2,2.6);g.quadraticCurveTo(11.4,3.3,10.2,3);g.stroke();
 // bigotes: largos y finos, se mueven un poco; puntas que brillan
 const bw=Math.sin(t*1.8)*.5;for(const[d,l]of[[-1,8.6],[0,9.6],[1,8.2]]){g.strokeStyle='rgba(225,228,245,.6)';g.lineWidth=.42;g.beginPath();g.moveTo(10.8,2.4+d*.4);g.quadraticCurveTo(14.5,1.8+d*.9+bw*.5,10.8+l,1.2+d*2.4+bw);g.stroke();
  g.fillStyle='rgba(150,255,160,.6)';g.beginPath();g.arc(10.8+l,1.2+d*2.4+bw,.32,0,7);g.fill();}
 g.restore();};
GA.collar=function(g,x,y,a,t){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#d9a21b';g.strokeStyle='#6a440a';g.lineWidth=1;g.beginPath();g.roundRect(-1.8,-5,3.6,10,1.6);g.fill();g.stroke();
 g.translate(2.6,3.8);g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(90,255,150,'+(.3+.2*Math.sin(t*3))+')';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.restore();
 g.fillStyle='#2fd07a';g.strokeStyle='#0c4a28';g.lineWidth=.9;g.beginPath();g.moveTo(0,-2.4);g.lineTo(1.8,0);g.lineTo(0,2.8);g.lineTo(-1.8,0);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(-.5,-.6,.5,0,7);g.fill();g.restore();};
GA.wisp=function(g,x,y,t,a){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const ph=(t*.6+i/4+x*.013)%1,px=x+Math.sin(ph*6+i*2)*2.4,py=y-ph*18,r=1.4*(1-ph*.6);g.fillStyle='rgba(140,255,170,'+(a*Math.sin(ph*Math.PI)*.6)+')';g.beginPath();g.arc(px,py,r,0,7);g.fill();}g.restore();}; // chispas espectrales que suben del lomo
GA.cola=function(g,P,t,a){const C=GA.C;g.lineCap='round';for(const[c,lw]of[[C.O,6.2],[C.B,4]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(P[0],P[1]);g.bezierCurveTo(P[2],P[3],P[4],P[5],P[6],P[7]);g.stroke();}
 g.strokeStyle='rgba(125,255,138,.22)';g.lineWidth=1.2;g.beginPath();g.moveTo(P[0],P[1]-1.4);g.bezierCurveTo(P[2],P[3]-1.4,P[4],P[5]-1.4,P[6],P[7]-1.4);g.stroke();
 GA.llama(g,P[6],P[7]+1.5,.85,t,a);};
GA.cuerpo=function(g,o){const C=GA.C,st=o.st,t=o.t,mv=o.mov,ph=t*10,au=st==='aura'?1:.55;g.lineJoin='round';
 const cuerpo=(path,rim)=>{const gr=g.createLinearGradient(-14,-30,14,-6);gr.addColorStop(0,C.L);gr.addColorStop(.45,C.B);gr.addColorStop(1,C.F);g.fillStyle=gr;g.beginPath();path();g.fill();g.strokeStyle=C.O;g.lineWidth=1.8;g.stroke();
  if(rim){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(125,255,138,'+(.28*au+.1)+')';g.lineWidth=1.3;g.beginPath();rim();g.stroke();g.restore();}};
 if(st==='sienta'||st==='lame'||st==='aura'){ // sentado como estatua: pecho alto, patas delanteras rectas, cola enroscada delante
  const sw=Math.sin(t*1.4)*1.2;GA.pata(g,[[2,-18],[3,0]],3.6,C.F);
  cuerpo(()=>{g.moveTo(-13,0);g.bezierCurveTo(-18,-12,-12,-26,-1,-31);g.lineTo(6,-31);g.bezierCurveTo(11,-26,11,-14,9,0);g.closePath();},()=>{g.moveTo(-13.5,-3);g.bezierCurveTo(-18,-12,-12,-26,-1,-31);});
  g.fillStyle=C.B;g.strokeStyle=C.O;g.lineWidth=1.6;g.beginPath();g.ellipse(-6,-7,8,7.4,-.2,0,7);g.fill();g.stroke(); // muslo
  g.fillStyle='rgba(255,255,255,.07)';g.beginPath();g.ellipse(-8,-10,4,3,-.3,0,7);g.fill();
  GA.cola(g,[-12,-2,-22,0,-12,5,4,3+sw],t,au+.2);
  if(st==='lame'){const u=Math.sin(t*6)*.5+.5;GA.pata(g,[[7,-18],[11,-24],[12.5,-30+u]],3.8,C.B);}else GA.pata(g,[[7,-18],[7.5,0]],3.8,C.B);
  GA.collar(g,5,-30,.3,t);
  GA.cabeza(g,6,-39,st==='lame'?.45+Math.sin(t*6)*.06:st==='aura'?-.08:Math.sin(t*.8)*.05,o);
  if(st!=='lame')for(const[x,y]of[[-10,-24],[-4,-30]])GA.wisp(g,x,y,t,au); // llamas espectrales del lomo
  return;}
 const sal=st==='salta',olf=st==='olfatea',est=st==='estira',u=est?Math.min(1,o.et/.5)*Math.min(1,Math.max(0,(1.6-o.et)/.5)):0;
 const a1=mv?Math.sin(ph)*5:0,a2=-a1,bob=mv?-Math.abs(Math.cos(ph))*1.2:0;
 g.save();g.translate(0,bob);if(sal)g.rotate(-.12);
 const sw=Math.sin(t*(olf?5:2))*2.5;
 GA.cola(g,sal?[-19,-19,-28,-20,-34,-18,-42,-20]:est?[-19,-19,-24,-30,-20,-40,-14,-44]:[-19,-18,-30,-20,-30,-36+sw,-22,-42+sw],t,au);
 // patas lejanas
 if(sal){GA.pata(g,[[-13,-14],[-22,-10],[-30,-8]],3.8,C.F);GA.pata(g,[[12,-15],[20,-12],[27,-10]],3.4,C.F);}
 else if(est){GA.pata(g,[[-13,-14],[-17,-7],[-15,0]],4,C.F);GA.pata(g,[[13,-12+u*4],[22,-3],[28,0]],3.4,C.F);}
 else{GA.pata(g,[[-13,-14],[-17+a2*.4,-7],[-14+a2,0]],4,C.F);GA.pata(g,[[12,-14],[13+a2*.3,-7],[12+a2,0]],3.4,C.F);}
 g.save();if(est){g.translate(-14,-12);g.rotate(.28*u);g.translate(14,12);}
 cuerpo(()=>{g.moveTo(-19,-19);g.bezierCurveTo(-9,-25,3,-23,11,-25);g.bezierCurveTo(17,-26.5,20,-21,18,-15);g.bezierCurveTo(16,-11,10,-11.5,6,-12.5);g.bezierCurveTo(0,-13.5,-6,-11,-10,-10);g.bezierCurveTo(-17,-8.5,-22.5,-13,-19,-19);g.closePath();},
  ()=>{g.moveTo(-18,-20);g.bezierCurveTo(-9,-25.5,3,-23.5,11,-25.5);});
 g.fillStyle=C.B;g.strokeStyle=C.O;g.lineWidth=1.6;g.beginPath();g.ellipse(-13,-14,7,6,.2,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.06)';g.beginPath();g.ellipse(-14,-16.5,3.6,2.2,.1,0,7);g.fill(); // anca
 // patas cercanas
 if(sal){GA.pata(g,[[-11,-12],[-20,-8],[-28,-5]],4.4,C.B);GA.pata(g,[[14,-14],[22,-10],[30,-8]],3.8,C.B);}
 else if(est){GA.pata(g,[[-11,-12],[-14,-6],[-11,0]],4.4,C.B);GA.pata(g,[[15,-12+u*4],[24,-3],[31,0]],3.8,C.B);}
 else{GA.pata(g,[[-11,-12],[-15+a1*.4,-6],[-12+a1,0]],4.4,C.B);GA.pata(g,[[15,-14],[15.5+a1*.3,-7],[15+a1,0]],3.8,C.B);}
 // cuello, collar y cabeza
 const hx=olf?25:est?26:21,hy=olf?-18+Math.sin(t*14)*.5:est?-19:-34;for(const[c,lw]of[[C.O,10.4],[C.B,8]]){g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.beginPath();g.moveTo(11,-21);g.lineTo(hx-3,hy+3);g.stroke();}
 GA.collar(g,(11+hx-3)/2+1,(-21+hy+3)/2,Math.atan2(hy+3+21,hx-14),t);
 GA.cabeza(g,hx,hy,olf?.5:est?.3:sal?-.15:0,o);
 if(!est&&!olf)for(const[x,y]of[[-12,-22],[-2,-24],[7,-25]])GA.wisp(g,x,y,t,au); // llamas del lomo
 g.restore();g.restore();};
GA.runas=function(g,t,a){g.save();g.globalCompositeOperation='lighter';g.scale(1,.38); // círculo de runas bajo el gato (vista inclinada)
 g.rotate(t*.6);g.strokeStyle='rgba(125,255,138,'+(.55*a)+')';g.lineWidth=2.2;g.beginPath();g.arc(0,0,44,0,7);g.stroke();g.lineWidth=1.2;g.beginPath();g.arc(0,0,36,0,7);g.stroke();
 for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.translate(40,0);g.beginPath();if(i%3===0){g.moveTo(-2,-3);g.lineTo(2,0);g.lineTo(-2,3);}else if(i%3===1){g.arc(0,0,2,0,7);}else{g.moveTo(-2.4,0);g.lineTo(2.4,0);g.moveTo(0,-2.4);g.lineTo(0,2.4);}g.stroke();g.restore();}
 g.rotate(-t*1.4);g.beginPath();for(let i=0;i<6;i++){const a2=i*Math.PI*2/6;g.lineTo(Math.cos(a2)*30,Math.sin(a2)*30);}g.closePath();g.stroke();
 const gr=g.createRadialGradient(0,0,0,0,0,44);gr.addColorStop(0,'rgba(125,255,138,'+(.25*a)+')');gr.addColorStop(1,'rgba(125,255,138,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,44,0,7);g.fill();g.restore();};
GA.dibujar=function(g){const p=GA.p;if(!p)return;const k=1.05,t=p.t;
 g.save();g.translate(p.x,p.y);
 if(p.st==='aura'){const u=Math.min(1,p.et/.4)*Math.min(1,(C.gato.aura.dur-p.et)/.4);GA.runas(g,t,u);
  g.save();g.globalCompositeOperation='lighter';const pg=g.createLinearGradient(0,-90,0,0);pg.addColorStop(0,'rgba(125,255,138,0)');pg.addColorStop(1,'rgba(125,255,138,'+(.18*u)+')');g.fillStyle=pg;g.fillRect(-22,-90,44,90); // pilar de luz
  for(let i=0;i<9;i++){const ph=(t*.55+i/9)%1,x=Math.sin(i*2.4+t)*30,y=-ph*70;g.fillStyle='rgba(170,255,190,'+(u*Math.sin(ph*Math.PI)*.85)+')';g.beginPath();g.arc(x,y,1.7,0,7);g.fill();}g.restore();}
 g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(2,1,22*k*(p.z>0?.7:1),4.6*k,0,0,7);g.fill();
 g.translate(0,-p.z);g.scale(p.face*k,k);GA.cuerpo(g,{st:p.st,t,mov:p.mov,parp:p.parp,et:p.et});g.restore();
 for(const h of GA.hall){const u=h.t/1.2;g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,230,140,'+(1-u)*.8+')';for(let i=0;i<6;i++){const a=i*1.047+u*2,r=8+u*22;g.beginPath();g.arc(h.x+Math.cos(a)*r,h.y-14+Math.sin(a)*r*.6,2,0,7);g.fill();}g.restore();}};
// vista para la tienda (pasea, se sienta, se lame, se estira, olfatea y usa el aura en bucle)
GA.prev=function(g,x,y,k,t){const c=t%12,st=c<3?'pasea':c<5?'sienta':c<6.8?'lame':c<8.4?'estira':c<9.6?'olfatea':'aura';g.save();g.translate(x,y);
 if(st==='aura'){g.save();g.scale(k/1.6,k/1.6);GA.runas(g,t,Math.min(1,(c-9.6)/.4));g.restore();}
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(2*k,1,22*k,4.6*k,0,0,7);g.fill();g.scale(k,k);
 GA.cuerpo(g,{st,t,mov:st==='pasea',parp:(t%3.7)<.14?1:0,et:c-6.8});g.restore();};
