import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="bg-gradient-to-b from-white to-slate-50/80 rounded-3xl border border-slate-100 shadow-md hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      
      {/* Top Image Section */}
      <div className="relative aspect-square bg-gradient-to-tr from-brand-50 to-indigo-50/50 overflow-hidden p-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700 ease-in-out shadow-sm"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          {product.isOffer && (
            <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
              OFFER
            </span>
          )}
          {product.isTrending && (
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
              TRENDING
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all z-10 ${
            isWishlisted
              ? 'bg-rose-100 text-rose-500 border border-rose-200 shadow-md hover:scale-110'
              : 'bg-white/90 text-slate-400 hover:text-rose-500 hover:bg-white shadow-sm hover:scale-110'
          }`}
          title="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Rating overlay */}
        <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-bold shadow-lg z-10">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span>{product.rating || 4.8}</span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600 block mb-1.5">
            {product.categoryName || 'Grocery'}
          </span>
          <Link to={`/products/${product.id}`} className="block group/link">
            <h3 className="font-bold text-slate-900 text-[15px] group-hover/link:text-brand-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100/80 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black text-slate-900">₹{product.price}</span>
              <span className="text-xs text-slate-400 font-semibold">/ {product.unit}</span>
            </div>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[11px] font-medium text-slate-400 line-through decoration-slate-300">₹{product.originalPrice}</span>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            className="bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-indigo-600 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 shadow-md shadow-brand-500/30 hover:shadow-lg hover:shadow-brand-500/40"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

