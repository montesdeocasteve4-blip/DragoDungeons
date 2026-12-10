// ===== MENÚ NUEVO: barra de arriba (vida, daño, oro, ola), MENÚ por secciones, BESTIARIO, EVENTOS (colección) y AJUSTES =====
// - Un solo botón MENÚ abre el menú con las secciones agrupadas (MAZMORRA / EJÉRCITO / COLECCIÓN / PROGRESO). Cada sección SOLO aparece cuando se desbloquea en el juego real.
// - Aviso rojo "!" solo cuando hay algo NUEVO que hacer en esa sección (se apaga al entrar). Se guarda en C.gem.mn (KG(SLOT)).
// - AJUSTES (engranaje): cosas que no son del juego (sonido, partidas, modo TEST y forzar eventos).
// - Añadir una sección = una entrada en MN.secs. Añadir un héroe/esbirro al bestiario = una entrada en MN.tipos (las estadísticas salen solas de config.js). Añadir un evento = ya sale solo de EV.lista.
const MN={v:null,desde:null,tab:0,pg:0,bCerrar:{x:110,y:578,w:140,h:34},bVolver:{x:14,y:38,w:34,h:30}};
IN.bTienda={x:8,y:42,w:92,h:28};IN.bMenu={x:106,y:42,w:196,h:28};IN.bAj={x:308,y:42,w:44,h:28};IN.bCompra={x:-99,y:-99,w:0,h:0};
const mOla=()=>Math.max(C.gem.maxOla||0,C.estado.oleada);
MN.cq=()=>{const m=MN.d();m.cq=m.cq||{v:0,d:0,g:0};return m.cq;}; // marcador del modo Conquista
MN.d=()=>{const m=C.gem.mn=C.gem.mn||{};m.v=m.v||{};m.b=m.b||{};return m;}; // v = lo que ya viste de cada sección, b = veces que te encontraste con cada héroe/esbirro/evento

// ---------- Descubrimientos (bestiario y eventos) ----------
MN.tipos=[ // id = tipo de héroe/esbirro del juego. h/e = config del héroe / del esbirro (null = aún no tiene forma de esbirro). ef = banderas para dibujar al esbirro
 {id:'soldado',n:'Soldado',d:'Cuerpo a cuerpo. El héroe más común.',h:()=>C.heroe,e:()=>C.esbirro,ef:{}},
 {id:'lanza',n:'Lancero',d:'Ataca desde media distancia, detrás de la primera línea.',h:()=>C.lancero,e:()=>C.esbirroL,ef:{lanza:true}},
 {id:'arquero',n:'Arquero',d:'Dispara flechas desde lejos y busca un ángulo libre.',h:()=>C.arquero,e:()=>C.esbirroA,ef:{arq:true}},
 {id:'escudo',n:'Escudero',d:'Mucha vida. Se planta entre el enemigo y sus arqueros.',h:()=>C.escudero,e:()=>C.esbirroE,ef:{esc:true}},
 {id:'jefe',n:'Héroe jefe',d:'Grande y fuerte. Aparece cada tanto en la Conquista.',h:()=>C.jefe,e:()=>C.esbirroJ,ef:{jefe:true},k:2.1},
 {id:'jefeL',n:'Super lancero',d:'Lanza legendaria: su estocada atraviesa todo en línea. Dirige lanceros de élite.',h:()=>C.jefeL,e:()=>C.esbirroJL,ef:{jefe:true,lanza:true},k:2.1},
 {id:'mago',n:'Mago',d:'Aventurero con hechizos: orbes lentos con más daño y un poco de daño en área.',h:()=>C.mago,e:()=>C.esbirroM,ef:{arq:true,mag:true}},
 {id:'jefeA',n:'Super arquero',d:'Arco rúnico: ráfagas de 3 flechas de luz. Sus escuderos se llevan casi todo el daño: rómpelos primero.',h:()=>C.jefeA,e:()=>C.esbirroJA,ef:{jefe:true,arq:true},k:2.1},
 {id:'jefeE',n:'Jefe escudero',d:'Enorme y muy resistente. Protege a sus arqueros.',h:()=>C.jefeE,e:()=>C.esbirroJE,ef:{jefe:true,esc:true},k:2.1},
 {id:'asedio',n:'Tortuga de asedio',d:'Evento: caja con ruedas con arqueros y espadachines dentro. Lenta y muy resistente; al romperla salen heridos.',h:()=>({vida:Math.round(C.heroe.vida*AS.vidaX),dano:Math.round(C.heroe.dano*AS.danoX),vel:AS.vel}),e:null,dib:(g,t)=>{g.scale(.72,.72);AS.dibujar(g,{x:0,y:16,face:1,t:t,flash:0,rueda:t*6,st:0,sh:[0,0,0],arq:[1,1,1],vida:1,vidaMax:1,muerto:false});}},
 {id:'bufon',n:'El Bufón',d:'Evento: se teletransporta y gasta bromas. Poca vida, pero difícil de atrapar.',h:()=>({vida:Math.round(C.heroe.vida*.55),dano:'bromas',vel:BU.vel}),e:null},
 {id:'jugador',n:'The player',d:'Esquiva, hace dash, lanza dagas, se cura y aprende de tus ataques.',h:()=>C.jugador,e:null}
];
MN.tipo=id=>MN.tipos.find(q=>q.id===id);
MN.visto=(k,id)=>{if(C.modo!=='normal'||DG.activo())return;const m=MN.d(),key=k+':'+id,n=m.b[key]||0;m.b[key]=n+1;
 if(!n){C.guardarGem();const nom=k==='v'?(EV.lista.find(q=>q.id===id)||{}).nombre:(MN.tipo(id)||{}).n;if(nom)aviso={txt:(k==='v'?'Evento descubierto: ':'Nuevo en el bestiario: ')+nom,t:2.8};}};
MN.sabe=(k,id)=>!!MN.d().b[k+':'+id];
MN.cuenta=k=>Object.keys(MN.d().b).filter(q=>q[0]===k).length;
MN.total=k=>k==='v'?EV.lista.length:MN.tipos.filter(q=>k==='h'||q.e).length;

// ---------- Secciones (se muestran solo cuando se desbloquean en el juego real) ----------
// g = grupo, des() = ¿desbloqueada?, nv() = cuántas cosas hay (aviso si sube desde la última vez que entraste), cond() = condición extra del aviso
MN.grupos=['MAZMORRA','EJÉRCITO','COLECCIÓN','PROGRESO'];
MN.secs=[
 {id:'salas',g:0,n:'Salas',ic:'sa',des:()=>true,est:()=>C.estado.salas+' de '+C.eco.max,cond:()=>(C.estado.salas<C.eco.max&&C.estado.oro>=C.costo())||ARB.nuevas(),abre:()=>{CA.solo=true;CA.abrir(0);}},
 {id:'mochila',g:0,n:'Mochila',ic:'mo',des:()=>C.estado.inv.length>0||C.estado.deco.length>0,est:()=>C.estado.inv.length+(C.estado.inv.length===1?' guardado':' guardados'),nv:()=>C.estado.inv.length,abre:()=>MO.abrir()},
 {id:'arbol',g:0,n:'Árbol divino',ic:'ar',des:()=>!!C.estado.arb,est:()=>ARB.lista()?'¡Fruta lista!':'+'+(C.estado.arb?C.estado.arb.b:0)+' vida máx',cond:()=>ARB.lista(),abre:()=>ARB.abrir()},
 {id:'ritual',g:0,n:'Ritual',ic:'ri',des:()=>!!C.estado.rit,est:()=>(C.estado.alm|0)+' almas',nv:()=>C.estado.alm>=20?C.estado.alm:0,abre:()=>RI.abrir()},
 {id:'esbirros',g:1,n:'Esbirros',ic:'eq',des:()=>C.estado.cuerpos.length>0||C.estado.esb>0||C.estado.pris.length>0||C.estado.sk.length>0,est:()=>C.estado.esb+' peleando',nv:()=>C.estado.esb,abre:()=>{CA.solo=true;CA.abrir(1);}},
 {id:'almacen',g:1,n:'Almacén',ic:'sk',des:()=>C.estado.sk.length>0||!!C.estado.rit||mOla()>=5,est:()=>C.estado.sk.length+' / '+C.alma.almacen,nv:()=>C.estado.sk.length,abre:()=>SK.abrir()},
 {id:'presos',g:1,n:'Presos',ic:'cal',des:()=>C.estado.cal.length>0||C.estado.pris.length>0,est:()=>C.estado.pris.length+' presos',nv:()=>C.estado.pris.length,abre:()=>{CA.solo=true;CA.abrir(2);}},
 {id:'bestiario',g:2,n:'Bestiario',ic:'be',des:()=>MN.cuenta('h')+MN.cuenta('e')>0,est:()=>(MN.cuenta('h')+MN.cuenta('e'))+' de '+(MN.total('h')+MN.total('e')),nv:()=>MN.cuenta('h')+MN.cuenta('e'),abre:()=>{MN.v='bes';MN.tab=0;MN.pg=0;}},
 {id:'eventos',g:2,n:'Eventos',ic:'ev',des:()=>mOla()>=2||MN.cuenta('v')>0,est:()=>MN.cuenta('v')+' de '+MN.total('v'),nv:()=>MN.cuenta('v'),abre:()=>{MN.v='evs';MN.pg=0;}},
 {id:'mascotas',g:2,n:'Mascotas',ic:'pe',des:()=>C.gem.pets.length>0||!!C.gem.desbl,est:()=>C.gem.petOn?'Equipada':C.gem.pets.length+' tuyas',nv:()=>C.gem.pets.length,cond:()=>C.gem.petOn==='',abre:()=>MA.abrir()},
 {id:'misiones',g:3,n:'Misiones',ic:'mi',des:()=>true,est:()=>MI.fin()?'¡Todas!':'Misión '+(MI.d().i+1)+' de '+MI.lista.length,cond:()=>MI.reclamable(),abre:()=>MI.abrir()},
 {id:'conquista',g:3,n:'Conquista',ic:'sa',des:()=>DG.desbl()||!!C.gem.desbl,est:()=>MN.cq().v+' victorias',abre:()=>DM.abrir()},
 {id:'stats',g:3,n:'Datos',ic:'st',des:()=>mOla()>=2,est:()=>'Daño x'+(Math.round((dr.mult||1)*10)/10).toFixed(1),abre:()=>ST.abrir()}
];
MN.sec=id=>MN.secs.find(s=>s.id===id);
MN.alerta=s=>{if(!s.des()||(!s.nv&&!s.cond))return false;let ok=true;if(s.nv){const m=MN.d().v,n=s.nv();if(m[s.id]===undefined)m[s.id]=0;if(n<m[s.id])m[s.id]=n;ok=n>m[s.id];}return ok&&(!s.cond||s.cond());};
MN.hayAlerta=()=>MN.secs.some(MN.alerta);
MN.abre=id=>{const s=MN.sec(id);if(!s||!s.des()){aviso={txt:'Aún no lo has desbloqueado',t:1.8};return;}
 MN.v=null;MN.desde=id;if(s.nv)MN.d().v[id]=s.nv();s.abre();};
MN.cerrar=()=>{MN.v=null;MN.desde=null;};
MN.volv=()=>MN.desde!==null&&(MN.v==='bes'||MN.v==='evs'||DM.abierto||CA.abierto||SK.abierto||RI.abierto||MO.abierto||MA.abierto||ARB.abierto||MI.abierto||ST.abierto);
MN.volver=()=>{if(DM.abierto)DM.cerrar();if(CA.abierto)CA.cerrar();if(SK.abierto)SK.cerrar();if(RI.abierto)RI.cerrar();if(MO.abierto)MO.cerrar();if(MA.abierto)MA.cerrar();if(ARB.abierto)ARB.cerrar();if(MI.abierto)MI.cerrar();if(ST.abierto)ST.cerrar();MN.v='hub';MN.desde=null;};

// ---------- Utilidades de dibujo ----------
MN.wrap=(g,txt,w)=>{const ws=txt.split(' '),L=[];let c='';for(const q of ws){const t=c?c+' '+q:q;if(g.measureText(t).width>w&&c){L.push(c);c=q;}else c=t;}if(c)L.push(c);return L;};
MN.num=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n>=1e5?Math.round(n/1e3):(n/1e3).toFixed(1))+'K':String(Math.round(n));
MN.punto=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r||8,0,7);g.fillStyle='#e0382c';g.fill();g.strokeStyle='#fff';g.lineWidth=1.6;g.stroke();fx(g,'!',x,y+3.6,'#fff',(r||8)+2,'center','rgba(80,10,6,.8)');}; // aviso: algo nuevo por hacer
const sombra=(g,b,r)=>{g.beginPath();g.roundRect(b.x,b.y+3,b.w,b.h,r);g.fillStyle='rgba(0,0,0,.28)';g.fill();};
MN.tarjeta=(g,b,col)=>{sombra(g,b,12);g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,12);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,col?col[0]:'#6a4326');gr.addColorStop(1,col?col[1]:'#3f2614');g.fillStyle=gr;g.fill();g.strokeStyle=col?col[2]:'#241309';g.lineWidth=2;g.stroke();g.strokeStyle='rgba(255,220,150,.22)';g.lineWidth=1;g.beginPath();g.roundRect(b.x+2,b.y+2,b.w-4,b.h-4,10);g.stroke();};
// Iconos nuevos (los demás están en HUDIC, paneles.js)
Object.assign(HUDIC,{
 be:(g,x,y)=>{g.save();g.translate(x,y);g.fillStyle='#7a2f2a';g.strokeStyle='#3a1210';g.lineWidth=1.4;g.beginPath();g.roundRect(-8,-9,16,18,2.5);g.fill();g.stroke();g.fillStyle='#f2c230';g.fillRect(-8,-9,3,18);g.fillStyle='#ecdcb2';g.beginPath();g.arc(2,-1.5,4.2,0,7);g.fill();g.fillRect(-.3,2,4.6,3.4);g.fillStyle='#3a1210';g.fillRect(.2,-2.6,1.7,1.9);g.fillRect(3.2,-2.6,1.7,1.9);g.restore();},
 ev:(g,x,y)=>{g.save();g.translate(x,y);g.fillStyle='#ffb84a';g.strokeStyle='#8a4a08';g.lineWidth=1.4;g.lineJoin='round';g.beginPath();g.moveTo(3,-10);g.lineTo(-7,2);g.lineTo(-1,2);g.lineTo(-4,10);g.lineTo(7,-3);g.lineTo(1,-3);g.closePath();g.fill();g.stroke();g.restore();},
 aj:(g,x,y)=>{g.save();g.translate(x,y);g.fillStyle='#d8d2c4';g.strokeStyle='#4a4438';g.lineWidth=1.3;g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?6:9;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();g.stroke();g.beginPath();g.arc(0,0,3,0,7);g.fillStyle='#4a4438';g.fill();g.restore();},
 mn:(g,x,y)=>{g.save();g.translate(x,y);g.fillStyle='#fff3c8';g.strokeStyle='#6a440a';g.lineWidth=1.2;for(const[a,b]of[[-8,-8],[1,-8],[-8,1],[1,1]]){g.beginPath();g.roundRect(a,b,7,7,2);g.fill();g.stroke();}g.restore();}
});

// ---------- BARRA DE ARRIBA ----------
MN.corazon=(g,x,y,s,col)=>{g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,5);g.bezierCurveTo(-9,-1,-6,-8,0,-3);g.bezierCurveTo(6,-8,9,-1,0,5);g.fillStyle=col;g.fill();g.strokeStyle='rgba(20,6,4,.9)';g.lineWidth=1.4;g.stroke();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(-3,-2.4,1.6,1,-.6,0,7);g.fill();g.restore();};
MN.hud=function(g){MN.tutTick();
 const esb=dr.esb,pct=Math.max(0,Math.min(1,dr.vida/dr.vidaMax)),low=pct<.25&&!esb;
 // VIDA: panel con icono, nombre y barra con números
 g.beginPath();g.roundRect(8,5,152,32,11);g.fillStyle='#1d1a22';g.fill();g.strokeStyle=low?'#ff5a4a':esb?'#a8b0a8':'#54bc5a';g.lineWidth=2.2;g.stroke();
 if(esb)D.craneo(g,23,21,8);else MN.corazon(g,23,21,1.5,low?'#ff4a3a':'#e8433a');
 fx(g,esb?'ESBIRRO':'DRAGÓN',38,17,'#d8ecd8',9,'left','rgba(0,0,0,.8)',FT2);
 {const bx=38,by=21,bw=114,bh=11;g.beginPath();g.roundRect(bx,by,bw,bh,5);g.fillStyle='#0c0a10';g.fill();
  if(pct>0){const gr=g.createLinearGradient(0,by,0,by+bh);const c=low?['#ff7a6a','#c0281c']:pct<.5?['#ffd860','#d49a18']:esb?['#e4ecdc','#9ba890']:['#7fe07a','#3a9c3c'];gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.beginPath();g.roundRect(bx+1,by+1,(bw-2)*pct,bh-2,4);g.fillStyle=gr;g.fill();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(bx+4,by+2,Math.max(0,(bw-8)*pct),2);}
  fx(g,Math.max(0,Math.ceil(dr.vida))+' / '+Math.round(dr.vidaMax),bx+bw/2,by+9,'#fff',9,'center','rgba(0,0,0,.85)');}
 // DAÑO: multiplicador siempre visible
 {const m=Math.round((dr.mult||1)*10)/10;g.beginPath();g.roundRect(164,5,58,32,11);g.fillStyle='#3a1f1a';g.fill();g.strokeStyle='#ff9a7a';g.lineWidth=2;g.stroke();
  g.strokeStyle='#ffd8c8';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(172,31);g.lineTo(182,16);g.stroke();g.strokeStyle='#ff9a7a';g.lineWidth=2;g.beginPath();g.moveTo(173,22);g.lineTo(179,27);g.stroke();
  fx(g,'DAÑO',204,16,'#ffc9b4',8,'center','rgba(0,0,0,.8)',FT2);fx(g,'x'+m.toFixed(1),204,31,'#fff',14,'center','rgba(60,10,4,.9)',FT2);}
 // ORO y OLA
 {const tx=MN.num(C.estado.oro);g.font='12px '+FT;const w=Math.max(46,g.measureText(tx).width+32);g.beginPath();g.roundRect(226,8,w,24,12);g.fillStyle='#3a2c10';g.fill();g.strokeStyle='#f2c230';g.lineWidth=1.8;g.stroke();D.moneda(g,240,20,1.4);fx(g,tx,251,25,'#ffe27a',12,'left','rgba(40,24,0,.85)');}
 fx(g,'OLA',326,17,'#cfc6e0',8,'right','rgba(0,0,0,.8)',FT2);fx(g,String(C.estado.oleada),326,34,'#fff',15,'right','rgba(0,0,0,.85)',FT2);
 // fila de botones: TIENDA · MENÚ · ajustes (las salas se compran en la puerta sellada)
 const lab=(b,txt,col,tc,px)=>{sombra(g,b,9);g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,col[0]);gr.addColorStop(1,col[1]);g.fillStyle=gr;g.fill();g.strokeStyle=col[2];g.lineWidth=2;g.stroke();g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.roundRect(b.x+3,b.y+3,b.w-6,7,4);g.fill();};
 {const b=IN.bTienda;lab(b,'',['#a8672f','#6e3f18','#f2c230']);fx(g,'TIENDA',b.x+b.w/2,b.y+19,'#fff3d0',12,'center','rgba(40,18,4,.9)',FT2);}
 {const b=IN.bMenu;lab(b,'',['#f6cf3a','#c88a10','#fff0a0']);HUDIC.mn(g,b.x+17,b.y+14);fx(g,'MENÚ',b.x+b.w/2+10,b.y+20,'#fff',14,'center','rgba(90,50,4,.95)',FT2);if(MN.hayAlerta())MN.punto(g,b.x+b.w-3,b.y+3,8);}
 {const b=IN.bAj;lab(b,'',['#6a6478','#3e3a4a','#bdb6cc']);HUDIC.aj(g,b.x+b.w/2,b.y+b.h/2+1);}
};
// Toques en la barra de arriba (MENÚ y ajustes). TIENDA y COMPRAR siguen en controles.js
MN.toqueHud=p=>{if(DG.activo())return false;if(dentro(p,IN.bMenu)){MN.v='hub';MN.desde=null;return true;}if(dentro(p,IN.bAj)){MN.v='aj';MN.desde=null;MN.tab=0;return true;}return false;};

// ---------- Panel principal ----------
MN.sc=0;MN.scMax=0;MN.layout=()=>{const H=[],K=[];let y=92-(MN.sc||0);for(let gi=0;gi<MN.grupos.length;gi++){const L=MN.secs.filter(s=>s.g===gi&&s.des());if(!L.length)continue;H.push({n:MN.grupos[gi],y});y+=24;for(let i=0;i<L.length;i+=4){L.slice(i,i+4).forEach((s,k)=>K.push({s,b:{x:26+k*78,y,w:74,h:74}}));y+=80;}}MN.scMax=Math.max(0,y+(MN.sc||0)-600);MN.sc=Math.max(0,Math.min(MN.scMax,MN.sc||0));return{H,K};}; // se desplaza arrastrando el dedo (MN.sc)
MN.dibHub=function(g,t){marco(g,{x:12,y:46,w:336,h:584},'MENÚ','Toca una sección · lo nuevo se marca con !');
 const{H,K}=MN.layout();g.save();g.beginPath();g.rect(20,78,320,544);g.clip();
 for(const h of H){fx(g,h.n,28,h.y+15,'#6a440a',12,'left','rgba(255,240,200,0)',FT2);g.strokeStyle='rgba(106,68,10,.35)';g.lineWidth=1.5;g.beginPath();g.moveTo(34+g.measureText(h.n).width,h.y+10);g.lineTo(332,h.y+10);g.stroke();}
 for(const{s,b}of K){MN.tarjeta(g,b);g.save();g.translate(b.x+b.w/2,b.y+25);g.scale(1.55,1.55);HUDIC[s.ic](g,0,0);g.restore();
  fx(g,s.n,b.x+b.w/2,b.y+52,'#fff',s.n.length>10?9:10.5,'center','rgba(20,8,2,.9)',FT2);{let e=String(s.est());if(e.length>14)e=e.slice(0,13)+'…';fx(g,e,b.x+b.w/2,b.y+66,'#ffe9b8',8,'center','rgba(20,8,2,.8)');}
  if(MN.alerta(s))MN.punto(g,b.x+b.w-6,b.y+6,9);}
 g.restore();if(MN.scMax>0){const h=544*544/(544+MN.scMax),y=78+(544-h)*MN.sc/MN.scMax;g.fillStyle='rgba(106,68,10,.45)';g.beginPath();g.roundRect(334,y,4,h,2);g.fill();if(MN.sc<MN.scMax)fx(g,'▼ desliza',180,616,'#8f640c',9,'center','rgba(0,0,0,0)');}
 botonX(g,MN.bCerrar);};
MN.tocarHub=function(p){if(p.y>=78&&p.y<=622&&p.x>20&&p.x<340){for(const{s,b}of MN.layout().K)if(dentro(p,b)){MN.abre(s.id);return;}}if(dentro(p,MN.bCerrar)||p.x<10||p.x>350||p.y<30||p.y>630){MN.cerrar();return;}for(const{s,b}of MN.layout().K)if(dentro(p,b)){MN.abre(s.id);return;}};

// ---------- Cabecera de las secciones de SALAS (esbirros / presos / salas por separado) ----------
MN.ayuda=['Toca una sala vacía para construirla. Luego la puedes mover gratis.','Elige un esbirro y luego su nuevo puesto para moverlo.','Un preso es un esbirro encerrado: ya no pelea, pero da un bono.'];
MN.cabecera=function(g,i){const b={x:26,y:82,w:308,h:28};g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle='rgba(60,40,20,.14)';g.fill();g.strokeStyle='rgba(90,60,30,.5)';g.lineWidth=1.4;g.stroke();
 g.font='9px '+FT;const L=MN.wrap(g,MN.ayuda[i]||'',296);L.slice(0,2).forEach((q,k)=>fx(g,q,180,b.y+(L.length>1?11+k*11:18),'#5a4528',9,'center','rgba(255,240,200,0)'));};

// ---------- BESTIARIO (se llena solo al encontrarte con héroes y esbirros) ----------
MN.thumb=function(g,b,q,esb,t,ok){piedra(g,b,9);
 if(!ok){fx(g,'?',b.x+b.w/2,b.y+b.h/2+9,'#6a6078',26,'center','rgba(0,0,0,.6)',FT2);return;}
 g.save();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.clip();const k=(q.k||1.7),sc=.5*1.7/k*(q.k?1.1:1);g.translate(b.x+b.w/2,b.y+b.h/2+8);g.scale(sc*1.1,sc*1.1);
 if(q.dib&&!esb)q.dib(g,t);else if(esb)D.esbirro(g,Object.assign({x:0,y:14,k:q.k?1.9:1.55,face:1,est:'sigue',mov:false,t:t,idx:0,pa:0,aim:null,desp:0},q.ef||{}));
 else D.heroe(g,{tipo:q.id,x:0,y:14,vida:1,vidaMax:1,est:'persigue',t:t,flash:0,mov:false,face:1,muerto:false});
 g.restore();};
MN.bFila=i=>({x:24,y:134+i*60,w:312,h:56});
MN.VIS=6;
MN.lista=()=>MN.tipos.filter(q=>MN.tab===0||q.e);
MN.dibBes=function(g,t){marco(g,{x:12,y:46,w:336,h:584},'BESTIARIO','Se llena solo cuando te encuentras con ellos');
 pestanas(g,['HÉROES','ESBIRROS'],MN.tab,82);const k=MN.tab===0?'h':'e',L=MN.lista();
 fx(g,'Descubiertos '+MN.cuenta(k)+' de '+MN.total(k),180,126,'#5a4528',10,'center','rgba(255,240,200,0)');
 for(let i=0;i<MN.VIS;i++){const q=L[MN.pg*MN.VIS+i],b=MN.bFila(i);if(!q){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,10);g.fillStyle='rgba(60,45,30,.08)';g.fill();continue;}
  const ok=MN.sabe(k,q.id),cfg=ok?(k==='h'?q.h():q.e()):null;MN.tarjeta(g,b,ok?null:['#4a4452','#2c2832','#17141c']);
  MN.thumb(g,{x:b.x+5,y:b.y+5,w:46,h:46},q,k==='e',t,ok);
  fx(g,ok?q.n:'???',b.x+58,b.y+20,ok?'#fff':'#9a90a8',13,'left','rgba(20,8,2,.9)',FT2);
  g.font='9px '+FT;if(ok)MN.wrap(g,q.d,150).slice(0,2).forEach((ln,j)=>fx(g,ln,b.x+58,b.y+33+j*11,'#f0dfb8',9,'left','rgba(20,8,2,.75)'));else fx(g,k==='h'?'Aún no te has encontrado con él':'Aún no tienes uno',b.x+58,b.y+36,'#8a8098',9,'left','rgba(0,0,0,.6)');
  if(ok&&cfg){[['VIDA',cfg.vida,'#ff8a7a'],['DAÑO',cfg.dano,'#ffcf6a'],['VEL.',cfg.vel,'#8fe3ff']].forEach(([n,v,c],j)=>{fx(g,n,b.x+226,b.y+16+j*14,'#d8caa8',8,'left','rgba(20,8,2,.8)',FT2);fx(g,String(v),b.x+b.w-8,b.y+16+j*14,c,10,'right','rgba(20,8,2,.9)');});}}
 if(L.length>MN.VIS){const pgs=Math.ceil(L.length/MN.VIS);btn(g,{x:112,y:506,w:44,h:26},{txt:'◀',on:MN.pg>0});fx(g,(MN.pg+1)+' / '+pgs,180,524,'#5a4528',10,'center','rgba(255,240,200,0)');btn(g,{x:204,y:506,w:44,h:26},{txt:'▶',on:MN.pg+1<pgs});}
 botonX(g,MN.bCerrar);};
MN.tocarBes=function(p){if(dentro(p,MN.bCerrar)||p.x<10||p.x>350||p.y<30||p.y>630){MN.cerrar();return;}
 const tb=pestanasR(2,82);for(let i=0;i<2;i++)if(dentro(p,tb[i])){if(MN.tab!==i){MN.tab=i;MN.pg=0;}return;}
 const n=MN.lista().length;if(n>MN.VIS){if(dentro(p,{x:112,y:506,w:44,h:26})&&MN.pg>0)MN.pg--;if(dentro(p,{x:204,y:506,w:44,h:26})&&(MN.pg+1)*MN.VIS<n)MN.pg++;}};

// ---------- EVENTOS (colección: se desbloquean la primera vez que ocurren) ----------
MN.dibEvs=function(g,t){marco(g,{x:12,y:46,w:336,h:584},'EVENTOS','Descubre cada evento la primera vez que ocurre');
 fx(g,'Descubiertos '+MN.cuenta('v')+' de '+MN.total('v'),180,102,'#5a4528',10,'center','rgba(255,240,200,0)');
 EV.lista.slice(MN.pg*6,MN.pg*6+6).forEach((e,i)=>{const b={x:24,y:114+i*66,w:312,h:60},ok=MN.sabe('v',e.id),n=MN.d().b['v:'+e.id]||0;MN.tarjeta(g,b,ok?null:['#4a4452','#2c2832','#17141c']);
  piedra(g,{x:b.x+6,y:b.y+6,w:48,h:48},9);if(ok){g.save();g.translate(b.x+30,b.y+30);g.scale(1.9,1.9);if(e.ic)e.ic(g);else HUDIC.ev(g,0,0);g.restore();}else fx(g,'?',b.x+30,b.y+39,'#6a6078',26,'center','rgba(0,0,0,.6)',FT2);
  fx(g,ok?e.nombre.replace(/[¡!]/g,''):'???',b.x+62,b.y+22,ok?'#fff':'#9a90a8',14,'left','rgba(20,8,2,.9)',FT2);
  g.font='9px '+FT;if(ok){MN.wrap(g,e.desc||'',238).slice(0,1).forEach(ln=>fx(g,ln,b.x+62,b.y+37,'#f0dfb8',9,'left','rgba(20,8,2,.75)'));fx(g,'Visto '+n+(n===1?' vez':' veces'),b.x+62,b.y+51,'#ffcf6a',9,'left','rgba(20,8,2,.8)');}
  else{fx(g,'Aún no ha ocurrido',b.x+62,b.y+37,'#8a8098',9,'left','rgba(0,0,0,.6)');fx(g,'Puede pasar desde la oleada '+e.desde,b.x+62,b.y+51,'#a89cc0',9,'left','rgba(0,0,0,.6)');}});
 if(EV.lista.length>6){const pgs=Math.ceil(EV.lista.length/6);btn(g,{x:112,y:520,w:44,h:26},{txt:'◀',on:MN.pg>0});btn(g,{x:204,y:520,w:44,h:26},{txt:'▶',on:MN.pg+1<pgs});}
 botonX(g,MN.bCerrar);};
MN.tocarEvs=function(p){if(dentro(p,MN.bCerrar)||p.x<10||p.x>350||p.y<30||p.y>630){MN.cerrar();return;}
 if(EV.lista.length>6){if(dentro(p,{x:112,y:520,w:44,h:26})&&MN.pg>0)MN.pg--;if(dentro(p,{x:204,y:520,w:44,h:26})&&(MN.pg+1)*6<EV.lista.length)MN.pg++;}};

// ---------- AJUSTES (lo que no es del juego: sonido, partidas, modo TEST y forzar eventos) ----------
MN.bAcc=i=>({x:234,y:122+i*74+20,w:90,h:34});
MN.bFor=i=>({x:234,y:300+i*70+18,w:90,h:34});
MN.bTest={x:40,y:200,w:280,h:42};
MN.dibAj=function(g,t){marco(g,{x:12,y:46,w:336,h:584},'AJUSTES','Cosas que no son del juego');
 pestanas(g,['GENERAL','MODO TEST'],MN.tab,82);
 if(MN.tab===0){const F=[['Sonido','Música y efectos',S.mute?'ACTIVAR':'SILENCIAR',S.mute?['#7ad04a','#3f8a24','#1a4a10']:null],['Partidas','Cambiar entre tus 3 guardados','ABRIR',null],['Presentación','Ver otra vez la historia del dragón','VER',null]];
  F.forEach((f,i)=>{const b={x:24,y:122+i*74,w:312,h:66};MN.tarjeta(g,b);fx(g,f[0],b.x+14,b.y+26,'#fff',14,'left','rgba(20,8,2,.9)',FT2);fx(g,f[1],b.x+14,b.y+44,'#f0dfb8',9,'left','rgba(20,8,2,.8)');btn(g,MN.bAcc(i),{txt:f[2],col:f[3]||undefined});});
  fx(g,'Los eventos y el modo TEST están en la pestaña MODO TEST',180,366,'#5a4528',9,'center','rgba(255,240,200,0)');}
 else{const on=TS.activo();const b={x:24,y:118,w:312,h:132};MN.tarjeta(g,b,on?['#3f6a3a','#244a22','#102a10']:null);
  fx(g,on?'MODO TEST ACTIVO':'MODO TEST',b.x+14,b.y+28,on?'#b8ffb0':'#fff',15,'left','rgba(20,8,2,.9)',FT2);
  g.font='9px '+FT;MN.wrap(g,'Una sala grande donde los héroes van directo a ti. Sirve para probar habilidades y eventos. No guarda tu partida.',284).forEach((ln,j)=>fx(g,ln,b.x+14,b.y+46+j*12,'#f0dfb8',9,'left','rgba(20,8,2,.8)'));
  btn(g,MN.bTest,{txt:on?'SALIR DEL TEST':'ENTRAR AL TEST',col:on?['#e0705a','#a8362a','#4a110e']:['#7ad04a','#3f8a24','#1a4a10']});
  fx(g,'FORZAR UN EVENTO',28,278,'#6a440a',12,'left','rgba(255,240,200,0)',FT2);
  EV.lista.forEach((e,i)=>{const b2={x:24,y:288+i*70,w:312,h:62};MN.tarjeta(g,b2);fx(g,e.nombre.replace(/[¡!]/g,''),b2.x+14,b2.y+24,'#fff',13,'left','rgba(20,8,2,.9)',FT2);fx(g,e.desc||'',b2.x+14,b2.y+42,'#f0dfb8',9,'left','rgba(20,8,2,.8)');btn(g,MN.bFor(i),{txt:'FORZAR',on});});
  if(!on)fx(g,'Entra al TEST para forzar eventos',180,300+EV.lista.length*70+22,'#8a6a2a',10,'center','rgba(255,240,200,0)');}
 botonX(g,MN.bCerrar);avisoPanel(g,566);};
MN.tocarAj=function(p){if(dentro(p,MN.bCerrar)||p.x<10||p.x>350||p.y<30||p.y>630){MN.cerrar();return;}
 const tb=pestanasR(2,82);for(let i=0;i<2;i++)if(dentro(p,tb[i])){MN.tab=i;return;}
 if(MN.tab===0){if(dentro(p,MN.bAcc(0))){S.silencio();return;}if(dentro(p,MN.bAcc(1))){MN.cerrar();DM.abrir();DM.pg=true;return;}if(dentro(p,MN.bAcc(2))){if(C.modo!=='normal'||hs.some(h=>!h.muerto)){aviso={txt:'Termina la oleada primero',t:2};return;}MN.cerrar();PRE.empezar();return;}}
 else{if(dentro(p,MN.bTest)){MN.cerrar();if(TS.activo())TS.salir();else TS.entrar();return;}
  EV.lista.forEach((e,i)=>{if(dentro(p,MN.bFor(i))){if(!TS.activo()){aviso={txt:'Entra al modo TEST para forzar eventos',t:2};return;}if(EV.forzar(e.id)){MN.cerrar();aviso={txt:'Evento: '+e.nombre.replace(/[¡!]/g,''),t:2};}}});}};

// ---------- Despacho general ----------
MN.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);
 if(MN.v==='hub')MN.dibHub(g,t);else if(MN.v==='bes')MN.dibBes(g,t);else if(MN.v==='evs')MN.dibEvs(g,t);else if(MN.v==='aj')MN.dibAj(g,t);};
MN.tocar=function(x,y){const p={x,y};if(MN.v==='hub')MN.tocarHub(p);else if(MN.v==='bes')MN.tocarBes(p);else if(MN.v==='evs')MN.tocarEvs(p);else if(MN.v==='aj')MN.tocarAj(p);};
// Botón ◀ para volver al menú desde una sección (se dibuja encima de todo)
MN.sobre=function(g){if(MN.desde!==null&&!MN.volv()){MN.desde=null;return;}if(!MN.volv())return;const b=MN.bVolver;sombra(g,b,9);g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);const gr=g.createLinearGradient(0,b.y,0,b.y+b.h);gr.addColorStop(0,'#f6cf3a');gr.addColorStop(1,'#c88a10');g.fillStyle=gr;g.fill();g.strokeStyle='#6a440a';g.lineWidth=2;g.stroke();
 g.strokeStyle='#4a2c06';g.lineWidth=3.4;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(b.x+21,b.y+8);g.lineTo(b.x+11,b.y+15);g.lineTo(b.x+21,b.y+22);g.stroke();};

// PUERTA SELLADA: así se compra la siguiente sala. Está en el muro de arriba de la mazmorra; toca la puerta (el candado brilla si ya te alcanza).
D.sello=function(g,t){
 if(C.modo!=='normal'||DG.activo()||C.estado.salas>=C.eco.max)return;
 const r=C.selloRect(),c=C.costo(),ok=C.estado.oro>=c,cx=r.x+r.w/2,b=r.y+r.h,pul=ok?.5+.5*Math.sin(t*4):0;
 g.save();g.lineJoin='round';
 // arco de piedra
 g.beginPath();g.moveTo(r.x+4,b);g.lineTo(r.x+4,r.y+34);g.arc(cx,r.y+34,r.w/2-4,Math.PI,0);g.lineTo(r.x+r.w-4,b);g.closePath();
 g.fillStyle='#4a4f46';g.fill();g.strokeStyle='#1c2019';g.lineWidth=3;g.stroke();
 g.beginPath();g.moveTo(r.x+14,b);g.lineTo(r.x+14,r.y+36);g.arc(cx,r.y+36,r.w/2-14,Math.PI,0);g.lineTo(r.x+r.w-14,b);g.closePath();
 g.fillStyle=ok?'#6b4a1e':'#2b2a2e';g.fill();g.strokeStyle='#1c2019';g.lineWidth=2;g.stroke();
 g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;for(let i=1;i<4;i++){const x=r.x+14+i*(r.w-28)/4;g.beginPath();g.moveTo(x,b-2);g.lineTo(x,r.y+30+(i===2?-8:0));g.stroke();}
 // candado
 const ly=b-17;g.strokeStyle='#bfc5cc';g.lineWidth=4;g.beginPath();g.arc(cx,ly-7,7,Math.PI,0);g.stroke();
 g.beginPath();g.roundRect(cx-11,ly-6,22,17,4);g.fillStyle=ok?'#ffd24a':'#8a8f98';g.fill();g.strokeStyle='#1c2019';g.lineWidth=2;g.stroke();
 g.fillStyle='#1c2019';g.beginPath();g.arc(cx,ly+2,2.4,0,7);g.fill();
 if(ok){g.globalAlpha=.25+.3*pul;g.fillStyle='#ffe27a';g.beginPath();g.arc(cx,ly+2,22,0,7);g.fill();g.globalAlpha=1;}
 // cartel con el precio
 const w=84,h=22,x=cx-w/2,y=b+6;g.beginPath();g.roundRect(x,y,w,h,8);g.fillStyle=ok?'#3f9a1e':'#3a3646';g.fill();g.strokeStyle=ok?'#d8ffb0':'#8a8498';g.lineWidth=2;g.stroke();
 D.moneda(g,x+16,y+11,1);fx(g,String(c),x+26,y+16,ok?'#fff6b0':'#c9c1d6',13,'left','rgba(0,0,0,.85)');
 fx(g,ok?'¡TOCA 2 VECES!':'SALA SELLADA',cx,y+h+14,ok?'#d8ffb0':'#e8e2f0',10,'center','rgba(0,0,0,.9)',FT2);
 g.restore();};
D.selloToca=function(p){if(C.modo!=='normal'||DG.activo()||C.estado.salas>=C.eco.max)return false;
 const r=C.selloRect(),x=p.x/C.zoom+cam.x,y=p.y/C.zoom+cam.y;return x>r.x-10&&x<r.x+r.w+10&&y>r.y-6&&y<r.y+r.h+50;};

// TUTORIAL DE ESBIRROS (guardado en C.gem.mn.tut.p): en la oleada C.cuerpo.garantiza el primer soldado vencido SIEMPRE deja cuerpo (una vez).
// 1 aviso del cuerpo (pausa, toca el cartel para seguir) · 2 espera a que se vuelva esqueleto (juego normal) · 3 reclutar el cuerpo ya esqueleto (pausa)
// · 4 Almacén → ACTIVAR (pausa) · 5 Esbirros → colocarlo en una sala (pausa). Mientras explica (1,3,4,5) NO avanzan las oleadas.
MN.tut=()=>({p:0,hecho:true}); // el tutorial paso a paso se sustituyó por las MISIONES (misiones.js)
MN.tutForza=tipo=>{const E=C.estado;return C.modo==='normal'&&!DG.activo()&&tipo==='soldado'&&E.oleada>=C.cuerpo.garantiza&&E.esb===0&&E.sk.length===0&&!E.cuerpos.length&&!(E.rit&&E.rit.sk.length);}; // asegura el primer soldado caído (misión: recluta)
MN.tutInicia=()=>{const t=MN.tut();t.p=1;C.guardarGem();};
MN.tutPausa=()=>{const t=MN.tut();return !t.hecho&&t.p>=3;}; // el aviso del paso 1 NO detiene el juego
MN.tutTick=()=>{const t=MN.tut(),E=C.estado;if(t.hecho||t.p===0)return;let c=t.p;
 if(t.p===2&&E.cuerpos.some(CU.listo)&&hs.every(h=>h.muerto))t.p=3;
 if(t.p===2&&!E.cuerpos.length&&!E.sk.length&&!E.esb)t.p=0; // perdió el cuerpo: se repite con el siguiente soldado
 if(t.p===3&&(E.sk.length>0||E.esb>0))t.p=4;
 if(t.p===4&&E.esb>0)t.p=5;
 if(t.p===5&&E.ord.some(v=>v>=0)){t.p=0;t.hecho=true;aviso={txt:'¡Listo! Tu esbirro defiende esa sala',t:3};}
 if(t.p!==c)C.guardarGem();};
MN.tutFlecha=function(g,t){const T=MN.tut();if(T.p!==1&&T.p!==3)return;for(const c of C.estado.cuerpos){if(T.p===3&&!CU.listo(c))continue;const y=c.y-34+Math.sin(t*5)*4;g.save();g.translate(c.x,y);g.beginPath();g.moveTo(0,10);g.lineTo(-10,-4);g.lineTo(-4,-4);g.lineTo(-4,-14);g.lineTo(4,-14);g.lineTo(4,-4);g.lineTo(10,-4);g.closePath();g.fillStyle='#ffd24a';g.fill();g.strokeStyle='#6a440a';g.lineWidth=2;g.stroke();g.restore();}};
// Cualquier toque cierra el aviso del paso 1 (el toque se consume para no mover al dragón).
MN.tutToca=()=>false; // (el aviso del paso 1 ya no pide tocar nada)
// GUÍA: señala con un aro dorado EL botón exacto que toca pulsar (menú → panel → botón) y escribe una frase corta en una barrita abajo a la izquierda (no tapa nada).
MN.tutObjetivo=function(){const TU=MN.tut(),E=C.estado;if(TU.hecho||TU.p<3)return null;
 const abierto=CA.abierto||SK.abierto||RI.abierto||MO.abierto||MA.abierto||ARB.abierto||ST.abierto||DM.abierto||T.abierta||GE.abierto;
 if(TU.p===3)return null; // reclutar: flecha sobre el cuerpo
 const b0=TU.p===4?0:4; // pasos 1-4 (Almacén) y 5-8 (Esbirros)
 const hub=MN.v==='hub',card=id=>{const k=MN.layout().K.find(q=>q.s.id===id);return k&&k.b;};
 const quiere=TU.p===4?'almacen':'esbirros';
 if(TU.p===4&&SK.abierto){const it=SK.items(),i=it.findIndex(q=>q.loc==='sk');
  if(SK.sel&&SK.sel.loc==='sk')return{r:SK.bUso,txt:'Pulsa ACTIVAR',n:4};
  if(i>=0)return{r:SK.card(i%SK.VIS),txt:'Toca tu esqueleto',n:3};}
 if(TU.p===5&&CA.abierto&&CA.tab===1){const P=EQ.puestos().slots;
  if(EQ.sel===null){const q=P.find(z=>z.idx>=0&&z.sala<0);if(q)return{r:q,txt:'Toca tu esbirro',n:7};}
  else{const q=P.find(z=>z.idx<0&&z.sala>=0&&z.fila.length<z.cap);if(q)return{r:q,txt:'Ponlo en una sala',n:8};}}
 if(hub){const b=card(quiere);if(b)return{r:b,txt:'Elige '+(quiere==='almacen'?'ALMACÉN':'ESBIRROS'),n:b0+2};}
 if(MN.volv())return{r:MN.bVolver,txt:'Vuelve atrás'};
 if(abierto||MN.v)return null;
 return{r:IN.bMenu,txt:'Abre el MENÚ',n:b0+1};};
MN.tutCartel=function(g,t){const T=MN.tut();MN.tutR=null;if(T.p!==1)MN.tutT0=0;if(T.hecho||!T.p||T.p===2||DG.activo())return;
 let L=null,ob=null;
 if(T.p===1){ // aviso informativo: el juego sigue normal y se quita solo a los 9 s
  const now=performance.now()/1000;if(!MN.tutT0)MN.tutT0=now;if(now-MN.tutT0>9){T.p=2;MN.tutT0=0;C.guardarGem();return;}
  const c0=C.estado.cuerpos[0],n=c0?Math.max(1,C.cuerpo.listo-CU.edad(c0)):C.cuerpo.listo;L=['Cayó un soldado','Será esqueleto en '+n+' oleadas','Sigue jugando'];}
 else if(T.p===3)L=['Su cuerpo ya es esqueleto','Acércate a él (flecha)','para reclutarlo'];
 else{ob=MN.tutObjetivo();if(ob)L=ob.n?[ob.txt,'Paso '+ob.n+' de 8']:[ob.txt];}
 if(!L)return;
 g.save();
 if(ob){const r=ob.r,pul=.5+.5*Math.sin(t*6),i=4+pul*2;
  // foco: oscurece todo menos el botón que toca pulsar (los toques siguen pasando)
  g.beginPath();g.rect(0,0,C.W,C.H);g.roundRect(r.x-i-2,r.y-i-2,r.w+2*i+4,r.h+2*i+4,13);g.fillStyle='rgba(8,6,14,.55)';g.fill('evenodd');
  g.beginPath();g.roundRect(r.x-i,r.y-i,r.w+2*i,r.h+2*i,12);g.strokeStyle='rgba(255,226,122,'+(.5+.4*pul)+')';g.lineWidth=5;g.stroke();g.strokeStyle='#fff3b0';g.lineWidth=2;g.stroke();
  // flecha: encima del botón apunta HACIA ABAJO; si no cabe arriba, debajo y apunta hacia ARRIBA
  const arriba=r.y>=70,ax=r.x+r.w/2,off=i+6+pul*5,ty=arriba?r.y-off:r.y+r.h+off,dir=arriba?-1:1; // dir: de dónde viene la flecha
  g.beginPath();g.moveTo(ax,ty);g.lineTo(ax-12,ty+dir*16);g.lineTo(ax-5,ty+dir*16);g.lineTo(ax-5,ty+dir*30);g.lineTo(ax+5,ty+dir*30);g.lineTo(ax+5,ty+dir*16);g.lineTo(ax+12,ty+dir*16);g.closePath();
  g.fillStyle='#ffd24a';g.fill();g.strokeStyle='#6a440a';g.lineWidth=2.4;g.stroke();}
 const h=L.length>1?14+L.length*12:28,w=ob?150:178,x=8,y=632-h;
 g.beginPath();g.roundRect(x,y,w,h,9);g.fillStyle='rgba(30,22,40,.95)';g.fill();g.strokeStyle='#ffd24a';g.lineWidth=2;g.stroke();
 L.forEach((q,k)=>fx(g,q,x+10,y+16+k*12,k?'#f4ead0':'#ffe9b8',k?8.5:ob?11:10,'left','rgba(0,0,0,.8)',k?FT:FT2));
 g.restore();};
