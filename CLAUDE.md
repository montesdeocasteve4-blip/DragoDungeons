# DragoDungeons

## Contexto mínimo
- Juego vertical: el dragón defiende su mazmorra.
- Antes de dibujar, leer solo `ESTILO.md`.
- Trabajar una tarea a la vez y responder breve en español.
- No leer archivos completos sin necesidad; usar búsqueda por nombre o sección.
- Reutilizar `src/js/dragon.js`, `drawSoldier` y piezas aprobadas; no redibujarlas.
- No recrear personajes ni arte de `referencias/`.

## Archivos importantes
- `src/js/`: código por temas; `build.py` define el orden de unión.
- `src/css/estilo.css`: estilos.
- `src/index.html`: plantilla del único HTML.
- `ESTILO.md`: reglas visuales.
- `BITACORA.md`: detalles técnicos por secciones; leer solo la sección necesaria.
- `PROGRESO.md`: historial resumido de lo ya entregado.

## Revisión y ejecución
- Compilar: `python3 build.py`
- Resultado generado: `dist/index.html`
- Después de cambios visuales, comprobar primero que el build termina y que no aparecieron marcadores `/*CSS*/` o `/*JS*/`.
- No actualizar ni publicar el Artifact salvo petición explícita.

## Progreso y bitácora
- `PROGRESO.md`: resumen estable de funciones terminadas y decisiones aprobadas.
- `BITACORA.md`: detalles de implementación por partes.
- Al finalizar una tarea aprobada: actualizar solo `PROGRESO.md` si cambia el estado del proyecto.
- Si el usuario dice `guardar`, usar `.claude/skills/bitacora/SKILL.md`.
- No duplicar en ambos archivos el mismo resumen.

## Commits
- Hacer commit solo si el usuario lo pide o si una tarea de guardar/entrega lo requiere.
- Una tarea = un commit, con mensaje corto.
- No publicar el Artifact automáticamente.

## Artifact
- URL fija: https://claude.ai/artifact/Lvd4oMo6GeSQhkF6K39PAJ
- Slug: `a15a47cf-4cd2-423f-a106-ae3cbceed513`
- Usar solo esa ubicación si el usuario pide publicar.
