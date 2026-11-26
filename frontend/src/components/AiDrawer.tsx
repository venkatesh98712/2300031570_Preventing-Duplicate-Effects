import React, { useState } from 'react';
import { useWorkflowStore } from '../store/workflowStore';
import { Bot, X, Send, Sparkles, AlertTriangle, Zap, CheckCircle2, RefreshCw, ShieldCheck, Activity } from 'lucide-react';
import { getAiInsights } from '../services/adminService';

export const AiDrawer: React.FC = () => {
  const { isAiDrawerOpen, toggleAiDrawer } = useWorkflowStore();
  const [promptInput, setPromptInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [insights, setInsights] = useState<any>(null);

  if (!isAiDrawerOpen) return null;

  const handleAskAi = async (customPrompt?: string) => {
    const text = customPrompt || promptInput;
    if (!text.trim()) return;

    setIsGenerating(true);
    setInsights(null);

    try {
      const data = await getAiInsights(text);
      setInsights(data);
    } catch (err: any) {
      setInsights({
        answer: 'Failed to connect to AI diagnosis service: ' + err.message,
        status: 'WARNING',
        diagnosisPills: ['Connection: Offline fallback'],
        recommendations: ['Ensure backend server is running on port 8080']
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const samplePrompts = [
    { label: 'System Health Check', prompt: 'Run a full system health diagnostic and check container workflow reliability' },
    { label: 'Double Charge Audit', prompt: 'How does idempotency prevent double spending and duplicate charges?' },
    { label: 'Analyze P95 Latency', prompt: 'What is the current P95 latency under high concurrency load?' },
    { label: 'Container Retry Diagnosis', prompt: 'How does Argo workflow handle container failures and automatic retries?' },
  ];

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-slate-950/95 border-l border-slate-800 shadow-2xl z-50 backdrop-blur-xl flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">AI Reliability Assistant</h3>
            <p className="text-[11px] text-slate-400">Live Rule-Based Failure Diagnosis & Q&amp;A</p>
          </div>
        </div>
        <button
          onClick={toggleAiDrawer}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Body Content */}
      <div className="flex-1 p-5 overflow-y-auto space-y-5">
        {/* Quick Diagnostic Preset Chips */}
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
            Quick Diagnostic Queries
          </label>
          <div className="flex flex-wrap gap-1.5">
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setPromptInput(p.prompt);
                  handleAskAi(p.prompt);
                }}
                className="text-[11px] font-medium bg-slate-900 hover:bg-indigo-950/60 hover:text-indigo-300 text-slate-300 px-3 py-1.5 rounded-xl border border-slate-800 transition"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="space-y-2">
          <div className="relative">
            <textarea
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Ask anything about SafeCart reliability, P95 latency, idempotency keys, or container retries..."
              className="w-full h-24 bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 resize-none font-sans placeholder-slate-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleAskAi();
                }
              }}
            />
          </div>

          <button
            onClick={() => handleAskAi()}
            disabled={isGenerating || !promptInput.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 disabled:opacity-50 transition shadow-md"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin text-emerald-300" /> Analyzing Live Metrics...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-emerald-300" /> Consult AI Assistant
              </>
            )}
          </button>
        </div>

        {/* Response Container */}
        {insights && (
          <div className="space-y-4 pt-2">
            {/* Status & Diagnosis Pills */}
            {insights.diagnosisPills && insights.diagnosisPills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {insights.diagnosisPills.map((pill: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-800"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}

            {/* Answer Box */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="whitespace-pre-line prose prose-invert max-w-none text-xs">
                {insights.answer}
              </div>
            </div>

            {/* Recommendations */}
            {insights.recommendations && insights.recommendations.length > 0 && (
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                  <ShieldCheck className="w-4 h-4" /> Recommended Mitigations:
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-emerald-300">
                  {insights.recommendations.map((rec: string, idx: number) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
