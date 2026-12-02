# Guía para diagramas Mermaid

Prompt compartido del equipo: [generar-diagrama-secuencia.prompt.md](../../.github/prompts/generar-diagrama-secuencia.prompt.md).

## Regla de generación

- Usa bloques Markdown `mermaid` con el tipo de diagrama adecuado, por ejemplo `sequenceDiagram`.
- En diagramas de secuencia, no escribas punto y coma (`;`) en las etiquetas de mensajes: Mermaid lo interpreta como separador de instrucciones y puede provocar un error de parseo. Separa ideas y referencias con comas o frases.
- Mantén los identificadores de participantes simples y usa `alt`/`else`/`end` para representar ramas.
- Basa cada mensaje, estado y rama en el código existente. Incluye función y referencia `archivo:línea` en cada mensaje relevante; no inventes pasos ni resultados.
- Antes de entregar el diagrama, valida su sintaxis con el mismo renderizador o parser que lo mostrará. Si no está disponible, indícalo y revisa manualmente que los bloques estén equilibrados y que las etiquetas no contengan `;`.

## Prompt reutilizable

````text
Inspecciona los archivos y el flujo real del código antes de dibujar. Genera un diagrama Mermaid de tipo sequenceDiagram que describa [flujo y límites del flujo].

Incluye estos participantes: [participantes]. Para cada mensaje, indica la función responsable y su referencia exacta archivo:línea. Incluye los estados relevantes de las entidades y las ramas de error, sin asumir comportamientos que no aparezcan en el código.

Reglas:
- Devuelve un bloque ```mermaid completo y válido.
- No uses punto y coma (;) en ninguna etiqueta del diagrama; Mermaid puede interpretarlo como separador de instrucciones. Usa comas o reescribe la frase.
- Usa identificadores sencillos para participantes y cierra correctamente cada bloque alt/else/end.
- Comprueba cada referencia de línea contra los archivos actuales.
- Valida el diagrama con el parser/renderizador de destino. Si no puedes ejecutar esa validación, dilo explícitamente y realiza una comprobación sintáctica manual.
````
