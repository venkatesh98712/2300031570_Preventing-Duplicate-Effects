import React, { useState, useEffect } from 'react';
import {
  Activity as ActivityIcon, Users, ShieldAlert, Radio, Clock,
  RefreshCw, Terminal, Send, CheckCircle2, AlertTriangle, Monitor,
  Wifi, Globe, ChevronRight, Layers, Database
} from 'lucide-react';
import { getAdminActivity } from '../../services/adminService';
import { LoadingSpinner } from '../../components/LoadingSpinner';

export const Activity = () => {
  const [activityData, setActivityData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('sessions');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchActivity = () => {
    getAdminActivity()
      .then((data) => {
        setActivityData(data);
        setLastUpdated(new Date());
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load activity:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchActivity();
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      fetchActivity();
    }, 5000);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const getBrowserFromUserAgent = (ua) => {
    if (!ua) return 'Browser / Client';
    if (ua.includes('Chrome')) return 'Chrome / WebKit';
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Safari')) return 'Safari';
    if (ua.includes('curl')) return 'cURL / CLI';
    if (ua.includes('Postman')) return 'Postman API';
    return 'Web Agent';
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-7 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-emerald-500/30 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Live Presence Stream
            </span>
            <span className="text-xs text-slate-400 font-mono">Heartbeat & Interceptions</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1 flex items-center gap-2.5">
            <ActivityIcon className="w-7 h-7 text-emerald-400" /> Online Presence & Activity Monitor
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time heartbeat session tracker, rapid hit interception stream, and transactional outbox event timeline
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 transition border ${
              autoRefresh
                ? 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40 shadow-sm'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${autoRefresh ? 'animate-pulse text-emerald-400' : ''}`} />
            <span>{autoRefresh ? 'Live (5s poll)' : 'Paused'}</span>
          </button>

          <button
            onClick={fetchActivity}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-2xl transition"
            title="Refresh now"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Online Users Right Now</span>
            <span className="text-2xl font-black text-emerald-600 mt-1 block">
              {activityData?.onlineUsersCount ?? 0}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Active Sessions</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">
              {activityData?.activeSessions?.length ?? 0}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Monitor className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Duplicate Interceptions</span>
            <span className="text-2xl font-black text-indigo-600 mt-1 block">
              {activityData?.totalInterceptions ?? 0}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Outbox Events Dispatched</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">
              {activityData?.outboxEvents?.length ?? 0}
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Send className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('sessions')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'sessions'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Active Browser Sessions</span>
          <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-500 text-white font-mono">
            {activityData?.activeSessions?.length || 0}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'audit'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Deduplication & Audit Interceptions</span>
          <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-600 text-white font-mono">
            {activityData?.auditLogs?.length || 0}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('outbox')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'outbox'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span>Outbox Pattern Events</span>
          <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-600 text-white font-mono">
            {activityData?.outboxEvents?.length || 0}
          </span>
        </button>
      </div>

      {/* Main Tab Content */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20">
            <LoadingSpinner label="Connecting to presence heartbeat stream..." />
          </div>
        ) : activeTab === 'sessions' ? (
          /* Tab 1: Active Sessions */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                  <th className="p-4">Session User</th>
                  <th className="p-4">Presence</th>
                  <th className="p-4">IP Address</th>
                  <th className="p-4">Client / Browser</th>
                  <th className="p-4">Session Token</th>
                  <th className="p-4 text-right">Last Heartbeat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {activityData?.activeSessions?.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{s.userName || s.userId}</div>
                      <div className="text-[11px] text-slate-400">{s.userEmail || 'Active Visitor'}</div>
                    </td>
                    <td className="p-4">
                      {s.isOnline ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-500 border border-slate-200">
                          Idle
                        </span>
                      )}
                    </td>
                    <td className="p-4 font-mono text-slate-600">
                      {s.ipAddress || '127.0.0.1'}
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-slate-800">{getBrowserFromUserAgent(s.userAgent)}</div>
                      <div className="text-[10px] text-slate-400 truncate max-w-[200px]">{s.userAgent}</div>
                    </td>
                    <td className="p-4 font-mono text-[11px] text-slate-500">
                      {s.sessionToken?.slice(0, 16)}...
                    </td>
                    <td className="p-4 text-right font-mono text-slate-500">
                      {s.lastHeartbeat ? new Date(s.lastHeartbeat).toLocaleTimeString() : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : activeTab === 'audit' ? (
          /* Tab 2: Audit Logs & Deduplication Stream */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                  <th className="p-4">Timestamp</th>
                  <th className="p-4">Interception Type</th>
                  <th className="p-4">Deduplication Proof</th>
                  <th className="p-4">Idempotency Key</th>
                  <th className="p-4">Payload Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {activityData?.auditLogs?.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4 text-slate-400 font-mono text-[11px]">
                      {log.createdAt ? new Date(log.createdAt).toLocaleTimeString() : 'N/A'}
                    </td>
                    <td className="p-4">
                      <span className="font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                        {log.actionType}
                      </span>
                    </td>
                    <td className="p-4">
                      {log.wasDeduplicated ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> DEDUPLICATED (0 Extra Charges)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          Fresh Creation
                        </span>
                      )}
                    </td>
                    <td className="p-4 font-mono text-[11px] text-slate-600">
                      {log.idempotencyKey}
                    </td>
                    <td className="p-4 font-mono text-[10px] text-slate-500 truncate max-w-xs">
                      {log.details || '{}'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Tab 3: Outbox Pattern Events */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                  <th className="p-4">Aggregate Type & ID</th>
                  <th className="p-4">Event Type</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Retries</th>
                  <th className="p-4">Payload</th>
                  <th className="p-4 text-right">Created At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {activityData?.outboxEvents?.map((evt) => (
                  <tr key={evt.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4 font-bold text-slate-800">
                      {evt.aggregateType} <span className="text-slate-400 font-mono">({evt.aggregateId})</span>
                    </td>
                    <td className="p-4 font-mono text-indigo-600 font-bold">
                      {evt.eventType}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        evt.status === 'PROCESSED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {evt.status}
                      </span>
                    </td>
                    <td className="p-4 font-mono font-bold text-slate-600">
                      {evt.retryCount || 0}
                    </td>
                    <td className="p-4 font-mono text-[10px] text-slate-500 truncate max-w-xs">
                      {evt.payload}
                    </td>
                    <td className="p-4 text-right text-slate-400 font-mono text-[11px]">
                      {evt.createdAt ? new Date(evt.createdAt).toLocaleTimeString() : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
