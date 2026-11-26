import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ArrowUpDown, Check } from 'lucide-react';
import { CATEGORIES, getProducts } from '../services/productService';
import { ProductGrid } from '../components/ProductGrid';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'all';
  const isOffer = searchParams.get('offer') === 'true';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('popular');
  
  // Advanced Filter States
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    setLoading(true);
    getProducts(selectedCategory).then((data) => {
      let result = [...data];
      if (isOffer) {
        result = result.filter((p) => p.isOffer);
      }

      // Apply Advanced Filters
      if (minPrice) result = result.filter((p) => p.price >= parseFloat(minPrice));
      if (maxPrice) result = result.filter((p) => p.price <= parseFloat(maxPrice));
      if (minRating > 0) result = result.filter((p) => p.rating >= minRating);
      if (inStockOnly) result = result.filter((p) => p.inStock);

      if (sortBy === 'price-low') {
        result.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-high') {
        result.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'rating') {
        result.sort((a, b) => b.rating - a.rating);
      }
      setProducts(result);
      setLoading(false);
    });
  }, [selectedCategory, isOffer, sortBy, minPrice, maxPrice, minRating, inStockOnly]);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">SafeCart Marketplace</span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 capitalize">
            {selectedCategory === 'all' ? 'All Products' : selectedCategory}
          </h1>
          <p className="text-xs text-slate-500 mt-1">Showing {products.length} fresh quality grocery items</p>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-100 text-slate-800 text-xs font-bold py-2 px-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Main Filter Sidebar & Product Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm h-fit space-y-8">
          
          {/* Categories */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-bold text-sm">
              <Filter className="w-4 h-4 text-brand-600" />
              <span>Categories</span>
            </div>

            <div className="space-y-1">
              <button
                onClick={() => setSearchParams({})}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>All Categories</span>
                <span className="text-[10px] opacity-75">8</span>
              </button>

              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSearchParams({ category: cat.slug })}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-bold text-sm">
              <span>Price Range</span>
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                placeholder="Min ₹" 
                value={minPrice} 
                onChange={(e) => setMinPrice(e.target.value)} 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-medium outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-400" 
              />
              <span className="text-slate-400 text-xs font-bold">-</span>
              <input 
                type="number" 
                placeholder="Max ₹" 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(e.target.value)} 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-medium outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-400" 
              />
            </div>
          </div>

          {/* Customer Ratings Filter */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-bold text-sm">
              <span>Customer Ratings</span>
            </div>
            <div className="space-y-3">
              {[4, 3].map((rating) => (
                <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shadow-sm ${minRating === rating ? 'bg-brand-500 border-brand-500' : 'bg-slate-50 border-slate-300 group-hover:border-brand-400'}`}>
                    {minRating === rating && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                  </div>
                  <input type="checkbox" className="hidden" checked={minRating === rating} onChange={() => setMinRating(minRating === rating ? 0 : rating)} />
                  <div className="flex items-center gap-1 text-sm text-slate-700">
                    <span className="font-bold">{rating}★</span> <span className="text-xs text-slate-500 font-medium">& above</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Availability Filter */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-bold text-sm">
              <span>Availability</span>
            </div>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shadow-sm ${inStockOnly ? 'bg-brand-500 border-brand-500' : 'bg-slate-50 border-slate-300 group-hover:border-brand-400'}`}>
                {inStockOnly && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
              </div>
              <input type="checkbox" className="hidden" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
              <span className="text-sm text-slate-700 font-bold">In Stock Only</span>
            </label>
          </div>

        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3">
          {loading ? <LoadingSpinner label="Loading grocery items..." /> : <ProductGrid products={products} />}
        </div>

      </div>
    </div>
  );
};
