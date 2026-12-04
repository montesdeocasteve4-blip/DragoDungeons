// Configuración y números del juego (ajustar aquí). Escala: 0.5 px de juego por px de los videos de referencia.
const C={
 W:360,H:640,T:48, // pantalla y tamaño de loseta
 piso:{cols:9,filas:14},muro:{lado:72,arriba:96,abajo:60},
 col:{piso:'#544d59',piso2:'#4f4854',junta:'#3f3844',ladrillo:'#30283b',ladrillo2:'#362d42',mortero:'#221c2a',oscuro:'#191424',
  aro:'#5f976e',aroIn:'rgba(30,45,40,.55)',pelo:'#7a4a2a',pelo2:'#5e3820',piel:'#f2c9a0',cuello:'#c9a03c',ropa:'#8a4a94',
  pierna:'#4a3c34',blanco:'#f4f1ea',
  fuego:['#d06353','#fc825c','#ffc46a','#fff3c8','#ffffff'],humo:'rgba(45,38,52,.55)'},
 dragon:{vida:100,vel:130,r:22,k:1.7,mordida:{dano:6,rango:52,cd:.6}},
 heroe:{vida:120,vel:62,r:12,dano:14,area:50,aviso:.75,cansancio:1.1},
 lanza:{dano:34,alcance:150,cono:.4,tanque:2.6,recarga:.6,enfria:1.3,reco:.35}, // lanzallamas (números de Dragoncito)
 brasa:{dano:18,vel:250,rebotes:3,cd:3,r:12},
};
C.mundo={w:C.piso.cols*C.T+2*C.muro.lado,h:C.piso.filas*C.T+C.muro.arriba+C.muro.abajo};
C.sala={x:C.muro.lado,y:C.muro.arriba,w:C.piso.cols*C.T,h:C.piso.filas*C.T};
