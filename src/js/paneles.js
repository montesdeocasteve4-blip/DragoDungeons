// Paneles nuevos: marco de madera común, ESQUELETOS (ordenar esbirros por sala) y MOCHILA (guardar/colocar objetos de la tienda).
function marco(g,b,titulo,sub){let gr;const x=b.x,y=b.y,w=b.w,h=b.h;marco.u={x,y,w,h};UI.ayB=null; // el botón X de este panel irá en su esquina superior derecha
 g.beginPath();g.roundRect(x,y,w,h,16);gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#7a4b2a');gr.addColorStop(1,'#4d2f18');g.fillStyle=gr;g.fill();g.strokeStyle='#241309';g.lineWidth=3;g.stroke();
 g.strokeStyle='rgba(255,220,150,.25)';g.lineWidth=1.5;g.beginPath();g.roundRect(x+3,y+3,w-6,h-6,14);g.stroke();
 g.beginPath();g.roundRect(x+8,y+30,w-16,h-38,10);gr=g.createLinearGradient(0,y+30,0,y+h-8);gr.addColorStop(0,'#ecdcb2');gr.addColorStop(1,'#d9c58f');g.fillStyle=gr;g.fill();g.strokeStyle='#3a2210';g.lineWidth=2;g.stroke();
 for(const[a,c]of[[x+14,y+10],[x+w-14,y+10],[x+14,y+h-10],[x+w-14,y+h-10]]){g.beginPath();g.arc(a,c,4,0,7);g.fillStyle='#f2c230';g.fill();g.strokeStyle='#8f640c';g.lineWidth=1.2;g.stroke();}
 const cx=x+w/2,ty=y-18;g.beginPath();g.moveTo(cx-130,ty);g.lineTo(cx+130,ty);g.lineTo(cx+118,ty+24);g.lineTo(cx+130,ty+48);g.lineTo(cx-130,ty+48);g.lineTo(cx-118,ty+24);g.closePath();
 gr=g.createLinearGradient(0,ty,0,ty+48);gr.addColorStop(0,'#c4453a');gr.addColorStop(1,'#8e2a24');g.fillStyle=gr;g.fill();g.strokeStyle='#4a110e';g.lineWidth=2.5;g.stroke();
 g.strokeStyle='#f2c230';g.lineWidth=1.4;g.beginPath();g.moveTo(cx-112,ty+5);g.lineTo(cx+112,ty+5);g.moveTo(cx-112,ty+43);g.lineTo(cx+112,ty+43);g.stroke();
 g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='rgba(60,10,8,.9)';g.lineWidth=4;g.font='19px '+FT2;g.strokeText(titulo,cx,ty+24);g.fillText(titulo,cx,ty+24);
 g.font='10px '+FT;g.fillStyle='#ffe9b8';g.fillText(sub,cx,ty+38);}
// Botón de cerrar con una X dibujada.
function botonX(g,b,col){const u=marco.u;if(u){b.x=u.x+u.w-34;b.y=u.y-14;b.w=b.h=40;} // siempre en la esquina superior derecha del marco (también mueve la zona de toque)
 const cx=b.x+b.w/2,cy=b.y+b.h/2,r=15;g.save();g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(cx+1,cy+2.5,r,0,7);g.fill();
 const gr=g.createLinearGradient(0,cy-r,0,cy+r);gr.addColorStop(0,col||'#f2c230');gr.addColorStop(1,'#c4861a');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle='#6a440a';g.lineWidth=2.4;g.stroke();
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(cx-3,cy-7,8,3.6,-.3,0,7);g.fill();
 g.strokeStyle='#2a1a05';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(cx-5.5,cy-5.5);g.lineTo(cx+5.5,cy+5.5);g.moveTo(cx+5.5,cy-5.5);g.lineTo(cx-5.5,cy+5.5);g.stroke();g.restore();}
// Íconos pequeños del HUD (arriba): esqueleto y mochila.
const HUDIC={
 st:(g,x,y)=>{g.save();g.translate(x,y);g.fillStyle='#ffe9b8';for(const[i,h]of[[-6,6],[-1,11],[4,16]]){g.beginPath();g.roundRect(i-2,8-h,4.4,h,1.2);g.fill();}g.strokeStyle='#5a3414';g.lineWidth=1.2;g.beginPath();g.moveTo(-9,9);g.lineTo(9,9);g.stroke();g.restore();},
 eq:(g,x,y)=>{D.craneo(g,x,y,8.5);},
 sa:(g,x,y)=>{g.save();g.translate(x,y);g.lineJoin='round';g.fillStyle='#d8c9a0';g.strokeStyle='#3a2210';g.lineWidth=1.4;for(const[bx,by,bw,bh]of[[-4,-9,8,9],[-11,-1,8,9],[3,-1,8,9]]){g.beginPath();g.roundRect(bx,by,bw,bh,1.5);g.fill();g.stroke();}g.fillStyle='#2a1a05';g.fillRect(-1,-2,2,2.4);g.fillRect(-4.5,5,2,3);g.fillRect(8.5,5,2,3);g.restore();},
 cal:(g,x,y)=>{g.save();g.translate(x,y);g.beginPath();g.roundRect(-8,-9,16,18,3);g.fillStyle='#2b2630';g.fill();g.strokeStyle='#9aa3ab';g.lineWidth=1.6;g.stroke();g.strokeStyle='#c4ccd4';g.lineWidth=1.8;g.lineCap='round';for(const q of[-4,0,4]){g.beginPath();g.moveTo(q,-7);g.lineTo(q,7);g.stroke();}g.beginPath();g.moveTo(-8,-1);g.lineTo(8,-1);g.stroke();g.restore();},
 sk:(g,x,y)=>{g.save();g.translate(x,y);g.rotate(-.7);for(const r of[0,1.57]){g.save();g.rotate(r);g.fillStyle='#f4ecd8';g.strokeStyle='#7a6a50';g.lineWidth=1.2;g.beginPath();g.roundRect(-9,-2,18,4,2);g.fill();g.stroke();for(const s of[-9,9]){g.beginPath();g.arc(s,-2,2.6,0,7);g.arc(s,2,2.6,0,7);g.fill();}g.restore();}g.restore();},
 ri:(g,x,y)=>{g.save();g.translate(x,y);g.beginPath();g.ellipse(0,5,10,5,0,0,7);g.strokeStyle='#7fe7d6';g.lineWidth=1.6;g.stroke();D.alma(g,0,-3,.62,0);g.restore();},
 pe:(g,x,y)=>{g.save();g.translate(x,y+1);g.fillStyle='#f4ecd8';g.strokeStyle='#7a6a50';g.lineWidth=1.1;g.beginPath();g.ellipse(0,4,6.4,5,0,0,7);g.fill();g.stroke();for(const[a,b,r]of[[-7,-1,2.6],[-2.6,-6,2.8],[2.6,-6,2.8],[7,-1,2.6]]){g.beginPath();g.ellipse(a,b,r*.8,r,0,0,7);g.fill();g.stroke();}g.restore();}, // huella de pata
 mo:(g,x,y)=>{g.save();g.translate(x,y);g.beginPath();g.roundRect(-8,-6,16,15,5);g.fillStyle='#b4793a';g.fill();g.strokeStyle='#5a3414';g.lineWidth=1.5;g.stroke();
  g.fillStyle='#d8a05a';g.beginPath();g.roundRect(-8,-6,16,7,4);g.fill();g.strokeStyle='#5a3414';g.stroke();
  g.fillStyle='#f2c230';g.fillRect(-2,0,4,5);g.beginPath();g.arc(0,-8,4,Math.PI,0);g.strokeStyle='#5a3414';g.lineWidth=2;g.stroke();g.restore();}};
function botonHud(g,b,ic,badge,on){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle=on?'#7a4b2a':'#4a3a2e';g.fill();g.strokeStyle=on?'#f2c230':'#7a6a58';g.lineWidth=2;g.stroke();
 g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.roundRect(b.x+3,b.y+3,b.w-6,7,4);g.fill();HUDIC[ic](g,b.x+b.w/2,b.y+b.h/2+1);
 if(badge){g.beginPath();g.arc(b.x+b.w-4,b.y+4,7,0,7);g.fillStyle='#c4453a';g.fill();g.strokeStyle='#fff';g.lineWidth=1.2;g.stroke();g.fillStyle='#fff';g.font='9px '+FT;g.textAlign='center';g.fillText(badge,b.x+b.w-4,b.y+7.2);}}
// Cartel de aviso dentro de los paneles.
function avisoPanel(g,y){if(aviso.t<=0)return; // aviso de los paneles: pastilla arriba (sobre la barra del juego), nunca tapa botones del panel
 g.save();g.globalAlpha=Math.min(1,aviso.t*2);g.font='12px '+FT;let w0=g.measureText(aviso.txt).width;if(w0>232){g.font=Math.max(8,Math.floor(12*232/w0))+'px '+FT;w0=232;}
 const w=w0+28,x=180-w/2;g.beginPath();g.roundRect(x,5,w,26,13);g.fillStyle='rgba(30,22,40,.96)';g.fill();g.strokeStyle='#ffd24a';g.lineWidth=2;g.stroke();
 g.fillStyle='#fff';g.textAlign='center';g.fillText(aviso.txt,180,22);g.restore();}

// ---- Ayudas de interfaz (estilo videojuego): texto con contorno, botones con brillo, pestañas y confirmación con doble toque ----
const CONF={k:null,t:0};
function candado(g,x,y,s,col,abierto){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=col;g.lineWidth=2.2;g.lineCap='round';g.beginPath();if(abierto){g.arc(0,-4,4.4,Math.PI*1.05,Math.PI*1.95);g.lineTo(4.4,-9.5);}else g.arc(0,-4,4.4,Math.PI,0);g.stroke();g.fillStyle=col;g.beginPath();g.roundRect(-6,-3,12,9.5,2.4);g.fill();g.restore();} // candado dibujado
function conf2(k,msg){const n=performance.now();if(CONF.k===k&&n-CONF.t<3000){CONF.k=null;return true;}CONF.k=k;CONF.t=n;aviso={txt:msg||'Toca otra vez para confirmar',t:2};return false;}
function confOn(k){return CONF.k===k&&performance.now()-CONF.t<3000;}
function fx(g,txt,x,y,fill,px,al,stroke,fn){g.font=(px||12)+'px '+(fn||FT);g.textAlign=al||'left';g.lineJoin='round';g.lineWidth=Math.max(2.5,(px||12)/4);g.strokeStyle=stroke||'rgba(30,14,4,.85)';g.strokeText(txt,x,y);g.fillStyle=fill||'#fff';g.fillText(txt,x,y);}
// ---- piezas comunes del diseño nuevo de paneles (mismo estilo que PRESOS y el MENÚ) ----
// UI.caja: tarjeta (tema 'clara' pergamino, 'oscura' pizarra, 'oro' destacada, 'hueco' discontinua). UI.titulo: etiqueta de sección con número o punto.
// UI.ayuda: cuadro "¿CÓMO FUNCIONA?" con filas [negrita, texto]. UI.barra: barra de progreso. UI.vacio: mensaje centrado para listas vacías.
const UI={};
UI.caja=function(g,b,tema,r){r=r||10;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,r);
 if(tema==='hueco'){g.fillStyle='rgba(60,45,30,.12)';g.fill();g.setLineDash([5,4]);g.strokeStyle='#8a7a5a';g.lineWidth=1.5;g.stroke();g.setLineDash([]);return;}
 const T={clara:['#f8eed0','#eadbb0','#7a5a34'],oscura:['#4a4252','#332d3a','#1d1822'],oro:['#fff3c0','#f2d27a','#a8740d'],verde:['#d8f4c8','#a8dc90','#2f7a3a'],roja:['#5a2020','#3a1212','#ff6a58']}[tema||'clara'];
 const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,T[0]);gr.addColorStop(1,T[1]);g.fillStyle=gr;g.fill();g.strokeStyle=T[2];g.lineWidth=1.8;g.stroke();
 g.fillStyle='rgba(255,255,255,'+(tema==='oscura'||tema==='roja'?.06:.35)+')';g.beginPath();g.roundRect(b.x+3,b.y+3,b.w-6,Math.min(8,b.h/4),r/2);g.fill();};
UI.titulo=function(g,x,y,txt,n,on,der){on=on!==false;g.beginPath();g.arc(x+9,y-4,9,0,7);g.fillStyle=on?'#d9a21b':'#b4ac98';g.fill();g.strokeStyle=on?'#6a440a':'#8a8270';g.lineWidth=1.6;g.stroke();
 if(n!==undefined&&n!==null)fx(g,String(n),x+9,y,on?'#2a1a05':'#6a6272',12,'center','rgba(0,0,0,0)',FT2);else{g.fillStyle=on?'#2a1a05':'#6a6272';g.beginPath();g.arc(x+9,y-4,3,0,7);g.fill();}
 fx(g,txt,x+24,y,on?'#4a2c14':'#8a7a5a',11,'left','rgba(255,240,200,0)',FT2);if(der)fx(g,der,336,y,'#8a7a5a',10,'right','rgba(255,240,200,0)');};
// AYUDA: ya no ocupa sitio en el panel. Deja un botón "?" en la cinta del título; al tocarlo sale una tarjeta con las filas (UI.sobre la dibuja encima de todo).
UI.ayB=null;UI.ayOn=false;UI.ay=null;
UI.ayuda=function(g,y,filas,titulo){const u=marco.u;if(!u)return 0;UI.ay={filas,titulo:titulo||'¿CÓMO FUNCIONA?'};
 const cx=u.x+u.w/2+112,cy=u.y+6,b={x:cx-15,y:cy-15,w:30,h:30};UI.ayB=b;g.save();
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.arc(cx+1,cy+2,11,0,7);g.fill();const gr=g.createLinearGradient(0,cy-11,0,cy+11);gr.addColorStop(0,'#fff3c0');gr.addColorStop(1,'#e2b443');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,11,0,7);g.fill();g.strokeStyle='#6a440a';g.lineWidth=2;g.stroke();
 g.strokeStyle='#6a2a0a';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.arc(cx,cy-2.6,3.6,Math.PI*1.1,Math.PI*2.35);g.lineTo(cx,cy+2.2);g.stroke();g.fillStyle='#6a2a0a';g.beginPath();g.arc(cx,cy+6,1.6,0,7);g.fill();g.restore();return 0;};
UI.sobre=function(g){if(!UI.ayOn||!UI.ay||!UI.ayB){UI.ayOn=false;return;}const A=UI.ay,F=A.filas.filter(r=>r[0]||r[1]);
 g.fillStyle='rgba(10,8,14,.6)';g.fillRect(0,0,C.W,C.H);g.font='10px '+FT;
 const L=[];for(const r of F){const w=MN.wrap(g,r[1],250);L.push({b:r[0],t:w});}
 const h=56+L.reduce((s,q)=>s+(q.b?14:0)+q.t.length*13+8,0),b={x:30,y:Math.max(60,320-h/2),w:300,h};MN.tarjeta(g,b);
 fx(g,A.titulo,180,b.y+24,'#ffe27a',13,'center','rgba(20,8,2,.9)',FT2);let y=b.y+46;
 for(const q of L){if(q.b){fx(g,q.b,b.x+16,y,'#fff',10.5,'left','rgba(20,8,2,.9)',FT2);y+=14;}for(const ln of q.t){fx(g,ln,b.x+(q.b?24:16),y,'#f0dfb8',10,'left','rgba(20,8,2,.8)');y+=13;}y+=8;}
 fx(g,'toca para cerrar',180,b.y+b.h+16,'#d8ccb4',9,'center','rgba(0,0,0,.8)');};
UI.tocaAyuda=function(p){if(UI.ayOn){UI.ayOn=false;return true;}if(UI.ayB&&dentro(p,UI.ayB)){UI.ayOn=true;return true;}return false;};
UI.barra=function(g,x,y,w,h,f,col,fondo){g.beginPath();g.roundRect(x,y,w,h,h/2);g.fillStyle=fondo||'#2a2430';g.fill();if(f>0){g.beginPath();g.roundRect(x+1,y+1,Math.max(h-2,(w-2)*Math.min(1,f)),h-2,(h-2)/2);g.fillStyle=col||'#7dff8a';g.fill();}};
UI.vacio=function(g,b,l1,l2){UI.caja(g,b,'hueco');fx(g,l1,b.x+b.w/2,b.y+b.h/2-(l2?4:-4),'#6a4a2a',10,'center','rgba(255,240,200,0)');if(l2)fx(g,l2,b.x+b.w/2,b.y+b.h/2+12,'#8a7a5a',9,'center','rgba(255,240,200,0)');};
UI.NOM={soldado:'Soldado',lanza:'Lancero',arquero:'Arquero',escudo:'Escudero',jefe:'Jefe',jefeE:'Jefe escudero',jefeL:'Super lancero',jefeA:'Super arquero',mago:'Mago'};
UI.esq=(g,t,x,y,k,a)=>{g.save();g.translate(x,y);g.scale(k,k);D.esqHuesos(g,{vivo:true,a:a===undefined?-.35:a,lanza:(t==='lanza'||t==='jefeL'),jefe:C.esJ(t),arq:C.esA(t),mag:t==='mago',esc:t==='escudo'||t==='jefeE'});g.restore();};
// Botón de juego. o={txt,sub,col:[claro,oscuro,borde],on,conf}. conf=true → rojo "¿SEGURO?" (pide un segundo toque).
function btn(g,b,o){const on=o.on!==false,c=o.conf?['#ec5a50','#9a1f19','#4a0e0a']:on?(o.col||['#f2c230','#c4860f','#6a440a']):['#8a8596','#625e72','#3a3644'];
 g.save();g.beginPath();g.roundRect(b.x,b.y+2,b.w,b.h,10);g.fillStyle='rgba(0,0,0,.35)';g.fill();
 g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.fill();g.strokeStyle=c[2];g.lineWidth=2.2;g.stroke();
 g.fillStyle='rgba(255,255,255,'+(on?.35:.15)+')';g.beginPath();g.roundRect(b.x+4,b.y+3,b.w-8,Math.min(8,b.h*.28),4);g.fill();
 const tc=on||o.conf?'#fff':'#cfcad8',cy=b.y+b.h/2;
 if(o.conf){fx(g,'¿SEGURO?',b.x+b.w/2,o.sub?cy-1:cy+4,'#fff',11,'center');if(o.sub)fx(g,'toca otra vez',b.x+b.w/2,cy+11,'#ffd8d0',9,'center');}
 else if(o.sub){fx(g,o.txt,b.x+b.w/2,cy-1,tc,11,'center');if(o.subf)o.subf(g,b.x,b.y,b.w,b.h);else fx(g,o.sub,b.x+b.w/2,cy+11,on?'#fff6c8':'#bdb8c8',9,'center');}
 else fx(g,o.txt,b.x+b.w/2,cy+4,tc,11,'center');
 g.restore();}
// Pestañas: devuelve los rectángulos (reparte el ancho entre las secciones, deja espacio para más).
function pestanasR(n,y){const w=(308-(n-1)*4)/n;return Array.from({length:n},(_,i)=>({x:26+i*(w+4),y,w,h:26}));}
function pestanas(g,labs,sel,y){pestanasR(labs.length,y).forEach((b,i)=>{const on=sel===i;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,on?'#f2c230':'#c9bb90');gr.addColorStop(1,on?'#c4860f':'#a8996c');g.fillStyle=gr;g.fill();g.strokeStyle=on?'#6a440a':'#7a5a34';g.lineWidth=2;g.stroke();
  fx(g,labs[i],b.x+b.w/2,b.y+18,on?'#fff':'#5a4528',11,'center',on?'rgba(60,30,4,.9)':'rgba(255,240,200,.0)');});}
// Casilla oscura de piedra (vista previa / retrato).
function piedra(g,b,r){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,r||9);g.fillStyle='#3a3441';g.fill();}

// Panel de DERROTA (mismo estilo que los paneles: marco de madera, cinta roja, tarjetas y botón). o={cq:conquista,ola,vuelve,gem}
function panelFin(g,o){const e=t-tFin,a=Math.min(1,e/.45),sc=.85+.15*(1-Math.pow(1-a,3));
 g.fillStyle='rgba(14,8,14,'+(.72*a)+')';g.fillRect(0,0,C.W,C.H);const vg=g.createRadialGradient(180,320,120,180,320,420);vg.addColorStop(0,'rgba(120,10,10,0)');vg.addColorStop(1,'rgba(120,10,10,'+(.35*a)+')');g.fillStyle=vg;g.fillRect(0,0,C.W,C.H);
 g.save();g.globalAlpha=a;g.translate(180,330);g.scale(sc,sc);g.translate(-180,-330);
 const b={x:28,y:178,w:304,h:316};marco(g,b,o.cq?'EL DRAGÓN HA CAÍDO':'DERROTA',o.cq?'los héroes saquearon tu tesoro':'los héroes te vencieron');
 // escena: tu dragón mareado en la mazmorra
 const s={x:44,y:218,w:272,h:118};piedra(g,s,10);g.save();g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,10);g.clip();
 let gr=g.createLinearGradient(0,s.y,0,s.y+s.h);gr.addColorStop(0,'#2a2632');gr.addColorStop(1,'#1a1620');g.fillStyle=gr;g.fillRect(s.x,s.y,s.w,s.h);
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.5;for(let r=0;r<5;r++)for(let c=-1;c<7;c++){g.beginPath();g.roundRect(s.x+c*46+(r%2)*23,s.y+r*26,44,24,4);g.stroke();}
 for(const fx0 of[s.x+30,s.x+s.w-30]){const fl=Math.sin(t*9+fx0)*.15+.85,lg=g.createRadialGradient(fx0,s.y+34,2,fx0,s.y+34,46);lg.addColorStop(0,'rgba(255,150,60,'+(.35*fl)+')');lg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=lg;g.fillRect(fx0-46,s.y-12,92,92);
  g.fillStyle='#5a3a24';g.fillRect(fx0-2,s.y+36,4,14);g.fillStyle='#ffb040';g.beginPath();g.ellipse(fx0,s.y+30,4*fl,8*fl,0,0,7);g.fill();g.fillStyle='#fff0a0';g.beginPath();g.ellipse(fx0,s.y+32,2,4,0,0,7);g.fill();}
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(180,s.y+98,56,10,0,0,7);g.fill();
 for(const[mx,my]of[[118,s.y+100],[132,s.y+106],[226,s.y+102],[240,s.y+96],[212,s.y+108]])D.moneda(g,mx,my,1.1);
 g.save();g.translate(180,s.y+80);g.scale(1.9,1.9);g.rotate(Math.sin(t*1.6)*.05);drawDragon(g,Object.assign(Object.create(dr),{x:0,y:0,vx:0,vy:0,t:t*.4,face:1,dirX:1,dirY:0,firing:false,furia:false,flash:0}));g.restore();
 for(let i=0;i<3;i++){const an=t*2.4+i*2.09,x=180+Math.cos(an)*24,y=s.y+30+Math.sin(an)*6;g.save();g.translate(x,y);g.rotate(t*3);g.fillStyle='#ffe27a';g.strokeStyle='#8f640c';g.lineWidth=1;g.beginPath();for(let k=0;k<10;k++){const r=k%2?2.4:6,q=k*Math.PI/5;g.lineTo(Math.cos(q)*r,Math.sin(q)*r);}g.closePath();g.fill();g.stroke();g.restore();}
 g.restore();g.strokeStyle='#241309';g.lineWidth=2;g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,10);g.stroke();
 // tarjetas
 const c1={x:44,y:346,w:132,h:62},c2={x:184,y:346,w:132,h:62};UI.caja(g,c1,'roja');UI.caja(g,c2,o.cq?'oro':'verde');
 fx(g,o.cq?'HÉROES VENCIDOS':'CAÍSTE EN',c1.x+c1.w/2,c1.y+17,'#ffb8b0',10,'center',null,FT2);fx(g,o.cq?o.ola:'OLEADA '+o.ola,c1.x+c1.w/2,c1.y+44,'#fff',17,'center','rgba(60,8,8,.95)',FT2);
 if(o.cq){fx(g,'GEMAS GANADAS',c2.x+c2.w/2,c2.y+17,'#8f640c',10,'center','rgba(0,0,0,0)',FT2);D.gema(g,c2.x+c2.w/2-22,c2.y+39,null,1.6);fx(g,'+'+o.gem,c2.x+c2.w/2+8,c2.y+45,'#fff',17,'center','rgba(90,50,4,.95)',FT2);}
 else{fx(g,'VUELVES A',c2.x+c2.w/2,c2.y+17,'#2f6a34',10,'center','rgba(0,0,0,0)',FT2);fx(g,'OLEADA '+o.vuelve,c2.x+c2.w/2,c2.y+44,'#fff',17,'center','rgba(20,60,24,.95)',FT2);}
 fx(g,o.cq?'Tu progreso real no se pierde.':(o.ola>1?'Retrocedes 2 oleadas; tus salas y esbirros se quedan.':'¡Vuelve a intentarlo!'),180,426,'#6a4a2a',10,'center','rgba(0,0,0,0)');
 const bb={x:60,y:440,w:240,h:40},lista=e>3;
 if(lista){const pu=1+Math.sin(t*5)*.025;g.save();g.translate(180,460);g.scale(pu,pu);g.translate(-180,-460);btn(g,bb,o.cq?{txt:'VOLVER A MI MAZMORRA',sub:'toca para continuar',col:['#e6c878','#caa650','#8f640c']}:{txt:'REINTENTAR',sub:'toca para continuar',col:['#e0566a','#a8243a','#4a0a14']});g.restore();}
 else{btn(g,bb,{txt:'ESPERA UN MOMENTO',on:false});UI.barra(g,bb.x+30,bb.y+bb.h-10,bb.w-60,6,e/3,'#ffe27a');}
 g.restore();}
// ===== ESBIRROS (sección del panel SALAS): ordena a tus esbirros. 1 te sigue (fuera del límite) y máximo 2 por sala. =====
const EQ={abierto:false,sel:null};
EQ.abrir=()=>{EQ.sel=null;EQ.alm=null;EQ.ap=0;};EQ.cerrar=()=>{EQ.sel=null;EQ.alm=null;};
EQ.alm=null;EQ.ap=0; // alm = esqueleto elegido en la tira del ALMACÉN (se activa tocando un hueco)
EQ.tira=j=>({x:24+j*52,y:466,w:48,h:56});EQ.bP=d=>({x:d<0?238:290,y:446,w:44,h:24});
EQ.activa=function(s){const E=C.estado,r=E.sk[EQ.alm];if(!r)return;if(E.esb>=C.cuerpo.esbirros){aviso={txt:'Ya tienes el máximo de esbirros',t:1.8};return;}
 E.sk.splice(EQ.alm,1);C.esbAnade(r,s.sala);esbirrosNuevos();EQ.alm=null;C.guardar();S.despierta&&S.despierta();aviso={txt:s.sala<0?'Activado: te sigue a todas partes':'Activado en la sala '+(s.sala+1),t:1.8};};
// Puestos: 1 "sigue" + 2 por sala (arriba la última sala, como en la mazmorra).
// Puestos: 1 "te sigue" + 2 por sala (arriba la última sala, como en la mazmorra). El alto de las filas se ajusta al número de salas.
EQ.puestos=function(){const E=C.estado,r=[],n=E.salas,top=126,hS=Math.min(62,Math.floor((300-8*n)/n));
 const ocupa=o=>E.ord.map((v,i)=>v===o?i:-1).filter(i=>i>=0);
 r.push({y:88,h:58,sala:-1,fila:ocupa(-1),slots:[{x:132,w:96}]});
 for(let k=0;k<n;k++){const sala=n-1-k;r.push({y:top+26+k*(hS+8),h:hS,sala,fila:ocupa(sala),slots:[{x:132,w:96},{x:236,w:96}]});}
 const L=[];for(const f of r)f.slots.forEach((s,j)=>L.push({x:s.x,y:f.y+4,w:s.w,h:f.h-8,sala:f.sala,idx:f.fila[j]===undefined?-1:f.fila[j],cap:f.sala<0?1:2,fila:f.fila}));
 return{filas:r,slots:L};};
EQ.aCelda=function(){if(EQ.sel===null)return;SK.sel={loc:'es',i:EQ.sel};SK.maldita();if(SK.sel===null)EQ.sel=null;};
EQ.guardar=function(){if(EQ.sel===null)return;SK.sel={loc:'es',i:EQ.sel};SK.uso();if(SK.sel===null)EQ.sel=null;};
EQ.bA=()=>({x:186,y:506,w:150,h:44});EQ.bG=()=>({x:24,y:506,w:156,h:44});
EQ.tocar=function(x,y){const p={x,y},E=C.estado;
 if(EQ.sel===null&&E.sk.length){const pg=Math.ceil(E.sk.length/6);if(pg>1){if(dentro(p,EQ.bP(-1))){EQ.ap=(EQ.ap+pg-1)%pg;EQ.alm=null;return;}if(dentro(p,EQ.bP(1))){EQ.ap=(EQ.ap+1)%pg;EQ.alm=null;return;}}
  for(let j=0;j<6;j++){const i=EQ.ap*6+j;if(i<E.sk.length&&dentro(p,EQ.tira(j))){EQ.alm=EQ.alm===i?null:i;return;}}}
 if(EQ.sel!==null&&CA.tab===1){if(dentro(p,EQ.bA())){EQ.aCelda();return;}if(dentro(p,EQ.bG())){EQ.guardar();return;}}
 for(const s of EQ.puestos().slots){if(!dentro(p,s))continue;
  if(s.idx>=0){if(EQ.alm!==null){EQ.alm=null;return;}if(EQ.sel===null)EQ.sel=s.idx;else if(EQ.sel===s.idx)EQ.sel=null;else{const t=E.ord[EQ.sel];E.ord[EQ.sel]=E.ord[s.idx];E.ord[s.idx]=t;EQ.sel=null;C.guardar();aviso={txt:'Esbirros intercambiados',t:1.4};}}
  else if(EQ.alm!==null){if(s.fila.length<s.cap)EQ.activa(s);else aviso={txt:'Esa sala está llena (máx 2)',t:1.6};}
  else if(EQ.sel!==null){if(s.fila.length<s.cap){E.ord[EQ.sel]=s.sala;EQ.sel=null;C.guardar();aviso={txt:s.sala<0?'Ahora te sigue a todas partes':'Movido a la sala '+(s.sala+1),t:1.6};}}
  return;}
 EQ.sel=null;};
EQ.dibujar=function(g,t){const E=C.estado,P=EQ.puestos(),sel=EQ.sel;
 for(const f of P.filas){const cy=f.y+f.h/2,bono=f.sala>=0&&f.fila.length>=2;
  MN.tarjeta(g,{x:20,y:f.y,w:320,h:f.h},f.sala<0?['#8a6a1a','#5a3f08','#f2c230']:bono?['#4a5a2a','#2c3a14','#8be04a']:null);
  // etiqueta de la fila
  const lb={x:28,y:f.y+5,w:96,h:f.h-10};g.save();g.beginPath();g.roundRect(lb.x,lb.y,lb.w,lb.h,8);g.fillStyle='#3a3441';g.fill();g.clip();
  if(f.sala<0){g.translate(52,cy+9);g.scale(.5,.5);D.dragon(g,{x:0,y:0,vx:0,vy:0,t:t,face:1,dirX:1,dirY:0,firing:false,flash:0});}
  else{g.fillStyle='#161a14';const dh=Math.min(28,lb.h-12);g.beginPath();g.moveTo(40,lb.y+lb.h-4);g.lineTo(40,lb.y+lb.h-4-dh+9);g.arc(49,lb.y+lb.h-4-dh+9,9,Math.PI,0);g.lineTo(58,lb.y+lb.h-4);g.closePath();g.fill();g.strokeStyle='#6a6270';g.lineWidth=2;g.stroke();}
  g.restore();g.beginPath();g.roundRect(lb.x,lb.y,lb.w,lb.h,8);g.strokeStyle='#241309';g.lineWidth=1.8;g.stroke();
  if(f.sala<0){fx(g,'TE SIGUE',80,cy-2,'#fff',10,'left',null,FT2);fx(g,'a todas',80,cy+11,'#ffe9b8',8,'left');}
  else{fx(g,'SALA '+(f.sala+1),94,cy+(f.h>40?-3:4),'#ffe9b8',11,'center',null,FT2);if(f.h>40)fx(g,bono?'+10% daño':f.fila.length+'/2',94,cy+12,bono?'#8be04a':'#bfb6cc',8.5,'center');}}
 for(const s of P.slots){const es_=sel!==null&&sel===s.idx,vacio=s.idx<0,meta=(sel!==null||EQ.alm!==null)&&vacio&&s.fila.length<s.cap,swap=sel!==null&&!vacio&&!es_;
  if(vacio){g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,8);g.fillStyle=meta?'rgba(120,220,120,'+(.2+.12*Math.sin(t*5))+')':'rgba(0,0,0,.22)';g.fill();g.setLineDash([5,4]);g.strokeStyle=meta?'#7fe07a':'#a8906a';g.lineWidth=meta?2.6:1.5;g.stroke();g.setLineDash([]);
   fx(g,meta?'PONER AQUÍ':'libre',s.x+s.w/2,s.y+s.h/2+4,meta?'#b8ffb0':'#cbb894',meta?10:9,'center','rgba(20,8,2,.8)',meta?FT2:FT);continue;}
  const tp=E.tip[s.idx]||'soldado';g.save();g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,8);g.fillStyle=es_?'#55486a':'#3a3441';g.fill();g.clip();
  const lg=g.createRadialGradient(s.x+30,s.y+s.h/2,2,s.x+30,s.y+s.h/2,46);lg.addColorStop(0,'rgba(125,255,138,.28)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(s.x,s.y,s.w,s.h);
  UI.esq(g,tp,s.x+28,s.y+s.h/2+5+(es_?Math.sin(t*8)*-1.5:0),Math.min(1.15,s.h/44));g.restore();
  g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,8);g.strokeStyle=es_?'#ffd35c':swap?'#7fd0ff':'#241309';g.lineWidth=es_?3.4:swap?2.2:1.8;g.stroke();
  fx(g,UI.NOM[tp]||'Soldado',s.x+s.w-5,s.y+13,'#ffe9b8',8.5,'right');fx(g,'Nv '+(E.niv[s.idx]||1),s.x+s.w-5,s.y+26,'#fff',10,'right',null,FT2);
  const e=es[s.idx];if(e&&s.h>34)UI.barra(g,s.x+52,s.y+s.h-9,s.w-58,5,e.vida/e.vidaMax);}
 // abajo: ficha del elegido o ayuda
 if(sel!==null&&E.tip[sel]!==undefined){const tp=E.tip[sel]||'soldado',B=SK.base(tp),m=C.lvMult(E.niv[sel]||1,E.asc[sel]),b={x:20,y:440,w:320,h:116};UI.caja(g,b,'oscura');
  g.save();g.beginPath();g.roundRect(28,448,56,52,8);g.fillStyle='#2a2430';g.fill();g.clip();UI.esq(g,tp,56,486,1.05);g.restore();
  fx(g,(UI.NOM[tp]||'Soldado')+'  ·  Nv '+(E.niv[sel]||1),92,462,'#ffe9b8',12,'left',null,FT2);
  const o=E.ord[sel];fx(g,o<0?'Te sigue a todas las salas':'Defiende la sala '+(o+1),92,477,'#bfb6cc',9);
  fx(g,'Vida '+Math.round(B.vida*m)+'   Daño '+Math.round(B.dano*m*10)/10,92,494,'#8be04a',10);
  fx(g,'Toca un hueco verde para moverlo, u otro esbirro para cambiarlos',180,432,'#2f7a3a',9,'center','rgba(255,240,200,0)');UI.ayuda(g,0,[['Mover','toca un hueco verde.'],['Cambiar','toca otro esbirro.'],['Al almacén','deja de pelear; lo activas otra vez en el ALMACÉN.'],['A una celda','se vuelve preso y da un bono (gasta 1 poción maldita).']]);
  const ok=C.gem.pm>0&&CU.celdaLibre();btn(g,EQ.bG(),{txt:'AL ALMACÉN',sub:'deja de pelear',col:['#7ab0d8','#3f6f98','#1a3550']});
  btn(g,EQ.bA(),{txt:'A UNA CELDA',sub:ok?'poción maldita x'+C.gem.pm:!CU.celdaLibre()?'sin celda libre':'sin poción maldita',on:ok,conf:confOn('mal'),col:['#b04ad0','#6a1a88','#34084a']});}
 else if(!E.esb&&!E.sk.length)UI.vacio(g,{x:24,y:440,w:312,h:60},'Aún no tienes esbirros','Toca el cuerpo de un héroe caído y pulsa RECLUTAR');
 else if(E.sk.length){ // tira del ALMACÉN: elige uno y toca un hueco para activarlo (sin cambiar de panel)
  const pg=Math.ceil(E.sk.length/6),ok2=E.esb<C.cuerpo.esbirros;fx(g,'EN EL ALMACÉN ('+E.sk.length+')',24,462,'#6a440a',11,'left','rgba(255,240,200,0)',FT2);
  if(pg>1){btn(g,EQ.bP(-1),{txt:'◀'});btn(g,EQ.bP(1),{txt:'▶'});}
  for(let j=0;j<6;j++){const i=EQ.ap*6+j;if(i>=E.sk.length)break;const r=E.sk[i],b=EQ.tira(j),on=EQ.alm===i;g.save();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle=on?'#55486a':'#3a3441';g.fill();g.clip();UI.esq(g,r.t||'soldado',b.x+b.w/2,b.y+b.h/2+8+(on?Math.sin(t*8)*-1.5:0),.95);g.restore();
   g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.strokeStyle=on?'#ffd35c':'#241309';g.lineWidth=on?3.2:1.8;g.stroke();fx(g,'Nv '+(r.nv||1),b.x+b.w/2,b.y+b.h-4,'#fff',8,'center',null,FT2);}
  const msg=EQ.alm!==null?(ok2?'Toca un hueco verde para activarlo':'Ya tienes el máximo de esbirros'):'Toca uno y luego un hueco libre arriba';fx(g,msg,180,540,EQ.alm!==null?'#2f7a3a':'#6a4a2a',9.5,'center','rgba(255,240,200,0)');}
 else{const b={x:20,y:440,w:320,h:62};MN.tarjeta(g,b);D.craneo(g,b.x+28,b.y+31,11);
  fx(g,E.esb+' de '+CU.cupo()+' esbirros',b.x+52,b.y+25,'#fff',13,'left','rgba(20,8,2,.9)',FT2);
  fx(g,E.esb<CU.cupo()?'Te caben '+(CU.cupo()-E.esb)+' más: recluta héroes caídos':'Ejército completo',b.x+52,b.y+43,'#ffe9b8',9,'left','rgba(20,8,2,.8)');
  fx(g,'Toca un esbirro para moverlo · 2 en una sala = +10% de daño',180,526,'#6a4a2a',9,'center','rgba(255,240,200,0)');}
 UI.ayuda(g,0,[['Activar','elige un esqueleto de la tira del ALMACÉN y toca un hueco libre.'],['Mover','toca un esbirro y luego un hueco libre.'],['Cambiar','toca un esbirro y luego otro: se intercambian.'],['Juntos','dos esbirros en la misma sala pelean con +10% de daño.'],['Te sigue','el de arriba pelea a tu lado en cualquier sala.'],['Al almacén / celda','elige un esbirro y usa los botones de abajo.']]);};

// ===== MOCHILA: guarda lo que ya tienes en la mazmorra y vuelve a colocarlo. =====
const MO={abierto:false,tab:0,bCerrar:{x:110,y:578,w:140,h:34},tabs:[{x:24,y:90,w:150,h:30},{x:186,y:90,w:150,h:30}]};
MO.abrir=()=>{MO.abierto=true;MO.tab=0;};MO.cerrar=()=>{MO.abierto=false;};
MO.lista=function(){const E=C.estado,src=MO.tab===0?E.deco.map(d=>d.t):E.inv,m={};for(const id of src)m[id]=(m[id]||0)+1;return Object.keys(m).map(id=>({id,n:m[id]}));};
MO.pg=0;MO.VIS=9;
MO.card=i=>({x:24+(i%3)*104,y:148+Math.floor(i/3)*116,w:98,h:110});
MO.bAcc=c=>({x:c.x+6,y:c.y+c.h-30,w:c.w-12,h:24});
MO.pgB=d=>({x:d<0?24:288,y:500,w:48,h:28});
MO.tocar=function(x,y){const p={x,y},E=C.estado;
 if(dentro(p,MO.bCerrar)||x<10||x>350||y<30||y>630){MO.cerrar();return;}
 for(let i=0;i<2;i++)if(dentro(p,MO.tabs[i])){if(MO.tab!==i){MO.tab=i;MO.pg=0;}return;}
 const L=MO.lista();if(L.length>MO.VIS){if(dentro(p,MO.pgB(-1))&&MO.pg>0){MO.pg--;return;}if(dentro(p,MO.pgB(1))&&(MO.pg+1)*MO.VIS<L.length){MO.pg++;return;}}
 for(let k=0;k<MO.VIS;k++){const it=L[MO.pg*MO.VIS+k];if(!it)break;const c=MO.card(k);if(!dentro(p,MO.bAcc(c)))continue;
  if(MO.tab===0){let j=-1;for(let q=E.deco.length-1;q>=0;q--)if(E.deco[q].t===it.id){j=q;break;}
   if(j>=0){E.deco.splice(j,1);E.inv.push(it.id);MAPA=D.mapa(Q);C.guardar();S.click&&S.click();aviso={txt:T.item(it.id).n+' guardado en la mochila',t:1.6};}}
  else{if(E.deco.length>=40){aviso={txt:'Mazmorra llena de decoración',t:1.8};return;}MO.cerrar();T.empezar(it.id,true);}
  return;}};
MO.dibujar=function(g,t){const E=C.estado;g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'MOCHILA','Tu decoración guardada');
 // pestañas grandes con contador
 MO.tabs.forEach((b,i)=>{const on=MO.tab===i,n=i===0?E.deco.length:E.inv.length;UI.caja(g,{x:b.x,y:b.y+6,w:b.w,h:34},on?'oro':'clara',9);if(!on){g.fillStyle='rgba(60,45,30,.15)';g.beginPath();g.roundRect(b.x,b.y+6,b.w,34,9);g.fill();}
  fx(g,i===0?'EN LA MAZMORRA':'EN LA MOCHILA',b.x+12,b.y+28,on?'#4a2c14':'#8a7a5a',10,'left','rgba(255,240,200,0)',FT2);
  g.beginPath();g.arc(b.x+b.w-17,b.y+23,10,0,7);g.fillStyle=on?'#8f640c':'#a8987a';g.fill();fx(g,String(n),b.x+b.w-17,b.y+27,'#fff',10,'center','rgba(0,0,0,0)',FT2);});
 fx(g,MO.tab===0?'Lo que ya decora tu mazmorra':'Guardado: colócalo gratis donde quieras',180,142,'#6a4a2a',9,'center','rgba(255,240,200,0)');
 const L=MO.lista();
 if(!L.length){UI.vacio(g,{x:24,y:156,w:312,h:70},MO.tab===0?'Aún no colocaste decoración':'La mochila está vacía',MO.tab===0?'Compra objetos en la TIENDA':'Guarda objetos desde EN LA MAZMORRA');}
 for(let k=0;k<MO.VIS;k++){const it=L[MO.pg*MO.VIS+k];if(!it)break;const d=T.item(it.id),c=MO.card(k);
  MN.tarjeta(g,c);
  g.save();g.beginPath();g.roundRect(c.x+6,c.y+6,c.w-12,52,8);g.fillStyle='#3a3441';g.fill();g.clip();
  const lg=g.createRadialGradient(c.x+c.w/2,c.y+36,2,c.x+c.w/2,c.y+36,44);lg.addColorStop(0,'rgba(120,150,110,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(c.x+6,c.y+6,c.w-12,52);
  const sc=(d.s||1.6)*.8;g.translate(c.x+c.w/2,c.y+40+(d.oy||0)*.8);g.scale(sc,sc);d.dib(g);if(D.LUZ[it.id])D.llama(g,0,D.LUZ[it.id].dy+4,D.LUZ[it.id].k,t);g.restore();
  g.beginPath();g.roundRect(c.x+6,c.y+6,c.w-12,52,8);g.strokeStyle='#241309';g.lineWidth=1.8;g.stroke();
  if(it.n>1){g.beginPath();g.roundRect(c.x+c.w-34,c.y+9,24,14,7);g.fillStyle='#5a7a3a';g.fill();fx(g,'x'+it.n,c.x+c.w-22,c.y+20,'#fff',9,'center','rgba(0,0,0,0)',FT2);}
  fx(g,d.n,c.x+c.w/2,c.y+72,'#fff',10,'center','rgba(20,8,2,.9)',FT2);
  btn(g,MO.bAcc(c),{txt:MO.tab===0?'GUARDAR':'COLOCAR',col:MO.tab===0?['#e6b04a','#a8740d','#4a2c08']:['#7acb5a','#3f8a24','#1a4a10']});}
 if(L.length>MO.VIS){const np=Math.ceil(L.length/MO.VIS);btn(g,MO.pgB(-1),{txt:'◀',on:MO.pg>0});btn(g,MO.pgB(1),{txt:'▶',on:MO.pg<np-1});fx(g,'Página '+(MO.pg+1)+' de '+np,180,519,'#4a2c14',10,'center','rgba(255,240,200,0)',FT2);}
 UI.ayuda(g,0,[['Guardar','quita un objeto de la mazmorra sin perderlo.'],['Colocar','gratis: tú eliges el lugar.'],['Vender','en la TIENDA (recibes su valor).']]);
 botonX(g,MO.bCerrar);avisoPanel(g);};

// ===== SALAS: panel con SECCIONES (pestañas). Cada sección es un objeto {n,dibujar,tocar}; para añadir más, agrega una a CA.secs. =====
//  SALAS    → acomodar/mover/construir salas extra (registro C.salasExtra)
//  ESBIRROS → en qué sala pelea cada esbirro (EQ)
//  PRESOS   → celdas, veneno y bonos
const CA={abierto:false,tab:0,bCerrar:{x:110,y:580,w:140,h:32}};
CA.mover=null;CA.picker=null;CA.pg=0;CA.VIS=5;
CA.abrir=sec=>{CA.abierto=true;CA.mover=null;CA.poner=null;CA.picker=null;CA.pg=0;CA.tab=sec||0;EQ.abrir();};CA.cerrar=()=>{CA.abierto=false;CA.solo=false;CA.mover=null;CA.poner=null;CA.picker=null;};
CA.opt=k=>({x:24,y:112+k*78,w:312,h:70});CA.pgB=d=>({x:d<0?252:296,y:508,w:40,h:22}); // opciones del selector de sala
CA.paso=()=>C.estado.salas>3?44:54;CA.fila=v=>({x:28,y:162+v*CA.paso(),w:304,h:CA.paso()-6});
CA.btn=(v,sd)=>{const f=CA.fila(v);return sd===0?{x:f.x,y:f.y,w:100,h:f.h}:{x:f.x+f.w-100,y:f.y,w:100,h:f.h};};
// icono de cada sala extra (calabozo = rejas, ritual = alma)
CA.ico=(g,id,x,y,k,t,col)=>{if(id==='rit')D.alma(g,x,y,.8*k,t);else if(id==='ent')ENT.ico(g,x,y,k,col);else if(id==='arb')ARB.ico(g,x,y,k*1.1,col);else{g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle=col||'#ffe9b8';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.roundRect(-10,-11,20,22,5);g.stroke();for(const dx of[-4,0,4]){g.beginPath();g.moveTo(dx,-9);g.lineTo(dx,9);g.stroke();}g.restore();}};
CA.celda=i=>({x:24+(i%4)*79,y:150+Math.floor(i/4)*62,w:74,h:58});
CA.vb=c=>({x:c.x+2,y:c.y+2,w:24,h:22});CA.xb=c=>({x:c.x+c.w-26,y:c.y+2,w:24,h:22});
CA.veneno=function(i){const E=C.estado,q=E.pris[i];if(C.gem.ve<1){aviso={txt:'No tienes veneno (tienda de gemas)',t:2};return;}if(E.sk.length>=C.alma.almacen){aviso={txt:'El almacén de esqueletos está lleno',t:2};return;}
 C.gem.ve--;C.guardarGem();E.sk.push({t:q.t||'soldado',nv:1,as:0});E.pris.splice(i,1);C.guardar();S.despierta();aviso={txt:'¡Envenenado! Vuelve como esqueleto (almacén)',t:2.4};};

// ===== PRESOS (pestaña de SALAS): convierte esbirros en presos (poción maldita) y presos en esqueletos (veneno). =====
const PR={sel:null,fx:[],bMain:{x:24,y:512,w:312,h:46},bVen:{x:24,y:512,w:196,h:46},bLib:{x:228,y:512,w:108,h:46}};
PR.pot=k=>({x:24+k*160,y:88,w:152,h:44});
PR.fE=()=>Math.max(1,Math.ceil(Math.max(1,C.estado.esb)/6)); // filas de esbirros
PR.esb=k=>({x:24+(k%6)*52.4,y:160+Math.floor(k/6)*56,w:48,h:52});
PR.yC=()=>160+PR.fE()*56+16; // y de la etiqueta "2 · celda"
PR.cel=i=>({x:24+(i%3)*105,y:PR.yC()+10+Math.floor(i/3)*62,w:102,h:58});
PR.hacer=function(a){const E=C.estado,pm=C.gem.pm,ve=C.gem.ve,n=E.pris.length;
 if(a==='mal')EQ.aCelda();
 else if(a==='ven'){if(conf2('ven'+PR.sel,'Toca otra vez: el preso vuelve como esqueleto (almacén)'))CA.veneno(PR.sel);}
 else if(conf2('lib'+PR.sel,'Toca otra vez para liberar al preso')){E.pris.splice(PR.sel,1);C.guardar();aviso={txt:'Preso liberado',t:1.4};}
 if(C.gem.pm<pm)PR.fx.push({k:0,t:performance.now()});if(C.gem.ve<ve)PR.fx.push({k:1,t:performance.now()});
 if(E.pris.length<n&&a!=='mal')PR.sel=null;};
PR.NOM={lanza:'Lancero',arquero:'Arquero',escudo:'Escudero',jefe:'Jefe',jefeE:'Jefe escudero',jefeL:'Super lancero',jefeA:'Super arquero',mago:'Mago',soldado:'Soldado'};
PR.paso=(g,x,y,n,txt,on)=>{g.beginPath();g.arc(x+9,y-4,9,0,7);g.fillStyle=on?'#d9a21b':'#b4ac98';g.fill();g.strokeStyle=on?'#6a440a':'#8a8270';g.lineWidth=1.6;g.stroke();fx(g,String(n),x+9,y,on?'#2a1a05':'#6a6272',12,'center','rgba(0,0,0,0)',FT2);fx(g,txt,x+24,y,on?'#4a2c14':'#8a7a5a',11,'left','rgba(255,240,200,0)',FT2);};
PR.dibujar=function(g,t){const E=C.estado,B=C.prisBono(),cap=E.cal.length*3,now=performance.now();
 if(PR.sel!==null&&!E.pris[PR.sel])PR.sel=null;
 const esb=EQ.sel!==null?EQ.sel:null,pre=PR.sel,uso=esb!==null?0:pre!==null?1:-1,yC=PR.yC();
 // POCIONES (lo que gastas)
 for(let k=0;k<2;k++){const b=PR.pot(k),n=k?C.gem.ve:C.gem.pm,col=k?['#cfeccb','#6bd04a','#1f6a1c','#0f3a10']:['#e6c8ff','#a45ad8','#4a1a7a','#2a0a4a'],act=uso===k;
  const f=PR.fx.find(q=>q.k===k&&now-q.t<1100),pl=f?1-(now-f.t)/1100:0;
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,11);g.fillStyle=f?'#ffb0a0':act?col[0]:'#e9dcb4';g.fill();g.strokeStyle=act||f?col[2]:'#8a7a5a';g.lineWidth=act?3:2;g.stroke();
  D.frasco(g,b.x+22,b.y+24+Math.sin(t*2+k)*1.3,.9,k?'veneno':'maldita');
  fx(g,k?'VENENO':'MALDITA',b.x+42,b.y+16,col[3],11,'left','rgba(255,255,255,0)',FT2);
  fx(g,k?'preso → esqueleto':'esbirro → preso',b.x+42,b.y+31,'#5a4528',8.5,'left','rgba(255,240,200,0)');
  fx(g,'x'+n,b.x+b.w-8,b.y+27,n>0?col[3]:'#b03a2a',19,'right','rgba(255,255,255,.7)',FT2);
  if(f)fx(g,'-1',b.x+b.w-10,b.y+13-(1-pl)*12,'#d0281a',18,'right','rgba(255,255,255,.9)',FT2);}
 // PASO 1: esbirros
 PR.paso(g,24,150,1,E.esb?'ELIGE UN ESBIRRO':'NO TIENES ESBIRROS',uso<0&&E.esb>0);
 fx(g,E.esb+'/'+CU.cupo(),336,150,'#8a7a5a',10,'right','rgba(255,240,200,0)');
 if(!E.esb)fx(g,'Recluta héroes caídos para tener esbirros',180,190,'#8a7a5a',10,'center','rgba(255,240,200,0)');
 for(let k=0;k<E.esb;k++){const b=PR.esb(k),sel=esb===k,lk=E.lk[k];g.save();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,7);g.fillStyle=sel?'#4a4258':'#3a3441';g.fill();g.clip();g.translate(b.x+b.w/2,b.y+b.h/2+9);g.scale(1.02,1.02);D.esqHuesos(g,{vivo:true,a:-.35,lanza:(E.tip[k]==='lanza'||E.tip[k]==='jefeL'),jefe:C.esJ(E.tip[k]),arq:C.esA(E.tip[k]),mag:E.tip[k]==='mago',esc:E.tip[k]==='escudo'||E.tip[k]==='jefeE'});g.restore();
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,7);g.strokeStyle=sel?'#ffd35c':'#241309';g.lineWidth=sel?3.4:1.6;g.stroke();
  if(lk)candado(g,b.x+b.w-9,b.y+11,.8,'#ffd35c');}
 // PASO 2: celdas
 PR.paso(g,24,yC,2,cap?(esb!==null?'ELIGE UNA CELDA LIBRE':'CELDAS'):'NECESITAS UN CALABOZO',esb!==null);
 if(cap)fx(g,E.pris.length+'/'+cap+' ocupadas',336,yC,'#8a7a5a',10,'right','rgba(255,240,200,0)');
 if(!cap){const b={x:24,y:yC+14,w:312,h:56};g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle='rgba(60,45,30,.14)';g.fill();g.setLineDash([5,4]);g.strokeStyle='#8a7a5a';g.lineWidth=1.5;g.stroke();g.setLineDash([]);fx(g,'Construye un calabozo en SALAS (menú → Salas)',180,b.y+24,'#6a4a2a',10,'center','rgba(255,240,200,0)');fx(g,'Cada calabozo trae 3 celdas',180,b.y+40,'#8a7a5a',9,'center','rgba(255,240,200,0)');}
 for(let i=0;i<cap;i++){const c=PR.cel(i),q=E.pris[i],sel=pre===i,m=!q&&esb!==null;
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.fillStyle=q?'#3a3441':m?'rgba(120,220,120,.22)':'rgba(60,45,30,.14)';g.fill();
  if(!q){g.setLineDash([5,4]);g.strokeStyle=m?'#2f9a3a':'#8a7a5a';g.lineWidth=m?2.8:1.4;g.stroke();g.setLineDash([]);fx(g,m?'METER AQUÍ':'LIBRE',c.x+c.w/2,c.y+c.h/2+4,m?'#2f7a3a':'#8a7a5a',m?10:9,'center','rgba(255,240,200,0)',m?FT2:FT);continue;}
  const pt=C.prisTxt(q.t),col=['#9ad0ff','#ff9a7a','#8fd0ff','#ffd35c'][pt[1]];
  g.save();g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.clip();g.translate(c.x+26,c.y+c.h-2);g.scale(.88,.88);dibH(q.t)(g,{x:0,y:0,face:1,vx:0,vy:0,t:0,state:'walk',st:0});g.restore();
  g.strokeStyle='rgba(150,160,170,.5)';g.lineWidth=1.4;for(let k=0;k<3;k++){g.beginPath();g.moveTo(c.x+8+k*13,c.y+3);g.lineTo(c.x+8+k*13,c.y+c.h-3);g.stroke();}
  fx(g,PR.NOM[q.t]||'Soldado',c.x+c.w-5,c.y+19,'#e8e0f0',9,'right');fx(g,pt[0],c.x+c.w-5,c.y+38,col,12,'right','rgba(0,0,0,.8)',FT2);
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.strokeStyle=sel?'#ffd35c':'#241309';g.lineWidth=sel?3.4:1.8;g.stroke();}
 // BONOS actuales
 const zy=PR.cel(Math.max(0,cap-1)).y+(cap?66:74),zb={x:24,y:zy,w:312,h:52};MN.tarjeta(g,zb);
 fx(g,'TUS BONOS DE PRESOS',zb.x+12,zb.y+17,'#ffe9b8',9,'left','rgba(20,8,2,.9)',FT2);
 [['ORO','x'+B.oro.toFixed(2),'#ffd35c'],['DAÑO','x'+B.dano.toFixed(2),'#ff9a7a'],['CADENCIA','x'+B.vel.toFixed(2),'#8fd0ff']].forEach((q,i)=>{const x=zb.x+12+i*100;fx(g,q[0],x,zb.y+33,'#d8c9a8',7.5,'left','rgba(20,8,2,.8)',FT2);fx(g,q[1],x,zb.y+46,q[2],12,'left','rgba(20,8,2,.9)',FT2);});
 UI.ayuda(g,0,[['Poción maldita','encierra a un esbirro en una celda: deja de pelear pero da un bono.'],['Cada preso','da un bono según su tipo: oro, daño o cadencia.'],['Veneno','vuelve a un preso esqueleto (va al almacén).'],['Se consiguen','en la tienda de gemas rojas.']]);
 // ACCIÓN
 if(uso<0){btn(g,PR.bMain,{txt:E.esb?'ELIGE UN ESBIRRO ARRIBA':'AÚN NO HAY ESBIRROS',sub:'o toca un preso para cambiarlo',on:false});}
 else if(uso===0){const tp=C.prisTxt(E.tip[esb]||'soldado'),ok=C.gem.pm>0&&CU.celdaLibre()&&!E.lk[esb],n=C.gem.pm;
  const why=E.lk[esb]?'tiene candado en el almacén':!n?'sin pociones malditas (tienda de gemas)':!CU.celdaLibre()?'no hay celda libre':null;
  btn(g,PR.bMain,{txt:why?'NO SE PUEDE':'ENCARCELAR · dará '+tp[0],sub:why||('gasta 1 poción · '+n+' → '+(n-1)+' · toca otra vez'),on:ok,conf:confOn('mal'),col:['#b04ad0','#6a1a88','#34084a']});}
 else{const n=C.gem.ve,ok=n>0&&E.sk.length<C.alma.almacen,tp=C.prisTxt(E.pris[pre].t);
  btn(g,PR.bVen,{txt:ok?'→ ESQUELETO':n?'ALMACÉN LLENO':'SIN VENENO',sub:ok?'gasta 1 veneno ('+n+')':'tienda de gemas',on:ok,conf:confOn('ven'+pre),col:['#7ad04a','#3f8a24','#1a4a10']});
  btn(g,PR.bLib,{txt:'LIBERAR',sub:'pierdes el bono',conf:confOn('lib'+pre),col:['#e0705a','#a8362a','#4a110e']});}
 avisoPanel(g,568);}
// ----- sección SALAS -----
CA.rowConst=k=>{const n=C.estado.salas,y0=CA.fila(n-1).y+CA.paso()+8;return{x:24,y:y0+14+k*46,w:312,h:42};}; // filas de PARA CONSTRUIR (se pueden tocar)
CA.secs=[
{n:'SALAS',
 tocar(p){const E=C.estado,n=E.salas;
  for(let v=0;v<n;v++)for(const sd of[0,1])if(dentro(p,CA.btn(v,sd))){const r=n-1-v,occ=C.salaEn(r,sd);
   if(occ){if(CA.mover&&CA.mover.t===occ.t&&CA.mover.i===occ.i){CA.mover=null;aviso={txt:'Movimiento cancelado',t:1.2};return;}
    if(CA.mover){aviso={txt:'Ese lado ya está ocupado',t:1.4};return;}CA.mover={t:occ.t,i:occ.i};aviso={txt:'Toca el lado donde la quieres (gratis)',t:2};return;}
   if(CA.mover){const m=CA.mover;CA.mover=null;m.t.mover(m.i,r,sd);return;}
   if(CA.poner){const o=CA.poner;CA.poner=null;o.comprar(r,sd);return;}
   CA.picker={r,s:sd};return;}
  C.salasExtra.forEach((o,k)=>{if(dentro(p,CA.rowConst(k))){const c=o.costo();p.ok=1;
   if(c===null){aviso={txt:o.n+': máximo alcanzado',t:1.6};return;}if(E.oro<c){aviso={txt:'Te falta oro: '+(c-E.oro),t:1.6};return;}
   if(CA.poner===o){CA.poner=null;return;}let libre=false;for(let r=0;r<n;r++)for(const sd of[0,1])if(!C.salaEn(r,sd))libre=true;
   if(!libre){aviso={txt:'No hay lados libres: compra otra sala grande',t:2};return;}CA.poner=o;CA.mover=null;aviso={txt:'¿Dónde la pongo? Toca un lado libre',t:2.4};}});
  if(p.ok)return;
  if((CA.mover||CA.poner)&&p.y>120){CA.mover=null;CA.poner=null;}},
 dibujar(g,t){const E=C.estado,n=E.salas;
  // 1) próxima sala grande (se compra en la puerta sellada de arriba de la mazmorra)
  {const b={x:24,y:86,w:312,h:56},max=n>=C.eco.max,c=max?0:C.costo(),ok=!max&&E.oro>=c;MN.tarjeta(g,b,max?['#3f6a3a','#244a22','#102a10']:ok?['#8a6a1a','#5a3f08','#f2c230']:null);
   g.save();g.translate(b.x+28,b.y+28);g.scale(1.6,1.6);HUDIC.sa(g,0,0);g.restore();
   fx(g,max?'MAZMORRA COMPLETA':'PRÓXIMA SALA: '+(n+1),b.x+54,b.y+22,'#fff',13,'left','rgba(20,8,2,.9)',FT2);fx(g,n+' / '+C.eco.max,b.x+b.w-12,b.y+22,'#ffe9b8',11,'right','rgba(20,8,2,.9)',FT2);
   if(max)fx(g,'Ahora mejóralas con salas laterales',b.x+54,b.y+42,'#d8f4c8',9.5,'left','rgba(20,8,2,.8)');
   else{UI.barra(g,b.x+54,b.y+32,120,10,E.oro/c,ok?'#7fe07a':'#f2c230','#1a120a');D.moneda(g,b.x+186,b.y+37,1);fx(g,MN.num(Math.min(E.oro,c))+' / '+MN.num(c),b.x+196,b.y+41,ok?'#b8ffb0':'#ffe9b8',10,'left','rgba(20,8,2,.9)',FT2);
    fx(g,ok?'¡Toca la puerta sellada de arriba!':'Se compra en la puerta sellada de arriba',b.x+54,b.y+52,ok?'#b8ffb0':'#d8c9a8',8,'left','rgba(20,8,2,.8)');}}
  // 2) mapa: cada sala con sus dos lados
  UI.titulo(g,24,158,CA.mover?'ELIGE UN LADO LIBRE':CA.poner?'¿DÓNDE LA PONGO?':'TUS SALAS',null,true,CA.mover||CA.poner?'toca un lado libre':'lados: toca + para construir');
  for(let v=0;v<n;v++){const f=CA.fila(v),r=n-1-v,cy=f.y+f.h/2;
   const cb={x:f.x+104,y:f.y,w:f.w-208,h:f.h};UI.caja(g,cb,'oscura',8);
   fx(g,'SALA',cb.x+cb.w/2,cy-4,'#bfb6cc',8,'center',null,FT2);fx(g,String(r+1),cb.x+cb.w/2,cy+13,'#ffe9b8',16,'center',null,FT2);
   g.strokeStyle='#7a5a34';g.lineWidth=3;g.beginPath();g.moveTo(f.x+100,cy);g.lineTo(cb.x,cy);g.moveTo(cb.x+cb.w,cy);g.lineTo(f.x+f.w-100,cy);g.stroke(); // pasillos
   for(const sd of[0,1]){const b=CA.btn(v,sd),occ=C.salaEn(r,sd),mv=!occ&&(CA.mover||CA.poner),sel=occ&&CA.mover&&CA.mover.t===occ.t&&CA.mover.i===occ.i;
    if(!occ){const pu=mv?.5+.5*Math.sin(t*5):0;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=mv?'rgba(120,220,120,'+(.18+.14*pu)+')':'rgba(60,45,30,.1)';g.fill();g.setLineDash([5,4]);g.strokeStyle=mv?'#2f9a3a':'#a8987a';g.lineWidth=mv?2.6:1.4;g.stroke();g.setLineDash([]);
     if(mv)fx(g,CA.poner?'PONER AQUÍ':'MOVER AQUÍ',b.x+b.w/2,cy+4,'#2f7a3a',10,'center','rgba(255,240,200,0)',FT2);
     else{g.beginPath();g.arc(b.x+b.w/2,cy,10,0,7);g.fillStyle='rgba(217,162,27,.18)';g.fill();g.strokeStyle='#b8820f';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(b.x+b.w/2-5,cy);g.lineTo(b.x+b.w/2+5,cy);g.moveTo(b.x+b.w/2,cy-5);g.lineTo(b.x+b.w/2,cy+5);g.stroke();}
     continue;}
    const col=occ.t.col;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,sel?'#2a6a96':col[0]);gr.addColorStop(1,sel?'#173a50':'#1d1822');g.fillStyle=gr;g.fill();g.strokeStyle=sel?'#7fd0ff':col[1];g.lineWidth=sel?3:2;g.stroke();
    CA.ico(g,occ.t.id,b.x+19,cy,f.h>44?1:.8,t,col[2]);fx(g,sel?'MOVIENDO':occ.t.corto||occ.t.n,b.x+36,cy-2,sel?'#d6f1ff':col[2],9,'left',null,FT2);
    fx(g,occ.t.id==='cal'?(E.pris.filter((q,i)=>Math.floor(i/3)===occ.i).length)+'/3 presos':occ.t.id==='rit'?(E.alm|0)+' almas':occ.t.id==='arb'?(E.arb.f>0?'¡fruta lista!':'+'+E.arb.b+' vida máx'):'x'+(1+C.ent.paso*E.ent.n).toFixed(1),b.x+36,cy+11,'#d8d0e4',8,'left');}}
  // 3) qué se puede construir
  const y0=CA.fila(n-1).y+CA.paso()+8;UI.titulo(g,24,y0+6,'SALAS LATERALES',null,true,'toca una para comprarla');
  C.salasExtra.forEach((o,k)=>{const b=CA.rowConst(k),c=o.costo(),sel=CA.poner===o,ok=c!==null&&E.oro>=c;
   g.beginPath();g.roundRect(b.x,b.y+3,b.w,b.h,10);g.fillStyle='rgba(0,0,0,.3)';g.fill();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,o.col[0]);gr.addColorStop(1,'#1d1822');g.fillStyle=gr;g.fill();g.strokeStyle=sel?'#fff3b0':o.col[1];g.lineWidth=sel?3:1.8;g.stroke();
   g.beginPath();g.arc(b.x+22,b.y+b.h/2,15,0,7);g.fillStyle='rgba(0,0,0,.35)';g.fill();CA.ico(g,o.id,b.x+22,b.y+b.h/2,.85,t,o.col[2]);
   fx(g,o.n,b.x+44,b.y+18,'#fff',11.5,'left','rgba(20,8,2,.9)',FT2);g.font='11.5px '+FT2;fx(g,o.cont(),b.x+50+g.measureText(o.n).width,b.y+18,o.col[2],10,'left','rgba(20,8,2,.9)');
   fx(g,sel?'Ahora toca un lado libre arriba ↑':o.dc,b.x+44,b.y+33,sel?'#fff3b0':'#d8d0e4',8.5,'left','rgba(20,8,2,.8)');
   if(c!==null&&!((MN.d().vs||{})[o.id])){g.beginPath();g.roundRect(b.x+b.w-46,b.y-7,40,14,7);g.fillStyle='#e0382c';g.fill();g.strokeStyle='#fff';g.lineWidth=1.4;g.stroke();fx(g,'NUEVA',b.x+b.w-26,b.y+3.5,'#fff',8,'center','rgba(80,10,6,.8)',FT2);}
   const pb={x:b.x+b.w-70,y:b.y+10,w:62,h:22};g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,11);g.fillStyle=c===null?'rgba(60,140,60,.55)':ok?'rgba(0,0,0,.5)':'rgba(90,20,20,.55)';g.fill();g.strokeStyle=c===null?'#9fe09a':ok?'#f2c230':'#ff9a8a';g.lineWidth=1.4;g.stroke();
   if(c===null)fx(g,'✓ LISTO',pb.x+pb.w/2,pb.y+15,'#d8ffd0',9.5,'center',null,FT2);else{D.moneda(g,pb.x+12,pb.y+11,.8);fx(g,MN.num(c),pb.x+22,pb.y+15.5,ok?'#ffe27a':'#ff9a8a',10.5,'left',null,FT2);}});
  UI.ayuda(g,0,[['Sala grande','se compra en la puerta sellada de arriba de la mazmorra. Cada sala nueva da +15% de oro por héroe.'],['Salas laterales','se ponen a los lados de una sala. Toca una de la lista y luego un lado libre (+).'],['Mover','toca una sala lateral y luego otro lado libre. Es gratis.']]);}},
{n:'ESBIRROS',tocar:p=>EQ.tocar(p.x,p.y),dibujar:(g,t)=>EQ.dibujar(g,t)},
{n:'PRESOS',
 // Todo en una sola pantalla: pociones arriba (cuántas tienes), esbirros, celdas y UN botón de acción con su costo.
 tocar(p){const E=C.estado,cap=E.cal.length*3,pm0=C.gem.pm,ve0=C.gem.ve;
  for(let k=0;k<E.esb;k++)if(dentro(p,PR.esb(k))){PR.sel=null;EQ.sel=EQ.sel===k?null:k;return;}
  for(let i=0;i<cap;i++)if(dentro(p,PR.cel(i))){if(E.pris[i]){EQ.sel=null;PR.sel=PR.sel===i?null:i;}else if(EQ.sel!==null){PR.hacer('mal');}return;}
  if(EQ.sel!==null&&dentro(p,PR.bMain)){PR.hacer('mal');return;}
  if(PR.sel!==null){if(dentro(p,PR.bVen)){PR.hacer('ven');return;}if(dentro(p,PR.bLib)){PR.hacer('lib');return;}}
  EQ.sel=null;PR.sel=null;},
 dibujar(g,t){PR.dibujar(g,t);}}
];
CA.tocar=function(x,y){const p={x,y},E=C.estado;
 if(CA.picker){const pk=CA.picker,L=C.salasExtra;
  if(dentro(p,CA.bCerrar)||x<10||x>350||y<30||y>630){CA.picker=null;return;}
  if(L.length>CA.VIS){if(dentro(p,CA.pgB(-1))&&CA.pg>0){CA.pg--;return;}if(dentro(p,CA.pgB(1))&&(CA.pg+1)*CA.VIS<L.length){CA.pg++;return;}}
  for(let k=0;k<CA.VIS;k++){const o=L[CA.pg*CA.VIS+k];if(o&&dentro(p,CA.opt(k))){if(o.costo()===null){aviso={txt:o.n+': máximo alcanzado',t:1.6};return;}CA.picker=null;o.comprar(pk.r,pk.s);return;}}return;}
 if(dentro(p,CA.bCerrar)||x<10||x>350||y<30||y>630){CA.cerrar();return;}
 if(!CA.solo){const tb=pestanasR(CA.secs.length,82);for(let i=0;i<tb.length;i++)if(dentro(p,tb[i])){if(CA.tab!==i){CA.tab=i;CA.mover=null;PR.sel=null;if(i===0)EQ.sel=null;}return;}}
 CA.secs[CA.tab].tocar(p);};
CA.dibujar=function(g,t){const E=C.estado;g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},CA.solo?['SALAS','ESBIRROS','PRESOS'][CA.tab]:'SALAS',['Construye y acomoda','Dónde pelea cada uno','Encierra esbirros por bonos'][CA.tab]||'');
 if(!CA.solo)pestanas(g,CA.secs.map(s=>s.n),CA.tab,82);
 CA.secs[CA.tab].dibujar(g,t);
 if(CA.picker)CA.dibujarPicker(g,t);
 else{botonX(g,CA.bCerrar);avisoPanel(g,566);}};
CA.dibujarPicker=function(g,t){const E=C.estado,pk=CA.picker,L=C.salasExtra;g.fillStyle='rgba(10,8,14,.88)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'CONSTRUIR SALA','Sala '+(E.salas-pk.r)+' · lado '+(pk.s?'derecho':'izquierdo'));
 for(let k=0;k<CA.VIS;k++){const o=L[CA.pg*CA.VIS+k],b=CA.opt(k);g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,12);
  if(!o){g.fillStyle='rgba(60,45,30,.12)';g.fill();g.setLineDash([5,4]);g.strokeStyle='#8a7a5a';g.lineWidth=1.4;g.stroke();g.setLineDash([]);fx(g,'Próximamente: más salas',b.x+b.w/2,b.y+b.h/2+3,'#9a8a6a',10,'center','rgba(255,240,200,0)');continue;}
  const c=o.costo(),ok=c!==null&&E.oro>=c;g.fillStyle=c===null?'#cfc7b4':o.col[0];g.fill();g.strokeStyle=c===null?'#8a8270':ok?o.col[1]:'#6a6272';g.lineWidth=2.2;g.stroke();
  const ix=b.x+36,iy=b.y+b.h/2;g.beginPath();g.arc(ix,iy,24,0,7);g.fillStyle='rgba(0,0,0,.35)';g.fill();g.strokeStyle=c===null?'#8a8270':o.col[1];g.lineWidth=2;g.stroke();
  if(o.id==='rit')D.alma(g,ix,iy,1.15,t);else if(o.id==='ent')ENT.ico(g,ix,iy,1.3,o.col[2]);else if(o.id==='arb')ARB.ico(g,ix,iy+2,1.6,o.col[2]);else if(o.id==='cal'){g.strokeStyle=o.col[2];g.lineWidth=2.4;g.beginPath();g.roundRect(ix-12,iy-14,24,28,6);g.stroke();for(const dx of[-5,0,5]){g.beginPath();g.moveTo(ix+dx,iy-12);g.lineTo(ix+dx,iy+12);g.stroke();}}else fx(g,o.n[0],ix,iy+7,o.col[2],20,'center');
  fx(g,o.n,b.x+70,b.y+21,c===null?'#7a7060':o.col[2],13);
  g.font='10px '+FT;g.fillStyle=c===null?'#8a8270':'#d8cfe6';g.textAlign='left';const w=o.d.split(' ');let ln='',yy=b.y+37;for(const q of w){if(g.measureText(ln+q).width>148&&ln){g.fillText(ln,b.x+70,yy);yy+=12;ln='';}ln+=q+' ';}g.fillText(ln,b.x+70,yy);
  fx(g,'Construidas '+o.cont(),b.x+70,b.y+b.h-6,c===null?'#7a7060':o.col[1],9);
  const cb={x:b.x+b.w-84,y:b.y+b.h/2-17,w:76,h:34};g.beginPath();g.roundRect(cb.x,cb.y,cb.w,cb.h,9);g.fillStyle=c===null?'#8a8270':ok?'rgba(0,0,0,.45)':'rgba(90,20,20,.55)';g.fill();g.strokeStyle=c===null?'#5a544e':ok?'#f2c230':'#ff9a8a';g.lineWidth=1.6;g.stroke();
  if(c===null)fx(g,'MÁXIMO',cb.x+cb.w/2,cb.y+21,'#fff',10,'center');else{D.moneda(g,cb.x+13,cb.y+17,.8);fx(g,String(c>=10000?Math.round(c/1000)+'k':c),cb.x+24,cb.y+22,ok?'#ffe27a':'#ff9a8a',12);}}
 if(L.length>CA.VIS){const pg=Math.ceil(L.length/CA.VIS);fx(g,(CA.pg+1)+'/'+pg,246,523,'#4a2c14',10,'right','rgba(255,240,200,0)');for(const[d,ch,on]of[[1,'▼',(CA.pg+1)*CA.VIS<L.length],[-1,'▲',CA.pg>0]]){const q=CA.pgB(d);g.beginPath();g.roundRect(q.x,q.y,q.w,q.h,6);g.fillStyle=on?'#d9a21b':'#b4ac98';g.fill();fx(g,ch,q.x+20,q.y+15,'#2a1a05',10,'center','rgba(255,240,200,0)');}}
 fx(g,'Toca una sala para construirla · se puede mover gratis después',180,552,'#6a4a2a',10,'center','rgba(255,240,200,0)');
 botonX(g,CA.bCerrar);avisoPanel(g,566);};

// ===== ESTADÍSTICAS: todo lo que influye en ti (multiplicadores, daño final, oro, esbirros, presos, gemas). =====
const ST={abierto:false,bCerrar:{x:110,y:582,w:140,h:32}};
ST.tab=0;ST.abrir=()=>{ST.abierto=true;};ST.cerrar=()=>{ST.abierto=false;};
ST.tocar=function(x,y){if(dentro({x,y},ST.bCerrar)||x<10||x>350||y<30||y>630){ST.cerrar();return;}pestanasR(3,214).forEach((b,i)=>{if(dentro({x,y},b))ST.tab=i;});};
ST.filas=function(){const E=C.estado,m=dr.mult||1,B=C.prisBono(),f=n=>(Math.round(n*10)/10).toString(),pv=C.prisBono().vel,sala=C.salaDe(dr.y);
 let enSala=0;for(const e of es)if(!e.muerto&&!e.ctl&&C.salaDe(e.y)===sala)enSala++;
 const cnt=t=>E.tip.filter(q=>q===t).length,cap=E.cal.length*3,esb=dr.esb;
 const base=esb?(dr.ce?dr.ce.E.dano:C.esbirro.dano):C.lanza.dano;
 const r=[['TÚ'],
  [esb?'Unidad':'Vida máxima',esb?(dr.ce?(dr.ce.mag?'Esbirro mago':dr.ce.arq?'Esbirro arquero':dr.ce.jefe?(dr.ce.esc?'Esbirro jefe escudero':'Esbirro jefe'):dr.ce.lanza?'Esbirro lancero':'Esbirro'):'Esbirro'):Math.round(C.dragon.vida),'#c9d4c0'],
  ['Vida actual',Math.max(0,Math.round(dr.vida))+' / '+Math.round(dr.vidaMax),'#7dff8a'],
  ['Velocidad',Math.round(C.dragon.vel)+' px/s'],
  ['DAÑO'],
  ['Multiplicador total','x'+m.toFixed(2),'#ffd35c'],
  ['  bono de esbirros en tu sala','x'+(1+C.bono*enSala).toFixed(2)+'  ('+enSala+')'],
  ['  bono de presos','x'+B.dano.toFixed(2)],
  [esb?'Golpe base → final':'Lanzallamas base → final',f(base)+' → '+f(base*m),'#ff9a7a'],
  ['Dash base → final',f(esb?C.dashE.dano:C.dash.dano)+' → '+f((esb?C.dashE.dano:C.dash.dano)*m)],
  ['Choque de aleteo → final',f(C.aleteo.choque)+' → '+f(C.aleteo.choque*m)],
  ['Cadencia de ataque','x'+pv.toFixed(2),'#8fd0ff'],
  ['ORO'],
  ['Oro actual',E.oro,'#ffe27a'],
  ['Por héroe vencido',C.premioOro()+'  (presos x'+B.oro.toFixed(2)+' · salas x'+C.bonoSala().toFixed(2)+')'],
  ['Siguiente sala',E.salas>=C.eco.max?'al máximo':C.costo()],
  ['MAZMORRA'],
  ['Salas / calabozos',E.salas+' / '+E.cal.length],
  ...(E.arb?[['Árbol divino','+'+E.arb.b+' vida máx ('+E.arb.n+' frutas)','#7fe8c0'],['Curación del árbol','+'+ARB.cura(E.arb)+' por segundo']]:[]),
  ...(E.ent?[['Daño sala entrenam.','x'+C.ent.sala+' en la sala '+(E.salas-E.ent.r),'#ffb35a']]:[]),
  ...(E.ent?[['Entrenamiento','x'+(1+C.ent.paso*E.ent.n).toFixed(1)+'  ('+E.ent.n+'/'+C.ent.max+')','#ffb35a'],['Mejor DPS',String(Math.round(E.ent.mx||0))]]:[]),
  ['Esbirros',E.esb+' / '+CU.cupo()+'  (S'+cnt('soldado')+' L'+cnt('lanza')+' A'+cnt('arquero')+' M'+cnt('mago')+' J'+(cnt('jefe')+cnt('jefeE')+cnt('jefeL')+cnt('jefeA'))+')'],
  ['Presos',E.pris.length+' / '+cap],
  ['Almas / ritual',E.alm+' / '+(E.rit?'nivel '+(E.rit.n+1)+', '+E.rit.sk.length+' oficiantes':'sin ritual')],
  ['Almacén',E.sk.length+' guardados'],
  ['Nivel medio de esbirros',E.esb?(Math.round(E.niv.slice(0,E.esb).reduce((a,v)=>a+(v||1),0)/E.esb*10)/10)+'':'—'],
  ...(E.rit?[['Tiempo por alma',RI.ritmo()?RI.mmssd(1/RI.ritmo()):'sin oficiantes','#7fd8c8'],['Super ritual',E.rit.sup>0?(C.supProb(E.rit)*100).toFixed(1)+'% de x2':'bloqueado','#ff8a7a'],['Alma extra','+'+(E.rit.ex|0)+' por ciclo']]:[]),
  ['Oleada / cuerpos',E.oleada+' / '+E.cuerpos.length],
  ['GEMAS ROJAS'],
  ['Gemas',C.gem.n,'#ff8a9a'],
  ['Pociones malditas / venenos',C.gem.pm+' / '+C.gem.ve],
  ['Héroe jefe',C.gem.jefe?'conseguido':'pendiente'],['Jefe escudero',C.gem.jefeE?'conseguido':'pendiente'],['Super lancero',C.gem.jefeL?'conseguido':'pendiente'],['Super arquero',C.gem.jefeA?'conseguido':'pendiente']];
 if(DG.activo())r.splice(13,0,['CONQUISTA'],['Héroes vivos',hs.filter(h=>!h.muerto).length+cola],['Puertas rotas',C.puertas.filter(p=>p.hp<=0).length+' / '+C.puertas.length]);
 return r;};
// pestañas: TÚ (tú + daño) · MAZMORRA (oro, mazmorra, conquista) · GEMAS. Arriba, 4 fichas con lo más importante.
ST.grupos=[['TÚ','DAÑO'],['ORO','MAZMORRA','CONQUISTA'],['GEMAS ROJAS']];
ST.dibujar=function(g,t){const E=C.estado;g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:578},'DATOS','Todo lo que influye en tu partida');
 const ficha=(x,y,tit,val,sub,col,ic,fn)=>{const b={x,y,w:152,h:56};MN.tarjeta(g,b);ic(x+20,y+28);fx(g,tit,x+38,y+17,'#d8c9a8',8.5,'left','rgba(20,8,2,.8)',FT2);fx(g,val,x+38,y+37,col,15,'left','rgba(20,8,2,.9)',FT2);if(sub)fx(g,sub,x+38,y+49,'#ffe9b8',7.5,'left','rgba(20,8,2,.8)');if(fn)fn(b);};
 ficha(24,86,'VIDA',Math.max(0,Math.round(dr.vida))+'/'+Math.round(dr.vidaMax),'',' #9fe09a'.trim(),(x,y)=>MN.corazon(g,x,y,1.4,'#e8433a'),b=>UI.barra(g,b.x+38,b.y+44,b.w-48,5,dr.vida/dr.vidaMax,'#7fe07a','#1a120a'));
 ficha(184,86,'DAÑO','x'+(dr.mult||1).toFixed(2),'multiplicador total','#ffd35c',(x,y)=>{g.strokeStyle='#ffd8c8';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(x-6,y+8);g.lineTo(x+6,y-8);g.stroke();g.strokeStyle='#ff9a7a';g.lineWidth=2.4;g.beginPath();g.moveTo(x-5,y-1);g.lineTo(x+2,y+5);g.stroke();});
 ficha(24,148,'ORO',MN.num(E.oro),'+'+C.premioOro()+' por héroe','#ffe27a',(x,y)=>D.moneda(g,x,y,1.8));
 ficha(184,148,'OLEADA',String(E.oleada),'récord '+Math.max(E.oleada,C.gem.maxOla||0),'#8fd0ff',(x,y)=>D.craneo(g,x,y,9));
 pestanas(g,['TÚ','MAZMORRA','GEMAS'],ST.tab,214);
 // filas agrupadas en tarjetas oscuras
 const quiero=ST.grupos[ST.tab],G=[];let cur=null;for(const f of ST.filas()){if(f.length===1){cur={n:f[0],L:[]};if(quiero.includes(f[0]))G.push(cur);continue;}if(cur)cur.L.push(f);}
 const tot=G.reduce((a,q)=>a+q.L.length,0),rh=tot*15+G.length*30>360?13:15;let y=250;
 for(const q of G){const h=24+q.L.length*rh+4;if(y+h>612)break;const b={x:20,y,w:320,h};MN.tarjeta(g,b);fx(g,q.n,b.x+12,b.y+17,'#ffe27a',10,'left','rgba(20,8,2,.9)',FT2);
  q.L.forEach((f,k)=>{const yy=b.y+33+k*rh,sub=f[0].startsWith('  ');if(k%2===0){g.fillStyle='rgba(255,255,255,.04)';g.fillRect(b.x+6,yy-rh+3,b.w-12,rh);}
   fx(g,f[0].trim(),b.x+(sub?24:12),yy,sub?'#bfae8c':'#f0dfb8',sub?8.5:9.5,'left','rgba(20,8,2,.8)');fx(g,String(f[1]),b.x+b.w-12,yy,f[2]||'#fff',9.5,'right','rgba(20,8,2,.9)');});
  y+=h+8;}
 UI.ayuda(g,0,[['Más daño','esbirros en tu sala (+10% cada uno) y presos lanceros o jefes.'],['Más oro','presos soldado, más salas y el gato negro.'],['Cuidado','desde la oleada '+(C.eco.sinRobo+1)+' los héroes intentan robar tu oro.'],['Gemas rojas','se ganan en la CONQUISTA: pociones, mascotas y ascender.']],'CONSEJOS');
 botonX(g,ST.bCerrar);};
// los colores claros de las filas (pensados para fondo oscuro) se oscurecen para leerse sobre el pergamino
ST.oscuro=c=>({'#7dff8a':'#2f8a3a','#ffd35c':'#a8740d','#ff9a7a':'#b0442c','#8fd0ff':'#2f6a8a','#ffe27a':'#8a6a10','#7fd8c8':'#2a7a6a','#ff8a7a':'#a0352c','#ff8a9a':'#b02a44'})[c]||'#2a1a05';

// ===== RITUAL DE ALMAS: oficiantes, producción de almas y OPCIONES/MEJORAS del ritual (la sala se coloca desde el panel SALAS). =====
const RI={abierto:false,pag:0,_g:0,bCerrar:{x:110,y:582,w:140,h:32},bSalas:{x:60,y:330,w:240,h:44}};
RI.pick=null;RI.pg2=0;RI.abrir=()=>{RI.abierto=true;RI.pag=0;RI.conf=null;RI.pick=null;};RI.cerrar=()=>{RI.abierto=false;C.guardar();};
RI.slot=i=>({x:24+i*104,y:236,w:96,h:78});
RI.ritmo=()=>{const q=C.estado.rit;return q&&q.sk.length?q.sk.reduce((a,o)=>a+C.alma.velM(q.n)/(C.alma.base*(1-C.alma.nivTiempo*(Math.max(1,o.nv||1)-1)-C.alma.ascTiempo*(o.as|0))),0):0;}; // almas por segundo
// Progreso sin conexión: al abrir el juego suma las almas del tiempo transcurrido desde el último guardado (tope 24 h)
RI.offline=function(){const E=C.estado,q=E.rit;if(C.modo!=='normal'||!q||!E.ts)return;const s=Math.min(Math.max(0,(Date.now()-E.ts)/1000),86400),v=RI.ritmo();if(s<2||!v)return;let tot=q.p+v*s,n=Math.floor(tot),a=0,sp=0;q.p=tot-n;for(let i=0;i<n;i++){let k=1+(q.ex|0);if(Math.random()<C.supProb(q)){k*=2;sp++;}a+=k;}if(a){E.alm+=a;RI.off={a,s,sp};}C.guardar();};
addEventListener('visibilitychange',()=>{if(document.hidden)C.guardar();else{RI.off=null;RI.offline();RI._u=0;if(RI.off){const m=Math.floor(RI.off.s/60);aviso={txt:'Mientras no estabas: +'+RI.off.a+' almas ('+(m>=60?Math.floor(m/60)+' h '+m%60+' min':m<1?'unos segundos':m+' min')+')',t:3.5};}}});
RI.sup=0;RI.supMax=5; // segundos que dura la animación del SUPER RITUAL
RI.tick=function(dt){const E=C.estado,q=E.rit;dt=Math.min(Math.max(dt,0),5);if(RI.sup>0)RI.sup=Math.max(0,RI.sup-dt);if(!q||DG.activo())return;const v=RI.ritmo();if(!v)return;q.p+=v*dt;RI._g+=dt;
 if(q.p>=1){q.p-=1;let n=1+(q.ex|0);const sup=Math.random()<C.supProb(q);if(sup){n*=2;RI.sup=RI.supMax;}E.alm+=n;C.guardar();RI._g=0;aviso={txt:sup?'¡SUPER RITUAL! +'+n+' almas':'+'+n+(n>1?' almas':' alma'),t:sup?2.6:1.4};}else if(RI._g>20){RI._g=0;C.guardar();}};
// Opciones/mejoras del ritual: lista abierta (agrega aquí más cuando salgan; el panel las pagina solo).
RI.opciones=function(){const q=C.estado.rit,M=C.alma.ritual.mejora,V=C.alma.ritual.vel,SU=C.alma.sup,EX=C.alma.ex;if(!q)return[];const su=q.sup|0,ex=q.ex|0;
 return[
 {id:'vel',key:'vel'+q.n,n:'Velocidad de almas',d:'Sin límite: +5% por nivel',nivel:q.n,max:0,efecto:'x'+C.alma.velM(q.n).toFixed(2)+' → x'+C.alma.velM(q.n+1).toFixed(2),costo:{oro:C.alma.ritual.velOro(q.n),alm:C.alma.ritual.velAlm(q.n)},compra:()=>RI.mejorar()},
 {id:'sup',key:'sup'+su,n:'Super ritual',d:su?'Chance de dar x2 almas (invocación roja)':'Desbloquea: a veces da x2 almas',rojo:1,nivel:su,max:SU.max,efecto:su>=SU.max?(C.supProb(q)*100).toFixed(1)+'% (máximo)':su?(C.supProb(q)*100).toFixed(1)+'% → '+((C.supProb(q)+SU.paso)*100).toFixed(1)+'%':'abre con 1.0%',costo:su>=SU.max?null:SU.costo(su),compra:()=>RI.comprar('sup')},
 {id:'ex',key:'ex'+ex,n:'Alma extra',d:'+1 alma cada vez que el ritual produce',nivel:ex,max:EX.length,efecto:ex>=EX.length?'+'+ex+' (máximo)':'+'+ex+' → +'+(ex+1),costo:ex>=EX.length?null:EX[ex],compra:()=>RI.comprar('ex')}];};
RI.VIS=4;RI.card=i=>({x:24,y:340+i*60,w:312,h:56});RI.bBuy=i=>{const c=RI.card(i);return{x:c.x+c.w-104,y:c.y+10,w:96,h:38};};
RI.paga=function(c,k){const E=C.estado;if(E.oro<c.oro){aviso={txt:'Te falta oro: '+(c.oro-E.oro),t:1.8};return false;}if(E.alm<c.alm){aviso={txt:'Te faltan almas: '+(c.alm-E.alm),t:1.8};return false;}
 if(!conf2(k,'Toca otra vez para comprar'))return false;E.oro-=c.oro;E.alm-=c.alm;return true;};
RI.mejorar=function(){const q=C.estado.rit,R=C.alma.ritual;if(!q)return;if(!RI.paga({oro:R.velOro(q.n),alm:R.velAlm(q.n)},'vel'+q.n))return;q.n++;C.guardar();S.sala();aviso={txt:'¡Ritual mejorado! Nivel '+(q.n+1),t:2.2};};
RI.comprar=function(id){const q=C.estado.rit;if(!q)return;
 if(id==='sup'){const su=q.sup|0,SU=C.alma.sup;if(su>=SU.max)return;if(!RI.paga(SU.costo(su),'sup'+su))return;q.sup=su+1;C.guardar();S.sala();RI.sup=RI.supMax;aviso={txt:su?'Super ritual: '+(C.supProb(q)*100).toFixed(1)+'%':'¡SUPER RITUAL desbloqueado! 1.0%',t:2.4};}
 else if(id==='ex'){const ex=q.ex|0,EX=C.alma.ex;if(ex>=EX.length)return;if(!RI.paga(EX[ex],'ex'+ex))return;q.ex=ex+1;C.guardar();S.sala();aviso={txt:'¡Alma extra! +'+q.ex+' por ciclo',t:2.4};}};
RI.tocar=function(x,y){const p={x,y},E=C.estado,q=E.rit;
 if(RI.pick&&q){RI.tocarPick(p);return;}
 if(dentro(p,RI.bCerrar)||x<10||x>350||y<30||y>630){RI.cerrar();return;}
 if(!q){if(dentro(p,RI.bSalas)){RI.cerrar();CA.solo=true;CA.abrir(0);}return;}
 for(let i=0;i<C.alma.max;i++)if(dentro(p,RI.slot(i))){RI.pick={i};RI.pg2=0;return;} // elegir/cambiar oficiante sin salir del panel
 const O=RI.opciones();
 if(O.length>RI.VIS){if(dentro(p,{x:296,y:318,w:40,h:20})&&RI.pag>0){RI.pag--;return;}if(dentro(p,{x:252,y:318,w:40,h:20})&&(RI.pag+1)*RI.VIS<O.length){RI.pag++;return;}}
 for(let i=0;i<RI.VIS;i++){const o=O[RI.pag*RI.VIS+i];if(o&&dentro(p,RI.bBuy(i))){o.compra();return;}}};
// ----- selector de oficiante (dentro del panel del ritual) -----
RI.cands=()=>SK.todos().filter(it=>it.loc!=='ri'&&!C.esJ(SK.rec(it).t)).sort(SK.orden);
RI.bDev={x:24,y:518,w:312,h:40};
RI.asigna=function(it){const E=C.estado,q=E.rit,i=RI.pick.i,hay=i<q.sk.length;
 if(hay&&it.loc==='es'&&E.sk.length>=C.alma.almacen){aviso={txt:'El ALMACÉN está lleno: no cabe el oficiante actual',t:2};return;}
 const rec=it.loc==='sk'?E.sk.splice(it.i,1)[0]:C.esbQuita(it.i);if(it.loc==='es')esbirrosNuevos();
 if(hay){E.sk.push(q.sk[i]);q.sk[i]=rec;}else q.sk.push(rec);
 RI.pick=null;C.guardar();aviso={txt:'Oficiante cambiado · tiempo por alma '+RI.mmssd(1/RI.ritmo()),t:2.2};};
RI.tocarPick=function(p){const E=C.estado,q=E.rit,L=RI.cands(),i=RI.pick.i;
 if(dentro(p,RI.bCerrar)||p.x<10||p.x>350||p.y<30||p.y>630){RI.pick=null;return;}
 if(i<q.sk.length&&dentro(p,RI.bDev)){if(!conf2('rdev','Toca otra vez para devolverlo al ALMACÉN'))return;if(E.sk.length>=C.alma.almacen){aviso={txt:'El ALMACÉN está lleno',t:1.8};return;}E.sk.push(q.sk.splice(i,1)[0]);RI.pick=null;C.guardar();aviso={txt:'Oficiante devuelto al ALMACÉN',t:1.6};return;}
 if(L.length>SK.VIS){if(dentro(p,SK.pgB(-1))&&RI.pg2>0){RI.pg2--;return;}if(dentro(p,SK.pgB(1))&&(RI.pg2+1)*SK.VIS<L.length){RI.pg2++;return;}}
 for(let k=0;k<SK.VIS;k++){const it=L[RI.pg2*SK.VIS+k];if(it&&dentro(p,SK.card(k))){RI.asigna(it);return;}}};
RI.dibujarPick=function(g,t){const E=C.estado,q=E.rit,L=RI.cands(),i=RI.pick.i,cur=q.sk[i];g.fillStyle='rgba(10,8,14,.9)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'ELEGIR OFICIANTE','Puesto '+(i+1)+' de '+C.alma.max+' · tiempo por alma '+(RI.ritmo()?RI.mmssd(1/RI.ritmo()):'—'));
 fx(g,'Los de mayor nivel van primero. P = peleando · lo que elijas sale de ahí',24,108,'#6a4a2a',9,'left','rgba(255,240,200,0)');
 if(!L.length)fx(g,'No tienes esqueletos para asignar',180,200,'#8a7a5a',12,'center','rgba(255,240,200,0)');
 for(let k=0;k<SK.VIS;k++){const it=L[RI.pg2*SK.VIS+k],c=SK.card(k);if(!it){g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.fillStyle='rgba(60,45,30,.10)';g.fill();continue;}
  const r=SK.rec(it);g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.fillStyle='#3a3441';g.fill();g.save();g.clip();const lg=g.createRadialGradient(c.x+c.w/2,c.y+30,2,c.x+c.w/2,c.y+30,40);lg.addColorStop(0,'rgba(120,240,220,.25)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(c.x,c.y,c.w,c.h);
  g.translate(c.x+c.w/2-2,c.y+c.h/2+6);g.scale(1.15,1.15);D.esqHuesos(g,{vivo:true,a:-1.95+Math.sin(t*2.4+k)*.2,ropa:r.t==='lanza'||r.t==='arquero'||r.t==='mago'?1:0,mag:r.t==='mago'});g.restore();
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.strokeStyle='#241309';g.lineWidth=1.8;g.stroke();fx(g,'Nv'+r.nv,c.x+c.w-4,c.y+c.h-5,'#fff',10,'right');
  for(let a=0;a<r.as;a++){g.fillStyle='#ffd35c';g.beginPath();g.arc(c.x+8+a*7,c.y+8,2.8,0,7);g.fill();g.strokeStyle='#8f640c';g.lineWidth=1;g.stroke();}
  if(it.loc==='es'){g.beginPath();g.roundRect(c.x+3,c.y+c.h-16,15,13,5);g.fillStyle='#2f9a3a';g.fill();fx(g,'P',c.x+10.5,c.y+c.h-6,'#fff',9,'center','rgba(0,0,0,0)');}}
 if(L.length>SK.VIS){const pg=Math.ceil(L.length/SK.VIS);fx(g,'Pág. '+(RI.pg2+1)+'/'+pg,246,317,'#4a2c14',10,'right','rgba(255,240,200,0)');for(const[d,ch,on]of[[-1,'▲',RI.pg2>0],[1,'▼',(RI.pg2+1)*SK.VIS<L.length]]){const b=SK.pgB(d);g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,6);g.fillStyle=on?'#d9a21b':'#b4ac98';g.fill();fx(g,ch,b.x+20,b.y+15,'#2a1a05',10,'center','rgba(255,240,200,0)');}}
 // oficiante actual
 g.beginPath();g.roundRect(20,334,320,176,12);g.fillStyle='rgba(60,45,30,.22)';g.fill();
 if(cur){const r=SK.rec({loc:'ri',i}),pb={x:28,y:342,w:92,h:92};piedra(g,pb,10);g.save();g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,10);g.clip();g.translate(pb.x+46,pb.y+56);g.scale(2.2,2.2);D.esqHuesos(g,{vivo:true,a:-1.95+Math.sin(t*2.4)*.2,ropa:r.t==='lanza'||r.t==='arquero'||r.t==='mago'?1:0,mag:r.t==='mago'});g.restore();g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,10);g.strokeStyle='#b58aff';g.lineWidth=2.2;g.stroke();
  fx(g,'OFICIANTE ACTUAL',130,362,'#6a4a2a',10,'left','rgba(255,240,200,0)');fx(g,SK.nombre(r.t),130,384,'#4a2c14',15,'left','rgba(255,240,200,0)',FT2);
  fx(g,'Nivel '+r.nv+'   Ascensión '+r.as,130,408,'#4a2c14',11,'left','rgba(255,240,200,0)');
  const rt=C.alma.velM(q.n)/(C.alma.base*(1-C.alma.nivTiempo*(r.nv-1)-C.alma.ascTiempo*r.as));fx(g,'1 alma cada '+RI.mmssd(1/rt)+' (él solo)',130,428,'#2f7a6a',10,'left','rgba(255,240,200,0)');
  fx(g,'Elige otro arriba para cambiarlo',180,490,'#6a4a2a',10,'center','rgba(255,240,200,0)');}
 else{fx(g,'PUESTO LIBRE',180,400,'#8a7a5a',14,'center','rgba(255,240,200,0)');fx(g,'Elige un esqueleto arriba para asignarlo',180,424,'#8a7a5a',10,'center','rgba(255,240,200,0)');}
 if(cur)btn(g,RI.bDev,{txt:'DEVOLVER AL ALMACÉN',on:true,conf:confOn('rdev'),col:['#c9bb90','#8a7a4a','#4a3a1a']});
 botonX(g,RI.bCerrar);avisoPanel(g,566);};
RI.mmssd=s=>{const m=Math.floor(s/60),r=s-m*60;return m+':'+(r<10?'0':'')+r.toFixed(2);}; // con 2 decimales (para notar mejoras pequeñas)
RI.mmss=s=>{s=Math.round(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
// Vista previa viva del ritual dentro del panel (versión pequeña del círculo, oficiantes y orbe).
RI.vista=function(g,t,x,y,w,h){const q=C.estado.rit,on=q.sk.length>0,cx=x+w/2,cy=y+h-34,rx=120,ry=26;
 g.save();g.beginPath();g.roundRect(x,y,w,h,12);g.clip();let gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#232a25');gr.addColorStop(1,'#1a1f1b');g.fillStyle=gr;g.fillRect(x,y,w,h);
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.4;for(let r=0;r<4;r++){g.beginPath();g.moveTo(x,y+r*28+8);g.lineTo(x+w,y+r*28+8);g.stroke();for(let c=0;c<8;c++){const bx=x+((c*42+(r%2)*21)%w);g.beginPath();g.moveTo(bx,y+r*28+8);g.lineTo(bx,y+r*28+36);g.stroke();}}
 g.save();g.globalCompositeOperation='lighter';let lg=g.createRadialGradient(cx,cy,4,cx,cy,rx);lg.addColorStop(0,'rgba(90,230,210,'+(on?.28:.1)+')');lg.addColorStop(1,'rgba(90,230,210,0)');g.fillStyle=lg;g.fillRect(x,y,w,h);g.restore();
 elip(g,cx,cy+3,rx+6,ry+5,'#3a4038','#161a14',2);elip(g,cx,cy,rx,ry,'#262b26','#161a14',1.4);
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let k=0;k<30;k++){const a=k/30*Math.PI*2+t*.15,px=cx+Math.cos(a)*(rx-8),py=cy+Math.sin(a)*(ry-4),b=.3+.5*(on?1:.3)*(.5+.5*Math.sin(t*2+k));g.strokeStyle='rgba(127,231,214,'+b+')';g.lineWidth=1.4;g.beginPath();g.moveTo(px-Math.sin(a)*2.4,py+Math.cos(a)*1.2);g.lineTo(px+Math.sin(a)*2.4,py-Math.cos(a)*1.2);g.stroke();}g.restore();
 const P=[0,1,2].map(k=>({x:cx+(k-1)*92,y:cy+(k===1?10:-2)}));
 for(const k of[0,2,1]){const p=P[k],s=q.sk[k];elip(g,p.x,p.y+3,13,5.5,'#3a3f3a','#1d221a',1.2);elip(g,p.x,p.y,12,5,'#69725f','#1d221a',1.2);
  if(s){g.save();g.translate(p.x,p.y-12);g.scale((p.x<cx?1:p.x>cx?-1:1)*1.05,1.05);D.esqHuesos(g,{vivo:true,a:-1.95+Math.sin(t*2.4+k)*.22,ropa:s.t==='lanza'||s.t==='arquero'||s.t==='mago'?1:0,mag:s.t==='mago'});g.restore();}}
 // orbe de almas arriba (progreso) con almas que suben
 const ox=cx,oy=y+30,pr=q.p||0;g.save();g.beginPath();g.arc(ox,oy,17,0,7);g.fillStyle='#13201f';g.fill();g.clip();g.fillStyle='#7fe7d6';const lh=34*Math.min(1,.06+pr*.94);g.fillRect(ox-17,oy+17-lh+Math.sin(t*3),34,lh+2);g.restore();
 g.beginPath();g.arc(ox,oy,17,0,7);g.strokeStyle='#c9a227';g.lineWidth=3;g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.beginPath();g.arc(ox,oy,12,Math.PI*1.1,Math.PI*1.45);g.stroke();
 if(on)for(let k=0;k<q.sk.length;k++){const ph=(t*.3+k/3)%1,sx=P[k].x,sy=P[k].y-26;D.alma(g,sx+(ox-sx)*ph+Math.sin(ph*9+k)*4,sy+(oy+14-sy)*ph,.62-.3*ph,t);}
 if(q.sup>0||RI.sup>0){const sm=RI.supMax||5,kk=RI.sup>0?Math.min(1,RI.sup,(sm-RI.sup)*2.5+.01):0;D.superRitual(g,cx,cy,rx,ry,ox,oy,t,kk,Math.min(1,1-RI.sup/sm),.8);}
 g.restore();g.beginPath();g.roundRect(x,y,w,h,12);g.strokeStyle='#241309';g.lineWidth=2.4;g.stroke();};
RI.dibujar=function(g,t){const E=C.estado,q=E.rit;g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'RITUAL DE ALMAS',q?'Nivel '+(q.n+1)+' · almas: '+E.alm:'Aún no lo has construido');
 if(!q){const v={x:24,y:84,w:312,h:150};MN.tarjeta(g,v,['#3b2a66','#1d1530','#b58aff']);g.save();g.beginPath();g.roundRect(v.x,v.y,v.w,v.h,12);g.clip();
   const lg=g.createRadialGradient(180,v.y+80,4,180,v.y+80,120);lg.addColorStop(0,'rgba(127,231,214,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(v.x,v.y,v.w,v.h);
   g.strokeStyle='rgba(127,231,214,.5)';g.lineWidth=2;g.beginPath();g.ellipse(180,v.y+112,70,16,0,0,7);g.stroke();for(let i=0;i<3;i++){const an=t*.8+i*2.09;D.alma(g,180+Math.cos(an)*54,v.y+60+Math.sin(an*1.3)*10,.7,t+i);}D.alma(g,180,v.y+70,1.5,t);g.restore();
  fx(g,'Aún no tienes el ritual',180,262,'#4a2c14',14,'center','rgba(255,240,200,0)',FT2);
  [['Oficiantes','hasta 3 esqueletos invocan almas, poco a poco.'],['Almas','suben de nivel y ascienden a tus esqueletos.'],['Ojo','los oficiantes no pelean. Los jefes no entran.']].forEach((r,i)=>{const b={x:24,y:276+i*38,w:312,h:32};UI.caja(g,b,'clara',9);D.alma(g,b.x+16,b.y+16,.45,t);fx(g,r[0],b.x+32,b.y+20,'#4a2c14',10,'left','rgba(255,240,200,0)',FT2);fx(g,r[1],b.x+108,b.y+20,'#6a4a2a',9,'left','rgba(255,240,200,0)');});
  RI.bSalas.y=404;btn(g,RI.bSalas,{txt:'CONSTRUIR EN SALAS',sub:'cuesta '+MN.num(C.alma.ritual.costo)+' de oro',on:C.estado.oro>=C.alma.ritual.costo,col:['#9a62e0','#5a2a98','#2a1050']});
  botonX(g,RI.bCerrar);avisoPanel(g,572);return;}
 RI.vista(g,t,24,80,312,94);
 // almas y ritmo
 D.alma(g,42,196,1,t);g.textAlign='left';g.fillStyle='#2a1a05';g.font='22px '+FT;g.fillText(E.alm,60,205);g.font='9px '+FT;g.fillStyle='#6a4a2a';g.fillText('ALMAS',60,189);
 const v=RI.ritmo();g.textAlign='right';g.font='11px '+FT;g.fillStyle='#4a2c14';g.fillText(v?'Próxima en '+RI.mmssd((1-q.p)/v)+'  ·  '+(1+(q.ex|0))+' cada '+RI.mmssd(1/v):'Sin oficiantes: no produce',334,193);
 g.beginPath();g.roundRect(116,200,218,10,5);g.fillStyle='#3a3441';g.fill();if(q.p>0){g.beginPath();g.roundRect(117,201,Math.max(6,216*q.p),8,4);g.fillStyle='#7fe7d6';g.fill();}g.strokeStyle='#241309';g.lineWidth=1.4;g.beginPath();g.roundRect(116,200,218,10,5);g.stroke();
 // oficiantes
 g.textAlign='left';g.fillStyle='#6a4a2a';g.font='10px '+FT;g.fillText('OFICIANTES  '+q.sk.length+'/'+C.alma.max+'   (toca uno para cambiarlo)',26,228);
 for(let i=0;i<C.alma.max;i++){const b=RI.slot(i),s=q.sk[i];g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle=s?'#2b2438':'rgba(60,45,30,.18)';g.fill();
  if(!s){g.setLineDash([5,4]);g.strokeStyle='#8a7a5a';g.lineWidth=1.6;g.stroke();g.setLineDash([]);g.fillStyle='#8a7a5a';g.font='9px '+FT;g.textAlign='center';g.fillText('vacío',b.x+b.w/2,b.y+b.h/2-2);g.font='8.5px '+FT;g.fillText('toca para asignar',b.x+b.w/2,b.y+b.h/2+10);continue;}
  g.save();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.clip();const lg=g.createRadialGradient(b.x+b.w/2,b.y+50,2,b.x+b.w/2,b.y+50,60);lg.addColorStop(0,'rgba(120,240,220,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(b.x,b.y,b.w,b.h);
  g.translate(b.x+b.w/2,b.y+b.h/2+6+Math.sin(t*2+i)*1);g.scale(1.7,1.7);D.esqHuesos(g,{vivo:true,a:-1.95+Math.sin(t*2.4+i)*.22,ropa:s.t==='lanza'||s.t==='arquero'||s.t==='mago'?1:0,mag:s.t==='mago'});g.restore();
  D.alma(g,b.x+b.w-14,b.y+16+Math.sin(t*3+i)*2,.55,t);
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.strokeStyle='#b58aff';g.lineWidth=2;g.stroke();g.textAlign='left';g.fillStyle='#e2d0ff';g.font='10px '+FT;g.fillText('Nv '+s.nv,b.x+6,b.y+b.h-6);
  if(RI.conf&&RI.conf.i===i&&performance.now()-RI.conf.t<3000){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle='rgba(120,20,20,.78)';g.fill();g.strokeStyle='#ff8a7a';g.lineWidth=2.4;g.stroke();g.textAlign='center';g.fillStyle='#fff';g.font='11px '+FT;g.fillText('¿Devolver?',b.x+b.w/2,b.y+b.h/2-4);g.font='9.5px '+FT;g.fillText('toca otra vez',b.x+b.w/2,b.y+b.h/2+11);}}
 // opciones / mejoras del ritual (espacio para más: se paginan de 4 en 4)
 const O=RI.opciones();g.textAlign='left';g.fillStyle='#6a4a2a';g.font='10px '+FT;g.fillText('OPCIONES DEL RITUAL',26,332);
 if(O.length>RI.VIS){const pg=Math.ceil(O.length/RI.VIS);g.textAlign='right';g.fillStyle='#4a2c14';g.fillText((RI.pag+1)+'/'+pg,246,332);for(const[bx,ch,on]of[[252,'▼',(RI.pag+1)*RI.VIS<O.length],[296,'▲',RI.pag>0]]){g.beginPath();g.roundRect(bx,318,40,20,6);g.fillStyle=on?'#d9a21b':'#b4ac98';g.fill();g.fillStyle='#2a1a05';g.textAlign='center';g.fillText(ch,bx+20,332);}}
 for(let i=0;i<RI.VIS;i++){const o=O[RI.pag*RI.VIS+i],c=RI.card(i);
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,10);
  if(!o){g.fillStyle='rgba(60,45,30,.12)';g.fill();g.setLineDash([5,4]);g.strokeStyle='#8a7a5a';g.lineWidth=1.4;g.stroke();g.setLineDash([]);g.textAlign='center';g.fillStyle='#9a8a6a';g.font='10px '+FT;g.fillText('Espacio para futuras opciones del ritual',c.x+c.w/2,c.y+c.h/2+3);continue;}
  const mx=o.costo===null,ok=!mx&&E.oro>=o.costo.oro&&E.alm>=o.costo.alm,R=!!o.rojo;
  const gr=g.createLinearGradient(0,c.y,0,c.y+c.h);gr.addColorStop(0,R?'#5a2020':'#6a4326');gr.addColorStop(1,R?'#3a1212':'#3f2614');g.fillStyle=gr;g.fill();g.strokeStyle=R?'#ff6a58':'#241309';g.lineWidth=R?2.4:1.8;g.stroke();
  fx(g,o.n,c.x+10,c.y+17,R?'#ffd8d0':'#fff',13,'left','rgba(20,8,2,.85)',FT2);fx(g,o.d,c.x+10,c.y+30,R?'#e8a89a':'#f0dfb8',8.5,'left','rgba(20,8,2,.7)');
  if(!o.max){fx(g,'Nivel '+(o.nivel+1)+' · '+o.efecto,c.x+14,c.y+46,'#ffe27a',10,'left','rgba(20,8,2,.85)');}else{const sp=Math.min(13,110/(o.max+1));for(let k=0;k<o.max;k++){g.beginPath();g.arc(c.x+14+k*sp,c.y+43,Math.min(4,sp*.38),0,7);g.fillStyle=k<o.nivel?(R?'#ff5a48':'#7a4ac0'):(R?'#6a3030':'#cdbf98');g.fill();g.strokeStyle=R?'#2a0808':'#4a2c14';g.lineWidth=1;g.stroke();}
  fx(g,o.efecto,c.x+14+(o.max+1)*sp+6,c.y+46,R?'#ffb8a8':'#ffe27a',10,'left','rgba(20,8,2,.85)');}
  const b=RI.bBuy(i);
  if(mx)btn(g,b,{txt:'MÁXIMO',on:false});
  else btn(g,b,{txt:o.id==='sup'&&!o.nivel?'DESBLOQUEAR':'MEJORAR',sub:' ',on:ok,conf:confOn(o.key),col:R?['#ff6a58','#a01c14','#4a0a08']:['#9a62e0','#5a2a98','#2a1050'],subf:(gg,x,y,w,h)=>{D.moneda(gg,x+10,y+h-9,.8);fx(gg,o.costo.oro>=1000000?(o.costo.oro/1000000).toFixed(1).replace('.0','')+'M':o.costo.oro>=1000?Math.round(o.costo.oro/1000)+'k':o.costo.oro,x+17,y+h-5,E.oro>=o.costo.oro?'#ffe27a':'#ffb0a0',9);D.alma(gg,x+w-34,y+h-11,.34,t);fx(gg,o.costo.alm,x+w-27,y+h-5,E.alm>=o.costo.alm?'#aef5e8':'#ffb0a0',9);}});}
 UI.ayuda(g,0,[['Oficiantes','hasta 3 esqueletos invocan almas aunque no juegues.'],['Cambiar','toca un puesto para elegir otro esqueleto o devolverlo al almacén.'],['Almas','sirven para subir de nivel y ascender (ALMACÉN).'],['Mejoras','más velocidad, super ritual (x2 a veces) y almas extra.'],['Ojo','los oficiantes no pelean ni dan bonos. Los jefes no entran.']]);
 if(RI.pick)RI.dibujarPick(g,t);else{botonX(g,RI.bCerrar);avisoPanel(g,572);}};

// ===== ALMACÉN DE ESQUELETOS: todos tus esqueletos (peleando, en el ritual o guardados). Aquí suben de nivel, ascienden, se ven sus stats y se usan las pociones. =====
const SK={abierto:false,sel:null,fil:0,pg:0,VIS:15,bCerrar:{x:110,y:580,w:140,h:32},bNiv:{x:24,y:486,w:312,h:40},bUso:{x:24,y:532,w:74,h:42},bRit:{x:103,y:532,w:74,h:42},bMal:{x:183,y:532,w:74,h:42},bSac:{x:262,y:532,w:74,h:42},bLock:{x:92,y:340,w:26,h:26}};
SK.abrir=()=>{SK.abierto=true;SK.sel=null;SK.pg=0;};SK.cerrar=()=>{SK.abierto=false;SK.sel=null;C.guardar();};
SK.todos=function(){const E=C.estado,L=[];for(let i=0;i<E.esb;i++)L.push({loc:'es',i});if(E.rit)E.rit.sk.forEach((q,i)=>L.push({loc:'ri',i}));E.sk.forEach((q,i)=>L.push({loc:'sk',i}));return L;};
SK.FIL=[null,'es','ri','sk'];
SK.orden=(a,b)=>{const x=SK.rec(a),y=SK.rec(b);return (C.lvMult(y.nv,y.as)-C.lvMult(x.nv,x.as))||(y.nv-x.nv);}; // más fuertes primero (nivel y ascensión)
SK.items=function(){const f=SK.FIL[SK.fil];return SK.todos().filter(it=>!f||it.loc===f).sort(SK.orden);};
SK.rec=function(it){const E=C.estado,n=r=>{if(r){r.as=r.as|0;r.nv=r.nv||1;}return r;};if(it.loc==='sk')return n(E.sk[it.i]);if(it.loc==='ri')return n(E.rit&&E.rit.sk[it.i]);const i=it.i;
 return{get t(){return E.tip[i]||'soldado';},get nv(){return E.niv[i]||1;},set nv(v){E.niv[i]=v;},get as(){return E.asc[i]||0;},set as(v){E.asc[i]=v;},get lk(){return !!E.lk[i];},set lk(v){E.lk[i]=!!v;}};};
SK.card=k=>({x:24+(k%5)*63,y:118+Math.floor(k/5)*60,w:58,h:56});
SK.pgB=d=>({x:d<0?252:296,y:302,w:40,h:20});
SK.igual=(a,b)=>!!a&&!!b&&a.loc===b.loc&&a.i===b.i;
SK.base=t=>t==='escudo'?C.esbirroE:t==='lanza'?C.esbirroL:t==='jefe'?C.esbirroJ:t==='jefeE'?C.esbirroJE:t==='jefeL'?C.esbirroJL:t==='jefeA'?C.esbirroJA:t==='mago'?C.esbirroM:t==='arquero'?C.esbirroA:C.esbirro;
SK.refresca=function(it){if(it.loc!=='es')return;const e=es[it.i],E=C.estado;if(!e)return;const f=e.vida/e.vidaMax;e.petM=1;e.lv=C.lvMult(E.niv[it.i]||1,E.asc[it.i]);e.vidaMax=Math.round(e.E.vida*e.lv);e.vida=Math.max(1,Math.round(e.vidaMax*f));};
SK.nivel=function(){const E=C.estado,it=SK.sel,r=it&&SK.rec(it);if(!r)return;const tope=C.tope(r.as);
 if(r.nv<tope){const c=C.alma.costoNivel(r.nv);if(E.alm<c){aviso={txt:'Te faltan almas: '+(c-E.alm),t:1.8};return;}E.alm-=c;r.nv++;SK.refresca(it);C.guardar();S.sala();aviso={txt:'¡Nivel '+r.nv+'!',t:1.6};return;}
 if(r.as>=C.alma.maxAsc){aviso={txt:'Ascensión máxima',t:1.6};return;}const a=C.alma.ascenso(r.as);
 if(E.alm<a.alm){aviso={txt:'Te faltan almas: '+(a.alm-E.alm),t:1.8};return;}if(C.gem.n<a.gem){aviso={txt:'Te faltan gemas rojas: '+(a.gem-C.gem.n),t:1.8};return;}
 if(!conf2('asc','Toca otra vez para ASCENDER (reinicia el nivel)'))return;
 E.alm-=a.alm;C.gem.n-=a.gem;C.guardarGem();r.nv=1;r.as++;SK.refresca(it);C.guardar();S.despierta();aviso={txt:'¡Ascendido! Nivel 1, tope '+C.tope(r.as),t:2.4};};
SK.uso=function(){const E=C.estado,it=SK.sel;if(!it)return;
 if(it.loc==='sk'){const o=CU.libre();if(E.esb>=C.cuerpo.esbirros||o===null){aviso={txt:'No hay lugar: máx 2 por sala y 1 que te siga',t:2};return;}C.esbAnade(E.sk.splice(it.i,1)[0],o);esbirrosNuevos();aviso={txt:'Esqueleto activado (ordénalo en SALAS > ESBIRROS)',t:2.2};}
 else{if(E.sk.length>=C.alma.almacen){aviso={txt:'El almacén está lleno',t:1.8};return;}E.sk.push(it.loc==='es'?C.esbQuita(it.i):E.rit.sk.splice(it.i,1)[0]);if(it.loc==='es')esbirrosNuevos();aviso={txt:'Guardado en el almacén',t:1.6};}
 SK.sel=null;C.guardar();};
SK.ritual=function(){const E=C.estado,it=SK.sel,q=E.rit;if(!it||it.loc==='ri')return;
 if(!q){aviso={txt:'Primero construye el RITUAL DE ALMAS',t:2};return;}if(q.sk.length>=C.alma.max){aviso={txt:'El ritual está lleno ('+C.alma.max+')',t:1.8};return;}
 const r=SK.rec(it);if(C.esJ(r.t)){aviso={txt:'Los jefes no entran al ritual',t:1.8};return;}
 q.sk.push(it.loc==='sk'?E.sk.splice(it.i,1)[0]:C.esbQuita(it.i));if(it.loc==='es')esbirrosNuevos();SK.sel=null;C.guardar();aviso={txt:'Esqueleto al ritual: no pelea ni da bonos',t:2};};
// Poción maldita: devuelve el esqueleto a la vida como PRESO (doble toque).
SK.maldita=function(){const E=C.estado,it=SK.sel;if(!it)return;if(SK.rec(it).lk){aviso={txt:'Está BLOQUEADO (candado): ábrelo primero',t:2};return;}if(C.gem.pm<1){aviso={txt:'No tienes pociones malditas (tienda de gemas)',t:2};return;}if(!CU.celdaLibre()){aviso={txt:'No hay celda libre en los calabozos',t:2};return;}
 if(!conf2('mal','Toca otra vez: el esqueleto vuelve a la vida… como preso'))return;
 const r=SK.rec(it),t=r.t||'soldado';C.gem.pm--;C.guardarGem();
 if(it.loc==='es'){C.esbQuita(it.i);esbirrosNuevos();}else if(it.loc==='sk')E.sk.splice(it.i,1);else E.rit.sk.splice(it.i,1);
 E.pris.push({t});SK.sel=null;C.guardar();S.reja();aviso={txt:'¡Vuelve a la vida… como preso!',t:2.4};};
// Candado: un esqueleto bloqueado no se puede sacrificar ni convertir en preso por accidente.
SK.candado=function(){const it=SK.sel;if(!it)return;const r=SK.rec(it);r.lk=!r.lk;C.guardar();aviso={txt:r.lk?'Bloqueado: no se puede sacrificar':'Desbloqueado',t:1.6};};
// Los 5 de nivel/poder más alto (cuenta los equipados y los guardados).
SK.top5=function(){return SK.todos().sort(SK.orden).slice(0,5);};
// Sacrificar: da 1 alma + 1 por cada nivel extra (Nv N = N almas). Si es top 5 o está equipado pregunta DOS veces y dice dónde está.
SK.sacrificar=function(){const E=C.estado,it=SK.sel;if(!it)return;const r=SK.rec(it);
 if(r.lk){aviso={txt:'Está BLOQUEADO (candado): ábrelo primero',t:2};return;}
 const n=r.nv,top=SK.top5().some(q=>SK.igual(q,it)),eq=it.loc!=='sk',id='sac'+it.loc+it.i,now=performance.now();
 if(top||eq){
  if(!(SK.sacS===id&&now-SK.sacT<3000)){
   const why=[top?'TOP 5 más fuertes':'',eq?SK.lugar(it)[0].toLowerCase():''].filter(Boolean).join(' + ');
   if(!conf2(id+'a','¡Cuidado! '+SK.nombre(r.t)+' Nv'+n+': '+why+' · toca otra vez'))return;SK.sacS=id;SK.sacT=now;}
  if(!conf2(id+'b','¿SEGURO? Sacrificar Nv'+n+' → +'+n+(n>1?' almas':' alma')+' · toca otra vez'))return;
 }else if(!conf2(id,'Sacrificar '+SK.nombre(r.t)+' Nv'+n+' → +'+n+(n>1?' almas':' alma')+'. Toca otra vez'))return;
 SK.sacS=null;
 if(it.loc==='es'){C.esbQuita(it.i);esbirrosNuevos();}else if(it.loc==='ri')E.rit.sk.splice(it.i,1);else E.sk.splice(it.i,1);
 E.alm+=n;SK.sel=null;C.guardar();S.despierta&&S.despierta();aviso={txt:'Sacrificado: +'+n+(n>1?' almas':' alma'),t:2.2};};
SK.tocar=function(x,y){const p={x,y},L=SK.items();
 if(dentro(p,SK.bCerrar)||x<10||x>350||y<30||y>630){SK.cerrar();return;}
 const tb=pestanasR(4,82);for(let i=0;i<4;i++)if(dentro(p,tb[i])){SK.fil=i;SK.pg=0;SK.sel=null;return;}
 if(SK.sel){if(dentro(p,SK.bNiv)){SK.nivel();return;}if(dentro(p,SK.bUso)){SK.uso();return;}if(dentro(p,SK.bRit)){SK.ritual();return;}if(dentro(p,SK.bMal)){SK.maldita();return;}if(dentro(p,SK.bSac)){SK.sacrificar();return;}if(dentro(p,SK.bLock)){SK.candado();return;}}
 if(L.length>SK.VIS){if(dentro(p,SK.pgB(-1))&&SK.pg>0){SK.pg--;return;}if(dentro(p,SK.pgB(1))&&(SK.pg+1)*SK.VIS<L.length){SK.pg++;return;}}
 for(let k=0;k<SK.VIS;k++){const it=L[SK.pg*SK.VIS+k];if(it&&dentro(p,SK.card(k))){SK.sel=SK.igual(SK.sel,it)?null:it;return;}}
 if(y<328)SK.sel=null;};
SK.nombre=t=>t==='escudo'?'Escudero':t==='lanza'?'Lancero':t==='arquero'?'Arquero':t==='jefe'?'Jefe':t==='jefeE'?'Jefe escudero':t==='jefeL'?'Super lancero':t==='jefeA'?'Super arquero':t==='mago'?'Mago':'Soldado';
SK.lugar=function(it){const E=C.estado;if(it.loc==='ri')return['EN EL RITUAL','#b58aff'];if(it.loc==='sk')return['EN EL ALMACÉN','#c9bb90'];const o=E.ord[it.i];return[o===-1?'SIGUE AL DRAGÓN':'PELEA EN SALA '+(o+1),'#7dff8a'];};
SK.dibujar=function(g,t){const E=C.estado,L=SK.items(),T0=SK.todos(),cn=f=>T0.filter(it=>it.loc===f).length;g.fillStyle='rgba(10,8,14,.86)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'ALMACÉN','Tus esqueletos: actívalos o mejóralos');
 pestanas(g,['TODOS '+T0.length,'PELEAN '+cn('es'),'RITUAL '+cn('ri'),'GUARD. '+cn('sk')],SK.fil,82);
 if(!L.length)UI.vacio(g,{x:24,y:150,w:312,h:60},SK.fil?'No hay esqueletos en esta pestaña':'Aún no tienes esqueletos','Recoge cuerpos de héroes: se vuelven esqueletos');
 for(let k=0;k<SK.VIS;k++){const it=L[SK.pg*SK.VIS+k],c=SK.card(k);if(!it){g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.fillStyle='rgba(60,45,30,.10)';g.fill();continue;}
  const r=SK.rec(it),sel=SK.igual(SK.sel,it);
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.fillStyle=it.loc==='ri'?'#2b2438':'#3a3441';g.fill();
  g.save();g.clip();const lg=g.createRadialGradient(c.x+c.w/2,c.y+30,2,c.x+c.w/2,c.y+30,40);lg.addColorStop(0,it.loc==='ri'?'rgba(120,240,220,.3)':'rgba(125,255,138,.2)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(c.x,c.y,c.w,c.h);
  g.translate(c.x+c.w/2-2,c.y+c.h/2+6+(sel?Math.sin(t*8)*-1:0));g.scale(1.15,1.15);D.esqHuesos(g,it.loc==='ri'?{vivo:true,a:-1.95,ropa:r.t==='lanza'||r.t==='arquero'||r.t==='mago'?1:0,mag:r.t==='mago'}:{vivo:true,a:-.35,lanza:(r.t==='lanza'||r.t==='jefeL'),jefe:C.esJ(r.t),arq:C.esA(r.t),mag:r.t==='mago',esc:r.t==='escudo'||r.t==='jefeE'});g.restore();
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.strokeStyle=sel?'#ffd35c':'#241309';g.lineWidth=sel?3.4:1.8;g.stroke();
  fx(g,'Nv'+r.nv,c.x+c.w-4,c.y+c.h-5,'#fff',10,'right');if(r.lk)candado(g,c.x+c.w-11,c.y+11,.8,'#ffd35c');
  for(let a=0;a<r.as;a++){g.fillStyle='#ffd35c';g.beginPath();g.arc(c.x+8+a*7,c.y+8,2.8,0,7);g.fill();g.strokeStyle='#8f640c';g.lineWidth=1;g.stroke();}
  if(it.loc!=='sk'){g.beginPath();g.roundRect(c.x+2,c.y+c.h-15,32,12,5);g.fillStyle=it.loc==='ri'?'#7a4ac0':'#2f9a3a';g.fill();fx(g,it.loc==='ri'?'RITUAL':'PELEA',c.x+18,c.y+c.h-6,'#fff',7,'center','rgba(0,0,0,.4)',FT2);}}
 if(L.length>SK.VIS){const pg=Math.ceil(L.length/SK.VIS);fx(g,'Pág. '+(SK.pg+1)+'/'+pg,246,317,'#4a2c14',10,'right','rgba(255,240,200,0)');for(const[d,ch,on]of[[-1,'▲',SK.pg>0],[1,'▼',(SK.pg+1)*SK.VIS<L.length]]){const q=SK.pgB(d);g.beginPath();g.roundRect(q.x,q.y,q.w,q.h,6);g.fillStyle=on?'#d9a21b':'#b4ac98';g.fill();fx(g,ch,q.x+20,q.y+15,'#2a1a05',10,'center','rgba(255,240,200,0)');}}
 {const ch=(x,txt,col)=>{g.beginPath();g.roundRect(x,306,38,13,5);g.fillStyle=col;g.fill();fx(g,txt,x+19,316,'#fff',7,'center','rgba(0,0,0,.4)',FT2);};ch(24,'PELEA','#2f9a3a');fx(g,'en la mazmorra',66,316,'#6a4a2a',8,'left','rgba(255,240,200,0)');ch(134,'RITUAL','#7a4ac0');fx(g,'da almas',176,316,'#6a4a2a',8,'left','rgba(255,240,200,0)');
  candado(g,232,312,.7,'#8f640c');fx(g,'protegido',240,316,'#6a4a2a',8,'left','rgba(255,240,200,0)');fx(g,E.sk.length+'/'+C.alma.almacen,336,316,E.sk.length>=C.alma.almacen?'#b03a2a':'#4a2c14',9,'right','rgba(255,240,200,0)',FT2);}
 // ficha del esqueleto elegido
 const it=SK.sel,r=it&&SK.rec(it);
 UI.ayuda(g,0,[['Activar','lo manda a pelear; luego elige su sala en ESBIRROS.'],['Subir nivel','gasta almas: más vida y daño.'],['Ascender','al llegar al tope: almas + gemas rojas, +10% fijo.'],['Al ritual','no pelea, pero produce almas.'],['Sacrificar','lo cambias por almas (Nv N = N almas).'],['Candado','lo protege de sacrificios y pociones por accidente.']]);
 if(!r){const b={x:20,y:332,w:320,h:150};MN.tarjeta(g,b);D.craneo(g,180,b.y+38,16);
  fx(g,'Toca un esqueleto',180,b.y+76,'#fff',14,'center','rgba(20,8,2,.9)',FT2);fx(g,'para ver su ficha y mejorarlo',180,b.y+94,'#ffe9b8',10,'center','rgba(20,8,2,.8)');
  const ch=(x,ic,txt,col)=>{g.beginPath();g.roundRect(x,b.y+108,140,30,15);g.fillStyle='rgba(0,0,0,.35)';g.fill();g.strokeStyle=col;g.lineWidth=1.5;g.stroke();ic(x+18,b.y+123);fx(g,txt,x+34,b.y+128,'#fff',11,'left','rgba(20,8,2,.9)',FT2);};
  ch(b.x+14,(x,y)=>D.alma(g,x,y-2,.5,t),E.alm+' almas','#7fe7d6');ch(b.x+166,(x,y)=>D.gema(g,x,y,null,1.2),C.gem.n+' gemas rojas','#ff8a9a');
  botonX(g,SK.bCerrar);avisoPanel(g,566);return;}
 const tope=C.tope(r.as),lleno=r.nv>=tope,asc=lleno?C.alma.ascenso(r.as):null,cn2=lleno?0:C.alma.costoNivel(r.nv),B=SK.base(r.t),m=C.lvMult(r.nv,r.as);
 // retrato
 MN.tarjeta(g,{x:20,y:330,w:320,h:150});const pb={x:28,y:338,w:92,h:92};piedra(g,pb,10);g.save();g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,10);g.clip();const lg=g.createRadialGradient(pb.x+46,pb.y+50,2,pb.x+46,pb.y+50,60);lg.addColorStop(0,it.loc==='ri'?'rgba(120,240,220,.4)':'rgba(125,255,138,.3)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(pb.x,pb.y,pb.w,pb.h);
 g.translate(pb.x+46,pb.y+56);g.scale(2.2,2.2);D.esqHuesos(g,it.loc==='ri'?{vivo:true,a:-1.95+Math.sin(t*2.4)*.2,ropa:r.t==='lanza'||r.t==='arquero'||r.t==='mago'?1:0,mag:r.t==='mago'}:{vivo:true,a:-.35+Math.sin(t*2)*.1,lanza:(r.t==='lanza'||r.t==='jefeL'),jefe:C.esJ(r.t),arq:C.esA(r.t),mag:r.t==='mago',esc:r.t==='escudo'||r.t==='jefeE'});g.restore();
 g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,10);g.strokeStyle='#241309';g.lineWidth=2.2;g.stroke();
 {const q=SK.bLock;g.beginPath();g.roundRect(q.x,q.y,q.w,q.h,7);g.fillStyle=r.lk?'#d9a21b':'rgba(20,14,24,.75)';g.fill();g.strokeStyle=r.lk?'#8f640c':'#5a4a6a';g.lineWidth=1.6;g.stroke();candado(g,q.x+q.w/2,q.y+q.h/2+1,1.1,r.lk?'#2a1a05':'#cfcad8',!r.lk);}
 const[lug,lc]=SK.lugar(it);fx(g,lug,74,pb.y+pb.h+16,lc,8.5,'center','rgba(20,8,2,.9)',FT2);
 // datos
 fx(g,SK.nombre(r.t),130,358,'#fff',15,'left','rgba(20,8,2,.9)',FT2);
 fx(g,'Nv '+r.nv+' / '+tope,332,358,lleno?'#ffd35c':'#ffe9b8',13,'right','rgba(20,8,2,.9)',FT2);
 // barra de nivel
 g.beginPath();g.roundRect(130,366,202,8,4);g.fillStyle='#1a120a';g.fill();g.beginPath();g.roundRect(130,366,Math.max(6,202*Math.min(1,r.nv/tope)),8,4);g.fillStyle=lleno?'#ffd35c':'#b58aff';g.fill();
 const fila=(i,lab,val,col)=>{const y=392+i*18;fx(g,lab,130,y,'#d8c9a8',9.5,'left','rgba(20,8,2,.8)');fx(g,val,332,y,col||'#fff',10.5,'right','rgba(20,8,2,.9)');};
 fila(0,'Vida',Math.round(B.vida*m)+'  (x'+m.toFixed(2)+')','#9fe09a');fila(1,'Daño',(Math.round(B.dano*m*10)/10)+'  (x'+m.toFixed(2)+')','#ffb09a');
 fila(2,'Ascensión',r.as+' / '+C.alma.maxAsc+(r.as?'  ●  +'+Math.round(r.as*C.alma.ascBono*100)+'%':''),'#ffd35c');fila(3,'Tope de nivel',tope+(r.as<C.alma.maxAsc?'  → '+C.tope(r.as+1)+' al ascender':''),'#ffe9b8');
 fx(g,lleno?'Llegó al tope: asciende para seguir subiendo':'Sube de nivel con almas: más vida y daño',180,470,'#d8c9a8',8.5,'center','rgba(20,8,2,.8)');
 // subir de nivel / ascender
 {const b=SK.bNiv,maxA=lleno&&r.as>=C.alma.maxAsc,ok=!maxA&&(lleno?(E.alm>=asc.alm&&C.gem.n>=asc.gem):E.alm>=cn2);
  btn(g,b,{txt:'',on:ok,conf:lleno&&confOn('asc'),col:lleno?['#f2a23a','#b0600c','#5a3006']:['#9a62e0','#5a2a98','#2a1050'],sub:' ',subf:(gg,x,y,w,h)=>{
   if(maxA){fx(gg,'ASCENSIÓN MÁXIMA',x+w/2,y+h/2+5,'#fff',12,'center');return;}
   if(lleno){fx(gg,'ASCENDER: +10% fijo, vuelve a Nv 1',x+10,y+16,'#fff',11);D.alma(gg,x+18,y+24,.4,t);fx(gg,asc.alm,x+28,y+34,E.alm>=asc.alm?'#aef5e8':'#ffb0a0',10);D.gema(gg,x+80,y+27,null,1.2);fx(gg,asc.gem+' gemas rojas',x+88,y+34,C.gem.n>=asc.gem?'#ffd8dc':'#ffb0a0',10);}
   else{fx(gg,'SUBIR A NIVEL '+(r.nv+1),x+10,y+25,'#fff',12);D.alma(gg,x+w-60,y+19,.5,t);fx(gg,cn2,x+w-48,y+26,E.alm>=cn2?'#aef5e8':'#ffb0a0',12);}}});}
 // fila de acciones
 btn(g,SK.bUso,{txt:it.loc==='sk'?'ACTIVAR':'GUARDAR',sub:it.loc==='sk'?'a pelear':'al almacén',col:['#5fd070','#2a7a36','#12401a']});
 {const ok=it.loc!=='ri'&&r.t!=='jefe'&&!!E.rit;btn(g,SK.bRit,{txt:it.loc==='ri'?'EN RITUAL':C.esJ(r.t)?'JEFE':'AL RITUAL',sub:it.loc==='ri'?'ya está':C.esJ(r.t)?'no entra':E.rit?'invocar almas':'sin ritual',on:ok&&it.loc!=='ri',col:['#9a62e0','#5a2a98','#2a1050']});}
 {const ok=C.gem.pm>0&&CU.celdaLibre();btn(g,SK.bMal,{txt:'MALDITA',sub:'x'+C.gem.pm+' → preso',on:ok,conf:confOn('mal'),col:['#b04ad0','#6a1a88','#34084a']});}
 {const n=r.nv,bl=!!r.lk;btn(g,SK.bSac,{txt:bl?'BLOQ.':'SACRIF.',sub:bl?'candado':'+'+n+(n>1?' almas':' alma'),on:!bl,conf:confOn('sac'+it.loc+it.i)||confOn('sac'+it.loc+it.i+'a')||confOn('sac'+it.loc+it.i+'b'),col:['#d05a4a','#8a2a20','#4a0e0a']});}
 botonX(g,SK.bCerrar);avisoPanel(g,566);};

