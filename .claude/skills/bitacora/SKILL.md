---
name: bitacora
description: Bitácora de DragoDungeons por partes. Usar cuando el usuario diga "guardar" (guardar un resumen breve de lo hecho), pida leer/editar una parte de la bitácora, o al retomar el proyecto después de /clear.
---
# Bitácora (BITACORA.md, dividida en partes `## `)

Regla: nunca leer el archivo entero. Solo la parte que se necesita.

## Comandos (desde la raíz del proyecto)
- Listar partes: `python3 .claude/skills/bitacora/bitacora.py`
- Leer una parte: `python3 .claude/skills/bitacora/bitacora.py "Habilidades"`
- Agregar una línea a una parte (la crea si no existe): `python3 .claude/skills/bitacora/bitacora.py "Parte" "texto"`
- Reemplazar/editar una parte: leerla con el comando y usar Edit solo sobre ese tramo.

## Cuando el usuario dice "guardar"
1. Resumir en 1–3 líneas lo hecho desde el último guardado (hechos, números y decisiones; sin repetir).
2. Agregar cada línea a la parte que corresponda (Dragón, Mazmorra y salas, Héroes y oleadas, Habilidades, Tienda y decoración, Ideas pendientes; crear parte nueva si hace falta).
3. Separar ideas del usuario de sugerencias de Claude (las de Claude van en "Ideas pendientes", marcadas).
4. Commit y push a la rama de desarrollo. Responder en una línea.

## Al retomar tras /clear
Leer CLAUDE.md y ESTILO.md, listar las partes y leer solo las que la tarea necesite.
