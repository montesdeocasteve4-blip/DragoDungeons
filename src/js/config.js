const FT="'Digitos','Pixelify Sans','Trebuchet MS',sans-serif",FT2="'Digitos','Erica One','Impact',sans-serif"; // letras de videojuego (incrustadas en el HTML)
if(document.fonts)for(const f of['16px "Pixelify Sans"','16px "Erica One"'])document.fonts.load(f);
// Configuración y números del juego (ajustar aquí).
// 3 partidas independientes (para probar cosas/balance): la 1 usa las claves de siempre; la 2 y 3 llevan sufijo. Se cambia en MODOS > PARTIDAS (recarga la página).
const SLOT=(()=>{try{return Math.max(1,Math.min(3,+localStorage.getItem('dd_slot')||1));}catch(e){return 1;}})(),KS=n=>n===1?'dd1':'dd1_s'+n,KG=n=>n===1?'dd_gem':'dd_gem_s'+n;
const C={
 W:360,H:640,zoom:.78,T:48, // pantalla lógica y tamaño de loseta
 piso:{cols:10,filas:8},muro:{lado:72,arriba:112,abajo:64},
 col:{oscuro:'#0e0c11',humo:'rgba(45,38,52,.55)',dragon:'#54bc5a',heroe:'#b24a32'},
 dragon:{vida:100,vel:130,r:22,k:1.7},
 heroe:{vida:120,subeVida:.1,vel:62,r:12,dano:9,alcance:62,alza:.25,tajo:.12,recupera:.5,pausa:.45,k:1.7},
 aleteo:{choque:36,aturdeChoque:1.3}, // choque contra muro: daño base 36 (antes 14), sube con la velocidad del empujón y con el bono de esbirros, y aturde más
 lancero:{huye:40,front:true,vida:85,subeVida:.1,vel:58,r:12,dano:12,alcance:86,alza:.45,tajo:.15,recupera:.8,pausa:.7,k:1.7}, // héroe con lanza: ataca más lento, más rango, menos vida, un poco más de daño
 cuerpo:{garantiza:3,desde:1,listo:5,max:6,porOleada:2,prob:.1,esbirros:16}, // cada héroe vencido: 10% de dejar cuerpo (máx 2 por oleada, 6 a la vez); a las 5 oleadas ya es esqueleto. Esbirros: máx 1 te sigue + 3 por sala // desde la oleada 3: 1 cuerpo por oleada (el primer soldado vencido), máx 2 a la vez; a las 5 oleadas ya es esqueleto
 dash:{vel:680,dur:.2,cd:1.3,dano:16,empuje:480,alcance:30}, // dash: embestida veloz hacia donde miras, con invulnerabilidad breve; golpea a los héroes que atraviesa (una vez cada uno)
 canon:{min:.3,tMax:1.86,multSeg:3.5,multMax:6.5,recSeg:1.5,radio:80,vel:340,alcance:330,empuje:380}, // cañón de fuego: mantener = cargar; daño 350% del lanzallamas por segundo cargado (máx x6.5), recarga 1.5 s por cada x1, área mayor
 esbirroL:{huye:20,vel:70,vida:56,dano:11,alcance:48,alza:.4,tajo:.12,recupera:.7,pausa:.7}, // esqueleto con lanza: más lento y más alcance, menos vida
 prision:{vel:1.2,max:4,costo:[120,240,400,600],w:256,h:384,lado:288,cz:1.33,gap:60,oro:1.2,dano:1.2,vida:1.2}, // calabozo = sala lateral (256x384) pegada a una sala de tu elección, por la izquierda o la derecha, con 3 celdas; soldado preso x1.2 oro, lancero preso x1.2 daño
 esbirro:{vida:70,vel:82,dano:9,alcance:34,alza:.3,tajo:.1,recupera:.4,pausa:.5}, // daño extra al estrellar al héroe contra un muro y aturdimiento
 lanza:{empuje:75,dano:34,alcance:150,cono:.4,tanque:2.6,recarga:.6,enfria:1.3}, // lanzallamas (números de Dragoncito)
};
// Economía: oro por héroe vencido; el oro compra salas hacia arriba (más camino para el héroe).
// Ritual de almas y niveles de esbirros (todo MUY caro y lento a propósito: más adelante habrá mejoras)
C.alma={velM:n=>1+C.alma.ritual.velPaso*n,almacen:24,max:3,base:600, // almacén de esqueletos (máx), esqueletos oficiantes en el ritual (máx), segundos que tarda UN oficiante en dar 1 alma
 ritual:{costo:10000,mejora:[{oro:25000,alm:20},{oro:60000,alm:60},{oro:140000,alm:150},{oro:320000,alm:350}],vel:[1,1.35,1.8,2.4,3.2],velPaso:.05,velOro:n=>Math.round(250*Math.pow(1.15,n)),velAlm:n=>Math.round(2+1.2*n)}, // velocidad de almas SIN límite: +5% por nivel (aditivo), barata y creciente

 sup:{max:11,base:.01,paso:.001,costo:k=>k===0?{oro:480000,alm:480}:{oro:Math.round(360000*Math.pow(1.3,k-1)),alm:Math.round(360*Math.pow(1.3,k-1))}}, // SUPER RITUAL (la mejora más cara): la 1ª compra lo desbloquea (1% de dar x2 almas); cada mejora siguiente +0.1%
 ex:[{oro:120000,alm:120},{oro:300000,alm:300},{oro:700000,alm:700}],
 nivBase:10,nivSube:3,stat:.04,nivTiempo:.003,ascBono:.10,ascTiempo:.02,costoNivel:n=>Math.max(1,Math.round(1+.12*n*n+.6*n)),ascenso:a=>({alm:Math.round(80*(a+1)*Math.pow(1.3,a)),gem:Math.round(5*(a+1)*Math.pow(1.15,a))})}; // tope de nivel 10 (+3 por ascensión); +4% vida y daño por nivel; ascender = almas + gemas
C.supProb=q=>q&&q.sup>0?C.alma.sup.base+C.alma.sup.paso*(q.sup-1):0;C.lvMult=(nv,as)=>(1+C.alma.stat*(Math.max(1,nv)-1))*(1+C.alma.ascBono*(as|0));C.tope=a=>C.alma.nivBase+C.alma.nivSube*a+a*(a-1)/2; // ascender sin límite: cada vez cuesta más y pide más nivel (13,17,22,28,35,43...)
C.eco={sinRobo:10,pocN:{base:.75,hasta:10,baja:.07,min:.08},premio:25,sube:8,sala:{base:80,mult:1.7},max:3}; // máximo de salas por ahora: 3 (más sería excesivo)
C.estadoNuevo=()=>({salas:1,oro:0,oleada:1,deco:[],cuerpos:[],esb:0,ord:[],tip:[],inv:[],cal:[],pris:[],sk:[],rit:null,ent:null,arb:null,gato:0,alm:0,niv:[],asc:[],lk:[],v:4});C.estado=C.estadoNuevo();C.modo='normal'; // tip = tipo de cada esbirro (soldado|lanza); cal = salas-calabozo [{r,s}] (r = sala contando desde la de abajo, s = 0 izquierda | 1 derecha); pris = presos [{t}] (celda i = i-ésima celda de los calabozos); v = versión de guardado // deco = objetos comprados en la tienda [{t,x,y}]
C.eco.sala.precios=[80,450,900,2600]; // 2.ª sala barata; las siguientes suben fuerte, pero cada sala extra da +15% de oro por héroe (C.bonoSala)
C.bonoSala=()=>1+.15*(C.estado.salas-1);
C.premioOro=()=>Math.round((C.eco.premio+C.eco.sube*(C.estado.oleada-1))*C.prisBono().oro*C.bonoSala()*(C.estado.gato?2:1)); // gato negro: x2
C.pocNaranja=()=>{const P=C.eco.pocN,o=C.estado.oleada;return o<=P.hasta?P.base:Math.max(P.min,P.base-P.baja*(o-P.hasta));}; // prob. de soltar poción naranja (+30% vida) al vencer un héroe: muy común las 10 primeras oleadas y luego baja
C.costo=()=>C.eco.sala.precios[Math.min(C.estado.salas-1,C.eco.sala.precios.length-1)];
C.selloRect=()=>{const s=C.sala;return{x:s.x+s.w/2-38,y:s.y-58,w:76,h:58};}; // puerta sellada en el muro de arriba: ahí se compra la siguiente sala
// Geometría: sala de abajo = 9 filas (tesoro); cada sala extra = 7 filas + un muro igual al de arriba (cara de piedra con arco abierto).
C.puerta=38;C.pared=112; // medio ancho transitable del arco; alto del muro divisor (igual que el muro superior)
C.recalc=function(){const n=C.estado.salas,T=C.T,cl=C.estado.cal;C.piso.filas=C.modo==='test'?17:8+7*(n-1);
 const h=C.piso.filas*T+(n-1)*C.pared,ri=C.estado.rit,ar=C.estado.arb,en=C.estado.ent,ld=sd=>Math.max(cl.some(c=>c.s===sd)||(ri&&ri.s===sd)?C.prision.lado:0,en&&en.s===sd?C.ent.w+32:0,ar&&ar.s===sd?C.arb.w+32:0),eL=ld(0),eR=ld(1); // el mundo se ensancha solo del lado donde hay un calabozo
 C.mundo={w:C.piso.cols*T+2*C.muro.lado+eL+eR,h:h+C.muro.arriba+C.muro.abajo};
 C.sala={x:C.muro.lado+eL,y:C.muro.arriba,w:C.piso.cols*T,h:h};
 const B=C.sala.y+C.sala.h;C.divs=[];for(let i=n-1;i>=1;i--)C.divs.push(B-8*T-(i-1)*(7*T+C.pared));}; // y de la base de cada muro divisor, de arriba a abajo
C.salaDe=y=>{let k=0;for(const d of C.divs)if(y>d)k++;return k;}; // 0 = sala de más arriba
C.enMuro=(x,y)=>{const cx=C.sala.x+C.sala.w/2;for(let k=0;k<C.divs.length;k++){const d=C.divs[k];if(y>d-C.pared&&y<=d){const pu=C.puertas[k];return Math.abs(x-cx)>C.puerta-6||!!(pu&&pu.hp>0);}}return false;}; // ¿el punto choca con un muro divisor? (el arco abierto deja pasar disparos)
// Muros divisores: ocupan [d-pared, d]; solo se cruzan por el arco (centro).
C.chocar=function(e,yAntes){const cx=C.sala.x+C.sala.w/2;
 for(let k=0;k<C.divs.length;k++){const d=C.divs[k],a=d-C.pared-8,b=d+10,pu=C.puertas[k];
  if(Math.abs(e.x-cx)>C.puerta&&((yAntes<=a&&e.y>=b)||(yAntes>=b&&e.y<=a)))e.y=yAntes<=a?a:b; // paso grande: no atraviesa el muro
  else if(Math.abs(e.x-cx)>C.puerta&&e.y>a&&e.y<b){
   if(yAntes>a&&yAntes<b)e.x=cx+(e.x>cx?1:-1)*C.puerta; // ya estaba cruzando el arco: se queda en el arco (antes saltaba al borde del muro)
   else e.y=yAntes<=(a+b)/2?a:b;}
  if(pu&&pu.hp>0&&Math.abs(e.x-cx)<=C.puerta){if(yAntes<=d+1){if(e.y>d-8)e.y=d-8;}else if(e.y<b)e.y=b;}}}; // puerta cerrada: no se cruza ni con pasos grandes (fps bajos); sale por el lado de donde venía // puerta cerrada: no se cruza (se evalúa DESPUÉS de ajustar al arco; si ya estaba en la franja, sale por el lado más cercano)
C.ent={sala:1.3,w:448,hMax:520,zd:150,costoOro:5000,max:10,paso:.1,dur:14,meta:1.2,metaSube:.1,vel:55,velSube:9,velMax:130,gemas:[0,2,3,5,7,10,13,17,22,28]}; // entrenamiento: 1er intento gratis; cada logro +0.1 al multiplicador (x1.1, x1.2...) y el siguiente cuesta más gemas rojas
C.arb={w:420,hMax:560,costoOro:3000,interv:1500,min:10,max:20,regen:3,glob:1, // árbol divino: fruta cada 25 min, 10-20 vida máx; cura 3/s en su sala y +1/s en las demás
 sup:{cada:10,base:6000,sube:1.6,max:30,crec:.95,jugo:2,savia:1,alien:.1}}; // SUPER MEJORA única por rango: se abre una cada 10 oleadas y sube TODO un poco (fruta x0.95 tiempo, +2 vida, +1 cura/s, comer cura +10%) // precio = base x sube^nivel
C.cargar=function(){C.estado=C.estadoNuevo();
try{const g=JSON.parse(localStorage.getItem(KS(SLOT))||'{}');if(g.salas)C.estado.salas=Math.min(5,g.salas);C.estado.oro=g.oro||0;C.estado.ts=g.ts||0;C.estado.oleada=g.oleada||1;C.estado.deco=Array.isArray(g.deco)?g.deco:[];C.estado.cuerpos=Array.isArray(g.cuerpos)?g.cuerpos:[];C.estado.esb=Math.min(C.cuerpo.esbirros,g.esb||0);C.estado.ord=Array.isArray(g.ord)?g.ord.slice(0,C.estado.esb):[];while(C.estado.ord.length<C.estado.esb)C.estado.ord.push(-1);C.estado.inv=Array.isArray(g.inv)?g.inv:[];C.estado.tip=Array.isArray(g.tip)?g.tip.slice(0,C.estado.esb):[];while(C.estado.tip.length<C.estado.esb)C.estado.tip.push('soldado');{const v=g.v;C.estado.cal=v===4&&Array.isArray(g.cal)?g.cal.filter((c,i,a)=>c&&Number.isInteger(c.r)&&c.r>=0&&c.r<C.estado.salas&&(c.s===0||c.s===1)&&a.findIndex(d=>d&&d.r===c.r&&d.s===c.s)===i).slice(0,C.prision.max):[];
 if(v===3&&g.cal>0){C.estado.oro+=[0,120,360,760][Math.min(3,g.cal)];for(const o of C.estado.deco.concat(C.estado.cuerpos))o.y-=g.cal*352;}}
 C.estado.pris=Array.isArray(g.pris)?g.v===4?g.pris.slice(0,C.estado.cal.length*3):[]:[];
 {const E=C.estado,n=Math.max(E.esb,E.tip.length),fx=q=>({t:q.t==='lanza'||q.t==='arquero'||q.t==='jefe'||q.t==='jefeE'||q.t==='jefeL'||q.t==='jefeA'||q.t==='mago'||q.t==='escudo'?q.t:'soldado',nv:Math.max(1,q.nv|0),as:Math.max(0,q.as|0),lk:!!q.lk}); // almacén de esqueletos, ritual de almas y niveles
  E.sk=Array.isArray(g.sk)?g.sk.filter(q=>q&&q.t).slice(0,C.alma.almacen).map(fx):[];E.alm=Math.max(0,g.alm|0);
  E.niv=[];E.asc=[];for(let i=0;i<n;i++){E.niv.push(Math.max(1,(g.niv&&g.niv[i])|0));E.asc.push(Math.max(0,(g.asc&&g.asc[i])|0));}E.lk=[];for(let i=0;i<n;i++)E.lk.push(!!(g.lk&&g.lk[i]));
  E.gato=g.gato?1:0; // gato negro comprado
  {const e=g.arb;E.arb=e&&typeof e==='object'&&(e.s===0||e.s===1)&&e.r>=0&&e.r<E.salas&&!E.cal.some(q=>q.r===e.r&&q.s===e.s)?{r:e.r|0,s:e.s,n:Math.max(0,e.n|0),c:Math.max(0,Math.min(C.arb.sup.max,e.c|0)),p:Math.max(0,+e.p||0),f:Math.max(0,e.f|0),b:Math.max(0,e.b|0),g:e.g?1:0}:null;}
  const r=g.rit;{const e=g.ent;E.ent=e&&typeof e==='object'&&(e.s===0||e.s===1)&&e.r>=0&&e.r<E.salas&&!E.cal.some(q=>q.r===e.r&&q.s===e.s)?{r:e.r|0,s:e.s,n:Math.max(0,Math.min(C.ent.max,e.n|0)),mx:Math.max(0,+e.mx||0)}:null;}
  E.rit=r&&typeof r==='object'&&(r.s===0||r.s===1)&&r.r>=0&&r.r<E.salas&&!E.cal.some(q=>q.r===r.r&&q.s===r.s)?{r:r.r|0,s:r.s,n:Math.max(0,r.n|0),p:Math.max(0,Math.min(.99,+r.p||0)),ex:Math.max(0,Math.min(C.alma.ex.length,r.ex|0)),sup:Math.max(0,Math.min(C.alma.sup.max,r.sup|0)),sk:(Array.isArray(r.sk)?r.sk:[]).filter(q=>q&&q.t&&q.t!=='jefe').slice(0,C.alma.max).map(fx)}:null;
  }
 if(g.v===2){for(const o of C.estado.deco.concat(C.estado.cuerpos))o.x-=80;} // migración: los muros laterales vuelven a su grosor original (versión intermedia con alas)
}catch(e){}
};C.cargar();
C.guardar=()=>{if(C.modo!=='normal')return;C.estado.ts=Date.now();try{localStorage.setItem(KS(SLOT),JSON.stringify(C.estado));}catch(e){}}; // el Dungeon nunca toca tu progreso real
// Gemas rojas (se ganan en el Dungeon; valen en ambos mapas): guardado aparte
C.gem={n:0,desbl:false,pm:0,ve:0,jefe:false,jefeE:false,jefeL:false,jefeA:false}; // gemas rojas (se ganan en la Conquista): guardado aparte. pm = pociones malditas, ve = venenos, jefe = ya conseguiste al héroe jefe
try{const q=JSON.parse(localStorage.getItem(KG(SLOT))||'{}');Object.assign(C.gem,q);
 if(q.orbe||q.orbeD||q.orbeV||q.vidaN){const sv=n=>{let c=1,t=1;for(let i=2;i<=n;i++){c+=i<=3?(i===2?1:2):2+Math.floor((i-1)/10);t+=c;}return n>0?t:0;}; // los orbes se quitaron: se devuelven sus gemas
  C.gem.n+=(q.orbe||q.orbeD?1:0)+(q.vidaN>0?sv(q.vidaN):(q.orbe||q.orbeV?20:0));for(const k of['orbe','orbeD','orbeV','vidaN','mejor'])delete C.gem[k];localStorage.setItem(KG(SLOT),JSON.stringify(C.gem));}}catch(e){}
if(!Array.isArray(C.gem.pets))C.gem.pets=[];if(typeof C.gem.petOn!=='string')C.gem.petOn=''; // mascotas compradas / equipada
C.guardarGem=()=>{try{localStorage.setItem(KG(SLOT),JSON.stringify(C.gem));}catch(e){}};
C.conq={hp:120}; // Conquista: vida de cada puerta cerrada
C.puertas=[]; // puertas cerradas en los muros divisores (solo en la Conquista): [{hp,max,fl}] en el mismo orden que C.divs
// Habilidades que se desbloquean por oleada (la más alta alcanzada, C.gem.maxOla). En la Conquista todas están disponibles.
C.desbl={dash:3,aleteo:5,canon:10,garra:7,mordida:12,aliento:15};C.desblN={aleteo:'DASH x2',dash:'DASH',canon:'BOLA DE FUEGO',garra:'GARRAS',mordida:'MORDIDA',aliento:'ALIENTO ANTIGUO'};
C.hab=k=>DG.activo()||C.modo==='test'||Math.max(C.gem.maxOla||0,C.estado.oleada)>=C.desbl[k];
C.oculto=()=>typeof dr!=='undefined'&&typeof hs!=='undefined'&&dr&&!dr.espec&&!dr.esb&&C.modo==='normal'&&!DG.activo()&&!TS.activo()&&(dr.x<C.sala.x-2||dr.x>C.sala.x+C.sala.w+2)&&hs.some(h=>!h.muerto&&h.tipo!=='bufon'); // el dragón está dentro de una sala lateral (calabozo, ritual, entreno, árbol) con héroes vivos: no puede atacar desde ahí
C.esJ=t=>t==='jefe'||t==='jefeE'||t==='jefeL'||t==='jefeA';C.esA=t=>t==='arquero'||t==='jefeA'||t==='mago'; // esA: tipos con arco
C.fijo=t=>C.esJ(t)||t==='asedio'; // inamovibles al separarse (jefes y la tortuga de asedio) // tipos de jefe (grandes, inamovibles)
C.jefeE={vida:1450,subeVida:0,subeDano:0,vel:56,r:16,dano:7,alcance:66,alza:.35,tajo:.12,recupera:.6,pausa:.6,k:2.1,guardia:70,lanzaCd:3.2,dagaDano:12}; // JEFE ESCUDERO (nivel 2): muchísima vida, golpea menos que el jefe; se planta delante de sus arqueros
C.jefeL={front:true,vida:1100,subeVida:0,subeDano:0,vel:66,r:16,dano:26,alcance:132,alza:.42,tajo:.15,recupera:.55,pausa:.5,k:2.1,ancho:26}; // SUPER LANCERO (nivel 3): lanza legendaria de mucho alcance; su estocada ATRAVIESA en línea (dragón y esbirros) y pega muy fuerte
C.jefeA={vida:880,subeVida:0,subeDano:0,vel:58,r:16,dano:15,alcance:300,huye:150,alza:.75,tajo:.12,recupera:.55,pausa:.55,k:2.1,flecha:360,rafaga:3,abre:.16}; // SUPER ARQUERO (nivel 4): arco rúnico, ráfagas de 3 flechas de luz en abanico; sus escuderos absorben casi todo el daño que recibe
C.esbirroJA={huye:140,vida:120,vel:66,dano:13,alcance:250,alza:.6,tajo:.1,recupera:.55,pausa:.8,rafaga:3}; // el super arquero ya esqueleto: dispara ráfagas de 3 flechas
C.mago={vida:80,subeVida:.1,vel:52,r:12,dano:15,alcance:235,huye:140,alza:.9,tajo:.12,recupera:.9,pausa:1.7,k:1.7,flecha:210,area:46}; // MAGO: aventurero con hechizos; como el arquero pero MÁS LENTO (pausa 1.7 s), orbe lento, el doble de daño y daño en área (radio 46, 50%)
C.esbirroM={huye:120,vida:56,vel:62,dano:18,alcance:210,alza:.8,tajo:.12,recupera:.8,pausa:1.4,area:46}; // el mago ya esqueleto: orbes con daño en área
C.esbirroJL={vida:200,vel:64,dano:24,alcance:84,alza:.45,tajo:.14,recupera:.7,pausa:.7}; // el super lancero ya esqueleto: largo alcance y mucho daño
C.esbirroJE={vida:420,vel:52,dano:9,alcance:56,alza:.4,tajo:.12,recupera:.7,pausa:.7}; // el jefe escudero ya esqueleto: mucha vida, poco daño
C.jefe={vida:600,subeVida:.1,vel:88,r:16,dano:10,alcance:74,alza:.3,tajo:.1,recupera:.5,pausa:.55,k:2.1}; // héroe jefe: más lento, grande y fuerte
C.jugador={vida:300,subeVida:.1,vel:72,r:12,dano:6,alcance:62,alza:.3,tajo:.12,recupera:.35,pausa:.5,k:1.7,dashVel:560,dashDur:.17,dashCd:2,dashGap:.2,lanzaCd:3.5,reac:.14,curaP:30,velMult:1.7,velDur:4}; // héroe-evento 'El jugador': esquiva (dash/pasos laterales), bebe pociones; poco daño, mucha habilidad
C.arquero={vida:70,subeVida:.1,vel:56,r:12,dano:7,alcance:230,huye:140,alza:.55,tajo:.1,recupera:.6,pausa:1,k:1.7,flecha:300}; // arquero: dispara desde lejos y se aleja si te acercas
C.escudero={vida:170,subeVida:.1,vel:50,r:13,dano:6,alcance:56,alza:.3,tajo:.12,recupera:.6,pausa:.55,k:1.7,guardia:62}; // Escudero: más vida y menos daño; se planta entre el enemigo y los arqueros
C.esbirroE={vida:78,vel:58,dano:7,alcance:46,alza:.35,tajo:.12,recupera:.6,pausa:.6}; // el Escudero ya esqueleto
C.prisTxt=t=>t==='arquero'?['vel x'+C.prision.vel,0]:t==='jefe'?['daño x2',1]:t==='jefeE'?['vida x1.5',2]:t==='jefeL'?['daño x1.5',1]:t==='jefeA'?['vel x1.5',0]:t==='mago'?['daño x1.3',1]:t==='lanza'?['daño x'+C.prision.dano,1]:t==='escudo'?['vida x'+C.prision.vida,2]:['oro x'+C.prision.oro,3]; // texto y color de lo que da cada preso
C.dashE={vel:520,dur:.11,cd:1.3,dano:16,empuje:380,alcance:30}; // dash del esbirro: más corto que el del dragón
C.esbirroA={huye:130,vida:50,vel:70,dano:9,alcance:210,alza:.5,tajo:.1,recupera:.6,pausa:.9}; // el arquero ya esqueleto: dispara flechas a los héroes
C.esbirroJ={vida:150,vel:70,dano:28,alcance:56,alza:.4,tajo:.12,recupera:.7,pausa:.7}; // el jefe ya esqueleto
C.recalc();

// Bono de esbirros: cada esbirro vivo en la sala suma +10% de daño a los demás (y al dragón) de esa sala; se acumula.
C.bono=.1;C.esbVivos=[];
C.calGeo=function(c){const s=C.sala,P=C.prision,k=C.estado.salas-1-c.r,Ft=k===0?s.y:C.divs[k-1],Fb=k===C.divs.length?s.y+s.h:C.divs[k]-C.pared,en=c===C.estado.ent,ab=c===C.estado.arb,W=en?C.ent.w:ab?C.arb.w:P.w,H=en||ab?Math.max(P.h,Math.min(en?C.ent.hMax:C.arb.hMax,Fb-Ft)):P.h,y0=Math.round(Ft+(Fb-Ft-H)/2),L=c.s===0,x0=L?s.x-72-W:s.x+s.w+72,yc=y0+H/2; // la sala de entrenamiento es más ancha (y más alta si hay sitio)
 return{x0,x1:x0+W,y0,y1:y0+H,L,gy0:yc-P.gap,gy1:yc+P.gap};}; // cuarto lateral: 72 px de muro con arco y luego el cuarto
C.celdaGeo=function(i){const q=C.calGeo(C.estado.cal[Math.floor(i/3)]),j=i%3,Z=C.prision.cz,w=96*Z,x0=q.L?q.x0:q.x1-w; // 3 celdas apiladas al fondo del cuarto, con reja hacia el pasillo
 return{x0,x1:x0+w,cy:q.y0+(C.prision.h-276*Z)/2+(j+.5)*92*Z,izq:q.L};};
// Zona transitable del dragón = la sala + (por cada cuarto añadido: calabozo o ritual) un pasillo de la puerta + el cuarto. Todo se calcula de la geometría
// (C.calGeo), sin coordenadas fijas, así que sirve para cualquier sala/lado. Si el dragón queda fuera de la zona se le lleva al punto transitable MÁS CERCANO:
// se desliza por las paredes, nunca salta. (En la Conquista solo cuenta la sala: ahí no se entra a los cuartos.)
C.zonas=function(R){const s=C.sala,m=R*.55,Z=[{xl:s.x+R,xr:s.x+s.w-R,yt:s.y+R*.4,yb:s.y+s.h-12}];
 if(C.modo==='conquista')return Z;
 const E=C.estado,P=C.prision,cw=96*P.cz+R*.4; // las celdas ocupan el fondo del calabozo (cw); el ritual usa todo el cuarto
 for(const c of E.cal.concat(E.rit?[E.rit]:[],E.ent?[E.ent]:[],E.arb?[E.arb]:[])){const q=C.calGeo(c),f=(c===E.rit||c===E.ent||c===E.arb)?R:cw,L=q.L;
  Z.push({xl:L?q.x0+f:q.x0+R,xr:L?q.x1-R:q.x1-f,yt:q.y0+R,yb:q.y1-R}); // el cuarto
  Z.push({xl:L?q.x1-R:s.x+s.w-R,xr:L?s.x+R:q.x0+R,yt:q.gy0+m,yb:q.gy1-m});} // el pasillo de la puerta (une la sala con el cuarto)
 return Z;};
C.limita=function(e,R,pa){const Z=C.zonas(R),dentro=(x,y)=>Z.some(z=>x>=z.xl&&x<=z.xr&&y>=z.yt&&y<=z.yb);
 if(dentro(e.x,e.y))return;
 if(pa&&dentro(pa.x,pa.y)){ // paso que choca con una pared: se desliza por ella usando de dónde venía (un dash grande no te "reubica")
  if(dentro(e.x,pa.y)){e.y=pa.y;return;}if(dentro(pa.x,e.y)){e.x=pa.x;return;}e.x=pa.x;e.y=pa.y;return;}
 let bx=e.x,by=e.y,bd=1e18; // si no hay posición válida anterior (p.ej. se movió el cuarto): al punto transitable más cercano
 for(const z of Z){const x=Math.max(z.xl,Math.min(z.xr,e.x)),y=Math.max(z.yt,Math.min(z.yb,e.y)),d=(x-e.x)*(x-e.x)+(y-e.y)*(y-e.y);if(d<bd){bd=d;bx=x;by=y;}}
 e.x=bx;e.y=by;};
C.prisBono=()=>{let dano=1,oro=1,vel=1,vida=1;for(const p of C.estado.pris){if(p.t==='escudo')vida*=C.prision.vida;else if(p.t==='arquero')vel*=C.prision.vel;else if(p.t==='jefe')dano*=2;else if(p.t==='jefeE')vida*=1.5;else if(p.t==='jefeL')dano*=1.5;else if(p.t==='jefeA')vel*=1.5;else if(p.t==='mago')dano*=1.3;else if(p.t==='lanza')dano*=C.prision.dano;else oro*=C.prision.oro;}return{dano,oro,vel,vida};}; // bonos de presos (se multiplican)
C.bonoEsb=u=>{let n=0;const sa=C.salaDe(u.y);for(const e of C.esbVivos)if(e!==u&&!e.muerto&&!e.ctl&&!(e.desp>0)&&C.salaDe(e.y)===sa)n++;return (1+C.bono*n)*C.prisBono().dano*(u.lv||(u.ce&&u.ce.lv)||1)*ENT.mult(u.y);};
// Esbirros activos = arrays paralelos ord/tip/niv/asc. Estos dos ayudantes los mantienen sincronizados.
C.esbQuita=i=>{const E=C.estado,r={t:E.tip[i]||'soldado',nv:E.niv[i]||1,as:E.asc[i]||0,lk:!!E.lk[i]};E.ord.splice(i,1);E.tip.splice(i,1);E.niv.splice(i,1);E.asc.splice(i,1);E.lk.splice(i,1);E.esb--;return r;};
C.esbAnade=(r,o)=>{const E=C.estado;E.ord.push(o);E.tip.push(r.t||'soldado');E.niv.push(r.nv||1);E.asc.push(r.as||0);E.lk.push(!!r.lk);E.esb++;};
// Salas extra (cuartos laterales): TODAS se compran y colocan desde el mismo panel SALAS. Para añadir otra sala nueva solo se agrega un registro aquí
// ({id,n,d,col:[fondo,borde,texto],ocupa(r,s)->índice|null,costo()->oro|null(máximo),cont(),comprar(r,s),mover(i,r,s)}) y su geometría usa C.calGeo / C.zonas.
C.salasExtra=[
 {id:'cal',n:'CALABOZO',dc:'Encierra presos: dan oro, daño o cadencia',d:'3 celdas para presos (bonos de oro, daño y cadencia)',col:['#4a3a10','#f2c230','#ffe9b8'],ocupa:(r,s)=>{const i=C.estado.cal.findIndex(q=>q.r===r&&q.s===s);return i<0?null:i;},
  costo:()=>C.estado.cal.length>=C.prision.max?null:C.prision.costo[C.estado.cal.length],cont:()=>C.estado.cal.length+'/'+C.prision.max,comprar:(r,s)=>comprarCal(r,s),mover:(i,r,s)=>moverCal(i,r,s)},
 {id:'rit',n:'RITUAL',dc:'Almas para subir de nivel tus esqueletos',d:'Almas para subir de nivel y ascender esqueletos',col:['#3b2a66','#b58aff','#e2d0ff'],ocupa:(r,s)=>C.slotRit(r,s)?0:null,
  costo:()=>C.estado.rit?null:C.alma.ritual.costo,cont:()=>(C.estado.rit?1:0)+'/1',comprar:(r,s)=>comprarRit(r,s),mover:(i,r,s)=>moverRit(r,s)},
 {id:'ent',n:'ENTRENAMIENTO',dc:'x1.3 de daño en su sala · dummy de prueba',d:'x1.3 de daño en su sala · dummy y multiplicador personal',col:['#6a3410','#f08a3a','#ffe0c0'],ocupa:(r,s)=>C.slotEnt(r,s)?0:null,
  costo:()=>C.estado.ent?null:C.ent.costoOro,cont:()=>(C.estado.ent?1:0)+'/1',comprar:(r,s)=>comprarEnt(r,s),mover:(i,r,s)=>moverEnt(r,s)},
 {id:'arb',n:'ÁRBOL DIVINO',dc:'Fruta de vida máxima y curación constante',corto:'ÁRBOL',d:'Fruta cada mucho tiempo: +vida máxima. Cura 3/s en su sala y 1/s en las demás',col:['#0f4a3c','#5fe0b0','#d8fff0'],ocupa:(r,s)=>C.slotArb(r,s)?0:null,
  costo:()=>C.estado.arb?null:C.arb.costoOro,cont:()=>(C.estado.arb?1:0)+'/1',comprar:(r,s)=>comprarArb(r,s),mover:(i,r,s)=>moverArb(r,s)}];
C.salaEn=(r,s)=>{for(const t of C.salasExtra){const i=t.ocupa(r,s);if(i!==null)return{t,i};}return null;}; // qué sala extra ocupa ese lado
C.slotArb=(r,s)=>{const q=C.estado.arb;return !!q&&q.r===r&&q.s===s;};
C.slotEnt=(r,s)=>{const q=C.estado.ent;return !!q&&q.r===r&&q.s===s;};
C.slotRit=(r,s)=>{const q=C.estado.rit;return !!q&&q.r===r&&q.s===s;};
