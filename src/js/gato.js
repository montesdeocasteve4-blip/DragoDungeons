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
// Gato negro de suspenso, inspirado en "El gato negro" de Edgar Allan Poe (cuento de 1843, dominio público):
// gato grande, flaco y de pelo hirsuto, con una cicatriz sobre el ojo, oreja rota, mancha blanca en el pecho y un solo ojo verde
// que brilla (como los esqueletos). De perfil, mira a la derecha, pies en y=0. Contorno oscuro del mismo tono, luz fría arriba-izquierda.
GA.C={O:'#050407',B:'#17151d',L:'#363250',F:'#0c0a11',R:'#5d5f99',V:'#7dff8a',W:'#d9d6e6'};
// relleno de pelaje negro: degradado + luz de borde fría arriba-izquierda (clip + desplazar)
GA.pelaje=function(g,path,lw){const C=GA.C;g.save();g.beginPath();path();g.clip();g.fillStyle=C.R;g.fill();g.translate(.8,1);g.beginPath();path();
 const gr=g.createLinearGradient(-16,-34,16,-4);gr.addColorStop(0,C.L);gr.addColorStop(.45,C.B);gr.addColorStop(1,C.F);g.fillStyle=gr;g.fill();g.restore();
 g.strokeStyle=C.O;g.lineWidth=lw||1.7;g.lineJoin='round';g.beginPath();path();g.stroke();};
GA.pata=function(g,P,w,col){const C=GA.C;g.lineCap='round';g.lineJoin='round';for(const[c,lw]of[[C.O,w+2.4],[col,w]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)g.lineTo(P[i][0],P[i][1]);g.stroke();}
 const e=P[P.length-1];g.fillStyle=col;g.strokeStyle=C.O;g.lineWidth=1.2;g.beginPath();g.ellipse(e[0]+1.2,e[1]-.9,w*.8,w*.45,0,0,7);g.fill();g.stroke();
 g.strokeStyle=C.O;g.lineWidth=.5;g.beginPath();g.moveTo(e[0]+1.4,e[1]-1.2);g.lineTo(e[0]+1.6,e[1]-.2);g.stroke();};
// cola larga y fina con la punta en gancho y mechón
GA.cola=function(g,P,t){const C=GA.C;g.lineCap='round';g.lineJoin='round';const pt=()=>{g.moveTo(P[0],P[1]);g.bezierCurveTo(P[2],P[3],P[4],P[5],P[6],P[7]);g.quadraticCurveTo(P[8],P[9],P[10],P[11]);};
 for(const[c,lw]of[[C.O,5.4],[C.B,3.2]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();pt();g.stroke();}
 g.strokeStyle='rgba(93,95,153,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(P[0],P[1]-1.2);g.bezierCurveTo(P[2],P[3]-1.2,P[4],P[5]-1.2,P[6],P[7]-1.2);g.stroke();
 g.fillStyle=C.B;g.strokeStyle=C.O;g.lineWidth=1;const x=P[10],y=P[11],dx=P[10]-P[8],dy=P[11]-P[9],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l;g.beginPath();g.moveTo(x-uy*1.6,y+ux*1.6);
 g.lineTo(x+ux*2.6-uy*1.4,y+uy*2.6+ux*1.4);g.lineTo(x+ux*1.4,y+uy*1.4);g.lineTo(x+ux*3.2+uy*.8,y+uy*3.2-ux*.8);g.lineTo(x+uy*1.6,y-ux*1.6);g.closePath();g.fill();g.stroke();};
// mancha blanca del pecho (la del cuento), irregular
GA.mancha=function(g,x,y,s){const C=GA.C;g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=C.W;g.beginPath();g.moveTo(0,-4);g.lineTo(1.2,-2.6);g.lineTo(2.6,-3);g.lineTo(2,-1);g.lineTo(2.8,1.4);
 g.lineTo(1,1.2);g.lineTo(.6,4.2);g.lineTo(-.6,2);g.lineTo(-2.2,2.6);g.lineTo(-1.4,.2);g.lineTo(-2.4,-1.8);g.lineTo(-.8,-1.8);g.closePath();g.fill();
 g.fillStyle='rgba(120,115,150,.5)';g.beginPath();g.moveTo(.6,1);g.lineTo(.6,4.2);g.lineTo(-.6,2);g.lineTo(-2.2,2.6);g.lineTo(-1.4,.2);g.closePath();g.fill();g.restore();};
// cabeza de perfil: cráneo en cuña, oreja rota, un ojo con cicatriz, boca seria
GA.craneo=function(g){g.moveTo(-7,4.6);g.bezierCurveTo(-8.8,0,-8,-5.6,-3,-7.4);g.bezierCurveTo(1,-8.6,5.2,-7.2,7.6,-4.4);g.bezierCurveTo(9,-2.8,11,-1.8,12.8,-.6);
 g.quadraticCurveTo(14,.4,13.4,1.8);g.quadraticCurveTo(12.9,2.9,11.6,3.2);g.quadraticCurveTo(11.2,5,9.2,5.6);g.quadraticCurveTo(7,6.4,5.2,6);
 g.lineTo(3.8,8.2);g.lineTo(2.6,6.4);g.lineTo(.8,8.8);g.lineTo(-.4,6.6);g.lineTo(-2.6,8.4);g.lineTo(-3.2,6.2);g.lineTo(-5.6,7.4);g.closePath();};
GA.cabeza=function(g,hx,hy,rot,o){const C=GA.C,t=o.t,au=o.st==='aura',fu=au?1.6:1;
 const lam=o.st==='lame'&&Math.sin(t*6)>-.3,a=o.parp>0||lam?0:o.st==='olfatea'?.5:o.st==='sienta'?.75:1;
 g.save();g.translate(hx,hy);g.rotate(rot||0);g.scale(1.22,1.22);
 // oreja de atrás
 g.fillStyle=C.F;g.strokeStyle=C.O;g.lineWidth=1.4;g.lineJoin='round';g.beginPath();g.moveTo(3,-6.6);g.lineTo(6.2,-16.4);g.lineTo(8.4,-4.6);g.closePath();g.fill();g.stroke();
 GA.pelaje(g,()=>GA.craneo(g),1.6);
 g.save();g.beginPath();GA.craneo(g);g.clip();
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(2,7.6,8,2.6,0,0,7);g.fill(); // sombra de la mandíbula
 g.strokeStyle='rgba(93,95,153,.4)';g.lineWidth=.45;g.lineCap='round';for(const[x,y]of[[-5,2.6],[-3,3.6],[-1,4.2],[1.2,4.6]]){g.beginPath();g.moveTo(x,y);g.lineTo(x-.7,y+2.6);g.stroke();} // pelo de la mejilla
 g.fillStyle='rgba(3,2,6,.65)';g.beginPath();g.moveTo(1.4,-5.2);g.quadraticCurveTo(5.6,-5.6,9,-2.6);g.lineTo(8.6,-1.8);g.quadraticCurveTo(5.4,-3.8,1.8,-3.6);g.closePath();g.fill(); // ceja fruncida
 g.restore();
 // oreja de delante, alta, con un mordisco en el borde de atrás (oreja rota)
 g.fillStyle=C.B;g.strokeStyle=C.O;g.lineWidth=1.5;g.beginPath();g.moveTo(-5.8,-5);g.lineTo(-5.4,-11);g.lineTo(-3.6,-12.4);g.lineTo(-4.6,-14);g.lineTo(-3.2,-19);g.quadraticCurveTo(0,-12,2.6,-7.4);g.closePath();g.fill();g.stroke();
 g.fillStyle='#3a2438';g.beginPath();g.moveTo(-4.4,-6.2);g.lineTo(-4.1,-10.2);g.lineTo(-2.9,-11.4);g.lineTo(-3.4,-13.4);g.lineTo(-3,-16);g.quadraticCurveTo(-.6,-11,1,-7.4);g.closePath();g.fill();
 g.strokeStyle='rgba(93,95,153,.75)';g.lineWidth=.6;g.beginPath();g.moveTo(-5.9,-10.6);g.lineTo(-6.1,-6);g.stroke();
 // ojo: almendra estrecha y seria; brilla verde
 g.save();g.translate(5.6,-1.4);
 g.save();g.globalCompositeOperation='lighter';const R=(5+.6*Math.sin(t*1.3))*fu,hg=g.createRadialGradient(0,0,0,0,0,R);hg.addColorStop(0,'rgba(125,255,138,'+(.42*Math.max(a,.35)*fu)+')');hg.addColorStop(1,'rgba(125,255,138,0)');g.fillStyle=hg;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.restore();
 const tp=-.4-1.7*a,ojo=()=>{g.beginPath();g.moveTo(-2.6,-.2);g.quadraticCurveTo(-.6,tp-.4,2.8,tp+.9);g.quadraticCurveTo(3.4,.2,2.9,.9);g.quadraticCurveTo(0,2.1,-2.6,-.2);g.closePath();};
 if(a>.08){g.fillStyle='#021006';ojo();g.fill();g.save();ojo();g.clip();
  const ig=g.createRadialGradient(.6,.3,.1,.6,.3,2.4);ig.addColorStop(0,au?'#ffffff':'#e6ffd2');ig.addColorStop(.4,'#a8ff8c');ig.addColorStop(.8,C.V);ig.addColorStop(1,'#0f7a30');g.fillStyle=ig;g.beginPath();g.arc(.6,.3,2.3,0,7);g.fill();
  g.fillStyle=au?'rgba(2,20,8,.3)':'#010804';const pw=.3+.05*Math.sin(t*.8);g.beginPath();g.moveTo(.9,-2.4);g.quadraticCurveTo(.9+pw*1.8,.3,.9,2.6);g.quadraticCurveTo(.9-pw*1.8,.3,.9,-2.4);g.fill();
  const sg=g.createLinearGradient(0,tp-.4,0,tp+1.4);sg.addColorStop(0,'rgba(1,6,3,.9)');sg.addColorStop(1,'rgba(1,6,3,0)');g.fillStyle=sg;g.fillRect(-3,tp-1,7,2.6);
  g.fillStyle='#fff';g.beginPath();g.arc(-.2,-.1,.42,0,7);g.fill();g.restore();
  g.strokeStyle=C.O;g.lineWidth=1;g.lineCap='round';g.beginPath();g.moveTo(-3.2,.2);g.lineTo(-2.6,-.2);g.quadraticCurveTo(-.6,tp-.4,2.8,tp+.9);g.stroke();}
 else{g.strokeStyle=C.O;g.lineWidth=1;g.lineCap='round';g.beginPath();g.moveTo(-3,-.2);g.quadraticCurveTo(0,1.2,3,.6);g.stroke();
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(125,255,138,.4)';g.lineWidth=.45;g.beginPath();g.moveTo(-2.4,.2);g.quadraticCurveTo(0,1.4,2.6,.9);g.stroke();g.restore();}
 g.restore();
 // cicatriz vieja: un solo zarpazo que cruza el ojo (arriba y abajo), con dos puntadas
 g.strokeStyle='#7a6a86';g.lineWidth=.6;g.lineCap='round';g.beginPath();g.moveTo(3.6,-6.6);g.lineTo(4.9,-4);g.moveTo(6.3,.4);g.lineTo(7.4,3.4);g.stroke();
 g.lineWidth=.35;g.beginPath();g.moveTo(3.7,-5.4);g.lineTo(4.6,-5.8);g.moveTo(6.6,1.6);g.lineTo(7.5,1.2);g.stroke();
 // nariz, boca hacia abajo (seria), bigotes caídos
 g.fillStyle='#231a27';g.strokeStyle=C.O;g.lineWidth=.6;g.beginPath();g.moveTo(12.4,-.2);g.quadraticCurveTo(14,.1,13.6,1.2);g.quadraticCurveTo(13,2,12.2,1.3);g.closePath();g.fill();g.stroke();
 g.strokeStyle=C.O;g.lineWidth=.7;g.beginPath();g.moveTo(12.8,1.8);g.lineTo(12.6,2.8);g.quadraticCurveTo(11.6,3.2,10.2,3.9);g.stroke();
 const bw=Math.sin(t*1.5)*.4;g.strokeStyle='rgba(215,215,235,.55)';g.lineWidth=.38;for(const[d,l]of[[-1,8],[0,9.4],[1,7.6]]){g.beginPath();g.moveTo(11,2.4+d*.5);g.quadraticCurveTo(15,2.6+d,10.6+l,4.4+d*2.2+bw);g.stroke();}
 g.restore();};
// pelo hirsuto: borde en picos (pecho y barriga)
GA.picos=function(g,P){for(const[x,y]of P)g.lineTo(x,y);};
GA.cuerpo=function(g,o){const C=GA.C,st=o.st,t=o.t,mv=o.mov,ph=t*9;g.lineJoin='round';
 if(st==='sienta'||st==='lame'||st==='aura'){ // sentado, erguido; cola caída en el suelo con el gancho al final
  const sw=Math.sin(t*1.2)*1.4;
  GA.cola(g,[-12,-2,-20,0,-26,1,-30,-2,-33,-6,-31,-9+sw],t);
  GA.pata(g,[[1,-18],[2,0]],3.2,C.F);
  GA.pelaje(g,()=>{g.moveTo(-12,0);g.bezierCurveTo(-17,-10,-13,-25,-3,-31);g.lineTo(5,-32);g.quadraticCurveTo(9.4,-28,10,-22);
   GA.picos(g,[[8.4,-20.4],[10.4,-18.6],[8.8,-16.8],[10.2,-14.6],[8.6,-13]]);g.bezierCurveTo(9.4,-8,9,-3,8,0);g.closePath();});
  g.save();g.beginPath();g.rect(-20,-40,40,40);g.clip();GA.mancha(g,7.2,-19,1);g.restore();
  GA.pelaje(g,()=>{g.ellipse(-6,-7.5,7.6,7.2,-.2,0,7);},1.5); // muslo
  if(st==='lame'){const u=Math.sin(t*6)*.5+.5;GA.pata(g,[[6,-17],[10,-23],[11.4,-29+u]],3.4,C.B);}else GA.pata(g,[[6,-17],[6.6,0]],3.4,C.B);
  // pelo erizado del cuello
  g.fillStyle=C.B;g.strokeStyle=C.O;g.lineWidth=1.2;g.beginPath();g.moveTo(-3,-30);g.lineTo(-4.4,-33.6);g.lineTo(-1.6,-32.8);g.lineTo(-1.8,-36);g.lineTo(1.2,-33.4);g.lineTo(4,-33);g.closePath();g.fill();g.stroke();
  GA.cabeza(g,5,-40,st==='lame'?.45+Math.sin(t*6)*.06:st==='aura'?-.12:Math.sin(t*.7)*.04,o);
  return;}
 const sal=st==='salta',olf=st==='olfatea',est=st==='estira',u=est?Math.min(1,o.et/.5)*Math.min(1,Math.max(0,(1.6-o.et)/.5)):0;
 const a1=mv?Math.sin(ph)*5.5:0,a2=-a1,bob=mv?-Math.abs(Math.cos(ph))*1.1:0;
 g.save();g.translate(0,bob);if(sal)g.rotate(-.12);
 const sw=Math.sin(t*(olf?4:1.6))*2;
 // cola baja, en curva, con el gancho arriba
 GA.cola(g,sal?[-20,-20,-28,-21,-34,-20,-40,-21,-44,-22,-46,-25]:est?[-20,-21,-25,-30,-22,-38,-17,-42,-14,-44,-12,-41]:[-20,-19,-29,-17,-33,-8+sw,-31,-3,-29,2,-26,0],t);
 // patas lejanas
 if(sal){GA.pata(g,[[-14,-15],[-23,-11],[-31,-9]],3.4,C.F);GA.pata(g,[[11,-16],[19,-13],[26,-11]],3.4,C.F);}
 else if(est){GA.pata(g,[[-14,-15],[-19,-7],[-16,0]],4,C.F);GA.pata(g,[[12,-13+u*4],[21,-3],[27,0]],3.4,C.F);}
 else{GA.pata(g,[[-14,-15],[-19+a2*.4,-7],[-15+a2,0]],4,C.F);GA.pata(g,[[11,-15],[12+a2*.3,-7],[11+a2,0]],3.4,C.F);}
 g.save();if(est){g.translate(-14,-12);g.rotate(.28*u);g.translate(14,12);}
 // torso flaco: lomo arqueado (más alto en la cadera), pecho hondo con pelo hirsuto, barriga metida
 GA.pelaje(g,()=>{g.moveTo(-21.6,-18);g.bezierCurveTo(-18.6,-26,-10,-27.6,-3,-25.6);g.bezierCurveTo(3,-24.4,9,-25,13,-26);g.quadraticCurveTo(19.6,-25,19.6,-18.6);
  GA.picos(g,[[18.2,-16.8],[19.6,-14.8],[17.4,-13.8],[18,-11.4],[15,-11.6],[13.4,-9.6]]);g.bezierCurveTo(9,-10.8,4,-12.4,-2,-11.6);
  GA.picos(g,[[-3.4,-9.8],[-5,-11.2],[-6.8,-9.4],[-8.4,-10.6]]);g.bezierCurveTo(-13,-9,-18.6,-9.6,-22,-13.6);g.closePath();});
 g.save();g.beginPath();g.rect(10,-26,12,16);g.clip();GA.mancha(g,16.4,-17,.9);g.restore();
 GA.pelaje(g,()=>{g.ellipse(-14,-15.4,7.3,6.7,.25,0,7);},1.5); // anca
 // espinazo marcado
 g.strokeStyle='rgba(93,95,153,.35)';g.lineWidth=.5;for(let i=0;i<4;i++){const x=-8+i*4;g.beginPath();g.moveTo(x,-24.2+Math.abs(x+3)*.04);g.lineTo(x+1,-22.8);g.stroke();}
 // patas cercanas
 if(sal){GA.pata(g,[[-12,-13],[-21,-9],[-29,-6]],4.5,C.B);GA.pata(g,[[14,-15],[22,-11],[30,-9]],3.8,C.B);}
 else if(est){GA.pata(g,[[-12,-13],[-16,-6],[-12,0]],4.5,C.B);GA.pata(g,[[15,-13+u*4],[24,-3],[31,0]],3.8,C.B);}
 else{GA.pata(g,[[-12,-13],[-17+a1*.4,-6],[-13+a1,0]],4.5,C.B);GA.pata(g,[[15,-15],[15.6+a1*.3,-7],[15+a1,0]],3.8,C.B);}
 // cuello con pelo erizado y cabeza
 const hx=olf?25:est?26:21,hy=olf?-18+Math.sin(t*14)*.5:est?-19:-33;
 for(const[c,lw]of[[C.O,10.4],[C.B,8.2]]){g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.beginPath();g.moveTo(12,-21);g.lineTo(hx-3,hy+3);g.stroke();}
 const nx=(12+hx-3)/2,ny=(-21+hy+3)/2;g.fillStyle=C.B;g.strokeStyle=C.O;g.lineWidth=1.1;g.beginPath();g.moveTo(nx-4,ny-1);g.lineTo(nx-6.4,ny-3.4);g.lineTo(nx-3.4,ny-3.2);g.lineTo(nx-4,ny-6);g.lineTo(nx-1,ny-3.6);g.closePath();g.fill();g.stroke();
 GA.cabeza(g,hx,hy,olf?.5:est?.3:sal?-.15:0,o);
 g.restore();g.restore();};
// AURA: sombra que se extiende por el suelo y niebla verde que sube
GA.niebla=function(g,t,a){g.save();g.scale(1,.4);
 g.fillStyle='rgba(0,0,0,'+(.45*a)+')';g.beginPath();for(let i=0;i<=24;i++){const an=i/24*6.283,r=40+Math.sin(an*5+t*2)*4+Math.sin(an*3-t*1.3)*3;g.lineTo(Math.cos(an)*r,Math.sin(an)*r);}g.closePath();g.fill();
 g.globalCompositeOperation='lighter';g.strokeStyle='rgba(125,255,138,'+(.45*a)+')';g.lineWidth=1.6;g.beginPath();for(let i=0;i<=24;i++){const an=i/24*6.283,r=40+Math.sin(an*5+t*2)*4+Math.sin(an*3-t*1.3)*3;g.lineTo(Math.cos(an)*r,Math.sin(an)*r);}g.closePath();g.stroke();g.restore();
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const ph=(t*.35+i/10)%1,x=Math.sin(i*2.7)*30+Math.sin(t+i)*3,y=-ph*60,r=4+ph*7;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(125,255,138,'+(a*.22*Math.sin(ph*Math.PI))+')');gr.addColorStop(1,'rgba(125,255,138,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();}g.restore();};
GA.dibujar=function(g){const p=GA.p;if(!p)return;const k=1.05,t=p.t;
 g.save();g.translate(p.x,p.y);
 if(p.st==='aura')GA.niebla(g,t,Math.min(1,p.et/.4)*Math.min(1,(C.gato.aura.dur-p.et)/.4));
 g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(2,1,22*k*(p.z>0?.7:1),4.6*k,0,0,7);g.fill();
 g.translate(0,-p.z);g.scale(p.face*k,k);GA.cuerpo(g,{st:p.st,t,mov:p.mov,parp:p.parp,et:p.et});g.restore();
 for(const h of GA.hall){const u=h.t/1.2;g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,230,140,'+(1-u)*.8+')';for(let i=0;i<6;i++){const a=i*1.047+u*2,r=8+u*22;g.beginPath();g.arc(h.x+Math.cos(a)*r,h.y-14+Math.sin(a)*r*.6,2,0,7);g.fill();}g.restore();}};
// vista para la tienda (pasea, se sienta, se lame, se estira, olfatea y usa el aura en bucle)
GA.prev=function(g,x,y,k,t){const c=t%12,st=c<3?'pasea':c<5?'sienta':c<6.8?'lame':c<8.4?'estira':c<9.6?'olfatea':'aura';g.save();g.translate(x,y);
 if(st==='aura'){g.save();g.scale(k/1.6,k/1.6);GA.niebla(g,t,Math.min(1,(c-9.6)/.4));g.restore();}
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(2*k,1,22*k,4.6*k,0,0,7);g.fill();g.scale(k,k);
 GA.cuerpo(g,{st,t,mov:st==='pasea',parp:(t%3.7)<.14?1:0,et:c-6.8});g.restore();};
