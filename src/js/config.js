// Configuración y números del juego (ajustar aquí).
const C={
 W:360,H:640,
 sala:{x:20,y:100,w:320,h:420},
 col:{piso:'#7a7162',junta:'#71675b',mancha:'#6a6154',madera:'#634427',maderaL:'#7a6045',crema:'#ded3b7',
  teja:'#823428',pasto:'#3f5f2d',dragon:'#4cae3c',dragonO:'#3a8f2e',panza:'#edd389',cuerno:'#dfd9b9',pua:'#e2573a',
  aro:'#6c8366',aroSombra:'#495443',pelo:'#271910',ropa:'#834882',piel:'#c9a051',fuego:'#ff8a2a',fuegoC:'#ffd35c'},
 dragon:{vida:100,vel:130,r:16,mordida:{dano:6,rango:36,cd:.6}},
 heroe:{vida:120,vel:62,r:11,dano:14,area:46,aviso:.75,cansancio:1.1,pausa:.5},
 brasa:{dano:18,vel:250,rebotes:3,cd:3,r:8},
};
