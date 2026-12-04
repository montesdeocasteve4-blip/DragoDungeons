---
name: bitacora
description: Mantiene la bitácora técnica de DragoDungeons por partes. Úsala solo al pedir "guardar", consultar una sección o retomar el proyecto.
---

# Bitácora

Primero listar las partes disponibles:

```bash
python3 .claude/skills/bitacora/bitacora.py
```

Leer solo una sección necesaria:

```bash
python3 .claude/skills/bitacora/bitacora.py "Habilidades"
```

Agregar una línea breve a una sección:

```bash
python3 .claude/skills/bitacora/bitacora.py "Parte" "texto"
```

## Guardar
1. Resumir hechos y decisiones en 1–3 líneas; no repetir información existente.
2. Agregar solo los detalles técnicos necesarios a `BITACORA.md`.
3. Actualizar `PROGRESO.md` solo si cambia una función terminada o una decisión aprobada.
4. No leer `BITACORA.md` ni `PROGRESO.md` completos; usar el script por partes.
5. Confirmar por escrito después de guardar.

## Retomar
Leer `CLAUDE.md`, después solo las secciones de `BITACORA.md` necesarias para la tarea actual.
Leer `ESTILO.md` únicamente para trabajo visual.
