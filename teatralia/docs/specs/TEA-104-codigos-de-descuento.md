# TEA-104 · Códigos de descuento por promotor — especificación

Origen: issue TEA-104. Importes en céntimos; ejemplos con el carrito de PED-2026-0107
(Sala Faro, *Jazz en el Faro*: butacas F-12 y F-13 a 35,50 € y un VIP a 60 €; gastos 0,90 € por entrada).

## Reglas

- R1. Un código pertenece a un promotor y solo vale en sus eventos.
- R2. Un código es de porcentaje (1 a 100) o de importe fijo (céntimos).
- R3. Un código puede limitarse a un evento; sin evento, vale para todos los del promotor.
- R4. Un código tiene fecha de caducidad y número máximo de usos.
- R5. Un pedido lleva como mucho un código.
- R6. El descuento se aplica al subtotal de las entradas, nunca a los gastos de gestión.
- R7. El descuento nunca deja el subtotal por debajo de cero.
- R8. El porcentaje se redondea al céntimo más cercano sobre el subtotal del pedido.
- R9. El código no distingue mayúsculas ni espacios al principio o al final.

## Criterios de aceptación

- CA-01 (R2, R6) **Porcentaje.** Dado el código `NAVIDAD10` (10 %) de Sala Faro, cuando el comprador paga el carrito
  de PED-2026-0107 con ese código, entonces el descuento es 1310 y el total 12060 (13100 − 1310 + 270).
- CA-02 (R2) **Importe fijo.** Dado `FARO5` (500 céntimos), con el mismo carrito, el descuento es 500 y el total 12870.
- CA-03 (R6, R7) **Gastos intactos.** Dado `FARO30` (3000 céntimos) y un pase «De pie» de 1800, el descuento es 1800 y
  el total 90: se pagan los gastos.
- CA-04 (R8) **Redondeo.** Con un 15 % sobre un subtotal de 3650, el descuento es 548.
- CA-05 (R4) **Caducado.** Dado un código caducado, el pedido se rechaza con «el código de descuento ha caducado» y no se crea.
- CA-06 (R4) **Sin usos.** Dado un código con 2 usos máximos ya consumidos, el tercer pedido se rechaza con
  «el código de descuento ya no tiene usos».
- CA-07 (R3) **Otro evento.** Dado un código limitado a EV-FARO-0042, un pedido de EV-FARO-0047 se rechaza.
- CA-08 (R1) **Otro promotor.** El código de Sala Faro en un pedido del Teatro Lumen se rechaza con «código de descuento no válido».
- CA-09 (R5) **Sin acumular.** Un pedido no admite dos códigos.
- CA-10 (R9) **Mayúsculas.** `navidad10` y ` NAVIDAD10 ` aplican el mismo código.
- CA-11 (R1–R4) **Alta en el backoffice.** El promotor crea un código en **Descuentos** y lo ve en la lista con sus usos (0 / N).

## Preguntas abiertas (no implementadas)

- P1. ¿La comisión de plataforma (7,5 %) se calcula sobre el precio con descuento o sin él? Finanzas.
- P2. ¿Cuánto se devuelve de un pedido con descuento? La política de devoluciones no lo dice.
- P3. ¿Un pedido que no llega a pagarse consume un uso del código?