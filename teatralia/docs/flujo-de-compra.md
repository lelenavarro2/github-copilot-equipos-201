# Flujo de compra

Reglas y prompt reutilizable: [guía de diagramas Mermaid](./guia-diagramas-mermaid.md).

```mermaid
sequenceDiagram
    autonumber
    participant T as Tienda
    participant A as API
    participant PG as PostgreSQL
    participant P as Pasarela
    participant R as Redis
    participant N as Notifier
    participant E as Proveedor de correo

    T->>A: POST /api/public/orders — publicRoutes (public.ts:74,80)
    A->>PG: createOrder: INSERT del pedido y sus entradas (service.ts:30,92,101)
    PG-->>A: Pedido creado pending y entradas pending, commit de la transacción (service.ts:36,108, 001_init.sql:58,78)
    A-->>T: 201 con id y estado pending (public.ts:87)

    T->>A: POST /api/public/orders/:id/pay — publicRoutes (public.ts:90,92)
    A->>PG: payOrder consulta pedido y verifica estado pending (service.ts:112,113,119)
    PG-->>A: total del pedido
    A->>P: charge(total_cents, card, orderId) (service.ts:121, payments-client.ts:10)
    P-->>A: Resultado del cobro: approved o declined

    alt Pago aprobado
        A->>PG: Transacción: pedido paid y entradas valid, genera QR (service.ts:131-141)
        PG-->>A: Cambios confirmados
        A->>R: enqueueEmail(order-confirmed, orderId) (service.ts:145, queue.ts:19-25)
        R-->>A: Trabajo añadido a la cola emails
        A-->>T: Pedido paid (service.ts:146)
        N->>R: Worker consume el trabajo y llama handle (index.ts:9-14, jobs.ts:82-85)
        N->>PG: sendOrderConfirmed carga pedido paid y entradas valid (jobs.ts:27,39)
        PG-->>N: Datos del pedido y entradas
        N->>E: Envía correo con las entradas y QR adjuntos (jobs.ts:63-64, SMTP: smtp.ts:14-16)
        E-->>N: Resultado del envío
        N->>PG: Registra el correo enviado (jobs.ts:20-25,65)
    else Pago rechazado
        A->>PG: Transacción: pedido failed y entradas void (service.ts:124-126)
        PG-->>A: Pedido failed y entradas void, liberan el cupo (service.ts:124-126)
        A-->>T: HTTP 402 pago rechazado, no se encola el correo (service.ts:127,145)
    end
```