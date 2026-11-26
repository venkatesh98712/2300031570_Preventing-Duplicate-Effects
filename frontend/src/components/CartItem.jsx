import React from 'react';
import { Trash2, Bookmark } from 'lucide-react';
import { QuantitySelector } from './QuantitySelector';
import { useCart } from '../context/CartContext';

export const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart, saveForLater } = useCart();

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:border-brand-300 transition-all">
      <div className="flex items-center gap-4">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl bg-slate-100 border border-slate-100 shrink-0"
        />
        <div>
          <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">{item.name}</h4>
          <p className="text-xs text-slate-500 mt-0.5">₹{item.price} / {item.unit}</p>
          <div className="flex items-center gap-3 mt-2 text-xs">
            <button
              onClick={() => saveForLater(item)}
              className="text-slate-500 hover:text-brand-600 font-medium flex items-center gap-1 transition-colors"
            >
              <Bookmark className="w-3.5 h-3.5" /> Save for later
            </button>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-700 font-medium flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Remove
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
        <QuantitySelector
          quantity={item.quantity}
          onIncrease={() => updateQuantity(item.id, 1)}
          onDecrease={() => updateQuantity(item.id, -1)}
        />
        <div className="text-right">
          <span className="text-base font-black text-slate-900 block">
            ₹{(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};
