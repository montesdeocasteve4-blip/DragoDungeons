// TIENDA DE DECORACIÓN. Panel de madera con tarjetas de pergamino (estilo tiendas de juegos de mazmorra tipo Kairosoft/Dungeon Keeper).
// Todo lo que se compra se coloca delante del dragón (hacia donde apunta) y se guarda en C.estado.deco.
const T={abierta:false,items:[
 {id:'brasero',n:'Brasero',d:'Luz cálida que titila',p:60,s:1.6,oy:6,dib:g=>D.brasero(g,0,0)},
 {id:'antorcha',n:'Antorcha',d:'Poste con llama viva',p:45,s:1.15,oy:12,dib:g=>D.antorchaPie(g,0,0)},
 {id:'barril',n:'Barril',d:'Duelas y aros de hierro',p:25,s:1.45,oy:0,dib:g=>D.barril(g,0,0)},
 {id:'cajas',n:'Cajas',d:'Madera reforzada',p:30,s:1.35,oy:0,dib:g=>D.cajas(g,0,0)},
 {id:'estandarte',n:'Estandarte',d:'Con el emblema del dragón',p:70,s:.95,oy:10,dib:g=>D.estandartePie(g,0,0)},
 {id:'huesos',n:'Huesos',d:'Restos de un valiente',p:30,s:1.7,oy:0,dib:g=>D.huesos(g,0,0)},
 {id:'espada',n:'Espada',d:'Recuerdo de una batalla',p:40,s:1.05,oy:4,dib:g=>D.espada(g,0,0,.35)},
 {id:'cofre',n:'Cofre',d:'Repleto de monedas',p:120,s:1.3,oy:6,dib:g=>D.cofre(g,0,0)},
 // Objetos de PARED: se cuelgan en la cara de los muros (arriba de cada sala)
 {id:'estandartep',n:'Estandarte',d:'Cuelga del muro',p:70,s:.95,oy:0,pared:1,dib:g=>D.estandarteP(g)},
 {id:'antorchap',n:'Antorcha',d:'Soporte con llama viva',p:50,s:1.5,oy:4,pared:1,dib:g=>D.antorchaP(g)},
 {id:'escudop',n:'Escudo',d:'Con espadas cruzadas',p:80,s:1.2,oy:0,pared:1,dib:g=>D.escudoP(g)},
 {id:'ventanap',n:'Ventana luna',d:'Noche de luna llena',p:75,s:1.1,oy:0,pared:1,dib:g=>D.ventanaP(g,0)},
 {id:'ventanat',n:'Ventana tormenta',d:'Noche de rayos y lluvia',p:75,s:1.1,oy:0,pared:1,dib:g=>D.ventanaP(g,1)},
 {id:'ventanae',n:'Ventana estrellas',d:'Cielo estrellado',p:75,s:1.1,oy:0,pared:1,dib:g=>D.ventanaP(g,2)},
 {id:'ventanab',n:'Ventana bosque',d:'Bosque nevado de noche',p:75,s:1.1,oy:0,pared:1,dib:g=>D.ventanaP(g,3)},
 {id:'cadenasp',n:'Cadenas',d:'Grilletes oxidados',p:40,s:1.2,oy:0,pared:1,dib:g=>D.cadenasP(g)},
]};
T.extra={craneo:{id:'craneo',n:'Cráneo',p:0,dib:g=>D.craneo(g,0,-8,8)}}; // objetos que no se venden (vienen de esqueletos)
T.item=id=>T.items.find(i=>i.id===id)||T.extra[id];
T.cuenta=id=>C.estado.deco.filter(d=>d.t===id).length;
T.tab=0;T.sel=-1;
// Cuadrícula 3×3 de objetos (tocar = ver ficha) y ficha abajo con COMPRAR/VENDER grandes.
T.lista=()=>T.tab===2?[]:T.items.filter(it=>!!it.pared===(T.tab===1)); // pestaña 2 = MASCOTAS (aparte de la decoración)
T.bGato={x:50,y:516,w:260,h:48};
T.card=i=>({x:24+(i%3)*106,y:152+Math.floor(i/3)*96,w:100,h:90});
T.bCerrar={x:110,y:582,w:140,h:32};T.bCo={x:118,y:522,w:118,h:40};T.bVe={x:242,y:522,w:84,h:40};
T.abrir=()=>{T.abierta=true;T.sel=-1;CONF.k=null;};T.cerrar=()=>{T.abierta=false;};
const TIENDA=T;
const dentro=(p,b)=>p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h;
// Colocación libre: COMPRAR cierra la tienda y entra en modo "colocar"; tocas/arrastras donde quieras y confirmas.
T.col=null;T.bOk={x:34,y:566,w:140,h:34};T.bNo={x:186,y:566,w:140,h:34};
// Objetos de pared: se pegan a la cara del muro más cercano (techo de cada sala), fuera del arco de la puerta.
T.muros=()=>[0,...C.divs.map(d=>d-C.pared)];
T.ajusta=function(c){const it=T.item(c.id);if(!it||!it.pared)return;const s=C.sala,cx=s.x+s.w/2;let best=0,bd=1e9;for(const y0 of T.muros()){const d=Math.abs(y0+68-c.y);if(d<bd){bd=d;best=y0;}}
 c.y=best+68;c.x=Math.max(s.x+28,Math.min(s.x+s.w-28,c.x));if(Math.abs(c.x-cx)<66)c.x=cx+(c.x<cx?-66:66);};
T.validoC=function(c){const it=T.item(c.id);if(!it)return false;
 if(it.pared)return !C.estado.deco.some(o=>{const q=T.item(o.t);return q&&q.pared&&Math.abs(o.x-c.x)<40&&Math.abs(o.y-c.y)<30;});
 return T.valido(c.x,c.y);};
T.valido=function(x,y){const s=C.sala,k=C.salaDe(y),top=k===0?s.y+52:C.divs[k-1]+34,bot=k===C.divs.length?s.y+s.h-12:C.divs[k]-C.pared-8;
 if(x<s.x+24||x>s.x+s.w-24||y<top||y>bot)return false;
 if(k===C.divs.length&&y>s.y+s.h-170&&Math.abs(x-(s.x+s.w/2))<140)return false; // sobre el tesoro no
 return !C.estado.deco.some(o=>{const q=T.item(o.t);return !(q&&q.pared)&&Math.abs(o.x-x)<22&&Math.abs(o.y-y)<18;});};
T.mundoDe=p=>({x:p.x/C.zoom+cam.x,y:p.y/C.zoom+cam.y});
T.empezar=function(id,gratis){const it=T.item(id);if(it&&it.pared){const k=C.salaDe(dr.y);T.col={id,gratis,x:Math.round(dr.x),y:(k===0?0:C.divs[k-1]-C.pared)+68};T.ajusta(T.col);T.cerrar();return;}
 let x=Math.round(dr.x+dr.dirX*58),y=Math.round(dr.y+dr.dirY*40); // modo colocar delante del dragón (gratis = sale de la mochila)
 for(let k=0;k<30&&!T.valido(x,y);k++){x+=(k%2?-1:1)*30*(k+2>>1);y-=k>8?10:0;}
 T.col={id,gratis,x,y};T.cerrar();};
T.comprar=function(i){const it=T.items[i],E=C.estado;
 if(E.deco.length>=40){aviso={txt:'Mazmorra llena de decoración',t:1.8};return;}
 if(E.oro<it.p){aviso={txt:'Te falta oro: '+(it.p-E.oro),t:1.8};return;}
 T.empezar(it.id,false);};
T.toqueCol=function(p,bajar){if(bajar){const b=[T.bOk,T.bNo];
  if(dentro(p,T.bNo)){T.col=null;return;}
  if(dentro(p,T.bOk)){T.confirmar();return;}}
 if(p.y>=548)return; // franja de botones
 const w=T.mundoDe(p);T.col.x=Math.round(w.x);T.col.y=Math.round(w.y);T.ajusta(T.col);};
T.confirmar=function(){const c=T.col,it=T.item(c.id),E=C.estado;
 if(!T.validoC(c)){aviso={txt:'Ahí no se puede colocar',t:1.4};return;}
 if(E.deco.length>=40){T.col=null;return;}
 if(c.gratis){const k=E.inv.indexOf(c.id);if(k<0){T.col=null;return;}E.inv.splice(k,1);}
 else{if(E.oro<it.p){T.col=null;return;}E.oro-=it.p;}
 E.deco.push({t:c.id,x:c.x,y:c.y});MAPA=D.mapa(Q);C.guardar();T.flash=T.items.indexOf(it);T.tf=.25;T.col=null;aviso={txt:it.n+' colocado',t:1.6};};
T.fantasma=function(g,t){const c=T.col;if(!c)return;const it=T.item(c.id),ok=T.validoC(c);
 g.save();g.translate(c.x,c.y);g.globalAlpha=.8;it.dib(g);g.globalAlpha=1;
 g.beginPath();if(it.pared)g.roundRect(-26,-34,52,68,8);else g.ellipse(0,2,26,10,0,0,7);g.strokeStyle=ok?'#7dff8a':'#ff6a5a';g.lineWidth=3;g.setLineDash([6,5]);g.stroke();g.setLineDash([]);g.restore();};
T.dibujarCol=function(g){const c=T.col;if(!c)return;const ok=T.validoC(c);
 g.fillStyle='rgba(25,20,36,.9)';g.fillRect(0,548,C.W,92);
 g.textAlign='center';g.fillStyle='#ffe9b8';g.font='12px '+FT;g.fillText('Toca o arrastra donde quieras colocar: '+T.item(c.id).n,C.W/2,562);
 boton(g,T.bOk,c.gratis?'COLOCAR':'COLOCAR ('+T.item(c.id).p+')','#7acb5a','#2f6a1e',ok);boton(g,T.bNo,'CANCELAR','#e6d3a2','#8a6a3a',true);
 g.strokeStyle='#2f6a1e';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(T.bOk.x+14,T.bOk.y+17);g.lineTo(T.bOk.x+19,T.bOk.y+22);g.lineTo(T.bOk.x+27,T.bOk.y+11);g.stroke();
 g.strokeStyle='#8a6a3a';g.beginPath();g.moveTo(T.bNo.x+14,T.bNo.y+11);g.lineTo(T.bNo.x+24,T.bNo.y+23);g.moveTo(T.bNo.x+24,T.bNo.y+11);g.lineTo(T.bNo.x+14,T.bNo.y+23);g.stroke();};
T.vender=function(id){const E=C.estado,it=T.item(id);let k=-1;for(let j=E.deco.length-1;j>=0;j--)if(E.deco[j].t===id){k=j;break;}
 if(k<0){aviso={txt:'No tienes '+it.n+' colocado',t:1.4};return;}const v=Math.floor(it.p*.8);E.deco.splice(k,1);E.oro+=v;MAPA=D.mapa(Q);C.guardar();aviso={txt:it.n+' vendido (+'+v+')',t:1.6};};
T.tocar=function(x,y){const p={x,y};
 if(dentro(p,T.bCerrar)||x<10||x>350||y<30||y>630){T.cerrar();return;}
 if(T.tab===2&&dentro(p,T.bGato)){GA.comprar();return;}
 pestanasR(3,118).forEach((b,i)=>{if(dentro(p,b)&&T.tab!==i){T.tab=i;T.sel=-1;}});
 const L=T.lista();L.forEach((it,i)=>{if(dentro(p,T.card(i)))T.sel=T.sel===i?-1:i;});
 const it=L[T.sel];if(!it)return;
 if(dentro(p,T.bCo))T.comprar(T.items.indexOf(it));
 else if(dentro(p,T.bVe)){if(!T.cuenta(it.id)){aviso={txt:'No tienes '+it.n+' colocado',t:1.4};return;}if(conf2('vend','Toca otra vez para vender por '+Math.floor(it.p*.8)))T.vender(it.id);}};
function boton(g,b,txt,col,col2,on){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=on?col:'#8a7456';g.fill();g.strokeStyle=on?col2:'#5e4c34';g.lineWidth=2;g.stroke();
 g.fillStyle=on?'#2a1a05':'#d7c9a8';g.font='12px '+FT;g.textAlign='center';g.fillText(txt,b.x+b.w/2,b.y+b.h/2+4.5);}
T.prev=function(g,it,b,k,t){piedra(g,b,8);g.save();g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.clip();
 const lg=g.createRadialGradient(b.x+b.w/2,b.y+b.h*.6,2,b.x+b.w/2,b.y+b.h*.6,b.h*.8);lg.addColorStop(0,'rgba(255,190,110,.22)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(b.x,b.y,b.w,b.h);
 g.translate(b.x+b.w/2,b.y+b.h*(it.pared?.52:.66)+(it.oy||0)*k);g.scale(it.s*k,it.s*k);it.dib(g);if(D.LUZ[it.id])D.llama(g,0,D.LUZ[it.id].dy+4,D.LUZ[it.id].k,t);g.restore();
 g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.strokeStyle='#241309';g.lineWidth=2;g.stroke();};
T.dibujar=function(g,t){const E=C.estado,L=T.lista(),n=E.deco.length;
 g.fillStyle='rgba(10,8,14,.84)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:578},'TIENDA','Decora tu mazmorra');
 // oro y espacio libre
 UI.caja(g,{x:24,y:84,w:110,h:26},'oscura',13);D.moneda(g,42,97,1.6);fx(g,String(E.oro),56,102,'#ffe27a',14,'left');
 fx(g,'DECORACIÓN',146,95,'#6a4a2a',9,'left','rgba(0,0,0,0)',FT2);fx(g,n+' / 40',336,95,n>=40?'#b0281e':'#4a2c14',10,'right','rgba(0,0,0,0)');
 UI.barra(g,146,100,190,8,n/40,n>=36?'#ff7a5a':'#e0b040','#3a2f24');
 pestanas(g,['SUELO','PARED','MASCOTAS'],T.tab,118);
 if(T.tab===2){T.dibGato(g,t);botonX(g,T.bCerrar);avisoPanel(g);return;}
 L.forEach((it,i)=>{const c=T.card(i),on=T.sel===i,ok=E.oro>=it.p,k=T.cuenta(it.id);
  UI.caja(g,c,on?'oro':'clara',10);if(on){g.beginPath();g.roundRect(c.x-2,c.y-2,c.w+4,c.h+4,12);g.strokeStyle='#d9a21b';g.lineWidth=2.5;g.stroke();}
  T.prev(g,it,{x:c.x+6,y:c.y+6,w:c.w-12,h:52},.85,t);
  fx(g,it.n.length>12?it.n.slice(0,11)+'.':it.n,c.x+c.w/2,c.y+71,'#4a2c14',10,'center','rgba(0,0,0,0)');
  D.moneda(g,c.x+c.w/2-14,c.y+81,1);fx(g,String(it.p),c.x+c.w/2-6,c.y+85,ok?'#6a440a':'#b0281e',10,'left','rgba(0,0,0,0)');
  if(k){g.beginPath();g.roundRect(c.x+c.w-30,c.y+9,24,14,7);g.fillStyle='#4f8a3a';g.fill();fx(g,'x'+k,c.x+c.w-18,c.y+20,'#fff',9,'center','rgba(0,0,0,0)');}});
 const it=L[T.sel];
 if(!it)UI.ayuda(g,444,[['TOCA','un objeto para ver su ficha'],['COMPRAR','lo colocas donde quieras'],['VENDER','te devuelve el 80% del precio'],['MOCHILA','guarda lo colocado sin venderlo'],['','Pared: se cuelga en el muro de la sala']],'¿CÓMO FUNCIONA?',110);
 else{const ok=E.oro>=it.p,k=T.cuenta(it.id),v=Math.floor(it.p*.8);
  UI.caja(g,{x:24,y:444,w:312,h:126},'clara',12);T.prev(g,it,{x:34,y:454,w:76,h:108},1.15,t);
  fx(g,it.n,118,468,'#4a2c14',14,'left','rgba(0,0,0,0)',FT2);fx(g,it.d,118,484,'#6a4a2a',10,'left','rgba(0,0,0,0)');
  fx(g,(it.pared?'Pared':'Suelo')+' · colocados: '+k,118,500,'#8a6a3a',9,'left','rgba(0,0,0,0)');
  if(!ok)fx(g,'Te faltan '+(it.p-E.oro)+' de oro',118,513,'#b0281e',9,'left','rgba(0,0,0,0)');
  btn(g,T.bCo,{txt:'COMPRAR',sub:' ',on:ok&&n<40,col:['#8fd86a','#4f9a32','#2f6a1e'],subf:(g,x,y,w,h)=>{D.moneda(g,x+w/2-12,y+h/2+8,1);fx(g,String(it.p),x+w/2-4,y+h/2+12,'#fff6c8',10,'left');}});
  btn(g,T.bVe,{txt:'VENDER',sub:'+'+v,on:k>0,conf:confOn('vend'),col:['#d96a5a','#9a2f26','#4a110e']});}
 botonX(g,T.bCerrar);avisoPanel(g);};
// Pestaña MASCOTAS: el gato negro (muy caro, una sola vez)
T.dibGato=function(g,t){const E=C.estado,c=C.gato.costo,tiene=!!E.gato,ok=E.oro>=c;
 const s={x:24,y:152,w:312,h:150};piedra(g,s,10);g.save();g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,10);g.clip();
 const lg=g.createRadialGradient(180,s.y+110,4,180,s.y+110,140);lg.addColorStop(0,'rgba(125,255,138,.18)');lg.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=lg;g.fillRect(s.x,s.y,s.w,s.h);
 GA.prev(g,175,s.y+138,1.95,t);g.restore();g.strokeStyle='#241309';g.lineWidth=2;g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,10);g.stroke();
 fx(g,'GATO NEGRO',180,s.y+24,'#d8ffe0',17,'center','rgba(10,20,12,.95)',FT2);
 const r={x:24,y:310,w:312,h:196};UI.caja(g,r,'clara',12);
 [['ORO x2','cada héroe vencido da el doble de oro','#8f640c'],['BUSCA COSAS','monedas y pociones; a veces gemas o pociones raras','#2f6a34'],['AURA','se sienta y cura +'+C.gato.aura.cura+'/s a su sala unos segundos','#2f8a5a'],['CAZA','de vez en cuando salta sobre un héroe','#9a2f26'],['TRANQUILO','los héroes lo ignoran','#5a3a7a']].forEach(([a,b,col],i)=>{const y=r.y+24+i*36;
  g.beginPath();g.arc(r.x+18,y-4,5,0,7);g.fillStyle=col;g.fill();fx(g,a,r.x+30,y,'#4a2c14',11,'left','rgba(0,0,0,0)',FT2);fx(g,b,r.x+30,y+14,'#6a4a2a',9,'left','rgba(0,0,0,0)');});
 if(tiene)btn(g,T.bGato,{txt:'YA VIVE EN TU MAZMORRA',on:false});
 else btn(g,T.bGato,{txt:'ADOPTAR',sub:' ',on:ok,conf:confOn('gato'),col:['#8fd86a','#4f9a32','#2f6a1e'],subf:(g,x,y,w,h)=>{D.moneda(g,x+w/2-22,y+h/2+9,1.1);fx(g,String(c),x+w/2-12,y+h/2+13,ok?'#fff6c8':'#e8d8d0',11,'left');}});
 if(!tiene&&!ok)fx(g,'Te faltan '+(c-E.oro)+' de oro',180,578,'#b0281e',10,'center','rgba(0,0,0,0)');};
