import React, { useState, useEffect } from 'react';
import {
  Users as UsersIcon, Search, Filter, ShieldCheck, Mail, Phone,
  Calendar, ShoppingBag, DollarSign, RefreshCw, UserCheck, UserX,
  ExternalLink, ChevronLeft, ChevronRight, Eye, X, Check
} from 'lucide-react';
import { getAdminUsers } from '../../services/adminService';
import { LoadingSpinner } from '../../components/LoadingSpinner';

export const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [onlineCount, setOnlineCount] = useState(0);
  const [adminCount, setAdminCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  // Inspect User Drawer
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = () => {
    setLoading(true);
    getAdminUsers({
      page,
      size,
      search: searchTerm,
      role: roleFilter
    })
      .then((data) => {
        if (data) {
          setUsers(data.content || []);
          setTotalPages(data.totalPages || 1);
          setTotalElements(data.totalElements || 0);
          setTotalUsers(data.totalUsers || 0);
          setOnlineCount(data.onlineCount || 0);
          setAdminCount(data.adminCount || 0);
          setCustomerCount(data.customerCount || 0);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load users:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
    // Poll presence every 15 seconds
    const interval = setInterval(fetchUsers, 15000);
    return () => clearInterval(interval);
  }, [page, size, roleFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    fetchUsers();
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-7 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-indigo-500/30">
              Phase 4 Presence
            </span>
            <span className="text-xs text-slate-400 font-mono">Heartbeat Sync (5-min window)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1 flex items-center gap-2.5">
            <UsersIcon className="w-7 h-7 text-indigo-400" /> User Directory & Online Presence
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time heartbeat monitoring of active sessions, customer spending profiles, and role management
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span>{onlineCount} Online Now</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Users</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">{totalUsers}</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
            <UsersIcon className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Online (Active)</span>
            <span className="text-2xl font-black text-emerald-600 mt-1 block">{onlineCount}</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Administrators</span>
            <span className="text-2xl font-black text-purple-600 mt-1 block">{adminCount}</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Customers</span>
            <span className="text-2xl font-black text-blue-600 mt-1 block">{customerCount}</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-3">
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, email, phone, user ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </form>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
            <span>Role:</span>
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setPage(0); }}
              className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none"
            >
              <option value="ALL">All Roles</option>
              <option value="ADMIN">Administrator</option>
              <option value="CUSTOMER">Customer</option>
            </select>
          </div>

          <button
            onClick={() => { setSearchTerm(''); setPage(0); fetchUsers(); }}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-indigo-600' : ''}`} />
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20">
            <LoadingSpinner label="Querying user heartbeat sessions..." />
          </div>
        ) : users.length === 0 ? (
          <div className="p-16 text-center">
            <UsersIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No Users Found</h3>
            <p className="text-xs text-slate-400 mt-1">Try adjusting search parameters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                  <th className="p-4">User</th>
                  <th className="p-4">Presence</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Orders Placed</th>
                  <th className="p-4">Total Spend</th>
                  <th className="p-4">Last Active</th>
                  <th className="p-4 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {users.map((u) => (
                  <tr
                    key={u.id}
                    onClick={() => setSelectedUser(u)}
                    className="hover:bg-indigo-50/40 transition-colors cursor-pointer group"
                  >
                    {/* User Info */}
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{u.fullName || 'Anonymous User'}</div>
                      <div className="text-[11px] text-slate-400">{u.email}</div>
                    </td>

                    {/* Online Presence Indicator */}
                    <td className="p-4">
                      {u.isOnline ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-500 border border-slate-200">
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                          Offline
                        </span>
                      )}
                    </td>

                    {/* Role */}
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        u.role === 'ADMIN'
                          ? 'bg-purple-100 text-purple-700 border border-purple-200'
                          : 'bg-blue-100 text-blue-700 border border-blue-200'
                      }`}>
                        {u.role}
                      </span>
                    </td>

                    {/* Orders */}
                    <td className="p-4 font-bold text-slate-800">
                      {u.orderCount || 0} orders
                    </td>

                    {/* Spend */}
                    <td className="p-4 font-black text-slate-900">
                      ₹{u.totalSpend ? Number(u.totalSpend).toFixed(2) : '0.00'}
                    </td>

                    {/* Last Active */}
                    <td className="p-4 text-slate-400 text-[11px]">
                      {u.lastActive ? new Date(u.lastActive).toLocaleString() : 'N/A'}
                    </td>

                    {/* Action */}
                    <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedUser(u)}
                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition border border-indigo-100"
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
            Showing page <span className="font-bold text-slate-800">{page + 1}</span> of <span className="font-bold text-slate-800">{totalPages || 1}</span> ({totalElements} users)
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

      {/* Inspect User Drawer */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedUser(null)}
          />

          <div className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col z-10 animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div>
                <h3 className="font-black text-lg text-slate-900">{selectedUser.fullName}</h3>
                <p className="text-xs text-slate-500 font-mono">{selectedUser.id}</p>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Email:</span>
                  <span className="font-bold text-slate-800">{selectedUser.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <span className="font-medium text-slate-700">{selectedUser.phone || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Role:</span>
                  <span className="font-bold text-indigo-600">{selectedUser.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Presence Status:</span>
                  <span className={selectedUser.isOnline ? 'text-emerald-600 font-bold' : 'text-slate-500'}>
                    {selectedUser.isOnline ? 'Online Now' : 'Offline'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Registered:</span>
                  <span className="text-slate-700">{selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleDateString() : 'N/A'}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-2">
                <h4 className="font-bold text-indigo-950 uppercase tracking-wider text-[11px]">E-Commerce Activity</h4>
                <div className="flex justify-between text-indigo-900">
                  <span>Lifetime Orders:</span>
                  <span className="font-bold">{selectedUser.orderCount || 0}</span>
                </div>
                <div className="flex justify-between text-indigo-900">
                  <span>Total Net Spend:</span>
                  <span className="font-black">₹{selectedUser.totalSpend ? Number(selectedUser.totalSpend).toFixed(2) : '0.00'}</span>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50 text-right">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-6 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
