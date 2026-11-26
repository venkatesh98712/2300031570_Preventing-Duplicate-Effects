import React from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import {
  LayoutDashboard,
  Workflow,
  ShieldAlert,
  History,
  Settings,
  Database,
  CheckCircle2,
  Server,
  Layers,
  Terminal,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { workflows, selectedWorkflow, setSelectedWorkflow } = useWorkflowStore();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard & Metrics', icon: LayoutDashboard },
    { id: 'designer', label: 'Workflow Designer (DAG)', icon: Workflow },
    { id: 'execution', label: 'Live Log Monitor', icon: Terminal },
    { id: 'idempotency', label: 'Idempotency Audit', icon: ShieldAlert },
    { id: 'history', label: 'Execution History', icon: History },
  ];

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-950 flex flex-col justify-between hidden md:flex shrink-0">
      <div className="p-4 space-y-6">
        {/* Navigation Items */}
        <div>
          <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Navigation
          </h3>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shadow-sm font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Workflows List */}
        <div>
          <div className="flex items-center justify-between px-3 mb-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Active Workflows
            </h3>
            <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 font-mono">
              {workflows.length}
            </span>
          </div>
          <div className="space-y-1">
            {workflows.map((wf) => (
              <button
                key={wf.id}
                onClick={() => setSelectedWorkflow(wf)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all flex items-start gap-2 ${
                  selectedWorkflow?.id === wf.id
                    ? 'bg-slate-900 text-slate-100 border border-slate-700 font-medium'
                    : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-300'
                }`}
              >
                <Layers className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                <div className="truncate">
                  <div className="truncate font-semibold text-slate-200">{wf.name}</div>
                  <div className="text-[10px] text-slate-500">{wf.nodes.length} Container Tasks</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* System Infrastructure Status */}
      <div className="p-4 border-t border-slate-900 bg-slate-950/60">
        <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
          Infrastructure Services
        </h3>
        <div className="space-y-2 text-[11px]">
          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-blue-400" />
              PostgreSQL DB
            </span>
            <span className="text-emerald-400 flex items-center gap-1 font-mono text-[10px]">
              <CheckCircle2 className="h-3 w-3" /> Ready
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-1.5">
              <Server className="h-3.5 w-3.5 text-red-400" />
              Redis Idemp. Lock
            </span>
            <span className="text-emerald-400 flex items-center gap-1 font-mono text-[10px]">
              <CheckCircle2 className="h-3 w-3" /> Ready
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-amber-400" />
              Docker Socket
            </span>
            <span className="text-emerald-400 flex items-center gap-1 font-mono text-[10px]">
              <CheckCircle2 className="h-3 w-3" /> Connected
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};
