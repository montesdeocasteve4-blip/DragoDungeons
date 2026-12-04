---
name: cambio
description: Aplica el flujo breve de trabajo para cambios de jugabilidad, controles, equilibrio o aspecto visual en DragoDungeons. Usar al implementar, corregir o ajustar esas partes.
---

# Flujo de cambio de juego

No pidas al usuario que repita una plantilla: toma el pedido como objetivo y respeta sus límites explícitos.

1. Aísla la función afectada con búsqueda y lee solo el módulo y la sección pertinente de la bitácora. Para dibujo, lee `ESTILO.md`.
2. Antes de editar, identifica mentalmente el comportamiento actual y qué debe cambiar. Si una ambigüedad importante puede cambiar el resultado, pregunta; si no, elige la opción mínima.
3. Cambia solo lo necesario. Conserva mecánicas, arte y decisiones aprobadas que no formen parte del pedido. No añadas ideas propias como si fueran requisitos.
4. Ejecuta `python3 build.py`. Comprueba que acaba bien y que el HTML generado no conserva los marcadores `/*CSS*/` o `/*JS*/`.
5. En cambios de jugabilidad o visuales, prueba la interacción en pantalla si el entorno lo permite. Si no puedes, dilo; compilar no equivale a probar el juego.
6. Actualiza `PROGRESO.md` solo si queda una función terminada o decisión aprobada que deba conservarse. Para detalles técnicos, usa la skill `bitacora` solo cuando el usuario diga `guardar`.
7. No publiques el Artifact, ni hagas commit/push, salvo que el usuario lo pida o la entrega lo requiera explícitamente.
8. Responde breve: qué cambió, qué verificaste y cualquier limitación. No repitas el plan ni el contexto del proyecto.
