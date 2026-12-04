// Configuración y números del juego (ajustar aquí).
const C={
 W:360,H:640,zoom:.78,T:48, // pantalla lógica y tamaño de loseta
 piso:{cols:10,filas:8},muro:{lado:72,arriba:112,abajo:64},
 col:{oscuro:'#0e0c11',humo:'rgba(45,38,52,.55)',dragon:'#54bc5a',heroe:'#b24a32'},
 dragon:{vida:100,vel:130,r:22,k:1.7},
 heroe:{vida:120,subeVida:.15,vel:62,r:12,dano:14,alcance:62,alza:.25,tajo:.12,recupera:.5,pausa:.45,k:1.7},
 aleteo:{choque:36,aturdeChoque:1.3}, // choque contra muro: daño base 36 (antes 14), sube con la velocidad del empujón y con el bono de esbirros, y aturde más
 lancero:{vida:85,subeVida:.15,vel:58,r:12,dano:19,alcance:86,alza:.45,tajo:.15,recupera:.8,pausa:.7,k:1.7}, // héroe con lanza: ataca más lento, más rango, menos vida, un poco más de daño
 cuerpo:{desde:1,listo:5,max:6,porOleada:2,prob:.1,esbirros:11}, // cada héroe vencido: 10% de dejar cuerpo (máx 2 por oleada, 6 a la vez); a las 5 oleadas ya es esqueleto. Esbirros: máx 1 te sigue + 2 por sala // desde la oleada 3: 1 cuerpo por oleada (el primer soldado vencido), máx 2 a la vez; a las 5 oleadas ya es esqueleto
 dash:{vel:520,dur:.17,cd:1.3}, // dash: ráfaga corta de velocidad con invulnerabilidad breve
 canon:{min:.3,tMax:1.86,multSeg:3.5,multMax:6.5,recSeg:1.5,radio:80,vel:340,alcance:330,empuje:380}, // cañón de fuego: mantener = cargar; daño 350% del lanzallamas por segundo cargado (máx x6.5), recarga 1.5 s por cada x1, área mayor
 esbirroL:{vida:56,dano:11,alcance:48,alza:.4,tajo:.12,recupera:.7,pausa:.7}, // esqueleto con lanza: más lento y más alcance, menos vida
 prision:{max:3,filas:5,costo:[120,240,400],oro:1.2,dano:1.2}, // calabozos: salas más pequeñas (5 filas) que se compran y se añaden hacia arriba, con 4 celdas cada una; soldado preso x1.2 oro, lancero preso x1.2 daño
 esbirro:{vida:70,vel:82,dano:9,alcance:34,alza:.3,tajo:.1,recupera:.4,pausa:.5}, // daño extra al estrellar al héroe contra un muro y aturdimiento
 lanza:{empuje:75,dano:34,alcance:150,cono:.4,tanque:2.6,recarga:.6,enfria:1.3}, // lanzallamas (números de Dragoncito)
};
// Economía: oro por héroe vencido; el oro compra salas hacia arriba (más camino para el héroe).
C.eco={premio:25,sube:8,sala:{base:80,mult:1.7},max:5};
C.estado={salas:1,oro:0,oleada:1,deco:[],cuerpos:[],esb:0,ord:[],tip:[],inv:[],cal:0,pris:[],v:3}; // tip = tipo de cada esbirro (soldado|lanza); cal = nº de salas-calabozo (van arriba del todo); pris = presos [{t}] (celda i = i-ésima celda de los calabozos); v = versión de guardado // deco = objetos comprados en la tienda [{t,x,y}]
C.costo=()=>Math.round(C.eco.sala.base*Math.pow(C.eco.sala.mult,C.estado.salas-1)/5)*5;
// Geometría: sala de abajo = 9 filas (tesoro); cada sala extra = 7 filas + un muro igual al de arriba (cara de piedra con arco abierto).
C.puerta=38;C.pared=112; // medio ancho transitable del arco; alto del muro divisor (igual que el muro superior)
C.recalc=function(){const n=C.estado.salas,m=C.estado.cal,T=C.T,K=C.prision.filas*T+C.pared;C.piso.filas=8+7*(n-1);
 const h=C.piso.filas*T+(n-1)*C.pared+m*K;
 C.mundo={w:C.piso.cols*T+2*C.muro.lado,h:h+C.muro.arriba+C.muro.abajo};
 C.sala={x:C.muro.lado,y:C.muro.arriba,w:C.piso.cols*T,h:h};
 const B=C.sala.y+C.sala.h;C.divs=[];for(let k=1;k<=m;k++)C.divs.push(C.sala.y+k*K); // calabozos arriba del todo (más pequeños)
 for(let i=n-1;i>=1;i--)C.divs.push(B-8*T-(i-1)*(7*T+C.pared));}; // y de la base de cada muro divisor, de arriba a abajo
C.entrada=()=>{const m=C.estado.cal;return m?C.divs[m-1]+40:C.sala.y+40;}; // por donde entran los héroes: arriba de la primera sala de combate
C.salaDe=y=>{let k=0;for(const d of C.divs)if(y>d)k++;return k;}; // 0 = sala de más arriba
// Muros divisores: ocupan [d-pared, d]; solo se cruzan por el arco (centro).
C.chocar=function(e,yAntes){const cx=C.sala.x+C.sala.w/2;
 for(const d of C.divs){const a=d-C.pared-8,b=d+10;if(Math.abs(e.x-cx)>C.puerta&&e.y>a&&e.y<b){
  if(yAntes>a&&yAntes<b)e.x=cx+(e.x>cx?1:-1)*C.puerta; // ya estaba cruzando el arco: se queda en el arco (antes saltaba al borde del muro)
  else e.y=yAntes<=(a+b)/2?a:b;}}};
try{const g=JSON.parse(localStorage.getItem('dd1')||'{}');if(g.salas)C.estado.salas=Math.min(C.eco.max,g.salas);C.estado.oro=g.oro||0;C.estado.oleada=g.oleada||1;C.estado.deco=Array.isArray(g.deco)?g.deco:[];C.estado.cuerpos=Array.isArray(g.cuerpos)?g.cuerpos:[];C.estado.esb=Math.min(C.cuerpo.esbirros,g.esb||0);C.estado.ord=Array.isArray(g.ord)?g.ord.slice(0,C.estado.esb):[];while(C.estado.ord.length<C.estado.esb)C.estado.ord.push(-1);C.estado.inv=Array.isArray(g.inv)?g.inv:[];C.estado.tip=Array.isArray(g.tip)?g.tip.slice(0,C.estado.esb):[];while(C.estado.tip.length<C.estado.esb)C.estado.tip.push('soldado');C.estado.cal=g.v===3&&Number.isInteger(g.cal)?Math.max(0,Math.min(C.prision.max,g.cal)):0;
 C.estado.pris=Array.isArray(g.pris)?g.pris.slice(0,C.estado.cal*4):[];
 if(g.v===2){for(const o of C.estado.deco.concat(C.estado.cuerpos))o.x-=80;} // migración: los muros laterales vuelven a su grosor original (versión intermedia con alas)
}catch(e){}
C.guardar=()=>{try{localStorage.setItem('dd1',JSON.stringify(C.estado));}catch(e){}};
C.recalc();

// Bono de esbirros: cada esbirro vivo en la sala suma +10% de daño a los demás (y al dragón) de esa sala; se acumula.
C.bono=.1;C.esbVivos=[];
C.celdaGeo=function(i){const s=C.sala,k=C.estado.cal-1-(i>>2),j=i&3,izq=j<2,Ft=k===0?s.y:C.divs[k-1]; // calabozo = sala pequeña: 2 celdas a cada lado, pasillo al centro
 const x0=izq?s.x:s.x+s.w-96;return{x0,x1:x0+96,cy:Ft+30+(j&1)*92+46,izq};};
C.prisBono=()=>{let dano=1,oro=1;for(const p of C.estado.pris){if(p.t==='lanza')dano*=C.prision.dano;else oro*=C.prision.oro;}return{dano,oro};}; // bonos de presos (se multiplican)
C.bonoEsb=u=>{let n=0;const sa=C.salaDe(u.y);for(const e of C.esbVivos)if(e!==u&&!e.muerto&&!(e.desp>0)&&C.salaDe(e.y)===sa)n++;return (1+C.bono*n)*C.prisBono().dano;};
