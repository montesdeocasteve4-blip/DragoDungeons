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
 cal:(g,x,y)=>{g.save();g.translate(x,y);g.beginPath();g.roundRect(-8,-9,16,18,3);g.fillStyle='#2b2630';g.fill();g.strokeStyle='#9aa3ab';g.lineWidth=1.6;g.stroke();g.strokeStyle='#c4ccd4';g.lineWidth=1.8;g.lineCap='round';for(const q of[-4,0,4]){g.beginPath();g.moveTo(q,-7);g.lineTo(q,7);g.stroke();}g.beginPath();g.moveTo(-8,-1);g.lineTo(8,-1);g.stroke();g.restore();},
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
 const i=EQ.sel,t=E.tip[i]||'soldado';C.gem.pm--;C.guardarGem();E.ord.splice(i,1);E.tip.splice(i,1);E.esb--;E.pris.push({t});EQ.sel=null;esbirrosNuevos();C.guardar();S.reja();aviso={txt:'¡Vuelve a la vida… como preso!',t:2.4};};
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
CA.mover=null;CA.abrir=()=>{CA.abierto=true;CA.mover=null;};CA.cerrar=()=>{CA.abierto=false;CA.mover=null;};
CA.fila=v=>({x:30,y:92+v*44,w:300,h:40});
CA.btn=(v,sd)=>{const f=CA.fila(v);return sd===0?{x:f.x,y:f.y,w:106,h:f.h}:{x:f.x+f.w-106,y:f.y,w:106,h:f.h};};
CA.celda=i=>({x:24+(i%4)*79,y:92+C.estado.salas*44+30+Math.floor(i/4)*60,w:74,h:56});
CA.vb=c=>({x:c.x+2,y:c.y+2,w:22,h:20});
CA.veneno=function(i){const E=C.estado,q=E.pris[i],o=CU.libre();if(C.gem.ve<1){aviso={txt:'No tienes veneno (tienda de gemas)',t:2};return;}if(E.esb>=C.cuerpo.esbirros||o===null){aviso={txt:'No hay lugar para otro esqueleto',t:2};return;}
 C.gem.ve--;C.guardarGem();E.ord.push(o);E.tip.push(q.t||'soldado');E.esb++;E.pris.splice(i,1);esbirrosNuevos();C.guardar();S.despierta();aviso={txt:'¡Envenenado! Vuelve como esbirro',t:2.4};};
CA.tocar=function(x,y){const p={x,y},E=C.estado,n=E.salas;
 if(dentro(p,CA.bCerrar)||x<10||x>350||y<30||y>630){CA.cerrar();return;}
 for(let v=0;v<n;v++)for(const sd of[0,1])if(dentro(p,CA.btn(v,sd))){const r=n-1-v,i=E.cal.findIndex(q=>q.r===r&&q.s===sd);
   if(i>=0){CA.mover=CA.mover===i?null:i;aviso=CA.mover===null?{txt:'Movimiento cancelado',t:1.2}:{txt:'Toca el lado donde lo quieres (gratis)',t:2};return;}
   if(CA.mover!==null){moverCal(CA.mover,r,sd);CA.mover=null;return;}
   comprarCal(r,sd);return;}
 for(let i=0;i<E.pris.length;i++)if(dentro(p,CA.vb(CA.celda(i)))){CA.veneno(i);return;}
 E.pris.forEach((q,i)=>{const c=CA.celda(i);if(dentro(p,{x:c.x+c.w-22,y:c.y,w:22,h:22})){E.pris.splice(i,1);C.guardar();aviso={txt:'Preso liberado',t:1.4};}});};
CA.dibujar=function(g,t){const E=C.estado,n=E.salas,B=C.prisBono(),cap=E.cal.length*3,max=E.cal.length>=C.prision.max,cost=max?0:C.prision.costo[E.cal.length];g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 marco(g,{x:12,y:46,w:336,h:584},'CALABOZOS','Toca uno hecho para moverlo · '+E.cal.length+'/'+C.prision.max);
 for(let v=0;v<n;v++){const f=CA.fila(v),r=n-1-v,cy=f.y+f.h/2;
  g.beginPath();g.roundRect(f.x+112,f.y+4,f.w-224,f.h-8,8);g.fillStyle='#cdbf98';g.fill();g.strokeStyle='#7a5a34';g.lineWidth=1.6;g.stroke();g.textAlign='center';g.fillStyle='#4a2c14';g.font='bold 9px sans-serif';g.fillText('SALA',180,cy-3);g.font='bold 15px sans-serif';g.fillText(r+1,180,cy+13);
  for(const sd of[0,1]){const b=CA.btn(v,sd),on=E.cal.some(q=>q.r===r&&q.s===sd),sel=on&&CA.mover!==null&&E.cal[CA.mover].r===r&&E.cal[CA.mover].s===sd,mv=!on&&CA.mover!==null,ok=mv||(!max&&E.oro>=cost);
   g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);let gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,sel?'#1f4a66':on?'#4a3a10':ok?'#f4ead0':'#cfc7b4');gr.addColorStop(1,sel?'#173a50':on?'#3a2c0a':ok?'#dccca2':'#b4ac98');g.fillStyle=gr;g.fill();g.strokeStyle=sel?'#7fd0ff':on?'#f2c230':ok?(mv?'#2f7a3a':'#8f640c'):'#8a8270';g.lineWidth=2;g.stroke();
   const ax=sd===0?b.x+16:b.x+b.w-16,dd=sd===0?-1:1;g.fillStyle=on?'#ffe9b8':'#4a2c14';g.beginPath();g.moveTo(ax-dd*5,b.y+b.h/2-8);g.lineTo(ax+dd*7,b.y+b.h/2);g.lineTo(ax-dd*5,b.y+b.h/2+8);g.closePath();g.fill();
   g.textAlign='center';const mx=b.x+b.w/2+(sd===0?8:-8);
   if(on){g.fillStyle=sel?'#d6f1ff':'#ffe9b8';g.font='bold 10px sans-serif';g.fillText(sel?'MOVIENDO…':'CALABOZO',mx,b.y+b.h/2+4);}
   else if(mv){g.fillStyle='#2f6a1e';g.font='bold 10px sans-serif';g.fillText('MOVER AQUÍ',mx,b.y+b.h/2+4);}
   else if(max&&!mv){g.fillStyle='#8a8270';g.font='bold 9px sans-serif';g.fillText('MÁXIMO',mx,b.y+b.h/2+3);}
   else{D.moneda(g,mx-14,b.y+b.h/2,1);g.fillStyle=ok?'#4a2c14':'#8a2a20';g.font='bold 13px sans-serif';g.textAlign='left';g.fillText(cost,mx-5,b.y+b.h/2+5);}}}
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
