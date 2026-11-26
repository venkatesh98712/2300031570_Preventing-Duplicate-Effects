# SafeCart: Container-Native Workflow Execution Preventing Duplicate Side Effects

An enterprise-grade, container-native distributed grocery e-commerce web application and workflow engine engineered to guarantee **exactly-once task side-effect execution** across retries, worker container failures, network partitions, and concurrent duplicate client requests.

---

## 🏗️ Architecture Stack

```
                         SAFE CART WEBSITE
                              │
                              ▼
                    ┌──────────────────┐
                    │ React + Vite UI  │
                    │ Responsive Web   │
                    └────────┬─────────┘
                             │ REST API (Header: Idempotency-Key)
                             ▼
                    ┌──────────────────┐
                    │ Spring Boot API  │
                    │ Authentication   │
                    │ Products & Cart  │
                    │ Orders & Outbox  │
                    └────────┬─────────┘
                             │
               ┌─────────────┼──────────────┐
               ▼             ▼              ▼
          PostgreSQL       Redis       Argo Server
               │                            │
               │                            ▼
               │                  ┌───────────────────┐
               │                  │ Argo Workflow DAG │
               │                  └─────────┬─────────┘
               │                            │
               │              ┌─────────────┼──────────────┐
               │              ▼             ▼              ▼
               │         Inventory       Payment       Notification
               │          Service         Service         Service
               │              │             │              │
               │              └─────────────┼──────────────┘
               │                            ▼
               │                     Shipment Service
               │
               ▼
   Idempotency Records / Outbox Events / Orders / Payments / Inventory / Audit Logs
```

### Component Breakdown

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React.js (Vite) + Tailwind CSS | Modern responsive grocery UI (Desktop 4 cols, Tablet 3 cols, Mobile 2 cols) |
| **Backend** | Java Spring Boot 3 | Modular REST API with Idempotency Middleware & Outbox Publisher |
| **Database** | PostgreSQL 16 | Relational store with strict `UNIQUE` constraints on idempotency keys |
| **Cache & Lock** | Redis 7 | Distributed locking & fast idempotency lookup (`Hash(WorkflowID+TaskID)`) |
| **Orchestration** | Kubernetes + Docker | Minikube deployment manifests & containerized services |
| **Workflow** | Argo Workflows | Kubernetes-native DAG workflow execution engine with retries & compensation |
| **Monitoring** | Prometheus + Grafana | Execution metrics, retry counts & side-effect deduplication rate |

---

## ⚡ Key Features

1. **🛡️ Client-Side & Server-Side Double-Click Prevention**:
   - Checkout generates a deterministic `Idempotency-Key` (e.g., `ORDER-USER101-20260817-ABC123`).
   - Sending 100 rapid duplicate clicks results in **exactly 1 order, 1 payment, 1 inventory reservation, 1 notification, and 1 shipment**.
2. **🔄 Argo Container Fault Tolerance & Automatic Retries**:
   - Payment container failures (500 errors, timeouts, crashes) trigger automatic Argo retries.
   - Idempotency check intercepts retry attempt 2 and returns existing completed side effect without double-charging.
3. **📊 Visual Workflow Monitor & Research Dashboard**:
   - `/admin/workflows`: Real-time DAG step execution monitor.
   - `/admin/failure-injection`: Chaos testing panel to crash target worker containers.
   - `/admin/reliability`: Live multi-threaded duplicate request stress testing runner.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js >= 18.x
- Docker Desktop with Docker Compose
- Java 17+ (or Docker Compose container runtime)

### Running locally with Docker Compose

```bash
# 1. Clone repository & navigate to project
cd "Capstone-Project"

# 2. Spin up containers (PostgreSQL, Redis, Backend, Frontend)
docker-compose up --build -d

# 3. Access Frontend Web App
# Visit: http://localhost:3000
```

---

## 🧪 Final Research Demonstration Flow

1. Open **SafeCart Web Application** at `http://localhost:3000`.
2. Browse products, add **Fresh Royal Gala Apple** & **Farm Fresh Pure Milk** to cart.
3. Proceed to **Checkout**.
4. Rapidly click **PLACE ORDER** 10 times in a fraction of a second.
5. Observe the live UI alert: `10 rapid clicks detected — deduplicated by Idempotency Key!`.
6. Open **Admin Suite** -> `/admin/reliability`.
7. Execute **100 Duplicate Requests Test** -> Verify `99 Duplicate orders prevented`.
8. Open `/admin/workflows` -> Inspect the visual Argo DAG execution tree.
