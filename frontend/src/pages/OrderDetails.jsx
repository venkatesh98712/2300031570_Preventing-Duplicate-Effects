import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrderById, cancelOrder } from '../services/orderService';
import { OrderTimeline } from '../components/OrderTimeline';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ArrowLeft, Package, ShieldCheck, MapPin, CreditCard, XCircle } from 'lucide-react';

export const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    setLoading(true);
    getOrderById(id || 'SC-10001').then((res) => {
      setOrder(res);
      setLoading(false);
    });
  }, [id]);

  const handleCancelOrder = async () => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      setCancelling(true);
      try {
        const updatedOrder = await cancelOrder(order.id);
        setOrder({ ...order, status: updatedOrder.status });
      } catch (err) {
        alert(err.message || "Failed to cancel order");
      } finally {
        setCancelling(false);
      }
    }
  };

  if (loading || !order) {
    return <LoadingSpinner label="Loading order workflow..." />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <Link to="/orders" className="text-xs font-bold text-slate-500 hover:text-brand-600 flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to My Orders
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold text-slate-400">Order Ref: {order.orderId || order.orderNumber}</span>
          {order.status === 'CANCELLED' && (
            <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-red-300">
              CANCELLED
            </span>
          )}
        </div>
      </div>

      {/* Visual Timeline Component */}
      <OrderTimeline order={order} />

      {/* Customer Information */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <ShieldCheck className="w-5 h-5 text-brand-600" /> Customer & Delivery Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-2">
            <h4 className="font-bold text-slate-500 text-xs uppercase tracking-wider">Customer Info</h4>
            <div className="font-medium text-slate-900">{order.user?.fullName || 'N/A'}</div>
            <div className="text-slate-600">{order.user?.email || 'N/A'}</div>
            <div className="text-slate-600">{order.user?.phone || 'N/A'}</div>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-slate-500 text-xs uppercase tracking-wider">Delivery Address</h4>
            <div className="font-medium text-slate-900">{order.address?.recipientName || 'N/A'}</div>
            <div className="text-slate-600">{order.address?.streetAddress || 'N/A'}</div>
            <div className="text-slate-600">{order.address?.city}, {order.address?.state} {order.address?.pincode}</div>
            <div className="text-slate-600 text-xs flex items-center gap-1 mt-1"><MapPin className="w-3 h-3"/> {order.address?.title}</div>
          </div>
        </div>
      </div>

      {/* Order Items Breakdown */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Package className="w-5 h-5 text-brand-600" /> Order Items Summary
        </h3>

        <div className="divide-y divide-slate-100">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800">{item.name} x {item.quantity}</span>
              <span className="font-black text-slate-900">₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-1.5 text-xs text-right">
          <div className="text-slate-500">Subtotal: <span className="font-bold text-slate-800">₹{order.subtotal}</span></div>
          <div className="text-emerald-600">Discount: <span className="font-bold">- ₹{order.discount}</span></div>
          <div className="text-slate-500">Delivery: <span className="font-bold text-slate-800">₹{order.deliveryFee}</span></div>
          <div className="text-sm font-black text-slate-900 pt-2">Order Total: ₹{order.total}</div>
        </div>

        {/* Cancellation Section */}
        {order.status !== 'DELIVERED' && order.status !== 'CANCELLED' && (
          <div className="border-t border-slate-100 pt-6 mt-4 flex justify-end">
            <button
              onClick={handleCancelOrder}
              disabled={cancelling}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 rounded-xl font-bold text-xs transition-colors border border-red-200 disabled:opacity-50"
            >
              <XCircle className="w-4 h-4" />
              {cancelling ? 'Cancelling...' : 'Cancel Order'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
