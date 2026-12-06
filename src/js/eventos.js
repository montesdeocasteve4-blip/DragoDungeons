// ===== EVENTOS ALEATORIOS (entre oleadas) =====
// Cada evento es una entrada de EV.lista: {id, nombre, desde (oleada mínima), prob (0-1), ok() (¿se puede dar?), inicia() (lo ejecuta)}.
// Al empezar cada oleada (oleadaNueva) EV.sortea() prueba los eventos en orden; el primero que sale se ejecuta y cuenta como parte de esa oleada normal (sin recompensas extras por ahora).
// Para añadir un evento: una entrada más en EV.lista.
const EV={
 lista:[
  {id:'emboscada',nombre:'¡Emboscada!',desde:2,prob:.2,
   ok:()=>C.estado.salas>1, // necesita al menos una sala además de la de entrada (la del Héroe)
   inicia:()=>{ // 2 soldados en cada sala menos la de la entrada (sala 0)
    const s=C.sala;let n=0;
    for(let k=1;k<C.estado.salas;k++){
     const y0=C.divs[k-1],y1=k<C.divs.length?C.divs[k]-C.pared:s.y+s.h;
     for(let j=0;j<2;j++){const h=Heroe(C.estado.oleada,hs.length,'soldado');h.emb=true;h.x=s.x+60+Math.random()*(s.w-120);h.y=y0+30+Math.random()*Math.max(10,y1-y0-80);hs.push(h);n++;}
    }
    S.alarma&&S.alarma();}}
 ],
 quedan:()=>hs.filter(h=>h.emb&&!h.muerto).length, // emboscadores vivos: mientras haya, se muestra el aviso
 sortea:function(forzar){if(DG.activo())return false;const o=C.estado.oleada;
  for(const e of EV.lista){if(forzar&&forzar!==e.id)continue;if(!forzar&&(o<e.desde||Math.random()>=e.prob))continue;if(!e.ok())continue;e.inicia();return e.id;}
  return false;}
};
