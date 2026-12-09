// BOTONES DE ACCIÓN (pulgar derecho): lanzallamas grande en la esquina y las habilidades en dos arcos a su alrededor.
// Cada botón es una cápsula metálica con una MINI ESCENA dibujada de lo que hace la habilidad (nada de pegatinas):
// Los dibujos son ESTÁTICOS (sin animación, para no gastar): cada cara se dibuja una sola vez en un lienzo guardado (IN.cara). Recarga = barrido oscuro + segundos, listo = halo fijo.
// Se dibujan con IN.dibBotones (llamado desde IN.dibujar).
IN._cache={};
IN.cara=function(o,R){const key=o.k+(o.bloq?'b':'')+(o.sobre?'s':'')+Math.round(R),hit=IN._cache[key];if(hit)return hit;const Z=3,S=Math.ceil(2*R*Z),cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');g.scale(Z,Z);g.translate(R,R);g.beginPath();g.arc(0,0,R,0,7);g.clip();
 if(o.bloq){g.fillStyle='#4a4455';g.fillRect(-R,-R,2*R,2*R);}
 else{const fg=g.createRadialGradient(-R*.35,-R*.45,2,0,0,R*1.15);fg.addColorStop(0,o.c[0]);fg.addColorStop(1,o.c[1]);g.fillStyle=fg;g.fillRect(-R,-R,2*R,2*R);g.save();g.scale(R/30,R/30);o.ic(g,.3,{sobre:o.sobre,carga:0});g.restore();}
 const sh=g.createLinearGradient(0,-R,0,R);sh.addColorStop(.55,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.38)');g.fillStyle=sh;g.fillRect(-R,-R,2*R,2*R);
 g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.ellipse(-R*.3,-R*.6,R*.48,R*.18,-.45,0,7);g.fill();return IN._cache[key]=cv;};
// cuerpo estático del botón (sombra + aro + cara) guardado en un lienzo: solo lo que cambia se dibuja cada frame
IN._base={};
IN.base=function(o,r){const key=o.k+(o.bloq?'b':'')+(o.sobre?'s':'')+r,hit=IN._base[key];if(hit)return hit;const Z=3,cv=document.createElement('canvas');cv.width=Math.ceil((2*r+6)*Z);cv.height=Math.ceil((2*r+16)*Z);const g=cv.getContext('2d');g.scale(Z,Z);g.translate(r+3,r+3);
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,r*.92,r*.92,r*.26,0,0,7);g.fill();
 const rg=g.createLinearGradient(-r,-r,r,r);rg.addColorStop(0,'#9a92a6');rg.addColorStop(.5,'#3e374a');rg.addColorStop(1,'#15111d');
 g.fillStyle=rg;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.strokeStyle='#0d0a12';g.lineWidth=1.6;g.stroke();
 const R=r-4.5;
 g.drawImage(IN.cara(o,R),-R,-R,2*R,2*R);return IN._base[key]=cv;};
IN.boton=function(g,b,o){const r=b.r;g.save();g.translate(b.x,b.y);if(o.pres)g.scale(.93,.93);
 g.drawImage(IN.base(o,r),-r-3,-r-3,2*r+6,2*r+16);const R=r-4.5;
 if(!o.bloq&&!o.lis&&o.frac!==undefined){g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();g.fillStyle='rgba(10,8,16,.6)';g.beginPath();g.moveTo(0,0);g.arc(0,0,R+2,-Math.PI/2+Math.PI*2*Math.max(0,Math.min(1,o.frac)),Math.PI*1.5);g.closePath();g.fill();g.restore();}
 g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1;g.beginPath();g.arc(0,0,R,0,7);g.stroke();
 if(o.arco!==undefined){g.lineCap='round';g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=4.4;g.beginPath();g.arc(0,0,r-2.2,0,7);g.stroke();g.strokeStyle=o.arcoC||'#fff';g.lineWidth=3;g.beginPath();g.arc(0,0,r-2.2,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,Math.min(1,o.arco)));g.stroke();}
 if(o.lis&&!o.bloq){g.strokeStyle=o.c[2];g.globalAlpha=.65;g.lineWidth=2.4;g.beginPath();g.arc(0,0,r+3,0,7);g.stroke();g.globalAlpha=1;}
 if(o.bloq){candado(g,0,-3,Math.max(.8,r/26),'#cfc9dc');g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=3;g.font='11px '+FT;g.textAlign='center';g.strokeText(o.txt,0,r-8);g.fillText(o.txt,0,r-8);}
 else if(o.seg>.05){const tx=o.seg>=10?Math.ceil(o.seg):o.seg.toFixed(o.seg<3?1:0);g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=3.4;g.font=(r>30?'15px ':'13px ')+FT;g.textAlign='center';g.strokeText(tx,0,5);g.fillText(tx,0,5);}
 g.restore();};
// ---- mini escenas (unidades de un círculo de radio 30) ----
IN.ic={
 fuego(g,t,o){g.save();g.translate(-2,4);g.rotate(-.3);const F=(sc,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<=16;i++){const x=-14+i*3.4,q=i/16;g.lineTo(x,-(2+q*16)*sc+Math.sin(i*.9-t*16)*1.6*q);}for(let i=16;i>=0;i--){const x=-14+i*3.4,q=i/16;g.lineTo(x,(2+q*16)*sc+Math.sin(i*.9-t*16+2)*1.6*q);}g.closePath();g.fill();};
  F(1,'#c8300f');F(.76,'#ff7a1a');F(.5,'#ffc83a');F(.26,'#fff6c8');
  for(let i=0;i<6;i++){const u=(t*1.4+i*.17)%1;g.fillStyle='rgba(255,'+(170+i*12)+',80,'+(1-u)+')';g.beginPath();g.arc(8+u*26,-6+((i*7)%11)-u*10,2.1*(1-u)+.4,0,7);g.fill();}
  g.fillStyle='#4fbf5a';g.strokeStyle='#2f8a3f';g.lineWidth=1.6;g.beginPath();g.ellipse(-17,0,8,7,0,0,7);g.fill();g.stroke();g.fillStyle='#f4ecd0';g.beginPath();g.moveTo(-12,3);g.lineTo(-10,8);g.lineTo(-8,3);g.fill();g.restore();
  if(o.sobre){g.fillStyle='rgba(60,50,70,.55)';g.fillRect(-30,-30,60,60);g.strokeStyle='#ff6a5a';g.lineWidth=3;g.beginPath();g.arc(0,0,18,0,7);g.stroke();}},
 espada(g,t){g.save();g.rotate(-.7);g.fillStyle='#e8eef4';g.strokeStyle='#1f2a35';g.lineWidth=1.8;g.beginPath();g.moveTo(0,-26);g.lineTo(4,-20);g.lineTo(4,6);g.lineTo(-4,6);g.lineTo(-4,-20);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(-1,-22,2,26);
  g.fillStyle='#d9a82a';g.fillRect(-10,6,20,4);g.strokeRect(-10,6,20,4);g.fillStyle='#6a3f1c';g.fillRect(-2.5,10,5,10);g.restore();
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.lineCap='round';g.beginPath();g.arc(2,4,22,-2.4,-.9);g.stroke();},
 canon(g,t,o){const ch=o.carga||0,R=11+7*ch,wob=Math.sin(t*9)*1.2;g.save();g.translate(7,-2);
  for(let i=0;i<3;i++){g.fillStyle=['#c8300f','#ff7a1a','#ffc83a'][i];g.beginPath();g.moveTo(-R*.4,-R*.9+i*3);g.quadraticCurveTo(-R*2-8+wob,-R*.2+i*2,-R*3.2+i*4-wob,i*3-2);g.quadraticCurveTo(-R*2,R*.5+i*2,-R*.4,R*.9-i*3);g.closePath();g.fill();}
  const sg=g.createRadialGradient(-R*.3,-R*.3,1,0,0,R);sg.addColorStop(0,'#fffbe0');sg.addColorStop(.45,'#ffc83a');sg.addColorStop(1,'#e0401a');g.fillStyle=sg;g.strokeStyle='#8a1d0c';g.lineWidth=1.8;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.2;g.beginPath();g.arc(0,0,R*.6,t*6,t*6+2.4);g.stroke();
  if(ch>0)for(let i=0;i<2;i++){const q=(t*2+i*.5)%1;g.strokeStyle='rgba(255,230,150,'+(1-q)+')';g.lineWidth=1.6;g.beginPath();g.arc(0,0,R+q*10,0,7);g.stroke();}g.restore();},
 aleteo(g,t){g.save();g.translate(-17,15);g.rotate(Math.sin(t*5)*.07);const tips=[[40,-42],[48,-16],[40,6],[24,20]],hu='#e8f6ff',ln='#2f6f98';
  g.beginPath();g.moveTo(0,0);g.lineTo(tips[0][0],tips[0][1]);for(let i=1;i<4;i++)g.quadraticCurveTo((tips[i-1][0]+tips[i][0])/2-9,(tips[i-1][1]+tips[i][1])/2+7,tips[i][0],tips[i][1]);g.closePath();
  g.fillStyle=hu;g.fill();g.strokeStyle=ln;g.lineWidth=2.2;g.lineJoin='round';g.stroke();g.lineWidth=2.4;g.lineCap='round';for(const q of tips){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(q[0]*.5,q[1]*.6-6,q[0],q[1]);g.stroke();}
  g.fillStyle='#3ea34c';g.strokeStyle='#2f8a3f';g.lineWidth=1.4;g.beginPath();g.arc(0,0,5.5,0,7);g.fill();g.stroke();g.restore();
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.lineCap='round';for(let i=0;i<3;i++){const y=-14+i*13,u=(t*1.6+i*.3)%1;g.beginPath();g.moveTo(-28+u*10,y);g.quadraticCurveTo(-18+u*10,y-4,-10+u*10,y+1);g.stroke();}},
 dash(g,t){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.lineCap='round';for(let i=0;i<5;i++){const y=-14+i*7,u=(t*3+i*.23)%1;g.beginPath();g.moveTo(-30+u*8,y);g.lineTo(-12-i%2*8+u*8,y);g.stroke();}
  const P=(x,a,sc)=>{g.save();g.globalAlpha=a;g.translate(x,10);g.scale(sc,sc);drawDragon(g,{x:0,y:0,vx:200,vy:0,t:t,face:1,dirX:1,dirY:0,firing:false,ale:0});g.restore();};
  P(-13,.18,1.3);P(-5,.35,1.3);P(5,1,1.3);},
 dashE(g,t){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.lineCap='round';for(let i=0;i<5;i++){const y=-14+i*7,u=(t*3+i*.23)%1;g.beginPath();g.moveTo(-30+u*8,y);g.lineTo(-12-i%2*8+u*8,y);g.stroke();} // dash del esbirro: esqueleto con estelas
  const P=(x,a)=>{g.save();g.globalAlpha=a;g.translate(x,6);g.scale(1.05,1.05);D.esqHuesos(g,{vivo:true,a:-.35});g.restore();};
  P(-12,.18);P(-4,.35);P(6,1);},
 garra(g,t,o){const u=(t*1.5)%1,sl=Math.min(1,u*2.4);
  for(let j=-1;j<=1;j++){const x0=-6+j*11,y0=-24;g.fillStyle='#fffaf0';g.strokeStyle='#a8141a';g.lineWidth=1.2;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0+10,y0+22*sl,x0+14,y0+50*sl);g.lineTo(x0+19,y0+47*sl);g.quadraticCurveTo(x0+15,y0+22*sl,x0+5,y0-2);g.closePath();g.fill();g.stroke();}
  g.save();g.translate(-12+sl*10,-14+sl*8);g.rotate(.55);g.scale(1.35,1.35);g.fillStyle='#4fbf5a';g.strokeStyle='#2f8a3f';g.lineWidth=1.6;g.beginPath();g.ellipse(0,0,12,10,0,0,7);g.fill();g.stroke();
  for(const x of[-7,0,7]){g.fillStyle='#4fbf5a';g.strokeStyle='#2f8a3f';g.lineWidth=1.6;g.beginPath();g.ellipse(x,9,3.6,3.4,0,0,7);g.fill();g.stroke();g.fillStyle='#f4ecd0';g.strokeStyle='#7a6a4a';g.lineWidth=1;g.beginPath();g.moveTo(x-2.5,11);g.quadraticCurveTo(x,19,x+1.5,20);g.quadraticCurveTo(x+3,15,x+2.5,11);g.closePath();g.fill();g.stroke();}
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-4,-4,5,3,-.5,0,7);g.fill();g.restore();},
 mordida(g,t){const op=.5+.5*Math.sin(t*4.2),ang=.2+.42*op,A='rgba(255,140,50,.92)',D='#7a1a0c';g.save();g.translate(-4,2);
  g.fillStyle='#e0501c';g.strokeStyle=D;g.lineWidth=1.4;g.beginPath();g.moveTo(-16,-6);g.quadraticCurveTo(-30,-22,-34,-30);g.quadraticCurveTo(-22,-20,-8,-14);g.closePath();g.fillStyle='#fff1c9';g.fill();g.stroke();
  g.save();g.translate(-12,2);g.rotate(ang);g.fillStyle='#d9421a';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(14,5,38,3);g.lineTo(36,10);g.quadraticCurveTo(14,13,-2,9);g.closePath();g.fill();g.stroke();g.fillStyle='#fff6df';for(const x of[30,20,11]){g.beginPath();g.moveTo(x-3,2);g.lineTo(x+.5,-6);g.lineTo(x+3,2);g.closePath();g.fill();g.stroke();}g.restore();
  g.fillStyle='#3a0806';g.beginPath();g.moveTo(-12,2);g.lineTo(34,3);g.lineTo(32,3+22*Math.sin(ang));g.closePath();g.fill();
  const gr=g.createLinearGradient(-16,-18,30,0);gr.addColorStop(0,'#ffa23c');gr.addColorStop(1,'#d9421a');g.fillStyle=gr;g.beginPath();g.moveTo(-18,0);g.bezierCurveTo(-20,-14,-6,-22,6,-20);g.bezierCurveTo(16,-19,24,-14,36,-12);g.bezierCurveTo(44,-10,44,-2,38,2);g.lineTo(-8,3);g.bezierCurveTo(-14,3,-18,3,-18,0);g.closePath();g.fill();g.stroke();
  g.fillStyle='#fff6df';for(const[x,L]of[[34,11],[22,8],[12,6]]){g.beginPath();g.moveTo(x-4,2.5);g.lineTo(x+.8,2.5+L);g.lineTo(x+4,2);g.closePath();g.fill();g.stroke();}
  g.fillStyle='#fff2a0';g.beginPath();g.moveTo(2,-9);g.quadraticCurveTo(10,-15,20,-9);g.quadraticCurveTo(10,-5,2,-9);g.fill();g.stroke();g.fillStyle='#220504';g.beginPath();g.ellipse(11,-9.5,1.2,3,0,0,7);g.fill();
  g.beginPath();g.moveTo(0,-14);g.quadraticCurveTo(12,-17,22,-8);g.lineTo(20,-6);g.quadraticCurveTo(10,-12,0,-10);g.closePath();g.fillStyle='#b8300f';g.fill();g.stroke();g.restore();
  g.strokeStyle='rgba(255,243,196,'+(.9*op)+')';g.lineWidth=2;g.beginPath();g.arc(8,0,26,-.5,.5);g.stroke();},
 aliento(g,t){const N=14,L=52,hw=i=>(5+i/N*10)*(1+Math.sin(t*18+i)*.06);g.save();g.translate(-26,0);
  const P=(sc,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<=N;i++)g.lineTo(L*i/N,-hw(i)*sc);for(let i=N;i>=0;i--)g.lineTo(L*i/N,hw(i)*sc);g.closePath();g.fill();};
  P(1,'#b02212');P(.76,'#f66a1a');P(.5,'#ffbe40');P(.26,'#fff6d0');g.strokeStyle='rgba(60,10,6,.6)';g.lineWidth=1.1;g.beginPath();for(let i=0;i<=N;i++)g.lineTo(L*i/N,-hw(i));for(let i=N;i>=0;i--)g.lineTo(L*i/N,hw(i));g.closePath();g.stroke();
  g.fillStyle='#ffb04a';g.strokeStyle='#fff3c0';g.lineWidth=1.4;g.beginPath();g.arc(0,0,6+Math.sin(t*12),0,7);g.fill();g.stroke();g.restore();
  g.save();g.translate(27,0);const R=7+Math.sin(t*30)*1.5;g.beginPath();for(let i=0;i<12;i++){const an=i/12*6.283+t*3,rr=i%2?R*.5:R;i?g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr):g.moveTo(Math.cos(an)*rr,Math.sin(an)*rr);}g.closePath();g.fillStyle='#fff3c4';g.strokeStyle='#ff8a2a';g.lineWidth=1.6;g.fill();g.stroke();
  g.strokeStyle='#ffd24a';g.lineWidth=1.6;g.lineCap='round';for(let i=0;i<6;i++){const u=(t*2.6+i*.17)%1,an=2.2+i*.28;g.globalAlpha=1-u;g.beginPath();g.moveTo(Math.cos(an)*(6+u*10),Math.sin(an)*(6+u*10));g.lineTo(Math.cos(an)*(9+u*16),Math.sin(an)*(9+u*16));g.stroke();}g.restore();}
};
// ---- colocación y dibujo de todos los botones ----
IN.dibBotones=function(g,combustible,sobrecalent,aleteo,dash){const esb=DG.esbJ(),list=[],tst=C.modo==='test';
 list.push({k:'fuego',b:IN.bFuego,ic:esb?IN.ic.espada:IN.ic.fuego,c:['#ff9a3a','#a8200c','#ffd98a'],lis:esb||!sobrecalent,pres:IN.fire,sobre:sobrecalent&&!esb,arco:esb?undefined:combustible,arcoC:sobrecalent?'#ff6a5a':'#fff'});
 const dcd=esb?C.dashE.cd:C.dash.cd,dn=dr.dashC===undefined?1:dr.dashC|0,dm=dr.dMax||1;
 if(C.hab('dash'))list.push({k:esb?'dashE':'dash',b:IN.bDash,ic:esb?IN.ic.dashE:IN.ic.dash,c:['#6fd3ee','#1b6f96','#d6f1ff'],lis:dn>=1,frac:dash,seg:(1-dash)*dcd});
 if(!esb){
  if(C.hab('canon')){const lc=K.cd<=0&&!K.cargando&&!K.bola;list.push({k:'canon',b:IN.bCanon,ic:IN.ic.canon,c:['#ffa050','#8a1f12','#ffcf9a'],lis:lc,pres:K.cargando,carga:K.cargando?K.frac():0,arco:K.cargando?K.frac():undefined,arcoC:'#ffd35c',frac:K.cargando?undefined:1-K.cd/K.cdMax,seg:K.cargando?0:K.cd});}
  for(const n of IN.nuevas){if(!C.hab(n.k))continue;
   const h=TS.hab.find(q=>q.id===n.id),cd=TS.cd[n.id]||0;list.push({k:n.k,b:n.b,ic:IN.ic[n.k],c:n.c,lis:cd<=0,frac:1-cd/h.cd,seg:cd});}}
 for(const o of list)IN.boton(g,o.b,o);
 if(C.hab('dash')&&dm>1){const b=IN.bDash;for(let i=0;i<dm;i++){const x=b.x+(i-.5)*13,y=b.y-b.r-5;g.fillStyle=i<dn?'#bff0ff':'rgba(10,8,16,.7)';g.strokeStyle='#0d0a12';g.lineWidth=1.6;g.beginPath();g.arc(x,y,4.2,0,7);g.fill();g.stroke();}}
 if(!esb&&C.hab('garra')&&C.hab('mordida')){const b=IN.nuevas[0].b,cd=TS.cd.mor||0,x=b.x-b.r*.72,y=b.y-b.r*.78;g.fillStyle=cd<=0?'#ffe9d0':'#9a96a3';g.strokeStyle=cd<=0?'#0d0a12':'#3e3a48';g.lineWidth=1.6;g.beginPath();g.arc(x,y,7.5,0,7);g.fill();g.stroke();g.fillStyle=cd<=0?'#b3261a':'#5d5868';for(const q of[-3,3]){g.beginPath();g.moveTo(x+q-2.4,y-3);g.lineTo(x+q+2.4,y-3);g.lineTo(x+q,y+3.6);g.fill();}}
 if(!esb&&C.hab('canon')&&K.cargando){const b=IN.bCanon,tx='x'+K.mult().toFixed(1);g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=3;g.font='12px '+FT;g.textAlign='center';g.strokeText(tx,b.x,b.y-b.r-8);g.fillText(tx,b.x,b.y-b.r-8);}};
