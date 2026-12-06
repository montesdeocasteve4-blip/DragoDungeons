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
T.tab=0;T.tabs=[{x:136,y:84,w:98,h:26},{x:238,y:84,w:98,h:26}];
T.lista=()=>T.items.filter(it=>!!it.pared===(T.tab===1));
T.card=i=>({x:24+(i%2)*162,y:122+Math.floor(i/2)*112,w:150,h:104});
T.bCerrar={x:110,y:580,w:140,h:32};T.bC=i=>{const c=T.card(i);return{x:c.x+6,y:c.y+72,w:84,h:28};};T.bV=i=>{const c=T.card(i);return{x:c.x+94,y:c.y+72,w:50,h:28};}; // COMPRAR y VENDER de cada tarjeta (solo estos botones actúan)
T.abrir=()=>{T.abierta=true;T.sel=-1;};T.cerrar=()=>{T.abierta=false;};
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
 if(dentro(p,T.bCerrar)||x<10||x>350||y<42){T.cerrar();return;}
 T.tabs.forEach((b,i)=>{if(dentro(p,b))T.tab=i;});
 T.lista().forEach((it,i)=>{if(dentro(p,T.bC(i)))T.comprar(T.items.indexOf(it));else if(dentro(p,T.bV(i)))T.vender(it.id);});};
function boton(g,b,txt,col,col2,on){g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=on?col:'#8a7456';g.fill();g.strokeStyle=on?col2:'#5e4c34';g.lineWidth=2;g.stroke();
 g.fillStyle=on?'#2a1a05':'#d7c9a8';g.font='12px '+FT;g.textAlign='center';g.fillText(txt,b.x+b.w/2,b.y+b.h/2+4.5);}
T.dibujar=function(g,t){const E=C.estado;T.tf=Math.max(0,(T.tf||0)-1/60);
 g.fillStyle='rgba(10,8,14,.82)';g.fillRect(0,0,C.W,C.H);
 // marco de madera con remaches dorados
 g.beginPath();g.roundRect(12,46,336,584,16);let gr=g.createLinearGradient(0,46,0,630);gr.addColorStop(0,'#7a4b2a');gr.addColorStop(1,'#4d2f18');g.fillStyle=gr;g.fill();g.strokeStyle='#241309';g.lineWidth=3;g.stroke();
 g.strokeStyle='rgba(255,220,150,.25)';g.lineWidth=1.5;g.beginPath();g.roundRect(15,49,330,578,14);g.stroke();
 g.beginPath();g.roundRect(20,76,320,545,10);gr=g.createLinearGradient(0,76,0,621);gr.addColorStop(0,'#ecdcb2');gr.addColorStop(1,'#d9c58f');g.fillStyle=gr;g.fill();g.strokeStyle='#3a2210';g.lineWidth=2;g.stroke();
 for(const[x,y]of[[26,56],[334,56],[26,620],[334,620]]){g.beginPath();g.arc(x,y,4,0,7);g.fillStyle='#f2c230';g.fill();g.strokeStyle='#8f640c';g.lineWidth=1.2;g.stroke();}
 // cinta con el título
 g.beginPath();g.moveTo(52,28);g.lineTo(308,28);g.lineTo(296,52);g.lineTo(308,76);g.lineTo(52,76);g.lineTo(64,52);g.closePath();gr=g.createLinearGradient(0,28,0,76);gr.addColorStop(0,'#c4453a');gr.addColorStop(1,'#8e2a24');g.fillStyle=gr;g.fill();g.strokeStyle='#4a110e';g.lineWidth=2.5;g.stroke();
 g.strokeStyle='#f2c230';g.lineWidth=1.4;g.beginPath();g.moveTo(70,33);g.lineTo(290,33);g.moveTo(70,71);g.lineTo(290,71);g.stroke();
 g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='rgba(60,10,8,.9)';g.lineWidth=4;g.font='19px '+FT2;g.strokeText('TIENDA DEL DRAGÓN',180,52);g.fillText('TIENDA DEL DRAGÓN',180,52);
 g.font='10px '+FT;g.fillStyle='#ffe9b8';g.fillText('Decora tu mazmorra',180,66);
 // oro
 g.beginPath();g.roundRect(24,84,104,26,13);g.fillStyle='#3a2a18';g.fill();g.strokeStyle='#f2c230';g.lineWidth=1.6;g.stroke();
 D.moneda(g,42,97,1.6);g.fillStyle='#ffe27a';g.font='14px '+FT;g.textAlign='left';g.fillText(E.oro,56,102);
 T.tabs.forEach((b,i)=>{const on=T.tab===i;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,9);g.fillStyle=on?'#d9a21b':'#b8a97e';g.fill();g.strokeStyle=on?'#8f640c':'#7a5a34';g.lineWidth=2;g.stroke();
  g.fillStyle=on?'#2a1a05':'#6a5a40';g.font='11px '+FT;g.textAlign='center';g.fillText(i?'PARED':'SUELO',b.x+b.w/2,b.y+17);});
 // tarjetas
 T.lista().forEach((it,i)=>{const c=T.card(i),ok=E.oro>=it.p,pres=T.flash===T.items.indexOf(it)&&T.tf>0;
  g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,10);gr=g.createLinearGradient(0,c.y,0,c.y+c.h);gr.addColorStop(0,pres?'#fff3c4':'#f8eed0');gr.addColorStop(1,'#eadbb0');g.fillStyle=gr;g.fill();g.strokeStyle=pres?'#f2a31b':'#7a5a34';g.lineWidth=pres?3:2;g.stroke();
  // ventana de vista previa (piedra oscura)
  g.save();g.beginPath();g.roundRect(c.x+8,c.y+8,58,60,8);g.fillStyle='#3a3441';g.fill();g.clip();
  const lg=g.createRadialGradient(c.x+37,c.y+42,2,c.x+37,c.y+42,40);lg.addColorStop(0,'rgba(120,150,110,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(c.x+8,c.y+8,58,60);
  g.translate(c.x+37,c.y+44+(it.oy||0));g.scale(it.s,it.s);it.dib(g);
  if(D.LUZ[it.id]){D.llama(g,0,D.LUZ[it.id].dy+4,D.LUZ[it.id].k,t);}g.restore();
  g.beginPath();g.roundRect(c.x+8,c.y+8,58,60,8);g.strokeStyle='#241309';g.lineWidth=2;g.stroke();
  g.textAlign='left';g.fillStyle='#4a2c14';g.font='12px '+FT;g.fillText(it.n,c.x+72,c.y+24);
  g.fillStyle='#7a5a3a';g.font='9.5px '+FT;const w=it.d.split(' ');let l1='',l2='';for(const x of w)(g.measureText(l1+' '+x).width<74&&!l2?l1+=(l1?' ':'')+x:l2+=(l2?' ':'')+x);g.fillText(l1,c.x+72,c.y+38);g.fillText(l2,c.x+72,c.y+49);
  const n=T.cuenta(it.id);if(n){g.beginPath();g.roundRect(c.x+72,c.y+54,38,14,7);g.fillStyle='#5a7a3a';g.fill();g.fillStyle='#fff';g.font='9px '+FT;g.textAlign='center';g.fillText('x'+n,c.x+91,c.y+64);}
  const nb=T.cuenta(it.id),bc=T.bC(i),bv=T.bV(i);
  g.beginPath();g.roundRect(bc.x,bc.y,bc.w,bc.h,8);gr=g.createLinearGradient(0,bc.y,0,bc.y+bc.h);gr.addColorStop(0,ok?'#f2c230':'#b5a98e');gr.addColorStop(1,ok?'#c4860f':'#8f846c');g.fillStyle=gr;g.fill();g.strokeStyle=ok?'#6a440a':'#5e5444';g.lineWidth=2;g.stroke();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.roundRect(bc.x+3,bc.y+2,bc.w-6,5,3);g.fill();
  g.textAlign='center';g.fillStyle=ok?'#2a1a05':'#ece3cf';g.font='9px '+FT;g.fillText('COMPRAR',bc.x+bc.w/2,bc.y+14);D.moneda(g,bc.x+bc.w/2-14,bc.y+21,1);g.textAlign='left';g.font='11px '+FT;g.fillText(it.p,bc.x+bc.w/2-8,bc.y+25);
  g.beginPath();g.roundRect(bv.x,bv.y,bv.w,bv.h,8);gr=g.createLinearGradient(0,bv.y,0,bv.y+bv.h);gr.addColorStop(0,nb?'#d96a5a':'#b5a98e');gr.addColorStop(1,nb?'#9a2f26':'#8f846c');g.fillStyle=gr;g.fill();g.strokeStyle=nb?'#4a110e':'#5e5444';g.lineWidth=2;g.stroke();
  g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.roundRect(bv.x+3,bv.y+2,bv.w-6,5,3);g.fill();
  g.textAlign='center';g.fillStyle=nb?'#fff':'#ece3cf';g.font='9px '+FT;g.fillText('VENDER',bv.x+bv.w/2,bv.y+14);g.font='10px '+FT;g.fillText('+'+Math.floor(it.p*.8),bv.x+bv.w/2,bv.y+25);});
 boton(g,T.bCerrar,'CERRAR','#d9a21b','#8f640c',true);
 if(aviso.t>0){g.globalAlpha=Math.min(1,aviso.t*2);g.fillStyle='#fff';g.font='15px '+FT;g.textAlign='center';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;g.strokeText(aviso.txt,180,568);g.fillText(aviso.txt,180,568);g.globalAlpha=1;}
};
