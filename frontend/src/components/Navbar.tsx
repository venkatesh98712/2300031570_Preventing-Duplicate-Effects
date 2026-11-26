import React from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { ShieldCheck, Bot, Cpu, User, RefreshCw, Zap } from 'lucide-react';
import { UserRole } from '@/types/workflow';

export const Navbar: React.FC = () => {
  const { currentUser, setRole, toggleAiDrawer, totalSideEffectsIntercepted, isExecuting } = useWorkflowStore();

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRole(e.target.value as UserRole);
  };

  return (
    <nav className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 p-0.5 shadow-glow-indigo">
          <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-emerald-400 animate-pulse" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
              Container-Native Workflow Execution Preventing Duplicate Side Effects
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              Side-Effect Safe
            </span>
          </div>
          <p className="text-xs text-slate-400 hidden sm:block">
            Preventing Duplicate Side Effects via Cryptographic Checkpoints
          </p>
        </div>
      </div>

      {/* Center Live Badges */}
      <div className="hidden lg:flex items-center gap-4 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs">
        <div className="flex items-center gap-1.5 text-slate-300">
          <Zap className="h-4 w-4 text-amber-400" />
          <span>Deduplicated Actions:</span>
          <span className="font-bold text-emerald-400 font-mono text-sm">{totalSideEffectsIntercepted}</span>
        </div>
        <div className="h-3 w-[1px] bg-slate-800" />
        <div className="flex items-center gap-1.5 text-slate-300">
          <Cpu className="h-4 w-4 text-indigo-400" />
          <span>Container State:</span>
          <span className={`font-semibold ${isExecuting ? 'text-amber-400 animate-pulse' : 'text-slate-400'}`}>
            {isExecuting ? 'Executing DAG...' : 'Idle / Ready'}
          </span>
        </div>
      </div>

      {/* Right Controls & RBAC */}
      <div className="flex items-center gap-3">
        {/* AI Assistant Button */}
        <button
          onClick={toggleAiDrawer}
          className="glass-button px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white flex items-center gap-2 shadow-sm"
          id="ai-assistant-toggle-btn"
        >
          <Bot className="h-4 w-4 text-emerald-300" />
          <span className="hidden md:inline">AI Diagnostics</span>
        </button>

        {/* User RBAC Selector */}
        <div className="flex items-center gap-2 pl-3 border-l border-slate-800">
          <User className="h-4 w-4 text-indigo-400 hidden sm:block" />
          <select
            value={currentUser.role}
            onChange={handleRoleChange}
            className="bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 cursor-pointer font-medium"
            id="rbac-role-select"
          >
            <option value="ADMIN">Role: Admin</option>
            <option value="DEVELOPER">Role: Developer</option>
            <option value="OPERATOR">Role: Operator</option>
            <option value="VIEWER">Role: Viewer</option>
          </select>
        </div>
      </div>
    </nav>
  );
};
