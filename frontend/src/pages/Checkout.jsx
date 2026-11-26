import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MapPin, CreditCard, CheckCircle2, ArrowRight, Lock, Zap, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { generateIdempotencyKey, placeOrder } from '../services/orderService';

export const Checkout = () => {
  const navigate = useNavigate();
  const { items, total, subtotal, discount, deliveryFee, clearCart } = useCart();

  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('MOCK');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [deduplicationLog, setDeduplicationLog] = useState(null);

  // Address Form State
  const [address, setAddress] = useState({
    recipientName: '',
    phone: '',
    streetAddress: '',
    city: '',
    state: '',
    pincode: ''
  });

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    // Generate constant idempotency key for this checkout attempt
    const key = generateIdempotencyKey('USER101');
    setIdempotencyKey(key);
  }, []);

  const handlePlaceOrder = async () => {
    setClickCount((prev) => prev + 1);
    
    if (isSubmitting) {
      console.log(`[SafeCart UI] Rapid click detected! (Click #${clickCount + 1}). Reusing Idempotency-Key ${idempotencyKey}`);
      return;
    }

    setIsSubmitting(true);

    try {
      // Validate address
      if (!address.recipientName || !address.phone || !address.streetAddress || !address.city || !address.state || !address.pincode) {
        alert("Please fill in all address details.");
        setIsSubmitting(false);
        return;
      }

      const orderPayload = {
        items,
        total,
        subtotal,
        discount,
        deliveryFee,
        paymentMethod,
        address
      };

      const response = await placeOrder(orderPayload, idempotencyKey);

      setDeduplicationLog({
        key: idempotencyKey,
        orderId: response.orderId,
        workflowId: response.workflowId,
      });

      // Clear cart & redirect to order tracking after 1.5 seconds so user sees idempotency confirmation banner
      setTimeout(() => {
        clearCart();
        navigate(`/orders/${response.orderId}`);
      }, 1400);

    } catch (err) {
      console.error('Order placement failed:', err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Top Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">Step 4 of 4 &bull; Checkout</span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Order Checkout</h1>
        </div>
        <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Idempotency Protected</span>
        </div>
      </div>

      {/* Idempotency Key Live Badge */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-slate-300">Generated Idempotency Header:</span>
          <code className="bg-slate-800 text-brand-300 font-mono px-2.5 py-1 rounded border border-slate-700">
            {idempotencyKey || 'ORDER-USER101-20260817-ABC123'}
          </code>
        </div>
        <span className="text-slate-400 text-[11px]">Deduplicates rapid duplicate clicks</span>
      </div>

      {/* Main Form Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Step Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Step 1: Address */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2 border-b border-slate-100 pb-3">
              <MapPin className="w-4 h-4 text-brand-600" /> 1. Shipping Address
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Recipient Name *</label>
                <input type="text" name="recipientName" value={address.recipientName} onChange={handleAddressChange} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="e.g. John Doe" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Phone Number *</label>
                <input type="text" name="phone" value={address.phone} onChange={handleAddressChange} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="e.g. +91 9876543210" />
              </div>
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-700">Street Address *</label>
                <input type="text" name="streetAddress" value={address.streetAddress} onChange={handleAddressChange} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="House/Flat No., Street Name" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">City *</label>
                <input type="text" name="city" value={address.city} onChange={handleAddressChange} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="e.g. Mumbai" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">State *</label>
                <input type="text" name="state" value={address.state} onChange={handleAddressChange} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="e.g. Maharashtra" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Pincode *</label>
                <input type="text" name="pincode" value={address.pincode} onChange={handleAddressChange} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500" placeholder="e.g. 400001" />
              </div>
            </div>
          </div>

          {/* Step 2: Payment Method */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2 border-b border-slate-100 pb-3">
              <CreditCard className="w-4 h-4 text-brand-600" /> 2. Select Payment Method
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'UPI', label: 'UPI (GPay/PhonePe)', icon: '📱' },
                { id: 'CARD', label: 'Credit/Debit Card', icon: '💳' },
                { id: 'COD', label: 'Cash on Delivery', icon: '💵' },
                { id: 'MOCK', label: 'Mock Payment (Fast)', icon: '⚡' },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-3.5 rounded-2xl border text-left text-xs font-bold flex items-center gap-3 transition-all ${
                    paymentMethod === method.id
                      ? 'bg-brand-50 border-brand-500 text-brand-800 shadow-sm ring-2 ring-brand-500/20'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xl">{method.icon}</span>
                  <span>{method.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Deduplication Live Alert */}
          {deduplicationLog && (
            <div className="bg-emerald-900 text-white p-5 rounded-3xl space-y-2 border border-emerald-700 shadow-xl animate-pulse">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" /> Idempotent Response Created!
              </div>
              <p className="text-xs text-slate-200">
                Order <strong>#{deduplicationLog.orderId}</strong> created successfully under Workflow <code>{deduplicationLog.workflowId}</code>.
              </p>
              <p className="text-[11px] text-emerald-400">
                Identical concurrent clicks: {clickCount} intercepted & deduplicated (0 Duplicate Side Effects). Redirecting to order tracking...
              </p>
            </div>
          )}
        </div>

        {/* Order Summary Column */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4 h-fit">
          <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">Order Total</h3>
          
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-bold text-slate-900">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-emerald-600">
              <span>Discount</span>
              <span className="font-bold">- ₹{discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery</span>
              <span className="font-bold text-slate-900">{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
            <div className="border-t border-slate-100 pt-3 flex justify-between items-baseline text-slate-900">
              <span className="text-sm font-black">Order Total:</span>
              <span className="text-2xl font-black text-brand-700">₹{total.toFixed(2)}</span>
            </div>
          </div>

          {/* Place Order CTA Button */}
          <button
            onClick={handlePlaceOrder}
            disabled={isSubmitting}
            className="w-full bg-slate-900 hover:bg-brand-600 text-white font-black py-4 px-6 rounded-2xl text-sm shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-75"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-brand-400" />
                <span>Processing Order... ({clickCount} clicks)</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 text-brand-400" />
                <span>PLACE ORDER</span>
              </>
            )}
          </button>

          {clickCount > 1 && (
            <p className="text-[11px] text-center font-semibold text-brand-600">
              ⚠️ {clickCount} rapid clicks detected — deduplicated by Idempotency Key!
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
