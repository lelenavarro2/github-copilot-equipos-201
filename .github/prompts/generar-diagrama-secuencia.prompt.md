---
description: Genera un diagrama Mermaid de secuencia verificable a partir del código
agent: ask
argument-hint: flujo=... participantes=... archivos=...
---
Genera un diagrama Mermaid `sequenceDiagram` del flujo `${input:flujo:flujo que quieres explicar}`.

Participantes: `${input:participantes:participantes del flujo}`.
Archivos de partida: `${input:archivos:rutas de archivos relevantes}`.

Usa `#codebase` y sigue las llamadas entre los archivos indicados. Si hace falta, localiza las implementaciones
llamadas por esos archivos. Basa cada mensaje y cada estado en el código real.

Reglas:
- Incluye la función responsable y la referencia exacta `archivo:línea` en cada mensaje relevante.
- Muestra los estados importantes de las entidades y las ramas de error. Distingue los pasos síncronos de los trabajos
  asíncronos y no atribuyas a un componente acciones que realiza otro.
- No inventes pasos, estados, respuestas ni referencias. Si algo no se puede confirmar, indícalo brevemente fuera del
  diagrama.
- En Teatralia, expresa los importes como enteros en céntimos (`*_cents`), nunca como euros decimales.
- No uses punto y coma en ninguna etiqueta del diagrama: Mermaid lo interpreta como separador. Usa comas o reformula.
- Prefiere expresar cambios de estado en las flechas en vez de notas largas. Cierra correctamente cada bloque
  `alt`/`else`/`end`.

Devuelve el diagrama dentro de un bloque Markdown `mermaid`. Comprueba las referencias y valida la sintaxis con el
parser o renderizador de destino. Si no está disponible, no afirmes que la validaste: revisa manualmente la estructura
y confirma que las etiquetas no contienen punto y coma.
