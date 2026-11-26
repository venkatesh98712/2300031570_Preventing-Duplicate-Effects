import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../services/productService';
import { ProductGrid } from '../components/ProductGrid';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProducts(null, query).then((res) => {
      setProducts(res);
      setLoading(false);
    });
  }, [query]);

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">Search Results</span>
        <h1 className="text-2xl font-black text-slate-900 mt-1">
          {query ? `Results for "${query}"` : 'All Products'}
        </h1>
        <p className="text-xs text-slate-500 mt-1">Found {products.length} matching products</p>
      </div>

      {loading ? <LoadingSpinner label="Searching products..." /> : <ProductGrid products={products} />}
    </div>
  );
};
