import React from 'react';
import { ShieldCheck, Cpu, RefreshCw, Layers } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-12 pb-8 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Safe<span className="text-brand-400">Cart</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Container-Native Workflow Execution Preventing Duplicate Side Effects. Engineered for zero-duplicate e-commerce transactions across network failures.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-300 font-semibold bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
              <Cpu className="w-4 h-4 text-brand-400" />
              <span>Argo Workflows + Minikube</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="/products" className="hover:text-white transition-colors">Fresh Grocery Products</a></li>
              <li><a href="/categories" className="hover:text-white transition-colors">Browse Categories</a></li>
              <li><a href="/cart" className="hover:text-white transition-colors">View Shopping Cart</a></li>
              <li><a href="/orders" className="hover:text-white transition-colors">Order Tracking</a></li>
              <li><a href="/profile" className="hover:text-white transition-colors">User Profile</a></li>
            </ul>
          </div>

          {/* Research & Tech */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Research Architecture</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5"><RefreshCw className="w-3.5 h-3.5 text-brand-400" /> Idempotency Keys (SHA256)</li>
              <li className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-brand-400" /> PostgreSQL Unique Constraints</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-brand-400" /> Redis Distributed Locks</li>
              <li className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-brand-400" /> Outbox Event Publisher</li>
            </ul>
          </div>

          {/* Admin shortcuts */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Admin & Testing Suite</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="/admin" className="text-brand-400 hover:underline font-semibold">Admin Dashboard</a></li>
              <li><a href="/admin/workflows" className="hover:text-white transition-colors">Argo Workflow Monitor</a></li>
              <li><a href="/admin/failure-injection" className="hover:text-white transition-colors">Failure Injection Engine</a></li>
              <li><a href="/admin/reliability" className="hover:text-white transition-colors">Duplicate Stress Testing</a></li>
              <li><a href="/admin/audit-logs" className="hover:text-white transition-colors">Idempotency Audit Logs</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <p>© 2026 SafeCart Research Application. KL University Capstone Project.</p>
          <p className="mt-2 sm:mt-0 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Container Workers: Healthy</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
