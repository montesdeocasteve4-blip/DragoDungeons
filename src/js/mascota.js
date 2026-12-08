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
PET.st=()=>{const q=C.gem.petSt=C.gem.petSt||{};for(const k of['rec','dano','saltos','mord'])q[k]=q[k]||0;return q;}; // estadísticas de por vida del perro
// Ataques (combo): MORDIDA x1, MORDIDA x1, ZARPAZO x1.3 (empuja) y, si el enemigo está a media distancia, SALTO con daño en área x1.8
C.pet.mult={bite:1,claw:1.3,salto:1.8};C.pet.saltoMin=45;C.pet.saltoMax=150;C.pet.saltoRad=52;C.pet.saltoCd=4.5;C.pet.combo=3;
PET.pega=function(p,h,mult,emp){if(h.muerto)return;const d=PET.dano(C.salaDe(p.y))*mult;h.dano(d);empuja(h,p.x,p.y,emp);const S=PET.st();S.dano+=d;S.mord++;};
PET.tick=function(dt){
 const act=PET.activa();
 // bono de vida x1.5 a los aliados de la sala del perro (y se quita al irse o al guardarlo)
 const R=act&&PET.p?C.salaDe(PET.p.y):-1,ajusta=u=>{const w=C.salaDe(u.y)===R?C.pet.vida:1;if((u.petM||1)!==w){const f=u.vida/u.vidaMax;u.vidaMax=Math.round(u.vidaMax/(u.petM||1)*w);u.vida=Math.max(1,Math.round(u.vidaMax*f));u.petM=w;}};
 for(const e of es)if(!e.muerto)ajusta(e);if(!dr.ce&&!dr.espec)ajusta(dr);
 if(!act){PET.p=null;return;}
 const E=C.estado,s=C.sala;
 if(!PET.p)PET.p={x:dr.x-26,y:dr.y+10,face:1,t:0,mov:false,run:false,est:'idle',pa:0,lt:0,z:0,tim:0,c:null,atk:0,leapCd:0,combo:0,fx:[]};
 const p=PET.p;p.t+=dt;p.mov=false;p.run=false;const yA=p.y;p.leapCd=Math.max(0,p.leapCd-dt);p.atk=Math.max(0,p.atk-dt);
 for(const f of p.fx)f.t+=dt;p.fx=p.fx.filter(f=>f.t<.55);
 const ocupado=['bite','claw','crouch','leap','land'].includes(p.est);
 if(ocupado){
  if(p.est==='bite'||p.est==='claw'){const dur=p.est==='claw'?.5:.4;p.pa+=dt/dur;
   if(p.golpea&&p.pa>=.45){const h=p.golpea;p.golpea=null;PET.pega(p,h,p.est==='claw'?C.pet.mult.claw:C.pet.mult.bite,p.est==='claw'?170:80);}
   if(p.pa>=1){p.est='idle';p.pa=0;if(p.combo>=C.pet.combo){p.combo=0;p.atk=1.3;}else p.atk=.1;}}
  else if(p.est==='crouch'){p.lt+=dt;if(p.lt>=.22){p.est='leap';p.lt=0;}}
  else if(p.est==='leap'){p.lt+=dt;const u=Math.min(1,p.lt/.5);p.x=p.sx+(p.tx-p.sx)*u;p.y=p.sy+(p.ty-p.sy)*u;p.z=Math.sin(u*Math.PI)*30;
   if(u>=1){p.z=0;p.est='land';p.lt=0;p.leapCd=C.pet.saltoCd;PET.st().saltos++;p.fx.push({x:p.x,y:p.y,t:0});
    for(const h of hs){if(h.muerto||C.salaDe(h.y)!==C.salaDe(p.y))continue;if(Math.hypot(h.x-p.x,h.y-p.y)<C.pet.saltoRad)PET.pega(p,h,C.pet.mult.salto,180);}}}
  else if(p.est==='land'){p.lt+=dt;if(p.lt>=.25){p.est='idle';p.lt=0;p.combo=1;p.atk=.05;}}
 }else{
  // 1) cadáveres listos (esqueleto) → almacén
  if(p.c&&(!E.cuerpos.includes(p.c)||E.sk.length>=C.alma.almacen)){p.c=null;p.tim=0;if(p.est==='dig')p.est='idle';}
  const hay=hs.some(h=>!h.muerto);if(!hay)p.pelea=false; // la oleada terminó: deja de estar 'defendiendo'
  const defiende=C.gem.petPri==='defender'; // prioridad: 'recoger' (por defecto) o 'defender'. Siempre termina lo que ya empezó (el esqueleto o la oleada)
  if(!p.c&&!p.pelea&&!(defiende&&hay)&&E.sk.length<C.alma.almacen){let bd=1e9;for(const c of E.cuerpos){if(!CU.listo(c))continue;const q=Math.hypot(c.x-p.x,c.y-p.y)+Math.abs(C.salaDe(c.y)-C.salaDe(p.y))*150;if(q<bd){bd=q;p.c=c;}}p.tim=0;}
  if(p.c){const d=PET.ir(p,p.c.x,p.c.y+4,C.pet.vel,dt);p.run=d>70;
   if(d<8){p.est='dig';p.tim+=dt;p.face=p.c.x>=p.x?1:-1;
    if(p.tim>=C.pet.recoge){const i=E.cuerpos.indexOf(p.c);if(i>=0){E.sk.push({t:p.c.t||'soldado',nv:1,as:0});E.cuerpos.splice(i,1);PET.st().rec++;C.guardar();C.guardarGem();S.despierta&&S.despierta();aviso={txt:'El perro llevó un esqueleto al ALMACÉN',t:2.2};}p.c=null;p.tim=0;p.est='idle';}}
   else{p.est='idle';p.tim=0;}}
  else{
   // 2) sin cadáveres: ataca al enemigo más cercano (combo + salto)
   let ob=null,bd=1e9;for(const h of hs){if(h.muerto)continue;const q=Math.hypot(h.x-p.x,h.y-p.y)+Math.abs(C.salaDe(h.y)-C.salaDe(p.y))*150;if(q<bd){bd=q;ob=h;}}
   p.est='idle';
   if(ob){p.pelea=true;const dx=ob.x-p.x,dy=ob.y-p.y,d0=Math.hypot(dx,dy),misma=C.salaDe(ob.y)===C.salaDe(p.y);
    if(misma&&p.leapCd<=0&&d0>C.pet.saltoMin&&d0<C.pet.saltoMax){p.est='crouch';p.lt=0;p.face=dx>=0?1:-1;p.sx=p.x;p.sy=p.y;p.tx=ob.x-(dx>=0?16:-16);p.ty=ob.y+2;}
    else if(Math.abs(dx)<26&&Math.abs(dy)<14){p.face=dx>=0?1:-1;if(p.atk<=0){p.est=p.combo===C.pet.combo-1?'claw':'bite';p.pa=0;p.golpea=ob;p.combo++;}}
    else{const d=PET.ir(p,ob.x-(dx>0?18:-18),ob.y+3,C.pet.vel*1.1,dt);p.run=d>50;}}
   else{p.combo=0;const d=Math.hypot(dr.x-p.x,dr.y-p.y);if(d>60){PET.ir(p,dr.x-30*dr.face,dr.y+8,C.pet.vel,dt);p.run=d>150;}}}
 }
 // límites de la sala y muros
 if(p.est!=='leap'){p.x=Math.max(s.x+12,Math.min(s.x+s.w-12,p.x));p.y=Math.max(s.y+14,Math.min(s.y+s.h-8,p.y));C.chocar(p,yA);}};
PET.dibujar=function(g){const p=PET.p;if(!p)return;const k=1.02;
 for(const f of p.fx){const u=f.t/.55;g.save();g.translate(f.x,f.y);g.strokeStyle='rgba(255,255,255,'+(.8*(1-u)).toFixed(2)+')';g.lineWidth=2.4*(1-u)+.5;g.beginPath();g.ellipse(0,0,C.pet.saltoRad*u,C.pet.saltoRad*u*.38,0,0,7);g.stroke();
  for(let i=0;i<7;i++){const a=i*.9+f.x,r=C.pet.saltoRad*.9*u;g.fillStyle='rgba(120,105,80,'+(.7*(1-u)).toFixed(2)+')';g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r*.4-u*5,2.6*(1-u*.5),0,7);g.fill();}g.restore();} // onda y polvo del aterrizaje
 g.save();g.translate(p.x,p.y);g.scale(k,k);D.perro(g,{x:0,y:0,face:p.face,t:p.t,mov:p.mov,run:p.run,est:p.est,pa:p.pa,lt:p.lt,z:p.z});g.restore();
 if(p.est==='dig'&&p.c){const w=34,x=p.x-w/2,y=p.y-30;rr(g,x,y,w,5,2.5,'#1d1a22','#000',.8);rr(g,x+1,y+1,(w-2)*Math.min(1,p.tim/C.pet.recoge),3,1.5,'#7dff8a');}}; // barra: progreso al recoger

// ----- Panel de mascotas -----
const MA={abierto:false,bCerrar:{x:110,y:580,w:140,h:32},bEq:{x:194,y:162,w:132,h:42},bPri:{x:36,y:366,w:288,h:30}};
MA.lista=[{id:'perro',nombre:'Perro esqueleto',costo:()=>C.pet.costo,
 desc:['Recoge cadáveres y los lleva al ALMACÉN','Los enemigos lo ignoran','Equipado: x1.5 vida a los aliados de su sala','Sin cadáveres: combo de mordidas y zarpazo,','y salta sobre enemigos a media distancia'],
 dib:(g,t)=>D.perro(g,{x:0,y:0,face:1,t,mov:false,est:'idle',pa:0})}];
MA.pri=()=>C.gem.petPri==='defender'?'defender':'recoger';
MA.tiene=id=>C.gem.pets.includes(id);
MA.abrir=()=>{MA.abierto=true;};MA.cerrar=()=>{MA.abierto=false;C.guardarGem();};
MA.tocar=function(x,y){const p={x,y};if(dentro(p,MA.bCerrar)||x<10||x>350||y<30||y>630){MA.cerrar();return;}
 const m=MA.lista[0];if(dentro(p,MA.bPri)){const nu=p.x<MA.bPri.x+MA.bPri.w/2?'recoger':'defender';if(nu===MA.pri())return;C.gem.petPri=nu;C.guardarGem();aviso={txt:C.gem.petPri==='defender'?'DEFENDER primero (recoge si no hay enemigos). Termina lo que empezó':'RECOGER primero (defiende si no hay cadáveres). Termina lo que empezó',t:2.4};return;}if(dentro(p,MA.bEq)){if(!MA.tiene(m.id)){const c=m.costo();if(C.gem.n<c){aviso={txt:'Te faltan '+(c-C.gem.n)+' gemas rojas (Conquista)',t:2.2};return;}if(!conf2('pet','Toca otra vez para comprar ('+c+' gemas)'))return;C.gem.n-=c;C.gem.pets.push(m.id);C.guardarGem();S.pocion&&S.pocion();aviso={txt:'¡Perro esqueleto! Ahora EQUÍPALO',t:2.2};return;}C.gem.petOn=C.gem.petOn===m.id?'':m.id;C.guardarGem();PET.p=null;aviso={txt:C.gem.petOn?'Perro equipado':'Perro guardado',t:1.6};}};
MA.dibujar=function(g,t){g.fillStyle='rgba(10,8,14,.86)';g.fillRect(0,0,C.W,C.H);marco(g,{x:12,y:46,w:336,h:584},'MASCOTAS','Compañeros del dragón');
 const m=MA.lista[0],tiene=MA.tiene(m.id),on=C.gem.petOn===m.id,c={x:24,y:92,w:312,h:232};
 g.beginPath();g.roundRect(c.x,c.y,c.w,c.h,14);const gr=g.createLinearGradient(0,c.y,0,c.y+c.h);gr.addColorStop(0,'#f4ead0');gr.addColorStop(1,'#dccca2');g.fillStyle=gr;g.fill();g.strokeStyle=on?'#4aa84a':'#7a5a34';g.lineWidth=on?3:2.4;g.stroke();
 const pb={x:c.x+10,y:c.y+10,w:150,h:118};piedra(g,pb,12);g.save();g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,12);g.clip();const lg=g.createRadialGradient(pb.x+75,pb.y+70,4,pb.x+75,pb.y+70,90);lg.addColorStop(0,'rgba(125,255,138,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(pb.x,pb.y,pb.w,pb.h);
 // vista previa animada: trota, muerde, zarpea y salta en bucle
 {const T=t%7.2;let e={est:'idle',mov:false,run:false,pa:0,lt:0,z:0};
  if(T<2)e={est:'idle',mov:true,run:false,pa:0,lt:0,z:0};else if(T<3.1)e={est:'bite',mov:false,pa:(T-2)/.55%1,lt:0,z:0};else if(T<3.9)e={est:'claw',mov:false,pa:Math.min(1,(T-3.1)/.7),lt:0,z:0};
  else if(T<4.2)e={est:'crouch',mov:false,pa:0,lt:(T-3.9),z:0};else if(T<4.7)e={est:'leap',mov:false,pa:0,lt:T-4.2,z:Math.sin((T-4.2)/.5*Math.PI)*30};else if(T<5)e={est:'land',mov:false,pa:0,lt:T-4.7,z:0};else e={est:'idle',mov:true,run:true,pa:0,lt:0,z:0};
  g.translate(pb.x+66,pb.y+100);g.scale(1.75,1.75);if(!tiene)g.globalAlpha=.55;D.perro(g,{x:0,y:0,face:1,t,...e});}
 g.restore();g.beginPath();g.roundRect(pb.x,pb.y,pb.w,pb.h,12);g.strokeStyle='#241309';g.lineWidth=2.2;g.stroke();
 fx(g,m.nombre,c.x+170,c.y+30,'#4a2c14',15,'left','rgba(255,240,200,0)',FT2);
 fx(g,tiene?(on?'EQUIPADO':'En tu colección'):'No la tienes',c.x+170,c.y+50,on?'#2f8a3a':tiene?'#6a4a2a':'#a0452c',11,'left','rgba(255,240,200,0)');
 btn(g,MA.bEq,{txt:tiene?(on?'GUARDAR':'EQUIPAR'):'COMPRAR',sub:tiene?(on?'quitar mascota':'sale a pelear'):C.pet.costo+' gemas rojas',on:tiene||C.gem.n>=m.costo(),conf:!tiene&&confOn('pet'),col:on?['#d05a4a','#8a2a20','#4a0e0a']:tiene?['#5fd070','#2a7a36','#12401a']:['#ff6a78','#c0243a','#4a0a14']});
 if(!tiene){D.gema(g,c.x+178,c.y+222,.8);fx(g,'Tienes '+C.gem.n+' gemas rojas',c.x+190,c.y+226,'#a0452c',9,'left','rgba(255,240,200,0)');}
 m.desc.forEach((d,k)=>fx(g,(k<5?'• ':'  ')+d,c.x+12,c.y+146+k*15,'#4a2c14',10,'left','rgba(255,240,200,0)'));
 // ficha de estadísticas
 const q={x:24,y:334,w:312,h:232};g.beginPath();g.roundRect(q.x,q.y,q.w,q.h,14);const g2=g.createLinearGradient(0,q.y,0,q.y+q.h);g2.addColorStop(0,'#efe3c2');g2.addColorStop(1,'#d9c9a0');g.fillStyle=g2;g.fill();g.strokeStyle='#7a5a34';g.lineWidth=2.4;g.stroke();
 const sala=PET.p?C.salaDe(PET.p.y):C.salaDe(dr.y),d=PET.dano(sala),f1=n=>(Math.round(n*10)/10).toString(),K=C.pet,S=PET.st();
 const fila=(i,lab,val,col)=>{const y=q.y+58+i*16;fx(g,lab,q.x+14,y,'#6a4a2a',10,'left','rgba(255,240,200,0)');fx(g,val,q.x+q.w-14,y,col||'#2a1a05',11,'right','rgba(255,240,200,0)');g.strokeStyle='rgba(90,60,30,.18)';g.lineWidth=1;g.beginPath();g.moveTo(q.x+12,y+5);g.lineTo(q.x+q.w-12,y+5);g.stroke();};
 // prioridad: dos opciones grandes
 fx(g,'¿QUÉ HACE PRIMERO?',q.x+14,q.y+24,'#6a4a2a',9,'left','rgba(255,240,200,0)',FT2);
 {const b=MA.bPri,def=MA.pri()==='defender',h2=b.w/2;[[0,'RECOGER','#2f8a3a'],[1,'DEFENDER','#c0453a']].forEach(([i,tx,col])=>{const on=(i===1)===def,bb={x:b.x+i*h2+(i?3:0),y:b.y,w:h2-3,h:b.h};
   g.beginPath();g.roundRect(bb.x,bb.y,bb.w,bb.h,9);g.fillStyle=on?col:'rgba(60,45,30,.15)';g.fill();g.strokeStyle=on?'#241309':'#a8987a';g.lineWidth=on?2:1.4;g.stroke();fx(g,tx,bb.x+bb.w/2,bb.y+20,on?'#fff':'#8a7a5a',11,'center',on?'rgba(0,0,0,.5)':'rgba(255,240,200,0)',FT2);});
  fx(g,def?'Ataca enemigos; si no hay, recoge cadáveres':'Recoge cadáveres; si no hay, ataca enemigos',180,b.y+b.h+14,'#6a4a2a',9,'center','rgba(255,240,200,0)');}
  fx(g,'ATAQUES (daño '+f1(d)+', el del mejor esbirro de su sala)',q.x+14,q.y+106,'#8a6a3a',8.5,'left','rgba(255,240,200,0)');
 fila(4,'Mordida (combo x2)',f1(d*K.mult.bite),'#b0442c');
 fila(5,'Zarpazo (empuja)',f1(d*K.mult.claw),'#b0442c');
 fila(6,'Salto en área',f1(d*K.mult.salto)+' · radio '+K.saltoRad,'#b0442c');
 fila(7,'Vida extra a su sala','x'+K.vida+'  ·  recoge en '+K.recoge+' s','#2f7a3a');
 // récords de por vida
 fx(g,'DE POR VIDA',q.x+14,q.y+190,'#8a6a3a',9,'left','rgba(255,240,200,0)');
 [['Cadáveres',S.rec],['Daño total',Math.round(S.dano)],['Saltos',S.saltos]].forEach(([l,v],i)=>{const b={x:q.x+12+i*100,y:q.y+195,w:92,h:30};g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,8);g.fillStyle='rgba(60,45,30,.16)';g.fill();fx(g,v,b.x+b.w/2,b.y+14,'#2a1a05',13,'center','rgba(255,240,200,0)');fx(g,l,b.x+b.w/2,b.y+26,'#6a4a2a',8,'center','rgba(255,240,200,0)');});
 botonX(g,MA.bCerrar);avisoPanel(g,566);};
