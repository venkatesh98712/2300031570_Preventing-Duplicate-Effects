# Testing Strategy & Research Verification

## 1. Duplicate Request Protection Test
- **Tool**: `/admin/reliability`
- **Method**: Sends 100 concurrent HTTP requests with identical `Idempotency-Key` header.
- **Expected Outcome**:
  - Requests sent: 100
  - Orders created: 1
  - Payments created: 1
  - Inventory reservations: 1
  - Notifications sent: 1
  - Shipments created: 1
  - Duplicate side effects prevented: 99

## 2. Container Failure Injection Test
- **Tool**: `/admin/failure-injection`
- **Method**: Injects simulated HTTP 500 / container crash into Payment Service.
- **Expected Outcome**:
  - Attempt 1 fails.
  - Argo detects container failure and triggers automatic retry.
  - Attempt 2 executes with identical Idempotency Key -> Idempotency check passes -> Deduplicated response returned.
  - Final Workflow Status: COMPLETED.
