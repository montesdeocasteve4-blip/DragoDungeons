# DragoDungeons (juego nuevo)

## Ideas del usuario
- Juego de teléfono, en vertical.
- Soy un dragón y defiendo mi propia mazmorra.
- Del juego anterior solo se conserva la skin del dragón y la defensa de la mazmorra; pelea y demás son nuevos.
- Por ahora pelea solo el dragón, con habilidades propias.
- El resto de ideas las explicará el usuario después.

## Reglas
- Una tarea a la vez. Responder breve y en español.
- No leer archivos innecesarios.
- Leer ESTILO.md antes de dibujar. No cambiar el estilo sin permiso.
- Reutilizar piezas aprobadas (dibujo.js) en mapas nuevos.
- Actualizar PROGRESO.md al terminar cada tarea.
- Separar sugerencias de Claude de las ideas del usuario (ver PROGRESO.md).
- Único subagente permitido: `ayudante` (uno a la vez, solo si ahorra trabajo; no dibuja).
- Referencias originales en referencias/ (no recrearlas).

## Bitácora
- Skill `bitacora` (.claude/skills/bitacora): cuando el usuario diga "guardar", úsala. BITACORA.md por partes; leer solo la parte pedida.

## Estructura
- src/js/: dungeon (modo Dungeon, gemas rojas, paneles DM/GE), audio (música y efectos sintetizados), config, dibujo, dragon, controles, habilidades, heroe, tienda, juego (un tema por archivo).
- Habilidades en habilidades.js: lanzallamas (L), aleteo (A) y cañón de fuego (K). Paneles en paneles.js (esqueletos EQ, mochila MO).
- src/js/dragon.js: dragón copiado de Dragoncito (artifact del usuario). No redibujar. Solo se copió el dragón y el lanzallamas.
- Soldado (héroe) copiado de "Soldado Raso" en dibujo.js (drawSoldier). No redibujar.
- src/css/estilo.css, src/index.html (plantilla).
- `python3 build.py` une todo en dist/index.html (un solo HTML).

## Dungeon y gemas
- Modo Dungeon (dungeon.js): infinito, empieza de cero, juegas como esbirro x1.5; no toca el progreso real. Gemas rojas en C.gem ('dd_gem', no se reinician): orbe de daño (1 gema, x1.5 ambos mapas) y orbe de la vida (20 gemas, 0.5%/s ambos mapas).

## Artifact (usar siempre el mismo)
- URL: https://claude.ai/artifact/Lvd4oMo6GeSQhkF6K39PAJ (slug a15a47cf-4cd2-423f-a106-ae3cbceed513)
- Actualizar sobre esa URL (edit/publish con su slug); nunca crear otro.
- Publicar una sola vez por tarea, ya probado. Si no se puede actualizar, avisar antes de crear uno nuevo.
