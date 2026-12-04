// Configuración y números del juego (ajustar aquí).
const C={
 W:360,H:640,T:48, // pantalla lógica y tamaño de loseta
 piso:{cols:9,filas:13},muro:{lado:72,arriba:112,abajo:64},
 col:{oscuro:'#0e0c11',fuego:['#d06353','#fc825c','#ffc46a','#fff3c8','#ffffff'],humo:'rgba(45,38,52,.55)',dragon:'#54bc5a',heroe:'#b24a32'},
 dragon:{vida:100,vel:130,r:22,k:1.7,mordida:{dano:6,rango:52,cd:.6}},
 heroe:{vida:120,vel:62,r:12,dano:14,area:50,aviso:.75,cansancio:1.1,k:1.7},
 lanza:{dano:34,alcance:150,cono:.4,tanque:2.6,recarga:.6,enfria:1.3}, // lanzallamas (números de Dragoncito)
};
C.mundo={w:C.piso.cols*C.T+2*C.muro.lado,h:C.piso.filas*C.T+C.muro.arriba+C.muro.abajo};
C.sala={x:C.muro.lado,y:C.muro.arriba,w:C.piso.cols*C.T,h:C.piso.filas*C.T};
