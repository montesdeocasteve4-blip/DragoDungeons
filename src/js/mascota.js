// ===== MASCOTAS =====
// Mascotas = compañeros del dragón que se compran con gemas rojas (tienda de gemas) y se equipan desde su panel (MA). Solo una equipada a la vez.
// Para añadir una: una entrada más en MA.lista (nombre, descripción, costo, dibujo) y su comportamiento en PET.
// PERRO ESQUELETO: (1) recoge cadáveres ya esqueleto y los manda al ALMACÉN (~15 s cada uno), (2) los enemigos lo ignoran,
// (3) equipado: x1.5 vida a todos los aliados de la sala donde está, (4) sin cadáveres que recoger, muerde al enemigo más cercano con el daño del esbirro más fuerte de esa sala (o nivel 1).
C.pet={recoge:15,vel:125,vida:1.5,golpe:.9,costo:8,nv1:()=>C.esbirro.dano*C.lvMult(1,0)};
const PET={p:null};
PET.activa=()=>C.modo==='normal'&&!DG.activo()&&C.gem.petOn==='perro'&&C.gem.pets.includes('perro');
PET.ir=function(p,tx,ty,v,dt){ // camina hacia (tx,ty) pasando por el arco de las puertas entre salas
 const s=C.sala,cx=s.x+s.w/2,a=C.salaDe(p.y),b=C.salaDe(ty);let wx=tx,wy=ty;
 if(a!==b){const k=b>a?a:a-1,dv=C.divs[k],dn=b>a,pre=dn?dv-C.pared-20:dv+20,far=dn?dv+16:dv-C.pared-16,dentro=p.y>dv-C.pared-6&&p.y<dv+6;
  wx=cx;wy=(dentro||Math.abs(p.x-cx)<=C.puerta-8)?far:pre;}
 const dx=wx-p.x,dy=wy-p.y,l=Math.hypot(dx,dy);if(l>2){const m=Math.min(l,v*dt);p.x+=dx/l*m;p.y+=dy/l*m;p.mov=true;if(Math.abs(dx)>2)p.face=dx>0?1:-1;}
 return Math.hypot(tx-p.x,ty-p.y);};
// daño de su mordida: el del esbirro más alto de la sala del perro (aunque haya caído); sin esbirros allí, el de uno nivel 1
PET.dano=function(sala){let d=0;for(const e of es){if(C.salaDe(e.y)!==sala)continue;d=Math.max(d,e.E.dano*e.lv);}return d||C.pet.nv1();};
PET.tick=function(dt){
 const act=PET.activa();
 // bono de vida x1.5 a los aliados de la sala del perro (y se quita al irse o al guardarlo)
 const R=act&&PET.p?C.salaDe(PET.p.y):-1,ajusta=u=>{const w=C.salaDe(u.y)===R?C.pet.vida:1;if((u.petM||1)!==w){const f=u.vida/u.vidaMax;u.vidaMax=Math.round(u.vidaMax/(u.petM||1)*w);u.vida=Math.max(1,Math.round(u.vidaMax*f));u.petM=w;}};
 for(const e of es)if(!e.muerto)ajusta(e);if(!dr.ce&&!dr.espec)ajusta(dr);
 if(!act){PET.p=null;return;}
 const E=C.estado,s=C.sala;
 if(!PET.p)PET.p={x:dr.x-26,y:dr.y+10,face:1,t:0,mov:false,est:'idle',pa:0,tim:0,c:null,atk:0};
 const p=PET.p;p.t+=dt;p.mov=false;const yA=p.y;
 if(p.est==='bite'){p.pa+=dt/.4;if(p.pa>=1){p.est='idle';p.pa=0;}}
 else{
  // 1) cadáveres listos (esqueleto) → almacén
  if(p.c&&(!E.cuerpos.includes(p.c)||E.sk.length>=C.alma.almacen)){p.c=null;p.tim=0;if(p.est==='dig')p.est='idle';}
  if(!p.c&&E.sk.length<C.alma.almacen){let bd=1e9;for(const c of E.cuerpos){if(!CU.listo(c))continue;const q=Math.hypot(c.x-p.x,c.y-p.y)+Math.abs(C.salaDe(c.y)-C.salaDe(p.y))*150;if(q<bd){bd=q;p.c=c;}}p.tim=0;}
  if(p.c){const d=PET.ir(p,p.c.x-12*p.face*0-0,p.c.y+4,C.pet.vel,dt);
   if(d<8){p.est='dig';p.tim+=dt;p.face=p.c.x>=p.x?1:-1;
    if(p.tim>=C.pet.recoge){const i=E.cuerpos.indexOf(p.c);if(i>=0){E.sk.push({t:p.c.t||'soldado',nv:1,as:0});E.cuerpos.splice(i,1);C.guardar();S.despierta&&S.despierta();aviso={txt:'El perro llevó un esqueleto al ALMACÉN',t:2.2};}p.c=null;p.tim=0;p.est='idle';}}
   else{p.est='idle';p.tim=0;}}
  else{
   // 2) sin cadáveres: ataca al enemigo más cercano
   let ob=null,bd=1e9;for(const h of hs){if(h.muerto)continue;const q=Math.hypot(h.x-p.x,h.y-p.y)+Math.abs(C.salaDe(h.y)-C.salaDe(p.y))*150;if(q<bd){bd=q;ob=h;}}
   p.atk=Math.max(0,p.atk-dt);
   if(ob){const d=PET.ir(p,ob.x-(ob.x>p.x?18:-18),ob.y+3,C.pet.vel*1.1,dt);if(Math.abs(ob.x-p.x)<26&&Math.abs(ob.y-p.y)<14){p.face=ob.x>=p.x?1:-1;if(p.atk<=0){p.est='bite';p.pa=0;p.atk=C.pet.golpe;p.golpea=ob;}}}
   else{p.est='idle';const d=Math.hypot(dr.x-p.x,dr.y-p.y);if(d>60)PET.ir(p,dr.x-30*dr.face,dr.y+8,C.pet.vel,dt);}}
 }
 // el mordisco daña en el punto de la estocada (pa≈.5)
 if(p.est==='bite'&&p.golpea&&p.pa>=.45){const h=p.golpea;p.golpea=null;if(!h.muerto){h.dano(PET.dano(C.salaDe(p.y)));if(typeof empuja==='function')empuja(h,p.x,p.y,90);}}
 // límites de la sala y muros
 p.x=Math.max(s.x+12,Math.min(s.x+s.w-12,p.x));p.y=Math.max(s.y+14,Math.min(s.y+s.h-8,p.y));C.chocar(p,yA);};
PET.dibujar=function(g){const p=PET.p;if(!p)return;const k=1.02;g.save();g.translate(p.x,p.y);g.scale(k,k);D.perro(g,{x:0,y:0,face:p.face,t:p.t,mov:p.mov,est:p.est,pa:p.pa});g.restore();
 if(p.est==='dig'&&p.c){const w=34,x=p.x-w/2,y=p.y-30;rr(g,x,y,w,5,2.5,'#1d1a22','#000',.8);rr(g,x+1,y+1,(w-2)*Math.min(1,p.tim/C.pet.recoge),3,1.5,'#7dff8a');}}; // barra: progreso al recoger

// ----- Panel de mascotas -----
const MA={abierto:false,bCerrar:{x:110,y:580,w:140,h:32},bEq:{x:196,y:236,w:132,h:42}};
MA.lista=[{id:'perro',nombre:'Perro esqueleto',costo:()=>C.pet.costo,
 desc:['Recoge cadáveres y los lleva al','ALMACÉN (unos 15 s cada uno)','Los enemigos lo ignoran','Equipado: x1.5 vida a los aliados de su sala','Sin cadáveres: muerde al enemigo más cercano','(daño del esbirro más fuerte de su sala)'],
 dib:(g,t)=>D.perro(g,{x:0,y:0,face:1,t,mov:false,est:'idle',pa:0})}];
MA.tiene=id=>C.gem.pets.includes(id);
MA.abrir=()=>{MA.abierto=true;};MA.cerrar=()=>{MA.abierto=false;C.guardarGem();};
MA.tocar=function(x,y){const p={x,y};if(dentro(p,MA.bCerrar)||x<10||x>350||y<30||y>630){MA.cerrar();return;}
 const m=MA.lista[0];if(dentro(p,MA.bEq)){if(!MA.tiene(m.id)){aviso={txt:'Se compra con gemas rojas en la tienda de gemas',t:2.2};return;}C.gem.petOn=C.gem.petOn===m.id?'':m.id;C.guardarGem();PET.p=null;aviso={txt:C.gem.petOn?'Perro equipado':'Perro guardado',t:1.6};}};
MA.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.86)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'MASCOTAS','Compañeros del dragón');
 const m=MA.lista[0],tiene=MA.tiene(m.id),on=C.gem.petOn===m.id,c={x:24,y:96,w:312,h:300};
 g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,14);const gr=g.createLinearGradient(0,c.y,0,c.y+c.h);gr.addColorStop(0,'#f4ead0');gr.addColorStop(1,'#dccca2');g.fillStyle=gr;g.fill();g.strokeStyle=on?'#4aa84a':'#7a5a34';g.lineWidth=on?3:2.4;g.stroke();
 const pb={x:c.x+12,y:c.y+12,w:150,h:118};piedra(g,pb,12);g.save();g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,12);g.clip();const lg=g.createRadialGradient(pb.x+75,pb.y+70,4,pb.x+75,pb.y+70,90);lg.addColorStop(0,'rgba(125,255,138,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(pb.x,pb.y,pb.w,pb.h);
 g.translate(pb.x+70,pb.y+92);g.scale(2.4,2.4);if(!tiene){g.globalAlpha=.55;}m.dib(g,t);g.restore();g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,12);g.strokeStyle='#241309';g.lineWidth=2.2;g.stroke();
 fx(g,m.nombre,c.x+176,c.y+36,'#4a2c14',15,'left','rgba(255,240,200,0)',FT2);
 fx(g,tiene?(on?'EQUIPADO':'En tu colección'):'No la tienes',c.x+176,c.y+58,on?'#2f8a3a':tiene?'#6a4a2a':'#a0452c',11,'left','rgba(255,240,200,0)');
 btn(g,MA.bEq,{txt:tiene?(on?'GUARDAR':'EQUIPAR'):'COMPRAR',sub:tiene?(on?'quitar mascota':'sale a pelear'):C.pet.costo+' gemas rojas',on:tiene,col:on?['#d05a4a','#8a2a20','#4a0e0a']:['#5fd070','#2a7a36','#12401a']});
 MA.bEq.y=c.y+140;
 m.desc.forEach((d,k)=>fx(g,(k<5?'• ':'  ')+d,c.x+14,c.y+196+k*16,'#4a2c14',10,'left','rgba(255,240,200,0)'));
 for(let i=0;i<2;i++){const q={x:24,y:412+i*80,w:312,h:70};g.save();g.setLineDash([6,5]);g.beginPath();g.roundRect(q.x,q.y,q.w,q.h,12);g.fillStyle='rgba(60,45,30,.10)';g.fill();g.strokeStyle='rgba(90,60,30,.45)';g.lineWidth=2;g.stroke();g.restore();
  fx(g,i?'Más habilidades de mascota':'Próximas mascotas',q.x+q.w/2,q.y+q.h/2+4,'#8a7a5a',11,'center','rgba(255,240,200,0)');}
 botonX(g,MA.bCerrar);avisoPanel(g,566);};
