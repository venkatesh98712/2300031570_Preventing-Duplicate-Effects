import React, { useState } from 'react';
import { Flame, RefreshCw, CheckCircle2, AlertTriangle, ShieldCheck, Cpu } from 'lucide-react';
import { injectFailure } from '../../services/adminService';

export const FailureInjection = () => {
  const [selectedService, setSelectedService] = useState('Payment');
  const [failureType, setFailureType] = useState('HTTP 500');
  const [failureCount, setFailureCount] = useState(1);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const handleStartTest = async () => {
    setIsTesting(true);
    setTestResult(null);

    const res = await injectFailure({
      service: selectedService,
      failureType,
      failureCount,
    });

    setTimeout(() => {
      setTestResult(res);
      setIsTesting(false);
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-red-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Chaos Engineering
            </span>
            <span className="text-xs text-slate-400 font-mono">Argo Fault Tolerance</span>
          </div>
          <h1 className="text-3xl font-black text-white mt-1">Failure Injection</h1>
          <p className="text-xs text-slate-400 mt-1">Inject container failures to verify self-healing retries & idempotency</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400">
          <Flame className="w-6 h-6" />
        </div>
      </div>

      {/* Main Testing Box */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-8">
        
        <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-4">
          FAILURE INJECTION
        </h2>

        {/* 1. Target Service Selection */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Service Target</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['Inventory', 'Payment', 'Notification', 'Shipment'].map((srv) => (
              <button
                key={srv}
                type="button"
                onClick={() => setSelectedService(srv)}
                className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  selectedService === srv
                    ? 'bg-red-50 border-red-500 text-red-700 shadow-sm ring-2 ring-red-500/20'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{selectedService === srv ? '●' : '○'}</span>
                <span>{srv}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Failure Type Selection */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Failure Type</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['Container crash', 'HTTP 500', 'Timeout', 'Network failure'].map((ft) => (
              <button
                key={ft}
                type="button"
                onClick={() => setFailureType(ft)}
                className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  failureType === ft
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{failureType === ft ? '●' : '○'}</span>
                <span>{ft}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Failure Count */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Failure Count</label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="1"
              max="5"
              value={failureCount}
              onChange={(e) => setFailureCount(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-900 w-24 outline-none focus:ring-2 focus:ring-red-500"
            />
            <span className="text-xs text-slate-500 font-medium">Triggers before step recovery</span>
          </div>
        </div>

        {/* Start Test Button */}
        <button
          onClick={handleStartTest}
          disabled={isTesting}
          className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-black py-4 px-6 rounded-2xl text-sm shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          {isTesting ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Simulating Container Failure & Argo Retry...</span>
            </>
          ) : (
            <>
              <Flame className="w-4 h-4" />
              <span>START TEST</span>
            </>
          )}
        </button>

        {/* Test Result Execution Details */}
        {testResult && (
          <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 space-y-4 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Execution Result
              </span>
              <span className="text-[11px] font-mono text-slate-400">{testResult.simulatedExecution.workflowId}</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="text-slate-300">Target Service: <span className="text-white font-bold">{testResult.simulatedExecution.service}</span></div>
              <div className="text-red-400">Attempt 1: {testResult.simulatedExecution.attempt1}</div>
              <div className="text-amber-400">Argo Action: {testResult.simulatedExecution.argoAction}</div>
              <div className="text-brand-300">Idempotency Check: {testResult.simulatedExecution.idempotencyCheck}</div>
              <div className="text-emerald-400 font-bold">Attempt 2: {testResult.simulatedExecution.attempt2}</div>
              <div className="border-t border-slate-800 pt-2 text-emerald-400 font-bold text-sm">
                Final Status: {testResult.simulatedExecution.finalStatus}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
