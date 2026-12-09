// ===== PRESENTACIÓN de partida nueva (PRE) =====
// Mini historia en 5 escenas antes de la primera oleada, para que el héroe no llegue "de la nada":
// 0 montaña (el dragón busca hogar) · 1 mazmorra (guarda su tesoro) · 2 reino (los héroes vienen a por el oro) · 3 cómo se juega (3 tarjetas) · 4 título.
// Toque = siguiente escena; SALTAR = al título. Se ve una vez por partida (C.gem.pre); AJUSTES › Presentación la repite. Solo dibuja mientras est==='pre' (no afecta al juego).
const PRE={t:0,i:0,debe:false,bSaltar:{x:268,y:10,w:82,h:26}};
PRE.E=[5.4,5.4,5.8,7.6,11]; // duración de cada escena (la última empieza el juego sola si no tocas)
try{PRE.debe=!C.gem.pre&&!localStorage.getItem(KS(SLOT));}catch(e){}
PRE.empezar=()=>{PRE.t=0;PRE.i=0;est='pre';};
PRE.fin=()=>{est='jugando';sp=1.4;C.gem.pre=true;C.guardarGem();IN.tap=false;};
PRE.toque=p=>{if(PRE.i<4&&dentro(p,PRE.bSaltar)){PRE.i=4;PRE.t=0;return;}if(PRE.i===4){if(PRE.t>1.2)PRE.fin();return;}if(PRE.t>.6){PRE.i++;PRE.t=0;}};
PRE.tick=dt=>{PRE.t+=dt;if(PRE.t>PRE.E[PRE.i]){if(PRE.i===4)PRE.fin();else{PRE.i++;PRE.t=0;}}};
const ezPre=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
// ---- fondos ----
PRE.estrellas=(g,tt,n,h)=>{for(let i=0;i<n;i++){const a=.3+.4*Math.sin(tt*2+i*1.9);g.fillStyle='rgba(255,250,225,'+a+')';g.fillRect((i*73)%C.W,50+((i*37)%h),1.6,1.6);}};
PRE.muro=function(g,tt){const W=C.W; // interior de la mazmorra: muro de piedra verdosa, antorchas y suelo
 g.fillStyle='#1d2219';g.fillRect(0,0,W,C.H);
 for(let r=0;r<9;r++)for(let c=-1;c<6;c++){const x=c*72+(r%2)*36,y=60+r*34,l=24+((r*7+c*13)%5)*2;g.fillStyle='hsl(105,10%,'+l+'%)';g.beginPath();g.roundRect(x+2,y+2,68,30,6);g.fill();g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+6,y+5,40,3);}
 const fl=g.createLinearGradient(0,380,0,C.H);fl.addColorStop(0,'#2c3426');fl.addColorStop(1,'#151a12');g.fillStyle=fl;g.fillRect(0,372,W,C.H);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,372,W,10);
 for(const x of[50,310]){const f=Math.sin(tt*13+x)*.5+Math.sin(tt*7.3+x)*.5;g.save();g.globalCompositeOperation='lighter';const lg=g.createRadialGradient(x,236,2,x,236,90+f*6);lg.addColorStop(0,'rgba(255,170,70,.45)');lg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=lg;g.fillRect(x-100,136,200,200);g.restore();
  g.fillStyle='#4a2f18';g.fillRect(x-3,236,6,22);g.fillStyle='#6b4a2a';g.fillRect(x-6,232,12,6);
  g.fillStyle='#ff9a30';g.beginPath();g.moveTo(x-6,232);g.quadraticCurveTo(x-5,220-f*2,x+f,212-f*3);g.quadraticCurveTo(x+5,222,x+6,232);g.closePath();g.fill();g.fillStyle='#ffe27a';g.beginPath();g.ellipse(x,227,2.6,4.6,0,0,7);g.fill();}};
PRE.oro=function(g,cx,cy,tt){ // montaña de oro con monedas, gemas y brillos
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(cx,cy+8,118,20,0,0,7);g.fill();
 const og=g.createLinearGradient(0,cy-60,0,cy+8);og.addColorStop(0,'#ffe27a');og.addColorStop(.5,'#f2c230');og.addColorStop(1,'#b8801a');g.fillStyle=og;g.beginPath();g.moveTo(cx-112,cy+6);g.quadraticCurveTo(cx-70,cy-30,cx-20,cy-52);g.quadraticCurveTo(cx+10,cy-62,cx+40,cy-44);g.quadraticCurveTo(cx+90,cy-22,cx+114,cy+6);g.closePath();g.fill();g.strokeStyle='#8a5a10';g.lineWidth=1.6;g.stroke();
 for(let i=0;i<26;i++){const a=i*2.4,r=(i%7)/7,x=cx+Math.cos(a)*96*r,y=cy-4-Math.abs(Math.sin(a))*40*(1-r)-r*4;D.moneda(g,x,y,1);}
 [[-60,-10,'#e8364f'],[30,-30,'#3a8cf0'],[70,-4,'#7ad04a'],[-20,-38,'#e8364f']].forEach(([x,y,c])=>{g.save();g.translate(cx+x,cy+y);g.beginPath();g.moveTo(0,-6);g.lineTo(5,-1);g.lineTo(0,6);g.lineTo(-5,-1);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke();g.fillStyle='rgba(255,255,255,.6)';g.fillRect(-2,-3,2,2);g.restore();});
 for(let i=0;i<6;i++){const q=(tt*.8+i*.37)%1,s=Math.sin(q*Math.PI)*4,x=cx-80+((i*53)%160),y=cy-12-((i*29)%40);g.fillStyle='rgba(255,255,230,'+Math.sin(q*Math.PI)+')';g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s*.3,y-s*.3);g.lineTo(x+s,y);g.lineTo(x+s*.3,y+s*.3);g.lineTo(x,y+s);g.lineTo(x-s*.3,y+s*.3);g.lineTo(x-s,y);g.lineTo(x-s*.3,y-s*.3);g.closePath();g.fill();}};
PRE.drag=(g,x,y,tt,esc,mov,firing)=>D.dragon(g,{x,y,vx:mov?40:0,vy:0,t:tt,face:1,dirX:1,dirY:0,firing:!!firing,flash:0,esc,sinAro:true});
// ---- escenas ----
PRE.e0=function(g,tt){const W=C.W,H=C.H; // la montaña: el dragoncito busca hogar y encuentra una cueva
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0c1428');gr.addColorStop(.5,'#2a3a62');gr.addColorStop(1,'#1a1a2a');g.fillStyle=gr;g.fillRect(0,0,W,H);PRE.estrellas(g,tt,26,220);
 g.fillStyle='#f2eed8';g.beginPath();g.arc(84,150,26,0,7);g.fill();g.fillStyle='#0c1428';g.beginPath();g.arc(95,143,22,0,7);g.fill();
 for(let i=0;i<6;i++)DG.monte(g,-30+i*80,380,190,170+(i%3)*50,'#2e3858','#c8d4e8');
 g.fillStyle='#232a3e';g.fillRect(0,380,W,H);
 g.fillStyle='#3a3448';g.beginPath();g.moveTo(206,520);g.lineTo(220,380);g.lineTo(262,318);g.lineTo(320,290);g.lineTo(370,300);g.lineTo(370,520);g.closePath();g.fill();g.strokeStyle='#1a1624';g.lineWidth=2;g.stroke(); // peñasco
 g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.moveTo(222,380);g.lineTo(262,318);g.lineTo(300,300);g.lineTo(250,350);g.closePath();g.fill();
 g.fillStyle='#08060c';g.beginPath();g.moveTo(262,520);g.lineTo(262,470);g.quadraticCurveTo(300,410,338,470);g.lineTo(338,520);g.closePath();g.fill(); // boca de la cueva
 g.fillStyle='#2a2638';g.beginPath();g.moveTo(-10,500);g.quadraticCurveTo(160,488,370,506);g.lineTo(370,H);g.lineTo(-10,H);g.closePath();g.fill(); // sendero
 const u=ezPre(tt/4.2),x=-30+300*u,mov=u<1&&tt<4.2;
 if(tt>4.2){const q=Math.min(1,(tt-4.2)/.8);g.save();g.globalAlpha=1-q*.8;PRE.drag(g,x+q*10,506,tt,1.05-q*.25,true);g.restore();}else PRE.drag(g,x,506,tt,1.05,mov);
 for(let i=0;i<8;i++){const q=(tt*.2+i*.13)%1;g.fillStyle='rgba(180,255,190,'+Math.sin(q*Math.PI)*.6+')';g.fillRect((i*47)%W+Math.sin(tt+i)*6,560-q*160,2,2);}};
PRE.e1=function(g,tt){ // la mazmorra: el dragón se sienta sobre su tesoro y caen monedas
 PRE.muro(g,tt);PRE.oro(g,180,450,tt);
 g.fillStyle='#6b4a2a';g.beginPath();g.roundRect(44,404,48,32,4);g.fill();g.strokeStyle='#3a2410';g.lineWidth=1.6;g.stroke();g.fillStyle='#d4a020';g.fillRect(44,414,48,4);g.fillStyle='#8a5a2a';g.beginPath();g.moveTo(44,404);g.lineTo(50,388);g.lineTo(98,388);g.lineTo(92,404);g.closePath();g.fill();g.stroke();for(let i=0;i<4;i++)D.moneda(g,54+i*9,402,.9); // cofre abierto
 for(let i=0;i<4;i++){const q=((tt-.4-i*.9)%3.6)/1.1;if(q<0||q>1)continue;const x=120+i*38,y=120+q*q*270;D.moneda(g,x,y,1.3);} // monedas que caen al montón
 const sit=ezPre(tt/1.2);PRE.drag(g,180,404-sit*8,tt,1.25,false);};
PRE.castillo=function(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3a2a40';
 for(const[tx,th]of[[-40,70],[40,70],[0,96]]){g.fillRect(tx-14,-th,28,th);g.beginPath();g.moveTo(tx-18,-th);g.lineTo(tx,-th-30);g.lineTo(tx+18,-th);g.closePath();g.fill();}
 g.fillRect(-40,-46,80,46);for(let i=-2;i<=2;i++)g.fillRect(i*16-5,-54,10,8);
 g.fillStyle='#ffd27a';for(const[wx,wy]of[[-40,-50],[40,-50],[0,-74],[0,-40],[-20,-24],[20,-24]]){g.fillRect(wx-2.5,wy-4,5,8);}
 g.restore();};
PRE.e2=function(g,tt){const W=C.W,H=C.H; // el reino: el brillo del oro atrae a los héroes, que marchan hacia la mazmorra
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a1838');gr.addColorStop(.4,'#8a3a4a');gr.addColorStop(.58,'#e08a4a');gr.addColorStop(1,'#2a1c1c');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,210,140,.5)';g.beginPath();g.arc(190,330,40,0,7);g.fill();
 g.fillStyle='#4a2a3a';g.beginPath();g.moveTo(-10,380);g.quadraticCurveTo(70,300,150,372);g.lineTo(150,390);g.lineTo(-10,390);g.closePath();g.fill();PRE.castillo(g,66,352,.7); // castillo del reino en su colina
 g.fillStyle='#2e2228';g.fillRect(0,380,W,H);
 g.fillStyle='#5a4036';g.beginPath();g.moveTo(-10,452);g.lineTo(W+10,438);g.lineTo(W+10,500);g.lineTo(-10,514);g.closePath();g.fill();g.strokeStyle='#2a1810';g.lineWidth=2;g.stroke();
 g.save();g.translate(318,452);g.scale(.42,.42);DG.entrada(g,0,0,tt);g.restore(); // la mazmorra, a lo lejos
 {const q=.5+.5*Math.sin(tt*3);g.save();g.globalCompositeOperation='lighter';const lg=g.createRadialGradient(318,430,2,318,430,50);lg.addColorStop(0,'rgba(255,210,90,'+(.35+.2*q)+')');lg.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=lg;g.fillRect(260,370,120,120);g.restore();} // brilla el oro
 ['soldado','lanza','arquero','escudo','soldado','lanza'].forEach((tp,i)=>{const x=-40-(i%3)*44-Math.floor(i/3)*20+tt*46,y=470+(i%2)*22;if(x>300)return;const k=1.5;g.save();g.translate(x,y-12*k);g.scale(k,k);dibH(tp)(g,{x:0,y:0,face:1,vx:20,vy:0,t:tt*1.1+i,state:'walk',st:0});g.restore();});
 for(let i=0;i<10;i++){const ex=(i*97+tt*20)%W,ey=H-80-((i*61+tt*30)%300);g.fillStyle='rgba(255,180,90,.45)';g.fillRect(ex,ey,2,2);}};
PRE.tarjetas=[['MUÉVETE','Arrastra el dedo en la mitad izquierda'],['QUEMA A LOS HÉROES','Mantén pulsado el botón de FUEGO'],['RECLUTA A LOS CAÍDOS','Sus cuerpos se levantan como esqueletos aliados']];
PRE.icono=function(g,i,x,y,tt){g.save();g.translate(x,y);
 if(i===0){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(0,0,20,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.stroke();const a=tt*2.4,kx=Math.cos(a)*9,ky=Math.sin(a)*9;g.fillStyle='#e8e4d8';g.beginPath();g.arc(kx,ky,9,0,7);g.fill();g.strokeStyle='#8a8070';g.lineWidth=1.4;g.stroke();}
 else if(i===1){const p=1+.06*Math.sin(tt*8);g.scale(p,p);g.beginPath();g.arc(0,0,20,0,7);const rg=g.createRadialGradient(-6,-8,2,0,0,22);rg.addColorStop(0,'#ffb060');rg.addColorStop(1,'#c8401a');g.fillStyle=rg;g.fill();g.strokeStyle='#6a1a08';g.lineWidth=1.6;g.stroke();
  const f=Math.sin(tt*14)*1.5;g.fillStyle='#ffe27a';g.beginPath();g.moveTo(-8,8);g.quadraticCurveTo(-10,-4,-1+f,-14);g.quadraticCurveTo(2,-4,6,-8+f);g.quadraticCurveTo(11,2,8,8);g.closePath();g.fill();g.fillStyle='#fff6d0';g.beginPath();g.ellipse(0,3,3.6,5,0,0,7);g.fill();}
 else{g.strokeStyle='rgba(125,255,138,.7)';g.lineWidth=1.6;g.beginPath();g.ellipse(0,16,15,5,0,0,7);g.stroke();g.translate(0,-2+Math.sin(tt*3)*1);g.scale(1.5,1.5);D.esqHuesos(g,{vivo:true,a:-.35+Math.sin(tt*2.4)*.15});}
 g.restore();};
PRE.e3=function(g,tt){const W=C.W; // cómo se juega: 3 tarjetas que entran una a una
 PRE.muro(g,tt);g.fillStyle='rgba(8,6,10,.62)';g.fillRect(0,0,W,C.H);
 const a=ezPre(tt/.5);g.save();g.globalAlpha=a;fx(g,'DEFIENDE TU MAZMORRA',W/2,104,'#ffd35c',22,'center','rgba(40,6,6,.95)',FT2);fx(g,'Así se juega:',W/2,126,'#f0dfb8',11,'center','rgba(0,0,0,.8)');g.restore();
 PRE.tarjetas.forEach((c,i)=>{const q=ezPre((tt-.5-i*1.5)/.45);if(q<=0)return;const b={x:24+(1-q)*W*.6,y:150+i*96,w:312,h:84};g.save();g.globalAlpha=q;MN.tarjeta(g,b);
  g.beginPath();g.roundRect(b.x+10,b.y+10,64,64,10);g.fillStyle='rgba(0,0,0,.35)';g.fill();PRE.icono(g,i,b.x+42,b.y+42,tt);
  g.beginPath();g.arc(b.x+b.w-18,b.y+18,9,0,7);g.fillStyle='#d8243a';g.fill();fx(g,String(i+1),b.x+b.w-18,b.y+22,'#fff',10,'center',null,FT2);
  fx(g,c[0],b.x+86,b.y+36,'#fff',13,'left','rgba(20,8,2,.9)',FT2);g.font='10px '+FT;MN.wrap(g,c[1],206).forEach((ln,j)=>fx(g,ln,b.x+86,b.y+54+j*13,'#f0dfb8',10,'left','rgba(20,8,2,.8)'));g.restore();});
 const d=ezPre((tt-5)/.5);if(d>0){g.save();g.globalAlpha=d;fx(g,'Gana oro, compra salas y hazte más fuerte',W/2,462,'#ffe27a',11,'center','rgba(0,0,0,.85)');g.restore();}};
PRE.e4=function(g,tt){const W=C.W,H=C.H; // título: el dragón ruge sobre su tesoro
 PRE.muro(g,tt);PRE.oro(g,180,470,tt);
 const rug=tt>1&&tt<1.9;PRE.drag(g,180,428,tt,1.5,false,rug);
 if(tt>1){const q=tt-1;g.save();g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const v=q-k*.2;if(v<0||v>1)continue;g.strokeStyle='rgba(255,170,80,'+(1-v)*.7+')';g.lineWidth=5*(1-v)+1;g.beginPath();g.ellipse(180,390,30+v*200,(30+v*200)*.6,0,0,7);g.stroke();}g.restore();}
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<18;i++){const u=(tt*.4+i*.11)%1,x=180+Math.sin(i*2.3+tt*.7)*(60+i*7),y=470-u*300;g.fillStyle='rgba(255,'+(130+i*5)+',60,'+Math.sin(u*Math.PI)*.7+')';g.beginPath();g.arc(x,y,1.4+(i%3)*.6,0,7);g.fill();}g.restore();
 const N=[['DRAGO',150,44],['DUNGEONS',204,34]];g.textAlign='center';g.lineJoin='round';
 N.forEach(([w,y,px],r)=>{g.font=px+'px '+FT2;const ws=[...w].map(c=>g.measureText(c).width),tot=ws.reduce((a,b)=>a+b,0)+(w.length-1)*2;let x=W/2-tot/2;
  [...w].forEach((c,i)=>{const lt=tt-.2-r*.45-i*.06,k=lt<0?0:Math.min(1,lt/.16),sc=k<1?2.2-1.2*k:1;x+=ws[i]/2;if(k>0){g.save();g.translate(x,y);g.scale(sc,sc);g.globalAlpha=Math.min(1,k*1.5);g.lineWidth=8;g.strokeStyle='#2a0508';g.strokeText(c,0,0);g.fillStyle=r?'#ff9a5a':'#ffd35c';g.fillText(c,0,0);g.fillStyle='rgba(255,255,255,.3)';g.fillText(c,0,-2);g.restore();}x+=ws[i]/2+2;});});
 if(tt>1.8){const a=Math.min(1,(tt-1.8)/.4);g.save();g.globalAlpha=a;fx(g,'¡Que empiece la defensa!',W/2,244,'#ffe9b8',13,'center','rgba(40,6,6,.95)');g.restore();}
 if(tt>2.4){g.save();g.globalAlpha=.55+.45*Math.sin(tt*4);fx(g,'Toca para jugar',W/2,H-70,'#fff',15,'center','rgba(0,0,0,.85)');g.restore();}};
PRE.textos=[['En lo alto de la montaña,','un pequeño dragón buscaba un hogar…'],['Encontró una vieja mazmorra','y la llenó con su tesoro.'],['Pero el brillo del oro llegó al reino…','y los héroes vienen a robarlo.'],null,null];
PRE.dibujar=function(g){const W=C.W,H=C.H,i=PRE.i,tt=PRE.t,dur=PRE.E[i];
 [PRE.e0,PRE.e1,PRE.e2,PRE.e3,PRE.e4][i](g,tt);
 const bar=i===3?0:46;g.fillStyle='#000';if(bar){g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);}
 const L=PRE.textos[i];if(L){const a=ezPre((tt-.3)/.5);g.save();g.globalAlpha=a;L.forEach((s,j)=>fx(g,s,W/2,H-96+j*22,'#fff',15,'center','rgba(0,0,0,.85)'));g.restore();}
 if(i<4){const b=PRE.bSaltar;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,13);g.fillStyle='rgba(255,255,255,.14)';g.fill();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.2;g.stroke();fx(g,'SALTAR',b.x+34,b.y+17,'#fff',10,'center','rgba(0,0,0,0)');
  g.fillStyle='#fff';for(const o of[0,6]){g.beginPath();g.moveTo(b.x+60+o,b.y+8);g.lineTo(b.x+66+o,b.y+13);g.lineTo(b.x+60+o,b.y+18);g.closePath();g.fill();}
  for(let k=0;k<5;k++){g.beginPath();g.arc(W/2-32+k*16,H-22,k===i?4:3,0,7);g.fillStyle=k===i?'#ffd35c':k<i?'rgba(255,211,92,.5)':'rgba(255,255,255,.25)';g.fill();} // puntos de progreso
  if(tt>1.2&&i<3)fx(g,'toca para seguir',W/2,H-34,'rgba(255,255,255,.5)',9,'center','rgba(0,0,0,0)');}
 const fi=Math.min(1,tt/.35),fo=i<4?Math.min(1,Math.max(0,(dur-tt)/.35)):1,a=1-Math.min(fi,fo);if(a>0){g.fillStyle='rgba(0,0,0,'+a+')';g.fillRect(0,0,W,H);}}; // fundido entre escenas
