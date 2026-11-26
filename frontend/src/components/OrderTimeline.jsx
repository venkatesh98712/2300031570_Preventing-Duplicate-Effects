import React from 'react';
import { CheckCircle2, Clock, Circle, ArrowDown, ShieldCheck, RefreshCw } from 'lucide-react';

export const OrderTimeline = ({ order }) => {
  const steps = [
    { label: 'Order Placed', status: 'completed', key: 'placed' },
    { label: 'Inventory Reserved', status: 'completed', key: 'inventory' },
    { label: 'Payment Completed', status: 'completed', key: 'payment' },
    { label: 'Order Confirmed', status: 'completed', key: 'confirmed' },
    { label: 'Preparing', status: 'active', key: 'preparing' },
    { label: 'Shipped', status: 'pending', key: 'shipped' },
    { label: 'Delivered', status: 'pending', key: 'delivered' },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-slate-100 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">Workflow Tracked</span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">ORDER #{order.orderId || order.orderNumber || 'SC10001'}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Idempotency Verified
          </span>
          <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full border border-slate-200">
            Workflow: {order.workflowId || 'ecommerce-order-x82k'}
          </span>
        </div>
      </div>

      {/* Visual Timeline */}
      <div className="py-8 max-w-md mx-auto">
        <div className="relative space-y-6">
          {steps.map((step, idx) => {
            const isLast = idx === steps.length - 1;
            const isDone = step.status === 'completed';
            const isActive = step.status === 'active';

            return (
              <div key={step.key} className="relative flex items-center gap-4 group">
                
                {/* Node Icon */}
                <div className="relative z-10">
                  {isDone && (
                    <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                      <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                    </div>
                  )}
                  {isActive && (
                    <div className="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center shadow-lg shadow-brand-500/30 animate-pulse">
                      <Clock className="w-5 h-5" />
                    </div>
                  )}
                  {!isDone && !isActive && (
                    <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-slate-300 text-slate-400 flex items-center justify-center">
                      <Circle className="w-5 h-5" />
                    </div>
                  )}
                </div>

                {/* Text Label */}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-base font-bold ${isDone ? 'text-slate-900' : isActive ? 'text-brand-600' : 'text-slate-400'}`}>
                      {isDone && '✓ '}{isActive && '● '}{!isDone && !isActive && '○ '}{step.label}
                    </h4>
                    {isDone && <span className="text-[11px] font-semibold text-emerald-600">Success</span>}
                    {isActive && <span className="text-[11px] font-semibold text-brand-600 animate-pulse">In Progress</span>}
                  </div>
                </div>

                {/* Connecting vertical line */}
                {!isLast && (
                  <div className="absolute left-5 top-10 w-0.5 h-6 bg-slate-200 -ml-px z-0">
                    <div className={`w-full ${isDone ? 'bg-emerald-500' : 'bg-slate-200'} h-full transition-colors`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Workflow Metadata Footer */}
      <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Retry Count</span>
          <span className="text-sm font-black text-slate-800 flex items-center justify-center gap-1 mt-0.5">
            <RefreshCw className="w-3 h-3 text-slate-500" /> {order.retryCount || 1}
          </span>
        </div>
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Order Status</span>
          <span className="text-sm font-black text-emerald-600 mt-0.5 block">{order.status || 'PROCESSING'}</span>
        </div>
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Payment Status</span>
          <span className="text-sm font-black text-slate-800 mt-0.5 block">{order.paymentStatus || 'COMPLETED'}</span>
        </div>
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Shipment Status</span>
          <span className="text-sm font-black text-slate-800 mt-0.5 block">{order.shipmentStatus || 'PREPARING'}</span>
        </div>
      </div>
    </div>
  );
};
