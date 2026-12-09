// EL ÁRBOL DIVINO (cuarto lateral como el ritual, máx 1; se compra/mueve en el panel SALAS).
// - Da UNA fruta cada mucho tiempo (C.arb.interv; no se acumulan: con una lista el reloj se detiene). Al acercarte la comes: +10-20 de VIDA MÁXIMA permanente (al azar).
// - Cura una cantidad FIJA por segundo (C.arb.regen, plana, no %) a ti y a tus esbirros dentro de su sala: con más vida máxima se vuelve irrelevante.
// - Mejorable con oro (C.arb.mej): crecimiento (fruta antes), frutos jugosos (más vida), savia curativa (más cura/s) y aliento (comer = curación total).
// - Al construirlo regala una fruta de prueba. Estado guardado en C.estado.arb {r,s,n comidas,c,j,h,a mejoras,p progreso s,f fruta lista (valor),b vida máx ganada,g regalo}.
const ARB={abierto:false,fx:[],cT:0,dsT:3,btn:{x:8,y:186,w:112,h:44},k:1.1};
ARB.q=()=>C.modo==='normal'&&!DG.activo()?C.estado.arb:null;
ARB.intervalo=q=>C.arb.interv*Math.pow(C.arb.crecF,q.c);
ARB.rango=(q,j)=>{j=j===undefined?q.j:j;return[C.arb.min+C.arb.jugoSube*j,C.arb.max+C.arb.jugoSube*j];};
ARB.cura=(q,h)=>C.arb.regen+C.arb.saviaSube*(h===undefined?q.h:h);
ARB.sorteo=q=>{const[a,b]=ARB.rango(q);return a+Math.floor(Math.random()*(b-a+1));};
ARB.vmax=()=>C.dragon.vida+(C.estado.arb?C.estado.arb.b:0); // vida máxima del dragón con las frutas
ARB.lista=()=>{const q=C.estado.arb;return !!q&&q.f>0;};
ARB.mmss=s=>{s=Math.max(0,Math.ceil(s));const m=Math.floor(s/60);return m>=60?Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min':m+':'+String(s%60).padStart(2,'0');};
ARB.nv=(q,id)=>({crec:q.c,jugo:q.j,savia:q.h,alien:q.a})[id]|0;
ARB.setNv=(q,id,v)=>{({crec:()=>q.c=v,jugo:()=>q.j=v,savia:()=>q.h=v,alien:()=>q.a=v})[id]();};
ARB.pos=q=>{const g=C.calGeo(q);return{x:(g.x0+g.x1)/2,y:g.y0+(g.y1-g.y0)*.64};}; // base del tronco
ARB.dentro=(q,e)=>{const g=C.calGeo(q);return e.x>g.x0&&e.x<g.x1&&e.y>g.y0&&e.y<g.y1;};
ARB.frutaXY=q=>{const p=ARB.pos(q);return{x:p.x+26*ARB.k,y:p.y-98*ARB.k};};

// ===== lógica =====
ARB.tick=function(dt){ARB.descubre(dt);const q=ARB.q();ARB.fx.forEach(f=>f.t+=dt);ARB.fx=ARB.fx.filter(f=>f.t<1.3);if(!q)return;dt=Math.min(dt,.1);
 if(q.f<=0){q.p+=dt;if(q.p>=ARB.intervalo(q)){q.p=0;q.f=ARB.sorteo(q);aviso={txt:'¡El Árbol Divino dio una fruta!',t:3};S.sala&&S.sala();C.guardar();}}
 if(!dr||dr.esb||dr.espec)return;
 const P=ARB.pos(q),den=ARB.dentro(q,dr);
 if(den){const dx=dr.x-P.x,dy=(dr.y-P.y)*1.6,l=Math.hypot(dx,dy);if(l<30){const f=30/(l||1),ux=l?dx*f:30;dr.x=P.x+ux;dr.y=P.y+(l?dy*f:0)/1.6;}} // el tronco no se atraviesa
 if(den&&q.f>0&&Math.hypot(dr.x-P.x,(dr.y-P.y)*1.2)<ARB.rEat)ARB.comer(q);
 const hp=ARB.cura(q)*dt;let curo=false;ARB.cT+=dt;
 if(den&&dr.vida>0&&dr.vida<dr.vidaMax){dr.vida=Math.min(dr.vidaMax,dr.vida+hp);curo=true;}
 for(const e of es)if(!e.muerto&&!e.ctl&&e.vida>0&&e.vida<e.vidaMax&&ARB.dentro(q,e)){e.vida=Math.min(e.vidaMax,e.vida+hp);curo=true;}
 if(curo&&ARB.cT>=1){ARB.cT=0;txs.push({x:den?dr.x:P.x,y:(den?dr.y:P.y)-70,t:0,txt:'+'+ARB.cura(q),vida:1});}};
ARB.rEat=62;
ARB.comer=function(q){const v=q.f;q.f=0;q.p=0;q.b+=v;q.n++;q.g=0;dr.vidaMax=ARB.vmax();dr.vida=q.a?dr.vidaMax:Math.min(dr.vidaMax,dr.vida+v);
 ARB.fx.push({t:0,x:dr.x,y:dr.y});txs.push({x:dr.x,y:dr.y-86,t:0,txt:'+'+v+' vida máx',vida:1});
 aviso={txt:'¡Fruta divina! Vida máxima +'+v+' → '+Math.round(dr.vidaMax),t:3.4};S.pocion&&S.pocion();S.moneda&&S.moneda();C.guardar();};
ARB.mejorar=function(id){const q=C.estado.arb,M=C.arb.mej[id];if(!q)return;const lv=ARB.nv(q,id);
 if(lv>=M.max){aviso={txt:M.n+': ya está al máximo',t:1.6};return;}
 const c=M.costo[lv];if(C.estado.oro<c){aviso={txt:'Te falta oro: '+(c-C.estado.oro),t:1.6};return;}
 C.estado.oro-=c;ARB.setNv(q,id,lv+1);S.sala&&S.sala();C.guardar();aviso={txt:M.n+' nivel '+(lv+1),t:2};};
// Descubrimiento: avisa una sola vez cuando ya te alcanza para construir cada sala (y marca el Menú con !). "vs" = ya viste esa sala en el panel.
ARB.nuevas=()=>C.salasExtra.some(o=>{const c=o.costo();return c!==null&&C.estado.oro>=c&&!((MN.d().vs||{})[o.id]);});
ARB.descubre=function(dt){if(C.modo!=='normal'||DG.activo()||est!=='jugando')return;ARB.dsT-=dt;if(ARB.dsT>0)return;ARB.dsT=6;const E=C.estado,m=MN.d();m.a=m.a||{};
 for(const o of C.salasExtra){const c=o.costo();if(c!==null&&E.oro>=c&&!m.a[o.id]){m.a[o.id]=1;C.guardarGem();aviso={txt:'¡Ya puedes construir: '+o.n+'! Menú › Salas',t:4.2};S.sala&&S.sala();return;}}};
{const _c=CA.cerrar;CA.cerrar=function(){const m=MN.d();m.vs=m.vs||{};for(const o of C.salasExtra)m.vs[o.id]=1;C.guardarGem();return _c.apply(this,arguments);};}
// Ausente (pestaña oculta o juego cerrado): el reloj de la fruta sigue corriendo (máx. una fruta).
{const _o=RI.offline;RI.offline=function(){const ts=C.estado.ts;_o.apply(this,arguments);ARB.offline(ts);};}
ARB.offline=function(ts){const q=C.estado.arb;if(C.modo!=='normal'||!q||!ts||q.f>0)return;const s=Math.min(Math.max(0,(Date.now()-ts)/1000),86400);if(s<2)return;
 q.p+=s;if(q.p>=ARB.intervalo(q)){q.p=0;q.f=ARB.sorteo(q);aviso={txt:'Mientras no estabas, el Árbol Divino dio una fruta',t:4};}C.guardar();};

// ===== HUD dentro del cuarto =====
ARB.hud=function(g){const q=ARB.q();if(!q||!dr||dr.esb||!ARB.dentro(q,dr))return;
 btn(g,ARB.btn,{txt:'ÁRBOL',sub:q.f>0?'¡FRUTA LISTA!':'fruta en '+ARB.mmss(ARB.intervalo(q)-q.p),col:['#3fbf8a','#1f7a5c','#0a3a2c']});
 fx(g,'Curando +'+ARB.cura(q)+' vida / s',8,248,'#8ff5c8',11,'left');};
ARB.toque=p=>{if(est!=='jugando')return false;const q=ARB.q();if(!q||!dr||dr.esb||!ARB.dentro(q,dr))return false;if(dentro(p,ARB.btn)){ARB.abrir();return true;}return false;};

// ===== dibujo del árbol (sirve para el mundo, el panel y los iconos) =====
ARB.ico=(g,x,y,k,col)=>{g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle=col||'#d8fff0';g.fillStyle=g.strokeStyle;g.lineWidth=2.2;g.lineCap='round';
 g.beginPath();g.moveTo(0,11);g.lineTo(0,-1);g.moveTo(0,5);g.lineTo(-5,0);g.moveTo(0,3);g.lineTo(5,-2);g.stroke();
 for(const[cx,cy,r]of[[-5,-6,5.5],[5,-6,5.5],[0,-10,6]]){g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();}g.beginPath();g.arc(6,-3,2,0,7);g.fill();g.restore();};
ARB.arbol=function(g,x,y,k,t,fr){ // x,y = base del tronco. fr = valor de la fruta lista (0 = ninguna)
 const sw=Math.sin(t*1.1)*2,pul=.75+.25*Math.sin(t*2.4);
 g.save();g.translate(x,y);g.scale(k,k);
 g.save();g.globalCompositeOperation='lighter';let gr=g.createRadialGradient(0,-70,8,0,-70,130);gr.addColorStop(0,'rgba(110,255,205,'+(.2+.06*pul)+')');gr.addColorStop(1,'rgba(110,255,205,0)');g.fillStyle=gr;g.beginPath();g.arc(0,-70,130,0,7);g.fill();g.restore();
 g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(0,5,58,14,0,0,7);g.fill();
 g.lineJoin='round';g.lineCap='round';
 // raíces
 g.fillStyle='#6b4573';g.strokeStyle='#2b1631';g.lineWidth=2;
 for(const[a,b]of[[-1,1],[-.55,1.15],[.55,1.15],[1,1]]){g.beginPath();g.moveTo(a*8,-14);g.bezierCurveTo(a*20,-6,a*34,-2,a*50,4+b*2);g.bezierCurveTo(a*36,8,a*20,6,a*6,2);g.closePath();g.fill();g.stroke();}
 // tronco retorcido
 gr=g.createLinearGradient(-20,0,20,0);gr.addColorStop(0,'#53325c');gr.addColorStop(.45,'#7c5586');gr.addColorStop(1,'#46284f');g.fillStyle=gr;
 g.beginPath();g.moveTo(-18,2);g.bezierCurveTo(-12,-24,-24,-46,-13,-84);g.lineTo(13,-84);g.bezierCurveTo(24,-46,12,-24,18,2);g.closePath();g.fill();g.stroke();
 g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(120,255,215,'+(.35+.35*pul)+')';g.lineWidth=2;g.beginPath();g.moveTo(-3,-6);g.bezierCurveTo(-8,-26,2,-44,-3,-62);g.moveTo(5,-10);g.bezierCurveTo(9,-30,0,-48,6,-70);g.stroke();g.restore(); // vetas de energía
 g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(-8,-44,3,22,.1,0,7);g.fill();
 g.strokeStyle='#2b1631';g.lineWidth=7;g.beginPath();g.moveTo(-8,-76);g.bezierCurveTo(-30,-86,-46,-92,-58,-112);g.moveTo(8,-76);g.bezierCurveTo(30,-86,46,-94,60,-116);g.stroke();
 g.strokeStyle='#6b4573';g.lineWidth=4;g.beginPath();g.moveTo(-8,-76);g.bezierCurveTo(-30,-86,-46,-92,-58,-112);g.moveTo(8,-76);g.bezierCurveTo(30,-86,46,-94,60,-116);g.stroke();
 // copa en capas (fondo oscuro → frente claro)
 const cap=[[-56,-118,34,'#1c6b55'],[56,-120,34,'#1c6b55'],[0,-150,44,'#1c6b55'],[-34,-96,30,'#238a69'],[36,-98,30,'#238a69'],[-26,-140,36,'#2aa67c'],[28,-140,36,'#2aa67c'],[0,-112,38,'#33bf8e'],[-14,-162,28,'#46d9a2'],[22,-164,24,'#46d9a2']];
 for(const[cx,cy,r,c]of cap){const o=Math.sin(t*1.1+cx*.05)*1.6+sw*.4;g.fillStyle=c;g.strokeStyle='#0f4a3a';g.lineWidth=2.2;g.beginPath();g.arc(cx+o,cy,r,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.ellipse(cx+o-r*.3,cy-r*.4,r*.45,r*.22,-.5,0,7);g.fill();}
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=i*2.1+t*.5,rr=30+(i*17%40),px=Math.cos(a)*rr*1.3,py=-130+Math.sin(a*1.3)*rr*.7;g.fillStyle='rgba(170,255,225,'+(.35+.3*Math.sin(t*3+i))+')';g.beginPath();g.arc(px,py,2.1,0,7);g.fill();}g.restore(); // luciérnagas en la copa
 // fruta (o brote)
 const fx0=26+sw,fy0=-98+Math.sin(t*1.8)*1.5;
 if(fr){g.save();g.globalCompositeOperation='lighter';gr=g.createRadialGradient(fx0,fy0,2,fx0,fy0,34+6*pul);gr.addColorStop(0,'rgba(255,220,110,.75)');gr.addColorStop(1,'rgba(255,150,80,0)');g.fillStyle=gr;g.beginPath();g.arc(fx0,fy0,40,0,7);g.fill();g.restore();
  g.strokeStyle='#0f4a3a';g.lineWidth=2;g.fillStyle='#46d9a2';g.beginPath();g.ellipse(fx0+7,fy0-13,7,3.6,-.6,0,7);g.fill();g.stroke();
  gr=g.createRadialGradient(fx0-3,fy0-3,1,fx0,fy0,13);gr.addColorStop(0,'#fff6c0');gr.addColorStop(.5,'#ffc94a');gr.addColorStop(1,'#e8702a');g.fillStyle=gr;g.strokeStyle='#7a3a10';g.lineWidth=2;g.beginPath();g.arc(fx0,fy0,12,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(fx0-4,fy0-5,3.4,2,-.6,0,7);g.fill();
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=t*2+i*1.57,r=18+4*Math.sin(t*4+i);g.fillStyle='rgba(255,240,170,.8)';g.beginPath();g.arc(fx0+Math.cos(a)*r,fy0+Math.sin(a)*r,1.8,0,7);g.fill();}g.restore();}
 else{g.fillStyle='#8ff0c8';g.strokeStyle='#0f4a3a';g.lineWidth=1.6;g.beginPath();g.ellipse(fx0,fy0,4.2,5.6,0,0,7);g.fill();g.stroke();}
 g.restore();};

// ===== mundo (dinámico) =====
ARB.dibujar=function(g,t){const q=ARB.q();if(!q)return;const o=C.calGeo(q),vw=C.W/C.zoom,vh=C.H/C.zoom;
 if(o.x1+30<cam.x||o.x0-30>cam.x+vw||o.y1+30<cam.y||o.y0-30>cam.y+vh)return;
 const P=ARB.pos(q),cx=(o.x0+o.x1)/2,pul=.7+.3*Math.sin(t*2.4);
 g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(P.x,P.y+6,4,P.x,P.y+6,84);gr.addColorStop(0,'rgba(110,255,205,'+(.3*pul)+')');gr.addColorStop(1,'rgba(110,255,205,0)');g.fillStyle=gr;g.beginPath();g.ellipse(P.x,P.y+6,84,40,0,0,7);g.fill();g.restore(); // luz de la sala (curación)
 ARB.arbol(g,P.x,P.y,ARB.k,t,q.f);
 for(const f of ARB.fx){const u=f.t/1.3;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,226,120,'+(1-u)+')';g.lineWidth=4*(1-u)+1;g.beginPath();g.ellipse(f.x,f.y+6,10+70*u,5+32*u,0,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*.785+u*2;g.fillStyle='rgba(255,236,150,'+(1-u)+')';g.beginPath();g.arc(f.x+Math.cos(a)*(14+50*u),f.y-6-u*50+Math.sin(a)*10,2.4*(1-u)+.6,0,7);g.fill();}g.restore();}
 fx(g,'EL ÁRBOL DIVINO',cx,o.y0+34,'#d8fff0',12,'center','rgba(5,40,30,.9)',FT2);
 if(q.f>0)fx(g,'¡FRUTA LISTA! Acércate al árbol',cx,o.y0+50,'#ffe27a',10,'center','rgba(60,30,0,.9)');
 else fx(g,'Próxima fruta en '+ARB.mmss(ARB.intervalo(q)-q.p),cx,o.y0+50,'#bff5e0',10,'center','rgba(5,40,30,.9)');
 fx(g,'Cura +'+ARB.cura(q)+' vida por segundo',cx,o.y1-18,'#8ff5c8',9,'center','rgba(5,40,30,.9)');};

// ===== decoración (estática, se dibuja en el mapa prerenderizado: D.mapa llama a D.arbolDeco) =====
D.arbolDeco=function(g,c){const q=C.calGeo(c),R=rng(91+c.r*3+c.s),P=ARB.pos(c),w=q.x1-q.x0,dir=q.L?1:-1,wx=q.L?q.x1:q.x0,yc=(q.gy0+q.gy1)/2;
 // césped místico alrededor del árbol
 g.save();g.beginPath();g.rect(q.x0,q.y0,w,q.y1-q.y0);g.clip();
 let gr=g.createRadialGradient(P.x,P.y,10,P.x,P.y,150);gr.addColorStop(0,'#3c8a5e');gr.addColorStop(.7,'#2c6a4c');gr.addColorStop(1,'rgba(36,86,62,0)');g.fillStyle=gr;g.beginPath();g.ellipse(P.x,P.y,w*.58,150,0,0,7);g.fill();
 for(let i=0;i<150;i++){const a=R()*6.283,r=R()*130,x=P.x+Math.cos(a)*r*1.05,y=P.y+Math.sin(a)*r*.95;g.strokeStyle=R()<.5?'rgba(120,230,170,.55)':'rgba(30,90,60,.7)';g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*4,y-3-R()*5);g.stroke();}
 // camino de piedras desde el arco
 for(let i=0;i<5;i++){const x=wx+dir*(24+i*(Math.abs(P.x-wx)-40)/5),y=yc+(P.y-yc)*(i/5)+(R()-.5)*8;rr(g,x-9,y-6,18,12,5,'#8d958a','#3b4239',1.6);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-6,y-4,8,2);}
 // círculo rúnico bajo el árbol
 g.save();g.translate(P.x,P.y+6);g.scale(1,.46);g.strokeStyle='rgba(120,255,215,.55)';g.lineWidth=3;g.beginPath();g.arc(0,0,92,0,7);g.stroke();g.lineWidth=1.6;g.beginPath();g.arc(0,0,76,0,7);g.stroke();
 for(let i=0;i<12;i++){const a=i*Math.PI/6;g.save();g.rotate(a);g.translate(84,0);g.strokeStyle='rgba(150,255,225,.7)';g.lineWidth=2;g.beginPath();g.moveTo(-3,-5);g.lineTo(3,0);g.lineTo(-3,5);g.moveTo(3,-5);g.lineTo(3,5);g.stroke();g.restore();}g.restore();
 // setas luminosas y flores
 for(let i=0;i<9;i++){const side=R()<.5?-1:1,x=P.x+side*(70+R()*(w/2-86)),y=q.y0+60+R()*(q.y1-q.y0-110);if(Math.hypot(x-P.x,(y-P.y)*1.6)<50)continue;
  const hue=R()<.5?'#6fe8d0':'#d79bff';g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y+5,6,2.4,0,0,7);g.fill();g.fillStyle='#e8e0f0';g.fillRect(x-1.6,y-1,3.2,6);g.fillStyle=hue;g.strokeStyle='rgba(10,40,40,.8)';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y-2,6.5,4.6,0,Math.PI,0);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(x-2,y-4,1,0,7);g.arc(x+2,y-3,.8,0,7);g.fill();}
 for(let i=0;i<16;i++){const x=q.x0+20+R()*(w-40),y=q.y0+50+R()*(q.y1-q.y0-90);if(Math.hypot(x-P.x,(y-P.y)*1.6)<70)continue;g.fillStyle=['#ffd0e8','#fff0a0','#d0f0ff'][i%3];g.beginPath();g.arc(x,y,2.2,0,7);g.fill();g.fillStyle='#ffb040';g.beginPath();g.arc(x,y,.9,0,7);g.fill();}
 // enredaderas colgando del muro de arriba
 for(let i=0;i<9;i++){const x=q.x0+14+R()*(w-28),l=18+R()*34;g.strokeStyle='#2e7a4e';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(x,q.y0);g.bezierCurveTo(x+6,q.y0+l*.4,x-6,q.y0+l*.7,x+2,q.y0+l);g.stroke();g.fillStyle='#4cc488';for(let k=1;k<4;k++){g.beginPath();g.ellipse(x+(k%2?3:-3),q.y0+l*k/4,3.2,1.7,k,0,7);g.fill();}}
 g.restore();
 // cristales de luz en las esquinas del fondo
 for(const[x,y]of[[q.x0+22,q.y0+22],[q.x1-22,q.y0+22],[q.x0+22,q.y1-22],[q.x1-22,q.y1-22]]){g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x+2,y+12,12,4,0,0,7);g.fill();
  g.fillStyle='#5fe0d0';g.strokeStyle='#14584e';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y-18);g.lineTo(x+8,y-2);g.lineTo(x+4,y+10);g.lineTo(x-4,y+10);g.lineTo(x-8,y-2);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(x-1,y-15);g.lineTo(x+4,y-3);g.lineTo(x,y+2);g.closePath();g.fill();}};

// ===== comprar / mover (igual que el ritual) =====
function comprarArb(r,sd){const E=C.estado,c=C.arb.costoOro;if(E.arb)return;
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 if(E.oro<c){aviso={txt:'Te falta oro: '+(c-E.oro),t:1.6};return;}
 const antes=C.sala.x;E.oro-=c;E.arb={r,s:sd,n:0,c:0,j:0,h:0,a:0,p:0,f:0,b:0,g:1};E.arb.f=ARB.sorteo(E.arb);C.recalc();desplazar(0,C.sala.x-antes);
 S.sala();S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'¡Árbol Divino plantado! Tu primera fruta es un regalo: acércate a comerla',t:3.6};}
function moverArb(r,sd){const E=C.estado,q=E.arb;if(!q||(q.r===r&&q.s===sd))return;
 if(C.salaEn(r,sd)){aviso={txt:'Ese lado ya está ocupado',t:1.8};return;}
 const antes=C.sala.x;q.r=r;q.s=sd;C.recalc();desplazar(0,C.sala.x-antes);const s=C.sala;if(dr.x<s.x||dr.x>s.x+s.w){dr.x=s.x+s.w/2;}
 S.reja();MAPA=D.mapa(Q);C.guardar();aviso={txt:'Árbol Divino movido a la sala '+(E.salas-r),t:2};}

// ===== PANEL =====
ARB.abrir=()=>{ARB.abierto=true;};ARB.cerrar=()=>{ARB.abierto=false;C.guardar();};
ARB.ids=['crec','jugo','savia','alien'];
ARB.row=i=>({x:24,y:398+i*44,w:312,h:40});ARB.bBuy=i=>{const r=ARB.row(i);return{x:r.x+r.w-90,y:r.y+5,w:82,h:30};};
ARB.desc=(q,id)=>{const lv=ARB.nv(q,id),M=C.arb.mej[id],mx=lv>=M.max;
 if(id==='crec'){const a=ARB.mmss(ARB.intervalo(q));return'Fruta cada '+a+(mx?'':' → '+ARB.mmss(C.arb.interv*Math.pow(C.arb.crecF,q.c+1)));}
 if(id==='jugo'){const r=ARB.rango(q),r2=ARB.rango(q,q.j+1);return'Fruta de '+r[0]+'-'+r[1]+' vida máx'+(mx?'':' → '+r2[0]+'-'+r2[1]);}
 if(id==='savia')return'Cura '+ARB.cura(q)+' por segundo'+(mx?'':' → '+ARB.cura(q,q.h+1));
 return'Comer una fruta te cura por completo';};
ARB.tocar=function(x,y){const p={x,y},q=C.estado.arb;if(!q){ARB.cerrar();return;}
 if(dentro(p,CA.bCerrar)||x<10||x>350||y<30||y>630){ARB.cerrar();return;}
 ARB.ids.forEach((id,i)=>{if(dentro(p,ARB.bBuy(i)))ARB.mejorar(id);});};
ARB.panel=function(g,t){const q=C.estado.arb;if(!q){ARB.abierto=false;return;}
 g.fillStyle='rgba(10,8,14,.86)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'EL ÁRBOL DIVINO','Una fruta cada mucho tiempo · más vida máxima');
 // escena
 const s={x:24,y:92,w:312,h:118};piedra(g,s,10);g.save();g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,10);g.clip();
 let gr=g.createLinearGradient(0,s.y,0,s.y+s.h);gr.addColorStop(0,'#0e2a3a');gr.addColorStop(1,'#16463e');g.fillStyle=gr;g.fillRect(s.x,s.y,s.w,s.h);
 for(let i=0;i<22;i++){const sx=s.x+(i*53%300)+6,sy=s.y+6+(i*29%52);g.fillStyle='rgba(255,255,255,'+(.35+.35*Math.sin(t*2+i))+')';g.fillRect(sx,sy,1.6,1.6);}
 g.fillStyle='#1e6a4c';g.beginPath();g.ellipse(180,s.y+s.h-4,130,18,0,0,7);g.fill();
 ARB.arbol(g,180,s.y+s.h-10,.56,t,q.f);g.restore();g.strokeStyle='#241309';g.lineWidth=2;g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,10);g.stroke();
 // datos
 const c1={x:24,y:216,w:152,h:54},c2={x:184,y:216,w:152,h:54};UI.caja(g,c1,'verde');UI.caja(g,c2,'oro');
 fx(g,'VIDA MÁXIMA EXTRA',c1.x+c1.w/2,c1.y+16,'#2f6a34',9,'center','rgba(0,0,0,0)',FT2);fx(g,'+'+q.b,c1.x+c1.w/2,c1.y+42,'#fff',20,'center','rgba(20,60,24,.95)',FT2);
 fx(g,'CURACIÓN EN SU SALA',c2.x+c2.w/2,c2.y+16,'#8f640c',9,'center','rgba(0,0,0,0)',FT2);fx(g,'+'+ARB.cura(q)+' / s',c2.x+c2.w/2,c2.y+42,'#fff',20,'center','rgba(90,50,4,.95)',FT2);
 // fruta
 const sb={x:24,y:276,w:312,h:38};
 if(q.f>0){UI.caja(g,sb,'oro');fx(g,(q.g?'¡FRUTA DE REGALO! ':'¡FRUTA LISTA! ')+'+'+q.f+' vida máxima',180,sb.y+16,'#5a3204',11,'center','rgba(0,0,0,0)',FT2);fx(g,'Ve a su sala y acércate al árbol para comerla',180,sb.y+30,'#7a4a0a',9,'center','rgba(0,0,0,0)');}
 else{UI.caja(g,sb,'clara');const iv=ARB.intervalo(q);fx(g,'PRÓXIMA FRUTA EN '+ARB.mmss(iv-q.p),180,sb.y+15,'#4a2c14',10,'center','rgba(0,0,0,0)',FT2);UI.barra(g,44,sb.y+22,272,8,q.p/iv,'#5fe0b0','#2a2430');}
 UI.ayuda(g,320,[['FRUTA','Sale sola; acércate al árbol para comerla.'],['CURACIÓN','Número fijo: con más vida máxima pesa menos.']],'¿CÓMO FUNCIONA?',92);
 UI.titulo(g,24,392,'MEJORAS DEL ÁRBOL',null,true,'se pagan con oro');
 ARB.ids.forEach((id,i)=>{const r=ARB.row(i),M=C.arb.mej[id],lv=ARB.nv(q,id),mx=lv>=M.max,c=mx?0:M.costo[lv],ok=!mx&&C.estado.oro>=c;
  UI.caja(g,r,'clara');g.beginPath();g.arc(r.x+20,r.y+20,14,0,7);g.fillStyle='#1d4a3e';g.fill();g.strokeStyle='#5fe0b0';g.lineWidth=1.6;g.stroke();
  const ic={crec:()=>{g.strokeStyle='#d8fff0';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(r.x+20,r.y+27);g.lineTo(r.x+20,r.y+15);g.moveTo(r.x+20,r.y+20);g.lineTo(r.x+14,r.y+15);g.moveTo(r.x+20,r.y+17);g.lineTo(r.x+26,r.y+13);g.stroke();},
   jugo:()=>{g.fillStyle='#ffc94a';g.strokeStyle='#7a3a10';g.lineWidth=1.4;g.beginPath();g.arc(r.x+20,r.y+21,7,0,7);g.fill();g.stroke();g.fillStyle='#46d9a2';g.beginPath();g.ellipse(r.x+25,r.y+13,4,2,-.6,0,7);g.fill();},
   savia:()=>{MN.corazon(g,r.x+20,r.y+21,1.5,'#7dff8a');},
   alien:()=>{g.strokeStyle='#d8fff0';g.lineWidth=2;g.lineCap='round';for(const a of[-.5,0,.5]){g.beginPath();g.moveTo(r.x+11,r.y+20+a*10);g.bezierCurveTo(r.x+17,r.y+16+a*10,r.x+22,r.y+24+a*10,r.x+29,r.y+20+a*10);g.stroke();}}}[id];ic();
  fx(g,M.n+(M.max>1?'  '+lv+'/'+M.max:lv?'  ✓':''),r.x+40,r.y+16,'#4a2c14',10,'left','rgba(0,0,0,0)',FT2);fx(g,ARB.desc(q,id),r.x+40,r.y+31,mx?'#2f7a3a':'#6a4a2a',8.5,'left','rgba(0,0,0,0)');
  const b=ARB.bBuy(i);if(mx)btn(g,b,{txt:'MÁXIMO',on:false});else btn(g,b,{txt:'MEJORAR',sub:'x',on:ok,subf:(g2,bx,by,bw,bh)=>{D.moneda(g2,bx+bw/2-16,by+bh/2+8,.8);fx(g2,c>=10000?Math.round(c/1000)+'k':String(c),bx+bw/2-8,by+bh/2+12,ok?'#fff6c8':'#bdb8c8',10,'left');}});});
 botonX(g,CA.bCerrar);avisoPanel(g,566);};
HUDIC.ar=(g,x,y)=>ARB.ico(g,x,y+1,.85,'#d8fff0');
