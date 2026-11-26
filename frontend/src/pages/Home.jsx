import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Tag, Sparkles, ArrowRight, ShieldCheck, Truck, Clock, RefreshCw } from 'lucide-react';
import { CATEGORIES, getProducts } from '../services/productService';
import { ProductGrid } from '../components/ProductGrid';

export const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((res) => {
      setTrendingProducts(res.filter((p) => p.isTrending || p.isOffer).slice(0, 8));
      setLoading(false);
    });
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="space-y-12 pb-12">
      
      {/* HERO BANNER SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-brand-900 to-slate-900 text-white p-8 sm:p-14 border border-brand-500/20 shadow-2xl">
        {/* Background Overlay Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-brand-500/20 text-brand-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-brand-400/30 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Guaranteed Fresh &bull; Exactly-Once Workflow Execution</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Container-Native <br className="hidden sm:inline" />
            Workflow Execution Preventing <br className="hidden sm:inline" />
            Duplicate Side Effects
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-medium">
            Handpicked farm-fresh produce, dairy, bakery & daily staples backed by idempotent, container-native workflow protection.
          </p>

          {/* Large Hero Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto relative pt-2">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products (e.g. Apple, Milk, Bread, Rice)..."
                className="w-full bg-white text-slate-900 pl-5 pr-14 py-4 rounded-2xl shadow-xl focus:ring-4 focus:ring-brand-400/40 text-sm font-medium outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="absolute right-2 bg-brand-600 hover:bg-brand-700 text-white p-3 rounded-xl shadow-md transition-all active:scale-95"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/products"
              className="bg-brand-500 hover:bg-brand-600 text-white font-extrabold px-8 py-3.5 rounded-2xl text-sm shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 flex items-center gap-2 transition-all hover:scale-105"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>SHOP NOW</span>
            </Link>
            <Link
              to="/products?offer=true"
              className="bg-white/10 hover:bg-white/20 text-white font-extrabold px-8 py-3.5 rounded-2xl text-sm border border-white/20 backdrop-blur-md flex items-center gap-2 transition-all"
            >
              <Tag className="w-4 h-4 text-emerald-400" />
              <span>VIEW OFFERS</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs">Express Delivery</h4>
            <p className="text-[11px] text-slate-500">Under 30 mins to doorstep</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs">Idempotent Orders</h4>
            <p className="text-[11px] text-slate-500">Zero double-charge risk</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs">Argo Auto-Retry</h4>
            <p className="text-[11px] text-slate-500">Self-healing DAG steps</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs">Freshness Guarantee</h4>
            <p className="text-[11px] text-slate-500">100% farm organic fresh</p>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Categories</h2>
            <p className="text-xs text-slate-500">Explore fresh groceries by category</p>
          </div>
          <Link to="/products" className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="bg-white hover:bg-brand-50 p-4 rounded-2xl border border-slate-200/80 hover:border-brand-300 text-center transition-all group shadow-sm hover:shadow-md flex flex-col items-center justify-center gap-2"
            >
              <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{cat.icon}</span>
              <span className="font-bold text-slate-800 text-xs group-hover:text-brand-700">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* TRENDING PRODUCTS SECTION */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block">Handpicked Items</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Trending Products</h2>
          </div>
          <Link to="/products" className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            Explore Catalog <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Responsive Grid: Desktop (4), Tablet (3), Mobile (2) */}
        <ProductGrid products={trendingProducts} />
      </section>

    </div>
  );
};
