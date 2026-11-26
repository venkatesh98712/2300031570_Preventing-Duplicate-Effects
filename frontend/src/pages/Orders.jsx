import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight, Clock, ShieldCheck, XCircle } from 'lucide-react';
import { getAllOrders, cancelOrder, deleteOrderUser } from '../services/orderService';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    setLoading(true);
    getAllOrders()
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleCancelOrder = async (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      try {
        await cancelOrder(orderId);
        fetchOrders();
      } catch (err) {
        alert(err.message || "Failed to cancel order");
      }
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (window.confirm("Are you sure you want to permanently delete this cancelled order?")) {
      try {
        await deleteOrderUser(orderId);
        fetchOrders();
      } catch (err) {
        alert(err.message || "Failed to delete order");
      }
    }
  };

  if (loading) return <LoadingSpinner label="Loading orders..." />;

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">History & Tracking</span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">My Orders</h1>
        </div>
      </div>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="text-slate-500 text-center py-12">No orders found.</div>
        ) : orders.map((ord) => (
          <div key={ord.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-brand-300 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h3 className="font-extrabold text-slate-900 text-base">{ord.orderNumber}</h3>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                  ord.status === 'CANCELLED' 
                    ? 'bg-red-100 text-red-800 border-red-300' 
                    : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                }`}>
                  {ord.status}
                </span>
              </div>
              <p className="text-xs text-slate-500">Placed on {new Date(ord.createdAt).toLocaleString()} &bull; {ord.items?.length || 0} items</p>
              <div className="text-[11px] text-slate-400 font-mono">Workflow DAG: {ord.workflowId}</div>
            </div>

            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
              <span className="text-xl font-black text-slate-900">₹{ord.total?.toFixed(2)}</span>
              <div className="flex items-center gap-2">
                {ord.status === 'CANCELLED' ? (
                  <button
                    onClick={() => handleDeleteOrder(ord.id)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors border border-slate-300"
                  >
                    <span>Delete</span>
                  </button>
                ) : ord.status !== 'DELIVERED' && (
                  <button
                    onClick={() => handleCancelOrder(ord.id)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors border border-red-200"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Cancel</span>
                  </button>
                )}
                <Link
                  to={`/orders/${ord.orderNumber}`}
                  className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>Track Workflow</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
