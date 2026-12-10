// ===== EVENTO: TORTUGA DE ASEDIO (desde la oleada 18) =====
// Caja de madera con ruedas que avanza despacio hacia ti (o el esbirro más cercano). Dentro van 3 arqueros que disparan
// por troneras (más lento que un arquero normal: poco espacio) y 2 espadachines al frente que pinchan y empujan lo que tengan delante.
// Al romperla salen los 3 arqueros y los 2 espadachines, heridos (60% de vida). En hs es un "héroe" más con tipo 'asedio' (inamovible).
const AS={k:1.15,vel:20,pincha:1.3,vidaX:5.5,danoX:1,arqCd:2.9,huecos:[-22,-4,14],herida:.6,fx:[]};
AS.nueva=function(){const o=C.estado.oleada,s=C.sala,E=C.heroe,m=1+E.subeVida*(o-1);
 MN.visto('h','asedio');
 const h={tipo:'asedio',x:s.x+s.w/2,y:s.y+70,vida:Math.round(E.vida*AS.vidaX*m),dm:m,t:0,flash:0,fc:0,face:1,kx:0,ky:0,muerto:false,rueda:0,pT:.8,st:0,arq:[1.4,2.3,3.2],sh:[0,0,0],est:'persigue',slot:0};
 h.vidaMax=h.vida;
 h.dano=(d,c)=>{if(C.oculto())return;h.vida-=d;if(!c){h.flash=.12;S.golpe&&S.golpe();}else if(h.fc<=0){h.flash=.08;h.fc=.35;}};
 h.actualizar=dt=>AS.mueve(h,dt);h.dibujar=g=>AS.dibujar(g,h);return h;};
AS.objetivo=function(h){const a=C.salaDe(h.y);let ob=null,bd=1e9;
 if(!dr.espec){ob=dr;bd=Math.hypot(dr.x-h.x,dr.y-h.y)+(C.salaDe(dr.y)===a?0:999);}
 for(const e of es){if(e.muerto||e.ctl||e.desp>0)continue;const q=Math.hypot(e.x-h.x,e.y-h.y)+(C.salaDe(e.y)===a?0:999);if(q<bd){bd=q;ob=e;}}return ob;};
AS.mueve=function(h,dt){h.t+=dt;h.flash=Math.max(0,h.flash-dt);h.fc=Math.max(0,h.fc-dt);h.st=Math.max(0,h.st-dt);h.kx=h.ky=0;h.stun=0;h.lento=0;
 for(let i=0;i<3;i++)h.sh[i]=Math.max(0,h.sh[i]-dt);
 const ob=AS.objetivo(h);if(!ob)return;const s=C.sala,cx=s.x+s.w/2,a=C.salaDe(h.y),b=C.salaDe(ob.y),mismo=a===b,yA=h.y;
 let tx=ob.x,ty=ob.y;
 if(!mismo){const k=b>a?a:a-1,dv=C.divs[k];tx=cx;ty=Math.abs(h.x-cx)>8?h.y:(b>a?dv+50:dv-C.pared-50);} // a otra sala: primero al centro, luego recto por el arco
 const d=Math.hypot(ob.x-h.x,ob.y-h.y),dx=tx-h.x,dy=ty-h.y,l=Math.hypot(dx,dy)||1;
 if(!(mismo&&d<64)&&l>3){const v=AS.vel*Math.min(1,l/20+.3);h.x+=dx/l*v*dt;h.y+=dy/l*v*dt;h.rueda+=v*dt;}
 if(Math.abs(ob.x-h.x)>10)h.face=ob.x>h.x?1:-1;
 C.chocar(h,yA);const m=40*AS.k;h.x=Math.max(s.x+m,Math.min(s.x+s.w-m,h.x));
 // espadachines: pinchan y empujan todo lo que haya delante
 h.pT-=dt;if(mismo&&d<96&&h.pT<=0){h.pT=AS.pincha;h.st=.3;const ux=(ob.x-h.x)/(d||1),uy=(ob.y-h.y)/(d||1),px=h.x+ux*44,py=h.y-10+uy*40,dn=C.heroe.dano*AS.danoX*h.dm;
  if(!dr.espec&&C.salaDe(dr.y)===a&&Math.hypot(dr.x-px,dr.y-py)<56){dr.dano(dn);empuja(dr,h.x,h.y,240);}
  for(const e of es)if(!e.muerto&&!e.ctl&&!(e.desp>0)&&C.salaDe(e.y)===a&&Math.hypot(e.x-px,e.y-py)<56){e.dano(dn);empuja(e,h.x,h.y,260);}
  S.golpe&&S.golpe();}
 // arqueros por las troneras (más lentos que un arquero normal)
 for(let i=0;i<3;i++){h.arq[i]-=dt;if(h.arq[i]>0)continue;
  if(!mismo||d>300){h.arq[i]=.4;continue;}h.arq[i]=AS.arqCd+Math.random()*.6;h.sh[i]=.25;
  const hx=h.x+h.face*AS.huecos[i]*AS.k,hy=h.y-48*AS.k,q=Math.hypot(ob.x-hx,ob.y-hy)||1,v=C.arquero.flecha;
  flechas.push({x:hx,y:hy,vx:(ob.x-hx)/q*v,vy:(ob.y-hy)/q*v,t:0,d:C.arquero.dano*h.dm,sa:a});}};
// Se rompe: salen los 5 de dentro, heridos, y vuelan tablas
AS.rompe=function(h){const o=C.estado.oleada;
 [['arquero',-24,-6],['arquero',0,-14],['arquero',24,-6],['soldado',-16,16],['soldado',16,16]].forEach(([tp,ox,oy])=>{const n=Heroe(o,hs.length,tp);n.x=h.x+ox;n.y=h.y+oy;n.vida=Math.round(n.vidaMax*AS.herida);n.rol='ataca';n.kx=ox*6;n.ky=oy*6;hs.push(n);});
 for(let i=0;i<14;i++){const a=Math.random()*6.283,v=60+Math.random()*120;AS.fx.push({x:h.x+(Math.random()-.5)*50,y:h.y-10,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6,vz:120+Math.random()*160,r:Math.random()*6,w:Math.random()<.3,t0:performance.now()/1000});}
 for(let i=0;i<5;i++)chispa(h.x+(Math.random()-.5)*60,h.y-20-Math.random()*30,'humo');
 aviso={txt:'¡La tortuga se rompió! Salen sus soldados',t:2.4};S.muere&&S.muere();};
// tablas sueltas: vuelan, caen al suelo y se quedan un rato
AS.fxDib=function(g){if(!AS.fx.length)return;const now=performance.now()/1000;AS.fx=AS.fx.filter(p=>now-p.t0<4);
 for(const p of AS.fx){const t=Math.min(now-p.t0,1.1),z=Math.max(0,p.vz*t-260*t*t),x=p.x+p.vx*t,y=p.y+p.vy*t;g.save();g.translate(x,y-z);g.rotate(p.r+t*(z>0?9:0));
  if(p.w){g.fillStyle='#6a4426';g.strokeStyle='#2e1a0c';g.lineWidth=1.4;g.beginPath();g.arc(0,0,4,0,7);g.fill();g.stroke();}
  else{g.fillStyle='#8a5a32';g.strokeStyle='#3e2410';g.lineWidth=1.4;g.beginPath();g.roundRect(-9,-2.5,18,5,1.5);g.fill();g.stroke();}g.restore();}};
AS.dibujar=function(g,h){if(h.muerto)return;const F=h.flash>0,c=(n,f)=>F?f||'#fff6ea':n,O='#3e2410';
 g.save();g.translate(h.x,h.y);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,2,50,10,0,0,7);g.fill();
 g.scale(h.face*AS.k,AS.k);g.lineJoin='round';g.lineCap='round';
 // banderín azul de los héroes (atrás)
 g.strokeStyle='#3a2618';g.lineWidth=2.4;g.beginPath();g.moveTo(-30,-66);g.lineTo(-30,-96);g.stroke();
 {const w=Math.sin(h.t*5)*2;g.fillStyle=c('#2f5fb3');g.strokeStyle='#1a3570';g.lineWidth=1.4;g.beginPath();g.moveTo(-30,-95);g.quadraticCurveTo(-18,-92+w,-8,-88);g.lineTo(-30,-80);g.closePath();g.fill();g.stroke();g.fillStyle='#f2c230';g.beginPath();g.arc(-22,-88,2.2,0,7);g.fill();}
 // chasis
 g.fillStyle=c('#5e3a1c');g.strokeStyle=O;g.lineWidth=2.2;g.beginPath();g.roundRect(-40,-24,82,9,3);g.fill();g.stroke();
 // caja de tablones
 let gr=g.createLinearGradient(-36,-64,36,-20);gr.addColorStop(0,c('#a8723e'));gr.addColorStop(1,c('#7a4c28'));g.fillStyle=gr;g.beginPath();g.roundRect(-36,-64,70,44,5);g.fill();
 g.strokeStyle=c('rgba(62,36,16,.55)','rgba(0,0,0,0)');g.lineWidth=1.4;for(let x=-24;x<34;x+=12){g.beginPath();g.moveTo(x,-62);g.lineTo(x,-22);g.stroke();}
 g.strokeStyle=O;g.lineWidth=2.4;g.beginPath();g.roundRect(-36,-64,70,44,5);g.stroke();
 g.fillStyle=c('#8a9098');g.strokeStyle='#3a4048';g.lineWidth=1.2;for(const y of[-58,-30]){g.beginPath();g.roundRect(-36,y,70,4,1.5);g.fill();g.stroke();} // flejes de hierro
 g.fillStyle='#d8dce2';for(const x of[-30,-6,18])for(const y of[-56,-28]){g.beginPath();g.arc(x,y,1.1,0,7);g.fill();}
 // troneras con arqueros (capucha verde; destello al disparar)
 AS.huecos.forEach((x,i)=>{g.fillStyle='#1a100a';g.beginPath();g.roundRect(x-4,-54,8,16,3);g.fill();g.strokeStyle=O;g.lineWidth=1.4;g.stroke();
  g.fillStyle=h.sh[i]>0?'#ffe27a':'#3f8a3a';g.beginPath();g.arc(x,-44,2.8,Math.PI,0);g.fill();if(h.sh[i]>0){g.strokeStyle='#e8eef4';g.lineWidth=1.6;g.beginPath();g.moveTo(x,-47);g.lineTo(x+8,-47);g.stroke();}});
 // escudo inclinado del frente con la ranura de los espadachines
 gr=g.createLinearGradient(30,-70,46,-18);gr.addColorStop(0,c('#b07a44'));gr.addColorStop(1,c('#7a4c28'));g.fillStyle=gr;g.strokeStyle=O;g.lineWidth=2.4;
 g.beginPath();g.moveTo(30,-68);g.lineTo(44,-56);g.lineTo(46,-24);g.lineTo(32,-18);g.closePath();g.fill();g.stroke();
 g.fillStyle=c('#8a9098');g.strokeStyle='#3a4048';g.lineWidth=1.2;g.beginPath();g.moveTo(34,-62);g.lineTo(44,-53);g.lineTo(44,-49);g.lineTo(34,-57);g.closePath();g.fill();g.stroke();
 g.fillStyle='#1a100a';g.beginPath();g.roundRect(39,-46,6,18,2);g.fill();
 // espadas que asoman (salen al pinchar)
 {const ex=h.st>0?Math.sin(Math.min(1,(.3-h.st)/.3)*Math.PI)*24:3;for(const y of[-42,-32]){g.fillStyle='#e8eef4';g.strokeStyle='#1f2a35';g.lineWidth=1.3;g.beginPath();g.moveTo(42,y-2);g.lineTo(44+ex,y-2);g.lineTo(48+ex,y);g.lineTo(44+ex,y+2);g.lineTo(42,y+2);g.closePath();g.fill();g.stroke();}
  if(h.st>0){g.fillStyle='#f2c230';for(const y of[-42,-32]){g.beginPath();g.roundRect(40,y-3.5,3,7,1);g.fill();}}}
 // techo de pieles cosidas
 g.fillStyle=c('#7a5a44');g.strokeStyle='#3a2618';g.lineWidth=2.4;g.beginPath();g.moveTo(-40,-60);g.quadraticCurveTo(-6,-84,36,-66);g.lineTo(32,-60);g.quadraticCurveTo(-4,-74,-36,-58);g.closePath();g.fill();g.stroke();
 g.strokeStyle=c('#c8a880','#e8d8c0');g.lineWidth=1.1;g.setLineDash([3,3]);g.beginPath();g.moveTo(-34,-63);g.quadraticCurveTo(-4,-80,30,-66);g.stroke();g.setLineDash([]);
 g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(-14,-70,12,3,-.25,0,7);g.fill();
 // ruedas
 for(const x of[-24,24]){g.save();g.translate(x,-12);g.fillStyle=c('#6a4426');g.strokeStyle='#2e1a0c';g.lineWidth=3;g.beginPath();g.arc(0,0,11,0,7);g.fill();g.stroke();
  g.rotate(h.rueda/11);g.lineWidth=2;for(let i=0;i<4;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(-9,0);g.lineTo(9,0);g.stroke();}g.fillStyle='#c8b070';g.beginPath();g.arc(0,0,3,0,7);g.fill();g.restore();}
 g.restore();
 // barra de vida
 const w=64,x=h.x-w/2,y=h.y-118*AS.k+18;g.fillStyle='#1a1012';g.beginPath();g.roundRect(x-1,y-1,w+2,7,3);g.fill();g.fillStyle='#e8364f';g.beginPath();g.roundRect(x,y,w*Math.max(0,h.vida/h.vidaMax),5,2.5);g.fill();};
