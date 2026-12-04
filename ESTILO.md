# ESTILO
Fuentes: referencias/ref-01-sala-dragon.jpg (héroe, primera vista), ref-02-dragon_fuego.mp4 y ref-03-dragon_caminando.mp4 (dragón, mazmorra, fuego).
Colores muestreados de las referencias.

## General
- Vector plano cartoon, formas redondeadas, sin contornos negros gruesos.
- Cámara: cenital con leve 3/4, sigue al dragón. Escala: 0.5 px de juego por px de los videos (loseta 48 px).

## Dragón (NO redibujar)
- Código copiado tal cual de Dragoncito (artifact del usuario): src/js/dragon.js. Vectorial, nítido a cualquier tamaño.
- Escala en el juego: C.dragon.k (config.js). Aro verde brillante y sombra incluidos; mira a la derecha y se voltea.
- Colores: verde #4fbf5a, borde #2f8a3f, panza #f5d48a, púas #e8573c, cuernos #f1e6c8, alas #3ea34c/#5fd06a.

## Mazmorra (videos)
- Piso: losetas cuadradas #544d59 / #4f4854, juntas #3f3844 (~3 px).
- Muros: ladrillo oscuro #30283b / #362d42, mortero #221c2a. Abajo: degradado de sombra #191424.

## Fuego
- Lanzallamas de Dragoncito (habilidades.js, objeto L): partículas con mezcla "lighter", blanco → amarillo → naranja → rojo.
- Brasa Rebote (habilidad nueva): bola con centro blanco y bordes naranja-rojo, luz cálida en el piso y explosión con humo.

## Héroe (ref-01)
- Chibi en bloques: pelo castaño grande, cara piel, cuello mostaza, túnica morada redondeada, manos y zapatos blancos, piernas oscuras.
- Proporción: misma altura que el dragón, ~1/3 de su ancho.

## PENDIENTE
- Interfaz/botones, otros enemigos, objetos del mapa, iluminación general, animación del héroe más allá del paso.
