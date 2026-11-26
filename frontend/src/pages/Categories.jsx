import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../services/productService';

export const Categories = () => {
  return (
    <div className="space-y-8 pb-12">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl font-black text-slate-900">Grocery Categories</h1>
        <p className="text-xs text-slate-500">Browse fresh organic vegetables, fruits, dairy, bakery, and daily household essentials</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${cat.slug}`}
            className="bg-white p-8 rounded-3xl border border-slate-200/80 hover:border-brand-400 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center space-y-4"
          >
            <div className="w-20 h-20 rounded-2xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
              {cat.icon}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg group-hover:text-brand-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">Explore farm-fresh produce & items</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
