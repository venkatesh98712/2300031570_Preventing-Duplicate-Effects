import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getProducts } from '../services/productService';
import { ProductGrid } from '../components/ProductGrid';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const Wishlist = () => {
  const { wishlist } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner label="Loading wishlist..." />;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">Favorites</span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
            <Heart className="w-6 h-6 text-red-500 fill-current" /> My Wishlist
          </h1>
          <p className="text-xs text-slate-500 mt-1">{wishlist.length} saved products</p>
        </div>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm my-8 max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto text-2xl">
            ♡
          </div>
          <h3 className="text-xl font-bold text-slate-800">Your Wishlist is Empty</h3>
          <p className="text-xs text-slate-500">Save products to your wishlist while shopping to buy them later.</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-brand-600 text-white font-extrabold px-6 py-3 rounded-2xl text-sm"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <ProductGrid products={wishlistedProducts} />
      )}
    </div>
  );
};
