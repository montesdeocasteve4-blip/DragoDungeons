// Cuerpos de soldados caídos (oleada 3), su descomposición, el panel de esqueleto y los esbirros reclutados.
const CU={abierto:null,cerca:null,bAbrir:{x:120,y:508,w:120,h:30},bDeco:{x:50,y:296,w:260,h:62},bRec:{x:50,y:366,w:260,h:62},bCerrar:{x:110,y:440,w:140,h:30}};
CU.orden=null; // null = seguir al dragón; n = vigilar la sala n contando desde la de abajo (0 = sala del dragón)
CU.bOrden={x:12,y:596,w:128,h:30};
CU.ciclar=function(){const n=C.estado.salas;CU.orden=CU.orden===null?0:CU.orden+1>=n?null:CU.orden+1;aviso={txt:CU.orden===null?'Esbirros: te siguen':'Esbirros: vigilan la sala '+(CU.orden+1),t:1.6};};
CU.salaOrden=()=>CU.orden===null||CU.orden>=C.estado.salas?null:C.estado.salas-1-CU.orden;
CU.limites=k=>{const s=C.sala;return{t:k===0?s.y+30:C.divs[k-1]+36,b:k===C.divs.length?s.y+s.h-30:C.divs[k]-C.pared-14};};
CU.dibujarOrden=function(g){if(!C.estado.esb)return;const b=CU.bOrden;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle='rgba(60,90,60,.92)';g.fill();g.strokeStyle='#7dff8a';g.lineWidth=2;g.stroke();
 g.fillStyle='#e8ffe8';g.font='bold 10.5px sans-serif';g.textAlign='center';g.fillText(CU.orden===null?'ESBIRROS: SÍGUEME':'ESBIRROS: SALA '+(CU.orden+1),b.x+b.w/2,b.y+19);};
CU.edad=c=>C.estado.oleada-c.o;
CU.etapa=c=>{const a=CU.edad(c);return a<=1?0:a===2?1:a<C.cuerpo.listo?2:3;}; // cuerpo → esqueleto con ropa → restos → huesos
CU.listo=c=>CU.edad(c)>=C.cuerpo.listo;
CU.nuevo=function(x,y){const s=C.sala,k=C.salaDe(y);const L=C.estado.cuerpos;if(C.estado.oleada<C.cuerpo.desde||L.length>=C.cuerpo.max||L.some(c=>c.o===C.estado.oleada))return; // 1 por oleada, máx 2
 L.push({x:Math.round(Math.max(s.x+34,Math.min(s.x+s.w-34,x))),y:Math.round(y),o:C.estado.oleada,f:Math.random()<.5?-1:1});};
CU.revisar=function(d){CU.cerca=null;if(CU.abierto!==null)return;let m=64;
 C.estado.cuerpos.forEach((c,i)=>{if(!CU.listo(c))return;const q=Math.hypot(c.x-d.x,c.y-d.y);if(q<m){m=q;CU.cerca=i;}});};
CU.abrir=function(){if(CU.cerca!==null)CU.abierto=CU.cerca;};
CU.decoracion=function(){const c=C.estado.cuerpos[CU.abierto];if(!c)return;
 if(C.estado.deco.length>=40){aviso={txt:'Mazmorra llena de decoración',t:1.8};return;}
 C.estado.deco.push({t:'craneo',x:c.x,y:c.y});C.estado.cuerpos.splice(CU.abierto,1);CU.abierto=null;MAPA=D.mapa(Q);C.guardar();aviso={txt:'Cabeza colocada como decoración',t:1.8};};
CU.reclutar=function(){const c=C.estado.cuerpos[CU.abierto],E=C.estado;if(!c)return;
 if(E.esb>=C.cuerpo.esbirros){aviso={txt:'Ya tienes '+C.cuerpo.esbirros+' esbirros',t:1.8};return;}
 E.esb++;const e=Esbirro(es.length);e.x=c.x;e.y=c.y;es.push(e);C.esbVivos=es;E.cuerpos.splice(CU.abierto,1);CU.abierto=null;MAPA=D.mapa(Q);C.guardar();aviso={txt:'¡Un esbirro se une a ti!',t:2};};
CU.tocar=function(x,y){const p={x,y};
 if(dentro(p,CU.bCerrar)||x<20||x>340||y<150||y>490){CU.abierto=null;return;}
 if(dentro(p,CU.bDeco))CU.decoracion();else if(dentro(p,CU.bRec))CU.reclutar();};
CU.dibujarAviso=function(g,t){if(CU.cerca===null||CU.abierto!==null)return;const b=CU.bAbrir,p=1+Math.sin(t*6)*.04;
 g.save();g.translate(b.x+b.w/2,b.y+b.h/2);g.scale(p,p);g.translate(-b.w/2,-b.h/2);
 g.beginPath();g.roundRect(0,0,b.w,b.h,9);g.fillStyle='#d9a21b';g.fill();g.strokeStyle='#8f640c';g.lineWidth=2;g.stroke();
 g.fillStyle='#2a1a05';g.font='bold 12px sans-serif';g.textAlign='center';g.fillText('☠ ESQUELETO',b.w/2,b.h/2+4.5);g.restore();};
CU.dibujar=function(g,t){const c=C.estado.cuerpos[CU.abierto];if(!c)return;
 g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 g.beginPath();g.roundRect(20,150,320,340,16);let gr=g.createLinearGradient(0,150,0,490);gr.addColorStop(0,'#7a4b2a');gr.addColorStop(1,'#4d2f18');g.fillStyle=gr;g.fill();g.strokeStyle='#241309';g.lineWidth=3;g.stroke();
 g.beginPath();g.roundRect(28,176,304,306,10);gr=g.createLinearGradient(0,176,0,482);gr.addColorStop(0,'#ecdcb2');gr.addColorStop(1,'#d9c58f');g.fillStyle=gr;g.fill();g.strokeStyle='#3a2210';g.lineWidth=2;g.stroke();
 g.beginPath();g.moveTo(60,134);g.lineTo(300,134);g.lineTo(290,158);g.lineTo(300,182);g.lineTo(60,182);g.lineTo(70,158);g.closePath();gr=g.createLinearGradient(0,134,0,182);gr.addColorStop(0,'#c4453a');gr.addColorStop(1,'#8e2a24');g.fillStyle=gr;g.fill();g.strokeStyle='#4a110e';g.lineWidth=2.5;g.stroke();
 g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='rgba(60,10,8,.9)';g.lineWidth=4;g.font='bold 19px sans-serif';g.strokeText('ESQUELETO',180,156);g.fillText('ESQUELETO',180,156);
 g.font='10px sans-serif';g.fillStyle='#ffe9b8';g.fillText('Un valiente de la oleada '+c.o,180,172);
 // vista previa
 g.beginPath();g.roundRect(120,190,120,90,10);g.fillStyle='#3a3441';g.fill();g.strokeStyle='#241309';g.lineWidth=2;g.stroke();
 g.save();g.translate(180,246);g.scale(1.5,1.5);D.cadaver(g,{x:0,y:0,f:1},3);g.restore();
 for(const[b,tt,dd,ok]of[[CU.bDeco,'DECORACIÓN','Solo su cabeza como adorno',true],[CU.bRec,'RECLUTAR ESBIRRO','Lucha a tu lado ('+C.estado.esb+'/'+C.cuerpo.esbirros+')',C.estado.esb<C.cuerpo.esbirros]]){
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle=ok?'#f8eed0':'#c9bfa6';g.fill();g.strokeStyle=ok?'#7a5a34':'#8a8068';g.lineWidth=2;g.stroke();
  g.textAlign='left';g.fillStyle=ok?'#4a2c14':'#7a7058';g.font='bold 13px sans-serif';g.fillText(tt,b.x+14,b.y+25);g.font='10.5px sans-serif';g.fillStyle=ok?'#7a5a3a':'#8a8068';g.fillText(dd,b.x+14,b.y+43);}
 boton(g,CU.bCerrar,'CERRAR','#d9a21b','#8f640c',true);};
// Esbirro: esqueleto aliado. Sigue al dragón y ataca al soldado más cercano de su sala.
function Esbirro(i){const E=C.esbirro,s=C.sala;
 const e={x:dr.x+(i%2?-1:1)*(34+i*10),y:dr.y+14,vida:E.vida,vidaMax:E.vida,est:'sigue',t:0,face:1,flash:0,mov:false,muerto:false,idx:i};
 e.dano=d=>{e.vida-=d;e.flash=.15;};
 e.actualizar=function(dt,dr,hs,fx){if(e.muerto)return;e.flash=Math.max(0,e.flash-dt);e.t+=dt;e.mov=false;const yA=e.y,sa=C.salaDe(e.y);
  let ob=null,m=CU.orden===null?240:300;for(const h of hs){if(h.muerto)continue;const q=Math.hypot(h.x-e.x,h.y-e.y);if(q<m&&C.salaDe(h.y)===sa){m=q;ob=h;}}
  const mover=(tx,ty,v)=>{const dx=tx-e.x,dy=ty-e.y,l=Math.hypot(dx,dy)||1;e.x+=dx/l*v*dt;e.y+=dy/l*v*dt;e.mov=true;if(Math.abs(dx)>3)e.face=dx>0?1:-1;};
  if(e.est==='sigue'){
   if(ob){const dx=ob.x-e.x,dy=ob.y-e.y,l=Math.hypot(dx,dy);if(Math.abs(dx)>3)e.face=dx>0?1:-1;
    if(l<=E.alcance){if(e.t>=E.pausa){e.est='alza';e.t=0;}}else mover(ob.x,ob.y,E.vel);}
   else{const so=CU.salaOrden(),b=so===null?C.salaDe(dr.y):so,cx=s.x+s.w/2;
    if(sa!==b){const dv=C.divs[b>sa?sa:sa-1];mover(cx,b>sa?dv+16:dv-C.pared-16,E.vel);}
    else{let tx,ty;if(so===null){tx=dr.x+(i%2?-1:1)*(40+i*12);ty=dr.y+10;}else{const L=CU.limites(b);tx=cx+(i-1)*70;ty=(L.t+L.b)/2;}
     if(Math.hypot(tx-e.x,ty-e.y)>(so===null?26:10))mover(tx,ty,E.vel);}}
  }else if(e.est==='alza'){if(e.t>=E.alza){e.est='tajo';e.t=0;if(ob&&Math.hypot(ob.x-e.x,ob.y-e.y)<E.alcance+12){ob.dano(E.dano*C.bonoEsb(e));ob.kx=e.face*60;}}}
  else if(e.est==='tajo'){if(e.t>=E.tajo){e.est='recupera';e.t=0;}}
  else if(e.est==='recupera'){if(e.t>=E.recupera){e.est='sigue';e.t=0;}}
  e.x=Math.max(s.x+14,Math.min(s.x+s.w-14,e.x));e.y=Math.max(s.y+24,Math.min(s.y+s.h-12,e.y));C.chocar(e,yA);
  if(e.vida<=0)e.muerto=true;};
 e.dibujar=function(g){if(e.muerto)return;
  if(e.flash>0)D.destello(g,e.x,e.y-12*1.55,1.55,70,70,c=>D.esbirro(c,{x:0,y:12*1.55,face:e.face,est:e.est,mov:e.mov,t:e.t}),e.t);else D.esbirro(g,e);
  rr(g,e.x-14,e.y-58,28,5,2.5,'#1d1a22','#000',.8);rr(g,e.x-13,e.y-57,26*Math.max(0,e.vida/e.vidaMax),3,1.5,'#7dff8a');};
 return e;}
