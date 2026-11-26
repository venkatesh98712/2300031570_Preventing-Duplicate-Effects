import React from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { WorkflowNode } from '@/types/workflow';
import {
  Play,
  RotateCcw,
  Box,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Terminal,
  Zap,
  ArrowRight,
  Plus,
} from 'lucide-react';

export const WorkflowCanvas: React.FC = () => {
  const {
    selectedWorkflow,
    isExecuting,
    triggerWorkflowExecution,
    resetExecutionState,
    currentUser,
  } = useWorkflowStore();

  if (!selectedWorkflow) {
    return (
      <div className="h-96 glass-panel rounded-2xl flex items-center justify-center text-slate-400 text-sm">
        Select a workflow from the sidebar to view DAG graph.
      </div>
    );
  }

  const getNodeStatusBadge = (node: WorkflowNode) => {
    switch (node.status) {
      case 'RUNNING':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1 animate-pulse">
            <Clock className="h-3 w-3" /> Running Container...
          </span>
        );
      case 'SKIPPED_DUPLICATE':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 flex items-center gap-1 shadow-glow-emerald">
            <ShieldCheck className="h-3 w-3 text-emerald-400 animate-bounce" /> DEDUPLICATED (Cached)
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3 text-indigo-400" /> Finished ({node.executionTimeMs}ms)
          </span>
        );
      case 'IDEMPOTENCY_CHECK':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1 animate-pulse">
            <Zap className="h-3 w-3 text-cyan-400" /> Hash Check...
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-400 border border-slate-700">
            Pending
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Action Control Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-white tracking-tight">{selectedWorkflow.name}</h2>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-indigo-950 text-indigo-300 border border-indigo-800">
              v{selectedWorkflow.version}.0 DAG
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">{selectedWorkflow.description}</p>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={resetExecutionState}
            disabled={isExecuting}
            id="reset-dag-btn"
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4 text-slate-400" /> Reset Canvas
          </button>

          <button
            onClick={() => triggerWorkflowExecution(selectedWorkflow.id, false)}
            disabled={isExecuting || currentUser.role === 'VIEWER'}
            id="execute-fresh-dag-btn"
            className="glass-button px-4 py-2 rounded-xl text-xs font-semibold text-white flex items-center gap-2 shadow-sm disabled:opacity-50"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Execute DAG (First Run)</span>
          </button>

          <button
            onClick={() => triggerWorkflowExecution(selectedWorkflow.id, true)}
            disabled={isExecuting || currentUser.role === 'VIEWER'}
            id="execute-retry-idempotency-btn"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white flex items-center gap-2 shadow-glow-emerald transition-all disabled:opacity-50 border border-emerald-400/30"
          >
            <ShieldCheck className="h-4 w-4 text-emerald-200" />
            <span>Simulate Retry (Test Idempotency)</span>
          </button>
        </div>
      </div>

      {/* DAG Visual Nodes Grid / Sequence Canvas */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-slate-950/90 min-h-[460px] relative overflow-x-auto">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center justify-between">
          <span>Container DAG Dependency Pipeline</span>
          <span className="text-[11px] text-slate-400 font-normal">
            Nodes with <ShieldCheck className="h-3 w-3 text-emerald-400 inline mx-0.5" /> Side-Effect Flag strictly deduplicate on retry
          </span>
        </div>

        {/* Nodes flow list */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 overflow-x-auto pb-4">
          {selectedWorkflow.nodes.map((node, index) => (
            <React.Fragment key={node.id}>
              {/* Node Card */}
              <div
                className={`w-full md:w-64 p-4 rounded-2xl border transition-all relative group shrink-0 ${
                  node.status === 'SKIPPED_DUPLICATE'
                    ? 'bg-emerald-950/30 border-emerald-500/60 shadow-glow-emerald'
                    : node.status === 'RUNNING'
                    ? 'bg-amber-950/20 border-amber-500/60 shadow-lg'
                    : node.status === 'COMPLETED'
                    ? 'bg-slate-900/90 border-indigo-500/40'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                {/* Node Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Box className={`h-4 w-4 ${node.isSideEffect ? 'text-emerald-400' : 'text-indigo-400'}`} />
                    <span className="font-bold text-xs text-white truncate max-w-[130px]" title={node.name}>
                      {node.name}
                    </span>
                  </div>
                  {node.isSideEffect && (
                    <span
                      title="Has external side effects (API/DB)"
                      className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-extrabold uppercase border border-emerald-500/30 flex items-center gap-0.5 shrink-0"
                    >
                      <ShieldCheck className="h-3 w-3" /> Side Effect
                    </span>
                  )}
                </div>

                {/* Container Image */}
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 mb-3 space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Container</div>
                  <div className="text-indigo-300 truncate">{node.containerImage}</div>
                  <div className="text-[10px] text-slate-400 truncate font-mono">cmd: {node.command}</div>
                </div>

                {/* Status and Idempotency key */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
                  {getNodeStatusBadge(node)}
                  <span className="text-[10px] text-slate-500 font-mono">
                    {node.idempotencyStrategy}
                  </span>
                </div>

                {/* Output logs summary if done */}
                {node.logs && node.logs.length > 0 && (
                  <div className="mt-3 text-[10px] text-slate-400 bg-slate-950 p-2 rounded border border-slate-800 font-mono space-y-0.5">
                    {node.logs.map((logLine, idx) => (
                      <div key={idx} className="truncate text-emerald-400/90">
                        {logLine}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Arrow Connector */}
              {index < selectedWorkflow.nodes.length - 1 && (
                <div className="flex items-center justify-center shrink-0 text-slate-600">
                  <ArrowRight className="h-6 w-6 text-slate-600 hidden md:block" />
                  <div className="h-6 w-0.5 bg-slate-800 block md:hidden" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
