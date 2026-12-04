# ESTILO
Fuentes: ref-01 (vista de cámara), ref-02/03 (videos, cámara y fuego), ref-04 (mazmorra), código de Dragoncito (dragón).
Colores muestreados de las referencias.

## General
- Vector plano cartoon, formas redondeadas, sin contornos negros gruesos.
- Cámara: cenital con leve 3/4, sigue al dragón. Escala: 0.5 px de juego por px de los videos (loseta 48 px).

## Dragón (NO redibujar)
- Código copiado tal cual de Dragoncito (artifact del usuario): src/js/dragon.js. Vectorial, nítido a cualquier tamaño.
- Escala en el juego: C.dragon.k (config.js). Aro verde brillante y sombra incluidos; mira a la derecha y se voltea.
- Colores: verde #4fbf5a, borde #2f8a3f, panza #f5d48a, púas #e8573c, cuernos #f1e6c8, alas #3ea34c/#5fd06a.

## Mazmorra (inspirada en ref-04, sin goblin) — src/js/dibujo.js
- Estilo del dragón: formas redondeadas, contorno oscuro #1c2019, sombreado suave. Cámara cenital 3/4.
- Piedra (D.piedra): verde-gris (hsl 95-120, sat 7-13%), degradado luz arriba-izq / sombra abajo-der, bisel claro arriba, sombra abajo, motas, grietas y musgo ocasional. Juntas #161a14.
- Pared superior: remate de piedras claras, cara más oscura con degradado, musgo colgante, puerta en arco con dovelas, 2 estandartes rojos con emblema dorado del dragón, 2 antorchas.
- Muros laterales/inferior: remates de piedra vistos desde arriba; sombra interior fuerte (profundidad).
- Objetos: barriles (duelas, aros con brillo), cajas con aspa, calavera y huesos, charco con reflejo, espada, escombros, monedas sueltas, telarañas.
- Tesoro ABAJO: tarima de 2 escalones (losa clara + cara oscura) con montaña de oro, cofre abierto, gemas y lingotes; 2 braseros a los lados. El dragón empieza encima.
- Vivo (D.vivos): llamas que titilan, luz cálida "lighter", polvo flotando. Viñeta oscura.

## Héroe = Soldado Raso (NO redibujar)
- Se añadieron solo contornos oscuros suaves, brillo en yelmo/túnica y mejilla (marcados con (+) en drawSoldier), al estilo del dragón.
- Código copiado tal cual de "Soldado Raso" (artifact del usuario, del juego anterior): drawSoldier en src/js/dibujo.js.
- Túnica azul #2f5fb3, cinturón dorado, escudo gris con cruz roja, yelmo gris con penacho rojo #e8364f, espada con guarda dorada.
- Animación de ataque original: alzar 0.25 s, tajo 0.12 s (estela blanca), recuperar 0.5 s. Único ataque: tajo básico que daña al caer el tajo si el dragón está al frente y a alcance. Escala C.heroe.k = 1.7.

## Fuego
- Solo el lanzallamas de Dragoncito (habilidades.js), apunta hacia donde se soltó el joystick y empuja levemente al héroe: partículas "lighter" blanco → amarillo → naranja → rojo. Chispa de impacto con humo.

## PENDIENTE
- Interfaz/botones, otros enemigos, objetos del mapa, iluminación general, animación del héroe más allá del paso.
