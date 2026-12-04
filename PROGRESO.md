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
## Ideas del usuario (pendientes de explicar)
- Resto del juego, más habilidades, mapas, defensa de mazmorra completa.
## Sugerencias de Claude (no aprobadas)
- Que el héroe intente robar oro del tesoro (defensa real de la mazmorra).
- Habilidad nueva propia del dragón (pendiente de que el usuario la pida/apruebe) en habilidades.js.
