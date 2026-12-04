# DragoDungeons

## Contexto mínimo
- Juego vertical: el dragón defiende su mazmorra.
- Antes de dibujar, leer solo `ESTILO.md`.
- Trabajar una tarea a la vez y responder breve en español.
- No leer archivos completos sin necesidad; buscar el símbolo o la sección pertinente.
- Reutilizar `src/js/dragon.js`, `drawSoldier` y piezas aprobadas; no redibujarlas.
- No recrear personajes ni arte de `referencias/`.

## Forma de trabajar predeterminada
- El usuario no necesita escribir una plantilla: deduce del pedido el objetivo y los límites explícitos. Si falta un detalle no esencial, elige la solución mínima y segura; pregunta solo si la ambigüedad puede cambiar el diseño o descarrilar el resultado.
- Haz el cambio mínimo que resuelva la petición. No agregues funciones, refactorizaciones ni cambios visuales no pedidos.
- Comprueba el resultado según el tipo de cambio: sigue las reglas de `cambio` para jugabilidad/arte; en otros cambios ejecuta la verificación pertinente.
- Al terminar, resume brevemente archivos cambiados y comprobaciones realizadas; distingue claramente lo comprobado de lo que no se pudo probar.

## Archivos
- `src/js/`: código por temas; `build.py` define el orden de unión.
- `src/css/estilo.css`: estilos; `src/index.html`: plantilla.
- `ESTILO.md`: reglas visuales.
- `BITACORA.md`: detalles técnicos por secciones; leer solo la sección necesaria con `.claude/skills/bitacora/bitacora.py`.
- `PROGRESO.md`: resumen estable de funciones terminadas y decisiones aprobadas, no registro de cada cambio.

## Build y verificación
- Compilar: `python3 build.py`; genera `dist/index.html`.
- No editar `dist/index.html` a mano.
- No afirmar que se probó en pantalla si no se ejecutó realmente.

## Progreso, bitácora y cambios externos
- Actualizar `PROGRESO.md` solo cuando cambie el estado estable del proyecto; no duplicar detalles de `BITACORA.md`.
- Si el usuario dice `guardar`, usar `.claude/skills/bitacora/SKILL.md`.
- Hacer commit/push solo si el usuario lo pide o la tarea de guardar/entrega lo requiere.
- No publicar el Artifact salvo petición explícita.

## Artifact
- URL fija: https://claude.ai/artifact/Lvd4oMo6GeSQhkF6K39PAJ
- Slug: `a15a47cf-4cd2-423f-a106-ae3cbceed513`
- Usar solo esa ubicación si el usuario pide publicar.
