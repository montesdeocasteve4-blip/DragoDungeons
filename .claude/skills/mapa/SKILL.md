---
name: mapa
description: Menú de las partes independientes del juego (paneles, habilidades, conquista, tienda, ritual, etc.). Usar cuando el usuario diga "menú" (mostrarlo completo en la respuesta) y SIEMPRE antes de tocar código del juego, para leer solo la parte necesaria en vez de archivos enteros.
---
# Mapa (menú del código)

Cuando el usuario diga "menú": correr `mapa.py` y PEGAR su salida en la respuesta (el usuario no ve la salida de herramientas ni de hooks). Nunca decir "está arriba". El menú muestra solo ÁREAS DE TRABAJO (areas.txt); las partes técnicas (audio, ui, config...) están ocultas: verlas con `mapa.py -t`. Nueva área = una línea en areas.txt.

Regla: nunca abrir un .js entero. Primero el menú, luego solo la parte pedida.

## Comandos (desde la raíz)
- Menú de áreas: `python3 .claude/skills/mapa/mapa.py` · detalle técnico: `-t` · una área: `mapa.py Esbirros` (o su número)
- Leer una parte: `python3 .claude/skills/mapa/mapa.py ritual`
- Buscar un texto (da archivo:línea): `python3 .claude/skills/mapa/mapa.py -b "C.gem"`
- Revisar el menú (partes rotas / archivos sin parte): `python3 .claude/skills/mapa/mapa.py -c`

## Flujo
1. Menú → elegir la parte. Si la tarea toca varias, leer solo esas.
2. Editar con Edit sobre ese tramo (usar texto único de lo leído).
3. Si la tarea crea un panel, archivo o sección nueva: añadir UNA línea en `mapa.txt` (formato en su cabecera; inicio/fin son regex, así no se desfasa con los números de línea).
4. Al terminar una tarea, correr `-c` si se añadieron o renombraron cosas.

## Espacio para futuro
`mapa.txt` tiene secciones `## ...`; crear una nueva (p. ej. "Enemigos", "Mapas nuevos") y añadir líneas debajo.
