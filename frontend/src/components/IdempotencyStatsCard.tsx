import React from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { ShieldCheck, Clock, CheckCircle2, Zap, ArrowUpRight, Lock } from 'lucide-react';

export const IdempotencyStatsCard: React.FC = () => {
  const { totalSideEffectsIntercepted, timeSavedMs, auditLogs } = useWorkflowStore();

  const secondsSaved = (timeSavedMs / 1000).toFixed(1);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Metric 1 */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 relative overflow-hidden glass-card-hover">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400">Deduplicated Side-Effects</span>
          <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="h-5 w-5 animate-idempotency-hit rounded-full" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-white font-mono">{totalSideEffectsIntercepted}</span>
          <span className="text-xs text-emerald-400 flex items-center font-medium">
            <ArrowUpRight className="h-3 w-3" /> +100% deduplicated
          </span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1">Zero duplicate HTTP/DB mutations</p>
      </div>

      {/* Metric 2 */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 relative overflow-hidden glass-card-hover">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400">Container Latency Saved</span>
          <div className="h-9 w-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Clock className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-white font-mono">{secondsSaved}s</span>
          <span className="text-xs text-indigo-400 font-medium">Instant Cache Restores</span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1">Avoided re-running heavy Docker images</p>
      </div>

      {/* Metric 3 */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 relative overflow-hidden glass-card-hover">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400">Active Idempotency Locks</span>
          <div className="h-9 w-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Lock className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-white font-mono">{auditLogs.length}</span>
          <span className="text-xs text-amber-400 font-medium font-mono">Redis Lock TTL: 3600s</span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1">SHA-256 cryptographic checkpoints</p>
      </div>

      {/* Metric 4 */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 relative overflow-hidden glass-card-hover">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400">Safety Guarantee</span>
          <div className="h-9 w-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Zap className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-2xl font-extrabold text-emerald-400">EXACTLY-ONCE</span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1">At-Least-Once delivery + Deduplication</p>
      </div>
    </div>
  );
};
