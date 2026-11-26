import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const AuditLogs = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-black text-slate-900">Side-Effect Audit Logs</h1>
        <p className="text-xs text-slate-500">Live feed of intercepted duplicate API requests</p>
      </div>
      <div className="bg-slate-900 text-emerald-400 p-6 rounded-3xl font-mono text-xs space-y-2">
        <div>[2026-08-17 12:22:04] INTERCEPTED Idempotency-Key: ORDER-USER101-20260817-ABC123 &bull; Action: HTTP_POST /api/orders &bull; Deduplicated: TRUE</div>
        <div>[2026-08-17 12:22:05] INTERCEPTED Idempotency-Key: ORDER-USER101-20260817-ABC123 &bull; Action: HTTP_POST /api/orders &bull; Deduplicated: TRUE</div>
      </div>
    </div>
  );
};
