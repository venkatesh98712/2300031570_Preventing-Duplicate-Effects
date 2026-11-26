# Architectural Blueprint - SafeCart

## Idempotency Engine Lifecycle

```
       +---------------------------------------------+
       |   Workflow Engine Triggers Task Execution   |
       +---------------------------------------------+
                              |
                              v
       +---------------------------------------------+
       | Generate Idempotency Key:                   |
       | ORDER-USER101-20260817-ABC123               |
       +---------------------------------------------+
                              |
                              v
               /-------------------------------\
              /   Idempotency Lock & Status?    \
             +-----------------------------------+
            /                  |                  \
           /                   |                   \
          v                    v                    v
   [ COMPLETED ]        [ IN_PROGRESS ]       [ NOT_STARTED ]
          |                    |                    |
          v                    v                    v
Return Cached Output  Attach/Wait for Stream   Acquire Lock & Run
 (0 Duplicate Side     (Prevent Duplicate      Container Engine;
    Effects!)            Executions)           Save Checkpoint
```

## Database Unique Constraints Defense Layer
Even if two worker containers run concurrently across Kubernetes nodes, PostgreSQL enforces atomic uniqueness:
- `Orders`: `UNIQUE(idempotency_key)`
- `Payments`: `UNIQUE(idempotency_key)` & `UNIQUE(payment_reference)`
- `Inventory`: `UNIQUE(order_id, product_id)`
- `Notifications`: `UNIQUE(notification_key)`
- `Shipments`: `UNIQUE(shipment_key)`
