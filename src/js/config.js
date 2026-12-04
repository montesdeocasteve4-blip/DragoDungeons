// Configuración y números del juego (ajustar aquí).
const C={
 W:360,H:640,zoom:.78,T:48, // pantalla lógica y tamaño de loseta
 piso:{cols:9,filas:8},muro:{lado:72,arriba:112,abajo:64},
 col:{oscuro:'#0e0c11',humo:'rgba(45,38,52,.55)',dragon:'#54bc5a',heroe:'#b24a32'},
 dragon:{vida:100,vel:130,r:22,k:1.7},
 heroe:{vida:120,subeVida:.15,vel:62,r:12,dano:14,alcance:62,alza:.25,tajo:.12,recupera:.5,pausa:.45,k:1.7},
 lanza:{empuje:75,dano:34,alcance:150,cono:.4,tanque:2.6,recarga:.6,enfria:1.3}, // lanzallamas (números de Dragoncito)
};
// Economía: oro por héroe vencido; el oro compra salas hacia arriba (más camino para el héroe).
C.eco={premio:25,sube:8,sala:{base:80,mult:1.7},max:5};
C.estado={salas:1,oro:0,oleada:1,deco:[]}; // deco = objetos comprados en la tienda [{t,x,y}]
C.costo=()=>Math.round(C.eco.sala.base*Math.pow(C.eco.sala.mult,C.estado.salas-1)/5)*5;
// Geometría: sala de abajo = 8 filas (tesoro); cada sala extra = 6 filas, separadas por un muro con puerta.
C.puerta=42; // medio ancho transitable de la puerta entre salas
C.recalc=function(){const n=C.estado.salas;C.piso.filas=8+6*(n-1);
 C.mundo={w:C.piso.cols*C.T+2*C.muro.lado,h:C.piso.filas*C.T+C.muro.arriba+C.muro.abajo};
 C.sala={x:C.muro.lado,y:C.muro.arriba,w:C.piso.cols*C.T,h:C.piso.filas*C.T};
 const B=C.sala.y+C.sala.h;C.divs=[];for(let i=n-1;i>=1;i--)C.divs.push(B-8*C.T-(i-1)*6*C.T);}; // y de cada muro divisor, de arriba a abajo
C.salaDe=y=>{let k=0;for(const d of C.divs)if(y>d)k++;return k;}; // 0 = sala de más arriba
// Muros divisores: solo se cruzan por la puerta (centro).
C.chocar=function(e,yAntes){const cx=C.sala.x+C.sala.w/2;
 for(const d of C.divs)if(Math.abs(e.x-cx)>C.puerta&&e.y>d-14&&e.y<d+14)e.y=yAntes<=d?d-14:d+14;};
try{const g=JSON.parse(localStorage.getItem('dd1')||'{}');if(g.salas)C.estado.salas=Math.min(C.eco.max,g.salas);C.estado.oro=g.oro||0;C.estado.oleada=g.oleada||1;C.estado.deco=Array.isArray(g.deco)?g.deco:[];}catch(e){}
C.guardar=()=>{try{localStorage.setItem('dd1',JSON.stringify(C.estado));}catch(e){}};
C.recalc();
