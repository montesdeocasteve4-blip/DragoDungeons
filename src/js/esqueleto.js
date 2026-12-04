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
 rr(g,-5.2,3,10.4,7.8,3,gr,HU.l,1.5); // mandíbula: mismo hueso que el cráneo
 g.beginPath();g.arc(0,-1,9,0,7);g.fillStyle=gr;g.fill();g.strokeStyle=HU.l;g.lineWidth=1.6;g.stroke();
 g.fillStyle=gr;g.fillRect(-4.4,3.6,8.8,4); // une cráneo y mandíbula sin costura
 for(const s of[-1,1]){elip(g,s*3.6,-1.5,2.7,3.2,'#14110c');if(vivo){g.fillStyle=HU.v;g.beginPath();g.arc(s*3.6,-1,.9,0,7);g.fill();}}
 g.beginPath();g.moveTo(0,2);g.lineTo(-1.2,4);g.lineTo(1.2,4);g.closePath();g.fillStyle='#14110c';g.fill();
 // dientes tallados en el hueso: borde de abajo redondeado (festón) y separaciones cortas
 g.strokeStyle='rgba(44,38,28,.85)';g.lineWidth=.9;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-4.4,6.6);
 for(let i=0;i<4;i++){const x=-4.4+i*2.2;g.quadraticCurveTo(x+1.1,8.6,x+2.2,6.6);}g.stroke();
 g.strokeStyle='rgba(44,38,28,.45)';g.lineWidth=.7;g.beginPath();for(const x of[-2.2,0,2.2]){g.moveTo(x,5.6);g.lineTo(x,6.6);}g.stroke();
 g.restore();};
// Cuerpo caído. etapa 0: soldado tendido; 1: esqueleto con túnica y casco; 2: restos de tela; 3: solo huesos.
D.cadaver=function(g,c,etapa){const k=C.heroe.k,f=c.f||1;
 g.save();g.translate(c.x,c.y);
 if(etapa===0){g.translate(0,-6*k);g.scale(k*f,k);g.rotate(Math.PI/2*0+Math.PI/2);drawSoldier(g,{x:0,y:0,face:1,vx:0,vy:0,t:0,state:'walk',st:0});g.restore();return;}
 g.scale(k*f,k);
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,2,22,5,0,0,7);g.fill();
 // columna, costillas, pelvis, piernas y brazos tendidos (cabeza a la izquierda)
 hueso(g,-10,-2,8,-2,2.2);
 for(let i=0;i<4;i++){const x=-7+i*3.4;hueso(g,x,-2,x+.8,-6.4+Math.abs(i-1.5)*.9,1.5);hueso(g,x,-2,x+.8,2.4-Math.abs(i-1.5)*.9,1.5);}
 elip(g,10,-2,3,4,HU.b,HU.l,1.3);
 hueso(g,12,-3,21,-5,2.2);hueso(g,12,-1,22,2,2.2);
 hueso(g,-4,-6,2,-10,1.8);hueso(g,-5,2,0,6,1.8);
 D.craneo(g,-16,-3,6.5);
 if(etapa===1){rr(g,-9,-8,15,12,3,HU.tun,HU.tunO,1.4);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-7,-7,11,2);
  g.beginPath();g.arc(-25,3,5,Math.PI,0);g.closePath();g.fillStyle=HU.cas;g.fill();g.strokeStyle=HU.casO;g.lineWidth=1.3;g.stroke();}
 if(etapa===2){g.beginPath();g.moveTo(-5,-6);g.lineTo(2,-8);g.lineTo(4,-3);g.lineTo(0,-1);g.lineTo(-4,-3);g.closePath();g.fillStyle=HU.tun;g.fill();g.strokeStyle=HU.tunO;g.lineWidth=1.2;g.stroke();}
 g.restore();};
// Esbirro: esqueleto de pie. e.est: 'sigue' | 'alza' | 'tajo' | 'recupera'
D.esbirro=function(g,e){const k=1.55,mov=e.mov,bob=mov?Math.abs(Math.sin(e.t*10))*1.4:0,st=mov?Math.sin(e.t*10)*2:0;
 g.save();g.translate(e.x,e.y-12*k);g.scale(k,k);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,12,10,3.5,0,0,7);g.fill();
 g.strokeStyle='rgba(125,255,138,.55)';g.lineWidth=1.4;g.beginPath();g.ellipse(0,12,11,4,0,0,7);g.stroke(); // aro verde: es aliado
 g.scale(e.face,1);g.translate(0,-bob);
 hueso(g,-2,5,-3+st,11.5,2.2);hueso(g,2,5,3-st,11.5,2.2);elip(g,-3+st,12,2.6,1.4,HU.b,HU.l,1.1);elip(g,3-st,12,2.6,1.4,HU.b,HU.l,1.1);
 elip(g,0,4.5,5,2.4,HU.b,HU.l,1.3);
 rr(g,-5.5,-9,11,13,4,HU.s,HU.l,1.4);g.strokeStyle=HU.l;g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-4.2,-5.6+i*3.4);g.lineTo(4.2,-5.6+i*3.4);g.stroke();}
 g.beginPath();g.moveTo(0,-9);g.lineTo(0,4);g.stroke();
 hueso(g,-5,-7,-9,0,2);elip(g,-9.4,1,1.6,1.6,HU.b,HU.l,1);
 // brazo con espada
 const a=e.est==='alza'?-1.9:e.est==='tajo'?.9:e.est==='recupera'?.3:-.35,hx=5+Math.cos(a)*4,hy=-6+Math.sin(a)*4;
 hueso(g,5,-7,hx,hy,2);
 g.save();g.translate(hx,hy);g.rotate(a-Math.PI/2*0);g.lineCap='round';g.strokeStyle=HU.casO;g.lineWidth=4;g.beginPath();g.moveTo(0,0);g.lineTo(13,0);g.stroke();g.strokeStyle='#b4a89a';g.lineWidth=2.2;g.beginPath();g.moveTo(0,0);g.lineTo(13,0);g.stroke();
 g.strokeStyle='#5a3a1c';g.lineWidth=3;g.beginPath();g.moveTo(1,-3);g.lineTo(1,3);g.stroke();g.restore();
 D.craneo(g,0,-15.8,7.6,true);
 g.restore();};
