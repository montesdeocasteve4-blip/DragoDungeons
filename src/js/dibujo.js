// Piezas visuales aprobadas (seguir ESTILO.md). Estilo: formas planas redondeadas con contorno oscuro (como el dragón).
const D={};
const P={negro:'#0e0c11',piso:['#4d5649','#454e42','#545d4e','#3f483c'],pisoL:'#7a8472',linea:'#22271f',
 muro:['#4b5547','#434d40','#515b4c'],muroL:['#76836f','#6d7a67','#7f8c78'],musgo:'#4f6f38',musgoL:'#78a04a',
 madera:'#7a4b2a',maderaO:'#3f2515',maderaL:'#9a653a',hierro:'#8a949c',hierroO:'#32373c',
 oro:'#f2c230',oroO:'#9c6f10',oroL:'#ffe27a',tela:'#d6d9d2'};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function rr(g,x,y,w,h,r,fill,line,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill();}if(line){g.strokeStyle=line;g.lineWidth=lw||1.5;g.stroke();}}
function elip(g,x,y,rx,ry,fill,line,lw){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);if(fill){g.fillStyle=fill;g.fill();}if(line){g.strokeStyle=line;g.lineWidth=lw||1.5;g.stroke();}}
const pick=(R,a)=>a[Math.floor(R()*a.length)];

D.ladrillos=function(g,R,x,y,w,h,bh,cols,sobre){ // filas de piedras con contorno
 for(let j=0,yy=y;yy<y+h;j++,yy+=bh){let xx=x-(j%2?bh:0)-R()*bh*.5;
  while(xx<x+w){const bw=bh*(1.5+R()*1.1);rr(g,xx+1,yy+1,bw-2,bh-2,4,pick(R,cols),P.linea,1.5);
   if(sobre){g.fillStyle='rgba(255,255,255,.10)';g.fillRect(xx+4,yy+2.5,bw-8,2);}xx+=bw;}}
};
D.musgo=function(g,x,y,r,R){for(let i=0;i<5;i++){elip(g,x+(R()-.5)*r*1.4,y+(R()-.5)*r*.7,r*(.3+R()*.4),r*(.2+R()*.25),i%2?P.musgoL:P.musgo);}};
D.telarana=function(g,x,y,sx,sy,r){g.strokeStyle='rgba(222,228,222,.6)';g.lineWidth=.9;
 for(let i=0;i<=4;i++){const a=i/4*Math.PI/2;g.beginPath();g.moveTo(x,y);g.lineTo(x+sx*Math.cos(a)*r,y+sy*Math.sin(a)*r);g.stroke();}
 for(let k=1;k<=3;k++){g.beginPath();for(let i=0;i<=4;i++){const a=i/4*Math.PI/2,q=r*k/3*(i%2?.85:1);g.lineTo(x+sx*Math.cos(a)*q,y+sy*Math.sin(a)*q);}g.stroke();}};
D.barril=function(g,x,y,roto){elip(g,x,y+16,19,6,'rgba(10,8,12,.45)');
 rr(g,x-15,y-14,30,30,7,P.madera,P.maderaO,1.8);rr(g,x-15,y-6,30,4,1,P.hierro,P.hierroO,1);rr(g,x-15,y+6,30,4,1,P.hierro,P.hierroO,1);
 g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x-9,y-12,4,26);
 elip(g,x,y-14,15,6,roto?P.maderaO:P.maderaL,P.maderaO,1.8);if(!roto)elip(g,x,y-14,10,3.5,P.madera);};
D.oro=function(g,x,y,n,R,dis){for(let i=0;i<n;i++){const a=R()*6.28,d=Math.sqrt(R())*dis,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.6;
 elip(g,px,py,4.5,3.4,P.oro,P.oroO,1.1);elip(g,px-1,py-1,1.8,1.2,P.oroL);}};
D.lingote=function(g,x,y,a){g.save();g.translate(x,y);g.rotate(a);rr(g,-9,-4,18,8,2,P.oro,P.oroO,1.3);g.fillStyle=P.oroL;g.fillRect(-6,-2.5,10,2);g.restore();};
D.espada=function(g,x,y,a){g.save();g.translate(x,y);g.rotate(a);
 g.beginPath();g.moveTo(-26,-3);g.lineTo(18,-3);g.lineTo(26,0);g.lineTo(18,3);g.lineTo(-26,3);g.closePath();g.fillStyle=P.tela;g.fill();g.strokeStyle=P.hierroO;g.lineWidth=1.3;g.stroke();
 rr(g,-30,-6,5,12,2,P.hierro,P.hierroO,1.2);rr(g,-40,-2.5,11,5,2,P.madera,P.maderaO,1.2);g.restore();};
D.antorcha=function(g,x,y){rr(g,x-3,y-4,6,20,2,P.madera,P.maderaO,1.3);rr(g,x-6,y-8,12,6,2,P.hierro,P.hierroO,1.2);
 const gr=g.createRadialGradient(x,y-14,2,x,y-14,70);gr.addColorStop(0,'rgba(255,170,70,.35)');gr.addColorStop(1,'rgba(255,140,50,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y-14,70,0,7);g.fill();
 g.beginPath();g.moveTo(x-5,y-8);g.quadraticCurveTo(x-6,y-18,x,y-26);g.quadraticCurveTo(x+6,y-18,x+5,y-8);g.closePath();g.fillStyle='#ff9a2a';g.fill();g.strokeStyle='#b4521a';g.lineWidth=1;g.stroke();
 g.beginPath();g.moveTo(x-2.5,y-8);g.quadraticCurveTo(x-3,y-14,x,y-18);g.quadraticCurveTo(x+3,y-14,x+2.5,y-8);g.fillStyle='#ffe27a';g.fill();};
D.puerta=function(g,x,y){const w=64,h=92; // y = base en el piso
 g.beginPath();g.moveTo(x-w/2-6,y);g.lineTo(x-w/2-6,y-h+22);g.arc(x,y-h+22,w/2+6,Math.PI,0);g.lineTo(x+w/2+6,y);g.closePath();g.fillStyle=P.muroL[1];g.fill();g.strokeStyle=P.linea;g.lineWidth=2;g.stroke();
 g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+22);g.arc(x,y-h+22,w/2,Math.PI,0);g.lineTo(x+w/2,y);g.closePath();g.fillStyle=P.madera;g.fill();g.strokeStyle=P.maderaO;g.lineWidth=2;g.stroke();
 g.save();g.clip();g.strokeStyle=P.maderaO;g.lineWidth=1.3;for(let i=1;i<5;i++){g.beginPath();g.moveTo(x-w/2+i*w/5,y-h);g.lineTo(x-w/2+i*w/5,y);g.stroke();}
 g.fillStyle=P.maderaL;g.globalAlpha=.25;g.fillRect(x-w/2,y-h,w/5,h);g.globalAlpha=1;
 g.fillStyle=P.hierro;g.fillRect(x-w/2,y-60,w,5);g.fillRect(x-w/2,y-22,w,5);g.restore();
 rr(g,x-8,y-h+16,16,16,4,'#15110f',P.hierroO,1.5);g.strokeStyle=P.hierro;g.lineWidth=1.3;g.beginPath();g.moveTo(x,y-h+16);g.lineTo(x,y-h+32);g.moveTo(x-8,y-h+24);g.lineTo(x+8,y-h+24);g.stroke();
 elip(g,x+w/2-9,y-38,3,3,P.oro,P.oroO,1);};
D.tarima=function(g,x,y,w,h,R){ // plataforma de piedra con escalones + tesoro (la mazmorra que defiendes)
 elip(g,x+w/2,y+h+6,w*.55,12,'rgba(10,8,12,.4)');
 rr(g,x,y+16,w,h-10,8,P.muro[1],P.linea,2);rr(g,x,y+16,w,10,6,P.muroL[1],P.linea,1.5);
 rr(g,x+12,y,w-24,h-16,8,P.muro[2],P.linea,2);rr(g,x+12,y,w-24,10,6,P.muroL[2],P.linea,1.5);
 for(let i=0;i<4;i++)D.lingote(g,x+w/2-34+i*20,y+22+(i%2)*3,(R()-.5)*.8);
 D.oro(g,x+w/2,y+8,46,R,34);for(let i=0;i<6;i++)D.oro(g,x+w/2+(R()-.5)*30,y-4-i*2,3,R,14);};

// Mazmorra (inspirada en ref-04). Se prerenderiza a resolución real (q = píxeles por unidad).
D.mapa=function(q){
 const o=document.createElement('canvas'),M=C.mundo,s=C.sala,R=rng(7),T=C.T;o.width=Math.ceil(M.w*q);o.height=Math.ceil(M.h*q);
 const g=o.getContext('2d');g.scale(q,q);g.fillStyle=P.negro;g.fillRect(0,0,M.w,M.h);
 // piso de adoquines
 D.ladrillos(g,R,s.x,s.y,s.w,s.h,24,P.piso,true);
 for(let i=0;i<18;i++)elip(g,s.x+R()*s.w,s.y+R()*s.h,6+R()*10,3+R()*5,'rgba(20,24,18,.16)');
 for(let i=0;i<5;i++)D.musgo(g,s.x+20+R()*(s.w-40),s.y+40+R()*(s.h-80),14,R);
 // sello de piedra redondo
 const cx=s.x+s.w/2-30,cy=s.y+s.h*.56;elip(g,cx,cy+3,36,16,'rgba(10,8,12,.4)');elip(g,cx,cy,34,15,P.muro[2],P.linea,2);elip(g,cx,cy,22,9,P.muroL[0],P.linea,1.5);elip(g,cx,cy,8,3.5,P.muro[1],P.linea,1.2);
 // pared superior: cara con ladrillos + remate
 g.save();g.beginPath();g.rect(0,0,M.w,s.y);g.clip();D.ladrillos(g,R,0,28,M.w,s.y-28,22,P.muro,false);g.restore();
 for(let i=0;i<9;i++)D.musgo(g,R()*M.w,30+R()*60,16,R);
 for(let x=-10;x<M.w;x+=46)rr(g,x+2,2,42,28,6,pick(R,P.muroL),P.linea,2);
 let gr=g.createLinearGradient(0,s.y-6,0,s.y+34);gr.addColorStop(0,'rgba(8,6,12,.7)');gr.addColorStop(1,'rgba(8,6,12,0)');g.fillStyle=gr;g.fillRect(s.x,s.y-6,s.w,40);
 D.puerta(g,s.x+66,s.y);D.antorcha(g,s.x+s.w/2-20,s.y-44);D.antorcha(g,s.x+s.w-150,s.y-44);
 // muros laterales e inferior: piedras de remate redondeadas
 const L=s.x,Rr=s.x+s.w,B=s.y+s.h;
 gr=g.createLinearGradient(L-10,0,L+30,0);gr.addColorStop(0,'rgba(8,6,12,.7)');gr.addColorStop(1,'rgba(8,6,12,0)');
 g.fillStyle='#1b1f19';g.fillRect(0,s.y,L,M.h-s.y);g.fillRect(Rr,s.y,M.w-Rr,M.h-s.y);g.fillRect(0,B,M.w,M.h-B);
 for(let y=s.y-6;y<M.h;y+=34){for(const[x0,x1]of[[0,L],[Rr,M.w]]){const a=R()<.5;
  if(a)rr(g,x0+2,y+2,x1-x0-4,31,8,pick(R,P.muroL),P.linea,2);else{const m=x0+(x1-x0)*(.4+R()*.2);rr(g,x0+2,y+2,m-x0-3,31,8,pick(R,P.muroL),P.linea,2);rr(g,m+1,y+2,x1-m-3,31,8,pick(R,P.muroL),P.linea,2);}}}
 for(let x=-20;x<M.w;x+=50)rr(g,x+2,B+4,46,34,8,pick(R,P.muroL),P.linea,2);
 for(let x=-30;x<M.w;x+=50)rr(g,x+2,B+34,46,32,8,pick(R,P.muro),P.linea,2);
 for(let i=0;i<10;i++)D.musgo(g,R()<.5?R()*L:Rr+R()*(M.w-Rr),s.y+R()*(M.h-s.y),16,R);
 // sombras interiores de los muros
 g.fillStyle=gr;g.fillRect(L,s.y,40,s.h);
 gr=g.createLinearGradient(Rr+10,0,Rr-30,0);gr.addColorStop(0,'rgba(8,6,12,.7)');gr.addColorStop(1,'rgba(8,6,12,0)');g.fillStyle=gr;g.fillRect(Rr-40,s.y,40,s.h);
 gr=g.createLinearGradient(0,B+8,0,B-36);gr.addColorStop(0,'rgba(8,6,12,.75)');gr.addColorStop(1,'rgba(8,6,12,0)');g.fillStyle=gr;g.fillRect(L,B-40,s.w,40);
 // telarañas
 D.telarana(g,L+2,s.y+2,1,1,46);D.telarana(g,Rr-2,s.y+2,-1,1,46);
 // objetos: barriles, oro, armas, tesoro
 D.barril(g,L+30,s.y+78);D.barril(g,L+34,B-52);D.barril(g,Rr-32,B-86);D.barril(g,Rr-62,B-40,true);
 D.tarima(g,Rr-170,s.y+10,150,70,R);
 D.espada(g,Rr-90,s.y+s.h*.62,.5);D.espada(g,L+90,B-26,-.25);
 D.oro(g,L+54,s.y+s.h*.34,9,R,22);D.lingote(g,L+44,s.y+s.h*.46,.4);D.lingote(g,L+66,s.y+s.h*.5,-.3);D.oro(g,s.x+s.w*.55,B-44,7,R,16);
 rr(g,L+100,s.y+s.h*.7,22,14,3,'#6e4a2a',P.maderaO,1.5);rr(g,Rr-120,B-70,20,12,3,'#8a8f96',P.hierroO,1.5);
 // viñeta
 gr=g.createRadialGradient(M.w/2,M.h/2,M.h*.25,M.w/2,M.h/2,M.h*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=gr;g.fillRect(0,0,M.w,M.h);
 return o;
};

// Héroe: caballero en el mismo estilo plano con contorno que el dragón; paleta tierra de ref-04 y espada con brillo verde.
D.heroe=function(g,h){
 const k=C.heroe.k,paso=h.mov?Math.sin(h.t*12)*2:0,bob=h.mov?Math.abs(Math.sin(h.t*12))*1.2:0,F=c=>h.flash>0?'#fff':c,S='#2b2e33';
 g.save();g.translate(h.x,h.y);g.scale(k*h.face,k);
 elip(g,0,0,10,3.2,'rgba(10,8,12,.4)');g.translate(0,-bob);g.lineJoin='round';g.lineCap='round';
 const alza=h.est==='aviso';
 // capa
 g.beginPath();g.moveTo(-5,-22);g.lineTo(-10,-6+paso*.3);g.lineTo(-2,-8);g.closePath();g.fillStyle=F('#8e3a2a');g.fill();g.strokeStyle=S;g.lineWidth=1.2;g.stroke();
 // piernas y botas
 rr(g,-5.5+paso,-9,4.5,9,2,F('#6b4426'),S,1.2);rr(g,1+(-paso),-9,4.5,9,2,F('#6b4426'),S,1.2);
 // torso
 rr(g,-6.5,-23,13,15,4,F('#b24a32'),S,1.3);rr(g,-5,-21,10,8,3,F('#9aa4ac'),S,1.2);rr(g,-6.5,-11,13,3,1,F('#5a3a1e'),S,1);
 // brazo trasero
 elip(g,-7.5,-17,2.6,2.6,F('#9aa4ac'),S,1.1);
 // espada con brillo
 g.save();g.translate(8,-17);g.rotate(alza?-1.9:-.5+Math.sin(h.t*3)*.05);
 const gl=g.createRadialGradient(0,-12,1,0,-12,16);gl.addColorStop(0,'rgba(140,255,170,.45)');gl.addColorStop(1,'rgba(140,255,170,0)');g.fillStyle=gl;g.beginPath();g.arc(0,-12,16,0,7);g.fill();
 g.beginPath();g.moveTo(-1.8,-2);g.lineTo(-1.8,-19);g.lineTo(0,-23);g.lineTo(1.8,-19);g.lineTo(1.8,-2);g.closePath();g.fillStyle=F('#cfe9d6');g.fill();g.strokeStyle=S;g.lineWidth=1.1;g.stroke();
 rr(g,-4,-3,8,2.4,1,F('#8a949c'),S,1);rr(g,-1.2,-1,2.4,5,1,F('#6b4426'),S,1);g.restore();
 elip(g,8,-17,2.6,2.6,F('#9aa4ac'),S,1.1);
 // cabeza: yelmo
 g.beginPath();g.arc(0,-29,7.5,0,7);g.fillStyle=F('#9aa4ac');g.fill();g.strokeStyle=S;g.lineWidth=1.4;g.stroke();
 rr(g,0,-31.5,7.5,3.2,1.5,F('#1b1d21'),null);g.fillStyle=F('#cfe9d6');g.fillRect(3.5,-30.5,2.2,1);
 g.beginPath();g.moveTo(-1,-36);g.quadraticCurveTo(-6,-41,-8,-34);g.quadraticCurveTo(-4,-35,-1,-34);g.closePath();g.fillStyle=F('#b24a32');g.fill();g.strokeStyle=S;g.lineWidth=1;g.stroke();
 g.restore();
};
D.barra=function(g,x,y,w,p,col,txt){
 g.fillStyle='#1d1a22';g.fillRect(x,y,w,12);g.fillStyle=col;g.fillRect(x+2,y+2,(w-4)*Math.max(0,p),8);
 g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='left';g.fillText(txt,x,y-3);
};
D.explosion=function(g,x,y,p){ // chispa de impacto: p 0..1
 const f=C.col.fuego;if(p<.55){const q=p/.55;for(let i=0;i<4;i++){g.globalAlpha=1-q*.6;g.fillStyle=f[Math.min(4,i+(i?1:0))];
  g.beginPath();g.arc(x+Math.cos(i*1.7)*8*q,y+Math.sin(i*2.3)*6*q,(16-i*3)*(1+q*.8),0,7);g.fill();}}
 else{const q=(p-.55)/.45;g.globalAlpha=1-q;g.fillStyle=C.col.humo;for(let i=0;i<3;i++){g.beginPath();g.arc(x+(i-1)*9,y-q*12-i*3,14+q*8,0,7);g.fill();}}
 g.globalAlpha=1;};
