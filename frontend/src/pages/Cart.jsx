import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Tag, Trash2, ArrowLeft, Bookmark, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartItem } from '../components/CartItem';

export const Cart = () => {
  const navigate = useNavigate();
  const {
    items,
    savedForLater,
    moveToCart,
    clearCart,
    subtotal,
    discount,
    deliveryFee,
    total,
    coupon,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState(null);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput);
    setCouponMessage(result);
  };

  if (items.length === 0 && savedForLater.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm my-8 max-w-lg mx-auto space-y-4">
        <div className="w-20 h-20 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto text-3xl">
          🛒
        </div>
        <h2 className="text-2xl font-black text-slate-900">Your Cart is Empty</h2>
        <p className="text-xs text-slate-500">Explore fresh groceries, vegetables, and daily essentials to fill your cart.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-extrabold px-6 py-3 rounded-2xl text-sm transition-all shadow-md"
        >
          <ShoppingBag className="w-4 h-4" /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Shopping Cart</h1>
          <p className="text-xs text-slate-500 mt-0.5">{items.length} items selected</p>
        </div>
        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs font-bold text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Cart
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Item List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          {/* Saved for Later Section */}
          {savedForLater.length > 0 && (
            <div className="pt-8 border-t border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-brand-600" /> Saved for Later ({savedForLater.length})
              </h3>
              <div className="space-y-3">
                {savedForLater.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <img src={p.imageUrl} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs">{p.name}</h4>
                        <p className="text-[11px] text-slate-500">₹{p.price} / {p.unit}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => moveToCart(p)}
                      className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition-colors"
                    >
                      Move to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Order Summary & Coupon Sidebar */}
        <div className="space-y-6">
          
          {/* Coupon Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Tag className="w-4 h-4 text-brand-600" /> Apply Coupon
            </h3>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Try SAFECART30"
                className="flex-1 bg-slate-50 text-slate-900 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:ring-2 focus:ring-brand-500 uppercase"
              />
              <button
                type="submit"
                className="bg-slate-900 hover:bg-brand-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors"
              >
                Apply
              </button>
            </form>

            {coupon && (
              <div className="bg-brand-50 border border-brand-200 p-2.5 rounded-xl text-xs text-brand-800 flex items-center justify-between">
                <span className="font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" /> Code <strong>{coupon.code}</strong> active (-₹{coupon.discountAmount})
                </span>
                <button onClick={removeCoupon} className="text-red-500 hover:underline font-bold text-[10px]">
                  Remove
                </button>
              </div>
            )}

            {couponMessage && !couponMessage.success && (
              <p className="text-xs text-red-500 font-medium">{couponMessage.message}</p>
            )}
          </div>

          {/* Price Breakdown Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
            <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">Cart Total</h3>
            
            <div className="space-y-2.5 text-sm">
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
                <span className="font-bold text-slate-900">
                  {deliveryFee === 0 ? <span className="text-brand-600">FREE</span> : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-3 flex justify-between items-baseline">
                <span className="text-base font-black text-slate-900">TOTAL</span>
                <span className="text-2xl font-black text-brand-700">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              disabled={items.length === 0}
              className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-extrabold py-4 px-6 rounded-2xl text-sm shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2 transition-all active:scale-95 mt-4"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
