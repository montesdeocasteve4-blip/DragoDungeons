// Piezas visuales (seguir ESTILO.md). Estilo: formas planas redondeadas, contorno oscuro, sombreado suave (como el dragón).
const D={};
const P={negro:'#0b0a0e',junta:'#161a14',linea:'#1c2019',
 madera:'#7a4b2a',maderaO:'#3a2213',maderaL:'#a06a3c',hierro:'#8a949c',hierroO:'#2e3338',hierroL:'#c3cbd1',
 oro:'#f2c230',oroO:'#8f640c',oroL:'#fff0a0',tela:'#9e2f2a',telaO:'#5a1714',musgo:'#4f7a34',musgoO:'#2c4a1c',musgoL:'#86b552'};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function rr(g,x,y,w,h,r,fill,line,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill();}if(line){g.strokeStyle=line;g.lineWidth=lw||1.5;g.stroke();}}
function elip(g,x,y,rx,ry,fill,line,lw){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);if(fill){g.fillStyle=fill;g.fill();}if(line){g.strokeStyle=line;g.lineWidth=lw||1.5;g.stroke();}}
const hsl=(h,s,l,a)=>`hsla(${h},${s}%,${l}%,${a==null?1:a})`;

// Piedra con bisel: luz arriba-izquierda, sombra abajo-derecha, grietas y motas ocasionales.
D.piedra=function(g,R,x,y,w,h,l,r){
 r=r||5;const hu=95+R()*25,sa=7+R()*6;l+=(R()-.5)*5;
 const gr=g.createLinearGradient(x,y,x+w*.4,y+h);gr.addColorStop(0,hsl(hu,sa,l+6));gr.addColorStop(1,hsl(hu,sa,l-4));
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=gr;g.fill();
 g.save();g.clip();
 g.strokeStyle='rgba(255,255,240,.16)';g.lineWidth=2;g.beginPath();g.moveTo(x+r,y+1.5);g.lineTo(x+w-r,y+1.5);g.moveTo(x+1.5,y+r);g.lineTo(x+1.5,y+h-r);g.stroke();
 g.strokeStyle='rgba(0,0,0,.32)';g.lineWidth=2.5;g.beginPath();g.moveTo(x+r,y+h-1.2);g.lineTo(x+w-r,y+h-1.2);g.moveTo(x+w-1.2,y+r);g.lineTo(x+w-1.2,y+h-r);g.stroke();
 for(let i=0;i<3;i++){g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.arc(x+4+R()*(w-8),y+4+R()*(h-8),.6+R()*1.1,0,7);g.fill();}
 if(R()<.14){let px=x+w*(.2+R()*.6),py=y+1;g.strokeStyle='rgba(10,12,8,.55)';g.lineWidth=1.2;g.beginPath();g.moveTo(px,py);
  for(let i=0;i<3;i++){px+=(R()-.5)*10;py+=h/3;g.lineTo(px,py);}g.stroke();}
 if(R()<.12){g.fillStyle=hsl(100,40,35,.55);elip(g,x+w*R(),y+h,6+R()*6,3+R()*2,hsl(100,38,30,.6));}
 g.restore();
 g.beginPath();g.roundRect(x,y,w,h,r);g.strokeStyle=P.linea;g.lineWidth=1.6;g.stroke();
};
D.muroFilas=function(g,R,x,y,w,h,bh,l,wmin,wmax){
 for(let j=0,yy=y;yy<y+h-2;j++,yy+=bh){let xx=x-R()*bh*1.2;
  while(xx<x+w){const bw=wmin+R()*(wmax-wmin);D.piedra(g,R,xx+1.2,yy+1.2,bw-2.4,Math.min(bh,y+h-yy)-2.4,l);xx+=bw;}}
};
D.musgo=function(g,x,y,r,R,colgante){
 const n=5+Math.floor(R()*4);for(let i=0;i<n;i++){const px=x+(R()-.5)*r*1.6,py=y+(R()-.5)*r*.5,rx=r*(.25+R()*.3);
  elip(g,px,py,rx,rx*.7,P.musgoO);elip(g,px-.6,py-.8,rx*.85,rx*.55,i%3?P.musgo:P.musgoL);}
 if(colgante)for(let i=0;i<3;i++){const px=x+(R()-.5)*r*1.4,L=8+R()*20;g.strokeStyle=P.musgoO;g.lineWidth=3;g.lineCap='round';
  g.beginPath();g.moveTo(px,y);g.quadraticCurveTo(px+3,y+L*.5,px-1,y+L);g.stroke();g.strokeStyle=P.musgo;g.lineWidth=1.6;g.stroke();
  elip(g,px-1,y+L,2.6,2,P.musgoL,P.musgoO,1);}
};
D.telarana=function(g,x,y,sx,sy,r){g.save();g.strokeStyle='rgba(225,230,225,.5)';g.lineWidth=.8;
 const n=6;for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;g.beginPath();g.moveTo(x,y);g.lineTo(x+sx*Math.cos(a)*r,y+sy*Math.sin(a)*r);g.stroke();}
 for(let k=1;k<=4;k++){g.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI/2,q=r*k/4.4;const px=x+sx*Math.cos(a)*q,py=y+sy*Math.sin(a)*q;
  if(!i)g.moveTo(px,py);else{const am=(i-.5)/n*Math.PI/2,qm=q*.86;g.quadraticCurveTo(x+sx*Math.cos(am)*qm,y+sy*Math.sin(am)*qm,px,py);}}g.stroke();}
 g.restore();};
D.sombra=(g,x,y,rx,ry,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,rx);gr.addColorStop(0,`rgba(5,4,8,${a||.5})`);gr.addColorStop(1,'rgba(5,4,8,0)');
 g.save();g.translate(x,y);g.scale(1,ry/rx);g.translate(-x,-y);g.fillStyle=gr;g.beginPath();g.arc(x,y,rx,0,7);g.fill();g.restore();};
D.barril=function(g,x,y,roto){
 D.sombra(g,x+3,y+15,22,8,.6);
 const gr=g.createLinearGradient(x-15,0,x+15,0);gr.addColorStop(0,'#5a3519');gr.addColorStop(.35,P.maderaL);gr.addColorStop(1,'#4a2a14');
 g.beginPath();g.moveTo(x-13,y-13);g.quadraticCurveTo(x-17,y,x-13,y+13);g.quadraticCurveTo(x,y+17,x+13,y+13);g.quadraticCurveTo(x+17,y,x+13,y-13);g.closePath();
 g.fillStyle=gr;g.fill();g.save();g.clip();g.strokeStyle='rgba(40,20,8,.6)';g.lineWidth=1;for(const d of[-8,-2.5,3,8.5]){g.beginPath();g.moveTo(x+d,y-14);g.quadraticCurveTo(x+d*1.15,y,x+d,y+17);g.stroke();}
 for(const hy of[-6,7]){g.fillStyle=P.hierroO;g.fillRect(x-18,hy+y-1.6,36,4.6);g.fillStyle=P.hierro;g.fillRect(x-18,hy+y-1,36,2.6);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-8,hy+y-1,6,1);}g.restore();
 g.beginPath();g.moveTo(x-13,y-13);g.quadraticCurveTo(x-17,y,x-13,y+13);g.quadraticCurveTo(x,y+17,x+13,y+13);g.quadraticCurveTo(x+17,y,x+13,y-13);g.strokeStyle=P.maderaO;g.lineWidth=1.8;g.stroke();
 elip(g,x,y-13,13,5,roto?'#24140a':'#8a5a30',P.maderaO,1.8);
 if(!roto){g.strokeStyle='rgba(58,34,19,.7)';g.lineWidth=.9;g.beginPath();g.moveTo(x-6,y-17);g.lineTo(x-6,y-8.5);g.moveTo(x+2,y-17.8);g.lineTo(x+2,y-8.2);g.stroke();elip(g,x,y-13,10,3.6,null,'rgba(58,34,19,.8)',1.2);}
 else{for(let i=0;i<3;i++)D.astilla(g,x+18+i*6,y+10+i*3,i);}
};
D.astilla=(g,x,y,i)=>{g.save();g.translate(x,y);g.rotate(i*1.3);rr(g,-5,-1.5,10,3,1,P.madera,P.maderaO,1);g.restore();};
D.caja=function(g,x,y,s){s=s||26;D.sombra(g,x+3,y+s*.55,s*.8,s*.3,.6);
 rr(g,x-s/2,y-s/2,s,s,3,P.madera,P.maderaO,1.8);rr(g,x-s/2,y-s/2,s,5,2,P.maderaL,P.maderaO,1.2);
 g.save();g.beginPath();g.rect(x-s/2+3,y-s/2+6,s-6,s-9);g.clip();g.strokeStyle=P.maderaO;g.lineWidth=5;g.beginPath();g.moveTo(x-s/2,y-s/2+5);g.lineTo(x+s/2,y+s/2);g.stroke();
 g.strokeStyle=P.maderaL;g.lineWidth=3;g.stroke();g.restore();rr(g,x-s/2+3,y-s/2+6,s-6,s-9,2,null,P.maderaO,1.2);
 for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){elip(g,x+a*(s/2-3.5),y+b*(s/2-3.5)+1,1.2,1.2,P.hierroL);}
};
D.calavera=function(g,x,y){D.sombra(g,x+1,y+6,10,4,.5);
 elip(g,x,y,7,6.2,'#e6e0cc','#3a3528',1.4);rr(g,x-4,y+3,8,5,2,'#e6e0cc','#3a3528',1.3);
 elip(g,x-2.6,y,1.9,2.1,'#2a2620');elip(g,x+2.6,y,1.9,2.1,'#2a2620');g.fillStyle='#2a2620';g.fillRect(x-.5,y+2.6,1,1.4);
 g.strokeStyle='#3a3528';g.lineWidth=.8;for(const d of[-2,0,2]){g.beginPath();g.moveTo(x+d,y+5);g.lineTo(x+d,y+7.5);g.stroke();}
 g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(x-3,y-3,1.4,0,7);g.fill();};
D.hueso=function(g,x,y,a){g.save();g.translate(x,y);g.rotate(a);rr(g,-8,-1.6,16,3.2,1.5,'#e6e0cc','#3a3528',1.1);
 for(const s of[-1,1])for(const t of[-1,1])elip(g,s*8.5,t*1.8,2.2,2.2,'#e6e0cc','#3a3528',1.1);rr(g,-7,-1.3,14,2.6,1,'#e6e0cc');g.restore();};
D.charco=function(g,x,y,rx){g.save();g.globalAlpha=.85;elip(g,x,y,rx,rx*.42,'#25303a','rgba(10,14,16,.8)',1.4);
 elip(g,x-rx*.2,y-rx*.08,rx*.55,rx*.16,'rgba(140,170,190,.35)');elip(g,x+rx*.35,y+rx*.1,rx*.18,rx*.06,'rgba(200,220,235,.4)');g.restore();};
D.escombro=function(g,R,x,y,n){for(let i=0;i<n;i++){const px=x+(R()-.5)*30,py=y+(R()-.5)*14,w=4+R()*6;D.piedra(g,R,px,py,w,w*.75,36,2);}};
D.espada=function(g,x,y,a){g.save();g.translate(x,y);g.rotate(a);D.sombra(g,0,6,30,5,.5);
 g.beginPath();g.moveTo(-22,-3);g.lineTo(16,-3);g.lineTo(25,0);g.lineTo(16,3);g.lineTo(-22,3);g.closePath();
 const gr=g.createLinearGradient(0,-3,0,3);gr.addColorStop(0,P.hierroL);gr.addColorStop(1,'#7d878f');g.fillStyle=gr;g.fill();g.strokeStyle=P.hierroO;g.lineWidth=1.3;g.stroke();
 g.strokeStyle='rgba(60,66,72,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(-20,0);g.lineTo(16,0);g.stroke();
 rr(g,-26,-7,4.5,14,2,P.oro,P.oroO,1.2);rr(g,-36,-2.5,10,5,2,P.madera,P.maderaO,1.2);elip(g,-38,0,2.6,2.6,P.oro,P.oroO,1);g.restore();};
D.moneda=(g,x,y,s)=>{s=s||1;elip(g,x,y+.8*s,4.6*s,3.3*s,P.oroO);elip(g,x,y,4.6*s,3.3*s,P.oro,P.oroO,1);elip(g,x-.8*s,y-.7*s,2*s,1.2*s,P.oroL);};
D.gema=(g,x,y,c,s)=>{s=s||1;g.beginPath();g.moveTo(x,y-4*s);g.lineTo(x+3.5*s,y-1*s);g.lineTo(x,y+4*s);g.lineTo(x-3.5*s,y-1*s);g.closePath();
 g.fillStyle=c;g.fill();g.strokeStyle='rgba(20,10,20,.8)';g.lineWidth=1;g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(x-1.5*s,y-1.5*s);g.lineTo(x,y-3*s);g.lineTo(x+.5*s,y-1*s);g.fill();};
D.cofre=function(g,x,y){D.sombra(g,x+2,y+12,26,7,.6);
 rr(g,x-20,y-8,40,20,3,P.madera,P.maderaO,1.8);rr(g,x-20,y-8,40,5,2,P.maderaL,P.maderaO,1.2);
 g.beginPath();g.moveTo(x-20,y-8);g.lineTo(x-18,y-24);g.quadraticCurveTo(x,y-30,x+18,y-24);g.lineTo(x+20,y-8);g.closePath();g.fillStyle='#5e3a1e';g.fill();g.strokeStyle=P.maderaO;g.lineWidth=1.8;g.stroke();
 for(let i=0;i<9;i++)D.moneda(g,x-13+(i%5)*6.5,y-9-Math.floor(i/5)*3+(i%2),.9);
 for(const s of[-1,1])rr(g,x+s*14-2.5,y-8,5,20,1,P.oro,P.oroO,1.1);rr(g,x-4,y-2,8,8,2,P.oro,P.oroO,1.2);elip(g,x,y+1.5,1.2,1.8,P.oroO);};
D.estandarte=function(g,x,y){ // cuelga de y (arriba), con emblema del dragón
 rr(g,x-19,y-3,38,5,2,P.madera,P.maderaO,1.3);elip(g,x-20,y-.5,2.6,2.6,P.oro,P.oroO,1);elip(g,x+20,y-.5,2.6,2.6,P.oro,P.oroO,1);
 g.beginPath();g.moveTo(x-15,y+2);g.lineTo(x+15,y+2);g.lineTo(x+15,y+52);g.lineTo(x,y+44);g.lineTo(x-15,y+52);g.closePath();
 const gr=g.createLinearGradient(x-15,0,x+15,0);gr.addColorStop(0,'#7e2420');gr.addColorStop(.45,'#b23a32');gr.addColorStop(1,'#6e1f1b');g.fillStyle=gr;g.fill();g.strokeStyle=P.telaO;g.lineWidth=1.6;g.stroke();
 g.strokeStyle=P.oro;g.lineWidth=1.4;g.beginPath();g.moveTo(x-12,y+5);g.lineTo(x-12,y+46);g.moveTo(x+12,y+5);g.lineTo(x+12,y+46);g.stroke();
 // emblema: cabeza de dragón dorada
 g.fillStyle=P.oro;g.strokeStyle=P.oroO;g.lineWidth=1;g.beginPath();g.arc(x,y+22,7,0,7);g.fill();g.stroke();
 g.beginPath();g.moveTo(x-4,y+16);g.lineTo(x-7,y+10);g.lineTo(x-1,y+15);g.moveTo(x+3,y+15);g.lineTo(x+5,y+9);g.lineTo(x+5,y+16);g.fill();
 elip(g,x+1.8,y+21,1.4,1.6,P.telaO);};
D.antorchaSoporte=function(g,x,y){rr(g,x-2.5,y-6,5,18,2,P.madera,P.maderaO,1.3);g.beginPath();g.moveTo(x-7,y-8);g.lineTo(x+7,y-8);g.lineTo(x+4,y-1);g.lineTo(x-4,y-1);g.closePath();
 g.fillStyle=P.hierro;g.fill();g.strokeStyle=P.hierroO;g.lineWidth=1.3;g.stroke();rr(g,x-4,y+8,8,6,2,P.hierro,P.hierroO,1.2);};
D.antorchaPie=function(g,x,y){D.sombra(g,x,y+14,12,4,.5);rr(g,x-2.4,y-34,4.8,46,2,P.madera,P.maderaO,1.3);D.antorchaSoporte(g,x,y-40);rr(g,x-6,y+8,12,5,2,P.hierro,P.hierroO,1.2);};
D.estandartePie=function(g,x,y){D.sombra(g,x,y+14,14,4,.5);rr(g,x-1.8,y-44,3.6,56,1.5,P.madera,P.maderaO,1.2);rr(g,x-8,y+9,16,5,2,P.hierro,P.hierroO,1.2);D.estandarte(g,x,y-44);};
D.cajas=function(g,x,y){D.caja(g,x-9,y+4,24);D.caja(g,x+12,y+6,22);D.caja(g,x+1,y-14,20);};
D.huesos=function(g,x,y){D.hueso(g,x+10,y+6,.5);D.hueso(g,x-12,y+8,-.9);D.calavera(g,x,y);};
D.golpe=function(g,x,y,p){ // impacto de espada: estrella blanca con rayos (sin fuego)
 const q=Math.min(1,p),r=8+q*16;g.save();g.translate(x,y);g.globalAlpha=1-q*q;g.lineCap='round';
 g.strokeStyle='#2a2630';g.lineWidth=5;for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;g.beginPath();g.moveTo(Math.cos(a)*r*.5,Math.sin(a)*r*.5);g.lineTo(Math.cos(a)*r,Math.sin(a)*r);g.stroke();}
 g.strokeStyle='#fff';g.lineWidth=2.6;for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;g.beginPath();g.moveTo(Math.cos(a)*r*.5,Math.sin(a)*r*.5);g.lineTo(Math.cos(a)*r,Math.sin(a)*r);g.stroke();}
 g.beginPath();g.arc(0,0,6*(1-q*.5),0,7);g.fillStyle='#fff6c0';g.fill();g.strokeStyle='#2a2630';g.lineWidth=1.6;g.stroke();g.restore();};
D.humo=function(g,x,y,p){g.save();g.globalAlpha=(1-p)*.8;for(let i=0;i<4;i++){const a=i*1.6+.4;g.beginPath();g.arc(x+Math.cos(a)*10*p*2,y-p*16+Math.sin(a)*5,9+p*9,0,7);g.fillStyle=i%2?'#cfcbd4':'#aaa5b2';g.fill();}g.restore();};
D.brasero=function(g,x,y){D.sombra(g,x,y+14,16,5,.6);g.strokeStyle=P.hierroO;g.lineWidth=2.4;g.beginPath();g.moveTo(x-8,y+13);g.lineTo(x-4,y);g.moveTo(x+8,y+13);g.lineTo(x+4,y);g.moveTo(x,y+14);g.lineTo(x,y);g.stroke();
 g.beginPath();g.moveTo(x-12,y-4);g.quadraticCurveTo(x,y+8,x+12,y-4);g.closePath();g.fillStyle='#4a5056';g.fill();g.strokeStyle=P.hierroO;g.lineWidth=1.5;g.stroke();
 elip(g,x,y-4,12,3.5,'#2a1a12',P.hierroO,1.3);for(let i=0;i<4;i++)elip(g,x-6+i*4,y-4,2,1.2,'#ff8a3a');};
D.puerta=function(g,x,y,ab){const w=ab?84:60,h=86,ry=y-h+w/2;
 // dovelas de piedra alrededor del arco
 for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI,r1=w/2+2,r2=w/2+13,cx=x,cy=ry;g.beginPath();
  g.arc(cx,cy,r2,a-.17,a+.17);g.arc(cx,cy,r1,a+.17,a-.17,true);g.closePath();g.fillStyle=hsl(105,9,i===4?44:38);g.fill();g.strokeStyle=P.linea;g.lineWidth=1.6;g.stroke();}
 for(const s of[-1,1])for(let j=0;j<3;j++)D.piedra(g,Math.random,x+s*(w/2+7.5)-6.5,ry+j*(h-w/2)/3,13,(h-w/2)/3-1,40,3);
 g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,ry);g.arc(x,ry,w/2,Math.PI,0);g.lineTo(x+w/2,y);g.closePath();g.fillStyle=ab?'#1c1a17':'#0d0b0a';g.fill();if(ab){const gp=g.createLinearGradient(0,y-h,0,y);gp.addColorStop(0,'rgba(0,0,0,.55)');gp.addColorStop(1,'rgba(60,64,52,.35)');g.fillStyle=gp;g.fill();return;}
 g.save();g.beginPath();g.moveTo(x-w/2+3,y);g.lineTo(x-w/2+3,ry);g.arc(x,ry,w/2-3,Math.PI,0);g.lineTo(x+w/2-3,y);g.closePath();g.clip();
 for(let i=0;i<4;i++){const px=x-w/2+3+i*(w-6)/4,gr=g.createLinearGradient(px,0,px+(w-6)/4,0);gr.addColorStop(0,P.maderaL);gr.addColorStop(1,'#6a3f22');g.fillStyle=gr;g.fillRect(px,y-h,(w-6)/4,h);
  g.strokeStyle=P.maderaO;g.lineWidth=1.4;g.beginPath();g.moveTo(px,y-h);g.lineTo(px,y);g.stroke();}
 for(const by of[y-60,y-22]){g.fillStyle=P.hierroO;g.fillRect(x-w/2,by-1,w,7);g.fillStyle=P.hierro;g.fillRect(x-w/2,by,w,4.5);for(let i=0;i<5;i++)elip(g,x-w/2+8+i*(w-16)/4,by+2.2,1.4,1.4,P.hierroL);}
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-w/2,y-6,w,6);g.restore();
 rr(g,x-8,ry-8,16,14,4,'#120f0c',P.hierroO,1.6);g.strokeStyle=P.hierro;g.lineWidth=1.6;g.beginPath();g.moveTo(x-2.5,ry-8);g.lineTo(x-2.5,ry+6);g.moveTo(x+2.5,ry-8);g.lineTo(x+2.5,ry+6);g.stroke();
 g.beginPath();g.arc(x+w/2-12,y-40,4,0,7);g.strokeStyle=P.hierroO;g.lineWidth=2.6;g.stroke();g.strokeStyle=P.hierroL;g.lineWidth=1.2;g.stroke();
};
D.losa=function(g,x,y,w,h,l){ // superficie lisa con bisel (tapa de tarima)
 const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,hsl(100,9,l+7));gr.addColorStop(1,hsl(100,9,l));
 rr(g,x,y,w,h,8,gr,P.linea,2);g.strokeStyle='rgba(255,255,240,.18)';g.lineWidth=2;g.beginPath();g.moveTo(x+8,y+2);g.lineTo(x+w-8,y+2);g.stroke();
 g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=1;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+w*i/4,y+3);g.lineTo(x+w*i/4,y+h-3);g.stroke();}};
D.cara=function(g,R,x,y,w,h){ // cara frontal de un escalón: sombreada, con juntas verticales
 const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,hsl(100,9,20));gr.addColorStop(1,hsl(100,9,27));rr(g,x,y,w,h,5,gr,P.linea,2);
 g.strokeStyle=P.linea;g.lineWidth=1.4;for(let px=x+18+R()*12;px<x+w-10;px+=26+R()*14){g.beginPath();g.moveTo(px,y+2);g.lineTo(px,y+h-2);g.stroke();}
 g.strokeStyle='rgba(255,255,240,.12)';g.lineWidth=1.5;g.beginPath();g.moveTo(x+6,y+h-2);g.lineTo(x+w-6,y+h-2);g.stroke();};
D.tesoro=function(g,R,cx,y0){ // tarima de 2 escalones abajo; el dragón se para sobre el oro. y0 = base
 D.sombra(g,cx,y0+4,150,18,.7);
 // escalón inferior
 D.losa(g,cx-120,y0-96,240,82,40);D.cara(g,R,cx-120,y0-16,240,16);
 // escalón superior
 D.sombra(g,cx,y0-38,100,10,.5);D.losa(g,cx-92,y0-120,184,62,44);D.cara(g,R,cx-92,y0-58,184,16);
 // montaña de oro sobre el escalón superior
 const cy=y0-92;const gr=g.createRadialGradient(cx-18,cy-10,4,cx,cy,74);gr.addColorStop(0,'#ffe58a');gr.addColorStop(.6,P.oro);gr.addColorStop(1,'#b8860f');
 g.beginPath();g.ellipse(cx,cy+4,80,24,0,0,7);g.fillStyle=gr;g.fill();g.strokeStyle=P.oroO;g.lineWidth=1.6;g.stroke();
 const Lc=[];for(let i=0;i<120;i++){const a=R()*6.28,d=Math.sqrt(R());Lc.push([cx+Math.cos(a)*d*74,cy+4+Math.sin(a)*d*20]);}Lc.sort((a,b)=>a[1]-b[1]).forEach(p=>D.moneda(g,p[0],p[1],.95));
 D.cofre(g,cx-66,cy-2);
 for(const[gx,gy,c]of[[-20,0,'#e0384a'],[16,8,'#3aa0e8'],[40,-2,'#46c96a'],[-36,14,'#b65ae0'],[2,-8,'#e0384a'],[58,10,'#3aa0e8']])D.gema(g,cx+gx,cy+gy,c,1.2);
 D.lingote(g,cx+32,cy+18,.3);D.lingote(g,cx-14,cy+20,-.2);
 // monedas caídas por los escalones
 for(let i=0;i<10;i++)D.moneda(g,cx-100+R()*200,y0-48+R()*24,.85);for(let i=0;i<9;i++)D.moneda(g,cx-130+R()*260,y0+4+R()*10,.85);
};
D.lingote=function(g,x,y,a){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-10,4);g.lineTo(-7,-4);g.lineTo(7,-4);g.lineTo(10,4);g.closePath();
 g.fillStyle=P.oro;g.fill();g.strokeStyle=P.oroO;g.lineWidth=1.3;g.stroke();g.fillStyle=P.oroL;g.fillRect(-5,-2.6,9,1.6);g.restore();};

// Objetos de PARED (se cuelgan en la cara del muro; ancla = centro del objeto, 1 unidad = 1 px de juego).
D.estandarteP=function(g){D.estandarte(g,0,-27);};
D.antorchaP=function(g){D.antorchaSoporte(g,0,2);g.fillStyle='rgba(20,16,12,.35)';g.beginPath();g.ellipse(0,-22,6,10,0,0,7);g.fill();}; // hollín sobre la llama
D.escudoP=function(g){ // escudo con dos espadas cruzadas detrás
 for(const a of[-.75,.75]){g.save();g.rotate(a);rr(g,-1.8,-27,3.6,54,1.5,'#d9dee4','#6f7a86',1.1);rr(g,-7,-3,14,3.4,1.5,P.oro,P.oroO,1);rr(g,-1.6,19,3.2,8,1.5,P.madera,P.maderaO,1);g.restore();}
 g.beginPath();g.moveTo(-14,-13);g.lineTo(14,-13);g.lineTo(14,3);g.quadraticCurveTo(13,15,0,23);g.quadraticCurveTo(-13,15,-14,3);g.closePath();
 const gr=g.createLinearGradient(-14,-13,14,23);gr.addColorStop(0,'#b3bbc4');gr.addColorStop(1,'#7d8791');g.fillStyle=gr;g.fill();g.strokeStyle='#454d56';g.lineWidth=1.8;g.stroke();
 g.fillStyle='#c0392b';g.fillRect(-2.6,-9,5.2,26);g.fillRect(-9,-3,18,5.2);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-12,-11,3,12);};
D.ventanaP=function(g,v){v=v||0; // ventana alta con reja; v = escenario nocturno: 0 luna llena, 1 tormenta, 2 estrellas, 3 bosque nevado
 g.beginPath();g.moveTo(-15,24);g.lineTo(-15,-8);g.arc(0,-8,15,Math.PI,0);g.lineTo(15,24);g.closePath();g.fillStyle='#8e9a8a';g.fill();g.strokeStyle='#2b3028';g.lineWidth=2.2;g.stroke();
 g.save();g.beginPath();g.moveTo(-11,22);g.lineTo(-11,-8);g.arc(0,-8,11,Math.PI,0);g.lineTo(11,22);g.closePath();g.clip();
 const gr=g.createLinearGradient(0,-19,0,22),cs=[['#2d3a5c','#10142a'],['#2a2a38','#14141e'],['#1d1a4a','#07081c'],['#1a3042','#0a141e']][v];gr.addColorStop(0,cs[0]);gr.addColorStop(1,cs[1]);g.fillStyle=gr;g.fillRect(-12,-20,24,44);
 const star=(x,y,r)=>{g.fillStyle='#fff6d0';g.beginPath();g.arc(x,y,r,0,7);g.fill();};
 if(v===0){star(-6,-14,.7);star(-8,-4,.6);star(7,-15,.6);star(8,6,.5);const mg=g.createRadialGradient(3,-8,1,3,-8,11);mg.addColorStop(0,'rgba(255,255,220,.55)');mg.addColorStop(1,'rgba(255,255,220,0)');g.fillStyle=mg;g.fillRect(-12,-20,24,24);
  g.fillStyle='#f2f0cc';g.beginPath();g.arc(3,-8,5,0,7);g.fill();g.fillStyle='rgba(150,150,120,.45)';g.beginPath();g.arc(1.5,-9,1.2,0,7);g.arc(4.5,-6.5,1,0,7);g.fill();}
 else if(v===1){g.fillStyle='#3d3b4d';for(const[x,y,r]of[[-7,-12,6],[2,-14,7],[8,-10,5],[-2,-9,6]]){g.beginPath();g.ellipse(x,y,r,r*.55,0,0,7);g.fill();}
  g.strokeStyle='#fff7b0';g.lineWidth=1.5;g.lineJoin='round';g.beginPath();g.moveTo(3,-8);g.lineTo(0,-1);g.lineTo(4,-1);g.lineTo(-1,9);g.stroke();g.strokeStyle='rgba(255,255,220,.35)';g.lineWidth=3.6;g.stroke();
  g.strokeStyle='rgba(170,190,225,.55)';g.lineWidth=.8;for(let i=0;i<9;i++){const x=-10+i*2.7,y=-4+(i*7)%20;g.beginPath();g.moveTo(x,y);g.lineTo(x-2,y+5);g.stroke();}}
 else if(v===2){for(const[x,y,r]of[[-8,-15,.8],[-3,-10,.6],[5,-16,.7],[8,-8,.6],[-9,-3,.6],[0,-4,.9],[7,2,.6],[-5,5,.7],[3,9,.6],[-8,11,.5],[9,12,.7]])star(x,y,r);
  g.strokeStyle='rgba(255,255,230,.9)';g.lineWidth=1;g.beginPath();g.moveTo(9,-14);g.lineTo(2,-9);g.stroke();star(2,-9,1.2);
  const mg=g.createLinearGradient(-12,10,12,-14);mg.addColorStop(0,'rgba(120,100,200,0)');mg.addColorStop(.5,'rgba(160,140,230,.22)');mg.addColorStop(1,'rgba(120,100,200,0)');g.fillStyle=mg;g.fillRect(-12,-20,24,44);}
 else{star(-7,-13,.6);star(6,-15,.7);star(8,-5,.5);g.fillStyle='#e8ecd0';g.beginPath();g.arc(5,-9,4.2,0,7);g.fill();g.fillStyle='#1a3042';g.beginPath();g.arc(6.8,-10,3.6,0,7);g.fill(); // luna creciente
  g.fillStyle='#e6eef2';g.fillRect(-12,17,24,6); // nieve
  for(const[x,h]of[[-8,16],[-2,20],[5,14],[10,18]]){g.fillStyle='#08161b';g.beginPath();g.moveTo(x,22-h);g.lineTo(x-5,20);g.lineTo(x+5,20);g.closePath();g.fill();g.beginPath();g.moveTo(x,22-h*.55);g.lineTo(x-6,22);g.lineTo(x+6,22);g.closePath();g.fill();}}
 g.restore();g.strokeStyle='#1c2019';g.lineWidth=1.4;g.beginPath();g.moveTo(-11,22);g.lineTo(-11,-8);g.arc(0,-8,11,Math.PI,0);g.lineTo(11,22);g.stroke();
 g.strokeStyle='#4a4f56';g.lineWidth=2.2;g.lineCap='round';for(const x of[-5,0,5]){g.beginPath();g.moveTo(x,-18);g.lineTo(x,22);g.stroke();}g.beginPath();g.moveTo(-11,6);g.lineTo(11,6);g.stroke();
 g.fillStyle='rgba(255,255,255,.14)';g.fillRect(-9,-12,3,30);};
D.cadenasP=function(g){ // argolla con cadenas colgantes y grilletes
 g.beginPath();g.arc(0,-24,4.2,0,7);g.strokeStyle=P.hierroO;g.lineWidth=3.2;g.stroke();g.strokeStyle='#8b949c';g.lineWidth=1.6;g.stroke();
 for(const x of[-9,9]){for(let i=0;i<5;i++){g.beginPath();g.ellipse(x*(.35+i*.13),-18+i*7,2.1,3.2,0,0,7);g.strokeStyle=P.hierroO;g.lineWidth=2.4;g.stroke();g.strokeStyle='#9aa3ab';g.lineWidth=1;g.stroke();}
  g.beginPath();g.arc(x*1.05,20,5.5,0,7);g.strokeStyle=P.hierroO;g.lineWidth=3.6;g.stroke();g.strokeStyle='#8b949c';g.lineWidth=1.6;g.stroke();}
 g.fillStyle='rgba(20,16,12,.3)';g.fillRect(-16,-30,32,3);};
// Poción de curación: frasco redondo con líquido rojo, corcho y brillo (flota un poco).
D.pocion=function(g,x,y,t,k){const nar=k==='n';const b=Math.sin(t*3+x)*1.6;D.sombra(g,x,y+3,9,3,.5);g.save();g.translate(x,y-8+b);
 g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(0,0,2,0,0,20);gl.addColorStop(0,(nar?'rgba(255,170,50,':'rgba(255,90,90,')+(.28+.1*Math.sin(t*5))+')');gl.addColorStop(1,nar?'rgba(255,150,30,0)':'rgba(255,60,60,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,20,0,7);g.fill();g.restore();
 g.beginPath();g.arc(0,2,8,0,7);g.fillStyle='rgba(215,235,240,.55)';g.fill();g.strokeStyle='#3a4a52';g.lineWidth=1.5;g.stroke();
 g.save();g.beginPath();g.arc(0,2,7,0,7);g.clip();g.fillStyle=nar?'#f08a1c':'#d93a3a';g.fillRect(-8,0,16,10);g.fillStyle=nar?'#ffc468':'#ff7a6a';g.fillRect(-8,0,16,1.6);g.restore();
 g.fillStyle='rgba(215,235,240,.7)';g.fillRect(-2.6,-9,5.2,7);g.strokeStyle='#3a4a52';g.lineWidth=1.2;g.strokeRect(-2.6,-9,5.2,7);rr(g,-3.4,-12,6.8,4,1.5,'#9a6a3a','#5a3a1a',1.1);
 g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(-3,-.5,1.5,2.6,.4,0,7);g.fill();g.restore();};
// CALABOZO: 4 celdas (68x84) que prolongan la sala dentro de los muros laterales (no estorban el combate). Cada una es una habitación:
// cara de pared con cadenas y farol, piso con paja, catre, balde y calavera, y reja con candado al frente. El preso pasea, sacude la reja, mira y murmura.
D._pa=new WeakMap();D._ct=0;
D.presoAnim=function(p,dt,w,sonido){let a=D._pa.get(p);if(!a){a={u:30+Math.random()*16,face:1,st:'idle',te:1+Math.random()*3,tg:0,sh:0,sk:0,bub:0,bt:''};D._pa.set(p,a);}
 a.te-=dt;a.bub=Math.max(0,a.bub-dt);
 if(a.st==='idle'&&a.te<=0){const r=Math.random();
  if(r<.55){a.st='pace';a.tg=16+Math.random()*(w-34);}else if(r<.65){a.st='bars';a.tg=w-15;}
  else if(r<.85){a.face=-a.face;a.te=2+Math.random()*3;}else{a.bub=2.2;a.bt=Math.random()<.5?'...':'!';a.te=3+Math.random()*3;}}
 if(a.st==='pace'||a.st==='bars'){const d=Math.sign(a.tg-a.u)||1;a.u+=d*26*dt;a.face=d;if(Math.abs(a.tg-a.u)<1.6){a.u=a.tg;if(a.st==='bars'){a.st='shake';a.sh=1.4;a.sk=0;a.face=1;}else{a.st='idle';a.te=.8+Math.random()*2.2;}}}
 else if(a.st==='shake'){a.sh-=dt;a.sk-=dt;if(a.sk<=0){a.sk=.45;if(sonido)S.clink();}if(a.sh<=0){a.st='idle';a.te=3+Math.random()*4;}}
 return a;};
// Parte fija de una celda (coordenadas locales 96x92, u=0 fondo, u=96 reja): se dibuja UNA vez en un canvas y se reutiliza (antes se redibujaba todo en cada cuadro = lag).
D._celdaFondo=function(g,w,h){
 g.save();g.beginPath();g.rect(0,0,w+1,h);g.clip();
 let gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#17130f');gr.addColorStop(1,'#2a251e');g.fillStyle=gr;g.fillRect(0,0,w,27);
 g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1;for(let r=0;r<3;r++){const yy=r*9;g.beginPath();g.moveTo(0,yy+9);g.lineTo(w,yy+9);g.stroke();for(let x=(r%2?8:-2);x<w;x+=16){g.beginPath();g.moveTo(x,yy);g.lineTo(x,yy+9);g.stroke();}}
 g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,27,w,3);gr=g.createLinearGradient(0,30,0,46);gr.addColorStop(0,'rgba(5,4,6,.45)');gr.addColorStop(1,'rgba(5,4,6,0)');g.fillStyle=gr;g.fillRect(0,30,w,16);
 g.fillStyle='rgba(10,8,6,.2)';g.fillRect(0,30,w,h-30);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,0,3,h);
 for(const x of[30,66]){g.strokeStyle='#8b949c';g.lineWidth=1.4;for(let k=0;k<4;k++){g.beginPath();g.ellipse(x,3+k*4.2,1.2,2,0,0,7);g.stroke();}g.beginPath();g.arc(x,23,3.2,0,7);g.strokeStyle='#59616a';g.lineWidth=2.2;g.stroke();}
 rr(g,6,3,7,9,1.5,'#3a3f45','#15181b',1);
 rr(g,5,64,5,5,1,'#3a2410','#1c1208',.8);rr(g,56,64,5,5,1,'#3a2410','#1c1208',.8);rr(g,5,39,58,26,3.5,'#6b4a2a','#3a2410',1.4);rr(g,8,42,52,20,2.5,'#9a9fa8','#4a4f58',1);rr(g,10,44,15,16,3,'#d8dce2','#6a6f78',1);rr(g,28,43,31,18,2.5,'#6a4a5a','#3a2433',1);g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1;g.beginPath();g.moveTo(34,43);g.lineTo(34,61);g.moveTo(44,43);g.lineTo(44,61);g.stroke();
 g.beginPath();g.ellipse(16,h-9,6,2.6,0,0,7);g.fillStyle='#2b2f34';g.fill();g.strokeStyle='#15181b';g.lineWidth=1;g.stroke();rr(g,10,h-20,12,11,2,'#59616a','#262b30',1);g.beginPath();g.ellipse(16,h-20,6,2.4,0,0,7);g.fillStyle='#1c2024';g.fill();
 D.craneo(g,w-28,h-9,4.2);g.fillStyle='#7a6a34';for(const[dx,dy]of[[40,70],[56,78],[34,64],[70,66],[50,58]]){g.beginPath();g.ellipse(dx,dy,5,1.7,0,0,7);g.fill();}
 g.save();g.globalCompositeOperation='lighter';const lg=g.createRadialGradient(9.5,10,1,9.5,10,34);lg.addColorStop(0,'rgba(255,170,80,.28)');lg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=lg;g.fillRect(0,0,w,h);g.restore();
 g.restore();};
// Reja con puerta (da a la sala): marco, barrotes y candado. sh = sacudida.
D._celdaReja=function(g,w,h,sh){
 rr(g,w-3,-1,6,h+2,2,'#59616a','#262b30',1.2);rr(g,w-6,25,10,4,1.5,'#6b747d','#262b30',1);
 for(let y=33;y<=h-3;y+=7.5){rr(g,w-1.9+sh,y-13,3.8,17,1.2,'#9aa3ab','#2d3238',.9);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(w-1.2+sh,y-12,1,13);}
 rr(g,w-3.6,h-7,8,5,1.5,'#59616a','#262b30',1);rr(g,w-3.6,38,8,4,1.5,'#59616a','#262b30',1);
 rr(g,w-6+sh*.5,h*.62-5,9,10,2,'#c9a227','#6a520d',1.2);g.strokeStyle='#8b949c';g.lineWidth=1.6;g.beginPath();g.arc(w-1.5+sh*.5,h*.62-5,3,Math.PI,0);g.stroke();};
D._celC=null;
D._celdaCache=function(w,h){const S=Math.max(2,Math.min(4,Math.ceil(Q*C.zoom*C.prision.cz)));if(D._celC&&D._celC.S===S)return D._celC;
 const mk=(cw,ch,f)=>{const o=document.createElement('canvas');o.width=Math.ceil(cw*S);o.height=Math.ceil(ch*S);const x=o.getContext('2d');x.scale(S,S);x.lineJoin='round';f(x);return o;};
 return D._celC={S,fondo:mk(w+1,h,x=>D._celdaFondo(x,w,h)),reja:mk(w+12,h+4,x=>{x.translate(8,2);D._celdaReja(x,w,h,0);})};};
D.calabozo=function(g,t){const P=C.estado.pris,dt=Math.min(.1,Math.max(0,t-D._ct));D._ct=t;const Z=C.prision.cz,w=96,h=92,K=D._celdaCache(w,h),vw=C.W/C.zoom,vh=C.H/C.zoom;
 for(let i=0;i<C.estado.cal.length*3;i++){const c=C.celdaGeo(i);
  if(c.x1<cam.x-30||c.x0>cam.x+vw+30||c.cy+h*Z/2<cam.y-30||c.cy-h*Z/2>cam.y+vh+30)continue; // fuera de pantalla: no se dibuja ni se anima
  const y0=c.cy-h*Z/2,p=P[i],cerca=Math.hypot(dr.x-(c.x0+c.x1)/2,dr.y-c.cy)<420,a=p?D.presoAnim(p,dt,w,cerca):null;
  g.save();g.translate(c.izq?c.x0:c.x1,y0);if(!c.izq)g.scale(-1,1);g.scale(Z,Z); // coordenadas locales: u=0 fondo de la celda, u=w reja (da al pasillo)
  g.drawImage(K.fondo,0,0,w+1,h);
  D.llama(g,9.5,9,.38,t);
  if(p){const k=C.heroe.k/Z,mov=a.st==='pace'||a.st==='bars',fy=74+(a.st==='idle'?Math.sin(t*1.7+i)*.8:0),bob=mov?Math.abs(Math.sin(t*9))*1.2:Math.sin(t*2.2+i)*.5;g.save();g.translate(a.u+(a.st==='idle'?Math.sin(t*.9+i*2)*2.5:0),fy-12*k-bob);g.scale(k,k);
   dibH(p.t)(g,{x:0,y:0,face:a.face,vx:mov?20:0,vy:0,t:t,state:'walk',st:0});g.restore();
   if(a.bub>0){const bx=a.u+6,by=fy-12*k-26*k-4,al=Math.min(1,a.bub*2);g.globalAlpha=al;g.beginPath();g.roundRect(bx-10,by-8,20,13,6);g.fillStyle='#fff';g.fill();g.strokeStyle='#3a2a18';g.lineWidth=1;g.stroke();g.fillStyle='#3a2a18';g.font='10px '+FT;g.textAlign='center';g.fillText(a.bt,bx,by+2);g.globalAlpha=1;}}
  if(a&&a.st==='shake')D._celdaReja(g,w,h,Math.sin(t*55)*1.2);else g.drawImage(K.reja,-8,-2,w+12,h+4);
  g.restore();
  if(p){const pt=C.prisTxt(p.t),o=pt[1]===3,tx=pt[0].replace(/^\S+ /,''),cx=(c.x0+c.x1)/2,py=y0-2;g.beginPath();g.roundRect(cx-17,py-1,34,12,6);g.fillStyle=o?'#4a3a10':'#4a1a14';g.fill();g.strokeStyle=o?'#f2c230':'#ff8a6a';g.lineWidth=1.2;g.stroke();
   if(o)D.moneda(g,cx-9,py+5,.9);else{g.fillStyle='#ff8a6a';g.beginPath();g.moveTo(cx-9,py);g.lineTo(cx-6,py+9);g.lineTo(cx-12,py+9);g.closePath();g.fill();}
   g.fillStyle='#fff';g.font='8.5px '+FT;g.textAlign='left';g.fillText(tx,cx-3,py+8.5);}}};
// Cuarto lateral de un calabozo (estático, en D.mapa): arco en el muro lateral + cuarto con piso propio, muros de piedra y sombras.
D.salaLateral=function(g,c,rit){const q=C.calGeo(c),s=C.sala,W=rng(55+c.r*2+c.s),w=q.x1-q.x0,h=q.y1-q.y0,gy=q.gy0,gh=q.gy1-q.gy0,B=24;
 const wx=q.L?q.x1:s.x+s.w; // el arco abre el muro (72 px) entre la sala y el cuarto
 // muros del cuarto: mismo remate de piedras que el resto de la mazmorra (banda de 24 px alrededor)
 g.fillStyle=P.junta;g.fillRect(q.x0-B,q.y0-B,w+2*B,h+2*B);
 for(let x=q.x0-B;x<q.x1+B;){const bw=40+W()*14;D.piedra(g,W,x+1,q.y0-B+1,bw-2,B-2,45,7);D.piedra(g,W,x+1,q.y1+1,bw-2,B-2,45,7);x+=bw;}
 for(let y=q.y0;y<q.y1;){const bh=30+W()*12;D.piedra(g,W,q.x0-B+1,y+1,B-2,bh-2,45,7);D.piedra(g,W,q.x1+1,y+1,B-2,bh-2,45,7);y+=bh;}
 // piso del cuarto y del arco
 g.save();g.beginPath();g.rect(q.x0,q.y0,w,h);g.rect(wx,gy,72,gh);g.clip();
 g.fillStyle=P.junta;g.fillRect(q.x0,q.y0,w+72,h);D.muroFilas(g,W,q.x0,q.y0,w,h,26,33,32,62);D.muroFilas(g,W,wx,gy,72,gh,26,33,32,62);g.fillStyle='rgba(16,20,34,.2)';g.fillRect(q.x0,q.y0,w,h);
 let gr;const back=q.L?q.x0:q.x1,dir=q.L?1:-1;gr=g.createLinearGradient(back,0,back+dir*40,0);gr.addColorStop(0,'rgba(5,5,8,.75)');gr.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=gr;g.fillRect(Math.min(back,back+dir*40),q.y0,40,h);
 gr=g.createLinearGradient(0,q.y0,0,q.y0+44);gr.addColorStop(0,'rgba(5,5,8,.8)');gr.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=gr;g.fillRect(q.x0,q.y0,w,44);
 gr=g.createLinearGradient(0,q.y1,0,q.y1-30);gr.addColorStop(0,'rgba(5,5,8,.7)');gr.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=gr;g.fillRect(q.x0,q.y1-30,w,30);
 const near=q.L?q.x1:q.x0,dn=q.L?-1:1; // sombra del muro de la entrada
 gr=g.createLinearGradient(near,0,near+dn*34,0);gr.addColorStop(0,'rgba(5,5,8,.6)');gr.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=gr;g.fillRect(Math.min(near,near+dn*34),q.y0,34,h);g.restore();
 g.strokeStyle='#161a14';g.lineWidth=3;g.strokeRect(q.x0-B,q.y0-B,w+2*B,h+2*B);g.strokeRect(q.x0,q.y0,w,h);
 // alfombra gastada en el pasillo, frente a las rejas, y runner que sale por el arco
 if(!rit){const cw=96*C.prision.cz,ax=q.L?q.x0+cw:q.x0,aw=w-cw,rx=ax+aw/2-22,yc=(gy+gy+gh)/2,x0r=q.L?rx:wx,x1r=q.L?wx+72:rx+44;
  g.fillStyle='#4a1f22';g.fillRect(rx,q.y0+20,44,h-40);g.strokeStyle='#2a1012';g.lineWidth=2;g.strokeRect(rx,q.y0+20,44,h-40);g.strokeStyle='#b08a3a';g.lineWidth=1.6;g.strokeRect(rx+5,q.y0+25,34,h-50);
  g.fillStyle='rgba(0,0,0,.18)';for(let y=q.y0+30;y<q.y1-30;y+=14)g.fillRect(rx+8,y,28,2);
  const hx=q.L?rx:wx,hw=q.L?(wx+72)-rx:(rx+44)-wx;g.fillStyle='#4a1f22';g.fillRect(hx,yc-20,hw,40);g.strokeStyle='#2a1012';g.lineWidth=2;g.strokeRect(hx,yc-20,hw,40);g.strokeStyle='#b08a3a';g.lineWidth=1.6;g.strokeRect(hx+4,yc-15,hw-8,30);}
 // entrada: umbral de piedra, jambas con bloques y antorchas con brillo
 g.save();g.beginPath();g.rect(wx-2,gy-30,76,gh+60);g.clip();
 for(const ex of[wx,wx+72-10]){g.fillStyle='rgba(150,160,140,.55)';g.fillRect(ex,gy+8,10,gh-16);g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.5;g.strokeRect(ex,gy+8,10,gh-16);}
 for(const py of[gy,gy+gh]){const o=py===gy?-1:1;for(const[px,pw]of[[wx-3,24],[wx+72-21,24]]){rr(g,px,py+(o<0?-14:-10),pw,24,4,'#a4ae98','#1d221a',2);rr(g,px+4,py+(o<0?-10:-6),pw-8,16,3,'#7e8874','#1d221a',1.2);}}
 g.restore();
 g.save();g.globalCompositeOperation='lighter';for(const[lx,ly]of[[wx+(q.L?4:68),gy-4],[wx+(q.L?4:68),gy+gh+4]]){const lg=g.createRadialGradient(lx,ly,2,lx,ly,60);lg.addColorStop(0,'rgba(255,170,80,.35)');lg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=lg;g.fillRect(lx-60,ly-60,120,120);}g.restore();
 for(const[lx,ly]of[[wx+(q.L?4:68),gy-4],[wx+(q.L?4:68),gy+gh+4]]){rr(g,lx-5,ly-5,10,10,2,'#3a3f45','#15181b',1);D.llama(g,lx,ly,.45,0);}
};
// Mazmorra completa (inspirada en ref-04). Se prerenderiza a resolución real (q = píxeles por unidad).
// Muro de piedra (igual para el techo y los divisores): remate de piedras + cara con juntas. Ocupa [y0, y0+112].
D.pared=function(g,R,y0,W){const h=C.pared;
 g.fillStyle=P.junta;g.fillRect(0,y0,W,h);D.muroFilas(g,R,0,y0+30,W,h-30,21,27,34,58);
 const gr=g.createLinearGradient(0,y0+30,0,y0+h);gr.addColorStop(0,'rgba(8,8,12,0)');gr.addColorStop(1,'rgba(8,8,12,.55)');g.fillStyle=gr;g.fillRect(0,y0+30,W,h-30);
 for(let x=-14;x<W;){const w=40+R()*16;D.piedra(g,R,x+1,y0+1,w-2,30,47,6);x+=w;}
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,y0+30,W,3);};
D.mapa=function(q){
 q=Math.min(q*C.zoom,Math.sqrt(1.2e7/(C.mundo.w*C.mundo.h)));const o=document.createElement('canvas'),M=C.mundo,s=C.sala,R=rng(11); // resolución justa: el mapa se dibuja con zoom<1 (antes ocupaba de más y con calabozos laterales pasaba de los límites de memoria del móvil)
 o.width=Math.ceil(M.w*q);o.height=Math.ceil(M.h*q);
 const g=o.getContext('2d');g.scale(q,q);g.lineJoin='round';g.fillStyle=P.negro;g.fillRect(0,0,M.w,M.h);
 const L=s.x,Rr=s.x+s.w,T=s.y,B=s.y+s.h,cx=s.x+s.w/2;
 // piso
 g.fillStyle=P.junta;g.fillRect(L,T,s.w,s.h);D.muroFilas(g,R,L,T,s.w,s.h,26,33,32,62);

 // pared superior: cara (más oscura abajo) + remate
 D.pared(g,R,0,M.w);let gr;

 // muros laterales e inferior (remate visto desde arriba)
 g.fillStyle=P.junta;g.fillRect(0,T,L,M.h-T);g.fillRect(Rr,T,M.w-Rr,M.h-T);g.fillRect(0,B,M.w,M.h-B);
 for(const[x0,x1]of[[0,L],[Rr,M.w]])for(let y=T-4;y<M.h;){const h=30+R()*14;
  if(R()<.55)D.piedra(g,R,x0+2,y+1,x1-x0-4,h-2,45,7);else{const m=x0+(x1-x0)*(.38+R()*.24);D.piedra(g,R,x0+2,y+1,m-x0-3,h-2,45,7);D.piedra(g,R,m+1,y+1,x1-m-3,h-2,45,7);}y+=h;}
 for(let x=-20;x<M.w;){const w=42+R()*18;D.piedra(g,R,x+1,B+3,w-2,30,45,7);D.piedra(g,R,x+1-w*.5,B+33,w-2,30,40,7);x+=w;}

 if(C.estado.ent){D.salaLateral(g,C.estado.ent,true);D.entrenoDeco(g,C.estado.ent);} // sala de entrenamiento
 if(C.estado.arb){D.salaLateral(g,C.estado.arb,true);D.arbolDeco(g,C.estado.arb);} // árbol divino
 if(C.estado.rit)D.salaLateral(g,C.estado.rit,true); // ritual de almas: mismo cuarto lateral, sin celdas ni alfombra
 for(const c of C.estado.cal)D.salaLateral(g,c); // calabozos: cuartos propios pegados a los lados de la sala elegida
 // sombras interiores (profundidad de los muros)
 for(const[x0,x1]of[[L,L+34],[Rr,Rr-34]]){gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'rgba(5,5,8,.75)');gr.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=gr;g.fillRect(Math.min(x0,x1),T,34,s.h);}
 gr=g.createLinearGradient(0,T,0,T+44);gr.addColorStop(0,'rgba(5,5,8,.8)');gr.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=gr;g.fillRect(L,T,s.w,44);
 gr=g.createLinearGradient(0,B,0,B-30);gr.addColorStop(0,'rgba(5,5,8,.7)');gr.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=gr;g.fillRect(L,B-30,s.w,30);
 g.fillStyle='rgba(0,0,0,.45)';g.fillRect(L-3,T,3,s.h);g.fillRect(Rr,T,3,s.h);g.fillRect(L,B,s.w,3);
 // pared: puerta, estandartes, antorchas, telarañas
 for(const d of C.divs){D.pared(g,R,d-C.pared,M.w);D.puerta(g,cx,d,true);
  let sg=g.createLinearGradient(0,d,0,d+44);sg.addColorStop(0,'rgba(5,5,8,.8)');sg.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=sg;g.fillRect(L,d,s.w,44);
  sg=g.createLinearGradient(0,d-C.pared,0,d-C.pared-30);sg.addColorStop(0,'rgba(5,5,8,.7)');sg.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle=sg;g.fillRect(L,d-C.pared-30,s.w,30);}
 D.puerta(g,cx,T);

 D.telarana(g,L,T,1,1,52);D.telarana(g,Rr,T,-1,1,52);D.telarana(g,0,0,1,1,40);D.telarana(g,M.w,0,-1,1,40);
 // más telarañas: esquinas de cada sala, caras de los muros y rincones del piso (aspecto viejo)
 {const W=rng(77),muros=[0,...C.divs.map(d=>d-C.pared)];
  for(const y0 of muros){for(let i=0;i<3;i++){const x=L+30+W()*(s.w-60);if(Math.abs(x-cx)<46)continue;D.telarana(g,x,y0+31,W()<.5?1:-1,1,18+W()*26);}}
  for(const d of C.divs){D.telarana(g,L,d,1,1,44);D.telarana(g,Rr,d,-1,1,44);}
  D.telarana(g,L,B,1,-1,46);D.telarana(g,Rr,B,-1,-1,46);
  for(let k=0;k<=C.divs.length;k++){const bot=k===C.divs.length?B:C.divs[k]-C.pared;D.telarana(g,Rr,bot,-1,-1,36);D.telarana(g,L,bot,1,-1,30);}}
 // objetos del piso








 D.tesoro(g,R,cx,B-18);
 for(const d of C.estado.deco){const it=TIENDA.item(d.t);if(!it)continue;g.save();g.translate(d.x,d.y);it.dib(g);g.restore();} // decoración comprada en la tienda
 // viñeta
 gr=g.createRadialGradient(M.w/2,M.h*.55,M.h*.22,M.w/2,M.h*.55,M.h*.72);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=gr;g.fillRect(0,0,M.w,M.h);
 return o;
};
// Luces de la decoración comprada (brasero, antorcha): se animan en D.vivos.
D.LUZ={brasero:{dy:-6,r:85,k:1.15},antorcha:{dy:-42,r:95,k:1},antorchap:{dy:-10,r:105,k:1}};
D.luces=()=>C.estado.deco.filter(d=>D.LUZ[d.t]).map(d=>({x:d.x,y:d.y+D.LUZ[d.t].dy,r:D.LUZ[d.t].r,k:D.LUZ[d.t].k}));
D.llama=function(g,x,fy,k,t){const w=Math.sin(t*12+x)*1.6; // llama que titila, apoyada en (x,fy)
 g.beginPath();g.moveTo(x-6*k,fy);g.quadraticCurveTo(x-7*k+w*.3,fy-10*k,x+w,fy-20*k);g.quadraticCurveTo(x+7*k+w*.3,fy-10*k,x+6*k,fy);g.closePath();g.fillStyle='#ff8a2a';g.fill();g.strokeStyle='#b4481a';g.lineWidth=1;g.stroke();
 g.beginPath();g.moveTo(x-3*k,fy);g.quadraticCurveTo(x-3.5*k,fy-6*k,x+w*.6,fy-12*k);g.quadraticCurveTo(x+3.5*k,fy-6*k,x+3*k,fy);g.closePath();g.fillStyle='#ffe27a';g.fill();};
D.vivos=function(g,t){
 const Ls=D.luces();g.save();g.globalCompositeOperation='lighter';
 for(const p of Ls){const fl=1+Math.sin(t*9+p.x)*.06+Math.sin(t*23+p.y)*.04,r=p.r*fl;
  const gr=g.createRadialGradient(p.x,p.y,2,p.x,p.y,r);gr.addColorStop(0,'rgba(255,170,80,.32)');gr.addColorStop(.5,'rgba(255,120,40,.12)');gr.addColorStop(1,'rgba(255,100,30,0)');
  g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,r,0,7);g.fill();}
 g.restore();for(const p of Ls)D.llama(g,p.x,p.y+4,p.k,t);
};

// SOLDADO RASO: copiado de "Soldado Raso" (artifact del usuario). Solo se añadieron contornos y brillos suaves (líneas marcadas con (+)) al estilo del dragón. No redibujar.
// Unidades originales; se escala con C.heroe.k y se apoya en (h.x,h.y). Necesita: x,y,vx,vy,t,face,state('walk'|'windup'|'swing'|'recover'),st.
function drawSoldier(ctx, h) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(0, 12, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(h.face, 1);
    const moving = Math.hypot(h.vx, h.vy) > 8;
    const bob = moving ? Math.abs(Math.sin(h.t * 10)) * 1.5 : 0;
    const step = moving ? Math.sin(h.t * 10) * 2 : 0;
    ctx.translate(0, -bob);
    // legs
    ctx.fillStyle = '#3b2b22';
    ctx.fillRect(-4 + step, 6, 3, 6); ctx.fillRect(1 - step, 6, 3, 6);
    ctx.strokeStyle = '#1f1611'; ctx.lineWidth = .8; ctx.strokeRect(-4 + step, 6, 3, 6); ctx.strokeRect(1 - step, 6, 3, 6); // (+) contorno
    // body (tunic)
    ctx.fillStyle = '#2f5fb3';
    ctx.beginPath(); ctx.roundRect(-6, -5, 12, 13, 3); ctx.fill();
    ctx.strokeStyle = '#1b3a78'; ctx.lineWidth = 1; ctx.stroke(); // (+) contorno
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-4.5, -4, 2, 6); // (+) brillo
    ctx.fillStyle = '#f0c040'; ctx.fillRect(-6, 3, 12, 2); // belt
    // shield (back arm)
    ctx.fillStyle = '#9aa3ad';
    ctx.beginPath(); ctx.moveTo(-9, -3); ctx.lineTo(-3, -3); ctx.lineTo(-3, 4); ctx.lineTo(-6, 8); ctx.lineTo(-9, 4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5b646d'; ctx.lineWidth = 1; ctx.stroke(); // (+) contorno
    ctx.fillStyle = '#c0392b'; ctx.fillRect(-7, -1, 2, 6); ctx.fillRect(-8, 1, 4, 2);
    // head
    ctx.fillStyle = '#f2c8a0';
    ctx.beginPath(); ctx.arc(0, -10, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#a86f48'; ctx.lineWidth = .9; ctx.stroke(); // (+) contorno
    ctx.fillStyle = 'rgba(255,120,120,.4)'; ctx.beginPath(); ctx.ellipse(3, -8, 1.6, 1, 0, 0, Math.PI * 2); ctx.fill(); // (+) mejilla
    // helmet
    ctx.fillStyle = '#b8c0c8';
    ctx.beginPath(); ctx.arc(0, -12.4, 5.5, Math.PI, 0); ctx.fill();
    ctx.fillRect(-5.5, -12.4, 11, 1.6);
    ctx.strokeStyle = '#69737d'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, -12.4, 5.5, Math.PI, 0); ctx.stroke(); ctx.strokeRect(-5.5, -12.4, 11, 1.6); // (+) contorno
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(-2, -15.8, 1.8, .9, -.4, 0, Math.PI * 2); ctx.fill(); // (+) brillo
    ctx.fillStyle = '#e8364f'; // plume
    ctx.beginPath(); ctx.ellipse(-2, -19.4, 4, 2, -.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8f1e30'; ctx.lineWidth = .8; ctx.stroke(); // (+) contorno
    // eye
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2, -10, 1.6, 2);
    // sword arm: angle depends on attack phase
    let ang = 0.3;
    if (h.state === 'windup') ang = -1.9 * Math.min(1, h.st / 0.25);
    else if (h.state === 'swing') ang = -1.9 + 3.2 * Math.min(1, h.st / 0.12);
    else if (h.state === 'recover') ang = 1.3 - 1.0 * Math.min(1, h.st / 0.5);
    else if (moving) ang = 0.3 + Math.sin(h.t * 10) * .15;
    ctx.save();
    ctx.translate(4, 0);
    ctx.rotate(ang);
    ctx.fillStyle = '#f2c8a0'; ctx.fillRect(-1.5, -1.5, 4, 3); // hand
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(2, -1, 4, 2);       // grip
    ctx.fillStyle = '#d4a020'; ctx.fillRect(5, -3.5, 2, 7);     // guard
    ctx.fillStyle = '#e8eef4'; ctx.fillRect(7, -1.2, 14, 2.4);  // blade
    ctx.beginPath(); ctx.moveTo(21, -1.2); ctx.lineTo(24, 0); ctx.lineTo(21, 1.2); ctx.fill();
    ctx.strokeStyle = '#6f7a86'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(7, -1.2); ctx.lineTo(21, -1.2); ctx.lineTo(24, 0); ctx.lineTo(21, 1.2); ctx.lineTo(7, 1.2); ctx.stroke(); // (+) contorno
    ctx.fillStyle = '#9aa6b2'; ctx.fillRect(7, 0, 14, 1.2);
    ctx.restore();
    // swing trail
    if (h.state === 'swing') {
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(4, 0, 22, -1.6, 1.2); ctx.stroke();
    }
    ctx.restore();
}
// Skin de "The player" (héroe-evento): semi medieval, como un soldado que se fue personalizando el equipo a su gusto (drawSoldier no se toca):
// gorra de cuero con pluma, túnica teñida de verde-azulado bajo un chaleco de cuero, UNA sola hombrera de acero, rodela pintada, capa corta roja,
// bolsa al cinto, espada de acero con empuñadura forrada y pociones colgadas del cinturón (se ven las que le quedan: h.pot).
function drawJugador(ctx, h) {
    const P = h.pot || {full:0,p30:0,vel:0};
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(0, 12, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(h.face, 1);
    const moving = Math.hypot(h.vx, h.vy) > 8;
    const bob = moving ? Math.abs(Math.sin(h.t * 10)) * 1.5 : 0;
    const step = moving ? Math.sin(h.t * 10) * 2 : 0;
    ctx.translate(0, -bob);
    const fl = Math.sin(h.t * (moving ? 10 : 3)) * 1.6;
    // capa corta roja (detrás)
    ctx.fillStyle = '#c0392b';
    ctx.beginPath(); ctx.moveTo(-4, -5); ctx.quadraticCurveTo(-11 + fl * .4, -3, -11 + fl, 8 + fl * .5); ctx.lineTo(-3, 7); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7a1f16'; ctx.lineWidth = .9; ctx.stroke();
    // piernas: calzas pardas y botas de cuero con vuelta
    ctx.fillStyle = '#5a3f2a';
    ctx.fillRect(-4 + step, 6, 3, 6); ctx.fillRect(1 - step, 6, 3, 6);
    ctx.fillStyle = '#2f2018'; ctx.fillRect(-4.3 + step, 8.8, 3.6, 3.4); ctx.fillRect(.7 - step, 8.8, 3.6, 3.4);
    ctx.fillStyle = '#8a6a3a'; ctx.fillRect(-4.3 + step, 8.8, 3.6, 1); ctx.fillRect(.7 - step, 8.8, 3.6, 1);
    ctx.strokeStyle = '#1f1611'; ctx.lineWidth = .8; ctx.strokeRect(-4 + step, 6, 3, 6); ctx.strokeRect(1 - step, 6, 3, 6);
    // túnica teñida
    ctx.fillStyle = '#2f8f7a';
    ctx.beginPath(); ctx.roundRect(-6, -5, 12, 13, 3); ctx.fill();
    ctx.strokeStyle = '#1a5547'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-4.5, -4, 2, 6);
    // chaleco de cuero con cordones
    ctx.fillStyle = '#8a5a2a';
    ctx.beginPath(); ctx.roundRect(-5.2, -4.6, 4, 9, 1.4); ctx.fill(); ctx.beginPath(); ctx.roundRect(1.2, -4.6, 4, 9, 1.4); ctx.fill();
    ctx.strokeStyle = '#4a2f18'; ctx.lineWidth = .7; ctx.beginPath(); ctx.roundRect(-5.2, -4.6, 4, 9, 1.4); ctx.stroke(); ctx.beginPath(); ctx.roundRect(1.2, -4.6, 4, 9, 1.4); ctx.stroke();
    ctx.strokeStyle = '#e8d6a0'; ctx.lineWidth = .6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-1.2, -3 + i * 2.6); ctx.lineTo(1.2, -2 + i * 2.6); ctx.moveTo(1.2, -3 + i * 2.6); ctx.lineTo(-1.2, -2 + i * 2.6); ctx.stroke(); }
    ctx.fillStyle = '#f0c040'; ctx.fillRect(-2.4, -5.4, 4.8, 1.2); // cuello dorado
    // cinturón + hebilla
    ctx.fillStyle = '#4a2f18'; ctx.fillRect(-6, 3.4, 12, 2);
    ctx.fillStyle = '#f0c040'; ctx.fillRect(-1.3, 3.1, 2.6, 2.6);
    // bolsa al cinto (derecha) y correa
    ctx.fillStyle = '#a8742f'; ctx.beginPath(); ctx.roundRect(4, 4.4, 4, 4.2, 1); ctx.fill();
    ctx.strokeStyle = '#4a2f18'; ctx.lineWidth = .7; ctx.stroke();
    // pociones colgadas
    const pc = []; for (let i = 0; i < P.full; i++) pc.push('#e0504a'); for (let i = 0; i < P.p30; i++) pc.push('#5ad06a'); for (let i = 0; i < P.vel; i++) pc.push('#ffd23c'); for (let i = 0; i < (P.rev||0); i++) pc.push('#d9a8ff');
    pc.forEach((c, i) => {
        const x = -5.4 + i * 2.7;
        ctx.fillStyle = c; ctx.fillRect(x, 6, 2.4, 3.2);
        ctx.fillStyle = '#c9a56a'; ctx.fillRect(x + .5, 5.2, 1.4, 1);
        ctx.strokeStyle = '#141018'; ctx.lineWidth = .6; ctx.strokeRect(x, 6, 2.4, 3.2);
        ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x + .4, 6.4, .6, 1.6);
    });
    // rodela de madera pintada (brazo de atrás)
    ctx.fillStyle = '#a8742f'; ctx.beginPath(); ctx.arc(-6.4, 1.2, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d9d2c0'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#2f8f7a'; ctx.beginPath(); ctx.moveTo(-9.6, -1.6); ctx.lineTo(-6.8, -3.6); ctx.lineTo(-3.4, 3.2); ctx.lineTo(-6, 4.8); ctx.closePath(); ctx.fill(); // franja pintada
    ctx.fillStyle = '#d4a020'; ctx.beginPath(); ctx.arc(-6.4, 1.2, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5b3a14'; ctx.lineWidth = .6; ctx.stroke();
    // hombrera de acero (solo una)
    ctx.fillStyle = '#b8c0c8'; ctx.beginPath(); ctx.arc(3.4, -4.4, 3.3, Math.PI, 0); ctx.lineTo(6.7, -3); ctx.lineTo(.1, -3); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#69737d'; ctx.lineWidth = .9; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(2.4, -6.2, 1.2, .6, -.4, 0, Math.PI * 2); ctx.fill();
    // cabeza
    ctx.fillStyle = '#f2c8a0';
    ctx.beginPath(); ctx.arc(0, -10, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#a86f48'; ctx.lineWidth = .9; ctx.stroke();
    ctx.fillStyle = 'rgba(255,120,120,.4)'; ctx.beginPath(); ctx.ellipse(3, -8, 1.6, 1, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b5543c'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(3.6, -7.6); ctx.lineTo(4.6, -6); ctx.stroke(); // cicatriz
    ctx.fillStyle = '#6b3f1f'; ctx.fillRect(-5, -11, 2.2, 5); // patilla / pelo de atrás
    // gorra de cuero con pluma
    ctx.fillStyle = '#7a4a24';
    ctx.beginPath(); ctx.arc(0, -12.4, 5.5, Math.PI, 0); ctx.fill();
    ctx.fillRect(-5.5, -12.4, 11, 1.6);
    ctx.strokeStyle = '#3f2410'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, -12.4, 5.5, Math.PI, 0); ctx.stroke(); ctx.strokeRect(-5.5, -12.4, 11, 1.6);
    ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.ellipse(-2, -15.8, 1.8, .9, -.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f0c040'; ctx.beginPath(); ctx.arc(2.6, -13.4, .9, 0, Math.PI * 2); ctx.fill(); // broche
    ctx.fillStyle = '#e8f6f0'; // pluma (se mece)
    ctx.beginPath(); ctx.moveTo(-1.5, -15.6); ctx.quadraticCurveTo(-8, -21 + fl * .5, -12 + fl * .6, -16 + fl); ctx.quadraticCurveTo(-7, -17.6, -1.5, -15.6); ctx.fill();
    ctx.strokeStyle = '#2f8f7a'; ctx.lineWidth = .8; ctx.stroke();
    // ojo
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2, -10, 1.6, 2);
    ctx.fillStyle = '#fff'; ctx.fillRect(2.9, -10, .6, .8);
    // brazo de la espada (misma animación que el soldado)
    let ang = 0.3;
    if (h.state === 'windup') ang = -1.9 * Math.min(1, h.st / 0.25);
    else if (h.state === 'swing') ang = -1.9 + 3.2 * Math.min(1, h.st / 0.12);
    else if (h.state === 'recover') ang = 1.3 - 1.0 * Math.min(1, h.st / 0.5);
    else if (moving) ang = 0.3 + Math.sin(h.t * 10) * .15;
    ctx.save();
    ctx.translate(4, 0);
    ctx.rotate(ang);
    ctx.fillStyle = '#2f8f7a'; ctx.fillRect(-2.6, -1.8, 3.6, 3.6); // manga teñida
    ctx.fillStyle = '#f2c8a0'; ctx.fillRect(-.5, -1.5, 3, 3);
    ctx.fillStyle = '#2f8f7a'; ctx.fillRect(2, -1, 4, 2); // empuñadura forrada
    ctx.fillStyle = '#d4a020'; ctx.fillRect(5, -3.5, 2, 7);
    ctx.fillStyle = '#e8eef4'; ctx.fillRect(7, -1.2, 14, 2.4);
    ctx.beginPath(); ctx.moveTo(21, -1.2); ctx.lineTo(24, 0); ctx.lineTo(21, 1.2); ctx.fill();
    ctx.strokeStyle = '#6f7a86'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(7, -1.2); ctx.lineTo(21, -1.2); ctx.lineTo(24, 0); ctx.lineTo(21, 1.2); ctx.lineTo(7, 1.2); ctx.stroke();
    ctx.fillStyle = '#9aa6b2'; ctx.fillRect(7, 0, 14, 1.2);
    ctx.fillStyle = '#e0504a'; ctx.beginPath(); ctx.arc(1.4, 0, .9, 0, Math.PI * 2); ctx.fill(); // gema en el pomo
    ctx.restore();
    if (h.state === 'swing') {
        ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(4, 0, 22, -1.6, 1.2); ctx.stroke();
    }
    ctx.restore();
}
function drawLancero(ctx, h) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(0, 12, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(h.face, 1);
    const moving = Math.hypot(h.vx, h.vy) > 8;
    const bob = moving ? Math.abs(Math.sin(h.t * 10)) * 1.5 : 0;
    const step = moving ? Math.sin(h.t * 10) * 2 : 0;
    ctx.translate(0, -bob);
    // legs
    ctx.fillStyle = '#3b2b22';
    ctx.fillRect(-4 + step, 6, 3, 6); ctx.fillRect(1 - step, 6, 3, 6);
    ctx.strokeStyle = '#1f1611'; ctx.lineWidth = .8; ctx.strokeRect(-4 + step, 6, 3, 6); ctx.strokeRect(1 - step, 6, 3, 6); // (+) contorno
    // body (tunic)
    ctx.fillStyle = '#4f7f3a';
    ctx.beginPath(); ctx.roundRect(-6, -5, 12, 13, 3); ctx.fill();
    ctx.strokeStyle = '#2f5a24'; ctx.lineWidth = 1; ctx.stroke(); // (+) contorno
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-4.5, -4, 2, 6); // (+) brillo
    ctx.fillStyle = '#f0c040'; ctx.fillRect(-6, 3, 12, 2); // belt
    // head
    ctx.fillStyle = '#f2c8a0';
    ctx.beginPath(); ctx.arc(0, -10, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#a86f48'; ctx.lineWidth = .9; ctx.stroke(); // (+) contorno
    ctx.fillStyle = 'rgba(255,120,120,.4)'; ctx.beginPath(); ctx.ellipse(3, -8, 1.6, 1, 0, 0, Math.PI * 2); ctx.fill(); // (+) mejilla
    // helmet
    ctx.fillStyle = '#b8c0c8';
    ctx.beginPath(); ctx.arc(0, -12.4, 5.5, Math.PI, 0); ctx.fill();
    ctx.fillRect(-5.5, -12.4, 11, 1.6);
    ctx.strokeStyle = '#69737d'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, -12.4, 5.5, Math.PI, 0); ctx.stroke(); ctx.strokeRect(-5.5, -12.4, 11, 1.6); // (+) contorno
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(-2, -15.8, 1.8, .9, -.4, 0, Math.PI * 2); ctx.fill(); // (+) brillo
    ctx.fillStyle = '#f0b030'; // plume
    ctx.beginPath(); ctx.ellipse(-2, -19.4, 4, 2, -.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#9a6a14'; ctx.lineWidth = .8; ctx.stroke(); // (+) contorno
    // eye
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2, -10, 1.6, 2);
    // spear arm: thrust (empuje) depends on attack phase
    if (h.sinLanza) { ctx.restore(); return; } // el super lancero dibuja su propia lanza
    const Q = C.lancero;
    let off = 0, ang = h.aim == null ? -0.1 : h.aim; // la lanza apunta al enemigo (h.aim)
    if (h.state === 'windup') off = -6 * Math.min(1, h.st / Q.alza);
    else if (h.state === 'swing') off = -6 + 15 * Math.min(1, h.st / Q.tajo);
    else if (h.state === 'recover') off = 9 - 9 * Math.min(1, h.st / Q.recupera);
    else if (moving) ang += Math.sin(h.t * 10) * .05;
    ctx.save();
    ctx.translate(4, 1);
    ctx.rotate(ang);
    ctx.translate(off, 0);
    ctx.fillStyle = '#7a5230'; ctx.fillRect(-6, -1, 36, 2);       // shaft
    ctx.strokeStyle = '#4a2f18'; ctx.lineWidth = .7; ctx.strokeRect(-6, -1, 36, 2); // (+) contorno
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-5, -.8, 34, .7);        // (+) brillo
    ctx.fillStyle = '#c0392b'; ctx.fillRect(27, -2.4, 2, 4.8);    // tassel
    ctx.fillStyle = '#e8eef4';
    ctx.beginPath(); ctx.moveTo(30, -2.6); ctx.lineTo(39, 0); ctx.lineTo(30, 2.6); ctx.closePath(); ctx.fill(); // tip
    ctx.strokeStyle = '#6f7a86'; ctx.lineWidth = .7; ctx.stroke(); // (+) contorno
    ctx.fillStyle = '#f2c8a0'; ctx.fillRect(-1.5, -1.8, 4, 3.6);   // hand
    ctx.restore();
    // thrust trail
    if (h.state === 'swing') {
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2;
      ctx.save(); ctx.translate(4, 1); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(26, 0); ctx.moveTo(14, -3); ctx.lineTo(30, -3); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
}
// Destello de golpe: dibuja en un lienzo auxiliar y tiñe SOLO la silueta (nada de transparencia). Parpadea blanco/rojo.
D.destello=function(g,x,y,k,w,h,fn,t){const sc=g.getTransform().a,W=Math.ceil(w*k*sc),H=Math.ceil(h*k*sc);D._oc=D._oc||document.createElement('canvas');const o=D._oc;
 if(o.width<W||o.height<H){o.width=Math.max(o.width,W);o.height=Math.max(o.height,H);D._cc=o.getContext('2d');} // el lienzo se reutiliza: solo crece (antes se re-creaba cada cuadro = lag)
 const c=D._cc||(D._cc=o.getContext('2d'));c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,o.width,o.height);
 c.setTransform(k*sc,0,0,k*sc,W/2,H/2);fn(c);
 c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.fillStyle=Math.floor(t*24)%2?'rgba(255,255,255,.85)':'rgba(255,70,50,.6)';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';
 g.drawImage(o,0,0,W,H,x-w*k/2,y-h*k/2,w*k,h*k);};
function dibH(t){return t==='jugador'?drawJugador:t==='jefeE'?drawJefeEscudero:t==='jefeL'?drawJefeLancero:t==='jefeA'?drawJefeArquero:t==='mago'?drawMago:t==='bufon'?drawBufon:t==='escudo'?drawEscudero:t==='jefe'?drawJefe:t==='lanza'?drawLancero:t==='arquero'?drawArquero:drawSoldier;}
// Escudero: mismo cuerpo chibi que soldado, lancero y arquero (cabeza grande, ojo, mejilla), con túnica naranja, gorro de cuero con banda de acero, escudo redondo y daga.
// Ataque: ALZA = sube el escudo y se cubre (la daga se echa atrás); TAJO = asoma la daga con una puñalada rápida; RECUPERA = baja el escudo.
function drawEscudero(ctx,h){
 ctx.save();ctx.translate(h.x,h.y);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,12,10,3.5,0,0,Math.PI*2);ctx.fill();
 ctx.scale(h.face,1);const moving=Math.hypot(h.vx,h.vy)>8,bob=moving?Math.abs(Math.sin(h.t*10))*1.5:0,step=moving?Math.sin(h.t*10)*2:0;ctx.translate(0,-bob);
 const ol=(c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();};
 // fases del ataque: up = qué tan levantado está el escudo (0..1), dg = desplazamiento de la daga (atrás negativo, puñalada positivo)
 let up=0,dg=-5;const st=h.st||0;
 if(h.state==='windup'){const p=Math.min(1,st/.3);up=p;dg=-5-2*p;}
 else if(h.state==='swing'){const q=Math.min(1,st/.12);up=1;dg=-7+20*q;}
 else if(h.state==='recover'){const r=Math.min(1,st/.6);up=1-r;dg=13*(1-r)-5*r;}
 else if(moving)dg=-5+Math.sin(h.t*10)*1.2;
 // piernas
 ctx.fillStyle='#3b2b22';ctx.fillRect(-4+step,6,3,6);ctx.fillRect(1-step,6,3,6);ctx.strokeStyle='#1f1611';ctx.lineWidth=.8;ctx.strokeRect(-4+step,6,3,6);ctx.strokeRect(1-step,6,3,6);
 // túnica naranja con cinturón de cuero
 ctx.beginPath();ctx.roundRect(-6,-5,12,13,3);ctx.fillStyle='#d9772a';ctx.fill();ol('#8f4a12',1);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(-4.5,-4,2,6);
 ctx.fillStyle='#6b4a2a';ctx.fillRect(-6,3,12,2);ctx.fillStyle='#c8d0d8';ctx.fillRect(-1,2.8,2,2.4);
 // cabeza (cara descubierta)
 ctx.beginPath();ctx.arc(0,-10,5,0,Math.PI*2);ctx.fillStyle='#f2c8a0';ctx.fill();ol('#a86f48',.9);
 ctx.fillStyle='rgba(255,120,120,.4)';ctx.beginPath();ctx.ellipse(3,-8,1.6,1,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#1b1b1b';ctx.fillRect(2,-10,1.6,2);
 // gorro de cuero con banda de acero y una pluma corta naranja
 ctx.beginPath();ctx.arc(0,-12.2,5.6,Math.PI,0);ctx.fillStyle='#8a5a2a';ctx.fill();ol('#4a2f18',1);
 ctx.fillStyle='#aab4be';ctx.fillRect(-5.6,-12.6,11.2,1.8);ctx.strokeStyle='#5b646d';ctx.lineWidth=.8;ctx.strokeRect(-5.6,-12.6,11.2,1.8);
 ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(-2,-15.6,1.8,.9,-.4,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.moveTo(-1,-17.4);ctx.quadraticCurveTo(-3,-23,-8,-21);ctx.quadraticCurveTo(-4,-20.4,-1,-17.4);ctx.fillStyle='#f0a030';ctx.fill();ol('#9a5a10',.7);
 // escudo redondo: en el brazo de atrás (como el soldado) al caminar; al atacar sube y se adelanta para cubrir
 ctx.save();ctx.translate(-6.2+14.8*up,2-6.5*up);const k=1+.22*up;ctx.scale(k,k);
 ctx.beginPath();ctx.arc(0,0,6.6,0,7);ctx.fillStyle='#8a5a2a';ctx.fill();ol('#4a2f18',1);
 ctx.strokeStyle='#9aa3ad';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,5.4,0,7);ctx.stroke();
 ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-3,-4.6);ctx.lineTo(-3,4.6);ctx.moveTo(3,-4.6);ctx.lineTo(3,4.6);ctx.stroke();
 ctx.beginPath();ctx.arc(0,0,2.2,0,7);ctx.fillStyle='#c8d0d8';ctx.fill();ol('#5b646d',.8);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(-1,-1.2,1,.9);ctx.restore();
 // daga: se echa atrás al cubrirse y asoma por el lado del escudo en la puñalada
 ctx.save();ctx.translate(5+dg,-1-3*up);
 ctx.fillStyle='#f2c8a0';ctx.fillRect(-1.5,-1.4,3.4,2.8);ctx.fillStyle='#6b4a2a';ctx.fillRect(1.6,-1,3,2);ctx.fillStyle='#d4a020';ctx.fillRect(4.4,-2.6,1.8,5.2);
 ctx.beginPath();ctx.moveTo(6.2,-1.4);ctx.lineTo(12.5,-1.2);ctx.lineTo(16,0);ctx.lineTo(12.5,1.2);ctx.lineTo(6.2,1.4);ctx.closePath();ctx.fillStyle='#e8eef4';ctx.fill();ol('#6f7a86',.7);ctx.fillStyle='#9aa6b2';ctx.fillRect(6.4,.2,6,1);ctx.restore();
 if(h.state==='swing'){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(8,-2.4);ctx.lineTo(24,-2.4);ctx.moveTo(10,.8);ctx.lineTo(22,.8);ctx.stroke();}
 ctx.restore();}
// Arquero: mismo cuerpo que el soldado y el lancero (cabeza grande, ojo, mejilla), con gorro verde de pluma roja, jubón verde, bandolera con carcaj y un arco grande. windup = tensa, swing = suelta.
function drawArquero(ctx,h){
 ctx.save();ctx.translate(h.x,h.y);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,12,10,3.5,0,0,Math.PI*2);ctx.fill();
 ctx.scale(h.face,1);const moving=Math.hypot(h.vx,h.vy)>8,bob=moving?Math.abs(Math.sin(h.t*10))*1.5:0,step=moving?Math.sin(h.t*10)*2:0;ctx.translate(0,-bob);
 // carcaj asomando por la espalda
 ctx.save();ctx.translate(-6,-4);ctx.rotate(-.5);ctx.fillStyle='#8a5a2a';ctx.beginPath();ctx.roundRect(-2.6,-4,5.2,13,1.6);ctx.fill();ctx.strokeStyle='#4a2f18';ctx.lineWidth=.9;ctx.stroke();
 for(const dx of[-1.4,0,1.4]){ctx.fillStyle='#c0392b';ctx.fillRect(dx-.8,-8,1.6,4.4);ctx.fillStyle='#e8eef4';ctx.fillRect(dx-.3,-5,.6,2);}ctx.restore();
 ctx.fillStyle='#3b2b22';ctx.fillRect(-4+step,6,3,6);ctx.fillRect(1-step,6,3,6);ctx.strokeStyle='#1f1611';ctx.lineWidth=.8;ctx.strokeRect(-4+step,6,3,6);ctx.strokeRect(1-step,6,3,6);
 ctx.fillStyle='#4f9a3e';ctx.beginPath();ctx.roundRect(-6,-5,12,13,3);ctx.fill();ctx.strokeStyle='#2f6a24';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(-4.5,-4,2,6);
 ctx.fillStyle='#8a5a2a';ctx.fillRect(-6,3,12,2); // cinturón
 ctx.strokeStyle='#8a5a2a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-5,-5);ctx.lineTo(5,6);ctx.stroke(); // bandolera
 ctx.fillStyle='#f2c8a0';ctx.beginPath();ctx.arc(0,-10,5,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#a86f48';ctx.lineWidth=.9;ctx.stroke();
 ctx.fillStyle='rgba(255,120,120,.4)';ctx.beginPath();ctx.ellipse(3,-8,1.6,1,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#1b1b1b';ctx.fillRect(2,-10,1.6,2);
 if(!h.capucha){ // gorro verde puntiagudo con pluma
 ctx.beginPath();ctx.moveTo(-6,-12);ctx.quadraticCurveTo(-4,-19,3,-20);ctx.quadraticCurveTo(8,-21,10,-17);ctx.quadraticCurveTo(4,-17,5.6,-12);ctx.closePath();ctx.fillStyle='#3f8a3a';ctx.fill();ctx.strokeStyle='#235a1e';ctx.lineWidth=1;ctx.stroke();
 ctx.beginPath();ctx.ellipse(0,-12,6.6,1.6,0,0,Math.PI*2);ctx.fillStyle='#2f7a2c';ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(-2,-16,1.6,.8,-.4,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.moveTo(1,-18);ctx.quadraticCurveTo(-3,-26,-8,-22);ctx.quadraticCurveTo(-4,-22,1,-18);ctx.fillStyle='#e8364f';ctx.fill();ctx.strokeStyle='#8f1e30';ctx.lineWidth=.7;ctx.stroke(); // pluma
 }
 if(h.sinArco){ctx.restore();return;}
 // arco grande al frente
 const Q=C.arquero;let p=0,arrow=false;if(h.state==='windup'){p=Math.min(1,h.st/Q.alza);arrow=true;}
 ctx.save();ctx.translate(5,-3);ctx.lineCap='round';
 ctx.strokeStyle='#4a2f18';ctx.lineWidth=3.6;ctx.beginPath();ctx.arc(-2,0,12,-1.1,1.1);ctx.stroke();ctx.strokeStyle='#a87a42';ctx.lineWidth=2.1;ctx.beginPath();ctx.arc(-2,0,12,-1.1,1.1);ctx.stroke();
 const ex=-2+12*Math.cos(1.1),ey=12*Math.sin(1.1),mx=ex-9*p+(h.state==='swing'?1.5:0);
 ctx.strokeStyle='#f4ecd0';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(ex,-ey);ctx.lineTo(mx,0);ctx.lineTo(ex,ey);ctx.stroke();
 if(arrow){ctx.strokeStyle='#7a5230';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(mx,0);ctx.lineTo(mx+16,0);ctx.stroke();ctx.fillStyle='#e8eef4';ctx.beginPath();ctx.moveTo(mx+15,-2.2);ctx.lineTo(mx+20,0);ctx.lineTo(mx+15,2.2);ctx.fill();ctx.fillStyle='#c0392b';ctx.fillRect(mx,-1.8,3,3.6);}
 ctx.fillStyle='#f2c8a0';ctx.beginPath();ctx.arc(mx,0,1.9,0,7);ctx.fill();ctx.beginPath();ctx.arc(ex-2,0,1.9,0,7);ctx.fill();ctx.restore();
 ctx.restore();}
// SUPER ARQUERO (nivel 4 de la Conquista): el arquero en versión épica: capa y capucha esmeralda con filo dorado, diadema con gema turquesa, pluma blanca larga y un ARCO RÚNICO de plata.
// Animación propia: ALZA = levanta el arco, aparecen 3 flechas de luz en abanico y runas que giran; TAJO = suelta con destello y onda; RECUPERA = baja el arco.
function drawJefeArquero(ctx,h){
 const moving=Math.hypot(h.vx,h.vy)>8,bob=moving?Math.abs(Math.sin(h.t*10))*1.5:0,sw=Math.sin(h.t*6)*.8,st=h.st||0,Q=C.jefeA;
 const tr=()=>{ctx.translate(h.x,h.y);ctx.scale(h.face,1);ctx.translate(0,-bob);};
 ctx.save();tr();ctx.beginPath();ctx.moveTo(-5,-7);ctx.lineTo(5,-7);ctx.lineTo(9+sw,10.5);ctx.lineTo(4,8.5);ctx.lineTo(0,12);ctx.lineTo(-5,8.5);ctx.lineTo(-9-sw,10.5);ctx.closePath();
 ctx.fillStyle='#1f6a4a';ctx.fill();ctx.strokeStyle='#0b3324';ctx.lineWidth=1;ctx.stroke();ctx.strokeStyle='#e0c060';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(9+sw,10.5);ctx.lineTo(4,8.5);ctx.lineTo(0,12);ctx.lineTo(-5,8.5);ctx.lineTo(-9-sw,10.5);ctx.stroke(); // capa esmeralda con filo dorado
 ctx.beginPath();ctx.ellipse(-1.2,-11,7.4,7.3,0,0,7);ctx.fillStyle='#237a55';ctx.fill();ctx.strokeStyle='#0b3324';ctx.lineWidth=1;ctx.stroke();ctx.restore(); // capucha (parte de atrás)
 const p=Object.create(h);p.sinArco=true;p.capucha=true;drawArquero(ctx,p);
 ctx.save();tr();
 ctx.beginPath();ctx.moveTo(-6,-4.5);ctx.lineTo(6,-4.5);ctx.lineTo(5,5);ctx.lineTo(0,7.5);ctx.lineTo(-5,5);ctx.closePath();ctx.fillStyle='#237a55';ctx.fill();ctx.strokeStyle='#0b3324';ctx.lineWidth=.9;ctx.stroke(); // tabardo esmeralda
 ctx.strokeStyle='#e0c060';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-5,5);ctx.lineTo(0,7.5);ctx.lineTo(5,5);ctx.stroke();
 ctx.beginPath();ctx.moveTo(0,-2.6);ctx.lineTo(2,.2);ctx.lineTo(0,3);ctx.lineTo(-2,.2);ctx.closePath();ctx.fillStyle='#5ff0d0';ctx.fill();ctx.strokeStyle='#1a7a6a';ctx.lineWidth=.6;ctx.stroke(); // gema del pecho
 ctx.beginPath();ctx.ellipse(5.8,-4.2,3.4,2.6,-.3,0,7);ctx.fillStyle='#cfd8e0';ctx.fill();ctx.strokeStyle='#4a5560';ctx.lineWidth=.9;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.ellipse(5,-5,1.2,.6,-.3,0,7);ctx.fill(); // hombrera de plata
 ctx.beginPath();ctx.arc(0,-10.4,5.7,Math.PI*1.02,Math.PI*1.98);ctx.strokeStyle='#237a55';ctx.lineWidth=2.8;ctx.stroke();ctx.beginPath();ctx.arc(0,-10.4,4.5,Math.PI*1.08,Math.PI*1.92);ctx.strokeStyle='#e0c060';ctx.lineWidth=.8;ctx.stroke(); // borde de la capucha y diadema
 ctx.beginPath();ctx.moveTo(-4,-15.4);ctx.quadraticCurveTo(-8,-17,-11.5,-14.5+sw*.6);ctx.quadraticCurveTo(-8,-13.6,-6.4,-11.4);ctx.closePath();ctx.fillStyle='#237a55';ctx.fill();ctx.strokeStyle='#0b3324';ctx.lineWidth=.8;ctx.stroke(); // punta de la capucha
 ctx.beginPath();ctx.moveTo(2.8,-15.9);ctx.lineTo(4,-14.6);ctx.lineTo(2.8,-13.3);ctx.lineTo(1.6,-14.6);ctx.closePath();ctx.fillStyle='#5ff0d0';ctx.fill(); // gema de la diadema
 ctx.beginPath();ctx.moveTo(-2.4,-15.6);ctx.quadraticCurveTo(-5,-23,-10.5,-22.5+sw*.6);ctx.quadraticCurveTo(-6,-20.5,-3.6,-15.2);ctx.closePath();ctx.fillStyle='#f4f6fa';ctx.fill();ctx.strokeStyle='#8a94a4';ctx.lineWidth=.7;ctx.stroke();ctx.strokeStyle='#b8c0cc';ctx.beginPath();ctx.moveTo(-3,-15.6);ctx.quadraticCurveTo(-5.6,-21.4,-9.6,-22+sw*.6);ctx.stroke(); // pluma blanca
 // ARCO RÚNICO
 let pr=0,ang=0,arr=false,boom=0;if(h.state==='windup'){pr=Math.min(1,st/Q.alza);ang=-.1*pr;arr=true;}else if(h.state==='swing'){boom=Math.min(1,st/Q.tajo);ang=-.1;}else if(h.state==='recover'){ang=-.1*(1-Math.min(1,st/Q.recupera));}
 ctx.translate(5,-3);ctx.rotate(ang);ctx.lineCap='round';const R=15,A=1.05,ex=-2+R*Math.cos(A),ey=R*Math.sin(A),mx=ex-12*pr+(h.state==='swing'?2.5:0);
 if(pr>0||boom>0){ctx.save();ctx.globalCompositeOperation='lighter';const gl=ctx.createRadialGradient(mx+10,0,1,mx+10,0,20);gl.addColorStop(0,'rgba(95,240,208,'+(.55*Math.max(pr,1-boom))+')');gl.addColorStop(1,'rgba(95,240,208,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(mx+10,0,20,0,7);ctx.fill();ctx.restore();} // resplandor turquesa
 ctx.strokeStyle='#3a4450';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-2,0,R,-A,A);ctx.stroke();ctx.strokeStyle='#cfd8e0';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(-2,0,R,-A,A);ctx.stroke(); // palas de plata
 ctx.strokeStyle='#5ff0d0';ctx.lineWidth=.8;for(const s of[-1,1]){ctx.beginPath();ctx.arc(-2,0,R,s*.35,s*.75,s<0);ctx.stroke();} // runas grabadas
 for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(ex,s*ey);ctx.quadraticCurveTo(ex+4,s*(ey+1),ex+3,s*(ey+4));ctx.strokeStyle='#e0c060';ctx.lineWidth=1.6;ctx.stroke();} // puntas doradas curvas
 ctx.strokeStyle=pr>0?'#bffff0':'#f4ecd0';ctx.lineWidth=pr>0?1.2:.9;ctx.beginPath();ctx.moveTo(ex,-ey);ctx.lineTo(mx,0);ctx.lineTo(ex,ey);ctx.stroke(); // cuerda (brilla al tensar)
 ctx.fillStyle='#3b2b22';ctx.fillRect(10.6,-2.6,3.2,5.2);ctx.beginPath();ctx.arc(12.2,0,1.5,0,7);ctx.fillStyle='#5ff0d0';ctx.fill(); // empuñadura con gema
 if(arr){ctx.save();ctx.globalCompositeOperation='lighter';for(const da of[-.16,0,.16]){ctx.save();ctx.translate(mx,0);ctx.rotate(da*pr);ctx.strokeStyle='rgba(95,240,208,'+(.45*pr)+')';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(20,0);ctx.stroke();ctx.strokeStyle='rgba(230,255,250,'+(.4+.6*pr)+')';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(20,0);ctx.stroke();ctx.fillStyle='rgba(200,255,245,'+pr+')';ctx.beginPath();ctx.moveTo(19,-2.4);ctx.lineTo(25,0);ctx.lineTo(19,2.4);ctx.closePath();ctx.fill();ctx.restore();} // 3 flechas de luz en abanico
  for(let i=0;i<3;i++){const a2=st*5+i*2.09;ctx.fillStyle='rgba(150,255,230,'+(.8*pr)+')';ctx.beginPath();ctx.arc(4+Math.cos(a2)*14,Math.sin(a2)*14,1.4,0,7);ctx.fill();} // runas girando
  ctx.restore();}
 if(boom>0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(140,255,225,'+(1-boom)+')';ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(16,0,4+boom*14,6+boom*16,0,0,7);ctx.stroke();ctx.strokeStyle='rgba(230,255,250,'+(1-boom)*.8+')';ctx.lineWidth=1.6;for(const yy of[-4,0,4]){ctx.beginPath();ctx.moveTo(18+boom*8,yy);ctx.lineTo(30+boom*14,yy*1.4);ctx.stroke();}ctx.restore();} // suelta: onda y estela
 ctx.fillStyle='#f2c8a0';ctx.beginPath();ctx.arc(mx,0,1.9,0,7);ctx.fill();ctx.beginPath();ctx.arc(12.2,2.8,1.9,0,7);ctx.fill(); // manos
 ctx.restore();}
function drawBufon(ctx,h){ctx.save();ctx.translate(h.x,h.y);ctx.scale(h.face,1);BU.cuerpo(ctx,{t:h.t,mov:Math.hypot(h.vx,h.vy)>8,ac:'pasea',st:0,tp:0});ctx.restore();} // bufón (bufon.js) para el bestiario
// MAGO (héroe): un aventurero joven con hechizos (no un anciano): vincha blanca con gema, pelo castaño revuelto, jubón índigo con ribetes dorados, capita corta carmesí, brazalete de cuero, libro de hechizos al cinto y un bastón con orbe.
// Animación: ALZA = levanta el bastón hacia atrás y el orbe se carga (crece, chispas); TAJO = empuja el bastón al frente, destello y anillo; RECUPERA = baja el bastón y el orbe se apaga.
function drawMago(ctx,h){
 ctx.save();ctx.translate(h.x,h.y);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,12,10,3.5,0,0,Math.PI*2);ctx.fill();
 ctx.scale(h.face,1);const moving=Math.hypot(h.vx,h.vy)>8,bob=moving?Math.abs(Math.sin(h.t*10))*1.5:0,step=moving?Math.sin(h.t*10)*2:0,sw=Math.sin(h.t*6)*.8,st=h.st||0,Q=C.mago;ctx.translate(0,-bob);
 // capita corta por detrás
 ctx.beginPath();ctx.moveTo(-5,-6);ctx.lineTo(5,-6);ctx.lineTo(7+sw,7);ctx.lineTo(3,5.5);ctx.lineTo(-1,8);ctx.lineTo(-5,5.5);ctx.lineTo(-8-sw,7);ctx.closePath();ctx.fillStyle='#b0364e';ctx.fill();ctx.strokeStyle='#5a1426';ctx.lineWidth=1;ctx.stroke();
 ctx.fillStyle='#4a3626';ctx.fillRect(-4+step,6,3,6);ctx.fillRect(1-step,6,3,6);ctx.strokeStyle='#241a10';ctx.lineWidth=.8;ctx.strokeRect(-4+step,6,3,6);ctx.strokeRect(1-step,6,3,6); // botas
 ctx.fillStyle='#4a55c8';ctx.beginPath();ctx.roundRect(-6,-5,12,13,3);ctx.fill();ctx.strokeStyle='#262a78';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(-4.5,-4,2,6);
 ctx.fillStyle='#e0c060';ctx.fillRect(-6,3,12,2);ctx.fillRect(-.8,-5,1.6,8); // cinturón y ribete dorado
 ctx.save();ctx.translate(-5.4,3.4);ctx.rotate(.2);ctx.fillStyle='#7a3a2a';ctx.beginPath();ctx.roundRect(-2.4,-1,4.8,6,1);ctx.fill();ctx.strokeStyle='#3a1a10';ctx.lineWidth=.7;ctx.stroke();ctx.fillStyle='#e0c060';ctx.fillRect(-1.4,.6,2.8,.9);ctx.restore(); // libro de hechizos
 ctx.fillStyle='#f2c8a0';ctx.beginPath();ctx.arc(0,-10,5,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#a86f48';ctx.lineWidth=.9;ctx.stroke();
 ctx.fillStyle='rgba(255,120,120,.4)';ctx.beginPath();ctx.ellipse(3,-8,1.6,1,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#1b1b1b';ctx.fillRect(2,-10,1.6,2);
 // pelo castaño revuelto + vincha blanca con gema
 ctx.beginPath();ctx.moveTo(-5.2,-9);ctx.quadraticCurveTo(-6.4,-16.6,0,-16.8);ctx.quadraticCurveTo(5.8,-16.6,5.2,-11.6);ctx.quadraticCurveTo(2,-13.6,-1,-12.6);ctx.quadraticCurveTo(-3.6,-12,-5.2,-9);ctx.closePath();ctx.fillStyle='#6a4426';ctx.fill();ctx.strokeStyle='#3a2410';ctx.lineWidth=.9;ctx.stroke();
 ctx.beginPath();ctx.moveTo(-2,-16.4);ctx.lineTo(-4.4,-20);ctx.lineTo(-.4,-17.4);ctx.lineTo(1.6,-20.8);ctx.lineTo(2.8,-16.8);ctx.closePath();ctx.fillStyle='#6a4426';ctx.fill();ctx.stroke(); // mechones
 ctx.beginPath();ctx.arc(0,-11.4,5.5,Math.PI*1.08,Math.PI*1.92);ctx.strokeStyle='#f4f6fa';ctx.lineWidth=2;ctx.stroke();
 ctx.beginPath();ctx.moveTo(2.4,-17.6);ctx.lineTo(4,-16);ctx.lineTo(2.4,-14.4);ctx.lineTo(.8,-16);ctx.closePath();ctx.fillStyle='#6fe0ff';ctx.fill();ctx.strokeStyle='#2a6a8a';ctx.lineWidth=.7;ctx.stroke();
 // bastón con orbe
 let p=0,boom=0,ang=-1.25;if(h.state==='windup'){p=Math.min(1,st/Q.alza);ang=-1.25-.55*p;}else if(h.state==='swing'){boom=Math.min(1,st/Q.tajo);ang=-1.8+1.25*boom;}else if(h.state==='recover'){const q=Math.min(1,st/Q.recupera);ang=-.55-.7*q;}else if(moving)ang+=Math.sin(h.t*10)*.06;
 const pw=h.state==='swing'?1:h.state==='recover'?Math.max(0,1-st/Q.recupera):p;
 ctx.save();ctx.translate(5,-2);ctx.rotate(ang);ctx.lineCap='round';
 ctx.strokeStyle='#3a2410';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(21,0);ctx.stroke();ctx.strokeStyle='#9a6a34';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(21,0);ctx.stroke();
 ctx.strokeStyle='#e0c060';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(18,-3);ctx.quadraticCurveTo(25,0,18,3);ctx.stroke(); // garras doradas que sostienen el orbe
 const R=3.2+pw*2,gr=ctx.createRadialGradient(24,0,1,24,0,9+pw*9);gr.addColorStop(0,'rgba(120,230,255,'+(.4+.5*pw)+')');gr.addColorStop(1,'rgba(120,230,255,0)');
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=gr;ctx.beginPath();ctx.arc(24,0,9+pw*9,0,7);ctx.fill();
 if(h.state==='windup')for(let i=0;i<4;i++){const a2=h.st*9+i*1.57,rr=7+pw*5;ctx.fillStyle='rgba(190,245,255,'+(.8*pw)+')';ctx.beginPath();ctx.arc(24+Math.cos(a2)*rr,Math.sin(a2)*rr,1.2,0,7);ctx.fill();} // chispas que giran
 if(boom>0&&boom<1){ctx.strokeStyle='rgba(200,250,255,'+(1-boom)+')';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(24,0,6+boom*16,0,7);ctx.stroke();}
 ctx.restore();
 ctx.beginPath();ctx.arc(24,0,R,0,7);ctx.fillStyle='#aef0ff';ctx.fill();ctx.strokeStyle='#2a6a8a';ctx.lineWidth=.9;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(23,-1.1,1,0,7);ctx.fill();
 ctx.restore();
 ctx.fillStyle='#f2c8a0';ctx.beginPath();ctx.arc(5,-2,1.9,0,7);ctx.fill(); // mano
 ctx.fillStyle='#8a5a2a';ctx.fillRect(3.2,-4.4,3.6,2);
 ctx.restore();}
D.flecha=function(g,f){if(f.mag){const a=Math.atan2(f.vy,f.vx),p=1+.12*Math.sin(f.t*30);g.save();g.translate(f.x,f.y-14);g.globalCompositeOperation='lighter';g.rotate(a);const tr=g.createLinearGradient(-22,0,0,0);tr.addColorStop(0,'rgba(80,190,255,0)');tr.addColorStop(1,'rgba(120,225,255,.6)');g.fillStyle=tr;g.beginPath();g.moveTo(-22,0);g.lineTo(0,-4.6);g.lineTo(0,4.6);g.closePath();g.fill();const rg=g.createRadialGradient(0,0,1,0,0,11*p);rg.addColorStop(0,'rgba(190,245,255,.95)');rg.addColorStop(.45,'rgba(110,215,255,.55)');rg.addColorStop(1,'rgba(80,170,255,0)');g.fillStyle=rg;g.beginPath();g.arc(0,0,11*p,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,3,0,7);g.fill();g.restore();return;} // orbe del mago
 if(f.luz){const a=Math.atan2(f.vy,f.vx);g.save();g.translate(f.x,f.y-14);g.rotate(a);g.globalCompositeOperation='lighter';g.lineCap='round';g.strokeStyle='rgba(60,220,190,.35)';g.lineWidth=6;g.beginPath();g.moveTo(-16,0);g.lineTo(8,0);g.stroke();g.strokeStyle='rgba(120,255,225,.8)';g.lineWidth=2.4;g.beginPath();g.moveTo(-11,0);g.lineTo(8,0);g.stroke();g.strokeStyle='#eafffa';g.lineWidth=1;g.beginPath();g.moveTo(-6,0);g.lineTo(9,0);g.stroke();g.fillStyle='#eafffa';g.beginPath();g.moveTo(7,-3);g.lineTo(14,0);g.lineTo(7,3);g.closePath();g.fill();g.restore();return;} // flecha de luz del super arquero
 if(f.daga){g.save();g.translate(f.x,f.y-14);g.rotate(f.t*26);g.fillStyle='#e8eef4';g.strokeStyle='#6f7a86';g.lineWidth=.8;g.beginPath();g.moveTo(-1.6,-1);g.lineTo(8,0);g.lineTo(-1.6,1);g.closePath();g.fill();g.stroke();g.fillStyle='#d4a020';g.fillRect(-2.6,-3,1.6,6);g.fillStyle='#2f8f7a';g.fillRect(-6,-1,3.4,2);g.restore();return;}const a=Math.atan2(f.vy,f.vx);g.save();g.translate(f.x,f.y-14);g.rotate(a);g.strokeStyle='#7a5230';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(-9,0);g.lineTo(7,0);g.stroke();g.fillStyle='#e8eef4';g.beginPath();g.moveTo(6,-2.6);g.lineTo(12,0);g.lineTo(6,2.6);g.closePath();g.fill();g.strokeStyle='#6f7a86';g.lineWidth=.7;g.stroke();g.fillStyle='#c0392b';g.fillRect(-10,-2,4,4);g.restore();};
// Héroe jefe: el soldado raso en versión épica (capa roja, hombreras y yelmo dorados con cuernos, penacho grande). Se dibuja con k mayor (C.jefe.k).
function drawJefe(ctx,h){
 const moving=Math.hypot(h.vx,h.vy)>8,bob=moving?Math.abs(Math.sin(h.t*10))*1.5:0,sw=Math.sin(h.t*6)*.8;
 const tr=()=>{ctx.translate(h.x,h.y);ctx.scale(h.face,1);ctx.translate(0,-bob);};
 ctx.save();tr();ctx.beginPath();ctx.moveTo(-5,-7);ctx.lineTo(5,-7);ctx.lineTo(9+sw,10);ctx.lineTo(4,8);ctx.lineTo(0,11.5);ctx.lineTo(-5,8);ctx.lineTo(-9-sw,10);ctx.closePath();
 ctx.fillStyle='#8f1e30';ctx.fill();ctx.strokeStyle='#4f0f1c';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(-4,-6,2,10);ctx.restore(); // capa
 drawSoldier(ctx,h);
 ctx.save();tr();
 for(const sx of[-6.5,6.5]){ctx.beginPath();ctx.arc(sx,-4.4,3.1,0,7);ctx.fillStyle='#e0a824';ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=.9;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(sx-.8,-5.4,1.1,.6,-.4,0,7);ctx.fill();} // hombreras
 ctx.beginPath();ctx.moveTo(0,-3.4);ctx.lineTo(2.4,-.6);ctx.lineTo(0,2);ctx.lineTo(-2.4,-.6);ctx.closePath();ctx.fillStyle='#f6c93c';ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=.7;ctx.stroke(); // emblema
 ctx.beginPath();ctx.arc(0,-12.4,5.9,Math.PI*1.08,Math.PI*1.92);ctx.strokeStyle='#e0a824';ctx.lineWidth=1.8;ctx.stroke(); // banda dorada del yelmo
 for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*4.6,-14);ctx.quadraticCurveTo(s*9.5,-15,s*8.4,-21.5);ctx.quadraticCurveTo(s*6.6,-17.2,s*3.4,-16.4);ctx.closePath();ctx.fillStyle='#f3efe0';ctx.fill();ctx.strokeStyle='#8a806a';ctx.lineWidth=.9;ctx.stroke();} // cuernos
 ctx.beginPath();ctx.ellipse(-2,-21.4,5,2.6,-.5,0,7);ctx.fillStyle='#ff3f5e';ctx.fill();ctx.strokeStyle='#8f1e30';ctx.lineWidth=.9;ctx.stroke(); // penacho
 ctx.restore();}
// Jefe escudero (nivel 2): el Escudero en versión épica y más grande (k=2.1): capa azul acero, yelmo de acero con cresta, hombreras plateadas con filo dorado, emblema dorado en el pecho y escudo con aro dorado, pincho y gema.
// SUPER LANCERO (nivel 3 de la Conquista): el lancero con capa morada, armadura dorada, yelmo con cresta y una LANZA LEGENDARIA (asta dorada, alas y hoja de energía azul).
function drawJefeLancero(ctx,h){
 const moving=Math.hypot(h.vx,h.vy)>8,bob=moving?Math.abs(Math.sin(h.t*10))*1.5:0,sw=Math.sin(h.t*6)*.8;
 const tr=()=>{ctx.translate(h.x,h.y);ctx.scale(h.face,1);ctx.translate(0,-bob);};
 ctx.save();tr();ctx.beginPath();ctx.moveTo(-5,-7);ctx.lineTo(5,-7);ctx.lineTo(9+sw,10);ctx.lineTo(4,8);ctx.lineTo(0,11.5);ctx.lineTo(-5,8);ctx.lineTo(-9-sw,10);ctx.closePath();
 ctx.fillStyle='#4a2a6a';ctx.fill();ctx.strokeStyle='#22103a';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(-4,-6,2,10);ctx.restore(); // capa morada
 const p=Object.create(h);p.sinLanza=true;drawLancero(ctx,p);
 ctx.save();tr();
 ctx.beginPath();ctx.roundRect(-5.6,-4.6,11.2,7.4,2.6);ctx.fillStyle='#e0a824';ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=.9;ctx.stroke(); // peto dorado
 ctx.fillStyle='rgba(255,255,255,.45)';ctx.fillRect(-4.2,-3.8,2,4);ctx.fillStyle='#3a8cf0';ctx.beginPath();ctx.moveTo(0,-3.4);ctx.lineTo(1.8,-.6);ctx.lineTo(0,1.8);ctx.lineTo(-1.8,-.6);ctx.closePath();ctx.fill();ctx.strokeStyle='#14447f';ctx.lineWidth=.6;ctx.stroke(); // gema azul
 for(const sx of[-6.6,6.6]){ctx.beginPath();ctx.arc(sx,-4.4,3.2,0,7);ctx.fillStyle='#e0a824';ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(sx-.8,-5.4,1.1,.6,-.4,0,7);ctx.fill();} // hombreras
 ctx.beginPath();ctx.arc(0,-12.4,6.2,Math.PI,0);ctx.fillStyle='#e0a824';ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='#b8860f';ctx.fillRect(-6.2,-12.8,12.4,1.9); // yelmo dorado
 ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(-2.2,-16,2,.9,-.4,0,7);ctx.fill();
 ctx.beginPath();ctx.moveTo(-3,-17.8);ctx.lineTo(0,-24.5);ctx.lineTo(3,-17.8);ctx.closePath();ctx.fillStyle='#f6d060';ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=.8;ctx.stroke(); // cresta en punta
 ctx.beginPath();ctx.moveTo(-.6,-22);ctx.quadraticCurveTo(-6,-30,-14,-24+sw);ctx.quadraticCurveTo(-7,-24,-1.5,-19);ctx.closePath();ctx.fillStyle='#8a4ad0';ctx.fill();ctx.strokeStyle='#3a1a6a';ctx.lineWidth=.8;ctx.stroke(); // penacho morado
 // LANZA LEGENDARIA
 const Q=C.jefeL,st=h.st||0;let off=0,ang=h.aim==null?-0.1:h.aim;
 if(h.state==='windup')off=-8*Math.min(1,st/Q.alza);else if(h.state==='swing')off=-8+20*Math.min(1,st/Q.tajo);else if(h.state==='recover')off=12-12*Math.min(1,st/Q.recupera);else if(moving)ang+=Math.sin(h.t*10)*.05;
 ctx.translate(4,1);ctx.rotate(ang);ctx.translate(off,0);
 ctx.fillStyle='#d4a020';ctx.fillRect(-10,-1.4,50,2.8);ctx.strokeStyle='#8f640c';ctx.lineWidth=.7;ctx.strokeRect(-10,-1.4,50,2.8); // asta dorada
 ctx.fillStyle='#5a3a1c';for(const x of[-2,8,18])ctx.fillRect(x,-1.6,2.2,3.2); // tiras de cuero
 ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-9,-1.1,48,.8);
 ctx.beginPath();ctx.arc(-10.5,0,2,0,7);ctx.fillStyle='#e0a824';ctx.fill();ctx.strokeStyle='#8f640c';ctx.stroke(); // regatón
 ctx.fillStyle='#c0392b';ctx.beginPath();ctx.moveTo(35,1);ctx.quadraticCurveTo(33,7+sw,30,9);ctx.lineTo(33,9);ctx.quadraticCurveTo(36,6,37,1);ctx.closePath();ctx.fill(); // cinta roja
 for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(38,0);ctx.lineTo(36,s*6.5);ctx.lineTo(41.5,s*2.2);ctx.closePath();ctx.fillStyle='#e0a824';ctx.fill();ctx.strokeStyle='#8f640c';ctx.lineWidth=.7;ctx.stroke();} // alas de la guarda
 ctx.save();ctx.globalCompositeOperation='lighter';const gl=ctx.createRadialGradient(48,0,1,48,0,11);gl.addColorStop(0,'rgba(120,190,255,.7)');gl.addColorStop(1,'rgba(60,140,255,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.ellipse(48,0,12,7,0,0,7);ctx.fill();ctx.restore(); // brillo de energía
 ctx.beginPath();ctx.moveTo(40,0);ctx.quadraticCurveTo(44,-4.4,49,-2.6);ctx.lineTo(57,0);ctx.lineTo(49,2.6);ctx.quadraticCurveTo(44,4.4,40,0);ctx.closePath();ctx.fillStyle='#eaf6ff';ctx.fill();ctx.strokeStyle='#2a6ad0';ctx.lineWidth=.9;ctx.stroke(); // hoja
 ctx.strokeStyle='#7ab8ff';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(42,0);ctx.lineTo(55,0);ctx.stroke();
 ctx.fillStyle='#f2c8a0';ctx.fillRect(-1.5,-2,4,4); // mano
 if(h.state==='swing'){ctx.strokeStyle='rgba(200,235,255,.8)';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(14-off,0);ctx.lineTo(36-off,0);ctx.moveTo(18-off,-3.5);ctx.lineTo(38-off,-3.5);ctx.moveTo(18-off,3.5);ctx.lineTo(38-off,3.5);ctx.stroke();}
 ctx.restore();}
function drawJefeEscudero(ctx,h){
 const moving=Math.hypot(h.vx,h.vy)>8,bob=moving?Math.abs(Math.sin(h.t*10))*1.5:0,sw=Math.sin(h.t*6)*.8,st=h.st||0;
 let up=0;if(h.state==='windup')up=Math.min(1,st/.3);else if(h.state==='swing')up=1;else if(h.state==='recover')up=1-Math.min(1,st/.6);
 const tr=()=>{ctx.translate(h.x,h.y);ctx.scale(h.face,1);ctx.translate(0,-bob);};
 ctx.save();tr();ctx.beginPath();ctx.moveTo(-5,-7);ctx.lineTo(5,-7);ctx.lineTo(9+sw,10);ctx.lineTo(4,8);ctx.lineTo(0,11.5);ctx.lineTo(-5,8);ctx.lineTo(-9-sw,10);ctx.closePath();
 ctx.fillStyle='#2b4f80';ctx.fill();ctx.strokeStyle='#10233f';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(-4,-6,2,10);ctx.restore(); // capa
 drawEscudero(ctx,h);
 ctx.save();tr();
 for(const sx of[-6.6,6.6]){ctx.beginPath();ctx.arc(sx,-4.4,3.3,0,7);ctx.fillStyle='#c4ced8';ctx.fill();ctx.strokeStyle='#5b6a7a';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(sx-.8,-5.5,1.2,.6,-.4,0,7);ctx.fill();} // hombreras
 ctx.beginPath();ctx.moveTo(-2.6,-3.4);ctx.lineTo(2.6,-3.4);ctx.lineTo(2.6,.4);ctx.lineTo(0,2.8);ctx.lineTo(-2.6,.4);ctx.closePath();ctx.fillStyle='#3a8cf0';ctx.fill();ctx.strokeStyle='#14447f';ctx.lineWidth=.7;ctx.stroke(); // emblema de escudo azul
  // yelmo de acero con banda dorada, cresta azul y plumón
 ctx.beginPath();ctx.arc(0,-12.4,6.3,Math.PI,0);ctx.fillStyle='#aeb9c4';ctx.fill();ctx.strokeStyle='#4a5560';ctx.lineWidth=1;ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(-2.2,-16,2,.9,-.4,0,7);ctx.fill();
 ctx.fillStyle='#6f7f90';ctx.fillRect(-6.3,-12.8,12.6,1.9);ctx.strokeStyle='#3a4552';ctx.lineWidth=.6;ctx.strokeRect(-6.3,-12.8,12.6,1.9);
 ctx.beginPath();ctx.moveTo(-1.2,-18.4);ctx.quadraticCurveTo(-1,-27,-9.5,-26);ctx.quadraticCurveTo(-4.5,-23,-.4,-18.4);ctx.closePath();ctx.fillStyle='#3a8cf0';ctx.fill();ctx.strokeStyle='#14447f';ctx.lineWidth=.8;ctx.stroke(); // cresta
 // escudo: aro dorado, pincho y gema (misma posición que el del escudero)
 ctx.translate(-6.2+14.8*up,2-6.5*up);const k=1+.22*up;ctx.scale(k,k);
 ctx.beginPath();ctx.arc(0,0,6.9,0,7);ctx.strokeStyle='#4a5a6c';ctx.lineWidth=1.3;ctx.stroke();
 ctx.beginPath();ctx.arc(0,0,2.6,0,7);ctx.fillStyle='#dfe8f0';ctx.fill();ctx.strokeStyle='#4a5a6c';ctx.lineWidth=.7;ctx.stroke();
 ctx.beginPath();ctx.arc(0,0,1.1,0,7);ctx.fillStyle='#3a8cf0';ctx.fill();
 ctx.restore();}
D.heroe=function(g,h){ // h.est del juego → fase del soldado; los pies quedan en (h.x,h.y)
 const jf=C.esJ(h.tipo),k=jf?C.jefe.k:C.heroe.k,p=Object.create(h),dib=dibH(h.tipo);p.x=0;p.y=0;
 p.vx=h.mov?20:0;p.vy=0;
 p.state={persigue:'walk',alza:'windup',tajo:'swing',recupera:'recover'}[h.est];p.st=h.t;
 if(h.flash>0)D.destello(g,h.x+(Math.random()-.5)*3,h.y-12*k,k,jf?150:100,jf?110:70,c=>dib(c,p),h.t);
 else{ // sprite en caché por pose (tipo, estado, fase de la animación, aim): se dibuja una vez y luego solo drawImage
  const Z=Math.max(1,Math.min(3,Math.round(g.getTransform().a*k*2)/2)),N=C.esJ(h.tipo)?32:16,P=N===32?Math.PI:Math.PI/5,mov=!!h.mov,w=p.state==='walk';
  const b=w?(mov?Math.floor((((h.t%P)+P)%P)/P*N):0):Math.max(-13,Math.min(40,Math.floor(h.t*25))),aim=h.aim==null?'n':Math.round(h.aim*8),key=h.tipo+'|'+p.state+'|'+mov+'|'+b+'|'+aim+'|'+Z+(h.pot?'|'+h.pot.full+h.pot.p30+h.pot.vel+(h.pot.rev||0):''),M=D._hs=D._hs||{};let c=M[key];
  if(!c){const W=h.tipo==='jefeL'?100:78,H=64,tt=w?(b+.5)*P/N:(b+.5)/25;c=document.createElement('canvas');c.width=Math.ceil(W*Z);c.height=Math.ceil(H*Z);const q=c.getContext('2d');q.scale(Z,Z);q.translate(20,32);
   const pp=Object.create(h);pp.x=0;pp.y=0;pp.face=1;pp.vx=mov?20:0;pp.vy=0;pp.state=p.state;pp.t=tt;pp.st=tt;pp.aim=h.aim==null?null:aim/8;dib(q,pp);M[key]=c;}
  g.save();g.translate(h.x,h.y-12*k);g.scale(h.face*k,k);g.drawImage(c,-20,-32,h.tipo==='jefeL'?100:78,64);g.restore();}
};
D.mira=function(g,d){ // flechita tenue: hacia dónde dispara
 g.save();g.translate(d.x+d.dirX*52,d.y-12+d.dirY*34);g.rotate(Math.atan2(d.dirY,d.dirX));g.globalAlpha=.55;g.fillStyle='#fff3c8';g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.2;
 g.beginPath();g.moveTo(7,0);g.lineTo(-4,-6);g.lineTo(-1,0);g.lineTo(-4,6);g.closePath();g.fill();g.stroke();g.restore();};
D.barra=function(g,x,y,w,p,col,txt){
 rr(g,x,y,w,12,6,'#1d1a22','#000',1);if(p>0)rr(g,x+2,y+2,(w-4)*Math.max(0,p),8,4,col);
 g.fillStyle='rgba(255,255,255,.25)';if(p>0)g.fillRect(x+5,y+3,(w-10)*p,2);
 g.fillStyle='#fff';g.font='10px '+FT;g.textAlign='left';g.fillText(txt,x,y-3);
};


// Efectos del dash: imágenes residuales celestes con brillo, líneas de velocidad y onda de choque al arrancar.
D.dashBajo=function(g,d){const F=d.fxd;if(!F)return;
 for(const q of F.gh){const a=1-q.t/.3;g.save();g.globalAlpha=.4*a;if(d.esb)D.esbirro(g,{x:q.x,y:q.y,k:1.55,face:q.face,est:'sigue',mov:true,t:d.t,idx:0});else D.dragon(g,{x:q.x,y:q.y,vx:0,vy:0,t:d.t,face:q.face,dirX:d.dirX,dirY:d.dirY,firing:false,flash:0});g.restore();}
 if(F.ring){const q=F.ring,p=q.t/.3;g.save();g.translate(q.x,q.y);g.rotate(q.a);g.globalAlpha=(1-p)*.8;g.strokeStyle='#d6f1ff';g.lineWidth=4*(1-p)+1;g.beginPath();g.ellipse(-8*p,0,10+46*p,6+30*p,0,0,7);g.stroke();g.restore();}};
D.dashAlto=function(g,d){const F=d.fxd;if(!F||!d.dashV)return;const dx=d.dashV.x,dy=d.dashV.y;g.save();g.lineCap='round';
 for(const q of F.ln){const a=1-q.t/.22,l=q.l*(1+q.t*3);g.globalAlpha=a*.85;g.strokeStyle='#e8f8ff';g.lineWidth=2.4*a+.6;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-dx*l,q.y-dy*l*.8);g.stroke();}
 g.restore();};

// ===== RITUAL DE ALMAS (sala lateral): círculo de runas, 3 esqueletos oficiantes, almas que una maquinita atrapa =====
D.alma=function(g,x,y,s,t,pf){s=s||1;const w=Math.sin(t*5+x*.05)*1.6,R=pf===1;g.save();g.translate(x,y);g.scale(s,s); // alma: gotita fantasma con ojos (brillo arriba-izquierda, contorno del mismo tono); pf=1 → alma ROJA y poderosa (super ritual)
 g.beginPath();g.moveTo(-5.4,-1);g.quadraticCurveTo(-4.6+w,9,w*1.6,14.5);g.quadraticCurveTo(4.6+w,9,5.4,-1);g.closePath();g.fillStyle=R?'#ff6a58':'#8ee6d4';g.fill();g.strokeStyle=R?'#8a1f1a':'#2f7f78';g.lineWidth=1.2;g.stroke();
 g.beginPath();g.arc(0,-2,6.4,0,7);g.fillStyle=R?'#ffb8a8':'#c4f8ec';g.fill();g.stroke();
 if(R){g.fillStyle='#ff5a48';for(const q of[-1,1]){g.beginPath();g.moveTo(q*3,-7.2);g.lineTo(q*6.4,-12.5);g.lineTo(q*5.6,-5.2);g.closePath();g.fill();g.stroke();}}
 g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(-2.4,-5,2.2,1.4,-.5,0,7);g.fill();
 g.fillStyle=R?'#4a0a08':'#1d4d52';g.beginPath();g.ellipse(-2.1,-1.2,1,1.5,R?.5:0,0,7);g.ellipse(2.1,-1.2,1,1.5,R?-.5:0,0,7);g.fill();g.restore();};
// SUPER RITUAL: invocación roja (círculo, runas, estrella, columnas de luz) y un alma poderosa que sube al orbe. k = intensidad 0..1, ph = avance 0..1. Con k=0 solo deja las gotas rojas del ritual desbloqueado.
D.superRitual=function(g,cx,cy,rx,ry,ox,oy,t,k,ph,sc){sc=sc||1;let lg;g.save();g.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2+t*.3,x=cx+Math.cos(a)*(rx+4),y=cy+Math.sin(a)*(ry+3);g.fillStyle='rgba(255,70,60,'+(.35+.25*Math.sin(t*2+i))+')';g.beginPath();g.arc(x,y,2.4*sc,0,7);g.fill();}
 if(k>0){lg=g.createRadialGradient(cx,cy,3,cx,cy,rx*1.15);lg.addColorStop(0,'rgba(255,60,40,'+.55*k+')');lg.addColorStop(.7,'rgba(220,20,20,'+.25*k+')');lg.addColorStop(1,'rgba(200,0,0,0)');g.fillStyle=lg;g.fillRect(cx-rx*1.2,cy-ry*1.4,rx*2.4,ry*2.8);
  g.lineCap='round';for(let j=0;j<30;j++){const a=j/30*Math.PI*2-t*.5,x=cx+Math.cos(a)*(rx-8*sc),y=cy+Math.sin(a)*(ry-5*sc),l=(3+(j%3))*sc;g.strokeStyle='rgba(255,'+(70+60*(j%2))+',60,'+k*(.5+.4*Math.sin(t*5+j))+')';g.lineWidth=1.8*sc;g.beginPath();g.moveTo(x-Math.sin(a)*l,y+Math.cos(a)*l*.75);g.lineTo(x+Math.sin(a)*l,y-Math.cos(a)*l*.75);g.stroke();}
  g.strokeStyle='rgba(255,90,70,'+k*.8+')';g.lineWidth=1.6*sc;g.beginPath();for(let j=0;j<6;j++){const a=-Math.PI/2+j*Math.PI*4/5+t*.4,x=cx+Math.cos(a)*(rx-14*sc),y=cy+Math.sin(a)*(ry-10*sc);j?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();g.stroke();
  for(let j=0;j<5;j++){const x=cx+(j-2)*rx*.36,h=(oy>cy?60:cy-oy+20)*(.55+.45*Math.sin(t*3+j*1.7)),gr=g.createLinearGradient(0,cy,0,cy-h);gr.addColorStop(0,'rgba(255,70,50,'+.45*k+')');gr.addColorStop(1,'rgba(255,70,50,0)');g.fillStyle=gr;g.fillRect(x-3*sc,cy-h,6*sc,h);}
  lg=g.createRadialGradient(ox,oy,2,ox,oy,34*sc);lg.addColorStop(0,'rgba(255,70,50,'+.6*k+')');lg.addColorStop(1,'rgba(255,70,50,0)');g.fillStyle=lg;g.fillRect(ox-34*sc,oy-34*sc,68*sc,68*sc);}
 g.restore();
 if(k>0){const e=ph<.5?2*ph*ph:1-2*(1-ph)*(1-ph),x=cx+Math.sin(ph*9)*7*sc*(1-ph),y=cy+(oy-cy)*e-8*sc,s=(1.5+.7*Math.sin(Math.min(1,ph)*Math.PI))*sc;
  g.save();g.globalCompositeOperation='lighter';lg=g.createRadialGradient(x,y,2,x,y,26*s*.6);lg.addColorStop(0,'rgba(255,120,90,'+.85*k+')');lg.addColorStop(1,'rgba(255,40,30,0)');g.fillStyle=lg;g.fillRect(x-26*s,y-26*s,52*s,52*s);
  g.strokeStyle='rgba(255,170,120,'+.6*k+')';g.lineWidth=1.6*sc;for(let j=0;j<6;j++){const a=j/6*Math.PI*2+t*3,r1=9*s,r2=(15+4*Math.sin(t*9+j))*s;g.beginPath();g.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);g.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2);g.stroke();}g.restore();
  g.globalAlpha=Math.min(1,k*1.4);D.alma(g,x,y,s,t,1);g.globalAlpha=1;}};
D.engranaje=function(g,x,y,r,a,n){g.save();g.translate(x,y);g.rotate(a);g.beginPath();for(let i=0;i<n*2;i++){const q=i/(n*2)*Math.PI*2,rr2=i%2?r*.82:r*1.12,q2=q+Math.PI/(n*2)*.5;g.lineTo(Math.cos(q)*rr2,Math.sin(q)*rr2);g.lineTo(Math.cos(q2)*rr2,Math.sin(q2)*rr2);}g.closePath();
 g.fillStyle='#c9a227';g.fill();g.strokeStyle='#6a520d';g.lineWidth=1.3;g.stroke();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.arc(-r*.25,-r*.3,r*.35,0,7);g.fill();elip(g,0,0,r*.34,r*.34,'#59616a','#262b30',1);g.restore();};
D.ritual=function(g,t){const E=C.estado,R=E.rit;if(!R)return;const q=C.calGeo(R),vw=C.W/C.zoom,vh=C.H/C.zoom;
 if(q.x1+30<cam.x||q.x0-30>cam.x+vw||q.y1+30<cam.y||q.y0-30>cam.y+vh)return; // fuera de pantalla: no se dibuja
 const cx=(q.x0+q.x1)/2,cy=q.y0+252,rx=88,ry=62,n=R.sk.length,on=n>0,pw=on?1:.3,lv=R.n,my=q.y0+14,pr=R.p||0;
 // piedra del círculo
 elip(g,cx+3,cy+6,rx+14,ry+12,'rgba(5,5,8,.45)');
 elip(g,cx,cy,rx+10,ry+8,'#4b5348','#161a14',2.2);elip(g,cx,cy,rx+2,ry+1,'#2c322c','#161a14',1.6);
 g.save();g.beginPath();g.ellipse(cx,cy,rx+8,ry+6,0,Math.PI*1.05,Math.PI*1.55);g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=2;g.stroke();g.restore(); // brillo arriba-izquierda
 g.save();g.globalCompositeOperation='lighter';
 let lg=g.createRadialGradient(cx,cy,4,cx,cy,rx);lg.addColorStop(0,'rgba(90,230,210,'+(.1+.22*pw)+')');lg.addColorStop(1,'rgba(90,230,210,0)');g.fillStyle=lg;g.fillRect(cx-rx,cy-ry-10,rx*2,ry*2+20);
 // anillo de runas
 g.lineCap='round';for(let k=0;k<28;k++){const a=k/28*Math.PI*2+t*.12,x=cx+Math.cos(a)*(rx-8),y=cy+Math.sin(a)*(ry-6),b=.3+.55*pw*(.5+.5*Math.sin(t*2.2+k*.9));
  g.strokeStyle='rgba(127,231,214,'+b+')';g.lineWidth=1.6;const l=2.5+lv*.5+(k%4===0?2:0);g.beginPath();g.moveTo(x-Math.sin(a)*l,y+Math.cos(a)*l*.75);g.lineTo(x+Math.sin(a)*l,y-Math.cos(a)*l*.75);g.stroke();}
 // estrella de dos triángulos que gira
 g.strokeStyle='rgba(150,240,225,'+(.18+.4*pw)+')';g.lineWidth=1.4;for(const o of[0,Math.PI/3]){g.beginPath();for(let k=0;k<3;k++){const a=o-t*.25+k*Math.PI*2/3,x=cx+Math.cos(a)*(rx-26),y=cy+Math.sin(a)*(ry-20);k?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();g.stroke();}
 g.beginPath();g.ellipse(cx,cy,(rx-26)*.55,(ry-20)*.55,0,0,7);g.stroke();
 g.restore();
 // cristales de mejora entre los oficiantes (uno por nivel, hasta 3; el 4º los agranda)
 for(let k=0;k<Math.min(3,lv);k++){const a=(-30+k*120)*Math.PI/180,x=cx+Math.cos(a)*(rx+2),y=cy+Math.sin(a)*(ry+1),s=lv>3?1.25:1;
  g.beginPath();g.moveTo(x,y-11*s);g.lineTo(x+5*s,y-2*s);g.lineTo(x+3*s,y+4*s);g.lineTo(x-3*s,y+4*s);g.lineTo(x-5*s,y-2*s);g.closePath();g.fillStyle='#7fe7d6';g.fill();g.strokeStyle='#2f7f78';g.lineWidth=1.3;g.stroke();
  g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(x-1,y-9*s);g.lineTo(x-3.5*s,y-2*s);g.lineTo(x-1,y);g.closePath();g.fill();}
 // oficiantes: pedestal + esqueleto con los brazos al cielo (los del fondo se pintan primero)
 const P=[-90,30,150].map(a=>{const r=a*Math.PI/180;return{x:cx+Math.cos(r)*(rx-14),y:cy+Math.sin(r)*(ry-10)+2};});
 const ord=[0,1,2].sort((a,b)=>P[a].y-P[b].y);
 for(const k of ord){const p=P[k],sk=R.sk[k];
  elip(g,p.x+1.5,p.y+5,17,8,'rgba(5,5,8,.4)');elip(g,p.x,p.y+3,15,7,'#3a3f3a','#1d221a',1.4);elip(g,p.x,p.y,14,6.4,'#69725f','#1d221a',1.4);elip(g,p.x-3,p.y-1.4,6,2,'rgba(255,255,255,.18)');
  if(!sk){g.save();g.globalCompositeOperation='lighter';elip(g,p.x,p.y,7,3,'rgba(127,231,214,.25)');g.restore();continue;}
  g.save();g.globalCompositeOperation='lighter';lg=g.createRadialGradient(p.x,p.y-8,2,p.x,p.y-8,30);lg.addColorStop(0,'rgba(120,240,220,.35)');lg.addColorStop(1,'rgba(120,240,220,0)');g.fillStyle=lg;g.fillRect(p.x-30,p.y-40,60,60);g.restore();
  const kk=1.55,bob=Math.sin(t*2+k*2)*1.2;g.save();g.translate(p.x,p.y-12*kk-1+bob);g.scale((p.x<cx?1:-1)*kk,kk);
  D.esqHuesos(g,{vivo:true,a:-1.95+Math.sin(t*2.4+k)*.22,jefe:false,ropa:sk.t==='lanza'||sk.t==='arquero'?1:0,lanza:false,arq:false});g.restore();}
 // almas: salen de las manos de cada oficiante, giran sobre el círculo y la boca de la máquina las traga
 const fx=cx,fy=my+100;
 if(on)for(let k=0;k<n;k++){const p=P[k],ph=(t*.3+k/3)%1;let x,y,s;
  if(ph<.45){const u=ph/.45,e=u*u*(3-2*u),sx=p.x,sy=p.y-30,mx2=cx+Math.sin(t*1.3+k)*14,my2=cy-46;x=sx+(mx2-sx)*e+Math.sin(u*Math.PI)*(p.x<cx?-1:1)*-10;y=sy+(my2-sy)*e-Math.sin(u*Math.PI)*16;s=.45+.5*e;}
  else{const u=(ph-.45)/.55,e=u*u,sx=cx+Math.sin(t*1.3+k)*14,sy=cy-46;x=sx+(fx-sx)*e+Math.sin(u*9)*5*(1-u);y=sy+(fy-sy)*e;s=.95-.6*e;}
  g.save();g.globalCompositeOperation='lighter';lg=g.createRadialGradient(x,y,1,x,y,16*s);lg.addColorStop(0,'rgba(160,255,235,.55)');lg.addColorStop(1,'rgba(160,255,235,0)');g.fillStyle=lg;g.fillRect(x-16*s,y-16*s,32*s,32*s);g.restore();
  D.alma(g,x,y,s,t);}
 D.altarAlmas(g,cx,my,t,pr,on,lv);
 if(R.sup>0||RI.sup>0){const sm=RI.supMax||5,kk=RI.sup>0?Math.min(1,RI.sup,(sm-RI.sup)*2.5+.01):0;D.superRitual(g,cx,cy,rx,ry,cx,my+47,t,kk,Math.min(1,1-RI.sup/sm),1);}};
// Altar de almas: arco de piedra con calavera y runas, orbe de cristal (frasco de almas) dentro de anillos armilares de latón, y una campana-embudo
// con cadenas que atrapa las almas. Se llena con el progreso (pr 0..1); las gemas del dintel marcan el nivel del ritual.
D.altarAlmas=function(g,cx,my,t,pr,on,lv){let lg;const ox=cx,oy=my+47,or=17;
 rr(g,cx-52,my+10,108,104,12,'rgba(5,5,8,.4)');
 // columnas con runas y el dintel de piedra
 for(const sx of[-1,1]){const x=cx+sx*41;rr(g,x-9,my+16,18,90,4,'#505a4d','#1d221a',2);rr(g,x-8,my+17,5,88,3,'rgba(255,255,255,.14)');rr(g,x-12,my+100,24,10,3,'#3f473d','#1d221a',1.6);rr(g,x-12,my+10,24,9,3,'#69725f','#1d221a',1.6);
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(127,231,214,'+(.3+.5*(on?1:.3)*(.5+.5*Math.sin(t*2+sx)))+')';g.lineWidth=1.5;g.lineCap='round';for(const ry of[38,56,74]){g.beginPath();g.moveTo(x-4,ry+my);g.lineTo(x+4,ry+my);g.moveTo(x,ry+my-4);g.lineTo(x,ry+my+4);g.stroke();}g.restore();}
 rr(g,cx-52,my,104,17,5,'#69725f','#1d221a',2);rr(g,cx-50,my+1.5,100,4,2,'rgba(255,255,255,.2)');
 D.craneo(g,cx,my+9.5,7.5,true);
 for(let i=0;i<4;i++){const x=cx+(i<2?-1:1)*(i%2?22:34),lit=i<Math.min(4,lv);elip(g,x,my+8.5,3.6,3.6,lit?'#7fe7d6':'#2a302a','#1d221a',1.2);if(lit){g.save();g.globalCompositeOperation='lighter';elip(g,x,my+8.5,6,6,'rgba(127,231,214,.35)');g.restore();}}
 // cadenas del dintel a la campana
 g.strokeStyle='#59616a';g.lineWidth=2;g.setLineDash([3,2.4]);for(const sx of[-1,1]){g.beginPath();g.moveTo(cx+sx*16,my+17);g.lineTo(cx+sx*22,my+88);g.stroke();}g.setLineDash([]);
 // cuna de latón y orbe de cristal con el líquido (progreso)
 g.strokeStyle='#6a520d';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(ox,oy+3,or+4,.25*Math.PI,.75*Math.PI);g.stroke();g.strokeStyle='#c9a227';g.lineWidth=3.4;g.beginPath();g.arc(ox,oy+3,or+4,.25*Math.PI,.75*Math.PI);g.stroke();
 elip(g,ox,oy,or+1.6,or+1.6,'#262b30');elip(g,ox,oy,or,or,'#13201f');
 g.save();g.beginPath();g.arc(ox,oy,or,0,7);g.clip();const lh=2*or*Math.min(1,.06+pr*.94),ly=oy+or-lh;lg=g.createLinearGradient(0,ly,0,oy+or);lg.addColorStop(0,'#aaf3e4');lg.addColorStop(1,'#2f9f98');g.fillStyle=lg;g.fillRect(ox-or,ly+Math.sin(t*3)*.9,2*or,lh+2);
 g.fillStyle='rgba(255,255,255,.6)';for(let b=0;b<3;b++){const by=oy+or-((t*13+b*11)%Math.max(8,lh));if(by>ly)g.fillRect(ox-8+b*7+Math.sin(t*3+b)*2,by,2,2);}g.restore();
 g.beginPath();g.arc(ox,oy,or,0,7);g.strokeStyle='#0d1416';g.lineWidth=1.8;g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.beginPath();g.arc(ox,oy,or-4,Math.PI*1.1,Math.PI*1.45);g.stroke();
 // anillos armilares que giran (más rápido cuando hay oficiantes)
 g.lineCap='round';for(let k=0;k<2;k++){g.save();g.translate(ox,oy);g.rotate(k?t*(on?.9:.15)+1:-t*(on?.6:.1));g.beginPath();g.ellipse(0,0,or+8,k?6.5:10.5,0,0,7);g.strokeStyle='#6a520d';g.lineWidth=3.6;g.stroke();g.strokeStyle='#e0bf47';g.lineWidth=1.8;g.stroke();
  if(on){const a=t*1.6+k*3;g.globalCompositeOperation='lighter';elip(g,Math.cos(a)*(or+8),Math.sin(a)*(k?6.5:10.5),2.4,2.4,'rgba(160,255,235,.9)');}g.restore();}
 if(on){g.save();g.globalCompositeOperation='lighter';lg=g.createRadialGradient(ox,oy,3,ox,oy,40);lg.addColorStop(0,'rgba(120,240,220,.3)');lg.addColorStop(1,'rgba(120,240,220,0)');g.fillStyle=lg;g.fillRect(ox-40,oy-40,80,80);g.restore();}
 // campana-embudo
 g.beginPath();g.moveTo(cx-10,my+71);g.lineTo(cx+10,my+71);g.quadraticCurveTo(cx+14,my+92,cx+27,my+104);g.lineTo(cx-27,my+104);g.quadraticCurveTo(cx-14,my+92,cx-10,my+71);g.closePath();g.fillStyle='#8a6a2a';g.fill();g.strokeStyle='#3f2c0c';g.lineWidth=2;g.stroke();
 g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(cx-8,my+73);g.quadraticCurveTo(cx-12,my+92,cx-23,my+102);g.lineTo(cx-18,my+102);g.quadraticCurveTo(cx-9,my+92,cx-5,my+73);g.closePath();g.fill();
 rr(g,cx-30,my+101,60,6,3,'#c9a227','#6a520d',1.6);elip(g,cx,my+104,25,4.6,'#10090d','#3f2c0c',1.4);
 if(on){g.save();g.globalCompositeOperation='lighter';elip(g,cx,my+104,20,3.3,'rgba(140,255,230,'+(.3+.25*Math.sin(t*6))+')');g.restore();}
 // velas a los pies de las columnas
 for(const sx of[-1,1]){const x=cx+sx*41;rr(g,x-3,my+86,6,13,2,'#efe2c0','#7a6a50',1.2);D.llama(g,x,my+84,.4,t+sx);}};
