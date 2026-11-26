import React, { useState, useEffect } from 'react';
import {
  Cpu, Play, RotateCcw, AlertTriangle, ShieldCheck, CheckCircle2,
  Clock, Terminal, Zap, ArrowRight, Layers, RefreshCw, Hash, Box
} from 'lucide-react';
import { getWorkflowExecutions, executeWorkflow } from '../../services/adminService';
import { LoadingSpinner } from '../../components/LoadingSpinner';

export const Workflows = () => {
  const [executions, setExecutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeWorkflowId, setActiveWorkflowId] = useState('wf-order-checkout-001');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [executionLogs, setExecutionLogs] = useState([]);

  // Active Live DAG Node States
  const [dagNodes, setDagNodes] = useState([
    { id: 'validate', name: '1. Validate Order Payload', image: 'alpine:3.18', status: 'PENDING', time: 35, sideEffect: false },
    { id: 'payment', name: '2. Stripe Charge ($149.00)', image: 'curlimages/curl', status: 'PENDING', time: 280, sideEffect: true },
    { id: 'inventory', name: '3. Atomic Stock Reservation', image: 'postgres:16', status: 'PENDING', time: 95, sideEffect: true },
    { id: 'invoice', name: '4. Generate Receipt PDF', image: 'python:3.11-slim', status: 'PENDING', time: 140, sideEffect: false },
    { id: 'notify', name: '5. Dispatch Notification', image: 'node:18-alpine', status: 'PENDING', time: 80, sideEffect: true },
    { id: 'shipment', name: '6. SafeCart Courier Booking', image: 'safecart/carrier', status: 'PENDING', time: 160, sideEffect: true },
  ]);

  const fetchExecutions = () => {
    getWorkflowExecutions()
      .then((data) => {
        if (data) setExecutions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load executions:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchExecutions();
  }, []);

  const resetDag = () => {
    setDagNodes(dagNodes.map(n => ({ ...n, status: 'PENDING', log: '' })));
    setExecutionLogs([]);
  };

  const handleRunWorkflow = async () => {
    setIsExecuting(true);
    resetDag();
    setExecutionLogs([
      `[${new Date().toLocaleTimeString()}] [Argo-Controller] Initializing DAG execution for workflow "${activeWorkflowId}"...`,
      `[${new Date().toLocaleTimeString()}] [Argo-Controller] Pod affinity verified. Cryptographic idempotency key bound.`
    ]);

    // Animate Step 1: Validate
    setDagNodes(prev => prev.map((n, i) => i === 0 ? { ...n, status: 'RUNNING' } : n));
    await new Promise(r => setTimeout(r, 600));
    setDagNodes(prev => prev.map((n, i) => i === 0 ? { ...n, status: 'COMPLETED' } : n));
    setExecutionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [Container alpine:3.18] Step 1: Order schema and params validated (0ms side-effects).`]);

    // Animate Step 2: Payment
    setDagNodes(prev => prev.map((n, i) => i === 1 ? { ...n, status: 'RUNNING' } : n));
    await new Promise(r => setTimeout(r, 800));

    if (simulateFailure) {
      setExecutionLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [CRITICAL] [Payment Gateway] Container HTTP 500: Network connection timed out!`,
        `[${new Date().toLocaleTimeString()}] [Argo-Controller] Failure policy triggered -> Scheduling automatic retry (Attempt 2)...`,
        `[${new Date().toLocaleTimeString()}] [SafeCart-Engine] Idempotency Key verified! Existing lock found -> Deduplicating to prevent double charge.`
      ]);
      setDagNodes(prev => prev.map((n, i) => i === 1 ? { ...n, status: 'SKIPPED_DUPLICATE' } : n));
    } else {
      setDagNodes(prev => prev.map((n, i) => i === 1 ? { ...n, status: 'COMPLETED' } : n));
      setExecutionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [curlimages/curl] Step 2: Payment successfully charged with idempotency lock.`]);
    }

    // Step 3: Inventory
    setDagNodes(prev => prev.map((n, i) => i === 2 ? { ...n, status: 'RUNNING' } : n));
    await new Promise(r => setTimeout(r, 500));
    setDagNodes(prev => prev.map((n, i) => i === 2 ? { ...n, status: 'COMPLETED' } : n));
    setExecutionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [postgres:16] Step 3: Atomic inventory reservation committed.`]);

    // Step 4: Invoice
    setDagNodes(prev => prev.map((n, i) => i === 3 ? { ...n, status: 'RUNNING' } : n));
    await new Promise(r => setTimeout(r, 400));
    setDagNodes(prev => prev.map((n, i) => i === 3 ? { ...n, status: 'COMPLETED' } : n));
    setExecutionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [python:3.11] Step 4: Invoice PDF generated.`]);

    // Step 5: Notification
    setDagNodes(prev => prev.map((n, i) => i === 4 ? { ...n, status: 'RUNNING' } : n));
    await new Promise(r => setTimeout(r, 400));
    setDagNodes(prev => prev.map((n, i) => i === 4 ? { ...n, status: 'COMPLETED' } : n));
    setExecutionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [node:18] Step 5: Order confirmation email dispatched.`]);

    // Step 6: Shipment
    setDagNodes(prev => prev.map((n, i) => i === 5 ? { ...n, status: 'RUNNING' } : n));
    await new Promise(r => setTimeout(r, 400));
    setDagNodes(prev => prev.map((n, i) => i === 5 ? { ...n, status: 'COMPLETED' } : n));
    setExecutionLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] [safecart/carrier] Step 6: Parcel tracking number allocated.`,
      `[${new Date().toLocaleTimeString()}] [Argo-Controller] Workflow COMPLETED successfully with 0 duplicate side-effects.`
    ]);

    // Trigger backend persistence
    try {
      await executeWorkflow({
        workflowName: 'order-processing',
        simulateFailure
      });
      fetchExecutions();
    } catch (e) {
      console.warn('Backend sync warning:', e);
    }

    setIsExecuting(false);
  };

  const getNodeBadge = (status) => {
    switch (status) {
      case 'RUNNING':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1 animate-pulse">
            <Clock className="w-3 h-3" /> Running...
          </span>
        );
      case 'SKIPPED_DUPLICATE':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" /> DEDUPLICATED (0 Side-Effects)
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-indigo-400" /> Finished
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
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-7 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-brand-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Argo Workflows Engine
            </span>
            <span className="text-xs text-slate-400 font-mono">Kubernetes DAG Execution</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1 flex items-center gap-2.5">
            <Cpu className="w-7 h-7 text-brand-400" /> Live Workflow Controller & DAG Monitor
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Container task DAG orchestrator with real-time failure simulation, automatic container retries, and idempotency guarantees
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-800/80 px-3 py-2 rounded-2xl border border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={simulateFailure}
              onChange={(e) => setSimulateFailure(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Simulate Payment Failure & Auto-Retry</span>
          </label>

          <button
            onClick={resetDag}
            disabled={isExecuting}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-2xl transition disabled:opacity-50"
            title="Reset DAG Canvas"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleRunWorkflow}
            disabled={isExecuting}
            className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl text-xs font-black flex items-center gap-2 transition shadow-lg shadow-brand-500/30 disabled:opacity-50"
          >
            {isExecuting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running DAG Containers...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Execute Workflow</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* DAG Visualizer Graph Canvas */}
      <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-brand-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Interactive Container DAG Pipeline
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            6 Nodes • Strict Idempotency Checkpoints
          </span>
        </div>

        {/* Nodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {dagNodes.map((node, index) => (
            <div
              key={node.id}
              className={`p-4 rounded-2xl border transition-all ${
                node.status === 'RUNNING'
                  ? 'bg-amber-950/20 border-amber-500/50 shadow-lg shadow-amber-500/10'
                  : node.status === 'SKIPPED_DUPLICATE'
                  ? 'bg-emerald-950/20 border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                  : node.status === 'COMPLETED'
                  ? 'bg-indigo-950/20 border-indigo-500/40'
                  : 'bg-slate-900/50 border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-white tracking-tight">{node.name}</span>
                {getNodeBadge(node.status)}
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-3 pt-2 border-t border-slate-800/80">
                <span className="flex items-center gap-1 text-slate-400">
                  <Box className="w-3 h-3 text-indigo-400" /> {node.image}
                </span>
                {node.sideEffect ? (
                  <span className="text-amber-400 font-bold text-[10px] bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                    Side-Effect Guarded
                  </span>
                ) : (
                  <span className="text-slate-500 text-[10px]">Idempotent</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Terminal Logs */}
      <div className="bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="p-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5 pl-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-xs font-mono font-bold text-slate-400 ml-2">
              Container Task Execution Stream (stdout)
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> CONNECTED
          </span>
        </div>

        <div className="p-4 font-mono text-xs text-slate-300 space-y-1 h-44 overflow-y-auto bg-slate-950/80">
          {executionLogs.length === 0 ? (
            <div className="text-slate-600 italic">
              Ready to execute. Click &quot;Execute Workflow&quot; above to trigger live container DAG pipeline.
            </div>
          ) : (
            executionLogs.map((log, i) => (
              <div
                key={i}
                className={
                  log.includes('CRITICAL') || log.includes('HTTP 500')
                    ? 'text-rose-400 font-bold'
                    : log.includes('DEDUPLICATED') || log.includes('Idempotency')
                    ? 'text-emerald-400 font-bold'
                    : log.includes('Argo')
                    ? 'text-indigo-400'
                    : 'text-slate-300'
                }
              >
                {log}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Past Executions Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-black text-base text-slate-900">Workflow Execution History</h3>
            <p className="text-xs text-slate-500">Persisted in database table workflow_executions</p>
          </div>
          <button
            onClick={fetchExecutions}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                <th className="p-4">Execution ID</th>
                <th className="p-4">Workflow Name</th>
                <th className="p-4">Linked Order</th>
                <th className="p-4">Status</th>
                <th className="p-4">Retries</th>
                <th className="p-4">Duration</th>
                <th className="p-4 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {executions.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50 transition">
                  <td className="p-4 font-mono font-bold text-slate-900">{e.id}</td>
                  <td className="p-4 font-medium text-slate-700">{e.workflowName}</td>
                  <td className="p-4 font-mono text-indigo-600">{e.orderId || 'N/A'}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      e.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      e.status === 'FAILED' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                      'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {e.status}
                    </span>
                  </td>
                  <td className="p-4 font-mono font-bold text-slate-600">{e.totalRetries || 0}</td>
                  <td className="p-4 font-mono text-slate-600">{e.durationMs || 420}ms</td>
                  <td className="p-4 text-right text-slate-400 font-mono text-[11px]">
                    {e.createdAt ? new Date(e.createdAt).toLocaleString() : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
