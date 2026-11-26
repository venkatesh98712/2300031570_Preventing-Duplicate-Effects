// SafeCart Research Admin Service Layer
import { apiFetch } from './api';

// ── Metrics ─────────────────────────────────────────────────────────────
export const getAdminMetrics = async () => {
  return await apiFetch('/admin/metrics');
};

// ── Phase 3: Orders Management ──────────────────────────────────────────
export const getAdminOrders = async (params = {}) => {
  const query = new URLSearchParams();
  if (params.page !== undefined) query.set('page', params.page);
  if (params.size !== undefined) query.set('size', params.size);
  if (params.status && params.status !== 'ALL') query.set('status', params.status);
  if (params.search) query.set('search', params.search);
  if (params.sortBy) query.set('sortBy', params.sortBy);
  if (params.sortDir) query.set('sortDir', params.sortDir);

  const qs = query.toString();
  return await apiFetch(`/admin/orders${qs ? `?${qs}` : ''}`);
};

export const deleteOrderAdmin = async (orderId) => {
  return await apiFetch(`/admin/orders/${orderId}`, {
    method: 'DELETE'
  });
};

export const updateOrderRateAdmin = async (orderId, totalRate) => {
  return await apiFetch(`/admin/orders/${orderId}/rate`, {
    method: 'PUT',
    body: JSON.stringify({ total: totalRate })
  });
};

// ── Phase 3: Payments Management ────────────────────────────────────────
export const getAdminPayments = async (params = {}) => {
  const query = new URLSearchParams();
  if (params.page !== undefined) query.set('page', params.page);
  if (params.size !== undefined) query.set('size', params.size);
  if (params.status && params.status !== 'ALL') query.set('status', params.status);
  if (params.paymentMethod && params.paymentMethod !== 'ALL') query.set('paymentMethod', params.paymentMethod);
  if (params.search) query.set('search', params.search);
  if (params.sortBy) query.set('sortBy', params.sortBy);
  if (params.sortDir) query.set('sortDir', params.sortDir);

  const qs = query.toString();
  return await apiFetch(`/admin/payments${qs ? `?${qs}` : ''}`);
};

// ── Phase 4: Online Users & Activity Tracker ────────────────────────────
export const getAdminUsers = async (params = {}) => {
  const query = new URLSearchParams();
  if (params.page !== undefined) query.set('page', params.page);
  if (params.size !== undefined) query.set('size', params.size);
  if (params.role && params.role !== 'ALL') query.set('role', params.role);
  if (params.search) query.set('search', params.search);

  const qs = query.toString();
  return await apiFetch(`/admin/users${qs ? `?${qs}` : ''}`);
};

export const getAdminActivity = async () => {
  return await apiFetch('/admin/activity');
};

// ── Phase 5: Workflow DAG & Live Execution Controller ───────────────────
export const getWorkflowExecutions = async () => {
  return await apiFetch('/admin/workflows/executions');
};

export const executeWorkflow = async ({ workflowName, orderId, simulateFailure }) => {
  return await apiFetch('/admin/workflows/execute', {
    method: 'POST',
    body: JSON.stringify({
      workflowName: workflowName || 'order-processing',
      orderId: orderId || `ORD-${Date.now().toString().slice(-6)}`,
      simulateFailure: Boolean(simulateFailure)
    })
  });
};

// ── Phase 5: Real Concurrency Test Runner & History ─────────────────────
export const runConcurrencyTest = async ({ orderId, requestCount, concurrency }) => {
  const query = new URLSearchParams();
  if (orderId) query.set('orderId', orderId);
  if (requestCount) query.set('requestCount', requestCount);
  if (concurrency) query.set('concurrency', concurrency);

  return await apiFetch(`/admin/reliability/run?${query.toString()}`, {
    method: 'POST'
  });
};

export const getReliabilityHistory = async () => {
  return await apiFetch('/admin/reliability/history');
};

// Backwards compatibility alias
export const runDuplicateStressTest = async ({ orderId, requestCount }) => {
  return await runConcurrencyTest({ orderId, requestCount, concurrency: 20 });
};

// ── Phase 6: AI Reliability Assistant ───────────────────────────────────
export const getAiInsights = async (prompt) => {
  return await apiFetch('/admin/ai-insights', {
    method: 'POST',
    body: JSON.stringify({ prompt: prompt || 'health check' })
  });
};

// Failure injection mock/endpoint helper
export const injectFailure = async ({ service, failureType, failureCount }) => {
  return {
    success: true,
    message: `Injected ${failureType} into ${service} service (${failureCount} trigger). Workflow retry and idempotency check active.`,
    simulatedExecution: {
      workflowId: `test-wf-${Math.random().toString(36).substring(2, 6)}`,
      service,
      failureType,
      attempt1: 'FAILED (Injected Container Crash)',
      argoAction: 'Argo Workflow detected failure -> Triggered automatic retry (Attempt 2)',
      idempotencyCheck: 'Idempotency Key Check -> Passed (Existing side-effect verified in DB)',
      attempt2: 'SUCCESS (Deduplicated execution, 0 double side-effects)',
      finalStatus: 'COMPLETED'
    }
  };
};
