// Piezas del cuerpo caído, el esqueleto y el esbirro (mismo estilo: formas planas, contorno oscuro, luz arriba-izquierda).
const HU={b:'#e9e1c8',s:'#b9ad8c',l:'#2c261c',v:'#7dff8a',tun:'#3f62b8',tunO:'#1f2f66',cas:'#9aa4ac',casO:'#454c52'};
function hueso(g,x1,y1,x2,y2,w){g.lineCap='round';g.strokeStyle=HU.l;g.lineWidth=w+2.4;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
 g.strokeStyle=HU.b;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
 g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=w*.3;g.beginPath();g.moveTo(x1-.6,y1-.6);g.lineTo(x2-.6,y2-.6);g.stroke();}
// Cráneo de frente (cabeza redonda como la original), centrado en (x,y), radio r. vivo=true: ojos verdes (solo esbirros revividos).
D.craneo=function(g,x,y,r,vivo){
 g.save();g.translate(x,y);g.scale(r/9,r/9);
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,10,9,3,0,0,7);g.fill();
 const gr=g.createLinearGradient(-8,-9,8,11);gr.addColorStop(0,'#f7f1dc');gr.addColorStop(1,HU.s);
 g.beginPath();g.arc(0,-1,9,0,7);g.fillStyle=gr;g.fill();g.strokeStyle=HU.l;g.lineWidth=1.6;g.stroke();
 for(const s of[-1,1]){elip(g,s*3.6,-1.5,2.7,3.2,'#14110c');if(vivo){g.fillStyle=HU.v;g.beginPath();g.arc(s*3.6,-1,.9,0,7);g.fill();}}
 g.beginPath();g.moveTo(0,2);g.lineTo(-1.2,4);g.lineTo(1.2,4);g.closePath();g.fillStyle='#14110c';g.fill();
 // dientes tallados en el hueso: borde de abajo redondeado (festón) y separaciones cortas
 g.strokeStyle='rgba(44,38,28,.85)';g.lineWidth=.9;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-4.4,6.6);
 for(let i=0;i<4;i++){const x=-4.4+i*2.2;g.quadraticCurveTo(x+1.1,8.6,x+2.2,6.6);}g.stroke();
 g.strokeStyle='rgba(44,38,28,.45)';g.lineWidth=.7;g.beginPath();for(const x of[-2.2,0,2.2]){g.moveTo(x,5.6);g.lineTo(x,6.6);}g.stroke();
 g.restore();};
// Esqueleto de pie (coordenadas del soldado: pies en y=12). o: st=paso, a=ángulo de la espada (null = sin espada), vivo=ojos verdes, ropa=0 nada | 1 túnica y casco | 2 restos de tela.
D.esqHuesos=function(g,o){const st=o.st||0,lzT=!!o.lanza,arT=!!o.arq;
 if(o.jefe){g.beginPath();g.moveTo(-5,-9);g.lineTo(5,-9);g.lineTo(9,9);g.lineTo(5,6);g.lineTo(1,10.5);g.lineTo(-3,6);g.lineTo(-9,9);g.closePath();g.fillStyle='#7a1a2a';g.fill();g.strokeStyle='#3f0c16';g.lineWidth=1;g.stroke();} // jirones de su capa
 hueso(g,-2,5,-3+st,11.5,2.2);hueso(g,2,5,3-st,11.5,2.2);elip(g,-3+st,12,2.6,1.4,HU.b,HU.l,1.1);elip(g,3-st,12,2.6,1.4,HU.b,HU.l,1.1);
 elip(g,0,4.5,5,2.4,HU.b,HU.l,1.3);
 rr(g,-5.5,-9,11,13,4,HU.s,HU.l,1.4);g.strokeStyle=HU.l;g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-4.2,-5.6+i*3.4);g.lineTo(4.2,-5.6+i*3.4);g.stroke();}
 g.beginPath();g.moveTo(0,-9);g.lineTo(0,4);g.stroke();
 if(o.ropa===1){rr(g,-6.5,-9.5,13,12,3,lzT?'#4f7f3a':arT?'#4f9a3e':o.esc?'#d9772a':HU.tun,lzT?'#2f5a24':arT?'#2f6a24':o.esc?'#8f4a12':HU.tunO,1.4);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-5,-8.5,10,2);}
 if(o.ropa===2){g.beginPath();g.moveTo(-5,-9);g.lineTo(2,-10);g.lineTo(5,-4);g.lineTo(0,-2);g.lineTo(-4,-5);g.closePath();g.fillStyle=lzT?'#4f7f3a':arT?'#4f9a3e':o.esc?'#d9772a':HU.tun;g.fill();g.strokeStyle=lzT?'#2f5a24':arT?'#2f6a24':o.esc?'#8f4a12':HU.tunO;g.lineWidth=1.2;g.stroke();}
 hueso(g,-5,-7,-9,0,2);elip(g,-9.4,1,1.6,1.6,HU.b,HU.l,1);
 const lz=!!o.lanza,a=lz?(o.aim==null?-.15:o.aim):(o.a==null?1.3:o.a),hx=5+Math.cos(a)*4,hy=-6+Math.sin(a)*4;
 hueso(g,5,-7,hx,hy,2);
 if(lz){g.save();g.translate(hx,hy);g.rotate(a);g.translate(o.off||0,0);rr(g,-6,-1,36,2,1,'#7a5230','#4a2f18',.8);g.fillStyle='#4f7f3a';g.fillRect(25,-2.2,2.4,4.4);g.fillStyle='#e8eef4';g.beginPath();g.moveTo(30,-2.6);g.lineTo(39,0);g.lineTo(30,2.6);g.closePath();g.fill();g.strokeStyle='#6f7a86';g.lineWidth=.7;g.stroke();g.restore();} // lanza
 else if(o.arq){const pull=o.pull||0;g.save();g.translate(hx+3,hy);g.lineCap='round';g.strokeStyle='#4a2f18';g.lineWidth=3.2;g.beginPath();g.arc(-2,0,11,-1.1,1.1);g.stroke();g.strokeStyle='#a87a42';g.lineWidth=1.8;g.beginPath();g.arc(-2,0,11,-1.1,1.1);g.stroke();const ex=-2+11*Math.cos(1.1),ey=11*Math.sin(1.1),mx=ex-8*pull;g.strokeStyle='#f4ecd0';g.lineWidth=.8;g.beginPath();g.moveTo(ex,-ey);g.lineTo(mx,0);g.lineTo(ex,ey);g.stroke();if(pull){g.strokeStyle='#7a5230';g.lineWidth=1.2;g.beginPath();g.moveTo(mx,0);g.lineTo(mx+14,0);g.stroke();g.fillStyle='#e8eef4';g.beginPath();g.moveTo(mx+13,-2);g.lineTo(mx+18,0);g.lineTo(mx+13,2);g.fill();}g.restore();}
 else if(o.a!=null&&!o.esc){g.save();g.translate(hx,hy);g.rotate(a);g.lineCap='round';g.strokeStyle=HU.casO;g.lineWidth=4;g.beginPath();g.moveTo(0,0);g.lineTo(13,0);g.stroke();g.strokeStyle='#b4a89a';g.lineWidth=2.2;g.beginPath();g.moveTo(0,0);g.lineTo(13,0);g.stroke();
  g.strokeStyle='#5a3a1c';g.lineWidth=3;g.beginPath();g.moveTo(1,-3);g.lineTo(1,3);g.stroke();g.restore();}
 if(o.esc){g.save();g.translate(-6.5+13.5*(o.up||0),1-5*(o.up||0));g.beginPath();g.arc(0,0,5.6,0,7);g.fillStyle='#8a5a2a';g.fill();g.strokeStyle='#4a2f18';g.lineWidth=1;g.stroke();g.strokeStyle='#9aa3ad';g.lineWidth=1.3;g.beginPath();g.arc(0,0,4.5,0,7);g.stroke();g.beginPath();g.arc(0,0,1.9,0,7);g.fillStyle='#c8d0d8';g.fill();g.restore();} // escudo redondo (Escudero)
 if(o.esc&&o.a!=null){g.save();g.translate(hx,hy);g.rotate(a);g.translate((o.off||0)*.5,0);g.fillStyle='#6b4a2a';g.fillRect(-2.6,-1.2,5,2.4);g.beginPath();g.arc(-2.8,0,1.4,0,7);g.fillStyle='#d4a020';g.fill();g.fillStyle='#d4a020';g.fillRect(2,-3.4,2,6.8);g.strokeStyle='#8f640c';g.lineWidth=.6;g.strokeRect(2,-3.4,2,6.8);g.beginPath();g.moveTo(4,-1.9);g.lineTo(14,-1.7);g.lineTo(19,0);g.lineTo(14,1.7);g.lineTo(4,1.9);g.closePath();g.fillStyle='#eef3f8';g.fill();g.strokeStyle='#6f7a86';g.lineWidth=.8;g.stroke();g.fillStyle='#aab4be';g.fillRect(4.4,.2,11,1.1);g.restore();} // daga al frente, sobre el escudo
 D.craneo(g,0,-15.8,7.6,!!o.vivo);
 if(o.esc&&!o.ropa&&o.vivo){g.fillStyle='#d9772a';g.beginPath();g.moveTo(-4,-8.5);g.lineTo(4,-8.5);g.lineTo(2.4,-4.6);g.lineTo(-2.4,-3.6);g.closePath();g.fill();g.strokeStyle='#8f4a12';g.lineWidth=.8;g.stroke();} // jirón naranja de su túnica
 if(o.esc&&(o.vivo||o.ropa===1)){g.beginPath();g.moveTo(-1.5,-22.6);g.quadraticCurveTo(-3.5,-30,-9,-27.5);g.quadraticCurveTo(-5,-27,-1.5,-24);g.fillStyle='#f0a030';g.fill();g.strokeStyle='#9a5a10';g.lineWidth=.7;g.stroke();} // solo la pluma naranja (sin casco)
 if(lzT&&o.ropa!==1){g.fillStyle='#4f7f3a';g.beginPath();g.moveTo(-4,-8.5);g.lineTo(4,-8.5);g.lineTo(2,-5);g.lineTo(-2,-4);g.closePath();g.fill();g.strokeStyle='#2f5a24';g.lineWidth=.8;g.stroke();} // jirón verde de su túnica
 if(lzT){g.fillStyle='#f0b030';g.beginPath();g.ellipse(-2,-23.4,3.6,1.7,-.5,0,7);g.fill();g.strokeStyle='#9a6a14';g.lineWidth=.8;g.stroke();} // el penacho dorado sobrevive
 if(o.jefe){elip(g,-6.8,-8,2.6,2.2,'#e0a824','#8f640c',.9);elip(g,6.8,-8,2.6,2.2,'#e0a824','#8f640c',.9);g.beginPath();g.moveTo(-6,-21);g.lineTo(-6.6,-26.4);g.lineTo(-3,-23.6);g.lineTo(0,-28);g.lineTo(3,-23.6);g.lineTo(6.6,-26.4);g.lineTo(6,-21);g.closePath();g.fillStyle='#e0a824';g.fill();g.strokeStyle='#8f640c';g.lineWidth=.9;g.stroke();} // hombreras y corona
 if(o.ropa===1&&!o.esc){g.beginPath();g.arc(0,-17.6,7.4,Math.PI,0);g.closePath();g.fillStyle=HU.cas;g.fill();g.strokeStyle=HU.casO;g.lineWidth=1.3;g.stroke();}
 if(arT){g.beginPath();g.moveTo(-1.5,-22.6);g.quadraticCurveTo(-5,-30,-10,-26);g.quadraticCurveTo(-5,-26.4,-1.5,-22.6);g.fillStyle='#e8364f';g.fill();g.strokeStyle='#8f1e30';g.lineWidth=.8;g.stroke();}}; // pluma roja: distingue al arquero
// Cuerpo caído: misma pose que el soldado al caer (tendido de lado). etapa 0: soldado; 1: esqueleto con túnica y casco; 2: restos de tela; 3: solo huesos.
D.cadaver=function(g,c,etapa){const k=C.heroe.k*(c.t==='jefe'?1.25:1),f=c.f||1;
 g.save();g.translate(c.x,c.y-6*k);g.scale(k*f,k);g.rotate(Math.PI/2);
 if(etapa===0)dibH(c.t)(g,{x:0,y:0,face:1,vx:0,vy:0,t:0,state:'walk',st:0});
 else{g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,12,10,3.5,0,0,7);g.fill();D.esqHuesos(g,{ropa:etapa===1?1:etapa===2?2:0,lanza:c.t==='lanza',jefe:c.t==='jefe',arq:c.t==='arquero',esc:c.t==='escudo',off:-15});}
 g.restore();};
// Esbirro: esqueleto de pie. e.est: 'sigue' | 'alza' | 'tajo' | 'recupera'
D.esbirro=function(g,e){const k=e.k||1.55,mov=e.mov,bob=mov?Math.abs(Math.sin(e.t*10))*1.4:(Math.sin(e.t*3+(e.idx||0))*.5+.5)*.9,st=mov?Math.sin(e.t*10)*2:0;
 g.save();g.translate(e.x,e.y-12*k);g.scale(k,k);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,12,10,3.5,0,0,7);g.fill();
 g.strokeStyle='rgba(125,255,138,.55)';g.lineWidth=1.4;g.beginPath();g.ellipse(0,12,11,4,0,0,7);g.stroke(); // aro verde: es aliado
 g.scale(e.face,1);g.translate(0,-bob);if(e.desp>0){const q=Math.min(1,e.desp/1.5);g.translate(0,7*q*q);g.rotate(q*q*1.5708);} // se levanta del suelo
 const pa=e.pa||0,ez=x=>x*x*(3-2*x);let a=-.35+(mov?0:Math.sin(e.t*2.4+(e.idx||0))*.1),off=0,lean=0,pull=0,up=0; // ataque en 3 tiempos con progreso (pa 0..1): carga hacia atrás, golpe veloz con avance, recupera suave
 if(e.est==='alza'){const q=ez(pa);a=-.35-1.9*q;off=-8*q;lean=-1.8*q;pull=q;up=q;}
 else if(e.est==='tajo'){up=1;a=-2.25+3.5*pa;off=-8+20*pa;lean=-1.8+5.6*pa;}
 else if(e.est==='recupera'){const q=1-(1-pa)*(1-pa);up=1-q;a=1.25-1.6*q;off=12*(1-q);lean=3.8*(1-q);}
 g.translate(lean,0);
 D.esqHuesos(g,{st,vivo:true,lanza:e.lanza,jefe:e.jefe,arq:e.arq,esc:e.esc,up,off,a,pull,aim:e.aim});
 if(e.est==='tajo'&&!e.lanza&&!e.arq){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.arc(5,-7,16,-2.25,a);g.stroke();}
 if(e.est==='tajo'&&e.lanza){g.strokeStyle='rgba(255,255,255,.65)';g.lineWidth=1.8;g.save();g.translate(5,-6);g.rotate(e.aim==null?-.15:e.aim);g.beginPath();g.moveTo(10,0);g.lineTo(30,0);g.moveTo(14,-3);g.lineTo(32,-3);g.stroke();g.restore();}
 g.restore();};

// ===== PERRO ESQUELETO (mascota) =====
// Perro pequeño hecho de huesos, mismo estilo que los esbirros: calavera con ojos verdes, orejas puntiagudas, collar rojo con chapa, costillar con cavidad oscura, columna de vértebras, cola que se menea y patas de hueso.
// p: x,y (pies), face, t, mov (camina), est: 'idle' | 'dig' (escarba) | 'bite' (muerde, pa 0..1)
D.perro=function(g,p){const t=p.t||0,mov=!!p.mov,dig=p.est==='dig',bite=p.est==='bite',pa=p.pa||0;
 const bob=mov?Math.abs(Math.sin(t*14))*1.1:(dig?0:Math.sin(t*3)*.3);
 let lx=0;if(bite)lx=pa<.35?-3*pa/.35:pa<.6?-3+11*(pa-.35)/.25:8*(1-(pa-.6)/.4); // estocada hacia delante
 const jaw=bite?Math.sin(Math.max(0,Math.min(1,(pa-.3)/.4))*Math.PI)*.7:(dig?.05:.1+.08*Math.sin(t*7)); // mandíbula
 g.save();g.translate(p.x,p.y);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,1,15,4,0,0,7);g.fill();
 g.strokeStyle='rgba(125,255,138,.55)';g.lineWidth=1.2;g.beginPath();g.ellipse(0,1,16.5,4.8,0,0,7);g.stroke(); // aro verde: es aliado
 g.scale(p.face||1,1);g.translate(lx,-bob);
 const leg=(x0,ph,front,far)=>{const sw=mov?Math.sin(t*14+ph)*3.4:0,sc=dig&&front?Math.sin(t*20+ph)*3:0;g.save();if(far)g.globalAlpha=.7;
  const kx=x0+(front?1:-1.6)+sw*.4,ky=-5,fx=x0+(front?1.5:-3)+sw+sc,fy=-.6-(mov?Math.max(0,Math.cos(t*14+ph))*1.6:0)-(dig&&front?Math.max(0,sc)*.5:0);
  hueso(g,x0,-10,kx,ky,1.7);hueso(g,kx,ky,fx,fy,1.5);elip(g,fx+.8,fy+.3,2.1,1.2,HU.b,HU.l,1); // pata: hueso del muslo, de la espinilla y almohadilla
  g.fillStyle=HU.l;for(const q of[-.4,.7,1.8]){g.beginPath();g.arc(fx+1.9+q*.3,fy+.9,.28,0,7);g.fill();} // uñas
  g.restore();};
 leg(-8,Math.PI,false,true);leg(7,0,true,true);
 // cola de vértebras que se menea
 {let x=-11.5,y=-12.6,a=-.85;for(let i=0;i<6;i++){a+=Math.sin(t*(mov?13:6)+i*.7)*.14;const nx=x+Math.cos(a-Math.PI)*-2.5*-1,ny=y+Math.sin(a)*2.5;
   hueso(g,x,y,x-Math.cos(a)*2.1,y+Math.sin(a)*2.1,1.5-i*.16);x-=Math.cos(a)*2.1;y+=Math.sin(a)*2.1;}}
 // cavidad del pecho oscura + costillas (4) + esternón
 g.fillStyle='rgba(36,30,22,.78)';g.beginPath();g.ellipse(1.5,-9,8.6,4.6,0,0,7);g.fill();
 for(let i=0;i<4;i++){const x=-4.5+i*3.3,sw=mov?Math.sin(t*14+i)*.25:Math.sin(t*3+i)*.2;g.lineCap='round';
  g.strokeStyle=HU.l;g.lineWidth=2.5;g.beginPath();g.moveTo(x,-12.6);g.quadraticCurveTo(x+2.6,-8.4,x+.8+sw,-5.2);g.stroke();
  g.strokeStyle=HU.b;g.lineWidth=1.3;g.beginPath();g.moveTo(x,-12.6);g.quadraticCurveTo(x+2.6,-8.4,x+.8+sw,-5.2);g.stroke();}
 g.strokeStyle='rgba(233,225,200,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(-5,-5.4);g.lineTo(7,-5.8);g.stroke();
 // columna (vértebras) y pelvis
 for(let i=0;i<8;i++){const x=-10+i*2.5,y=-12.4-Math.sin(i/7*Math.PI)*1.3;elip(g,x,y,1.6,1.4,HU.b,HU.l,.9);}
 elip(g,-10,-10.4,3.2,3.9,HU.b,HU.l,1.2);elip(g,-10.6,-10.8,1.1,1.2,'#14110c');
 // patas cercanas
 leg(-9.5,0,false,false);leg(5.5,Math.PI,true,false);
 // cuello + cabeza (baja al escarbar)
 const hx=14+(dig?3:0),hy=-18+(dig?6.5:0)+(bite?1:0),tilt=dig?.5:(bite?-.08:Math.sin(t*2.2)*.04);
 hueso(g,8,-13.5,hx-3,hy+2.4,2.2);elip(g,10.5,-14.5,1.6,1.5,HU.b,HU.l,.9);
 // collar rojo con chapa dorada
 g.save();g.translate(10.8,hy+(dig?-1.5:1.8)+4.6);g.rotate(dig?.9:.35);rr(g,-1.5,-4.6,3.2,7.6,1.4,'#d8363f','#6a1018',1);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-1,-4,.8,5.4);g.restore();
 {const cx=11.6+(dig?3.6:0),cy=-12.2+(dig?3:0)+Math.sin(t*6)*.4;g.beginPath();g.arc(cx,cy+1.2,1.6,0,7);g.fillStyle='#f0c040';g.fill();g.strokeStyle='#8f640c';g.lineWidth=.8;g.stroke();}
 g.save();g.translate(hx,hy);g.rotate(tilt);
 // orejas puntiagudas (la lejana más oscura)
 for(const[ox,dk]of[[-3.6,true],[-.6,false]]){g.save();if(dk)g.globalAlpha=.75;g.beginPath();g.moveTo(ox-1.6,-2.6);g.lineTo(ox-2.4+(dk?-1:0),-9.4);g.lineTo(ox+2.4,-3.4);g.closePath();g.fillStyle=HU.b;g.fill();g.strokeStyle=HU.l;g.lineWidth=1.1;g.lineJoin='round';g.stroke();
  g.beginPath();g.moveTo(ox-.9,-3.4);g.lineTo(ox-1.7+(dk?-1:0),-7.6);g.lineTo(ox+1,-4);g.closePath();g.fillStyle='#4a3f30';g.fill();g.restore();}
 // mandíbula inferior (se abre) con dientes
 g.save();g.translate(1.6,3.4);g.rotate(jaw);rr(g,-1,-.2,10,2.3,1.1,HU.s,HU.l,1);g.fillStyle='#f4efe0';for(const q of[2.4,5,7.6]){g.beginPath();g.moveTo(q-.9,-.2);g.lineTo(q,-1.7);g.lineTo(q+.9,-.2);g.fill();}g.restore();
 // cráneo + hocico
 rr(g,2.4,-1.6,10,4.2,2,HU.b,HU.l,1.2); // hocico
 const gr=g.createLinearGradient(-5,-6,5,5);gr.addColorStop(0,'#f7f1dc');gr.addColorStop(1,HU.s);g.beginPath();g.ellipse(0,-.4,5.4,4.8,0,0,7);g.fillStyle=gr;g.fill();g.strokeStyle=HU.l;g.lineWidth=1.3;g.stroke();
 g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(-1.8,-3.2,1.8,.9,-.5,0,7);g.fill();
 elip(g,11.6,-.4,1.5,1.1,'#14110c'); // nariz
 g.fillStyle='#f4efe0';for(const q of[5.4,8.2]){g.beginPath();g.moveTo(q-.9,2.6);g.lineTo(q,4.3);g.lineTo(q+.9,2.6);g.fill();} // colmillos superiores
 g.strokeStyle='rgba(44,38,28,.6)';g.lineWidth=.7;g.beginPath();g.moveTo(-2,-4.2);g.lineTo(-.8,-2.4);g.lineTo(-2.2,-1.4);g.stroke(); // grieta
 elip(g,2,-1.2,2.2,2,'#14110c');g.fillStyle=HU.v;g.beginPath();g.arc(2.4,-1.2,.95,0,7);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(2,-1.7,.32,0,7);g.fill(); // ojo verde brillante
 g.strokeStyle=HU.l;g.lineWidth=1;g.lineCap='round';g.beginPath();g.moveTo(.2,-3.4);g.lineTo(4.4,-2.9);g.stroke(); // ceja
 g.restore();
 // tierra y chispas de alma al escarbar
 if(dig){for(let i=0;i<5;i++){const q=(t*2.4+i*.37)%1;g.fillStyle='rgba(125,255,138,'+(.8*(1-q)).toFixed(2)+')';g.beginPath();g.arc(17+Math.sin(i*2.3)*4+q*3,-2-q*10,1.3*(1-q*.4),0,7);g.fill();}
  for(let i=0;i<4;i++){const q=(t*3+i*.29)%1;g.fillStyle='rgba(110,90,60,'+(.9*(1-q)).toFixed(2)+')';g.beginPath();g.arc(20+q*8-i,-1-Math.sin(q*3.14)*6,1.2,0,7);g.fill();}}
 g.restore();};
