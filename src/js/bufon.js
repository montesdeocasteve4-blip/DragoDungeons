// ===== EVENTO: EL BUFÓN (desde la oleada 6) =====
// Un bufón medieval (traje morado y amarillo, gorro de 3 puntas con cascabeles, gorguera blanca) que se TELETRANSPORTA y gasta bromas.
// Poca vida pero difícil de matar: al recibir un golpe desaparece en una nube de confeti y reaparece en otro sitio (enfriamiento BU.tpCd).
// Bromas: TARTA (lanza una tarta de crema: poco daño y te mancha la pantalla), CAJA SORPRESA (deja una caja que salta y empuja),
// ROBO (te quita oro y hace malabares con él: si lo matas te lo devuelve x2) y SEÑUELOS (2 copias falsas que revientan al tocarlas).
// Si no lo atrapas en BU.vidaT segundos se va riendo. En hs es un "héroe" más con tipo 'bufon' (sin cuerpo).
const BU={k:1.7,vel:84,tpCd:1.6,inv:.35,vidaT:40,fx:[],crema:0,
 chistes:['¡Ja, ja, ja!','¿Me buscabas?','¡Por aquí!','¡Cucú!','¡Fallaste!','¡Más fuego, lagartija!','¡Uy, casi!','¡Aquí no estoy!'],
 C:{M:'#7a3ab0',MO:'#3f1a66',A:'#f2c230',AO:'#9a6a0a',P:'#f2c8a0',PO:'#a86f48',G:'#e0a824'}};
BU.nuevo=function(falso,x,y){const o=C.estado.oleada,s=C.sala,m=1+.1*(o-1),v=falso?1:Math.round(C.heroe.vida*.55*m);
 const h={tipo:'bufon',falso:!!falso,x:x||s.x+s.w/2,y:y||s.y+60,vida:v,vidaMax:v,dm:m,t:0,flash:0,fc:0,face:1,kx:0,ky:0,muerto:false,est:'persigue',slot:0,
  ac:'pasea',acT:1.6+Math.random(),st:0,tp:0,tpT:0,inv:.6,sc:0,vivo:0,say:null,sayCd:1.5,carga:null,clon:false,mx:0,my:0,dest:null};
 if(!falso)MN.visto('h','bufon');
 h.dano=(d,c)=>{if(h.inv>0||h.tp||C.oculto())return;if(h.falso){h.vida=0;BU.poof(h.x,h.y,1);BU.texto(h,'¡Falso!','#d9a8ff');return;}
  h.vida-=d;if(!c){h.flash=.12;S.golpe&&S.golpe();}else if(h.fc<=0){h.flash=.08;h.fc=.35;}
  if(h.vida>0&&h.tpT<=0){h.tpT=BU.tpCd;BU.dice(h,['¡Ay!','¡Uy!','¡Cosquillas!','¡Ja!'],1);BU.salta(h);}};
 h.actualizar=dt=>BU.mueve(h,dt);h.dibujar=g=>BU.dibujar(g,h);return h;};
// ---- utilidades ----
BU.dice=(h,L,p)=>{if(h.sayCd>0||Math.random()>=p)return;h.say={txt:L[Math.floor(Math.random()*L.length)],t:0};h.sayCd=2.6;};
BU.texto=(h,txt,col)=>BU.fx.push({k:'txt',x:h.x,y:h.y-70,t:0,txt,col});
BU.poof=(x,y,n)=>{BU.fx.push({k:'poof',x,y:y-14,t:0});for(let i=0;i<(n?8:16);i++){const a=Math.random()*6.283,v=50+Math.random()*90;BU.fx.push({k:'conf',x,y:y-16,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-40,t:0,c:['#7a3ab0','#f2c230','#e8364f','#3a8cf0','#7ad04a'][i%5],r:Math.random()*6});}S.ctx&&S.ruidoFx&&S.ruidoFx(.18,900,2600,.25,'bandpass',.8);};
BU.objetivo=function(h){const a=C.salaDe(h.y);let ob=dr.espec?null:dr,bd=ob?Math.hypot(dr.x-h.x,dr.y-h.y)+(C.salaDe(dr.y)===a?0:600):1e9;
 for(const e of es){if(e.muerto||e.ctl||e.desp>0)continue;const q=Math.hypot(e.x-h.x,e.y-h.y)+(C.salaDe(e.y)===a?0:600)+60;if(q<bd){bd=q;ob=e;}}return ob;}; // prefiere al dragón
BU.sitio=function(h,cerca){const ob=cerca||BU.objetivo(h)||dr,k=Math.max(0,Math.min(C.estado.salas-1,C.salaDe(ob.y))),L=CU.limites(k),s=C.sala;let x=0,y=0;
 for(let i=0;i<10;i++){x=s.x+44+Math.random()*(s.w-88);y=L.t+20+Math.random()*Math.max(10,L.b-L.t-40);const d=Math.hypot(x-ob.x,y-ob.y);if(d>90&&d<220)break;}return{x,y};}; // reaparece en la sala de su objetivo, ni pegado ni lejos
BU.salta=function(h,dest){if(h.tp)return;h.tp=1;h.st=0;h.dest=dest||BU.sitio(h);BU.poof(h.x,h.y);}; // 1 = se esfuma, 2 = aparece
// ---- comportamiento ----
BU.mueve=function(h,dt){h.t+=dt;h.vivo+=dt;h.flash=Math.max(0,h.flash-dt);h.fc=Math.max(0,h.fc-dt);h.inv=Math.max(0,h.inv-dt);h.tpT=Math.max(0,h.tpT-dt);h.sayCd=Math.max(0,h.sayCd-dt);if(h.say){h.say.t+=dt;if(h.say.t>2)h.say=null;}
 h.kx=h.ky=0;h.stun=0;h.lento=0;h.mov=false;h.st+=dt;h.sc=Math.min(1,h.sc+dt*5);
 if(h.tp===1){h.sc=Math.max(0,1-h.st/.18);if(h.st>=.18){h.x=h.dest.x;h.y=h.dest.y;h.tp=2;h.st=0;BU.poof(h.x,h.y,1);}return;}
 if(h.tp===2){h.sc=Math.min(1,h.st/.2);if(h.st>=.2){h.tp=0;h.inv=BU.inv;h.ac='pasea';h.acT=.5+Math.random()*.6;if(Math.random()<.6)BU.dice(h,BU.chistes,1);}return;}
 const real=hs.find(q=>q.tipo==='bufon'&&!q.falso&&!q.muerto);
 if(h.falso&&!real){h.vida=0;BU.poof(h.x,h.y,1);return;} // sin el bufón de verdad, sus copias se esfuman
 if(!h.falso&&h.vivo>BU.vidaT){BU.vete(h);return;}
 const ob=BU.objetivo(h);if(!ob)return;const a=C.salaDe(h.y),mismo=C.salaDe(ob.y)===a,d=Math.hypot(ob.x-h.x,ob.y-h.y);
 if(!mismo&&h.ac==='pasea'){BU.salta(h,BU.sitio(h,ob));return;} // nunca anda por las puertas: salta directo a tu sala
 if(h.ac==='pasea'){h.acT-=dt; // da saltitos alrededor de su objetivo a media distancia
  const ang=Math.atan2(h.y-ob.y,h.x-ob.x)+dt*.9*(h.falso?-1:1),R=140,tx=ob.x+Math.cos(ang)*R,ty=ob.y+Math.sin(ang)*R*.7,ex=tx-h.x,ey=ty-h.y,l=Math.hypot(ex,ey)||1;
  if(l>6){const v=BU.vel*Math.min(1,l/40+.3);h.x+=ex/l*v*dt;h.y+=ey/l*v*dt;h.mov=true;}h.face=ob.x>h.x?1:-1;
  if(h.acT<=0)BU.elige(h,ob,d);}
 else if(h.ac==='tarta'){h.face=ob.x>h.x?1:-1;if(h.st>=.42&&!h.lanzo){h.lanzo=1;const T=Math.max(.45,d/260);BU.fx.push({k:'tarta',x:h.x+h.face*10,y:h.y-22,tx:ob.x,ty:ob.y,ob,t:0,T,d:C.heroe.dano*.7*h.dm});}if(h.st>=.75){h.ac='pasea';h.acT=1.4+Math.random();}}
 else if(h.ac==='caja'){if(h.st>=.35&&!h.lanzo){h.lanzo=1;BU.fx.push({k:'caja',x:ob.x+(Math.random()-.5)*30,y:ob.y+10,t:0,d:C.heroe.dano*1.3*h.dm});BU.dice(h,['¡Un regalo!','¡Ábrelo!'],1);}if(h.st>=.7){h.ac='pasea';h.acT=1.8+Math.random();}}
 else if(h.ac==='rie'){if(h.st>=1){h.ac='pasea';h.acT=1+Math.random();}}
 else if(h.ac==='roba'){if(h.st>=.6){const E=C.estado,oro=Math.min(E.oro,Math.max(20,Math.round(E.oro*.04)));if(oro>0){E.oro-=oro;h.carga={oro};C.guardar();txs.push({x:h.x,y:h.y-60,t:0,txt:'-'+oro});aviso={txt:'¡El Bufón te robó '+oro+' de oro! Atrápalo: te lo devuelve x2',t:3};BU.dice(h,['¡Gracias, lagartija!','¡Qué brillante!'],1);}h.ac='rie';h.st=0;}}
 // copias falsas: la primera vez que baja del 60% de vida
 if(!h.falso&&!h.clon&&h.vida<h.vidaMax*.6){h.clon=true;for(let i=0;i<2;i++){const p=BU.sitio(h),c=BU.nuevo(true,p.x,p.y);c.sc=0;c.vivo=0;hs.push(c);BU.poof(p.x,p.y,1);}BU.dice(h,['¿Cuál soy yo?','¡Adivina!'],1);h.sayCd=0;}
 const s=C.sala,yA=h.y;h.x=Math.max(s.x+16,Math.min(s.x+s.w-16,h.x));h.y=Math.max(s.y+26,Math.min(s.y+s.h-16,h.y));C.chocar(h,yA);};
BU.elige=function(h,ob,d){h.st=0;h.lanzo=0;const r=Math.random();
 if(h.falso){h.ac=r<.5?'rie':'pasea';h.acT=1.5;if(h.ac==='rie')BU.dice(h,BU.chistes,.8);return;} // las copias solo se ríen
 if(!h.carga&&C.estado.oro>40&&h.vivo>6&&r<.22){BU.salta(h,(()=>{const T=Pos.tesoro();return{x:T.x+(Math.random()<.5?-50:50),y:T.y-10};})());h.ac='roba';h.st=-.4;return;} // se planta junto a tu oro
 if(r<.5&&d<300){h.ac='tarta';BU.dice(h,['¡Tarta va!','¡Ñam!'],.7);}
 else if(r<.72){h.ac='caja';}
 else if(r<.86){h.ac='rie';BU.dice(h,BU.chistes,1);h.sayCd=0;}
 else{BU.salta(h);h.ac='pasea';}};
BU.vete=function(h){h.muerto=true;h.escapo=true;BU.poof(h.x,h.y);aviso={txt:h.carga?'¡El Bufón se fue riendo con '+h.carga.oro+' de oro!':'¡El Bufón se fue riendo!',t:2.8};for(const q of hs)if(q.tipo==='bufon'&&q.falso&&!q.muerto){q.muerto=true;BU.poof(q.x,q.y,1);}};
BU.cae=function(h){BU.poof(h.x,h.y);if(h.falso)return;const E=C.estado,b=15+E.oleada*3,dev=h.carga?h.carga.oro*2:0;E.oro+=b+dev;h.carga=null;
 txs.push({x:h.x,y:h.y-60,t:0,txt:'+'+(b+dev)+(dev?' (x2)':'')});aviso={txt:'¡Atrapaste al Bufón!'+(dev?' Te devuelve tu oro x2':''),t:2.6};S.moneda&&S.moneda();
 for(const q of hs)if(q.tipo==='bufon'&&q.falso&&!q.muerto){q.muerto=true;BU.poof(q.x,q.y,1);}C.guardar();};
// ---- efectos (tartas, cajas, confeti, textos) ----
BU.tick=function(dt){BU.crema=Math.max(0,BU.crema-dt);if(!BU.fx.length)return;
 for(const f of BU.fx){f.t+=dt;
  if(f.k==='tarta'&&!f.hit&&f.t>=f.T){f.hit=1;const o=f.ob;if(o&&!o.muerto&&Math.hypot(o.x-f.tx,o.y-f.ty)<40){o.dano&&o.dano(f.d);if(o===dr&&!dr.espec)BU.crema=2.4;BU.fx.push({k:'plaf',x:o.x,y:o.y-20,t:0,o});}else BU.fx.push({k:'plaf',x:f.tx,y:f.ty,t:0});S.golpe&&S.golpe();}
  if(f.k==='caja'&&!f.pop&&f.t>=1.4){f.pop=1;const R=56;if(!dr.espec&&Math.hypot(dr.x-f.x,dr.y-f.y)<R){dr.dano(f.d);empuja(dr,f.x,f.y+10,280);}for(const e of es)if(!e.muerto&&!e.ctl&&!(e.desp>0)&&Math.hypot(e.x-f.x,e.y-f.y)<R){e.dano(f.d);empuja(e,f.x,f.y+10,280);}S.choque&&S.choque();for(let i=0;i<8;i++){const a=Math.random()*6.283,v=60+Math.random()*80;BU.fx.push({k:'conf',x:f.x,y:f.y-26,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,t:0,c:['#7a3ab0','#f2c230','#e8364f'][i%3],r:i});}}
  if(f.k==='conf'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=160*dt;f.vx*=.98;}}
 BU.fx=BU.fx.filter(f=>f.k==='tarta'?!f.hit:f.k==='caja'?f.t<2.1:f.k==='conf'?f.t<1.1:f.k==='poof'?f.t<.5:f.k==='plaf'?f.t<1.6:f.t<1.2);};
BU.fxDib=function(g){if(!BU.fx.length)return;
 for(const f of BU.fx){g.save();
  if(f.k==='poof'){const q=f.t/.5;g.globalAlpha=1-q;for(let i=0;i<6;i++){const a=i*1.047+q,r=6+q*20;g.fillStyle=i%2?'#b48ae0':'#d9c8f0';g.beginPath();g.arc(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.7,8*(1-q*.5),0,7);g.fill();}
   g.fillStyle='#fff6c0';for(let i=0;i<4;i++){const a=i*1.57+q*3,r=10+q*28,x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a)*r*.7,s=4*(1-q);g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s*.3,y);g.lineTo(x,y+s);g.lineTo(x-s*.3,y);g.closePath();g.fill();g.beginPath();g.moveTo(x-s,y);g.lineTo(x,y+s*.3);g.lineTo(x+s,y);g.lineTo(x,y-s*.3);g.closePath();g.fill();}} // nube morada con destellos
  else if(f.k==='conf'){g.globalAlpha=Math.min(1,(1.1-f.t)*3);g.translate(f.x,f.y);g.rotate(f.r+f.t*9);g.fillStyle=f.c;g.fillRect(-2.2,-1.2,4.4,2.4);}
  else if(f.k==='tarta'){const q=f.t/f.T,x=f.x+(f.tx-f.x)*q,y=f.y+(f.ty-20-f.y)*q-Math.sin(q*Math.PI)*50;g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(f.x+(f.tx-f.x)*q,f.y+22+(f.ty-f.y)*q,7,2.5,0,0,7);g.fill();g.translate(x,y);g.rotate(q*7);BU.tartita(g);}
  else if(f.k==='plaf'){const q=Math.min(1,f.t/.15),x=f.o&&!f.o.muerto?f.o.x:f.x,y=f.o&&!f.o.muerto?f.o.y-20:f.y;g.globalAlpha=Math.min(1,(1.6-f.t)*2);g.translate(x,y);g.scale(q,q);g.fillStyle='#fffaf0';g.strokeStyle='#d8cfc0';g.lineWidth=1;
   g.beginPath();for(let i=0;i<10;i++){const a=i*.628,r=i%2?7:12;g.lineTo(Math.cos(a)*r,Math.sin(a)*r*.8);}g.closePath();g.fill();g.stroke();g.fillStyle='#e8364f';g.beginPath();g.arc(1,-2,2.4,0,7);g.fill();} // ¡plaf! crema con su cereza
  else if(f.k==='caja'){const pop=f.t>=1.4,sh=!pop&&f.t>.9?Math.sin(f.t*60)*1.4:0,q=pop?Math.min(1,(f.t-1.4)/.12):0;g.translate(f.x+sh,f.y);
   g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,2,14,4,0,0,7);g.fill();
   if(pop){g.strokeStyle='#9aa3ad';g.lineWidth=1.6;g.beginPath();for(let i=0;i<=8;i++)g.lineTo((i%2?4:-4)*q,-14-i*3.4*q);g.stroke();const hy=-14-30*q;g.beginPath();g.arc(0,hy,7,0,7);g.fillStyle=BU.C.P;g.fill();g.strokeStyle=BU.C.PO;g.lineWidth=1;g.stroke();g.fillStyle='#e8364f';g.beginPath();g.arc(1.5,hy+1,1.8,0,7);g.fill();g.fillStyle='#1b1b1b';g.fillRect(2.4,hy-3,1.4,1.8);g.fillRect(-2,hy-3,1.4,1.8);
    g.fillStyle=BU.C.M;g.beginPath();g.moveTo(-6,hy-4);g.lineTo(-10,hy-12);g.lineTo(0,hy-7);g.lineTo(10,hy-12);g.lineTo(6,hy-4);g.closePath();g.fill();g.fillStyle=BU.C.G;g.beginPath();g.arc(-10,hy-12,1.8,0,7);g.arc(10,hy-12,1.8,0,7);g.fill(); // ¡cucú!
    if(f.t<1.9){g.globalAlpha=1-(f.t-1.4)/.5;g.strokeStyle='#fff6c0';g.lineWidth=2.5;g.beginPath();g.ellipse(0,-6,20+(f.t-1.4)*60,8+(f.t-1.4)*24,0,0,7);g.stroke();g.globalAlpha=1;}}
   g.fillStyle=BU.C.M;g.beginPath();g.roundRect(-11,-16,22,16,2);g.fill();g.strokeStyle=BU.C.MO;g.lineWidth=1.2;g.stroke();g.fillStyle=BU.C.A;g.fillRect(-11,-10,22,3);g.fillRect(-1.5,-16,3,16);
   if(!pop){g.fillStyle=BU.C.A;g.beginPath();g.roundRect(-12,-19,24,4,1.5);g.fill();g.strokeStyle=BU.C.AO;g.stroke();g.strokeStyle='#9aa3ad';g.lineWidth=1.4;g.beginPath();g.arc(13,-8,3,0,5);g.stroke();} // tapa y manivela
   if(!pop){const a=1-f.t/1.4;g.fillStyle='rgba(255,90,80,'+(.35+.35*Math.sin(f.t*14))+')';g.beginPath();g.ellipse(0,2,56*(.4+.6*(1-a)),18*(.4+.6*(1-a)),0,0,7);g.fill();}} // zona de peligro que crece
  else if(f.k==='txt'){g.globalAlpha=Math.min(1,(1.2-f.t)*2);fx(g,f.txt,f.x,f.y-f.t*24,f.col,12,'center','rgba(0,0,0,.85)');}
  g.restore();}
 if(BU.crema>0&&!dr.espec){g.save();g.globalAlpha=Math.min(1,BU.crema);g.translate(dr.x,dr.y-30);g.fillStyle='#fffaf0';for(const[x,y,r]of[[-6,-6,7],[5,-9,6],[2,2,5]]){g.beginPath();g.arc(x,y,r,0,7);g.fill();}g.restore();}}; // crema en la cara del dragón
BU.tartita=g=>{g.fillStyle='#c89050';g.beginPath();g.ellipse(0,2,8,3.2,0,0,7);g.fill();g.strokeStyle='#7a5228';g.lineWidth=1;g.stroke();g.fillStyle='#fffaf0';g.beginPath();g.ellipse(0,0,7,3.4,0,Math.PI,0);g.fill();g.beginPath();g.arc(-3,-1.6,2.2,0,7);g.arc(3,-1.6,2.2,0,7);g.arc(0,-2.6,2.4,0,7);g.fill();g.fillStyle='#e8364f';g.beginPath();g.arc(0,-5,1.6,0,7);g.fill();};
// Crema en la pantalla: 3 manchas en los bordes (no en el centro) que se desvanecen.
BU.pantalla=function(g){if(BU.crema<=0)return;const a=Math.min(1,BU.crema/.8)*.9;g.save();g.globalAlpha=a;
 for(const[x,y,r]of[[30,190,40],[C.W-24,330,34],[46,470,30]]){g.fillStyle='#fffaf0';g.beginPath();for(let i=0;i<14;i++){const an=i*.4488,q=r*(i%2?.72:1)*(1+.08*Math.sin(i*3));g.lineTo(x+Math.cos(an)*q,y+Math.sin(an)*q);}g.closePath();g.fill();g.fillStyle='rgba(220,210,190,.6)';g.beginPath();g.arc(x+r*.2,y+r*.25,r*.35,0,7);g.fill();g.fillStyle='#e8364f';g.beginPath();g.arc(x-r*.15,y-r*.2,r*.16,0,7);g.fill();}
 g.restore();};
// ---- dibujo del bufón (mismo cuerpo chibi que los héroes: cabeza grande, ojo, mejilla) ----
BU.cuerpo=function(ctx,h){const c=BU.C,t=h.t,mov=h.mov,hop=mov?Math.abs(Math.sin(t*9))*3:0,step=mov?Math.sin(t*9)*2:0,rie=h.ac==='rie',sh=rie?Math.sin(t*40)*1.1:0,sw=Math.sin(t*6);
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,12,10,3.5,0,0,7);ctx.fill();
 ctx.translate(sh,-hop);
 for(const[s,col,oc]of[[-1,c.M,c.MO],[1,c.A,c.AO]]){const x=s<0?-4+step:1-step;ctx.fillStyle=col;ctx.fillRect(x,5,3,6);ctx.strokeStyle=oc;ctx.lineWidth=.8;ctx.strokeRect(x,5,3,6); // mallas de dos colores
  ctx.beginPath();ctx.moveTo(x-.5,10.5);ctx.lineTo(x+3.5,10.5);ctx.lineTo(x+6,9);ctx.quadraticCurveTo(x+8,7,x+7,5.6);ctx.quadraticCurveTo(x+6,8.6,x+3.5,12.6);ctx.lineTo(x-.5,12.6);ctx.closePath();ctx.fillStyle=s<0?c.A:c.M;ctx.fill();ctx.strokeStyle=s<0?c.AO:c.MO;ctx.stroke(); // zapatos con punta enroscada
  ctx.beginPath();ctx.arc(x+7,5.4,1.2,0,7);ctx.fillStyle=c.G;ctx.fill();}
 ctx.save();ctx.beginPath();ctx.roundRect(-6,-5,12,12,3);ctx.clip();ctx.fillStyle=c.M;ctx.fillRect(-6,-5,6,12);ctx.fillStyle=c.A;ctx.fillRect(0,-5,6,12);
 ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(-4.5,-4,2,6);ctx.restore();ctx.beginPath();ctx.roundRect(-6,-5,12,12,3);ctx.strokeStyle=c.MO;ctx.lineWidth=1;ctx.stroke(); // jubón partido
 for(let i=0;i<4;i++){const x=-6+i*3;ctx.beginPath();ctx.moveTo(x,6);ctx.lineTo(x+1.5,9);ctx.lineTo(x+3,6);ctx.closePath();ctx.fillStyle=i%2?c.M:c.A;ctx.fill();} // borde en picos
 ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(1.8,.6);ctx.lineTo(0,3.2);ctx.lineTo(-1.8,.6);ctx.closePath();ctx.fillStyle='#e8364f';ctx.fill(); // rombo rojo
 const lz=h.ac==='tarta'&&h.st<.45,arm=lz?-Math.min(1,h.st/.42):0; // brazo: echa atrás la tarta y la lanza
 ctx.save();ctx.translate(-3,-2);ctx.rotate(-.4+arm*2.2);ctx.fillStyle=c.M;ctx.fillRect(-1.3,0,2.6,5);ctx.beginPath();ctx.arc(0,6,1.8,0,7);ctx.fillStyle=c.P;ctx.fill();if(lz){ctx.translate(0,8);ctx.scale(.7,.7);BU.tartita(ctx);}ctx.restore();
 ctx.beginPath();ctx.arc(6,1+(rie?Math.sin(t*20)*1.5:0),1.8,0,7);ctx.fillStyle=c.P;ctx.fill(); // mano de delante
 for(let i=0;i<7;i++){const a=Math.PI*(1.05+i*.15);ctx.beginPath();ctx.arc(Math.cos(a)*-6,-5+Math.sin(a)*-1.2,2,0,7);ctx.fillStyle='#fffaf0';ctx.fill();ctx.strokeStyle='#c8c0b0';ctx.lineWidth=.5;ctx.stroke();} // gorguera
 ctx.fillStyle=c.P;ctx.beginPath();ctx.arc(0,-10,5,0,7);ctx.fill();ctx.strokeStyle=c.PO;ctx.lineWidth=.9;ctx.stroke();
 ctx.fillStyle='rgba(255,120,120,.5)';ctx.beginPath();ctx.ellipse(3,-8,1.7,1.1,0,0,7);ctx.fill();
 ctx.strokeStyle='#1b1b1b';ctx.lineWidth=.9;ctx.lineCap='round';if(rie||h.tp){ctx.beginPath();ctx.arc(2.6,-10.4,1.2,Math.PI*1.1,Math.PI*1.9);ctx.stroke();}else{ctx.fillStyle='#1b1b1b';ctx.fillRect(2,-11,1.6,2);ctx.beginPath();ctx.moveTo(1.4,-12.6);ctx.lineTo(4,-12.2);ctx.stroke();} // ojo pícaro (cerrado al reír)
 ctx.beginPath();if(rie){ctx.ellipse(2.8,-6.6,1.8,1.4,0,0,7);ctx.fillStyle='#5a1a1a';ctx.fill();}else{ctx.moveTo(.6,-7.4);ctx.quadraticCurveTo(3,-5.4,4.6,-7.8);ctx.stroke();} // sonrisa
 ctx.save();ctx.translate(0,-13.4);ctx.beginPath();ctx.ellipse(0,0,5.4,1.5,0,0,7);ctx.fillStyle=c.G;ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=.8;ctx.stroke(); // gorro de 3 puntas con cascabeles
 for(const[ex,ey,col,oc]of[[-12,3+sw,c.M,c.MO],[-7,-9+sw*.5,c.A,c.AO],[11,2-sw,c.M,c.MO]]){ctx.beginPath();ctx.moveTo(-4,-1);ctx.quadraticCurveTo(ex*.4,ey-8,ex,ey);ctx.quadraticCurveTo(ex*.3,ey-2,4,-1);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=oc;ctx.lineWidth=.8;ctx.stroke();
  ctx.beginPath();ctx.arc(ex,ey+1.6,1.9,0,7);ctx.fillStyle=c.G;ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=.6;ctx.stroke();}
 ctx.restore();
 if(h.carga){for(let i=0;i<3;i++){const q=(t*1.6+i/3)%1,x=-8+q*16,y=-28-Math.sin(q*Math.PI)*12;D.moneda(ctx,x,y,.8);}}}; // malabares con tu oro
BU.dibujar=function(g,h){if(h.muerto)return;const k=BU.k,sc=h.sc,hx=h.x,hy=h.y-12*k;
 if(sc<=.02)return;const f=c=>{c.save();c.scale(h.face,1);c.scale(sc,1+(1-sc)*.8);BU.cuerpo(c,h);c.restore();};
 if(h.flash>0)D.destello(g,hx,hy,k,70,80,f,h.t);else{g.save();g.translate(hx,hy);g.scale(k,k);f(g);g.restore();}
 if(h.inv>0&&!h.falso){g.save();g.globalAlpha=h.inv/BU.inv*.6;g.strokeStyle='#d9a8ff';g.lineWidth=2;g.beginPath();g.ellipse(h.x,h.y+2,16,6,0,0,7);g.stroke();g.restore();}
 if(!h.falso&&h.vida<h.vidaMax){const w=28,y0=h.y-60;rr(g,h.x-w/2,y0,w,5,2.5,'#1d1a22','#000',.8);rr(g,h.x-w/2+1,y0+1,(w-2)*Math.max(0,h.vida/h.vidaMax),3,1.5,'#d9a8ff');}
 if(h.say&&!h.tp){const tx=h.say.txt;g.save();g.font='10px '+FT;const w=g.measureText(tx).width+14,x=h.x-w/2,y=h.y-88;g.globalAlpha=Math.min(1,(2-h.say.t)*3,h.say.t*8+.2);
  g.fillStyle='#fff6fd';g.strokeStyle=BU.C.MO;g.lineWidth=1.4;g.beginPath();g.roundRect(x,y,w,17,7);g.fill();g.stroke();g.beginPath();g.moveTo(h.x-3,y+16);g.lineTo(h.x,y+22);g.lineTo(h.x+4,y+16);g.fill();g.fillStyle=BU.C.MO;g.textAlign='center';g.fillText(tx,h.x,y+12);g.restore();}}; // globo de chiste
BU.icono=g=>{g.save();g.translate(0,3.8);g.scale(.55,.55);BU.cuerpo(g,{t:0,mov:false,ac:'pasea',st:0,tp:0});g.restore();}; // para la colección de EVENTOS
