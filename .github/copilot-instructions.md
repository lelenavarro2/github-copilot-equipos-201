# Teatralia: instrucciones para Copilot

- Importes: enteros en céntimos (`price_cents`, `total_cents`). Nunca euros con decimales.
- SQL siempre parametrizado (`$1`, `$2`…). Nunca valores concatenados en el SQL.
- Backoffice: el promotor sale de `adminOf(req)` y toda consulta filtra por su `tenant_id`.
- Errores de la API: `throw new HttpError(status, 'mensaje')`, mensajes en español y en minúscula.
