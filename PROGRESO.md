# PROGRESO
## Hecho
- Base: CLAUDE.md, ESTILO.md, ayudante, build.py, referencias/ref-01.
- Prueba de pelea: sala, dragón, héroe de prueba, controles táctiles, vida, victoria/derrota/reinicio.
- Dragón IGUAL al original: sprite recortado de la referencia (no redibujado), con su aro.
- Dragón = código vectorial copiado de Dragoncito (src/js/dragon.js) + su lanzallamas (hold FUEGO). Sprites de video descartados.
- Mapa nuevo estilo mazmorra de los videos, cámara que sigue al dragón; héroe a escala de ref-01; fuego como el video.
- Nitidez: lienzo a resolución real de pantalla (DPR), mapa regenerado al redimensionar.
- Mapa y héroe rehechos desde cero (ref-04, estilo del dragón). Brasa Rebote eliminada; solo queda el lanzallamas.
- Bug: el dragón mordía solo → mordida automática eliminada.
- Tesoro movido abajo (el dragón empieza sobre el oro); héroe entra por la puerta de arriba.
- Mazmorra rehecha con detalle (piedras biseladas, estandartes, antorchas vivas, braseros, objetos) y héroe chibi más simple.
- Héroe sustituido por el Soldado Raso original (oleadas 1 y 2 del juego anterior), con su animación de ataque.
- Fuego apunta donde se soltó el joystick (flecha tenue de mira) y empuja levemente al héroe. Cámara más lejos (C.zoom .78).
- Soldado: un solo ataque básico (alza/tajo/recupera), sin zona roja ni estado cansado.
- Soldado con contornos/brillos suaves y pausa de 0.45 s entre ataques.
- FALTA de la prueba inicial: una habilidad NUEVA del dragón (la Brasa Rebote se eliminó a pedido). Hoy solo hay el lanzallamas de Dragoncito.
- Ojo del soldado visible (casco más arriba). Efecto de golpe sin transparencia (D.destello) en soldado y dragón.
- Oro por héroe vencido (25 + 8 por oleada), oleadas continuas con héroe más fuerte (+15% vida), y compra de salas hacia arriba (80, 135, 230, 390; máx. 5). El héroe cruza las puertas entre salas. Progreso guardado en localStorage.
- Skill `mapa`: menú de partes del código (mapa.txt) + lector/buscador/revisor (mapa.py).
## Ideas del usuario (pendientes de explicar)
- Resto del juego, más habilidades, mapas, defensa de mazmorra completa.
## Sugerencias de Claude (no aprobadas)
- Que cada sala extra tenga una trampa o mejora (ahora solo alarga el camino del héroe).
- Que el oro compre mejoras del dragón (vida, fuego, tanque).
- Que el héroe intente robar oro del tesoro (defensa real de la mazmorra).
- Habilidad nueva propia del dragón (pendiente de que el usuario la pida/apruebe) en habilidades.js.

## Tienda de decoración (hecha)
- Mazmorra limpia: solo telarañas, piedras, puerta, divisores y tesoro. Lo demás se compra en la tienda (botón TIENDA o tecla T).
- 8 objetos (brasero, antorcha, barril, cajas, estandarte, huesos, espada, cofre); se colocan delante del dragón, se guardan, se pueden quitar (+50%).
- Efecto de golpe del héroe: estrella blanca (D.golpe), ya no fuego. Ojo del soldado original.

## Colocación libre, salas y Aleteo (hecho)
- Tienda: COMPRAR → modo colocar (tocar/arrastrar, ✔ COLOCAR / ✖ CANCELAR); verde = válido. Se coloca en la sala visible del dragón (mover al dragón para otra sala).
- Salas: cada muro divisor es el mismo muro de piedra del techo, con arco abierto. Salas más grandes (10 columnas; 9 filas abajo, 7 las demás).
- Habilidad ALETEO (botón azul o tecla E, recarga 2.6 s): ráfaga en cono, 20 de daño, empuje fuerte y aturde .5 s.

## Aleteo mejorado, hasta 3 soldados, bitácora (hecho)
- Aleteo: el dragón agranda y bate las alas 2 veces; cada batida suelta ráfaga con rayas de viento curvas, onda en cono y polvo.
- Oleadas con 1–3 soldados (entran escalonados); barra "HÉROES" suma la vida.
- BITACORA.md + bitacora.py (por partes).

## Cuerpos, esqueletos y esbirros (hecho)
- Soldados de la oleada 3 dejan cuerpo; se vuelve esqueleto en 5 oleadas; panel para convertir en cráneo decorativo o esbirro aliado. Sala del dragón un poco más grande. Aleteo con más empuje. Sin chispa de golpe; lag del fuego corregido.

## Idle de esbirros, bono por esbirro, carga (hecho)
- Esbirros parados: respiran (sube/baja) y la espada se mece.
- Cada esbirro vivo en una sala da +10% de daño a los demás esbirros y al dragón de esa sala (se acumula; C.bonoEsb).
- Carga: resolución máx 2x (antes 3x) y el reajuste al redimensionar se espera 150 ms (antes reconstruía el mapa en cada evento).

## Esqueletos por sala, lancero, cañón, mochila (hecho)
- Héroe vencido: 10% de dejar cuerpo (máx 2 por oleada, 6 a la vez). Panel del esqueleto rehecho (decoración / compañero); el compañero despierta del suelo y pelea sin reiniciar la oleada.
- Panel MIS ESQUELETOS (botón cráneo): 1 te sigue (fuera del límite) y máx 2 por sala; tocar uno y luego un puesto para mover o intercambiar.
- Lancero (desde oleada 2, drawLancero): ataque más lento, +rango, menos vida, un poco más de daño (C.lancero).
- Cañón de fuego (K, tecla R): carga 1 s, una bola con explosión en área, 350% del daño/s del lanzallamas, recarga 9 s.
- Botones de ataque con íconos dibujados y anillo de recarga. Daño acumulado por esbirros visible (HUD "daño xN" y pequeño sobre cada esbirro).
- MOCHILA (botón bolso, tecla I): guardar objetos colocados y volver a colocarlos gratis.

## Sonido y esbirros que patrullan (hecho)
- audio.js (WebAudio sin archivos): música de mazmorra en bucle y efectos (lanzallamas, aleteo, cañón, golpes, muerte, moneda, sala, despertar, clics). Empieza al primer toque; botón de altavoz o tecla M = silencio.
- Esbirros asignados a una sala dan vueltas lentas alrededor de su puesto cuando no pelean.

## Esbirros persistentes y música épica relajada (hecho)
- Entre oleadas los esbirros se quedan donde están (reviven curados); solo se colocan de nuevo al iniciar/reintentar, ya en su sala.
- Música nueva: Re menor, 66 bpm, pad cálido, bajo, timbal suave, melodía lenta y arpa.

## Cañón cargado y fallo de reinicio (hecho)
- Fallo: tocar con un panel abierto (esqueletos, mochila...) reiniciaba la oleada (el bucle llamaba a iniciar()). Ahora solo reinicia tras DERROTA.
- Cañón: mantener el botón (o R) para cargar, soltar para disparar. Daño x3.5 por segundo cargado (máx x6.5 a 1.86 s); recarga 2.6 s por cada x1 (máx 17 s); área 80 px (+35% al máximo). Dragón con boca abierta, calor, aros de energía, plasma giratorio y chispas; indicador "xN" sobre el botón.

## Ajustes del cañón y esqueleto (hecho)
- Arreglo: el esqueleto se agrandaba al recibir golpe (escala doble en el destello).
- Sonido de carga más suave: sube y se calma al sostenerlo.
- Cañón: recarga 1.5 s por cada x1 (máx ~10 s); esfera y efectos mucho más pequeños, sin aura ni aros sobre el dragón.

## Cañón: pulsaciones y sonido (hecho)
- Sin esfera mientras se carga: ahora pulsaciones suaves (anillos pequeños) en la boca, más rápidas con más carga.
- Sonido: zumbido grave que sube, latido en cada pulsación y disparo/explosión más fuertes.

## Puertas, pociones, pared y telarañas (hecho)
- Arreglo: el esbirro ya no se atora en el arco al cambiar de sala (termina de cruzar el muro antes de decidir).
- Cañón: las pulsaciones llevan una bolita de fuego que crece con la carga.
- Más telarañas: esquinas de cada sala, caras de los muros y rincones.
- Poción: 10% al caer un héroe; al pisarla cura 50% (si no estás lleno, se queda en el suelo).
- Decoración de PARED (pestaña PARED en la tienda): estandarte colgante, antorcha (con luz), escudo con espadas, ventana con reja, cadenas. Se pegan a la cara del muro de cada sala, fuera del arco, sin encimarse; funcionan con la mochila.

## Teletransporte en puertas y ventanas nocturnas (hecho)
- Arreglo: pegarse a un lado dentro del arco ya no teletransporta (C.chocar mantiene al que cruza dentro del arco).
- Ventana con 4 escenarios de noche (pestaña PARED): luna llena, tormenta, estrellas, bosque nevado.

## Reinicio al perder y dash (hecho)
- Al perder, la oleada vuelve a 1; se conservan oro, salas, objetos, mochila, esqueletos y cuerpos (con su edad).
- Dash (botón de chevrones, Shift/X): ráfaga corta (0.17 s), invulnerable mientras dura, recarga 1.3 s.
- Objetos de pared: margen mayor junto a la puerta (la captura anterior los puso encima a mano; en el juego no se puede).

## Choque del aleteo mejorado (hecho)
- Daño de choque contra muro: 36 base (antes 14), ×0.7–1.5 según la velocidad del empujón, ×bono de esbirros; aturde 1.3 s; impacto visual (estrella) y sonido propio.

## Sugerencias de Claude (lluvia de ideas, NO aprobadas)
- Trampas en el piso (pinchos, fosos, resortes) que el dragón compra y los héroes activan; combos con el aleteo.
- Héroes nuevos: arquero (dispara desde lejos), curandero (cura a otros), mago, tanque con escudo, ladrón que roba oro, jefe cada 10 oleadas.
- Mejoras del dragón con árbol de habilidades (más vida, fuego que quema, aleteo más largo, dash con daño).
- Tipos de esqueleto: arquero, guerrero con escudo, mago; evolución de esbirros con experiencia.
- Eventos de oleada: tormenta, héroes con antorcha, asedio con ariete a la puerta.
- Tesoro: los héroes intentan robar oro; defenderlo da bonos. Más tipos de gemas y reliquias.
- Salas especiales (calabozo, biblioteca, forja) con bonos y decoración propia.

## Calabozo, presos y lancero esqueleto (hecho)
- Calabozo (botón de reja, tecla C): conviertes una sala; 4 celdas excavadas en los muros laterales (no estorban). Solo se encarcelan cuerpos 100% suyos (aún no esqueleto) con el botón ENCARCELAR junto al cuerpo. Presos: soldado = oro x1.2, lancero = daño x1.2 (se multiplican). Panel con celdas, liberar y zona de bonos.
- Multiplicadores arriba: "daño x" incluye esbirros + presos; "oro x" nuevo junto a la vida.
- Lancero también deja cuerpo y se vuelve esqueleto con lanza: restos de túnica verde, penacho dorado, lanza; esbirro con lanza (más lento, +alcance, menos vida).

## Celdas mejoradas (hecho)
- Celdas de 68x84 que prolongan la sala dentro de los muros laterales: pared de ladrillo con cadenas y grilletes, farol con llama y luz, piso con paja, catre, balde, calavera, reja con candado.
- Interacciones del preso de vez en cuando: pasea, sacude la reja (sonido), mira hacia otro lado, murmura ("..." / "!").

## Calabozos como cuartos reales (hecho)
- Muros laterales ahora de 152 px (antes 72) para dar espacio real. Cada sala-calabozo (hasta 3, botón de reja / tecla C) tiene un cuarto de 96x184 a cada lado, con piso propio y contorno de piedra; cada cuarto = 2 celdas (4 por calabozo, 12 máx).
- Presos se asignan a la primera celda libre; bonos se multiplican entre calabozos. Los guardados antiguos se desplazan 80 px automáticamente.

## Calabozo = sala nueva (corrección)
- Se quitan las alas laterales (muros otra vez de 72 px). Un calabozo es una sala pequeña (5 filas) que se compra en el panel (reja / C: 120, 240, 400 oro, máx 3) y se añade arriba del todo, como las demás salas. Tiene 4 celdas dentro, sin entrada exterior.
- Los héroes entran por debajo de los calabozos (primera sala de combate). Guardado v3: `cal` = número de calabozos; los guardados de la versión con alas pierden calabozo/presos.

## Calabozo = cuarto al lado de la sala elegida
- Panel CALABOZOS (reja / C): por cada sala hay una flecha izquierda y otra derecha; comprar una crea un cuarto real (144x240, piso propio, muros y arco abierto en el muro lateral) pegado a esa sala. Costos 120/240/400/600, máx 4; cada cuarto tiene 2 celdas.
- El mundo se ensancha solo del lado que tiene calabozo (el primero de cada lado corre todo). El dragón entra por el arco (C.limita). Los héroes siguen solo en las salas.
- Guardado v4: `cal` = [{r,s}]. Los de la versión de salas arriba se reembolsan y sus presos se pierden.

## Calabozos más grandes y arreglo de entrada
- Cuarto 192x288 (antes 144x240); celdas a escala 1.25 (120x115), barrotes más gruesos y con rieles, alfombra en el pasillo; el mundo se ensancha 220 px por lado usado.
- C.limita reescrito: sin saltos al cruzar el arco (antes lo sacaba de golpe si se desalineaba la altura); margen de entrada más tolerante; el dragón se queda en el pasillo (no entra a las celdas).

## Calabozos mucho más grandes
- Cuarto 288x320, celdas a escala 1.65 (cama grande con almohada y manta), muros con el mismo remate de piedras que el resto (banda de 24 px), entrada con jambas, umbral, antorchas con brillo y alfombra que sale por el arco. Mundo +320 px por lado usado.

## Presos: tamaño, movimiento y lag
- El preso se agigantaba porque la escala de la celda (x1.65) se sumaba a la suya: ahora se divide. Se mueven más (caminan más seguido, respiran, se balancean).
- Lag: la celda se redibujaba entera (degradados, ladrillos, cama, reja) en cada cuadro. Ahora el fondo y la reja se prerenderizan una vez, solo se anima llama, preso y reja sacudida, y las celdas fuera de pantalla no se dibujan. El mapa prerenderizado usa la resolución justa (Q×zoom, máx. 12M px) en vez de superar los límites de memoria del móvil con los cuartos laterales.

## Arreglo: el dragón desaparecía
- Mi caché de celdas usaba `D._cc`, el mismo nombre que el destello de daño (D.destello): al recibir un golpe con calabozos construidos el dibujo fallaba y no se dibujaba el dragón. Renombrado a `D._celC`. Probado con 4000 cuadros aleatorios sin errores.

## Dash más potente
- Va hacia donde miras (dirección de disparo, no el joystick); más rápido (680, 0.2 s) y recorre más.
- Hace daño: 16 (×bono de esbirros) a cada héroe que atraviesa, una vez cada uno, con empuje y aturdimiento breve + sonido de impacto.
- Visual: imágenes residuales celestes con brillo, líneas de velocidad, onda de choque al arrancar y estela; sonido más fuerte (barrido + golpe grave).

## Dash: menos efectos
- Quitados: humo, brillo celeste de cada imagen residual, segunda onda de choque y la mancha de estela. Quedan imágenes residuales, líneas de velocidad (2 por cuadro) y una onda de choque.

## Modo Dungeon, gemas rojas y mejoras (esta tarea)
- Quitados los "soles" (D.golpe) del dash y de los choques del aleteo (no quedan más usos).
- Lag al reclutar un esqueleto: se reconstruía el mapa entero sin necesidad (MAPA=D.mapa); quitado.
- Calabozos: 3 celdas por cuarto (256x384, celdas x1.33). Se pueden mover: tocar un calabozo hecho y luego el lado/sala destino (gratis, con presos).
- Modo Dungeon (botón de puerta arriba a la izquierda, panel MODOS): empieza de cero cada vez y no toca tu progreso real (C.guardar no guarda en Dungeon). Juegas como un esbirro con vida y daño x1.5 (botón de espada + dash; sin lanzallamas/aleteo/cañón). Gemas rojas: 1 por oleada, +1 más cada 3 oleadas (1-3:1, 4-6:2...). Al perder vuelves a tu mazmorra.
- Gemas (guardado aparte 'dd_gem'): la primera desbloquea la tienda de gemas. Orbe de daño (1 gema, x1.5) y Orbe de la vida (20 gemas, cura 0.5%/s) (ambos mapas, sale en el multiplicador de daño).

## Tienda de gemas: 2 orbes (corrección)
- Orbe de daño: 1 gema, daño x1.5 en ambos mapas (C.orbeM, entra en el multiplicador "daño x" de arriba).
- Orbe de la vida: 20 gemas, cura 0.5% de vida máx por segundo en ambos mapas.
- Lo comprado vive en C.gem (localStorage 'dd_gem'), separado del progreso: el Dungeon no lo reinicia. Guardados con el antiguo `orbe` único migran a ambos orbes.

## Estado para retomar (después de /clear)
- Mapas: normal (dragón, guardado 'dd1' v4) y Dungeon (esbirro x1.5, sin guardado, reinicia siempre). C.modo = 'normal'|'dungeon'; C.guardar no guarda en Dungeon; DG.entrar/DG.salir en dungeon.js.
- Calabozos: cuartos laterales 256x384 con 3 celdas, máx 4 (costos 120/240/400/600), movibles gratis desde el panel C. Estado: C.estado.cal=[{r,s}], pris.
- Dash: hacia donde miras, 16 de daño, efectos mínimos (residuales, líneas, una onda).
- Gemas: 1 por oleada, +1 cada 3 oleadas (DG.gemasOleada). La primera desbloquea la tienda (botón de gema).

## Orbe de la vida por niveles + control en Dungeon
- Orbe de la vida mejorable (C.gem.vidaN): costo nivel 1,2,4 y luego +2 por nivel; cada 10 niveles el aumento sube 1 (nivel 11 = +3, 21 = +4). Cada nivel cura 0.5%/s (suma). Guardados viejos = nivel 1.
- Dungeon: empiezas controlando al dragón; controlas un esbirro solo cuando ya tienes uno (DG.esbJ).

## Sugerencias de Claude (lluvia de ideas, NO son ideas del usuario)
- Dragón: evolución por etapas, aliento elemental (hielo/rayo/veneno), vuelo rasante, rugido que aturde.
- Defensa: trampas (pinchos, fosos, lava), puertas que se rompen, torres de esbirros, muros reparables.
- Héroes: arqueros, magos, ladrones que roban oro, paladines con escudo, jefes por oleada.
- Economía: tesoro que atrae héroes, mejoras del hoyo de oro, mercader nocturno.
- Dungeon: salas con eventos, reliquias por oleada, jefes cada 10 oleadas, modificadores diarios.
- Gemas: más orbes (velocidad, fuego, oro), mejoras por niveles como el de la vida.
- Extras: logros, misiones diarias, bestiario, clima/día-noche, modo ataque a castillos.

## Conquista (reemplaza al Dungeon infinito)
- Se borró el Dungeon anterior y los orbes (gemas devueltas automáticamente). Conquista = 1 super oleada en tu mapa real, puertas cerradas con 600 hp (C.puertas, dibujo D.puertaCerrada), 9 héroes + jefe, entran escalonados.
- Mini animación inicial (bosque → mazmorra, toca para saltar) y mini intro del dragón (barras, temblor, título) al llegar a la última sala.
- Control: esbirro de la sala de la vanguardia (si no hay, solo miras); en la última sala, el dragón.
- Héroe jefe (drawJefe, esqueleto jefe, C.jefe / C.esbirroJ): cuerpo en tu mazmorra real la primera vez; se puede reclutar o encarcelar (da oro y daño x1.2).
- Tienda de gemas: poción maldita (EQ) y veneno (CA). Victoria = 5 gemas.
- Pendiente de ajustar: balance (hp, daño, cantidad de héroes).

## Conquista: correcciones
- Sin esbirro que controlar: no salen los botones hasta que sea el dragón. El esbirro controlado ya no entra a calabozos (perdía el control) y tiene barra de vida propia.
- Jefe héroe menos duro (daño 15, ataca más lento). Las salas de más abajo quedan ocultas (niebla) hasta que llegan los héroes. Puerta sin defensores en la sala de detrás cae 3 veces más rápido ("SIN DEFENSA").
- Sala del dragón sin esbirros: se reparten por las otras salas (máx 2 c/u; los que no caben no participan).
- Fachada nueva de la mazmorra en la animación (castillo con torres, calavera de dragón, rastrillo). Intro del dragón: sin HUD, zoom, temblor y título centrado.

## Ajustes Conquista 3 + arquero
- Esbirro controlado: pared simple en su sala (sin trabarse en la puerta). El control solo cambia cuando ya no quedan héroes en tu sala (o llegan a la del dragón).
- Nadie golpea a través de una puerta cerrada (DG.misma). Jefe héroe más rápido (vel 88, ataque .55 s); de preso da daño x2.
- Sobrantes de la sala del dragón van a la sala de arriba. Dash de esbirro más corto (C.dashE); dash de esbirro y dragón dan 0.5 s de invulnerabilidad (dr.inv).
- Arquero (drawArquero, C.arquero): dispara flechas (flechas[]), se aleja si te acercas. Sale desde la oleada 4 en normal y en la Conquista.

## Arquero v2
- Skin nueva (gorro verde con pluma, bandolera con carcaj, arco grande). Esqueleto arquero (C.esbirroA): dispara flechas aliadas (flechas con ally:true); si lo controlas, dispara hacia donde miras.
- Preso arquero = cadencia x1.2 para todos tus esbirros (C.prision.vel; ataque y recuperación más rápidos). Sugerencia de Claude, cámbiala si prefieres otra.
- Bug corregido: la separación entre héroes ya no los empuja a través de puertas cerradas (C.chocar tras empujar).

## Ajustes finales de esbirros
- Puerta x3 de daño: ahora solo cuentan los esbirros vivos de la sala de detrás (el dragón ya no cuenta como defensor; antes anulaba la regla).
- Esqueleto arquero con pluma roja. Cadencia x1.2 = solo velocidad de ataque (carga, golpe y recuperación de esbirros y del esbirro que controlas).
- Dash de esbirro más corto (~57 px). Animación de ataque en 3 tiempos con progreso: carga atrás, golpe veloz con avance y estela, recuperación suave.

## Panel superior, estadísticas y arreglos de Conquista
- Puerta x3: ahora se considera "defendida" solo si hay esbirros vivos en la sala donde están los héroes (antes miraba la de detrás y casi nunca aplicaba en las primeras salas).
- Teletransportes: el esbirro controlado ya no es empujado de golpe al salir/entrar del arco de la puerta (se bloquea el movimiento en vez de saltar) y la cámara de la Conquista se desliza (sin saltos al cambiar de sala).
- Conquista: ya no caen cuerpos, salvo el del jefe.
- HUD superior reordenado: fila 1 vida, oro y oleada; fila 2 TIENDA, esqueletos, mochila, calabozos, ESTADÍSTICAS y SALA. Silencio a la derecha.
- Panel ESTADÍSTICAS (ST en paneles.js, botón de barras o tecla P): multiplicadores, daño base→final, cadencia, oro, mazmorra, esbirros, presos, gemas (y héroes/puertas en la Conquista).

## Física de combate y posicionamiento
- Micro-retroceso (kx/ky, amortiguado con pow(.01,dt), tope 200 px/s) al recibir espada, lanza, flecha o golpe del dragón; `empuja()` en heroe.js. No se aplica con dash/invulnerable ni en espectador.
- Separación `separa(dt)` (juego.js): héroes y esbirros con radio mayor y fuerza limitada; lateral reducido en la banda de las puertas (cuello de botella sin vibrar); tras empujar se respeta C.chocar y los límites de sala.
- Posición por clase (objeto `Pos` en heroe.js): soldado persigue directo; lancero se detiene a media distancia y no pasa de la primera línea; arquero mantiene distancia, retrocede si se acercan y se desplaza buscando línea libre. Igual en esbirros (config: huye, front).
- Paredes: héroes y esbirros se alejan suavemente de la pared (no terminan pegados), salvo en la banda de las puertas.
- Sugerencia de Claude: el "ángulo despejado" del arquero solo evita aliados en la línea de tiro.

## Arreglo: héroes atravesaban puertas cerradas (dash + empujón)
- Causa: C.chocar solo detectaba la franja de la puerta (18 px). Con pasos grandes (empujón/dash a pocos fps) o al deslizarse por el borde del arco, el héroe quedaba dentro de la franja y salía por el lado contrario.
- Ahora C.chocar es "barrido": usa de qué lado venía (yAntes) y no deja cruzar puerta cerrada ni muro aunque el paso sea grande; evalúa el arco antes que la puerta.
- Prueba (t14.js, escena jefe+héroes contra la puerta, esbirro dasheando sin parar, CPU x8/x14): de 50 cruces a 0.

## Arreglo: parpadeo de control/niebla en la sala del jefe
- Causa: el jefe empujado hacia atrás cruzaba una puerta ya rota a la sala anterior; "sala de la vanguardia" bajaba y subía, alternando dragón/esbirro y la niebla.
- Ahora cada héroe recuerda su sala más lejana (h.piso) y en la Conquista no puede retroceder (heroe.js Pos.piso, también tras la separación); DG.sala usa ese máximo.
- Prueba: jefe solo con empuje constante hacia atrás en la última sala: se queda en ella, sin cambios de control.

## Jefe inamovible y guardianes en las puertas
- Jefe héroe: sin retroceso (kx/ky = 0) e inamovible en la separación; ya no tiembla (los demás lo rodean).
- Mapa principal: el esbirro guardián de sala ya no entra al arco de la puerta persiguiendo a quien entra (lo empujaban, volvía y se repetía). Espera en el borde de su zona, uno a cada lado; el movimiento no sobrepasa el destino (sin vibrar). Prueba: 816 → 0 fotogramas dentro de la puerta.

## Sugerencias de Claude: extras para las salas (no aprobadas)
- Trampas: pinchos en el suelo, lanzadardos en la pared, trampilla, red/telaraña que frena, aceite + fuego.
- Defensas vivas: gárgola que escupe fuego, armadura que cobra vida, guardia esqueleto fijo, ballesta en la pared, murciélagos.
- Salas con función: Tesoro (más oro por héroe), Forja (mejora daño de esbirros), Biblioteca/altar (hechizos y buffs), Cámara de poción, Cripta (más cuerpos), Sala de espejos (confunde héroes), Establo de mascotas.
- Decoración con efecto: antorchas que dan luz/miedo, estatuas, sarcófagos, pozo de lava, estanque, trono.
- Cebos: cofre trampa, falso tesoro que atrae héroes a una trampa; puerta secreta.
- Sistema: mejorar puertas (HP/refuerzo), sala jefe con mini-jefe guardián, eventos aleatorios.

## Sugerencias de Claude: salas "off battle" (no aprobadas)
- Taller de esbirros: reparar/curar esqueletos entre oleadas, cambiarles arma o armadura (cosmético + pequeño rasgo).
- Cámara de invocación: gastar cuerpos/huesos para crear esqueletos de otro tipo.
- Mercado negro: un mercader que rota stock cada oleada (objetos únicos, no multiplicadores).
- Mapa de exploración: enviar un esbirro a expediciones (tiempo real) que traen oro, gemas o decoración.
- Sala de cría: huevos de dragón/mascotas que eclosionan tras N oleadas y dan una habilidad pasiva.
- Altar de maldiciones: elegir una maldición para la próxima oleada (héroes más fuertes) a cambio de más gemas/oro.
- Archivo de héroes: registro de héroes derrotados con logros y recompensas por completar la colección.
- Sala de entrenamiento: el dragón practica y desbloquea variantes de habilidades (no solo más daño).
- Laboratorio de pociones: mezclar ingredientes de cuerpos/celdas para consumibles de una oleada.
- Cámara del tesoro visible: el oro acumulado se ve como montaña; sirve de "banco" con interés lento.
- Sala del trono/estandartes: personalizar la mazmorra con temas (hielo, lava, bosque) que cambian skins y música.
- Prisión ampliada: interrogar presos para obtener pistas del próximo grupo de héroes.

## Sugerencias de Claude: usos para esbirros sobrantes (no aprobadas)
- Minas/Cantera: esbirros asignados producen oro o huesos por tiempo (también offline).
- Expediciones: enviar un grupo; tienen riesgo y traen gemas/decoración/cuerpos raros.
- Fusión/Osario: sacrificar 3 esbirros iguales para crear 1 de rango superior (mejor vida/arma).
- Barricada: gastar esbirros para reforzar la HP de una puerta (se quedan como guardia fija).
- Guarnición: esbirro en una sala = vigila una trampa/torreta y la potencia.
- Tributo: ofrecerlos en un altar a cambio de gemas o de una poción.
- Ejército de la Conquista: llevar esbirros extra como refuerzo en la super oleada.
- Cuadrilla de obras: acortan el tiempo de construir/mejorar salas y calabozos.

## Sugerencias de Claude: sumideros de oro y fusión (no aprobadas)
- Oro: la mina da otro recurso (huesos/almas/esencia) en vez de oro; oro como coste de mantenimiento de salas y esbirros; subastas/mercader con objetos únicos caros; mejoras de puertas/salas con coste creciente; sobornar o comprar héroes (cuerpos raros); reformas temáticas de la mazmorra.
- Fusión sin tope: rasgos en vez de solo stats (fusionar combina rasgos aleatorios: sangrado, robo de vida, escudo, veneno); linajes/evoluciones con ramas (soldado→verdugo o centinela); fusionar tipos distintos da híbridos (lancero+arquero = jabalinero); requiere ingredientes cada vez más raros (cuerpo de jefe, gemas); prestigio: esbirro "ascendido" vuelve a nivel 1 con rasgo permanente; fusiones fallidas con riesgo (aberraciones).

## Ritual de almas, OSARIO y niveles de esbirros
- Nueva sala lateral RITUAL DE ALMAS (panel RI, botón con alma en el HUD): se compra y se coloca igual que el calabozo (flecha izquierda/derecha de la sala elegida, movible gratis), máx 1, comparte lados con los calabozos (no se pisan). Cuesta 10 000 de oro.
- Dibujo (D.ritual / D.alma en dibujo.js): círculo de piedra con runas y estrella que giran, 3 pedestales con esqueletos oficiantes con los brazos al cielo, almas (gotitas fantasma) que suben y una maquinita de hierro y latón (engranajes, manómetro, frasco que se llena, embudo) que las traga. Cristales según el nivel del ritual.
- Produce almas MUY despacio: 1 alma cada 10 min por oficiante (3 oficiantes = 1 cada 3:20). Mejora del ritual (4 niveles): oro 25k/60k/140k/320k + almas 20/60/150/350, velocidad x1.35/1.8/2.4/3.2. Los oficiantes no pelean ni dan bonos; no entran jefes. Solo produce en el mapa normal.
- Nuevo panel OSARIO (SK, botón de huesos): reclutar un cuerpo ya NO crea un esbirro al instante; el esqueleto se guarda aquí (máx 16; el veneno también). Desde el OSARIO: ACTIVAR/GUARDAR, AL RITUAL, SUBIR NIVEL y ASCENDER (todos los esqueletos: activos, en el ritual y guardados).
- Niveles: tope 10, +3 por ascensión; +4% vida y daño por nivel; subir cuesta 5+2n almas; ascender (solo en el tope) cuesta 80·(a+1) almas + 5·(a+1) gemas rojas, vuelve a nivel 1 y sube el tope (máx 6 ascensiones). Todo en C.alma (config.js).
- Datos: C.estado.sk, rit {r,s,n,p,sk}, alm, niv[] y asc[] paralelos a ord/tip; ayudantes C.esbQuita / C.esbAnade.
- HUD: ahora muestra el multiplicador de daño propio (x1.0), botones OSARIO y RITUAL; chip de oro se ensancha con el número.
- Bug de "se traba al reclutar": no pude reproducirlo (probé el flujo viejo sin congelarse); el nuevo flujo ya no crea esbirros ni toca el mapa al reclutar.

## Arreglo: teletransportes en las entradas de las salas añadidas
- Causa: C.limita trataba como "ya dentro del arco" a quien terminaba un paso (dash en diagonal, pocos fps) pasado el borde de la sala sin estar alineado con el arco; entonces su Y se ajustaba de golpe al hueco (y había 14 px de tolerancia que también tiraba de Y).
- Ahora C.limita recibe la posición anterior: si venía de la sala y no está alineado con el hueco, es pared (sin entrar); sin tolerancia, así que no hay saltos. Prueba con dashes diagonales a fps bajos: de saltos de 25-40 px a 0.
- Conquista: el esbirro controlado ya no se mueve de golpe hasta el arco al rozar el muro (se bloquea); los héroes que no deben retroceder se frenan en la línea del muro en vez de saltar al otro lado.

## Arreglo: te lanzaba hacia abajo al pasar la puerta de la sala añadida
- Causa 1: dentro del cuarto lateral seguía activa la colisión de los muros divisores (C.chocar); como el cuarto (384 px) es más alto que una sala intermedia, al moverte cerca de su borde superior/inferior te empujaba arriba/abajo. Ahora solo se aplica dentro de la sala (juego.js).
- Causa 2: al salirte verticalmente del hueco estando en el umbral, la corrección te echaba 30 px hacia atrás de golpe. Ahora en el umbral las jambas de la puerta te guían (sin saltos) y fuera de él es pared.
- Pruebas (ritual a la derecha en salas 3-5, caminando, con dash y con oleada activa, fps bajos): 0 saltos.

## Rehecho: puertas/entradas de los cuartos añadidos (calabozo y ritual)
- Se borró toda la lógica anterior de C.limita (parches, tolerancias, snaps). Ahora el cuarto es solo una EXTENSIÓN: zona transitable = sala + (por cada cuarto) pasillo de la puerta + cuarto, calculada de C.calGeo (nada atado a una sala, lado o coordenada; sirve para más salas/cuartos).
- Si el paso del dragón choca con una pared, se desliza usando de dónde venía (sin reubicarlo); solo si no hay posición válida anterior (p.ej. se movió el cuarto) va al punto transitable más cercano.
- La colisión de los muros divisores (C.chocar) solo se usa dentro de la sala.
- Pruebas: dash en diagonal a fps bajos, caminar/entrar/salir por ambos lados en salas 3-5, oleada activa: 0 saltos.

## Panel SALAS genérico, nuevo altar y panel de ritual
- Botón de salas (CA) único para TODAS las salas extra: registro C.salasExtra (calabozo, ritual; añadir una sala nueva = una entrada). Toca una sala para moverla; "+" abre selector de construcción con costo y cupo.
- Altar de almas rediseñado (D.altarAlmas): arco con calavera, orbe con progreso, anillos armilares, campana/embudo, velas y gemas de nivel. Sustituye la máquina anterior.
- Panel RITUAL: vista previa en vivo, 3 oficiantes (devolver al OSARIO), barra de almas, lista de OPCIONES del ritual con mejorar (oro + almas) y espacios libres para futuras opciones; paginación si hay más de 4.

## Panel de almas: tiempo y confirmación
- Muestra "Próxima alma en m:ss" (más "1 cada ...").
- Devolver un oficiante al OSARIO requiere tocar 2 veces (el slot se marca rojo "¿Devolver?" por 3 s).

## Ritual: tiempo real + selector de salas rehecho
- Las almas ahora se producen también con cualquier panel abierto y con tiempo real (antes se pausaba y el límite de dt lo hacía ir lento). Se mantiene el ritmo (600 s por oficiante).
- Selector "CONSTRUIR SALA": ventana completa con tarjetas (icono, descripción, construidas x/y, costo), espacios "Próximamente" y paginación automática (5 por página) para las salas futuras.

## Arreglos: sala de arriba, costo de niveles, tiempo por nivel
- Bug: en la última sala hacia arriba el dragón no llegaba a pociones/esbirros pegados arriba (límite superior de C.zonas demasiado bajo, ~54 px). Ahora el límite está casi al borde de la sala (como el de las unidades).
- Subir nivel a un esbirro es más barato al inicio y crece cuadrático: C.alma.costoNivel(n)=1+0.12n²+0.6n (nv1=2, nv5=7, nv9=16, nv19=56 almas).
- Cada nivel de un oficiante le quita 0.1% al tiempo por alma (C.alma.nivTiempo; nivel 1 = sin bono). Al ascender el nivel vuelve a 1, así que el bono se resetea.

## Rehecho de paneles con organización
- Letras de videojuego: Pixelify Sans + Erica One incrustadas (subconjunto OFL en src/fonts). Ayudas nuevas: btn, fx, pestanas, conf2 (doble toque).
- TIENDA: sin "Vender último". Cada tarjeta tiene COMPRAR y VENDER (+80%, quita el último colocado de ese objeto). Solo actúan esos botones, tocar la tarjeta ya no compra.
- HUD: orden TIENDA, SALAS, ALMACÉN, MOCHILA, RITUAL, STATS (el botón de esqueletos se fue; 'Q' abre SALAS > ESBIRROS).
- SALAS (CA): pestañas SALAS (acomodar/mover/construir + resumen de salas extra) / ESBIRROS (dónde pelea cada uno, antes EQ) / PRESOS (celdas, veneno, bonos). Nueva sección = un objeto en CA.secs. Veneno y liberar piden doble toque.
- ALMACÉN (SK, antes OSARIO): filtros TODOS/PELEAN/RITUAL/GUARDADOS, rejilla paginada y ficha con retrato, vida/daño, ascensión y tope. Subir nivel (1 toque), ASCENDER, poción MALDITA (doble toque, pasa a preso), activar/guardar, al ritual.
- STATS: añadido nivel medio de esbirros, tiempo por alma, super ritual y alma extra.
- RITUAL: compras nuevas (todas con doble toque):
  - Super ritual: la 1ª compra lo desbloquea (1% de dar x2 almas); cada mejora siguiente +0.1% (hasta 11 niveles, 2%). Al activarse: invocación roja (círculo, estrella, columnas) y alma roja poderosa, en el panel y en la sala.
  - Alma extra (MUY cara, 3 niveles): +1 alma por cada alma que produce el ritual (interpretación mía de "+1 a las mejoras que da el ritual"; avísame si querías otra cosa). No cambia el tiempo.
  - Ninguna de las dos cambia el tiempo del ritual.

## Precios del ritual reajustados
- Alma extra más barata: 120k/120, 300k/300, 700k/700 (oro/almas). Super ritual es ahora la mejora más cara: desbloqueo 480k/480 y cada mejora 360k/360 × 1.3^(n-1).

## Muerte, esbirros trabados
- Al morir ya no vuelves a la oleada 1: retrocedes solo 2 oleadas (mínimo la 1); la edad de los cuerpos baja igual.
- Esbirros ociosos: si no llegan a su punto de paseo en 2.2 s (chocan con otro), eligen otro punto. Ya no se quedan trabados. Prueba: 4 esbirros 90 s, máx. 1 s sin avanzar.

## Beneficio de ascender
- Cada ascensión da +10% fijo a vida y daño (C.alma.ascBono), independiente y multiplicativo con el +4% por nivel: mult = (1+0.04·(nv-1))·(1+0.10·asc). Ej.: nv2 con 1 ascensión = x1.144.
- Cada ascensión de un oficiante quita además 0.1% al tiempo por alma del ritual (C.alma.ascTiempo), sumado al 0.1% por nivel. Se conserva al reiniciar el nivel.

## Esbirros vs arquero en la puerta
- Bug: los esbirros de sala no salían a atacar a un héroe (p. ej. arquero) parado en el arco/puerta. Causas: (1) su límite de sala los dejaba esperando antes de la pared del arco, (2) la rutina de "terminar de cruzar" los devolvía a su sala, (3) solo veían héroes de su misma sala. Prueba antes: 4 intentos x 30 s, el arquero seguía con vida completa.
- Ahora, si el héroe está en el arco/pared o en la sala vecina (≤280 px, puerta abierta), el esbirro sale por el arco a atacarlo (y no se devuelve mientras pelea); al terminar vuelve a su sala. Prueba: 10 intentos, ninguno se queda sin recibir daño.
- Arquero héroe: retrocede MUY despacio (28% de su velocidad) mientras te acercas y sigue disparando; ya no hay persecución.

## Tiempo del ritual por nivel/ascensión
- Ahora cada nivel del oficiante quita 0.3% al tiempo por alma (antes 0.1%) y cada ascensión 2% (antes 0.1%). Se calcula en vivo, así que los esqueletos ya mejorados lo aplican sin migración. Ej.: Nv10 = 583.8 s, Nv10 + 3 asc = 547.8 s, Nv13 + 6 asc = 506.4 s (base 600 s).

## Tiempo del ritual con decimales
- El panel del ritual y STATS muestran el tiempo por alma con 2 decimales (m:ss.dd) para notar mejoras pequeñas. Ej.: 2 oficiantes Nv2 + 1 Nv1 = 3:19.60 (sin mejoras 3:20.00).

## Almacén ordenado y oficiantes desde el ritual
- ALMACÉN: los esqueletos se ordenan del más fuerte al más débil (por multiplicador de nivel y ascensión).
- RITUAL: tocar un puesto (ocupado o vacío) abre un selector dentro del mismo panel con todos los esqueletos (almacén y peleando, sin jefes), ordenados por fuerza. Elegir uno lo asigna y el oficiante anterior vuelve al almacén; hay botón DEVOLVER AL ALMACÉN (doble toque) y muestra el tiempo por alma.

## Arqueros, lanceros y zona sin acceso
- Arqueros (héroe y esbirro): mantienen distancia retrocediendo al 40% de su velocidad mientras el enemigo esté a menos de 140 px (héroe) / 130 px (esbirro) y siguen disparando; no huyen rápido, así que no hay persecución eterna.
- Lanceros (héroe y esbirro): la lanza (y la estela del golpe) apunta hacia donde está el enemigo (h.aim / e.aim), arriba, abajo o de lado; antes siempre iba horizontal.
- Revisado (sin cambiar): si estás en el ritual/calabozo (zona donde los esbirros no entran) y mueren todos tus esbirros, los héroes caminan hasta la pared de la sala y se quedan trabados ahí; no te alcanzan salvo los arqueros dentro de su alcance. No hay derrota ni avance de oleada mientras te quedes ahí.

## Héroes ladrones (sin esbirros vivos)
- Sin esbirros y fuera de la Conquista, los héroes con rol "roba" van al oro (abajo), agarran ~5% del oro (mín. 30) y 35% de probabilidad de 1 gema, y corren a la entrada (×1.3). Si escapan, se pierde lo robado; si los matas, se devuelve.
- Si defiendes (dragón en la sala a <380 px del oro): 1 ataca, otro roba (alternan, rol fijo aunque caiga uno). Si te alejas, todos roban. Esbirros vivos: pelea normal. Jefe siempre ataca.
- Sugerencia de Claude (no pedida): si mueres, lo robado ya está descontado (no se pierde más).

## Almas sin conexión
- C.estado.ts guarda la hora; al abrir el juego RI.offline() suma las almas del tiempo ausente (con extra y super ritual), tope 24 h (sugerencia de Claude), y muestra un aviso. Se guarda también al ocultar la pestaña.
- Ausencias cortas: al volver a la pestaña también se suma el tiempo ausente (antes el bucle solo contaba 5 s por la pausa del navegador).

## Escudero y eventos (emboscada)
- Héroe ESCUDERO ('escudo'): 170 vida, 9 daño, lento; escudo torre grande (drawEscudero). Se planta entre el enemigo y su arquero (C.escudero.guardia=62 px); sin arqueros ataca como soldado. Sale en oleadas impares ≥3 (2.º héroe) y en la Conquista (2.º del grupo).
- Modo esbirro: C.esbirroE (78 vida, 7 daño) con escudo en D.esqHuesos (o.esc), cuerpo/transformación/almacén/ritual/calabozo (SK.nombre, C.prisTxt). Preso: vida x1.2 a todos los esbirros (C.prision.vida, C.prisBono().vida).
- EVENTOS (src/js/eventos.js): EV.lista (id, desde, prob, ok, inicia) y EV.sortea() al empezar cada oleada. Primero: EMBOSCADA (prob 20%, desde oleada 2, requiere >1 sala): 2 soldados en cada sala menos la de entrada, además de la oleada normal; aviso pequeño; sin recompensas extras.
- Sugerencias de Claude (no pedidas): el esbirro Escudero no bloquea (solo pelea); "x1.2 vida de todos" = todos los esbirros (no el dragón).
- Escudero REDISEÑADO (propio, no copia del soldado): yelmo cerrado con rendija y cresta naranja, peto de acero con hombreras, túnica naranja, maza con pinchos y un solo escudo redondo de madera (tamaño normal). El esqueleto usa el mismo escudo redondo.
- Escudero (diseño final): cara descubierta con barba, casco de ala ancha con cresta naranja, daga (puñalada corta) y escudo redondo.
- Escudero REHECHO desde cero con la base chibi de soldado/lancero/arquero: túnica naranja, gorro de cuero con banda de acero y pluma, cara descubierta, escudo redondo y daga. Ataque visual: ALZA = sube el escudo y se cubre (daga atrás), TAJO = puñalada rápida con destello, RECUPERA = baja el escudo.
- Oleadas de hasta 4 héroes: 1 + 1 cada 2 oleadas (1,1,2,2,3,3,4 desde la oleada 7). El tipo se decide por posición dentro de la oleada (no cuenta a los de la emboscada).
- Aviso de emboscada fijo ("¡EMBOSCADA! Quedan N", rojo, pequeño) mientras quede algún emboscador vivo (EV.quedan()). Probabilidad actual: 20% por oleada desde la oleada 2 (EV.lista, campo prob).
- Emboscada corregida: solo se sortea al terminar una oleada; espera 2 s (EV.pend/EV.tick) y ESA es la oleada siguiente (no llegan héroes normales).
- Esbirro Escudero: ya está listo. Se obtiene como los demás: cada héroe Escudero vencido tiene 10% de dejar cuerpo (máx 2 por oleada); aparece en oleadas impares ≥3 (2.º héroe).
- Escudero: ya no es fijo en oleadas impares; desde la oleada 5 cada héroe (menos arqueros) tiene 30% de ser Escudero (tipoHeroe en juego.js).
- Emboscada: los soldados llegan escalonados (0.3–3.7 s al azar, EV.cola); la oleada no termina hasta que todos llegaron y murieron.
- Tipos de héroe: cada héroe se elige al azar con igual probabilidad entre los desbloqueados (soldado desde 1, lancero 2, arquero 4, escudero 5); ninguno forzado (tipoHeroe en juego.js).
- Botón "ESQUELETO/ENCARCELAR" (CU.bAbrir) movido arriba al centro (y 74) para no tapar los botones de batalla.
- Velocidad de almas SIN límite: +5% por nivel (C.alma.velM(n), velPaso), costo barato y creciente: oro 250·1.15^n, almas 2+1.2n. Los niveles ya comprados se conservan pero ahora valen +5% c/u (antes hasta x3.2).
- Escudero: transformación y esqueleto PROPIOS (ya no reciclan los del soldado): etapa 1 con túnica naranja y gorro de cuero con banda de acero, etapa 2 jirones naranjas, etapa 3 huesos con su escudo; esqueleto esbirro con gorro, pluma naranja, jirón naranja, escudo redondo y daga (D.esqHuesos, o.esc).
- Esqueleto del Escudero: sin casco/gorro, solo conserva la pluma naranja.
- Escudero (héroe y esqueleto): el escudo va siempre en el brazo de atrás (como el soldado) y la daga en el de adelante; al atacar el escudo sube al frente para cubrirse (o.up en D.esqHuesos, up en drawEscudero). La daga del esqueleto se dibuja sobre el escudo, más grande y con empuñadura.

## Sacrificar y candado (ALMACÉN)
- Botón SACRIF. (SK.sacrificar): da almas = nivel del esqueleto (1 base + 1 por cada nivel extra). Doble toque normal; si es TOP 5 de nivel (SK.top5) o está equipado (peleando/ritual) pregunta DOS veces y dice dónde está.
- Candado (icono en el retrato, SK.candado): un esqueleto bloqueado no se sacrifica ni se convierte en preso con la poción maldita; se ve un candado en su tarjeta. Se guarda en lk (E.lk para los activos, q.lk en almacén/ritual).
- Sugerencia de Claude: los avisos largos del panel se encogen para caber (avisoPanel); las ascensiones no suman almas extra.

## Mascotas: Perro esqueleto
- Botón "ESQUELETO" (CU.bAbrir) bajado a y 84.
- Se compra con 8 gemas rojas en la tienda de gemas (GE; ahora 3 tarjetas más compactas). Panel propio MASCOTAS (MA en src/js/mascota.js, botón de huella en el HUD, x242). MA.lista = registro para añadir más mascotas; C.gem.pets (compradas) y C.gem.petOn (equipada, solo una).
- Dibujo D.perro (esqueleto.js, estilo esbirros): calavera con ojos verdes y orejas, costillar con cavidad oscura, columna, cola que se menea, collar rojo con chapa, patas de hueso; estados idle/camina/escarba/muerde.
- Comportamiento (PET en mascota.js, solo modo normal): 1) recoge cadáveres ya esqueleto (CU.listo) y los manda al ALMACÉN, 15 s cada uno (barra de progreso); 2) los héroes lo ignoran; 3) equipado: x1.5 vida a los esbirros y al dragón en la sala donde está (u.petM); 4) sin cadáveres persigue al enemigo más cercano (cruza salas por los arcos) y muerde (cada .9 s) con el daño del esbirro de mayor daño de esa sala (aunque haya caído) o de uno nivel 1.
- Sugerencias de Claude (no pedidas): costo 8 gemas, mordida cada .9 s, el bono de vida incluye al dragón; en Conquista no aparece.
- Perro: marcha nueva (trote en diagonal con patas de 2 huesos por cinemática inversa, pie en arco; galope al ir lejos/perseguir; cabeza, orejas y cola reaccionan).
- Ataques en combo: MORDIDA x1, MORDIDA x1, ZARPAZO x1.3 (empuja, con estela) y luego 1.3 s de pausa. SALTO (alcance 45-150 px, enfriamiento 4.5 s): se agacha, salta en arco y al caer da daño en área x1.8 (radio 52, onda y polvo). Valores en C.pet (mult, saltoMin/Max/Rad/Cd, combo).
- Panel MASCOTAS: vista previa animada (trota, muerde, zarpea, salta), ficha de ESTADÍSTICAS (daño de cada ataque según su sala, alcance, velocidad, recolección, bono de vida) y récords de por vida (cadáveres, daño total, saltos; C.gem.petSt).
- Perro: prioridad RECOGER / DEFENDER (botón en sus stats, C.gem.petPri; por defecto recoger). Con la otra tarea imposible hace la que sí puede. Siempre termina lo que ya empezó: el esqueleto que recoge, o la oleada si ya estaba defendiendo (p.pelea hasta que no quede ningún héroe vivo).
- Panel SALAS: pestañas ESBIRROS y PRESOS unidas en flujo (EQ.sel compartido). ESBIRROS: al elegir un esbirro salen botones A UNA CELDA (poción maldita) y AL ALMACÉN. PRESOS: tira de esbirros abajo; elige uno y toca una celda libre (PONER AQUÍ). Sin cambiar de panel ni ir al almacén.
- Fuente: los dígitos usan DejaVu Sans Bold (src/fonts/Digitos-s.ttf, unicode-range 0-9 delante de FT y FT2) porque el 3 se veía como 9. Pestaña PRESOS rehecha (objeto PR en paneles.js): pociones con cantidad arriba (-1 al gastar), esbirros, celdas, bonos y un solo botón de acción con su costo (HACER PRESO / VOLVER ESQUELETO / LIBERAR).
- Cuerpos: CU.ajusta/ajustaTodos (esbirros.js) mueven cualquier cuerpo que esté dentro de un muro/puerta o fuera de la sala al lugar abierto más cercano (al caer y cada .5 s); arregla el bug del perro.
- Conquista NIVEL 2 (DG.niveles en dungeon.js, selector en panel MODOS): JEFE ESCUDERO (tipo 'jefeE', C.jefeE: vida 1100, daño 11, tamaño del jefe, dibujo drawJefeEscudero en dibujo.js) + 8 arqueros que no lo pasan (heroe.js). Al vencerlo cae su cuerpo (C.gem.jefeE, una vez en tu mazmorra). Esbirro jefe escudero (C.esbirroJE: vida 420, daño 9; sale con esc+jefe en el esqueleto) y como preso da vida x1.5 (C.prisBono). No entra al ritual (C.esJ). Sugerencia de Claude: valores de vida/daño ajustables en config.js.
- Nivel 2 más fuerte (DG.niveles: niv 6 y puertas 900 hp contra niv 3 y 600; 10 arqueros, jefe 1100 de vida). Skin del jefe escudero sin amarillo (acero y azul). Intro propia del nivel 2 (DG.intro2: atardecer rojo, rocas; el jefe llega primero y los arqueros quedan detrás; solo la mazmorra es igual). El jefe se dibuja por encima de todos y los arqueros no lo pasan.
- Jefe escudero: transformación completa (D.cadaver etapas 0-3 y esbirro final en azul y acero; en esqueleto.js JE = jefe+esc). Vida base 1450 sin escalado por nivel (C.jefeE.subeVida=0). Checklist de héroe nuevo y partidas añadidas a CLAUDE.md.
- 3 PARTIDAS independientes (SLOT/KS/KG en config.js, panel MODOS > PARTIDAS): la 1 usa las claves de siempre (no se pierde nada), la 2 y 3 son nuevas; cambiar recarga la página; BORRAR con doble toque.
- Héroes ladrones (rol 'roba') ya se defienden: atacan si te acercas y el arquero sigue disparando mientras roba (heroe.js, h.atT).
- Héroes: +10% de vida Y de daño por oleada (subeVida .1 en cada tipo; h.dm en heroe.js; el jefe escudero queda fijo). Ideas pendientes del usuario (sin hacer): desbloqueo gradual, paneles reorganizados con ficha por esbirro, más habilidades, sala de entrenamiento del dragón.

## Plan de paneles y desbloqueos (ideas del USUARIO)
- Desbloqueo de habilidades: aleteo en la oleada 3, dash en la 5, bola de fuego (cañón) en la 10. Todo el juego se desbloquea poco a poco.
- Rehacer TODOS los paneles desde cero con la estructura propuesta (MAZMORRA, RITUAL/ENTRENAMIENTO, TIENDA, ESTADO) y ficha por esbirro.
- Pestaña "Puestos" con forma de MAPA: que se entienda qué estás agregando.
- Las salas (ritual, entrenamiento del dragón, etc.) se usan en una mesita o zona concreta de cada sala, para que se entienda para qué están.
- Esbirros: graficar el veneno y separarlos de los presos; el panel de presos muestra las prisiones con dibujos pequeños y stats cortos.
- Casi sin textos: quitar los innecesarios. Nueva skin para el marco exterior de los paneles.

## Sugerencias de Claude (no pedidas): 30 ideas de habilidades
Rugido, aliento helado, barrido de cola, escudo de escamas, invocar esbirros, embestida, fuego persistente, lluvia de chispas, muro de fuego, aliento ácido, trueno, grito de guerra, vuelo en picada, remolino de fuego, onda de choque, mirada de miedo, siesta curativa, robar oro, tesoro-trampa, cadena de relámpagos, humo cegador, escupir lava, rugido de huesos, aura de calor, parpadeo, espejo de escamas, tormenta de ascuas, garra venenosa, sello rúnico, furia del dragón.
- Habilidades desbloqueadas por oleada (C.desbl en config.js): aleteo 3, dash 5, bola de fuego 10; se guarda la oleada más alta (C.gem.maxOla) y hay aviso al desbloquear. Botón bloqueado = gris con candado y la oleada. Usuario eligió de la lista: tornado (remolino de fuego) y colazo (barrido de cola) para añadir después.
- MODO TEST (src/js/pruebas.js, botón TEST en MODOS): 2 salas, héroes sin parar, dragón invulnerable, no guarda. Habilidades: LLUVIA DE BRASAS (sustituye al tornado: escupe 7 brasas en arco, cada una explota y deja un charco de fuego que daña y ralentiza), GARRAS (aprobada), ALIENTO ANTIGUO (sin aturdir: solo empuje; rayo que al chocar se ensancha y salpica fuego hacia atrás en abanico con chispas y escombros (sin línea fija), y se afina si no choca; daño x1.5, empuja a los héroes y explota al final; sonido de carga se corta al empezar el rayo), MORDIDA (fusión: cabeza de dragón de película semitransparente de energía de fuego, con resplandor, borde claro y bigotes largos: hocico largo, cuernos hacia atrás, aletas de oreja, mandíbula pesada y colmillos; estilo plano con contorno oscuro; sobre el dragón normal, se lanza y muerde). Poses en dragon.js (d.pz, d.furia, d.pecho, d.aleT, d.serio, d.boca, d.esc).
- Modo TEST: las 3 habilidades se equipan en los 3 botones redondos de siempre (sustituyen aleteo/dash/bola solo en el test); tocar una de la paleta la pone en el siguiente botón (marcado con anillo punteado). Teclas 1-3 usan los botones. Se quitó el botón USAR.

## Habilidades nuevas en el juego (hecho)
- Garras (oleada 7), mordida (oleada 12) y aliento antiguo (oleada 15) ya están en el juego (pruebas.js, motor TS; botones IN.nuevas en controles.js, ids 'gar','mor','ant'). En la Conquista están todas disponibles; no se pueden usar con el esbirro. Solo se ve el candado de la siguiente por desbloquear.
- La lluvia de brasas se descartó (no gustó). El modo TEST sigue con las 3 habilidades.
- Sugerencia de Claude (no del usuario): las oleadas de desbloqueo (7/12/15) son propuesta mía; cambiar en C.desbl (config.js).

## Botones de acción rehechos (hecho)
- Nuevo botones.js: fuego grande en la esquina inferior derecha y las 6 habilidades en dos arcos a su alrededor (pensado para el pulgar derecho). Posiciones en controles.js (IN.bFuego, bDash, bCanon, bAleteo, IN.nuevas).
- (Ahora ESTÁTICOS y guardados en lienzo: sin animación ni halo que late, para evitar lag.) Cada botón es una cápsula metálica con un dibujo de lo que hace (chorro de fuego con hocico, bola de fuego con estela, ala con viento, dragón con estela de velocidad, pata con zarpazos, cabeza de energía mordiendo, rayo con impacto). Recarga = barrido oscuro + segundos; listo = halo que late y destello; bloqueado = candado con la oleada.
- Al tocar se elige el botón más cercano (zonas de toque más generosas). El modo TEST dibuja sus 3 botones con el estilo anterior.

## Combos y botones (última)
- Botones visibles: fuego, dash, garras, bola de fuego, aliento antiguo (los bloqueados ya no se muestran). Aleteo y mordida ya no tienen botón.
- Dash con 2 cargas (desde oleada 5; dash base oleada 3): la 2ª carga es un dash corto que dispara el aleteo. Puntos sobre el botón = cargas.
- Mordida (oleada 12) = remate automático de las garras: solo si tras las 3 garras hay un enemigo a ≤125 px; cooldown propio 10 s; bloqueada 8 s al empezar cada batalla. Colmillos en el botón de garras = lista/cargando.
- Mordida: mientras dura la armadura de energía el dragón recibe -90% de daño.
- Lag: la barra superior (HUD) se guarda en un lienzo y se refresca a 10 Hz (HC en juego.js); el cuerpo estático de cada botón de acción también va en caché (IN.base). El dibujo bajó ~25%. Lo más pesado que queda: dibujo vectorial de los héroes (D.heroe, cada frame).
- Héroes en caché: D.heroe (dibujo.js) guarda un sprite por pose (tipo, estado, fase de caminar/ataque, aim) y lo voltea con scale; el flash de daño sigue dibujándose directo. Coste de dibujar héroes: ~10x menor.
- Arreglo: al cargar la partida el ritual perdía 'ex' (alma extra) y 'sup' (super ritual); ahora se conservan (config.js, carga de E.rit).
- Ritual: el texto de arriba ahora dice '2 cada X' (almas por ciclo = 1 + alma extra); antes decía siempre '1 cada'.
- Ritual: las bolitas de nivel (alma extra, super ritual) tenían un punto de más (nivel 0 mostraba 1 llena). Ahora hay tantas como niveles máximos y se llenan tantas como el nivel.

## Dash: primera carga = dash completo (hecho)
- Con DASH x2, la carga que se gasta primero es la extra (mini dash + aleteo); con una sola carga se usa siempre el dash completo (juego.js, `mini=dMax===2&&dr.dashC>=2`).

## Evento "El jugador" (hecho)
- Evento 'jugador' en EV.lista (eventos.js; desde oleada 3, prob 12%): entra UN héroe-jugador (C.jugador en config.js, tipo 'jugador', dibujo de soldado). Lógica en `JU` (eventos.js, al final) envolviendo el Heroe normal.
- Habilidad: esquiva flechas (paso lateral o dash) y golpes cuerpo a cuerpo (dash/retroceso) con reacción .14 s; no esquiva mientras golpea (tajo). Dash propio (recarga 2.4 s, invulnerable breve, rastro celeste).
- Inventario (bolitas sobre la barra): 1 cura total, 2 pociones +30, 1 poción de velocidad (x1.7, 4 s). Bebe cuando no hay enemigos cerca o está muy mal; al beber queda quieto .5 s (vulnerable).
- Al morir no deja cuerpo (no se puede reclutar) y no da recompensa extra: SUGERENCIA pendiente, el usuario decide.
- Probado con Playwright (4 esbirros, soldados+arqueros): esquiva, dashea, usa poción de velocidad, sin errores.

## El jugador: ajustes (hecho)
- Aparece desde la oleada 5. Vida y daño suben con la oleada como los demás héroes (+10% por oleada, C.jugador.subeVida).
- Sin invulnerabilidad ni debilidades añadidas: el dash ya no hace invulnerable, bebe andando (no se queda quieto) y puede esquivar aunque esté atacando. Solo conserva su inventario limitado y la recarga del dash.
- Beber se ve: botella que sube a la boca y se inclina (el líquido baja), halo y anillo en los pies, burbujas/crucecitas (curas) o rayitas (velocidad), texto de color. Rastro amarillo mientras dura la velocidad (JU.dibBebe en eventos.js).
- Aviso fijo "The player ha llegado" bajo la puerta hasta que cae (juego.js, junto al de emboscada).

## Panel EVENTOS, modo test y skin de The player (hecho)
- Nuevo panel EVENTOS (EVT en eventos.js; botón con rayo en el HUD, a la derecha de la puerta, no sale en la Conquista): entrar/salir del MODO TEST y botón FORZAR por cada evento de EV.lista (solo con el test activo; EV.forzar). El botón de test de MODOS sigue existiendo. Cada evento tiene `desc`.
- Modo test: UNA sola sala grande (17 filas, sin divisores; C.recalc) y los héroes no asignan roles (Rol.asigna sale en test): van directo a atacarte. Emboscada funciona en sala única (4 soldados).
- Arreglo: el HUD del test (TS.hud) usaba IN.base con la firma vieja y daba error cada cuadro; ahora usa IN.boton.
- Skin nueva de The player (drawJugador en dibujo.js, sin tocar drawSoldier): pelo azul, auriculares con micro, sudadera turquesa con logo ▶, mochila, bufanda roja al viento, espada de luz celeste y pociones colgadas del cinturón que van desapareciendo (la caché de sprites incluye h.pot).
- Aviso "The player ha llegado" baja a y=190 en el test para no tapar los rótulos.

## The player: skin medieval y más humano (hecho)
- Skin (drawJugador): semi medieval, como un soldado que personalizó su equipo: gorra de cuero con pluma, túnica teñida verde-azulado bajo chaleco de cuero, UNA hombrera de acero, rodela pintada, capa corta roja, bolsa, cicatriz, espada de acero con empuñadura forrada y gema, pociones en el cinto. Quitado lo moderno (auriculares, logo).
- Esquiva TUS ataques: sale del cono del lanzallamas, de la línea del cañón al verlo cargar y de la bola, del cono del aleteo y de tu dash (paso lateral o dash propio si es urgente).
- Más humano (eventos.js, JU): tiempo de reacción distinto cada vez, globos de chat ("¡Casi!", "Auch", "Glup glup", "¿Dónde está ese dragón?"...), mira a su alrededor al entrar, camina serpenteando y da un paso atrás tras cada golpe.
- SUGERENCIAS (no hechas, ideas de Claude): se vuelve avaro (va a por monedas/gemas sueltas); "se desconecta" con poca vida (desaparece con efecto); aprende (tras esquivar el mismo ataque 3 veces lo anticipa); emotes (saltito, baile al matar un esbirro); falla alguna vez y se frustra; recompensa especial al vencerlo; amigo/duo (segundo jugador).

## The player: esquiva/hit&run mejorados, aprende y revive (hecho)
- Esquiva: elige el lado con espacio (no se esquiva contra la pared). Dash recarga 2 s (C.jugador.dashCd).
- HIT & RUN (JU en eventos.js): tras su golpe se aparta en arco mirando al enemigo (~.6 s); si lo agobian (2+ cerca o <70% vida) hace dash de desenganche; si un esbirro acaba de fallar (tajo/recupera) entra veloz a castigar.
- APRENDE: h.xp por tipo de ataque (flecha, golpe, fuego, cañón, bola, aleteo, dash). Esquivar suma 1, que le peguen suma 2 y cambia de lado. Con más xp reacciona más rápido (hasta -55%) y anticipa antes (flechas, cono de fuego, carga del cañón). Cada 4 puntos dice que ya le pilló el truco; estrellitas junto a "JUGADOR" = nivel (máx 5).
- Poción de REVIVIR (morada, h.pot.rev=1): al caer se levanta con 50% de vida una sola vez (con efecto morado y globo "¡Todavía no!"). Se ve en el cinto y en las bolitas del inventario.

## The player: chats cortos y revivir con pociones (hecho)
- Globos de chat cortos ("¡Casi!", "Auch", "Glup", "Lo sé"...) y más espaciados (5 s entre globos).
- Al revivir recupera las pociones de +30 (2) y de velocidad (1); la cura total NO se recupera.

## Corrección: dash de 2 cargas y mordida (hecho)
- Dash con DASH x2: con 2 cargas, el 1º uso = dash normal; el 2º uso seguido = aleteo + mini dash (dr.dashCombo). Con 1 carga que se recargó (o sin aleteo) = dash solo. La marca se borra al recargar a 2 cargas o al gastar la última.
- Mordida (remate del dragón): ahora apunta sola al enemigo más cercano (TS.apunta); sin enemigos usa hacia donde miras. El remate tras las garras ya buscaba al más cercano.

## Modo test con habilidades reales + más vida a The player (hecho)
- Modo TEST: ya no hay paleta de habilidades de prueba ni botones asignables; salen los botones y habilidades del juego real (fuego, dash x2 con aleteo, cañón, garras, aliento antiguo y mordida como remate de las garras, con sus recargas). Siguen LIMPIAR / HÉROES / JEFE y el panel EVENTOS.
- The player: vida base 150 → 300 (C.jugador.vida; +10% por oleada).

## The player: 2º dash, daga, objetivos y escape del Aliento Antiguo (hecho)
- 2 cargas de dash (C.jugador.dashGap .2 s entre ambas; cada carga recarga en dashCd 2 s): dos puntos celestes sobre él. Sirve para esquivar + hit & run encadenados.
- Ataque a distancia: daga arrojadiza giratoria (lanzaCd 3.5 s, 1.8x su daño, entre 110 y 300 px, solo con línea libre). Es una "flecha" con f.daga (D.flecha).
- Objetivo (JU.objetivo): caza primero a los arqueros; si no hay, al esbirro con MENOS vida (de la sala); solo ataca al dragón si lo tiene a <80 px o no hay esbirros.
- 2 pociones de velocidad (también tras revivir).
- Aliento Antiguo y Mordida: detecta el haz/las fauces y sale de ahí; si ya le dio (panic) reacciona sin retraso, usa dash, o poción de velocidad si no tiene dash, o corre más rápido en perpendicular.

## Sorteo de eventos sin prioridad (hecho)
- EV.sortea usa un solo dado: Emboscada 20% (desde ola 2, >1 sala), The player 15% (desde ola 5), ninguno 65% (desde la 5). Antes el orden de la lista daba prioridad.

## Paneles rehechos (menú)
- Nuevo `src/js/menu.js`: HUD nuevo (vida con corazón/número, multiplicador de DAÑO visible, oro, OLA, botones TIENDA / MENÚ / ajustes / COMPRAR SALA) y MENÚ con secciones: MAZMORRA (Salas, Mochila, Ritual), EJÉRCITO (Esbirros, Presos, Almacén), COLECCIÓN (Bestiario, Eventos, Mascotas), PROGRESO (Datos).
- Cada sección aparece solo al desbloquearse en el juego real (reglas en `MN.secs[].des`).
- El "!" aparece solo si hay algo nuevo que hacer (`MN.alerta`); se apaga al abrir.
- Bestiario y Eventos se llenan solos al encontrarlos (`MN.visto`). Añadir héroe/esbirro nuevo = una entrada en `MN.tipos`; eventos salen de `EV.lista`.
- Ajustes (engranaje): sonido, partidas, MODO TEST y forzar eventos (ya no hay panel Eventos aparte).
- Sugerencia de Claude: Salas/Esbirros/Presos/Almacén/Ritual/Mochila/Mascotas/Datos siguen usando la lógica vieja (envueltos con botón ◀ y ayuda), no reescritos del todo, para no romper el juego.

## Compra de salas natural
- Quitado el botón COMPRAR SALA. Ahora hay una PUERTA SELLADA en el muro de arriba de la mazmorra (D.sello / D.selloToca en menu.js, C.selloRect en config.js): con cartel de precio, el candado brilla dorado cuando te alcanza el oro; se toca para abrir la sala. Desaparece al llegar al máximo.
- Precios de sala (C.eco.sala.precios): 80, 220, 520, 1150 (antes 80, 136, 231, 393).
- Sugerencia de Claude: aviso con flecha cuando te alcanza el oro y la puerta no se ve en pantalla.

## Pulido de paneles + Conquista
- Esbirros: cada puesto muestra el tipo (Soldado/Lancero/...) y avisa cuántos más te caben.
- Almacén: leyenda clara (P, R, candado). Ritual: texto del Super ritual ya no se tapa con el botón.
- Conquista ahora es una sección del MENÚ (PROGRESO; se desbloquea en la ola 5 o con gemas), con marcador de victorias/derrotas/gemas ganadas (C.gem.mn.cq, MN.cq()). Se quitaron PARTIDAS y TEST del panel de modos (viven en Ajustes).
- HECHO (ver "Paneles viejos rehechos"): reescribir Salas/Presos/Almacén/Datos con el diseño del menú. Pendiente: mejorar Conquista (más niveles, recompensas por racha).

## Corrección: eran los PANELES, no las salas
- Revertido el rediseño visual de salas (salas.js, carteles, calabozo del mapa). Se mantiene solo la economía: salas 80/300/900/2600 y +15% oro por sala extra (C.bonoSala, C.premioOro).
- Panel PRESOS rehecho desde 0 (PR en paneles.js): pasos numerados (1 elige esbirro, 2 elige celda), celdas grandes con nombre y bono del preso, botón de acción que dice qué pasará, y cuadro "¿Cómo funciona?".
- Siguiente (uno por uno): Esbirros, Salas, Almacén, Mochila, Mascotas, Datos, Tienda, Modos, Tienda de gemas. Ritual y menú/bestiario/eventos/ajustes ya son recientes.

## Doble toque en salas, vida por oleada y tutorial de esbirros
- Comprar sala: hay que tocar la puerta DOS veces (conf2 'sala', 3 s); el cartel dice "¡TOCA 2 VECES!".
- Al superar cada oleada recuperas 10% de la vida máxima (texto flotante "+N vida"); no aplica en Conquista/test.
- Tutorial de esbirros (MN.tut* en menu.js, guardado en C.gem.mn.tut): en la oleada C.cuerpo.garantiza (3) el primer soldado vencido deja cuerpo SIEMPRE, una sola vez (si aún no tienes esbirros). Pasos: 1 flecha sobre el cuerpo + cartel "recluta", 2 cartel "Abre MENÚ → Esbirros", 3 al colocar el esbirro en una sala termina.

## Tutorial de esbirros corregido + máximo de salas
- El tutorial ahora pausa las oleadas (no salen héroes ni empieza la siguiente) mientras explica: 1 aviso del cuerpo (tocar el cartel para seguir), 2 espera a que sea esqueleto (juego normal; tarda C.cuerpo.listo oleadas), 3 reclutar, 4 Almacén → ACTIVAR, 5 Esbirros → colocar en una sala. El cartel se mueve arriba/abajo para no tapar el cuerpo.
- Máximo de salas bajado a 3 (C.eco.max). Partidas con más salas las conservan pero no pueden comprar más. Precios 80 / 450.

## Tutorial guiado por paneles
- Ya no hay cartel grande. El juego señala con un aro dorado y una flecha el botón exacto (MENÚ → Almacén → tu esqueleto → ACTIVAR → MENÚ → Esbirros → tu esbirro → una sala) y escribe una frase corta en una barrita abajo a la izquierda (no tapa nada). Si abres otro panel, señala ◀ para volver. Paso 1: cualquier toque cierra el aviso. (MN.tutObjetivo / MN.tutCartel en menu.js.)

## Poción naranja y sin robo al inicio
- Poción naranja (cura 30%): al vencer un héroe suelta una con prob. C.pocNaranja(): 75% hasta la oleada 10, luego baja 7% por oleada hasta 8%. Si no sale, queda el 10% de la roja (50%). Máx 12 pociones en el suelo (C.eco.pocN).
- Oleadas 1 a 10 (C.eco.sinRobo): los héroes no van a por tu oro, todos atacan (Rol.asigna).

## Héroes nerfeados (daño base x0.64)
- Soldado 14→9, Lancero 19→12, Arquero 11→7, Escudero 9→6, Jefe 15→10, Jefe escudero 11→7, The player 10→6 (su daga = daño x1.8). Todo en config.js; el bestiario lo lee de ahí. Siguen escalando +10% de daño por oleada.

## Anti-toque accidental (3 s)
- Cartel del tutorial (paso 1): ignora toques los primeros 3 s ("Espera 3 s..." → "Toca para seguir").
- Mismo criterio en pantallas de DERROTA/VICTORIA/FIN DEL DUNGEON (3 s antes de poder tocar y el texto aparece al llegar) y en la intro de la Conquista (saltar solo tras 3 s).

## Arreglos del tutorial
- Bug: el aviso salía con un héroe vivo y se tragaba los toques. Ahora el paso 1 espera a que no quede ningún héroe vivo y solo cuenta tocar la barrita (después de 3 s); el resto de toques juegan normal.
- Flecha corregida (encima del botón apunta hacia abajo; debajo, hacia arriba), foco oscuro alrededor del botón a pulsar y "Paso N de 8" en la barrita.

## Aviso del paso 1 sin pausa
- Al caer el soldado el aviso es solo informativo: el juego sigue normal (sin pausa, sin tocar nada) y se quita solo a los 9 s. Las pausas empiezan en el paso 3 (reclutar).

## Paneles viejos rehechos (uno por uno)
- Ayudas comunes en paneles.js (UI.caja/titulo/ayuda/barra/vacio) y avisos como pastilla arriba (ya no tapan botones).
- Esbirros, Salas, Presos, Almacén, Mochila, Mascotas: rehechos antes en esta tarea (fichas, cajas de ayuda, botones grandes).
- Datos: 4 fichas (vida, daño, oro, oleada), pestañas TÚ/MAZMORRA/GEMAS, filas a rayas y un consejo por pestaña.
- Tienda: cuadrícula 3x3, tocar = ficha abajo con COMPRAR/VENDER grandes; vender pide doble toque; barra de espacio de decoración (x/40); objetos de pared bien centrados.
- Conquista (Modos): pestañas NIVEL 1/2, ficha del jefe (héroes, vida de puertas, tus esbirros, premio), 3 pasos, marcador, aviso si no tienes esbirros; entrar/salir con doble toque.
- Gemas rojas: tarjetas con "tienes N", compra con doble toque, textos corregidos (se usan en SALAS > ESBIRROS / PRESOS), caja que explica esbirro vs preso.

## The player desde la oleada 25
- El evento "The player" (eventos.js, desde) ahora solo puede salir a partir de la oleada 25 (antes 5).

## Letrero de vida
- El "+N vida" al superar una oleada ahora lleva corazón rojo y texto verde (antes usaba la moneda del oro).

## Combo garras + bola
- Tras las 3 garras hay 1.3 s de combo: un toque corto (sin mantener) del botón de bola de fuego lanza la MORDIDA (antes salía sola). Mantener sigue cargando la bola. Cooldown de mordida 10 s igual.

## Sala de entrenamiento (entreno.js)
- Nueva sala lateral (máx 1, 5000 oro, se compra/mueve en SALAS como el ritual). Dummy: mide DPS (2 s) y mejor DPS; recibe lanzallamas, aleteo, bola y garras.
- Peluche de héroe que corre: botón ENTRENAR (14 s, quemarlo con ráfagas). 1er intento gratis. Cada logro: multiplicador +0.1 (x1.1, x1.2, x1.3...) hasta x2.0 (10 logros, sugerencia de Claude).
- Costo en gemas rojas por logros hechos: 0,2,3,5,7,10,13,17,22,28 (solo sube si logras; fallar no lo encarece). Salir del cuarto cancela el intento.
- El multiplicador lo llevas tú: afecta al dragón y esbirros de la sala donde estás; cambiar a otra sala tarda 1 s (ENT.cd). No aplica en Conquista ni modo test.
- Guarda en estado.ent {r,s,n,mx}. Stats muestra multiplicador y mejor DPS.

## Entrenamiento: sala grande, zonas y peluche esquivador
- Sala de entrenamiento más ancha (C.ent.w=448, alto hasta 520 si hay sitio; el mundo se ensancha acorde). C.calGeo la trata aparte.
- Dos zonas separadas por una línea pintada: PRUEBA DE DAÑO (dummy, al fondo) y ARENA DEL PELUCHE (hacia la puerta). El dummy solo recibe daño desde su zona y el peluche desde la arena.
- El peluche esquiva más cuantos más logros llevas: huye de ti si te acercas y, al apuntarle, salta de lado (probabilidad y frecuencia suben con el nivel).

## Combo más fácil + sala de entrenamiento decorada
- Combo garras→mordida: tocar la bola de fuego (sin mantener) MIENTRAS suenan las garras deja el combo en cola y la mordida sale sola al terminarlas (TS.encola/TS.cmbQ). Sigue valiendo el toque hasta 1.3 s después.
- Entrenamiento (D.entrenoDeco, estático en D.mapa): tatamis con marco rojo y blanco pintado en la arena, círculo de arena rastrillado con quemaduras y zarpazos junto al dummy, rack de armas, estandartes, repisa de peluches de héroe, barriles, pacas, banco, tablero de RÉCORD (muestra el mejor DPS) y braseros con brillo titilante.

## Mordida más potente
- Nueva secuencia (1.85 s): se agacha → ABSORBE (0.3-1.05 s) a todo héroe en 230 px: remolino de energía en el piso y rayas en espiral, los apila frente a la boca (quedan aturdidos y reciben algo de daño) → se lanza → CIERRA la mandíbula (1.25 s) con golpe final x6.5 del lanzallamas (antes x4.2), más empuje y sacudida. No arrastra al dummy ni al peluche del entrenamiento, pero sí los daña.
- Cabeza menos transparente (se ve sólida) y cuello más marcado.
- La bolita de la mordida en el botón de garra se ve GRIS mientras está en cooldown.

## Mordida: aspiración real
- Ahora la boca sigue al enemigo más cercano mientras aspira. Todo héroe en el cono frente a ella (270 px) o pegado a ti queda ATRAPADO (lista f.cap): no ataca, es arrastrado a la boca (cada vez más rápido) y recibe algo de daño. La mordida final golpea a todos los atrapados sin importar cómo se muevan (más a cualquiera a 115 px del punto).
- Visual: embudo en cono (arcos que se cierran hacia la boca y rayas de viento), hilos y chispas que van de cada atrapado a la boca, aro y estelas en cada uno, resplandor en la boca. Ya no se mueve el dragón al lanzarse (el punto de mordida es fijo).
- Probado con héroes caminando de verdad: los 6 recibieron el golpe.

- Mordida: quitada la bola/halo naranja gigante alrededor de la cabeza y del punto de la boca.

- Mordida: boca rehecha (paladar y garganta oscuros con surcos y brasas al fondo, lengua rosada con surco y brillo dentro de la mandíbula que se mueve al abrir). Aspiración orgánica: 30 hebras con ancho, velocidad y ondulación propios + motas, sin arcos perfectos; hilos ondulantes y tirones al arrastrar.

- Mordida (boca rehecha otra vez): interior recortado a la abertura real entre hocico y mandíbula, borde delantero cóncavo, garganta oscura con brillo de fuego al fondo, paladar con pliegues y sombra, encía bajo los colmillos de abajo, lengua gruesa y redondeada (punta levantada que se mueve, surco y brillos) con sombra en el piso de la boca. Cabeza opaca (sin capas encimadas) y bigotes detrás de la cabeza para no cruzar la boca.

## Conquista: botón, disponibilidad y panel nuevos
- Botón grande en el HUD (castillo + "CONQUISTA"): rojo con brillo pulsante y "¡LISTA!" cuando se puede entrar; gris con "tras la oleada" o "en N oleadas" (barrita de recarga) si no; dorado "SALIR" dentro de la Conquista. Oculto hasta desbloquearla. Contador de gemas al lado, mismo alto.
- Reglas (C.cq en dungeon.js): se desbloquea en la oleada 8 (aviso "¡CONQUISTA desbloqueada!"; quien ya la jugó la conserva); tras entrar se recarga 5 oleadas (C.gem.cqProx); solo se entra sin héroes vivos. Con la Conquista lista, la pausa entre oleadas dura 6 s (antes 3).
- Panel rediseñado: escena de noche con la entrada de tu mazmorra y héroes marchando, pestañas de nivel, ficha del jefe con premio, 3 pasos, marcador y botón principal que dice por qué no está disponible si aún no se puede.
- Los avisos centrales bajaron un poco (y=142) para no tapar el botón.

## Conquista nivel 3: SUPER LANCERO (hecho)
- Idea del usuario: jefe "super lancero" con la skin del lancero muy mejorada y una lanza notablemente más fuerte; compañeros, todos lanceros y más poderosos.
- Jefe jefeL (C.jefeL): armadura y casco dorados, capa y penacho morados, lanza legendaria dorada con brillo azul. Su estocada atraviesa todo en línea (lanza de energía azul).
- Nivel 3: jefe + 10 lanceros de élite (aura dorada, barra dorada, vida x1.7, daño x1.5). Premio 8 gemas.
- Las tres formas: esbirro (C.esbirroJL), cadáver con ropa dorada/lanza legendaria, preso (vel x1.5). Bestiario, almacén y stats.
- Arreglado: los héroes no se veían en Conquista (línea de dibujo comentada por error).
- Sugerencias de Claude (no aprobadas): valores (vida 1100, daño 26, alcance 132), élite x1.7/x1.5, 8 gemas, preso vel x1.5.
- Sugerencias de Claude (ideas de salas, no aprobadas): forja/armería, enfermería, biblioteca de hechizos, cripta de almas, sala de trampas, bóveda del tesoro, nido de crías, altar de gemas.

## Panel de derrota nuevo (hecho)
- Petición del usuario: mejorar visualmente el panel al perder, inspirado en los paneles existentes.
- panelFin (paneles.js): marco de madera con cinta roja ("DERROTA" o "EL DRAGÓN HA CAÍDO" en Conquista), escena con el dragón mareado (estrellitas), antorchas y monedas tiradas, tarjetas "CAÍSTE EN / VUELVES A" (o "HÉROES VENCIDOS / GEMAS GANADAS" en Conquista), consejo y botón REINTENTAR / VOLVER A MI MAZMORRA que se activa a los 3 s (barra de espera). Entrada animada.
- Diseño de la escena y los textos: sugerencia de Claude.

## Árbol Divino y descubrimiento de salas (hecho)
- Idea del usuario: sala "El árbol divino" con aspecto místico; fruta cada MUCHO tiempo que sube la vida máxima (10-20, al azar, no se acumulan); árbol mejorable con más efectos; curación fija de +10 por segundo (número, no %); fruta gratis al construirlo; paneles claros; que las salas no estén escondidas.
- Sala (arbol.js, ARB): se compra y mueve en SALAS como las demás (3000 oro). Fruta lista → acércate al árbol y se come sola. Vida máxima del dragón = base + frutas (ARB.vmax, se conserva al perder/recargar). Cura plana a ti y a esbirros dentro de su sala. Reloj sigue con el juego cerrado (máx. 1 fruta).
- Panel ÁRBOL (menú, botón ÁRBOL dentro de la sala): escena, vida extra, curación, próxima fruta con barra, "¿Cómo funciona?" y 4 mejoras con oro.
- Descubrimiento: aviso una vez al poder pagar cada sala ("Menú › Salas"), "!" en MENÚ/Salas hasta que las veas, etiqueta NUEVA en PARA CONSTRUIR, y entrada "Árbol divino" en el menú con "¡Fruta lista!".
- Arreglo: C.ent/C.arb se definían después de C.cargar (al recargar con sala de entrenamiento se perdía el resto de la carga).
- Sugerencias de Claude (no aprobadas): intervalo 25 min (x0.85 por nivel de Crecimiento), mejoras Frutos jugosos (+2 vida), Savia (+5 cura/s) y Aliento (comer cura todo), costos en oro.

## Árbol Divino rediseñado (hecho)
- Petición del usuario: el árbol no gustó; hacerlo frondoso y místico (inspirado en árboles mágicos de películas/anime), ampliar la sala si hace falta, que cure 10/s en la sala donde está, mejorar el panel y mostrar la fruta cuando esté lista.
- Sala más grande (C.arb.w 420, alto hasta 560). Árbol original nuevo: raíces enormes, tronco con hueco luminoso y vetas de energía, copa de 3 capas con volumen y flores que brillan, lianas de luz, espíritus que suben, pétalos, halo y rayos. Capas estáticas en caché por escala (ARB.capas). Se ordena con los personajes; copa y tronco se vuelven translúcidos si pasas por detrás.
- Curación +10/s (fija) en su cuarto Y en la sala a la que está pegado (dragón y esbirros); HUD "Árbol: +10 vida/s" mientras te cura.
- Panel: escena nocturna del árbol, tarjetas de vida extra y curación, tarjeta grande con la FRUTA brillando y su valor cuando está lista (o brote creciendo con tiempo y barra), mejoras en cuadrícula 2x2 con niveles.
- Fruta rediseñada (pedido del usuario: se veía rara): melocotón dorado con rabito, hoja, surco, rubor, brillo y destellos; sin rayos girando.
- Ajuste (usuario: el árbol se veía medio transparente y la fruta muy fuerte): menos halo, rayos, vetas y brillo de lianas/flores; sin lianas sobre el tronco; fruta más pequeña, colores más suaves y brillo leve.

## Misiones, poción del tiempo, entrenamiento x1.3 (hecho)
- Árbol: se restauró el árbol anterior (al usuario no le gustó con menos brillo); solo la fruta queda suave y un poco transparente.
- Bestiario: el Super lancero ya estaba (menu.js, id jefeL).
- Sala de entrenamiento: x1.3 de daño fijo (C.ent.sala) al dragón y esbirros en la sala donde está, además del multiplicador personal. Letrero en la sala y fila en Datos.
- MISIONES (misiones.js, MI), idea del usuario: guía en orden que sustituye al tutorial paso a paso ("Recluta a un soldado esqueleto", etc.). 28 misiones; algunas se repiten con más cantidad (quemar 10/50/300/1000 héroes, oleadas 3/8/20/30/40, 3/6/10 esbirros, 1/3 conquistas, 1/5 frutas). Premios: oro, gemas y POCIONES DEL TIEMPO (solo en las difíciles: oleada 20, 3 conquistas, oleada 30, 1000 héroes, oleada 40). Tarjeta en pantalla (arriba a la derecha) que se puede ocultar (–) o mostrar (panel: EN PANTALLA SÍ/NO); tocarla reclama o abre el panel. MENÚ › Misiones con "!".
- Poción del tiempo (C.gem.pt): adelanta 20 min en el Árbol (fruta) o el Ritual (almas). Se usa en el panel de misiones o en el del árbol (doble toque).
- Contador nuevo de héroes quemados: C.gem.mk.
- Sugerencias de Claude (no aprobadas): lista y orden de misiones, cantidades y premios.

## Árbol sin fin, compra desde SALAS, Conquista en orden, intro del lancero (hecho)
- Idea del usuario: recoger la fruta desde el panel (botón RECOGER); mejoras menos fuertes pero muchas/sin fin con precio que sube poco a poco; curación del árbol 3/s y también a esbirros; las filas "PARA CONSTRUIR" de SALAS se compran al tocarlas y luego eliges dónde (PONER AQUÍ); Conquista: hay que ganar el nivel anterior para abrir el siguiente (pestaña con candado y botón BLOQUEADO); intro distinta para el nivel del Super lancero.
- Intro nivel 3 (DG.intro3): amanecer frío en montañas nevadas, vista desde atrás; el super lancero y sus lanceros bajan por un sendero en zigzag hacia la mazmorra lejana (la misma entrada DG.entrada) y la cámara se acerca a la puerta.
- Esbirro del Super lancero: ya existía (C.esbirroJL, esqueleto morado y oro con lanza de energía).
- Sugerencias de Claude (no aprobadas): precios base*sube^nivel (Crecimiento máx 40, Jugosos y Savia sin fin, Aliento máx 20 = +5% de cura al comer por nivel); Savia +1 cura/s por nivel.

## Árbol con super mejoras, emboscada, disparos por la puerta, cola en puertas (hecho)
- Idea del usuario: quitar las mejoras del árbol y dejar pocas SUPER MEJORAS caras por rango de oleada, nada decisivo; cura 3/s en su sala y +1/s en todas las demás.
- Super mejoras (C.arb.mej, una compra c/u). Sugerencia de Claude: Raíces profundas (oleada 15, 8k: fruta cada 25:00 → 21:15), Frutos dorados (25, 15k: +3 vida máx por fruta), Savia antigua (35, 25k: +1 cura/s en su sala), Aliento del árbol (45, 40k: comer cura 25%).
- Emboscada (usuario): 2 soldados en cada sala menos la del fondo (la del dragón).
- Disparos (usuario): flechas y bola de fuego atraviesan el arco abierto entre salas (C.enMuro); el muro y la puerta cerrada los paran.
- Dash con esbirro (usuario): el botón muestra un esqueleto con estelas, no al dragón.
- Puertas de Conquista (usuario): menos vida (400/600/800). Cola: 3 golpean la puerta y los demás esperan detrás en filas.
- HUD: el botón ESQUELETO/ENCARCELAR baja bajo CONQUISTA para no chocar con la misión.
- Super lancero preso: daño x1.5 (usuario aceptó reutilizar el daño).

## Super mejora única del árbol, Tortuga de asedio, presentación del dragón, X arriba (hecho)
- Idea del usuario: el árbol tiene UNA super mejora general (sube todo) por rango de oleadas; la siguiente se abre al llegar al siguiente rango. Sugerencia de Claude: cada 10 oleadas, precio 6000 x1.6 por rango; cada rango: fruta x0.95 de tiempo, +2 vida por fruta, +1 cura/s en su sala, comer cura +10%.
- Árbol más natural (usuario: se veía raro): copa en 8 macizos grandes al final de las ramas con huecos, sombra por debajo, hojitas con luz, verdes menos azulados, grietas en la corteza. Mismo estilo y brillos.
- Puertas de Conquista solo de efecto visual (usuario): 120/160/200 de vida.
- Eventos (usuario): 30% de que haya evento tras una oleada; si sale, se elige uno al azar entre los posibles (mismas probabilidades).
- TORTUGA DE ASEDIO (asedio.js, AS), idea del usuario (ariete con otro nombre), desde la oleada 18: caja de madera con ruedas, banderín azul, techo de pieles, 3 troneras con arqueros (disparan cada ~3 s), 2 espadachines al frente que pinchan y empujan. Al romperse salen 3 arqueros y 2 soldados al 60% de vida y vuelan tablas. Números de Claude: vida 7 soldados, vel 20.
- Super rayo (Aliento antiguo) cruza el arco abierto entre salas.
- X de todos los paneles en la esquina superior derecha del marco (botonX lo coloca solo); con panel abierto esa esquina no silencia el sonido.
- Presentación del dragón en Conquista: foco oscuro alrededor, brasas, rugido con ondas, cinta roja que entra en diagonal, letras de DRAGÓN que caen una a una y fichas de VIDA y DAÑO.

## Arreglo: fruta del árbol y lag (hecho)
- Bug (usuario): al acercarse al árbol el juego se rompía. Causa: al rehacer las super mejoras se borró ARB.comer sin querer. Restaurado.
- Lag (usuario: quitar lo que dé lag): sin halo ni rayos de luz grandes, lianas y espíritus sin degradados, la mitad de brillos de flores, y tronco + copa unidos en una sola imagen (sin balanceo). Dibujo del árbol: 4 ms → 1,4 ms por cuadro.

## Menú, Conquista, lanza que apunta, gato negro (hecho)
- Menú (usuario: muy lleno y al deslizar se tocaban cosas): secciones 4 por fila más compactas; con un panel abierto el toque vale al SOLTAR sin arrastrar; el menú se desplaza arrastrando si no cabe.
- Conquista más fuerte (usuario): héroes de nivel 8 / 12 / 16 (antes 3 / 6 / 9).
- Recarga de Conquista (usuario): cuenta oleadas SUPERADAS (C.gem.cqN); perder no la descarga; llena se queda llena hasta jugarla.
- Esbirro lancero controlado (y super lancero): la lanza apunta y pincha en línea hacia donde miras.
- Tienda: pestaña nueva MASCOTAS separada de la decoración (SUELO / PARED / MASCOTAS).
- GATO NEGRO (gato.js, GA), idea del usuario: mismo estilo, ojos verdes que brillan como los esqueletos, collar rojo con cascabel; camina, se sienta, parpadea, se lame la pata, se estira, olfatea, salta y menea la cola. Oro x2; busca objetos; a veces salta sobre un héroe; aura que cura +3/s a su sala unos segundos.
- Sugerencias de Claude (no aprobadas): precio 60.000 oro; busca cada 18-30 s; hallazgos 45% oro (25+6/oleada), 25% poción, 15% poción naranja, 9% gema roja, 4,5% poción maldita, 1,5% poción del tiempo; aura 7 s cada 35-55 s; salto cada ~9 s con 35% de probabilidad.

## Gato rediseñado (hecho)
- Usuario: el gato estaba feo; hacerlo épico, con mucha aura.
- Sugerencias de Claude (no aprobadas): pantera mística esbelta; luna creciente brillante en la frente; ojos almendrados verdes con pupila rasgada y halo;
- Cara rehecha (usuario: esforzarse, referencias de gatos de anime/cine/series, cambiar toda la cara): ojo con párpado de arriba pesado que cae hacia la nariz (mirada seria), sombra del párpado sobre el iris, iris claro abajo y oscuro arriba con rayitas, pupila rasgada fina (en el aura se vuelve luz), una línea de pestañas con rabillo; ceja oscura; luz de borde azul-violeta en el cráneo; orejas más altas con mechón en la punta e interior con pelos; mejillas en picos; nariz con brillo, labio, bigotes que se mueven con puntas verdes y bigotes de ceja; la luna de la frente pasa a una runa propia (rombo con dos puntos) para no parecerse a ningún gato famoso; ojos entrecerrados al olfatear y cerrados al lamerse.

## Gato hecho de cero, estilo suspenso (hecho)
- Usuario: rehacerlo de 0 copiando un gato de película/serie de suspenso. Claude no copió un personaje con derechos; usó "El gato negro" de Edgar Allan Poe (cuento de suspenso de 1843, dominio público).
- Diseño (Claude): gato grande, flaco y de pelo hirsuto; (usuario: un poco menos flaco de pie → torso más hondo, anca, patas y cuello algo más gruesos) (pecho y barriga en picos, pelo erizado en el cuello, espinazo marcado, lomo arqueado); de perfil con un solo ojo verde que brilla, serio, con un zarpazo viejo que lo cruza; oreja rota; mancha blanca en el pecho; boca hacia abajo y bigotes caídos; cola larga y fina con la punta en gancho. Sin collar, runas ni llamas. AURA: sombra que se extiende por el suelo con borde verde y niebla verde que sube.

## Paneles viejos rehechos (hecho)
- Petición del usuario: rehacer cada panel viejo. YA HECHO (antes pendiente): Salas, Esbirros, Presos, Almacén, Ritual, Mochila, Mascotas y Datos, con el estilo del MENÚ (tarjetas oscuras de madera, títulos grandes, textos que no se salen).
- Ayuda: los cuadros "¿CÓMO FUNCIONA?" ya no ocupan sitio; ahora hay un botón "?" en la cinta del título de cada panel que abre una tarjeta con la explicación (UI.ayuda / UI.sobre / UI.tocaAyuda). Las barras de pista de arriba se quitaron.
- Salas: tarjeta de PRÓXIMA SALA con barra de oro, mapa de lados con + y SALAS LATERALES con precio en pastilla y descripción corta (dc en C.salasExtra).
- Esbirros: filas en tarjetas (dorada la de "te sigue", verde si la sala tiene el +10%), resumen del ejército abajo.
- Presos: esbirros y celdas más grandes, bonos en tarjeta oscura (oro, daño, cadencia).
- Almacén: ficha oscura con retrato y stats; sin elegir muestra almas y gemas.
- Datos: 4 fichas con icono y filas agrupadas en tarjetas.
- Ritual sin construir: escena con almas girando y botón CONSTRUIR EN SALAS. Ritual, Mochila y Mascotas con tarjetas oscuras.

## Conquista nivel 4: SUPER ARQUERO (hecho)
- Usuario: nivel nuevo con un super arquero defendido por varios escuderos que intentan que no reciba daño; animación propia; forma esbirro y todo lo del héroe nuevo.
- Héroe 'jefeA' (C.jefeA): capa y capucha esmeralda con filo dorado, diadema y gema turquesa, pluma blanca, ARCO RÚNICO de plata. Animación propia: al tensar aparecen 3 flechas de luz en abanico y runas girando; al soltar, onda y estela. Dispara ráfagas de 3 flechas de luz.
- Escuderos: rodean al super arquero en arco (muro de escudos) entre él y el enemigo; el más cercano se lleva el 80% de cada golpe (lazo azul y burbuja al protegerlo). El arquero no se adelanta a sus escuderos.
- Nivel 4: 6 escuderos + super arquero + 2 arqueros + 2 lanceros (nivel 18), puertas 240, premio 10 gemas + cuerpo. Aviso al aparecer: "¡Sus escuderos le protegen! Rómpelos primero".
- Intro propia (Claude): noche de luna llena; el arquero en una colina dispara 3 flechas de luz que se clavan en la puerta; consejo "Rompe a los escuderos".
- Checklist: esbirro (C.esbirroJA, ráfaga de 3), esqueleto con arco rúnico, cadáver en 4 etapas, preso (vel x1.5), almacén, bestiario y Datos. C.esA = tipos con arco.

## Presentación de partida nueva (hecho)
- Usuario: intro para partidas nuevas, no tanto tutorial (un poquito sí), una presentación para que el héroe no llegue de la nada; detalles visuales, fácil de entender, sin estorbar ni lag.
- Hecho por Claude (presenta.js, PRE): 5 escenas con fundidos, franjas de cine, subtítulos y puntos de progreso. 1) montaña de noche: el dragoncito busca hogar y entra a una cueva; 2) mazmorra: se sienta sobre su montaña de oro (caen monedas, brillos, antorchas); 3) el reino al atardecer: el brillo del oro atrae a los héroes, que marchan hacia la mazmorra; 4) "DEFIENDE TU MAZMORRA": 3 tarjetas animadas (moverse, fuego, reclutar caídos); 5) título DRAGO DUNGEONS con rugido y "Toca para jugar".
- Toque = siguiente escena; botón SALTAR arriba a la derecha. Solo una vez por partida (C.gem.pre, guardado por slot); se repite en AJUSTES › Presentación › VER. Solo dibuja durante la presentación (no corre el juego). El aro del dragón se oculta en estas escenas (d.sinAro).

## Reclutar se vende como la mejor opción (hecho)
- Usuario: que al tocar un cuerpo el juego venda reclutar al esbirro como lo mejor, no como simple decoración.
- Panel del cuerpo nuevo (Claude): "NUEVO ESBIRRO"; tarjeta grande verde con borde dorado que brilla, cinta ★ MEJOR OPCIÓN, retrato animado del esqueleto con aro verde, VIDA y DAÑO reales y 3 ventajas (pelea o guarda una sala, sube de nivel, oficia el ritual); botón grande RECLUTAR. La decoración queda como fila pequeña y apagada ("no pelea") y pide doble toque.
- El botón que aparece junto al cuerpo dice RECLUTAR; al reclutar: "¡Esbirro reclutado! Ponlo a pelear desde el ALMACÉN".

## Evento: El Bufón (hecho)
- Usuario: evento de un bufón que se teletransporta y hace bromas, difícil de matar pero con poca vida, mismo estilo de dibujo. (Original: bufón medieval, no un personaje con derechos.)
- Hecho (bufon.js, BU), desde la oleada 6: traje partido morado/amarillo, gorro de 3 puntas con cascabeles, gorguera, zapatos enroscados; mismo cuerpo chibi.
- Poca vida (55% de un soldado), pero al recibir un golpe se esfuma en confeti y reaparece cerca de su objetivo (enfriamiento 1.6 s, aro lila = invulnerable un instante). Nunca pasa por puertas: salta a tu sala.
- Bromas: TARTA (poco daño y 3 manchas de crema en los bordes de la pantalla), CAJA SORPRESA (zona roja que crece y salta un muñeco que empuja), ROBO (te quita 4% del oro y hace malabares; si lo atrapas te lo devuelve x2), SEÑUELOS (bajo 60% de vida crea 2 copias falsas que revientan al tocarlas). Globos con chistes.
- Si no lo atrapas en 40 s se va riendo (con lo robado). Premio al atraparlo: 15 + 3 por oleada de oro.
- En la colección de EVENTOS sale con su retrato; se puede forzar en el modo TEST.
- Rendimiento revisado (Claude): Conquista nivel 4, Bufón y presentación a 60 fps en la prueba.

## Héroe nuevo: MAGO (hecho)
- Usuario: mago que parezca un aventurero con hechizos (no un mago anciano), en la línea de los demás héroes; técnica como el arquero pero más lenta, con más daño y un poco de daño en área.
- Héroe 'mago' (C.mago, desde la oleada 7, misma probabilidad que los demás): aventurero joven con vincha blanca y gema, pelo castaño revuelto, jubón índigo con ribetes dorados, capita carmesí, libro de hechizos al cinto y bastón con orbe. Animación: alza (el orbe se carga con chispas), tajo (empuja con destello y anillo), recupera.
- Disparo: orbe lento (210) con 15 de daño (arquero 7), pausa 1.7 s (arquero 1 s), y explosión en área radio 46 con 50% de daño a los vecinos (SP.boom en heroe.js, efecto SP.dib). Se comporta como arquero (retrocede, busca ángulo, los escuderos lo protegen).
- Checklist: ESBIRRO (C.esbirroM, orbes con área, también controlable en la Conquista), esqueleto con vincha y bastón, cadáver en 4 etapas (túnica índigo), PRESO (daño x1.3), almacén, ritual (ropa), bestiario y Datos (M).
- C.esA incluye 'mago' (comparte la IA de arquero); lo que se dibuja como arco/bastón lo decide la bandera mag.
- Sugerencia de Claude: si es muy fuerte o débil, ajustar C.mago.dano/pausa/area en config.js.

## Bufón en el bestiario y esbirros más fáciles de poner (hecho)
- Usuario: añadir al bufón al bestiario; añadir esbirros a las salas debe ser más fácil (hay que cambiar de panel muchas veces); corregir y publicar.
- Bestiario: El Bufón sale en HÉROES (se descubre la primera vez que aparece, con su retrato y vida/vel).
- Reclutar (panel del cuerpo): si hay hueco (1 te sigue + 2 por sala) el esbirro pelea YA en el primer puesto libre; solo va al ALMACÉN si no hay hueco. El botón lo dice.
- SALAS > ESBIRROS: nueva tira "EN EL ALMACÉN" con los esqueletos guardados: tocas uno y luego un hueco libre y se activa ahí, sin ir al panel ALMACÉN. Con más de 6, flechas ◀ ▶.
- Sugerencia de Claude: seguir quitando saltos entre paneles donde los haya (decir cuáles).

## Arreglo: esconderse en salas laterales y Tortuga en el bestiario (hecho)
- Usuario: en una oleada podía esconderse en una sala separada (lateral) y atacar desde ahí mientras los héroes solo esperaban; el ariete debe ir en el bestiario y nerfear su daño y vida.
- Arreglo (Claude): con héroes vivos, si el dragón está dentro de una sala lateral (C.oculto) no puede atacar (fuego, aleteo, cañón, habilidades) y sale el aviso "No puedes atacar escondido…"; además, pasada la oleada de aprendizaje (C.eco.sinRobo) los héroes se vuelven ladrones y van a saquear tu tesoro, incluso con esbirros vivos. No afecta al modo TEST ni a la Conquista.
- Tortuga de asedio (el "ariete") en el bestiario de HÉROES con su dibujo, y se descubre al aparecer. Nerf: vida x7→x5.5 (de 840 a 660 en oleada 1), daño de los espadachines x1.3→x1.0, pinchan cada 1.3 s (antes 1.1). Ajustable en AS (asedio.js: vidaX, danoX, pincha).

## Escondite, daga del jefe escudero y puertas
- Pedido del usuario: escondido en una sala lateral ya no se bloquea tu ataque (la sala de entrenamiento funciona); los héroes simplemente no reciben daño mientras no te alcancen (C.oculto en h.dano de Heroe, asedio y bufón).
- Pedido del usuario: el jefe escudero (jefeE) lanza una daga cada 3.2 s (12 de daño) mientras cubre a un arquero (C.jefeE.lanzaCd/dagaDano).
- Puertas: arqueros/magos en Conquista dañan la puerta cerrada directamente (animación de disparo, sin flecha real); es por diseño, para poder avanzar.

## Ascensión infinita, 3 esbirros por sala
- Pedido del usuario: ascender esqueletos sin límite; cada ascensión cuesta más almas/gemas (x1.3 / x1.15 por ascensión) y pide más nivel (tope 10+3a+a(a-1)/2).
- Pedido del usuario: esbirro jefe espadachín con más daño (16 → 28; sus bonos de nivel suben en proporción).
- Pedido del usuario: 3 esbirros por sala (cupo 1+3 por sala, máx 16); panel SALAS>ESBIRROS con 3 huecos más angostos por sala.

## Almacén y compra de sala
- Pedido del usuario: almacén de 16 a 24 esqueletos; la tarjeta PRÓXIMA SALA del panel SALAS ahora se toca para comprar (doble toque).

## Conquista siempre disponible
- Pedido del usuario: el botón de Conquista ya no se bloquea por la oleada en curso (DG.libre siempre true). Pendiente: ideas para ascensión (sugerencias de Claude, sin implementar).
