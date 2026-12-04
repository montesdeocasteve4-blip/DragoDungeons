# ESTILO
Fuentes: referencias/ref-01-sala-dragon.jpg (héroe, primera vista), ref-02-dragon_fuego.mp4 y ref-03-dragon_caminando.mp4 (dragón, mazmorra, fuego).
Colores muestreados de las referencias.

## General
- Vector plano cartoon, formas redondeadas, sin contornos negros gruesos.
- Cámara: cenital con leve 3/4, sigue al dragón. Escala: 0.5 px de juego por px de los videos (loseta 48 px).

## Dragón (NO redibujar)
- Fotogramas ORIGINALES recortados de los videos: src/img/dragon_quieto|camina|aliento.png (herramientas/extraer_sprites.py).
- quieto (con parpadeo), camina (aleteo, 10 fps), aliento (ojos cerrados al lanzar fuego). Mira a la derecha; se voltea en espejo.
- Aro bajo las patas: borde #5f976e, interior oscuro semitransparente.

## Mazmorra (videos)
- Piso: losetas cuadradas #544d59 / #4f4854, juntas #3f3844 (~3 px).
- Muros: ladrillo oscuro #30283b / #362d42, mortero #221c2a. Abajo: degradado de sombra #191424.

## Fuego (video)
- Bolas superpuestas: centro blanco, crema #fff3c8, amarillo #ffc46a, naranja #fc825c, borde #d06353.
- Luz cálida en el piso alrededor. Final: explosión naranja-roja y humo oscuro #2d2634.

## Héroe (ref-01)
- Chibi en bloques: pelo castaño grande, cara piel, cuello mostaza, túnica morada redondeada, manos y zapatos blancos, piernas oscuras.
- Proporción: misma altura que el dragón, ~1/3 de su ancho.

## PENDIENTE
- Interfaz/botones, otros enemigos, objetos del mapa, iluminación general, animación del héroe más allá del paso.
