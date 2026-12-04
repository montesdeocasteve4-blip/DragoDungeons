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
- BITACORA.md (por partes `## `). Cuando el usuario diga "guardar": resumir breve y añadir a la parte correcta con `python3 bitacora.py "Parte" "texto"`.
- Para leer/editar: `python3 bitacora.py "Parte"` (solo esa parte). No leer el archivo entero.

## Estructura
- src/js/: config, dibujo, dragon, controles, habilidades, heroe, tienda, juego (un tema por archivo).
- Habilidades en habilidades.js: lanzallamas (L) y aleteo (A).
- src/js/dragon.js: dragón copiado de Dragoncito (artifact del usuario). No redibujar. Solo se copió el dragón y el lanzallamas.
- Soldado (héroe) copiado de "Soldado Raso" en dibujo.js (drawSoldier). No redibujar.
- src/css/estilo.css, src/index.html (plantilla).
- `python3 build.py` une todo en dist/index.html (un solo HTML).

## Artifact (usar siempre el mismo)
- URL: https://claude.ai/artifact/Lvd4oMo6GeSQhkF6K39PAJ (slug a15a47cf-4cd2-423f-a106-ae3cbceed513)
- Actualizar sobre esa URL (edit/publish con su slug); nunca crear otro.
- Publicar una sola vez por tarea, ya probado. Si no se puede actualizar, avisar antes de crear uno nuevo.
