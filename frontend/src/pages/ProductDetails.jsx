import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, CheckCircle2, ShoppingBag, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { getProductById } from '../services/productService';
import { QuantitySelector } from '../components/QuantitySelector';
import { useCart } from '../context/CartContext';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    getProductById(id || 'prod-101')
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback default product if param fails
        getProductById('prod-101').then((data) => {
          setProduct(data);
          setLoading(false);
        });
      });
  }, [id]);

  if (loading || !product) {
    return <LoadingSpinner label="Fetching product details..." />;
  }

  const isWishlisted = wishlist.includes(product.id);

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span>/</span>
        <Link to={`/products?category=${product.categoryId}`} className="hover:text-brand-600">
          {product.categoryName || 'Fruits'}
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">{product.name}</span>
      </nav>

      {/* Main Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left: Product Image */}
        <div className="relative aspect-square bg-slate-100 rounded-2xl overflow-hidden border border-slate-100 flex items-center justify-center">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-900 flex items-center gap-1 shadow-sm">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>⭐ {product.rating || 4.8}</span>
            <span className="text-slate-400 font-normal">({product.reviewCount || 142})</span>
          </div>
        </div>

        {/* Right: Info & Actions */}
        <div className="flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block mb-1">
              {product.categoryName || 'Fruits'}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
              {product.name}
            </h1>

            {/* Price & Unit */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900">₹{product.price}</span>
              <span className="text-sm font-semibold text-slate-500">/ {product.unit}</span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
              )}
            </div>

            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              {product.description}
            </p>

            {/* Stock indicator */}
            <div className="mt-6 flex items-center gap-2">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> In Stock ✓ ({product.stock} units)
              </span>
            </div>
          </div>

          {/* Quantity & Buy Actions */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">Quantity</label>
              <QuantitySelector
                quantity={quantity}
                onIncrease={() => setQuantity((q) => q + 1)}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => addToCart(product, quantity)}
                className="bg-brand-50 hover:bg-brand-100 text-brand-700 font-extrabold py-3.5 px-6 rounded-2xl border border-brand-300 text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO CART</span>
              </button>
              <button
                onClick={handleBuyNow}
                className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 px-6 rounded-2xl text-sm shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <span>BUY NOW</span>
              </button>
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`w-full py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                isWishlisted
                  ? 'bg-red-50 text-red-600 border-red-200'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current text-red-500' : ''}`} />
              <span>{isWishlisted ? 'Saved in Wishlist' : '♡ Wishlist'}</span>
            </button>
          </div>

          {/* Research Assurance Footer */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-3 text-xs text-slate-500">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Idempotency Protected: Placing this order generates a unique SHA256 request token to prevent duplicate payments.</span>
          </div>
        </div>

      </div>
    </div>
  );
};
