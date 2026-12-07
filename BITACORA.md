# Bitácora de DragoDungeons
Cada parte empieza con `## `. Solo se lee/edita la parte pedida (ver `bitacora.py`).

## Dragón
- Copiado de Dragoncito (dragon.js), no redibujar. Escala k=1.7, aro bajo los pies. Alas se animan (más grandes y fuertes al usar Aleteo).
- Dash: Shift/X o botón de chevrones; 0.17 s a 520 de vel, invulnerable mientras dura, recarga 1.3 s. Al perder vuelve a oleada 1 y conserva oro, salas, objetos, esqueletos y cuerpos.
- Ritual: al cargar la partida se perdían alma extra (ex) y super ritual (sup); corregido en config.js. El panel muestra 'N cada X' y las bolitas de nivel ya no tienen una de más. Compensación temporal eliminada.

## Mazmorra y salas
- Lienzo 360x640 a resolución real; cámara sigue al dragón (zoom .78).
- Salas de 10 columnas: abajo 9 filas (tesoro), extras 7 filas. Muro divisor = mismo muro de piedra del techo con arco abierto. Máx 5 salas, costo 80 x1.7.
- Solo hay telarañas de decoración fija; lo demás se compra.
- Sala del dragón (boss) 8 filas, las demás 7
- Más telarañas. Arreglos: esbirro atorado en la puerta, teletransporte al pegarse al lado del arco, oleada que se reiniciaba al tocar con panel abierto. Audio sintetizado (música épica relajada, tecla M).
- Calabozo: sala convertible (tecla C), 4 celdas en muros laterales; presos soldado=oro x1.2, lancero=daño x1.2 (se multiplican); solo cuerpos aún no esqueleto. HUD: daño x (esbirros+presos) y oro x.
- Celdas 68x84 en los muros laterales con cadenas, farol, catre, balde, calavera y reja con candado; presos pasean, sacuden la reja, miran y murmuran.
- Calabozos = salas convertibles (hasta 3) con un cuarto real de 96x184 a cada lado (muros laterales 152 px); 4 celdas por calabozo; migración de guardados +80 px.
- Calabozo corregido: es una sala pequeña comprable que se añade arriba del todo (máx 3, 4 celdas cada una); sin alas; muros laterales 72; guardado v3.
- Calabozo = cuarto lateral (144x240) pegado a la sala elegida, izquierda o derecha, con arco en el muro; 2 celdas; máx 4; guardado v4; el mundo se ensancha por el lado usado.
- Calabozos más grandes (192x288, celdas x1.25, rejas gruesas, alfombra); C.limita sin teletransporte al entrar.
- Calabozos 288x320, celdas x1.65 con cama grande, muros con remate igual al resto, entrada con jambas/antorchas/alfombra.
- Presos: tamaño arreglado, más movimiento; celdas prerenderizadas + culling y mapa a resolución justa (lag).
- Bug: D._cc chocaba con D.destello (dragón desaparecía al ser golpeado); caché de celdas renombrada D._celC.
- Dungeon: modo infinito como esbirro x1.5, gemas rojas, tienda de gemas con Orbe de la vida (20: cura 0.5%/s y daño x1.2). Calabozos de 3 celdas y movibles. Sin soles de golpe. Lag al reclutar arreglado.
- Gemas: orbe de daño (1 gema, x1.5) y orbe de la vida (20 gemas, 0.5%/s), ambos mapas; compras persisten tras el Dungeon (C.gem 'dd_gem'). Dungeon = esbirro x1.5 sin guardado. Calabozos 3 celdas movibles (máx 4). Dash hacia donde miras con 16 de daño. Ver PROGRESO.md 'Estado para retomar'.

## Héroes y oleadas
- Soldado Raso copiado (drawSoldier). Ataque básico: alza .25, tajo .12, recupera .5, pausa .45.
- Oleadas: 1 soldado, sube 1 cada 2 oleadas, máx 3 (entran cada 1.6 s). Oro por kill: 25 + 8 por oleada.
- Golpe al dragón = estrella blanca (nunca fuego).
- Hasta 3 soldados por oleada, barra HÉROES suma vida (hecho)
- Lag corregido: D.destello reutiliza un solo lienzo (antes lo recreaba cada cuadro)
- Soldados vencidos en oleada 3 quedan tirados (C.cuerpo): cuerpo → esqueleto con ropa → restos → huesos; a las 5 oleadas aparece botón ESQUELETO con panel: DECORACIÓN (solo cráneo) o RECLUTAR ESBIRRO (máx 3, vida 70, daño 9). Los soldados atacan al más cercano (dragón o esbirro)
- Cuerpos: desde oleada 3, 1 por oleada (primer soldado vencido), máx 2 a la vez (C.cuerpo). Cráneo rediseñado: más pequeño, sin dientes; ojos verdes solo en esbirros vivos
- Cráneo vuelve a cabeza redonda original, con boca y dientitos redondeados (cute). Límite de esbirros: 2
- Cráneo: sin sonrojo; mandíbula del mismo hueso unida al cráneo y dientes tallados (líneas suaves), no pegados
- Esbirro: cabeza más pequeña (r 7.6); dientes con borde redondeado (festón)
- Lag al terminar oleada corregido: cuerpos se dibujan en vivo (antes se reconstruía el mapa). El esqueleto conserva la pose del soldado caído. Barra HÉROES del HUD eliminada: mini barra sobre cada soldado
- Cráneo: sin mandíbula inferior, solo cabeza redonda con dientes. Tirón al inicio de oleada: medido, no reproducible (ni actualizar ni dibujar); sin cambios
- Esqueleto/esbirro: mini barra de vida sobre cada soldado; cuerpos en vivo; pose de caída conservada
- Lancero desde oleada 2 (más rango, lento, 85 vida, 19 daño). 10% de dejar cuerpo (máx 2/oleada) y 10% de soltar poción (cura 50%). Esbirros: 1 sigue + 2 por sala, panel EQ, patrullan y persisten entre oleadas.
- Lancero deja cuerpo y esqueleto con lanza (túnica verde, penacho dorado); esbirro lancero: 56 vida, 11 daño, alcance 48, más lento.
- Ladrones: sin esbirros vivos (fuera de Conquista) los héroes roban ~5% del oro (mín 30) y 35% de 1 gema, escapan por la entrada (pierdes lo robado) o lo devuelven al morir; si defiendes (<380 px del oro) 1 ataca y otro roba, rol fijo. Héroe Escudero (170 vida, 9 daño, escudo redondo y daga, se planta frente a su arquero), con esbirro/cuerpo/esqueleto propios (preso: vida x1.2 a esbirros). Oleadas hasta 4 héroes; tipo al azar con igual probabilidad (lancero 2, arquero 4, escudero 5).
- Eventos (eventos.js, EV.lista): EMBOSCADA 20% desde oleada 2, solo con >1 sala; tras terminar una oleada espera 2 s y ES la oleada (2 soldados por sala salvo la de entrada, llegan escalonados); aviso fijo 'Quedan N'.

## Habilidades
- Lanzallamas (L): mantener botón FUEGO, apunta donde dejaste el joystick, leve empuje.
- Aleteo (A): botón azul / tecla E, recarga 2.6 s; 2 batidas de alas con ráfaga en cono (daño 13+9, empuje, aturde .45 s).
- Aleteo mejorado: alas grandes, 2 batidas, viento curvo + polvo (hecho)
- Aleteo: viento irregular (sin curvas perfectas). Exclusivo: si estrella al héroe contra un muro +14 daño y aturde .9 s (C.aleteo). Fuego = daño continuo; Aleteo = control + choque
- Aleteo empuje 560/440. Sin chispas de golpe (solecito quitado). Fuego: parpadeo del soldado espaciado (.4 s) para evitar lag
- Esbirros: botón ESBIRROS (tecla Q) cicla Sígueme / Sala 1..n (desde la del dragón); van a vigilar esa sala y atacan ahí
- Cañón de fuego (K, R): mantener = cargar, soltar = disparar; daño x3.5/s cargado (máx x6.5 a 1.86 s), recarga 1.5 s por x1, área 80 (+35%). Pulsaciones con bolita en la boca. Sonido: zumbido grave + latidos.
- Dash: hacia donde miras, más rápido, 16 de daño con empuje, efectos de residuales/líneas/onda y sonido más potente.
- Dash simplificado: sin humo, sin brillos ni segunda onda ni mancha; quedan residuales, líneas y una onda.
- Botones de acción: fuego, dash, garras, bola de fuego y aliento antiguo (los bloqueados no se muestran). Desbloqueo por oleada: dash 3, dash x2/aleteo 5, garras 7, bola 10, mordida 12, aliento 15.
- Dash con 2 cargas: la 2ª es un dash corto que dispara el aleteo. Mordida = remate automático de las garras (enemigo a ≤125 px, cooldown 10 s, bloqueada 8 s al empezar batalla) y da -90% de daño recibido mientras dura.

## Tienda y decoración
- Botón TIENDA / tecla T. 8 objetos. COMPRAR → fantasma, tocar/arrastrar y ✔ COLOCAR. Quitar último devuelve 50 %.
- Colocación libre con fantasma; solo en la sala visible del dragón (mover al dragón para otra sala)
- Pestaña PARED: estandarte, antorcha con luz, escudo, cadenas y 4 ventanas nocturnas (luna, tormenta, estrellas, bosque); margen 66 px junto a la puerta. Mochila (I) guarda/coloca objetos.
- Almas: ritual sigue sumando sin conexión (tope 24 h). Velocidad de almas sin límite (+5%/nivel, oro 250·1.15^n, almas 2+1.2n). ALMACÉN: sacrificar esqueleto = almas igual a su nivel (doble toque; top 5 o equipado pregunta 2 veces y dice dónde), candado para bloquear. Botón ESQUELETO movido arriba (y 84).
- Mascotas (mascota.js): Perro esqueleto, 8 gemas rojas, panel MASCOTAS (botón huella). Recoge cadáveres-esqueleto al almacén (15 s), enemigos lo ignoran, x1.5 vida a aliados de su sala, combo mordida/mordida/zarpazo y salto con daño en área; stats y récords en el panel; prioridad RECOGER/DEFENDER (termina lo que empezó).

## Ideas pendientes
- Gastar oro en mejoras del dragón, trampas por sala (sugerencias de Claude, no del usuario).
- Bitácora lista: decir 'guardar' para añadir resumen
- Bitácora ahora es la skill 'bitacora' (.claude/skills), sobrevive a /clear
- Tirón al inicio de oleada: no reproducible en medición (ni actualizar ni dibujar); pendiente saber en qué teléfono ocurre. Posible contador de ms en pantalla
- (Claude, sin aprobar) Trampas de piso, héroes arquero/curandero/mago/jefe, árbol de mejoras del dragón, tipos de esqueleto, eventos de oleada, robo de tesoro, salas especiales.
- (Claude, sin pedir) Esbirro Escudero que bloquee; más mascotas/habilidades en MA.lista; ajustar valores de C.pet y probabilidad de emboscada.
- (Usuario) Eventos de oleada: próximamente, ya figura como área en el menú.

## Herramientas
- Skill mapa: al decir "menú" se muestra en la respuesta una lista de 9 ÁREAS de trabajo (areas.txt); partes técnicas (audio, ui, config) ocultas, visibles con mapa.py -t. Nueva área = una línea en areas.txt.
- Rendimiento: HUD superior en lienzo a 10 Hz, cuerpo de botones en caché (IN.base) y sprites de héroes en caché por pose (D.heroe). Dibujo de héroes ~10x más barato.
