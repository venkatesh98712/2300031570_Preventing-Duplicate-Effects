import React, { useState, useEffect } from 'react';
import {
  CreditCard, Search, Filter, ShieldCheck, CheckCircle2,
  AlertTriangle, Clock, RefreshCw, Download, Printer, Copy,
  ArrowUpDown, Eye, X, Check, DollarSign, ChevronLeft, ChevronRight, Hash, Link as LinkIcon
} from 'lucide-react';
import { getAdminPayments } from '../../services/adminService';
import { LoadingSpinner } from '../../components/LoadingSpinner';

export const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [methodFilter, setMethodFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortDir, setSortDir] = useState('DESC');

  // KPI Metrics
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [failedCount, setFailedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  // Inspect Drawer
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState('');

  const fetchPayments = () => {
    setLoading(true);
    getAdminPayments({
      page,
      size,
      status: statusFilter,
      paymentMethod: methodFilter,
      search: searchTerm,
      sortBy,
      sortDir
    })
      .then((data) => {
        if (data) {
          setPayments(data.content || []);
          setTotalPages(data.totalPages || 1);
          setTotalElements(data.totalElements || 0);
          setTotalRevenue(data.totalRevenue || 0);
          setCompletedCount(data.completedCount || 0);
          setFailedCount(data.failedCount || 0);
          setPendingCount(data.pendingCount || 0);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load payments:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPayments();
  }, [page, size, statusFilter, methodFilter, sortBy, sortDir]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    fetchPayments();
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(label);
    setTimeout(() => setCopyFeedback(''), 2000);
  };

  const openDrawer = (payment) => {
    setSelectedPayment(payment);
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedPayment(null);
  };

  const handleExportCSV = () => {
    const token = localStorage.getItem('safecart_token');
    const savedUser = localStorage.getItem('safecart_user');
    const user = savedUser ? JSON.parse(savedUser) : null;

    fetch('/api/admin/payments/export', {
      headers: {
        'Authorization': `Bearer ${token}`,
        ...(user && user.role ? { 'X-User-Role': user.role } : {})
      }
    })
      .then(res => {
        if (!res.ok) throw new Error('Export failed');
        return res.blob();
      })
      .then(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `payments_export_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      })
      .catch(err => alert('Failed to export CSV: ' + err.message));
  };

  const getStatusBadge = (status) => {
    switch (status?.toUpperCase()) {
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> COMPLETED
          </span>
        );
      case 'FAILED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" /> FAILED
          </span>
        );
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" /> PENDING
          </span>
        );
      case 'REFUNDED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
            <RefreshCw className="w-3.5 h-3.5 text-purple-600" /> REFUNDED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
            {status || 'UNKNOWN'}
          </span>
        );
    }
  };

  const statusTabs = [
    { id: 'ALL', label: 'All Payments' },
    { id: 'COMPLETED', label: 'Completed' },
    { id: 'PENDING', label: 'Pending' },
    { id: 'FAILED', label: 'Failed' },
    { id: 'REFUNDED', label: 'Refunded' },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Toast Feedback */}
      {copyFeedback && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold border border-slate-700 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400" /> Copied {copyFeedback} to clipboard!
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-7 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-emerald-500/30">
              Phase 3 Payments Engine
            </span>
            <span className="text-xs text-slate-400 font-mono">Zero Double Charges Guaranteed</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1 flex items-center gap-2.5">
            <CreditCard className="w-7 h-7 text-emerald-400" /> Payments & Transactions
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Searchable transaction logs, cryptographic gateway idempotency key verification, and slide-out transaction auditor
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Download className="w-4 h-4 text-emerald-400" /> Export CSV
          </button>
        </div>
      </div>

      {/* KPI Stat Chips */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Revenue</span>
            <span className="text-2xl font-black text-emerald-600 mt-1 block">
              ₹{Number(totalRevenue).toFixed(2)}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Completed</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">
              {completedCount}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Pending</span>
            <span className="text-2xl font-black text-amber-600 mt-1 block">
              {pendingCount}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Failed / Denied</span>
            <span className="text-2xl font-black text-rose-600 mt-1 block">
              {failedCount}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
          <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Payment ID, Reference, Order #, Customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </form>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
              <span>Method:</span>
              <select
                value={methodFilter}
                onChange={(e) => { setMethodFilter(e.target.value); setPage(0); }}
                className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none"
              >
                <option value="ALL">All Methods</option>
                <option value="CARD">Credit/Debit Card</option>
                <option value="UPI">UPI</option>
                <option value="NETBANKING">NetBanking</option>
                <option value="COD">Cash on Delivery</option>
                <option value="MOCK">Mock Gateway</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none"
              >
                <option value="createdAt">Date</option>
                <option value="amount">Amount</option>
                <option value="status">Status</option>
                <option value="paymentMethod">Method</option>
              </select>
              <button
                onClick={() => setSortDir(sortDir === 'ASC' ? 'DESC' : 'ASC')}
                className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-mono font-bold"
                title="Toggle sort direction"
              >
                {sortDir}
              </button>
            </div>

            <button
              onClick={() => { setSearchTerm(''); setPage(0); fetchPayments(); }}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-emerald-600' : ''}`} />
            </button>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {statusTabs.map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setStatusFilter(tab.id); setPage(0); }}
                className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold transition-all ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20">
            <LoadingSpinner label="Auditing payment ledger transactions..." />
          </div>
        ) : payments.length === 0 ? (
          <div className="p-16 text-center">
            <CreditCard className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No Payments Recorded</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              No transactions matched your current filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                  <th className="p-4">Payment Reference & Date</th>
                  <th className="p-4">Order & Customer</th>
                  <th className="p-4">Method</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {payments.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => openDrawer(p)}
                    className="hover:bg-emerald-50/40 transition-colors cursor-pointer group"
                  >
                    {/* Payment Reference & Date */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors">
                          {p.paymentReference}
                        </span>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleCopy(p.paymentReference, 'Reference'); }}
                          className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-slate-600 transition"
                          title="Copy Reference"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {p.createdAt ? new Date(p.createdAt).toLocaleString() : 'N/A'}
                      </div>
                    </td>

                    {/* Order & Customer */}
                    <td className="p-4">
                      <div className="flex items-center gap-1 font-mono font-bold text-slate-800">
                        <Hash className="w-3 h-3 text-slate-400" />
                        <span>{p.orderNumber || p.orderId}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate max-w-[170px] mt-0.5">
                        {p.customer}
                      </div>
                    </td>

                    {/* Method */}
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {p.paymentMethod}
                      </span>
                    </td>

                    {/* Status Pill */}
                    <td className="p-4">
                      {getStatusBadge(p.status)}
                    </td>

                    {/* Amount */}
                    <td className="p-4 font-black text-slate-900 text-sm">
                      ₹{p.amount ? Number(p.amount).toFixed(2) : '0.00'}
                    </td>

                    {/* Action */}
                    <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => openDrawer(p)}
                        className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-xl transition border border-emerald-100"
                        title="Inspect Transaction"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Bar */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 bg-slate-50/50">
          <div className="text-xs text-slate-500 font-medium">
            Showing page <span className="font-bold text-slate-800">{page + 1}</span> of <span className="font-bold text-slate-800">{totalPages || 1}</span> ({totalElements} total records)
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>Per page:</span>
              <select
                value={size}
                onChange={(e) => { setSize(parseInt(e.target.value, 10)); setPage(0); }}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-700"
              >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                disabled={page >= totalPages - 1}
                className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────────────────────
          SLIDE-OUT INSPECT DRAWER
         ────────────────────────────────────────────────────────────────────────── */}
      {isDrawerOpen && selectedPayment && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={closeDrawer}
          />

          <div className="relative w-full max-w-lg bg-white shadow-2xl h-full flex flex-col z-10 animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl font-black font-mono text-slate-900">
                    {selectedPayment.paymentReference}
                  </span>
                  {getStatusBadge(selectedPayment.status)}
                </div>
                <p className="text-xs text-slate-500 font-mono">
                  Recorded: {selectedPayment.createdAt ? new Date(selectedPayment.createdAt).toLocaleString() : 'N/A'}
                </p>
              </div>

              <button
                onClick={closeDrawer}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Charge Summary Box */}
              <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-2 shadow-lg">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Transaction Amount
                </span>
                <div className="text-3xl font-black text-emerald-400">
                  ₹{selectedPayment.amount ? Number(selectedPayment.amount).toFixed(2) : '0.00'}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span>Gateway Method: <strong className="text-white">{selectedPayment.paymentMethod}</strong></span>
                  <span>Ledger ID: <strong className="text-white font-mono">{selectedPayment.id}</strong></span>
                </div>
              </div>

              {/* Idempotency Protection Certificate */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Zero-Double-Charge Verified</span>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                  This transaction is bound to cryptographic key <strong className="font-mono text-emerald-950">{selectedPayment.idempotencyKey}</strong>. Any network retry or duplicate client POST returned this exact cached receipt without charging again.
                </p>
                <button
                  onClick={() => handleCopy(selectedPayment.idempotencyKey, 'Idempotency Key')}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 pt-1"
                >
                  <Copy className="w-3 h-3" /> Copy Idempotency Key
                </button>
              </div>

              {/* Associated Order & Customer */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Associated Order & Customer
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Order Number:</span>
                    <span className="font-mono font-bold text-slate-900">{selectedPayment.orderNumber || selectedPayment.orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Customer Name:</span>
                    <span className="font-bold text-slate-800">{selectedPayment.customer}</span>
                  </div>
                  {selectedPayment.customerEmail && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Customer Email:</span>
                      <span className="font-medium text-slate-700">{selectedPayment.customerEmail}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-500">Gateway Reference:</span>
                    <span className="font-mono text-slate-700">{selectedPayment.paymentReference}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <button
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Printer className="w-4 h-4" /> Print Receipt
              </button>

              <button
                onClick={closeDrawer}
                className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-sm"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
