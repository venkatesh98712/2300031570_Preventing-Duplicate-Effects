import React from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { Terminal, ShieldCheck, CheckCircle2, RefreshCcw, FileText, Database, Lock } from 'lucide-react';

export const ExecutionMonitor: React.FC = () => {
  const { activeLogs, auditLogs, totalSideEffectsIntercepted } = useWorkflowStore();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Live Log Streamer (2 columns) */}
      <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col h-[520px]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-indigo-400" />
            <h3 className="font-bold text-sm text-white">Live Execution Terminal Stream</h3>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800">
            STDIO Log Streamer
          </span>
        </div>

        {/* Terminal Window */}
        <div className="flex-1 bg-slate-950 rounded-xl p-4 border border-slate-850 font-mono text-xs text-slate-300 overflow-y-auto space-y-1.5">
          {activeLogs.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-600 text-xs">
              No active execution logs. Click &quot;Execute DAG&quot; or &quot;Simulate Retry&quot; above to launch containers.
            </div>
          ) : (
            activeLogs.map((log, index) => {
              const isIdempotency = log.includes('IDEMPOTENCY') || log.includes('SIDE-EFFECT');
              const isDocker = log.includes('DOCKER');
              const isComplete = log.includes('COMPLETE');
              return (
                <div
                  key={index}
                  className={`leading-relaxed ${
                    isIdempotency
                      ? 'text-emerald-400 font-semibold'
                      : isDocker
                      ? 'text-indigo-300'
                      : isComplete
                      ? 'text-cyan-300 font-bold'
                      : 'text-slate-300'
                  }`}
                >
                  {log}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Idempotency Audit & Checkpoint Table (1 column) */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col h-[520px]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <h3 className="font-bold text-sm text-white">Side-Effect Audit Log</h3>
          </div>
          <span className="text-[11px] text-emerald-400 font-mono font-bold">
            {totalSideEffectsIntercepted} Blocked
          </span>
        </div>

        {/* Audit list */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {auditLogs.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-1.5 hover:border-emerald-500/40 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-400 flex items-center gap-1 text-[11px]">
                  <Lock className="h-3 w-3" /> {item.actionType}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">{item.timestamp}</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">{item.details}</p>
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-850">
                <span className="truncate max-w-[150px]">Key: {item.idempotencyKey}</span>
                <span className="text-indigo-400 font-bold">Saved {item.savedTimeMs}ms</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
