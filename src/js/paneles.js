// Paneles nuevos: marco de madera común, ESQUELETOS (ordenar esbirros por sala) y MOCHILA (guardar/colocar objetos de la tienda).
function marco(g,b,titulo,sub){let gr;const x=b.x,y=b.y,w=b.w,h=b.h;
 g.beginPath();g.roundRect(x,y,w,h,16);gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#7a4b2a');gr.addColorStop(1,'#4d2f18');g.fillStyle=gr;g.fill();g.strokeStyle='#241309';g.lineWidth=3;g.stroke();
 g.strokeStyle='rgba(255,220,150,.25)';g.lineWidth=1.5;g.beginPath();g.roundRect(x+3,y+3,w-6,h-6,14);g.stroke();
 g.beginPath();g.roundRect(x+8,y+30,w-16,h-38,10);gr=g.createLinearGradient(0,y+30,0,y+h-8);gr.addColorStop(0,'#ecdcb2');gr.addColorStop(1,'#d9c58f');g.fillStyle=gr;g.fill();g.strokeStyle='#3a2210';g.lineWidth=2;g.stroke();
 for(const[a,c]of[[x+14,y+10],[x+w-14,y+10],[x+14,y+h-10],[x+w-14,y+h-10]]){g.beginPath();g.arc(a,c,4,0,7);g.fillStyle='#f2c230';g.fill();g.strokeStyle='#8f640c';g.lineWidth=1.2;g.stroke();}
 const cx=x+w/2,ty=y-18;g.beginPath();g.moveTo(cx-130,ty);g.lineTo(cx+130,ty);g.lineTo(cx+118,ty+24);g.lineTo(cx+130,ty+48);g.lineTo(cx-130,ty+48);g.lineTo(cx-118,ty+24);g.closePath();
 gr=g.createLinearGradient(0,ty,0,ty+48);gr.addColorStop(0,'#c4453a');gr.addColorStop(1,'#8e2a24');g.fillStyle=gr;g.fill();g.strokeStyle='#4a110e';g.lineWidth=2.5;g.stroke();
 g.strokeStyle='#f2c230';g.lineWidth=1.4;g.beginPath();g.moveTo(cx-112,ty+5);g.lineTo(cx+112,ty+5);g.moveTo(cx-112,ty+43);g.lineTo(cx+112,ty+43);g.stroke();
 g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='rgba(60,10,8,.9)';g.lineWidth=4;g.font='bold 19px sans-serif';g.strokeText(titulo,cx,ty+24);g.fillText(titulo,cx,ty+24);
 g.font='10px sans-serif';g.fillStyle='#ffe9b8';g.fillText(sub,cx,ty+38);}
// Botón de cerrar con una X dibujada.
function botonX(g,b,col){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=col||'#d9a21b';g.fill();g.strokeStyle='#8f640c';g.lineWidth=2;g.stroke();
 g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.roundRect(b.x+3,b.y+3,b.w-6,7,4);g.fill();
 const cx=b.x+b.w/2,cy=b.y+b.h/2;g.strokeStyle='#2a1a05';g.lineWidth=3.2;g.lineCap='round';g.beginPath();g.moveTo(cx-7,cy-7);g.lineTo(cx+7,cy+7);g.moveTo(cx+7,cy-7);g.lineTo(cx-7,cy+7);g.stroke();}
// Íconos pequeños del HUD (arriba): esqueleto y mochila.
const HUDIC={
 st:(g,x,y)=>{g.save();g.translate(x,y);g.fillStyle='#ffe9b8';for(const[i,h]of[[-6,6],[-1,11],[4,16]]){g.beginPath();g.roundRect(i-2,8-h,4.4,h,1.2);g.fill();}g.strokeStyle='#5a3414';g.lineWidth=1.2;g.beginPath();g.moveTo(-9,9);g.lineTo(9,9);g.stroke();g.restore();},
 eq:(g,x,y)=>{D.craneo(g,x,y,8.5);},
 sa:(g,x,y)=>{g.save();g.translate(x,y);g.lineJoin='round';g.fillStyle='#d8c9a0';g.strokeStyle='#3a2210';g.lineWidth=1.4;for(const[bx,by,bw,bh]of[[-4,-9,8,9],[-11,-1,8,9],[3,-1,8,9]]){g.beginPath();g.roundRect(bx,by,bw,bh,1.5);g.fill();g.stroke();}g.fillStyle='#2a1a05';g.fillRect(-1,-2,2,2.4);g.fillRect(-4.5,5,2,3);g.fillRect(8.5,5,2,3);g.restore();},
 cal:(g,x,y)=>{g.save();g.translate(x,y);g.beginPath();g.roundRect(-8,-9,16,18,3);g.fillStyle='#2b2630';g.fill();g.strokeStyle='#9aa3ab';g.lineWidth=1.6;g.stroke();g.strokeStyle='#c4ccd4';g.lineWidth=1.8;g.lineCap='round';for(const q of[-4,0,4]){g.beginPath();g.moveTo(q,-7);g.lineTo(q,7);g.stroke();}g.beginPath();g.moveTo(-8,-1);g.lineTo(8,-1);g.stroke();g.restore();},
 sk:(g,x,y)=>{g.save();g.translate(x,y);g.rotate(-.7);for(const r of[0,1.57]){g.save();g.rotate(r);g.fillStyle='#f4ecd8';g.strokeStyle='#7a6a50';g.lineWidth=1.2;g.beginPath();g.roundRect(-9,-2,18,4,2);g.fill();g.stroke();for(const s of[-9,9]){g.beginPath();g.arc(s,-2,2.6,0,7);g.arc(s,2,2.6,0,7);g.fill();}g.restore();}g.restore();},
 ri:(g,x,y)=>{g.save();g.translate(x,y);g.beginPath();g.ellipse(0,5,10,5,0,0,7);g.strokeStyle='#7fe7d6';g.lineWidth=1.6;g.stroke();D.alma(g,0,-3,.62,0);g.restore();},
 mo:(g,x,y)=>{g.save();g.translate(x,y);g.beginPath();g.roundRect(-8,-6,16,15,5);g.fillStyle='#b4793a';g.fill();g.strokeStyle='#5a3414';g.lineWidth=1.5;g.stroke();
  g.fillStyle='#d8a05a';g.beginPath();g.roundRect(-8,-6,16,7,4);g.fill();g.strokeStyle='#5a3414';g.stroke();
  g.fillStyle='#f2c230';g.fillRect(-2,0,4,5);g.beginPath();g.arc(0,-8,4,Math.PI,0);g.strokeStyle='#5a3414';g.lineWidth=2;g.stroke();g.restore();}};
function botonHud(g,b,ic,badge,on){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle=on?'#7a4b2a':'#4a3a2e';g.fill();g.strokeStyle=on?'#f2c230':'#7a6a58';g.lineWidth=2;g.stroke();
 g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.roundRect(b.x+3,b.y+3,b.w-6,7,4);g.fill();HUDIC[ic](g,b.x+b.w/2,b.y+b.h/2+1);
 if(badge){g.beginPath();g.arc(b.x+b.w-4,b.y+4,7,0,7);g.fillStyle='#c4453a';g.fill();g.strokeStyle='#fff';g.lineWidth=1.2;g.stroke();g.fillStyle='#fff';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText(badge,b.x+b.w-4,b.y+7.2);}}
// Cartel de aviso dentro de los paneles.
function avisoPanel(g,y){if(aviso.t>0){g.globalAlpha=Math.min(1,aviso.t*2);g.fillStyle='#fff';g.font='bold 13px sans-serif';g.textAlign='center';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;g.strokeText(aviso.txt,180,y);g.fillText(aviso.txt,180,y);g.globalAlpha=1;}}

// ===== ESQUELETOS: ordena a tus esbirros. 1 te sigue (fuera del límite) y máximo 2 por sala. =====
const EQ={abierto:false,sel:null,bCerrar:{x:110,y:578,w:140,h:34}};
EQ.abrir=()=>{EQ.abierto=true;EQ.sel=null;};EQ.cerrar=()=>{EQ.abierto=false;EQ.sel=null;};
// Puestos: 1 "sigue" + 2 por sala (arriba la última sala, como en la mazmorra).
EQ.puestos=function(){const E=C.estado,r=[],n=E.salas;
 const ocupa=o=>E.ord.map((v,i)=>v===o?i:-1).filter(i=>i>=0);
 r.push({y:94,h:60,sala:-1,fila:ocupa(-1),slots:[{x:196,w:100}]});
 for(let k=0;k<n;k++){const sala=n-1-k;r.push({y:164+k*62,h:56,sala,fila:ocupa(sala),slots:[{x:156,w:84},{x:248,w:84}]});}
 const L=[];for(const f of r)f.slots.forEach((s,j)=>L.push({x:s.x,y:f.y+4,w:s.w,h:f.h-8,sala:f.sala,idx:f.fila[j]===undefined?-1:f.fila[j],cap:f.sala<0?1:2,fila:f.fila}));
 return{filas:r,slots:L};};
EQ.bMal={x:30,y:488,w:300,h:44};
EQ.maldita=function(){const E=C.estado;if(EQ.sel===null){aviso={txt:'Elige primero un esqueleto',t:1.8};return;}if(C.gem.pm<1){aviso={txt:'No tienes pociones (tienda de gemas)',t:2};return;}if(!CU.celdaLibre()){aviso={txt:'No hay celda libre en los calabozos',t:2};return;}
 const i=EQ.sel,t=E.tip[i]||'soldado';C.gem.pm--;C.guardarGem();C.esbQuita(i);E.pris.push({t});EQ.sel=null;esbirrosNuevos();C.guardar();S.reja();aviso={txt:'¡Vuelve a la vida… como preso!',t:2.4};};
EQ.tocar=function(x,y){const p={x,y};
 if(dentro(p,EQ.bCerrar)||x<10||x>350||y<30||y>630){EQ.cerrar();return;}
 if(dentro(p,EQ.bMal)){EQ.maldita();return;}
 const E=C.estado;for(const s of EQ.puestos().slots){if(!dentro(p,s))continue;
  if(s.idx>=0){if(EQ.sel===null)EQ.sel=s.idx;else if(EQ.sel===s.idx)EQ.sel=null;else{const t=E.ord[EQ.sel];E.ord[EQ.sel]=E.ord[s.idx];E.ord[s.idx]=t;EQ.sel=null;C.guardar();}}
  else if(EQ.sel!==null){if(s.fila.length<s.cap){E.ord[EQ.sel]=s.sala;EQ.sel=null;C.guardar();}}
  return;}
 EQ.sel=null;};
EQ.dibujar=function(g,t){const E=C.estado;g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'MIS ESQUELETOS','Máx. 2 por sala · solo 1 te sigue');
 const P=EQ.puestos();
 for(const f of P.filas){
  g.beginPath();g.roundRect(20,f.y,320,f.h,10);let gr=g.createLinearGradient(0,f.y,0,f.y+f.h);gr.addColorStop(0,'#cdbf98');gr.addColorStop(1,'#b8a97e');g.fillStyle=gr;g.fill();g.strokeStyle='#7a5a34';g.lineWidth=1.8;g.stroke();
  // etiqueta de sala: escudo de piedra con la puerta de arco; o el dragón para "sigue"
  const cy=f.y+f.h/2;g.save();g.beginPath();g.roundRect(28,f.y+5,112,f.h-10,8);g.fillStyle='#3a3441';g.fill();g.clip();
  const lg=g.createRadialGradient(60,cy,2,60,cy,70);lg.addColorStop(0,'rgba(140,190,120,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(28,f.y+5,112,f.h-10);
  if(f.sala<0){g.save();g.translate(58,cy+10);g.scale(.62,.62);D.dragon(g,{x:0,y:0,vx:0,vy:0,t:t,face:1,dirX:1,dirY:0,firing:false,flash:0});g.restore();}
  else{g.fillStyle='#161a14';g.beginPath();g.moveTo(44,f.y+f.h-9);g.lineTo(44,cy-4);g.arc(54,cy-4,10,Math.PI,0);g.lineTo(64,f.y+f.h-9);g.closePath();g.fill();g.strokeStyle='#6a6270';g.lineWidth=2;g.stroke();}
  g.restore();g.beginPath();g.roundRect(28,f.y+5,112,f.h-10,8);g.strokeStyle='#241309';g.lineWidth=1.8;g.stroke();
  g.textAlign='left';g.fillStyle='#f4ead0';g.font='bold 11px sans-serif';if(f.sala<0){g.fillText('SIGUE',84,cy-1);g.fillText('AL DRAGÓN',84,cy+12);}else{g.font='bold 10px sans-serif';g.fillText('SALA',80,cy-4);g.font='bold 19px sans-serif';g.fillText(f.sala+1,82,cy+16);}}
 for(const s of P.slots){const sel=EQ.sel!==null&&EQ.sel===s.idx,vacio=s.idx<0,meta=EQ.sel!==null&&vacio&&s.fila.length<s.cap;
  g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,8);g.fillStyle=vacio?'rgba(60,45,30,.18)':'#3a3441';g.fill();
  if(vacio){g.setLineDash([5,4]);g.strokeStyle=meta?'#2f9a3a':'#8a7a5a';g.lineWidth=meta?2.6:1.6;g.stroke();g.setLineDash([]);
   g.strokeStyle=meta?'#2f9a3a':'#9a8a6a';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(s.x+s.w/2-6,s.y+s.h/2);g.lineTo(s.x+s.w/2+6,s.y+s.h/2);g.moveTo(s.x+s.w/2,s.y+s.h/2-6);g.lineTo(s.x+s.w/2,s.y+s.h/2+6);g.stroke();continue;}
  g.save();g.clip();const lg=g.createRadialGradient(s.x+s.w/2,s.y+s.h/2,2,s.x+s.w/2,s.y+s.h/2,50);lg.addColorStop(0,'rgba(125,255,138,.28)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(s.x,s.y,s.w,s.h);
  g.translate(s.x+s.w/2-(s.w>90?8:0),s.y+s.h/2+(sel?Math.sin(t*8)*-1.5:0)+6);g.scale(1.3,1.3);D.esqHuesos(g,{vivo:true,a:-.35,lanza:C.estado.tip[s.idx]==='lanza',jefe:C.estado.tip[s.idx]==='jefe',arq:C.estado.tip[s.idx]==='arquero'});g.restore();
  g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,8);g.strokeStyle=sel?'#ffd35c':'#241309';g.lineWidth=sel?3.4:2;g.stroke();
  const e=es[s.idx];if(e){g.fillStyle='#1d1a22';g.beginPath();g.roundRect(s.x+4,s.y+s.h-8,s.w-8,5,2.5);g.fill();g.fillStyle='#7dff8a';g.beginPath();g.roundRect(s.x+5,s.y+s.h-7,(s.w-10)*Math.max(0,e.vida/e.vidaMax),3,1.5);g.fill();}}
 {const b=EQ.bMal,ok=EQ.sel!==null&&C.gem.pm>0&&CU.celdaLibre();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle=ok?'#4a2670':'#3a3441';g.fill();g.strokeStyle=ok?'#c88aff':'#6a6272';g.lineWidth=2;g.stroke();
  D.frasco(g,b.x+26,b.y+b.h/2+2,.9,'maldita');g.textAlign='left';g.fillStyle=ok?'#f0dcff':'#8a8290';g.font='bold 12px sans-serif';g.fillText('POCIÓN MALDITA  ('+C.gem.pm+')',b.x+52,b.y+19);g.font='10px sans-serif';g.fillText('Devuelve el esqueleto elegido a la vida: preso',b.x+52,b.y+34);}
 // resumen
 g.textAlign='center';g.fillStyle='#6a4a2a';g.font='bold 11px sans-serif';g.fillText('Toca uno y luego otro puesto para moverlo o cambiarlos',180,562);
 g.fillStyle='#4a2c14';g.fillText('Esqueletos: '+E.esb+'/'+CU.cupo()+'  ·  daño en tu sala: x'+(dr.mult||1).toFixed(1),180,576);
 botonX(g,EQ.bCerrar);avisoPanel(g,556);};

// ===== MOCHILA: guarda lo que ya tienes en la mazmorra y vuelve a colocarlo. =====
const MO={abierto:false,tab:0,bCerrar:{x:110,y:578,w:140,h:34},tabs:[{x:24,y:90,w:150,h:30},{x:186,y:90,w:150,h:30}]};
MO.abrir=()=>{MO.abierto=true;MO.tab=0;};MO.cerrar=()=>{MO.abierto=false;};
MO.lista=function(){const E=C.estado,src=MO.tab===0?E.deco.map(d=>d.t):E.inv,m={};for(const id of src)m[id]=(m[id]||0)+1;return Object.keys(m).map(id=>({id,n:m[id]}));};
MO.card=i=>({x:24+(i%3)*104,y:132+Math.floor(i/3)*130,w:98,h:122});
MO.tocar=function(x,y){const p={x,y},E=C.estado;
 if(dentro(p,MO.bCerrar)||x<10||x>350||y<30||y>630){MO.cerrar();return;}
 MO.tabs.forEach((b,i)=>{if(dentro(p,b))MO.tab=i;});
 MO.lista().forEach((it,i)=>{const c=MO.card(i);if(!dentro(p,{x:c.x+6,y:c.y+c.h-34,w:c.w-12,h:28}))return;
  if(MO.tab===0){let k=-1;for(let j=E.deco.length-1;j>=0;j--)if(E.deco[j].t===it.id){k=j;break;}
   if(k>=0){E.deco.splice(k,1);E.inv.push(it.id);MAPA=D.mapa(Q);C.guardar();aviso={txt:T.item(it.id).n+' guardado en la mochila',t:1.6};}}
  else{if(E.deco.length>=40){aviso={txt:'Mazmorra llena de decoración',t:1.8};return;}MO.cerrar();T.empezar(it.id,true);}});};
MO.dibujar=function(g,t){const E=C.estado;g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'MOCHILA','Guarda y vuelve a colocar tus objetos');
 MO.tabs.forEach((b,i)=>{const on=MO.tab===i,n=i===0?E.deco.length:E.inv.length;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=on?'#d9a21b':'#b8a97e';g.fill();g.strokeStyle=on?'#8f640c':'#7a5a34';g.lineWidth=2;g.stroke();
  g.fillStyle=on?'#2a1a05':'#6a5a40';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText(i===0?'EN LA MAZMORRA':'GUARDADO',b.x+b.w/2-8,b.y+19);
  g.beginPath();g.arc(b.x+b.w-18,b.y+15,9,0,7);g.fillStyle=on?'#8f640c':'#7a6a50';g.fill();g.fillStyle='#fff';g.font='bold 10px sans-serif';g.fillText(n,b.x+b.w-18,b.y+18.5);});
 const L=MO.lista();
 if(!L.length){g.fillStyle='#7a5a3a';g.font='bold 12px sans-serif';g.textAlign='center';g.fillText(MO.tab===0?'Aún no colocaste objetos':'La mochila está vacía',180,300);
  g.save();g.translate(180,230);g.scale(2.2,2.2);HUDIC.mo(g,0,0);g.restore();}
 L.forEach((it,i)=>{const d=T.item(it.id),c=MO.card(i);
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,10);let gr=g.createLinearGradient(0,c.y,0,c.y+c.h);gr.addColorStop(0,'#f8eed0');gr.addColorStop(1,'#eadbb0');g.fillStyle=gr;g.fill();g.strokeStyle='#7a5a34';g.lineWidth=2;g.stroke();
  g.save();g.beginPath();g.roundRect(c.x+7,c.y+7,c.w-14,58,8);g.fillStyle='#3a3441';g.fill();g.clip();
  const lg=g.createRadialGradient(c.x+c.w/2,c.y+40,2,c.x+c.w/2,c.y+40,44);lg.addColorStop(0,'rgba(120,150,110,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(c.x+7,c.y+7,c.w-14,58);
  const s=(d.s||1.6)*.9;g.translate(c.x+c.w/2,c.y+42+(d.oy||0)*.9);g.scale(s,s);d.dib(g);if(D.LUZ[it.id])D.llama(g,0,D.LUZ[it.id].dy+4,D.LUZ[it.id].k,t);g.restore();
  g.beginPath();g.roundRect(c.x+7,c.y+7,c.w-14,58,8);g.strokeStyle='#241309';g.lineWidth=2;g.stroke();
  g.textAlign='left';g.fillStyle='#4a2c14';g.font='bold 11px sans-serif';g.fillText(d.n,c.x+9,c.y+79);
  g.beginPath();g.roundRect(c.x+c.w-34,c.y+68,26,14,7);g.fillStyle='#5a7a3a';g.fill();g.fillStyle='#fff';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText('x'+it.n,c.x+c.w-21,c.y+78);
  // botón con flecha dibujada: baja a la mochila / sale a la mazmorra
  const b={x:c.x+6,y:c.y+c.h-34,w:c.w-12,h:28},col=MO.tab===0?'#e6b04a':'#7acb5a';g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle=col;g.fill();g.strokeStyle=MO.tab===0?'#8f640c':'#2f6a1e';g.lineWidth=2;g.stroke();
  g.strokeStyle='#2a1a05';g.lineWidth=2.6;g.lineCap='round';g.lineJoin='round';const cx=b.x+b.w/2,cy=b.y+b.h/2,u=MO.tab===0?1:-1;
  g.beginPath();g.moveTo(cx,cy-7*u);g.lineTo(cx,cy+6*u);g.moveTo(cx-6,cy+u*0);g.lineTo(cx,cy+7*u);g.lineTo(cx+6,cy+u*0);g.stroke();
  g.beginPath();g.moveTo(cx-10,cy+10*u);g.lineTo(cx+10,cy+10*u);g.stroke();});
 g.textAlign='center';g.fillStyle='#6a4a2a';g.font='bold 11px sans-serif';g.fillText(MO.tab===0?'Toca la flecha para guardar un objeto':'Toca la flecha para colocarlo gratis',180,568);
 botonX(g,MO.bCerrar);avisoPanel(g,556);};

// ===== CALABOZO: elige la sala-prisión, mira a tus presos y sus bonos. =====
const CA={abierto:false,bCerrar:{x:110,y:578,w:140,h:34}};
CA.mover=null;CA.picker=null;CA.abrir=()=>{CA.abierto=true;CA.mover=null;CA.picker=null;CA.pg=0;};CA.cerrar=()=>{CA.abierto=false;CA.mover=null;CA.picker=null;};
CA.pg=0;CA.VIS=5;CA.opt=k=>({x:24,y:112+k*78,w:312,h:70});CA.pgB=d=>({x:d<0?252:296,y:508,w:40,h:22}); // opciones del selector de sala (una por tipo de sala extra)
CA.fila=v=>({x:30,y:92+v*44,w:300,h:40});
CA.btn=(v,sd)=>{const f=CA.fila(v);return sd===0?{x:f.x,y:f.y,w:106,h:f.h}:{x:f.x+f.w-106,y:f.y,w:106,h:f.h};};
CA.celda=i=>({x:24+(i%4)*79,y:92+C.estado.salas*44+30+Math.floor(i/4)*60,w:74,h:56});
CA.vb=c=>({x:c.x+2,y:c.y+2,w:22,h:20});
CA.veneno=function(i){const E=C.estado,q=E.pris[i];if(C.gem.ve<1){aviso={txt:'No tienes veneno (tienda de gemas)',t:2};return;}if(E.sk.length>=C.alma.almacen){aviso={txt:'El panel de esqueletos está lleno',t:2};return;}
 C.gem.ve--;C.guardarGem();E.sk.push({t:q.t||'soldado',nv:1,as:0});E.pris.splice(i,1);C.guardar();S.despierta();aviso={txt:'¡Envenenado! Vuelve como esqueleto (OSARIO)',t:2.4};};
CA.tocar=function(x,y){const p={x,y},E=C.estado,n=E.salas;
 if(CA.picker){const pk=CA.picker,L=C.salasExtra;
  if(dentro(p,CA.bCerrar)||x<10||x>350||y<30||y>630){CA.picker=null;return;}
  if(L.length>CA.VIS){if(dentro(p,CA.pgB(-1))&&CA.pg>0){CA.pg--;return;}if(dentro(p,CA.pgB(1))&&(CA.pg+1)*CA.VIS<L.length){CA.pg++;return;}}
  for(let k=0;k<CA.VIS;k++){const o=L[CA.pg*CA.VIS+k];if(o&&dentro(p,CA.opt(k))){if(o.costo()===null){aviso={txt:o.n+': máximo alcanzado',t:1.6};return;}CA.picker=null;o.comprar(pk.r,pk.s);return;}}return;} // elegir qué sala construir
 if(dentro(p,CA.bCerrar)||x<10||x>350||y<30||y>630){CA.cerrar();return;}
 for(let v=0;v<n;v++)for(const sd of[0,1])if(dentro(p,CA.btn(v,sd))){const r=n-1-v,occ=C.salaEn(r,sd);
   if(occ){if(CA.mover&&CA.mover.t===occ.t&&CA.mover.i===occ.i){CA.mover=null;aviso={txt:'Movimiento cancelado',t:1.2};return;}
    if(CA.mover){aviso={txt:'Ese lado ya está ocupado',t:1.4};return;}CA.mover={t:occ.t,i:occ.i};aviso={txt:'Toca el lado donde la quieres (gratis)',t:2};return;}
   if(CA.mover){const m=CA.mover;CA.mover=null;m.t.mover(m.i,r,sd);return;}
   CA.picker={r,s:sd};return;}
 for(let i=0;i<E.pris.length;i++)if(dentro(p,CA.vb(CA.celda(i)))){CA.veneno(i);return;}
 E.pris.forEach((q,i)=>{const c=CA.celda(i);if(dentro(p,{x:c.x+c.w-22,y:c.y,w:22,h:22})){E.pris.splice(i,1);C.guardar();aviso={txt:'Preso liberado',t:1.4};}});};
CA.dibujar=function(g,t){const E=C.estado,n=E.salas,B=C.prisBono(),cap=E.cal.length*3,max=E.cal.length>=C.prision.max,cost=max?0:C.prision.costo[E.cal.length];g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'SALAS','Toca una sala hecha para moverla · + para construir');
 for(let v=0;v<n;v++){const f=CA.fila(v),r=n-1-v,cy=f.y+f.h/2;
  g.beginPath();g.roundRect(f.x+112,f.y+4,f.w-224,f.h-8,8);g.fillStyle='#cdbf98';g.fill();g.strokeStyle='#7a5a34';g.lineWidth=1.6;g.stroke();g.textAlign='center';g.fillStyle='#4a2c14';g.font='bold 9px sans-serif';g.fillText('SALA',180,cy-3);g.font='bold 15px sans-serif';g.fillText(r+1,180,cy+13);
  for(const sd of[0,1]){const b=CA.btn(v,sd),occ=C.salaEn(r,sd),mv=!occ&&CA.mover,sel=occ&&CA.mover&&CA.mover.t===occ.t&&CA.mover.i===occ.i,col=occ?occ.t.col:null;
   g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);let gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,sel?'#1f4a66':occ?col[0]:'#f4ead0');gr.addColorStop(1,sel?'#173a50':occ?col[0]:'#dccca2');g.fillStyle=gr;g.fill();g.strokeStyle=sel?'#7fd0ff':occ?col[1]:mv?'#2f7a3a':'#8f640c';g.lineWidth=2;g.stroke();
   const ax=sd===0?b.x+16:b.x+b.w-16,dd=sd===0?-1:1;g.fillStyle=occ?col[2]:'#4a2c14';g.beginPath();g.moveTo(ax-dd*5,b.y+b.h/2-8);g.lineTo(ax+dd*7,b.y+b.h/2);g.lineTo(ax-dd*5,b.y+b.h/2+8);g.closePath();g.fill();
   g.textAlign='center';const mx=b.x+b.w/2+(sd===0?8:-8);
   if(occ){g.fillStyle=sel?'#d6f1ff':col[2];g.font='bold 10px sans-serif';g.fillText(sel?'MOVIENDO…':occ.t.n,mx,b.y+b.h/2+4);}
   else if(mv){g.fillStyle='#2f6a1e';g.font='bold 10px sans-serif';g.fillText('MOVER AQUÍ',mx,b.y+b.h/2+4);}
   else{g.strokeStyle='#8f640c';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(mx-6,b.y+b.h/2);g.lineTo(mx+6,b.y+b.h/2);g.moveTo(mx,b.y+b.h/2-6);g.lineTo(mx,b.y+b.h/2+6);g.stroke();}}}
 g.textAlign='left';g.fillStyle='#6a4a2a';g.font='bold 10px sans-serif';g.fillText('CELDAS  '+E.pris.length+'/'+cap,26,92+n*44+20);g.textAlign='right';g.fillText('Veneno: '+C.gem.ve+'  (gota verde = esbirro)',334,92+n*44+20);
 if(!cap){g.textAlign='center';g.fillStyle='#8a7a5a';g.font='bold 11px sans-serif';g.fillText('Compra un cuarto con la flecha del lado que quieras',180,92+n*44+60);}
 for(let i=0;i<cap;i++){const c=CA.celda(i),q=E.pris[i];
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.fillStyle=q?'#3a3441':'rgba(60,45,30,.18)';g.fill();
  if(!q){g.setLineDash([4,3]);g.strokeStyle='#8a7a5a';g.lineWidth=1.4;g.stroke();g.setLineDash([]);g.fillStyle='#8a7a5a';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText('libre',c.x+c.w/2,c.y+c.h/2+3);continue;}
  g.save();g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.clip();g.translate(c.x+24,c.y+c.h-6);g.scale(1,1);g.translate(0,-12);dibH(q.t)(g,{x:0,y:0,face:1,vx:0,vy:0,t:0,state:'walk',st:0});g.restore();
  g.strokeStyle='rgba(150,160,170,.6)';g.lineWidth=1.6;for(let k=0;k<5;k++){g.beginPath();g.moveTo(c.x+6+k*12,c.y+3);g.lineTo(c.x+6+k*12,c.y+c.h-3);g.stroke();}
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.strokeStyle='#241309';g.lineWidth=1.8;g.stroke();
  const o=q.t!=='lanza'&&q.t!=='jefe';g.textAlign='right';g.fillStyle=o?'#ffd35c':'#ff9a7a';g.font='bold 10px sans-serif';g.fillText(q.t==='jefe'?'daño x2':(o?'oro x':'daño x')+(o?C.prision.oro:C.prision.dano),c.x+c.w-4,c.y+c.h-5);
  {const v=CA.vb(c);g.beginPath();g.roundRect(v.x,v.y,v.w,v.h,6);g.fillStyle=C.gem.ve>0?'#4fa83a':'#6a7a62';g.fill();g.strokeStyle='#1f4a1a';g.lineWidth=1.4;g.stroke();g.fillStyle='#eaffd0';g.beginPath();g.moveTo(v.x+11,v.y+4);g.quadraticCurveTo(v.x+17,v.y+12,v.x+11,v.y+16);g.quadraticCurveTo(v.x+5,v.y+12,v.x+11,v.y+4);g.fill();}
  const x={x:c.x+c.w-22,y:c.y,w:22,h:20};g.beginPath();g.roundRect(x.x,x.y,x.w,x.h,6);g.fillStyle='#c4453a';g.fill();g.strokeStyle='#4a110e';g.lineWidth=1.4;g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(x.x+7,x.y+6);g.lineTo(x.x+15,x.y+14);g.moveTo(x.x+15,x.y+6);g.lineTo(x.x+7,x.y+14);g.stroke();}
 const zy=92+n*44+30+3*60+6;g.beginPath();g.roundRect(24,zy,312,40,10);g.fillStyle='#3a2a18';g.fill();g.strokeStyle='#f2c230';g.lineWidth=1.8;g.stroke();
 g.textAlign='center';g.fillStyle='#ffe9b8';g.font='bold 9px sans-serif';g.fillText('BONOS DE LOS PRESOS',180,zy+12);
 D.moneda(g,40,zy+27,1.2);g.fillStyle='#ffd35c';g.font='bold 12px sans-serif';g.textAlign='left';g.fillText('oro x'+B.oro.toFixed(2),52,zy+31);
 g.fillStyle='#ff9a7a';g.fillText('daño x'+B.dano.toFixed(2),138,zy+31);g.fillStyle='#8fd0ff';g.fillText('cadencia x'+B.vel.toFixed(2),228,zy+31);
 if(CA.picker){const pk=CA.picker,L=C.salasExtra;g.fillStyle='rgba(10,8,14,.86)';g.fillRect(0,0,C.W,C.H);
  marco(g,{x:12,y:46,w:336,h:584},'CONSTRUIR SALA','Sala '+(E.salas-pk.r)+' · lado '+(pk.s?'derecho':'izquierdo'));
  for(let k=0;k<CA.VIS;k++){const o=L[CA.pg*CA.VIS+k],b=CA.opt(k);g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,12);
   if(!o){g.fillStyle='rgba(60,45,30,.12)';g.fill();g.setLineDash([5,4]);g.strokeStyle='#8a7a5a';g.lineWidth=1.4;g.stroke();g.setLineDash([]);g.textAlign='center';g.fillStyle='#9a8a6a';g.font='bold 10px sans-serif';g.fillText('Próximamente: más salas',b.x+b.w/2,b.y+b.h/2+3);continue;}
   const c=o.costo(),ok=c!==null&&E.oro>=c;g.fillStyle=c===null?'#cfc7b4':o.col[0];g.fill();g.strokeStyle=c===null?'#8a8270':ok?o.col[1]:'#6a6272';g.lineWidth=2.2;g.stroke();
   // icono
   const ix=b.x+36,iy=b.y+b.h/2;g.beginPath();g.arc(ix,iy,24,0,7);g.fillStyle='rgba(0,0,0,.35)';g.fill();g.strokeStyle=c===null?'#8a8270':o.col[1];g.lineWidth=2;g.stroke();
   if(o.id==='rit')D.alma(g,ix,iy,1.15,t);else if(o.id==='cal'){g.strokeStyle=o.col[2];g.lineWidth=2.4;g.beginPath();g.roundRect(ix-12,iy-14,24,28,6);g.stroke();for(const dx of[-5,0,5]){g.beginPath();g.moveTo(ix+dx,iy-12);g.lineTo(ix+dx,iy+12);g.stroke();}}else{g.fillStyle=o.col[2];g.font='bold 20px sans-serif';g.textAlign='center';g.fillText(o.n[0],ix,iy+7);}
   g.textAlign='left';g.fillStyle=c===null?'#7a7060':o.col[2];g.font='bold 13px sans-serif';g.fillText(o.n,b.x+70,b.y+21);
   g.font='10px sans-serif';g.fillStyle=c===null?'#8a8270':'#d8cfe6';const w=o.d.split(' ');let ln='',yy=b.y+37;for(const q of w){if(g.measureText(ln+q).width>148&&ln){g.fillText(ln,b.x+70,yy);yy+=12;ln='';}ln+=q+' ';}g.fillText(ln,b.x+70,yy);
   g.font='bold 9px sans-serif';g.fillStyle=c===null?'#7a7060':o.col[1];g.fillText('Construidas '+o.cont(),b.x+70,b.y+b.h-6);
   // costo
   const cb={x:b.x+b.w-84,y:b.y+b.h/2-17,w:76,h:34};g.beginPath();g.roundRect(cb.x,cb.y,cb.w,cb.h,9);g.fillStyle=c===null?'#8a8270':ok?'rgba(0,0,0,.45)':'rgba(90,20,20,.55)';g.fill();g.strokeStyle=c===null?'#5a544e':ok?'#f2c230':'#ff9a8a';g.lineWidth=1.6;g.stroke();
   g.textAlign='center';if(c===null){g.font='bold 10px sans-serif';g.fillStyle='#fff';g.fillText('MÁXIMO',cb.x+cb.w/2,cb.y+21);}else{D.moneda(g,cb.x+13,cb.y+17,.8);g.textAlign='left';g.font='bold 12px sans-serif';g.fillStyle=ok?'#ffe27a':'#ff9a8a';g.fillText(c>=10000?Math.round(c/1000)+'k':c,cb.x+24,cb.y+22);}}
  if(L.length>CA.VIS){const pg=Math.ceil(L.length/CA.VIS);g.textAlign='right';g.fillStyle='#4a2c14';g.font='bold 10px sans-serif';g.fillText((CA.pg+1)+'/'+pg,246,523);for(const[d,ch,on]of[[1,'▼',(CA.pg+1)*CA.VIS<L.length],[-1,'▲',CA.pg>0]]){const q=CA.pgB(d);g.beginPath();g.roundRect(q.x,q.y,q.w,q.h,6);g.fillStyle=on?'#d9a21b':'#b4ac98';g.fill();g.fillStyle='#2a1a05';g.textAlign='center';g.fillText(ch,q.x+20,q.y+15);}}
  g.textAlign='center';g.fillStyle='#6a4a2a';g.font='10px sans-serif';g.fillText('Toca una sala para construirla · se puede mover gratis después',180,552);}
 botonX(g,CA.bCerrar);avisoPanel(g,556);};

// ===== ESTADÍSTICAS: todo lo que influye en ti (multiplicadores, daño final, oro, esbirros, presos, gemas). =====
const ST={abierto:false,bCerrar:{x:110,y:582,w:140,h:32}};
ST.abrir=()=>{ST.abierto=true;};ST.cerrar=()=>{ST.abierto=false;};
ST.tocar=function(x,y){if(dentro({x,y},ST.bCerrar)||x<10||x>350||y<30||y>630)ST.cerrar();};
ST.filas=function(){const E=C.estado,m=dr.mult||1,B=C.prisBono(),f=n=>(Math.round(n*10)/10).toString(),pv=C.prisBono().vel,sala=C.salaDe(dr.y);
 let enSala=0;for(const e of es)if(!e.muerto&&!e.ctl&&C.salaDe(e.y)===sala)enSala++;
 const cnt=t=>E.tip.filter(q=>q===t).length,cap=E.cal.length*3,esb=dr.esb;
 const base=esb?(dr.ce?dr.ce.E.dano:C.esbirro.dano):C.lanza.dano;
 const r=[['TÚ'],
  [esb?'Unidad':'Vida máxima',esb?(dr.ce?(dr.ce.arq?'Esbirro arquero':dr.ce.jefe?'Esbirro jefe':dr.ce.lanza?'Esbirro lancero':'Esbirro'):'Esbirro'):Math.round(C.dragon.vida),'#c9d4c0'],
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
  ['Por héroe vencido',Math.round((C.eco.premio+C.eco.sube*(E.oleada-1))*B.oro)+'  (x'+B.oro.toFixed(2)+')'],
  ['Siguiente sala',E.salas>=C.eco.max?'al máximo':C.costo()],
  ['MAZMORRA'],
  ['Salas / calabozos',E.salas+' / '+E.cal.length],
  ['Esbirros',E.esb+' / '+CU.cupo()+'  (S'+cnt('soldado')+' L'+cnt('lanza')+' A'+cnt('arquero')+' J'+cnt('jefe')+')'],
  ['Presos',E.pris.length+' / '+cap],
  ['Almas / ritual',E.alm+' / '+(E.rit?'nivel '+(E.rit.n+1)+', '+E.rit.sk.length+' oficiantes':'sin ritual')],
  ['Osario',E.sk.length+' guardados'],
  ['Oleada / cuerpos',E.oleada+' / '+E.cuerpos.length],
  ['GEMAS ROJAS'],
  ['Gemas',C.gem.n,'#ff8a9a'],
  ['Pociones malditas / venenos',C.gem.pm+' / '+C.gem.ve],
  ['Héroe jefe',C.gem.jefe?'conseguido':'pendiente']];
 if(DG.activo())r.splice(13,0,['CONQUISTA'],['Héroes vivos',hs.filter(h=>!h.muerto).length+cola],['Puertas rotas',C.puertas.filter(p=>p.hp<=0).length+' / '+C.puertas.length]);
 return r;};
ST.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:578},'ESTADÍSTICAS','Todo lo que influye en ti');
 let y=108;for(const f of ST.filas()){
  if(f.length===1){y+=3;g.fillStyle='#6a4a2a';g.beginPath();g.roundRect(24,y-11,312,15,7);g.fill();g.fillStyle='#f4ead0';g.font='bold 10px sans-serif';g.textAlign='left';g.fillText(f[0],32,y);y+=17;continue;}
  g.textAlign='left';g.fillStyle='#4a2c14';g.font='11px sans-serif';g.fillText(f[0],30,y);g.textAlign='right';g.fillStyle=f[2]?'#2a1a05':'#2a1a05';g.font='bold 11px sans-serif';g.fillText(f[1],332,y);y+=15.5;}
 botonX(g,ST.bCerrar);};

// ===== RITUAL DE ALMAS: oficiantes, producción de almas y OPCIONES/MEJORAS del ritual (la sala se coloca desde el panel SALAS). =====
const RI={abierto:false,pag:0,_g:0,bCerrar:{x:110,y:582,w:140,h:32},bSalas:{x:60,y:330,w:240,h:44}};
RI.abrir=()=>{RI.abierto=true;RI.pag=0;RI.conf=null;};RI.cerrar=()=>{RI.abierto=false;C.guardar();};
RI.slot=i=>({x:24+i*104,y:236,w:96,h:78});
RI.ritmo=()=>{const q=C.estado.rit;return q&&q.sk.length?q.sk.reduce((a,o)=>a+C.alma.ritual.vel[q.n]/(C.alma.base*(1-C.alma.nivTiempo*(Math.max(1,o.nv||1)-1))),0):0;}; // almas por segundo
RI.tick=function(dt){const E=C.estado,q=E.rit;dt=Math.min(Math.max(dt,0),5);if(!q||DG.activo())return;const v=RI.ritmo();if(!v)return;q.p+=v*dt;RI._g+=dt;
 if(q.p>=1){q.p-=1;E.alm++;C.guardar();RI._g=0;aviso={txt:'+1 alma',t:1.4};}else if(RI._g>20){RI._g=0;C.guardar();}};
// Opciones/mejoras del ritual: lista abierta (agrega aquí más cuando salgan; el panel las pagina solo).
RI.opciones=function(){const q=C.estado.rit,M=C.alma.ritual.mejora,V=C.alma.ritual.vel;if(!q)return[];
 return[{id:'vel',n:'Velocidad de almas',d:'Los oficiantes producen más rápido',nivel:q.n,max:M.length,efecto:q.n>=M.length?'x'+V[q.n].toFixed(2)+' (máximo)':'x'+V[q.n].toFixed(2)+' → x'+V[q.n+1].toFixed(2),costo:q.n>=M.length?null:M[q.n],compra:()=>RI.mejorar()}];};
RI.VIS=4;RI.card=i=>({x:24,y:340+i*60,w:312,h:56});RI.bBuy=i=>{const c=RI.card(i);return{x:c.x+c.w-92,y:c.y+10,w:84,h:36};};
RI.mejorar=function(){const E=C.estado,q=E.rit,M=C.alma.ritual.mejora;if(!q||q.n>=M.length)return;const c=M[q.n];
 if(E.oro<c.oro){aviso={txt:'Te falta oro: '+(c.oro-E.oro),t:1.8};return;}if(E.alm<c.alm){aviso={txt:'Te faltan almas: '+(c.alm-E.alm),t:1.8};return;}
 E.oro-=c.oro;E.alm-=c.alm;q.n++;C.guardar();S.sala();aviso={txt:'¡Ritual mejorado! Nivel '+(q.n+1),t:2.2};};
RI.tocar=function(x,y){const p={x,y},E=C.estado,q=E.rit;
 if(dentro(p,RI.bCerrar)||x<10||x>350||y<30||y>630){RI.cerrar();return;}
 if(!q){if(dentro(p,RI.bSalas)){RI.cerrar();CA.abrir();}return;}
 for(let i=0;i<q.sk.length;i++)if(dentro(p,RI.slot(i))){if(!(RI.conf&&RI.conf.i===i&&performance.now()-RI.conf.t<3000)){RI.conf={i,t:performance.now()};aviso={txt:'Toca otra vez para devolverlo al OSARIO',t:1.8};return;}RI.conf=null;if(E.sk.length>=C.alma.almacen){aviso={txt:'El OSARIO está lleno',t:1.8};return;}E.sk.push(q.sk.splice(i,1)[0]);C.guardar();aviso={txt:'Esqueleto devuelto al OSARIO',t:1.6};return;}
 const O=RI.opciones();
 if(O.length>RI.VIS){if(dentro(p,{x:296,y:318,w:40,h:20})&&RI.pag>0){RI.pag--;return;}if(dentro(p,{x:252,y:318,w:40,h:20})&&(RI.pag+1)*RI.VIS<O.length){RI.pag++;return;}}
 for(let i=0;i<RI.VIS;i++){const o=O[RI.pag*RI.VIS+i];if(o&&dentro(p,RI.bBuy(i))){o.compra();return;}}};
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
  if(s){g.save();g.translate(p.x,p.y-12);g.scale((p.x<cx?1:p.x>cx?-1:1)*1.05,1.05);D.esqHuesos(g,{vivo:true,a:-1.95+Math.sin(t*2.4+k)*.22,ropa:s.t==='lanza'||s.t==='arquero'?1:0});g.restore();}}
 // orbe de almas arriba (progreso) con almas que suben
 const ox=cx,oy=y+30,pr=q.p||0;g.save();g.beginPath();g.arc(ox,oy,17,0,7);g.fillStyle='#13201f';g.fill();g.clip();g.fillStyle='#7fe7d6';const lh=34*Math.min(1,.06+pr*.94);g.fillRect(ox-17,oy+17-lh+Math.sin(t*3),34,lh+2);g.restore();
 g.beginPath();g.arc(ox,oy,17,0,7);g.strokeStyle='#c9a227';g.lineWidth=3;g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.beginPath();g.arc(ox,oy,12,Math.PI*1.1,Math.PI*1.45);g.stroke();
 if(on)for(let k=0;k<q.sk.length;k++){const ph=(t*.3+k/3)%1,sx=P[k].x,sy=P[k].y-26;D.alma(g,sx+(ox-sx)*ph+Math.sin(ph*9+k)*4,sy+(oy+14-sy)*ph,.62-.3*ph,t);}
 g.restore();g.beginPath();g.roundRect(x,y,w,h,12);g.strokeStyle='#241309';g.lineWidth=2.4;g.stroke();};
RI.dibujar=function(g,t){const E=C.estado,q=E.rit;g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'RITUAL DE ALMAS',q?'Nivel '+(q.n+1)+'/'+(C.alma.ritual.mejora.length+1)+' · almas: '+E.alm:'Aún no lo has construido');
 if(!q){g.textAlign='center';g.fillStyle='#6a4a2a';g.font='bold 13px sans-serif';g.fillText('El ritual es una sala extra a un lado de tu mazmorra',180,150);
  g.fillStyle='#8a7a5a';g.font='11px sans-serif';for(const[i,l]of['Hasta 3 esqueletos oficiantes invocan almas (muy despacio).','Con almas subes de nivel a tus esqueletos;','con almas y gemas rojas los ascienden.','Los oficiantes no pelean ni dan bonos. No entran jefes.','Se construye y se mueve desde el panel SALAS.'].entries())g.fillText(l,180,184+i*20);
  D.alma(g,180,290,1.6,t);const b=RI.bSalas;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,11);g.fillStyle='#d9a21b';g.fill();g.strokeStyle='#8f640c';g.lineWidth=2;g.stroke();g.fillStyle='#2a1a05';g.font='bold 13px sans-serif';g.fillText('IR A SALAS ('+C.alma.ritual.costo+')',b.x+b.w/2,b.y+27);
  botonX(g,RI.bCerrar);avisoPanel(g,572);return;}
 RI.vista(g,t,24,60,312,112);
 // almas y ritmo
 D.alma(g,42,196,1,t);g.textAlign='left';g.fillStyle='#2a1a05';g.font='bold 22px sans-serif';g.fillText(E.alm,60,205);g.font='bold 9px sans-serif';g.fillStyle='#6a4a2a';g.fillText('ALMAS',60,189);
 const v=RI.ritmo();g.textAlign='right';g.font='bold 11px sans-serif';g.fillStyle='#4a2c14';g.fillText(v?'Próxima alma en '+RI.mmss((1-q.p)/v)+'  ·  1 cada '+RI.mmss(1/v):'Sin oficiantes: no produce',334,193);
 g.beginPath();g.roundRect(116,200,218,10,5);g.fillStyle='#3a3441';g.fill();if(q.p>0){g.beginPath();g.roundRect(117,201,Math.max(6,216*q.p),8,4);g.fillStyle='#7fe7d6';g.fill();}g.strokeStyle='#241309';g.lineWidth=1.4;g.beginPath();g.roundRect(116,200,218,10,5);g.stroke();
 // oficiantes
 g.textAlign='left';g.fillStyle='#6a4a2a';g.font='bold 10px sans-serif';g.fillText('OFICIANTES  '+q.sk.length+'/'+C.alma.max+'   (toca 2 veces para devolver al OSARIO)',26,228);
 for(let i=0;i<C.alma.max;i++){const b=RI.slot(i),s=q.sk[i];g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle=s?'#2b2438':'rgba(60,45,30,.18)';g.fill();
  if(!s){g.setLineDash([5,4]);g.strokeStyle='#8a7a5a';g.lineWidth=1.6;g.stroke();g.setLineDash([]);g.fillStyle='#8a7a5a';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText('vacío',b.x+b.w/2,b.y+b.h/2-2);g.font='8.5px sans-serif';g.fillText('asigna desde OSARIO',b.x+b.w/2,b.y+b.h/2+10);continue;}
  g.save();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.clip();const lg=g.createRadialGradient(b.x+b.w/2,b.y+50,2,b.x+b.w/2,b.y+50,60);lg.addColorStop(0,'rgba(120,240,220,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(b.x,b.y,b.w,b.h);
  g.translate(b.x+b.w/2,b.y+b.h/2+6+Math.sin(t*2+i)*1);g.scale(1.7,1.7);D.esqHuesos(g,{vivo:true,a:-1.95+Math.sin(t*2.4+i)*.22,ropa:s.t==='lanza'||s.t==='arquero'?1:0});g.restore();
  D.alma(g,b.x+b.w-14,b.y+16+Math.sin(t*3+i)*2,.55,t);
  g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.strokeStyle='#b58aff';g.lineWidth=2;g.stroke();g.textAlign='left';g.fillStyle='#e2d0ff';g.font='bold 10px sans-serif';g.fillText('Nv '+s.nv,b.x+6,b.y+b.h-6);
  if(RI.conf&&RI.conf.i===i&&performance.now()-RI.conf.t<3000){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle='rgba(120,20,20,.78)';g.fill();g.strokeStyle='#ff8a7a';g.lineWidth=2.4;g.stroke();g.textAlign='center';g.fillStyle='#fff';g.font='bold 11px sans-serif';g.fillText('¿Devolver?',b.x+b.w/2,b.y+b.h/2-4);g.font='9.5px sans-serif';g.fillText('toca otra vez',b.x+b.w/2,b.y+b.h/2+11);}}
 // opciones / mejoras del ritual (espacio para más: se paginan de 4 en 4)
 const O=RI.opciones();g.textAlign='left';g.fillStyle='#6a4a2a';g.font='bold 10px sans-serif';g.fillText('OPCIONES DEL RITUAL',26,332);
 if(O.length>RI.VIS){const pg=Math.ceil(O.length/RI.VIS);g.textAlign='right';g.fillStyle='#4a2c14';g.fillText((RI.pag+1)+'/'+pg,246,332);for(const[bx,ch,on]of[[252,'▼',(RI.pag+1)*RI.VIS<O.length],[296,'▲',RI.pag>0]]){g.beginPath();g.roundRect(bx,318,40,20,6);g.fillStyle=on?'#d9a21b':'#b4ac98';g.fill();g.fillStyle='#2a1a05';g.textAlign='center';g.fillText(ch,bx+20,332);}}
 for(let i=0;i<RI.VIS;i++){const o=O[RI.pag*RI.VIS+i],c=RI.card(i);
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,10);
  if(!o){g.fillStyle='rgba(60,45,30,.12)';g.fill();g.setLineDash([5,4]);g.strokeStyle='#8a7a5a';g.lineWidth=1.4;g.stroke();g.setLineDash([]);g.textAlign='center';g.fillStyle='#9a8a6a';g.font='bold 10px sans-serif';g.fillText('Espacio para futuras opciones del ritual',c.x+c.w/2,c.y+c.h/2+3);continue;}
  const mx=o.costo===null,ok=!mx&&E.oro>=o.costo.oro&&E.alm>=o.costo.alm;
  g.fillStyle='#f4ead0';g.fill();g.strokeStyle='#7a5a34';g.lineWidth=1.8;g.stroke();
  g.textAlign='left';g.fillStyle='#4a2c14';g.font='bold 12px sans-serif';g.fillText(o.n,c.x+10,c.y+17);g.font='10px sans-serif';g.fillStyle='#7a5a3a';g.fillText(o.d,c.x+10,c.y+30);
  for(let k=0;k<=o.max;k++){g.beginPath();g.arc(c.x+14+k*13,c.y+43,4,0,7);g.fillStyle=k<=o.nivel?'#7a4ac0':'#cdbf98';g.fill();g.strokeStyle='#4a2c14';g.lineWidth=1;g.stroke();}
  g.fillStyle='#4a2c14';g.font='bold 10px sans-serif';g.fillText(o.efecto,c.x+14+(o.max+1)*13+4,c.y+46);
  const b=RI.bBuy(i);g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=mx?'#8a8270':ok?'#4a2670':'#6a6272';g.fill();g.strokeStyle=mx?'#5a544e':ok?'#c88aff':'#8a8290';g.lineWidth=1.8;g.stroke();
  g.textAlign='center';g.fillStyle='#fff';if(mx){g.font='bold 10px sans-serif';g.fillText('MÁXIMO',b.x+b.w/2,b.y+22);}else{g.font='bold 9px sans-serif';g.fillText('MEJORAR',b.x+b.w/2,b.y+11);D.moneda(g,b.x+10,b.y+26,.7);g.textAlign='left';g.font='bold 9px sans-serif';g.fillStyle=E.oro>=o.costo.oro?'#ffe27a':'#ff9a8a';g.fillText(o.costo.oro>=1000?Math.round(o.costo.oro/1000)+'k':o.costo.oro,b.x+17,b.y+29);D.alma(g,b.x+48,b.y+24,.38,t);g.fillStyle=E.alm>=o.costo.alm?'#aef5e8':'#ff9a8a';g.fillText(o.costo.alm,b.x+56,b.y+29);}}
 botonX(g,RI.bCerrar);avisoPanel(g,572);};

// ===== OSARIO (panel de esqueletos): guarda todos los esqueletos reclutados; aquí se activan, van al ritual, suben de nivel y ascienden. =====
const SK={abierto:false,sel:null,bCerrar:{x:110,y:582,w:140,h:32},bNiv:{x:24,y:496,w:312,h:32},bUso:{x:24,y:532,w:154,h:32},bRit:{x:182,y:532,w:154,h:32}};
SK.abrir=()=>{SK.abierto=true;SK.sel=null;};SK.cerrar=()=>{SK.abierto=false;SK.sel=null;C.guardar();};
SK.items=function(){const E=C.estado,L=[];for(let i=0;i<E.esb;i++)L.push({loc:'es',i});if(E.rit)E.rit.sk.forEach((q,i)=>L.push({loc:'ri',i}));E.sk.forEach((q,i)=>L.push({loc:'sk',i}));return L;};
SK.rec=function(it){const E=C.estado;if(it.loc==='sk')return E.sk[it.i];if(it.loc==='ri')return E.rit&&E.rit.sk[it.i];const i=it.i;
 return{get t(){return E.tip[i]||'soldado';},get nv(){return E.niv[i]||1;},set nv(v){E.niv[i]=v;},get as(){return E.asc[i]||0;},set as(v){E.asc[i]=v;}};};
SK.card=k=>({x:25+(k%5)*63,y:92+Math.floor(k/5)*58,w:58,h:54});
SK.igual=(a,b)=>!!a&&!!b&&a.loc===b.loc&&a.i===b.i;
SK.refresca=function(it){if(it.loc!=='es')return;const e=es[it.i],E=C.estado;if(!e)return;const f=e.vida/e.vidaMax;e.lv=C.lvMult(E.niv[it.i]||1);e.vidaMax=Math.round(e.E.vida*e.lv);e.vida=Math.max(1,Math.round(e.vidaMax*f));};
SK.nivel=function(){const E=C.estado,it=SK.sel,r=it&&SK.rec(it);if(!r)return;const tope=C.tope(r.as);
 if(r.nv<tope){const c=C.alma.costoNivel(r.nv);if(E.alm<c){aviso={txt:'Te faltan almas: '+(c-E.alm),t:1.8};return;}E.alm-=c;r.nv++;SK.refresca(it);C.guardar();S.sala();aviso={txt:'¡Nivel '+r.nv+'!',t:1.6};return;}
 if(r.as>=C.alma.maxAsc){aviso={txt:'Ascensión máxima',t:1.6};return;}const a=C.alma.ascenso(r.as);
 if(E.alm<a.alm){aviso={txt:'Te faltan almas: '+(a.alm-E.alm),t:1.8};return;}if(C.gem.n<a.gem){aviso={txt:'Te faltan gemas rojas: '+(a.gem-C.gem.n),t:1.8};return;}
 E.alm-=a.alm;C.gem.n-=a.gem;C.guardarGem();r.nv=1;r.as++;SK.refresca(it);C.guardar();S.despierta();aviso={txt:'¡Ascendido! Nivel 1, tope '+C.tope(r.as),t:2.4};};
SK.uso=function(){const E=C.estado,it=SK.sel;if(!it)return;
 if(it.loc==='sk'){const o=CU.libre();if(E.esb>=C.cuerpo.esbirros||o===null){aviso={txt:'No hay lugar: máx 2 por sala y 1 que te siga',t:2};return;}C.esbAnade(E.sk.splice(it.i,1)[0],o);esbirrosNuevos();aviso={txt:'Esqueleto activado (ve a ESQUELETOS para ordenarlo)',t:2.2};}
 else{if(E.sk.length>=C.alma.almacen){aviso={txt:'El OSARIO está lleno',t:1.8};return;}E.sk.push(it.loc==='es'?C.esbQuita(it.i):E.rit.sk.splice(it.i,1)[0]);if(it.loc==='es')esbirrosNuevos();aviso={txt:'Guardado en el OSARIO',t:1.6};}
 SK.sel=null;C.guardar();};
SK.ritual=function(){const E=C.estado,it=SK.sel,q=E.rit;if(!it||it.loc==='ri')return;
 if(!q){aviso={txt:'Primero construye el RITUAL DE ALMAS',t:2};return;}if(q.sk.length>=C.alma.max){aviso={txt:'El ritual está lleno ('+C.alma.max+')',t:1.8};return;}
 const r=SK.rec(it);if(r.t==='jefe'){aviso={txt:'Los jefes no entran al ritual',t:1.8};return;}
 q.sk.push(it.loc==='sk'?E.sk.splice(it.i,1)[0]:C.esbQuita(it.i));if(it.loc==='es')esbirrosNuevos();SK.sel=null;C.guardar();aviso={txt:'Esqueleto al ritual: no pelea ni da bonos',t:2};};
SK.tocar=function(x,y){const p={x,y},L=SK.items();
 if(dentro(p,SK.bCerrar)||x<10||x>350||y<30||y>630){SK.cerrar();return;}
 if(SK.sel){if(dentro(p,SK.bNiv)){SK.nivel();return;}if(dentro(p,SK.bUso)){SK.uso();return;}if(dentro(p,SK.bRit)){SK.ritual();return;}}
 for(let k=0;k<L.length;k++)if(dentro(p,SK.card(k))){SK.sel=SK.igual(SK.sel,L[k])?null:L[k];return;}
 if(y<486)SK.sel=null;};
SK.nombre=t=>t==='lanza'?'Lancero':t==='arquero'?'Arquero':t==='jefe'?'Jefe':'Soldado';
SK.dibujar=function(g,t){const E=C.estado,L=SK.items();g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'OSARIO','Tus esqueletos · '+E.sk.length+'/'+C.alma.almacen+' guardados · almas: '+E.alm);
 if(!L.length){g.textAlign='center';g.fillStyle='#8a7a5a';g.font='bold 12px sans-serif';g.fillText('Aún no tienes esqueletos',180,130);g.font='11px sans-serif';g.fillText('Abre un cuerpo viejo (oleada 5+) y elige ESQUELETO',180,150);}
 L.forEach((it,k)=>{const c=SK.card(k),r=SK.rec(it),sel=SK.igual(SK.sel,it);
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.fillStyle=it.loc==='ri'?'#2b2438':'#3a3441';g.fill();
  g.save();g.clip();const lg=g.createRadialGradient(c.x+c.w/2,c.y+30,2,c.x+c.w/2,c.y+30,40);lg.addColorStop(0,it.loc==='ri'?'rgba(120,240,220,.3)':'rgba(125,255,138,.2)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(c.x,c.y,c.w,c.h);
  g.translate(c.x+c.w/2-2,c.y+c.h/2+6+(sel?Math.sin(t*8)*-1:0));g.scale(1.15,1.15);D.esqHuesos(g,it.loc==='ri'?{vivo:true,a:-1.95,ropa:r.t==='lanza'||r.t==='arquero'?1:0}:{vivo:true,a:-.35,lanza:r.t==='lanza',jefe:r.t==='jefe',arq:r.t==='arquero'});g.restore();
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,9);g.strokeStyle=sel?'#ffd35c':'#241309';g.lineWidth=sel?3.2:1.8;g.stroke();
  g.textAlign='right';g.fillStyle='#fff';g.font='bold 10px sans-serif';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=3;g.strokeText('Nv '+r.nv,c.x+c.w-4,c.y+c.h-5);g.fillText('Nv '+r.nv,c.x+c.w-4,c.y+c.h-5);
  for(let a=0;a<r.as;a++){g.fillStyle='#ffd35c';g.beginPath();g.arc(c.x+8+a*7,c.y+8,2.8,0,7);g.fill();g.strokeStyle='#8f640c';g.lineWidth=1;g.stroke();}
  if(it.loc!=='sk'){g.beginPath();g.roundRect(c.x+3,c.y+c.h-16,16,13,5);g.fillStyle=it.loc==='ri'?'#7a4ac0':'#2f9a3a';g.fill();g.fillStyle='#fff';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText(it.loc==='ri'?'R':'E',c.x+11,c.y+c.h-6);}});
 g.textAlign='left';g.fillStyle='#6a4a2a';g.font='9.5px sans-serif';g.fillText('E = pelea · R = oficiante del ritual · ● = ascensión',22,470);
 const it=SK.sel,r=it&&SK.rec(it);
 g.beginPath();g.roundRect(20,476,320,100,10);g.fillStyle='rgba(60,45,30,.2)';g.fill();
 if(!r){g.textAlign='center';g.fillStyle='#8a7a5a';g.font='bold 11px sans-serif';g.fillText('Toca un esqueleto para ver sus opciones',180,530);}
 else{const tope=C.tope(r.as),lleno=r.nv>=tope,asc=lleno?C.alma.ascenso(r.as):null,cn=lleno?0:C.alma.costoNivel(r.nv);
  g.textAlign='left';g.fillStyle='#4a2c14';g.font='bold 12px sans-serif';g.fillText(SK.nombre(r.t)+'  ·  Nv '+r.nv+' / '+tope+(r.as?'  ·  Ascensión '+r.as:''),28,490);
  g.font='10px sans-serif';g.textAlign='right';g.fillStyle='#6a4a2a';g.fillText('vida y daño x'+C.lvMult(r.nv).toFixed(2),332,490);
  {const b=SK.bNiv,ok=lleno?(r.as<C.alma.maxAsc&&E.alm>=asc.alm&&C.gem.n>=asc.gem):E.alm>=cn;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=ok?(lleno?'#c27a1a':'#4a2670'):'#3a3441';g.fill();g.strokeStyle=ok?(lleno?'#ffd35c':'#c88aff'):'#6a6272';g.lineWidth=2;g.stroke();
   g.textAlign='left';g.fillStyle=ok?'#fff':'#8a8290';g.font='bold 11px sans-serif';
   if(lleno&&r.as>=C.alma.maxAsc){g.textAlign='center';g.fillText('ASCENSIÓN MÁXIMA',b.x+b.w/2,b.y+20);}
   else if(lleno){g.fillText('ASCENDER (vuelve a Nv 1, tope '+C.tope(r.as+1)+')',b.x+8,b.y+13);D.alma(g,b.x+16,b.y+22,.4,t);g.font='bold 10px sans-serif';g.fillStyle=E.alm>=asc.alm?'#aef5e8':'#ff9a8a';g.fillText(asc.alm+' almas',b.x+26,b.y+27);g.fillStyle=C.gem.n>=asc.gem?'#ffd8dc':'#ff9a8a';D.gema(g,b.x+104,b.y+22,null,1.3);g.fillText(asc.gem+' gemas rojas',b.x+112,b.y+27);}
   else{g.fillText('SUBIR A NIVEL '+(r.nv+1),b.x+8,b.y+20);D.alma(g,b.x+b.w-72,b.y+17,.5,t);g.textAlign='right';g.fillStyle=E.alm>=cn?'#aef5e8':'#ff9a8a';g.fillText(cn+' almas',b.x+b.w-8,b.y+21);}}
  {const b=SK.bUso,lab=it.loc==='sk'?'ACTIVAR (pelea)':'GUARDAR';g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle='#2f6a3a';g.fill();g.strokeStyle='#7dff8a';g.lineWidth=2;g.stroke();g.textAlign='center';g.fillStyle='#e8ffe8';g.font='bold 11px sans-serif';g.fillText(lab,b.x+b.w/2,b.y+20);}
  {const b=SK.bRit,ok=it.loc!=='ri'&&r.t!=='jefe';g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=ok?'#3b2a66':'#3a3441';g.fill();g.strokeStyle=ok?'#b58aff':'#6a6272';g.lineWidth=2;g.stroke();g.textAlign='center';g.fillStyle=ok?'#e2d0ff':'#8a8290';g.font='bold 11px sans-serif';g.fillText(it.loc==='ri'?'EN EL RITUAL':r.t==='jefe'?'JEFE: NO ENTRA':'AL RITUAL',b.x+b.w/2,b.y+20);}}
 botonX(g,SK.bCerrar);avisoPanel(g,470);};
