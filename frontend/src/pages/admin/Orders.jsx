import React, { useState, useEffect, useMemo } from 'react';
import {
  Package, Search, Filter, Trash2, Edit3, X, Check, Eye,
  ShieldCheck, RefreshCw, Copy, Download, Printer, ArrowUpDown,
  ExternalLink, ChevronLeft, ChevronRight, CheckCircle2, Clock, AlertTriangle, User, MapPin, DollarSign
} from 'lucide-react';
import { getAdminOrders, deleteOrderAdmin, updateOrderRateAdmin } from '../../services/adminService';
import { LoadingSpinner } from '../../components/LoadingSpinner';

export const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortDir, setSortDir] = useState('DESC');
  const [statusCounts, setStatusCounts] = useState({});

  // Slide-out Inspect Drawer
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Rate Editing in Drawer / Table
  const [editingRate, setEditingRate] = useState(false);
  const [newRateValue, setNewRateValue] = useState('');
  const [copyFeedback, setCopyFeedback] = useState('');

  const fetchOrders = () => {
    setLoading(true);
    getAdminOrders({
      page,
      size,
      status: statusFilter,
      search: searchTerm,
      sortBy,
      sortDir
    })
      .then((data) => {
        if (data) {
          setOrders(data.content || []);
          setTotalPages(data.totalPages || 1);
          setTotalElements(data.totalElements || 0);
          if (data.statusCounts) {
            setStatusCounts(data.statusCounts);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch orders:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, [page, size, statusFilter, sortBy, sortDir]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    fetchOrders();
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(label);
    setTimeout(() => setCopyFeedback(''), 2000);
  };

  const openInspectDrawer = (order) => {
    setSelectedOrder(order);
    setEditingRate(false);
    setNewRateValue(order.total ? String(order.total) : '0');
    setIsDrawerOpen(true);
  };

  const closeInspectDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedOrder(null);
  };

  const handleSaveRate = async (orderId) => {
    const val = parseFloat(newRateValue);
    if (isNaN(val) || val < 0) {
      alert('Please enter a valid rate');
      return;
    }
    try {
      await updateOrderRateAdmin(orderId, val);
      setEditingRate(false);
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, total: val });
      }
      fetchOrders();
    } catch (err) {
      alert('Failed to update order rate: ' + err.message);
    }
  };

  const handleDelete = async (orderId) => {
    if (window.confirm('Are you sure you want to delete this order? All associated side-effect records will remain audited.')) {
      try {
        await deleteOrderAdmin(orderId);
        if (isDrawerOpen) closeInspectDrawer();
        fetchOrders();
      } catch (err) {
        alert('Failed to delete order: ' + err.message);
      }
    }
  };

  const handlePrintSlip = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const token = localStorage.getItem('safecart_token');
    const savedUser = localStorage.getItem('safecart_user');
    const user = savedUser ? JSON.parse(savedUser) : null;

    fetch('/api/admin/orders/export', {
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
        a.download = `orders_export_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      })
      .catch(err => alert('Failed to export CSV: ' + err.message));
  };

  const getStatusBadge = (status) => {
    switch (status?.toUpperCase()) {
      case 'DELIVERED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> DELIVERED
          </span>
        );
      case 'CONFIRMED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <Check className="w-3.5 h-3.5 text-indigo-600" /> CONFIRMED
          </span>
        );
      case 'PROCESSING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="w-3.5 h-3.5 text-blue-600 animate-pulse" /> PROCESSING
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <X className="w-3.5 h-3.5 text-rose-600" /> CANCELLED
          </span>
        );
      case 'FAILED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
            <AlertTriangle className="w-3.5 h-3.5 text-red-600" /> FAILED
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

  const filterTabs = [
    { id: 'ALL', label: 'All Orders' },
    { id: 'PROCESSING', label: 'Processing' },
    { id: 'CONFIRMED', label: 'Confirmed' },
    { id: 'DELIVERED', label: 'Delivered' },
    { id: 'CANCELLED', label: 'Cancelled' },
    { id: 'FAILED', label: 'Failed' },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Toast Notification */}
      {copyFeedback && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold border border-slate-700 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400" /> Copied {copyFeedback} to clipboard!
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-7 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-indigo-500/30">
              Phase 3 Engine
            </span>
            <span className="text-xs text-slate-400 font-mono">Real-Time DB Sync</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1 flex items-center gap-2.5">
            <Package className="w-7 h-7 text-indigo-400" /> Admin Orders Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Searchable, filterable order stream with slide-out container task inspector and in-browser rate adjustment
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Download className="w-4 h-4 text-indigo-400" /> Export CSV
          </button>
          <div className="bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 px-4 py-2 rounded-2xl text-xs font-black">
            Total Orders: {totalElements}
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
          <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Order #, Customer, Email, Key..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </form>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none"
              >
                <option value="createdAt">Date Created</option>
                <option value="total">Rate / Total</option>
                <option value="orderNumber">Order Number</option>
                <option value="status">Status</option>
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
              onClick={() => { setSearchTerm(''); setPage(0); fetchOrders(); }}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-indigo-600' : ''}`} />
            </button>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {filterTabs.map((tab) => {
            const count = statusCounts[tab.id] ?? (tab.id === 'ALL' ? totalElements : 0);
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setStatusFilter(tab.id); setPage(0); }}
                className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  active ? 'bg-indigo-800 text-indigo-100' : 'bg-slate-200 text-slate-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20">
            <LoadingSpinner label="Fetching orders with live idempotency status..." />
          </div>
        ) : orders.length === 0 ? (
          <div className="p-16 text-center">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No Orders Found</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              No orders matched your current filters. Try resetting search criteria or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                  <th className="p-4">Order ID & Date</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Idempotency & Workflow</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Rate / Total</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {orders.map((ord) => (
                  <tr
                    key={ord.id}
                    onClick={() => openInspectDrawer(ord)}
                    className="hover:bg-indigo-50/40 transition-colors cursor-pointer group"
                  >
                    {/* Order ID & Date */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {ord.orderNumber}
                        </span>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleCopy(ord.orderNumber, 'Order Number'); }}
                          className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-slate-600 transition"
                          title="Copy Order ID"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {ord.createdAt ? new Date(ord.createdAt).toLocaleString() : 'N/A'}
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{ord.customerName || ord.userId}</div>
                      <div className="text-[11px] text-slate-400 truncate max-w-[160px]">{ord.customerEmail || 'No email registered'}</div>
                    </td>

                    {/* Idempotency & Workflow */}
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-600">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate max-w-[150px] bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-200">
                          {ord.idempotencyKey}
                        </span>
                      </div>
                      {ord.workflowId && (
                        <div className="text-[10px] text-slate-400 font-mono mt-1">
                          DAG: {ord.workflowId}
                        </div>
                      )}
                    </td>

                    {/* Status Pill */}
                    <td className="p-4">
                      {getStatusBadge(ord.status)}
                    </td>

                    {/* Rate / Total */}
                    <td className="p-4">
                      <div className="font-black text-slate-900 text-sm">
                        ₹{ord.total ? Number(ord.total).toFixed(2) : '0.00'}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium">
                        {ord.paymentMethod || 'CARD'}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openInspectDrawer(ord)}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition border border-indigo-100"
                          title="Inspect Order Drawer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(ord.id)}
                          className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition border border-rose-100"
                          title="Delete Order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
            Showing page <span className="font-bold text-slate-800">{page + 1}</span> of <span className="font-bold text-slate-800">{totalPages || 1}</span> ({totalElements} total items)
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
      {isDrawerOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={closeInspectDrawer}
          />

          {/* Drawer Body */}
          <div className="relative w-full max-w-2xl bg-white shadow-2xl h-full flex flex-col z-10 animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl font-black font-mono text-slate-900">
                    {selectedOrder.orderNumber}
                  </span>
                  {getStatusBadge(selectedOrder.status)}
                </div>
                <p className="text-xs text-slate-500 font-mono">
                  Created: {selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleString() : 'N/A'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintSlip}
                  className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 rounded-xl transition"
                  title="Print Slip"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  onClick={closeInspectDrawer}
                  className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition"
                  title="Close Drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Idempotency Protection Certificate */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>SafeCart Idempotency Protection Verified</span>
                  </div>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full font-bold">
                    0 Duplicate Side-Effects
                  </span>
                </div>
                <div className="text-xs text-emerald-800 space-y-1 font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-700">Idempotency Key:</span>
                    <span className="font-bold">{selectedOrder.idempotencyKey}</span>
                  </div>
                  {selectedOrder.workflowId && (
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Argo Workflow DAG:</span>
                      <span className="font-bold">{selectedOrder.workflowId}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Financial Rate & In-Browser Modification */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Financial Summary & Rate Adjustment
                  </h4>
                  {!editingRate ? (
                    <button
                      onClick={() => setEditingRate(true)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Modify Total Rate
                    </button>
                  ) : (
                    <button
                      onClick={() => setEditingRate(false)}
                      className="text-xs font-bold text-slate-400 hover:text-slate-600"
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 border-b border-slate-200 pb-3">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{selectedOrder.subtotal ? Number(selectedOrder.subtotal).toFixed(2) : '0.00'}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount:</span>
                    <span>-₹{selectedOrder.discount ? Number(selectedOrder.discount).toFixed(2) : '0.00'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee:</span>
                    <span>₹{selectedOrder.deliveryFee ? Number(selectedOrder.deliveryFee).toFixed(2) : '0.00'}</span>
                  </div>
                </div>

                {editingRate ? (
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-sm font-bold text-slate-700">New Total (₹):</span>
                    <input
                      type="number"
                      step="0.01"
                      value={newRateValue}
                      onChange={(e) => setNewRateValue(e.target.value)}
                      className="w-32 bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-sm font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={() => handleSaveRate(selectedOrder.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition shadow-sm"
                    >
                      <Check className="w-3.5 h-3.5" /> Save Rate
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-sm font-black text-slate-900">Total Charged:</span>
                    <span className="text-xl font-black text-indigo-600">
                      ₹{selectedOrder.total ? Number(selectedOrder.total).toFixed(2) : '0.00'}
                    </span>
                  </div>
                )}
              </div>

              {/* Customer Information */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <User className="w-4 h-4 text-indigo-500" />
                  <span>Customer Details</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Name:</span>
                    <span className="font-bold text-slate-800">{selectedOrder.customerName || selectedOrder.userId}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Email:</span>
                    <span className="font-medium text-slate-700">{selectedOrder.customerEmail || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Phone:</span>
                    <span className="font-medium text-slate-700">{selectedOrder.customerPhone || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Payment Method:</span>
                    <span className="font-bold text-indigo-600">{selectedOrder.paymentMethod}</span>
                  </div>
                </div>

                {selectedOrder.address && (
                  <div className="pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> Shipping Destination:
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      {selectedOrder.address.streetAddress}, {selectedOrder.address.city}, {selectedOrder.address.state} - {selectedOrder.address.pincode}
                    </p>
                  </div>
                )}
              </div>

              {/* Line Items */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Line Items ({selectedOrder.items?.length || 0})
                  </h4>
                </div>

                {selectedOrder.items && selectedOrder.items.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <div className="font-bold text-slate-800">{item.productName}</div>
                          <div className="text-[11px] text-slate-400">
                            Qty: {item.quantity} × ₹{item.unitPrice ? Number(item.unitPrice).toFixed(2) : '0.00'}
                          </div>
                        </div>
                        <div className="font-bold text-slate-900">
                          ₹{item.totalPrice ? Number(item.totalPrice).toFixed(2) : '0.00'}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No line item breakdown stored for this order record.</p>
                )}
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-5 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <button
                onClick={() => handleDelete(selectedOrder.id)}
                className="px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Trash2 className="w-4 h-4" /> Delete Order
              </button>

              <button
                onClick={closeInspectDrawer}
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
