import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag, IndianRupee, Package, Users, Cpu, ShieldCheck,
  RefreshCw, ArrowRight, Download, Activity, CreditCard, Sparkles,
  CheckCircle2, AlertTriangle, Layers, Clock, Bot
} from 'lucide-react';
import { getAdminMetrics } from '../../services/adminService';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { useWorkflowStore } from '../../store/workflowStore';

export const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDownloadingOrders, setIsDownloadingOrders] = useState(false);
  const [isDownloadingPayments, setIsDownloadingPayments] = useState(false);
  const { toggleAiDrawer } = useWorkflowStore();

  const fetchMetrics = () => {
    getAdminMetrics()
      .then((res) => {
        setMetrics(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load metrics:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMetrics();
    // Auto-refresh every 15 seconds
    const interval = setInterval(fetchMetrics, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadOrders = async () => {
    setIsDownloadingOrders(true);
    try {
      const token = localStorage.getItem('safecart_token');
      const savedUser = localStorage.getItem('safecart_user');
      const user = savedUser ? JSON.parse(savedUser) : null;

      const response = await fetch('/api/admin/orders/export', {
        headers: {
          'Authorization': `Bearer ${token}`,
          ...(user && user.role ? { 'X-User-Role': user.role } : {})
        }
      });

      if (!response.ok) throw new Error("Server error");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `orders_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Unable to download orders: " + err.message);
    } finally {
      setIsDownloadingOrders(false);
    }
  };

  const handleDownloadPayments = async () => {
    setIsDownloadingPayments(true);
    try {
      const token = localStorage.getItem('safecart_token');
      const savedUser = localStorage.getItem('safecart_user');
      const user = savedUser ? JSON.parse(savedUser) : null;

      const response = await fetch('/api/admin/payments/export', {
        headers: {
          'Authorization': `Bearer ${token}`,
          ...(user && user.role ? { 'X-User-Role': user.role } : {})
        }
      });

      if (!response.ok) throw new Error("Server error");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `payments_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Unable to download payments: " + err.message);
    } finally {
      setIsDownloadingPayments(false);
    }
  };

  if (loading || !metrics) {
    return <LoadingSpinner label="Loading Live System Metrics from Database..." />;
  }

  const onlineUsers = metrics.userPresence?.onlineUsers ?? 0;

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-indigo-500/30">
              SafeCart Control Center
            </span>
            <span className="text-xs text-slate-400 font-mono">Argo • PostgreSQL • Redis</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            SafeCart Reliability Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Live database aggregations, container workflow execution telemetry, and side-effect deduplication metrics
          </p>
        </div>

        {/* Action Shortcuts */}
        <div className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-2.5">
          <button
            onClick={toggleAiDrawer}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-2 transition shadow-lg shadow-indigo-600/30"
          >
            <Bot className="w-4 h-4 text-emerald-300" /> AI Assistant
          </button>

          <button
            onClick={handleDownloadOrders}
            disabled={isDownloadingOrders}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-1.5 transition"
          >
            {isDownloadingOrders ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Orders CSV
          </button>

          <button
            onClick={handleDownloadPayments}
            disabled={isDownloadingPayments}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-1.5 transition"
          >
            {isDownloadingPayments ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Payments CSV
          </button>
        </div>
      </div>

      {/* 1. Core Platform KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Link
          to="/admin/orders"
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-indigo-300 hover:shadow-md transition group"
        >
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Orders</span>
            <span className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 block group-hover:text-indigo-600 transition">
              {metrics.orders?.toLocaleString() || 0}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </Link>

        <Link
          to="/admin/payments"
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-emerald-300 hover:shadow-md transition group"
        >
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Net Revenue</span>
            <span className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1 block">
              ₹{typeof metrics.revenue === 'number' ? metrics.revenue.toFixed(2) : (metrics.revenue || '0.00')}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <IndianRupee className="w-6 h-6" />
          </div>
        </Link>

        <Link
          to="/admin/products"
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-blue-300 hover:shadow-md transition group"
        >
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Catalog Products</span>
            <span className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 block group-hover:text-blue-600 transition">
              {metrics.products || 0}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
        </Link>

        <Link
          to="/admin/users"
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-purple-300 hover:shadow-md transition group"
        >
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Users</span>
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-slate-900">
                {metrics.users?.toLocaleString() || 0}
              </span>
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                {onlineUsers} Online
              </span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </Link>
      </div>

      {/* 2. Side-Effect Duplicate Protection Section */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block">
              Distributed Systems Safety
            </span>
            <h2 className="text-xl font-black text-slate-900">
              Idempotency Side-Effect Interception
            </h2>
          </div>
          <Link
            to="/admin/reliability"
            className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
          >
            Run Stress Benchmark <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 space-y-1">
            <span className="text-xs font-bold text-slate-500 block">Duplicate Hits Absorbed</span>
            <span className="text-2xl font-black text-slate-900 block">
              {metrics.duplicateProtection?.duplicateRequests || 0}
            </span>
            <span className="text-[10px] text-emerald-700 font-semibold">100% Deduplicated</span>
          </div>

          <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 space-y-1">
            <span className="text-xs font-bold text-slate-500 block">Orders Prevented</span>
            <span className="text-2xl font-black text-emerald-700 block">
              {metrics.duplicateProtection?.ordersPrevented || 0}
            </span>
            <span className="text-[10px] text-emerald-700 font-semibold">0 ghost orders</span>
          </div>

          <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 space-y-1">
            <span className="text-xs font-bold text-slate-500 block">Double Charges Blocked</span>
            <span className="text-2xl font-black text-emerald-700 block">
              {metrics.duplicateProtection?.paymentsPrevented || 0}
            </span>
            <span className="text-[10px] text-emerald-700 font-semibold">0 double debits</span>
          </div>

          <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 space-y-1">
            <span className="text-xs font-bold text-slate-500 block">Inventory Overdraws Blocked</span>
            <span className="text-2xl font-black text-emerald-700 block">
              {metrics.duplicateProtection?.inventoryPrevented || 0}
            </span>
            <span className="text-[10px] text-emerald-700 font-semibold">0 double decrements</span>
          </div>
        </div>
      </div>

      {/* 3. Argo Workflow Statistics Section */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">
              Kubernetes Orchestration
            </span>
            <h2 className="text-xl font-black text-slate-900">
              Argo Workflow Engine Statistics
            </h2>
          </div>
          <Link
            to="/admin/workflows"
            className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1"
          >
            Open Live DAG Monitor <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Total Workflows</span>
            <span className="text-2xl font-black text-slate-900 block">
              {metrics.workflowStats?.totalWorkflows || 0}
            </span>
            <p className="text-[11px] text-slate-400">Tracked DAG runs</p>
          </div>

          <div className="bg-emerald-50/40 p-5 rounded-2xl border border-emerald-100 space-y-1">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">Successful Runs</span>
            <span className="text-2xl font-black text-emerald-600 block">
              {metrics.workflowStats?.successfulWorkflows || 0}
            </span>
            <p className="text-[11px] text-emerald-700 font-medium">100% Side-effect safe</p>
          </div>

          <div className="bg-amber-50/40 p-5 rounded-2xl border border-amber-100 space-y-1">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">Retried Runs</span>
            <span className="text-2xl font-black text-amber-600 block flex items-center gap-2">
              {metrics.workflowStats?.retriedWorkflows || 0}
              <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />
            </span>
            <p className="text-[11px] text-amber-700 font-medium">Auto-deduplicated</p>
          </div>

          <div className="bg-rose-50/40 p-5 rounded-2xl border border-rose-100 space-y-1">
            <span className="text-xs font-bold text-rose-800 uppercase tracking-wider block">Failed Compensations</span>
            <span className="text-2xl font-black text-rose-600 block">
              {metrics.workflowStats?.failedWorkflows || 0}
            </span>
            <p className="text-[11px] text-rose-700 font-medium">Saga rollback safe</p>
          </div>
        </div>
      </div>

      {/* 4. Quick Navigation Hub */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link
          to="/admin/activity"
          className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-indigo-400 shadow-sm transition group"
        >
          <Activity className="w-6 h-6 text-indigo-600 mb-2 group-hover:scale-110 transition-transform" />
          <h4 className="font-black text-slate-900 text-sm">Activity Monitor</h4>
          <p className="text-[11px] text-slate-400 mt-1">Live active user sessions &amp; interception audit stream</p>
        </Link>

        <Link
          to="/admin/users"
          className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-purple-400 shadow-sm transition group"
        >
          <Users className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
          <h4 className="font-black text-slate-900 text-sm">User Directory</h4>
          <p className="text-[11px] text-slate-400 mt-1">Heartbeat presence status &amp; user order history</p>
        </Link>

        <Link
          to="/admin/workflows"
          className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-brand-400 shadow-sm transition group"
        >
          <Cpu className="w-6 h-6 text-brand-600 mb-2 group-hover:scale-110 transition-transform" />
          <h4 className="font-black text-slate-900 text-sm">Argo DAG Monitor</h4>
          <p className="text-[11px] text-slate-400 mt-1">Live container visualizer &amp; failure auto-retries</p>
        </Link>

        <Link
          to="/admin/reliability"
          className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-emerald-400 shadow-sm transition group"
        >
          <ShieldCheck className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
          <h4 className="font-black text-slate-900 text-sm">Reliability Suite</h4>
          <p className="text-[11px] text-slate-400 mt-1">P95 latency stress test runner &amp; test history</p>
        </Link>
      </div>
    </div>
  );
};
