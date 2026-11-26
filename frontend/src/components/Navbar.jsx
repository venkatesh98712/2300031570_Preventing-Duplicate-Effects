import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, Search, User, ShieldCheck, Tag, Package, Menu, X, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItemCount, wishlist } = useCart();
  const { user, logout, switchRole, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-brand-800 to-emerald-900 text-white text-xs py-1.5 px-4">
        <div className="max-[#1280px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 font-medium">
            <span className="bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border border-brand-400/30">Container Native</span>
            <span>Workflow Engine Active &bull; Exactly-Once Execution Guaranteed</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <button 
              onClick={() => switchRole(isAdmin ? 'CUSTOMER' : 'ADMIN')} 
              className="hover:text-white underline text-[11px] flex items-center gap-1 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-brand-400" />
              Switch to {isAdmin ? 'Customer View' : 'Admin Portal'}
            </button>
            <span className="text-slate-600">|</span>
            <span>Helpline: +91 1800-SAFECART</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-emerald-700 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900 flex items-center">
                Safe<span className="text-brand-600">Cart</span>
              </span>
              <span className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest -mt-1">Grocery & Reliability</span>
            </div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-lg relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fresh vegetables, fruits, milk, bread..."
              className="w-full bg-slate-100 hover:bg-slate-100/80 focus:bg-white text-slate-900 pl-4 pr-10 py-2.5 rounded-full border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm outline-none transition-all placeholder:text-slate-400"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-600 p-1">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Right Action Icons */}
          <div className="hidden lg:flex items-center gap-6">
            <Link to="/products" className="text-slate-700 hover:text-brand-600 font-medium text-sm transition-colors">
              Categories
            </Link>
            <Link to="/products?offer=true" className="text-slate-700 hover:text-brand-600 font-medium text-sm flex items-center gap-1 transition-colors">
              <Tag className="w-4 h-4 text-emerald-600" />
              Offers
            </Link>
            <Link to="/orders" className="text-slate-700 hover:text-brand-600 font-medium text-sm flex items-center gap-1 transition-colors">
              <Package className="w-4 h-4 text-slate-500" />
              Orders
            </Link>
            <Link to="/wishlist" className="relative text-slate-700 hover:text-brand-600 p-1 transition-colors">
              <Heart className="w-6 h-6" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <Link to="/cart" className="relative bg-slate-900 hover:bg-brand-700 text-white px-4 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition-all group">
              <ShoppingCart className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Cart</span>
              <span className="bg-brand-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItemCount}
              </span>
            </Link>

            {/* Admin Dashboard shortcut & AI Assistant */}
            {isAdmin && (
              <div className="flex items-center gap-2">
                <Link to="/admin" className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 px-3 py-1.5 rounded-full font-bold text-xs flex items-center gap-1.5 transition-colors border border-emerald-300">
                  <LayoutDashboard className="w-3.5 h-3.5 text-emerald-700" />
                  Dashboard
                </Link>
                <Link to="/admin/orders" className="text-slate-700 hover:text-indigo-600 font-bold text-xs">
                  Orders
                </Link>
                <Link to="/admin/payments" className="text-slate-700 hover:text-emerald-600 font-bold text-xs">
                  Payments
                </Link>
                <Link to="/admin/users" className="text-slate-700 hover:text-purple-600 font-bold text-xs">
                  Users
                </Link>
                <Link to="/admin/activity" className="text-slate-700 hover:text-brand-600 font-bold text-xs">
                  Activity
                </Link>
              </div>
            )}

            {/* Profile Dropdown */}
            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-xs border border-brand-300">
                  {user.fullName.charAt(0)}
                </div>
                <button onClick={logout} className="text-xs text-slate-500 hover:text-red-600 font-medium">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-slate-700 hover:text-brand-600 font-medium text-sm flex items-center gap-1">
                <User className="w-4 h-4" /> Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <Link to="/cart" className="relative p-2 text-slate-700">
              <ShoppingCart className="w-6 h-6" />
              {totalItemCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItemCount}
                </span>
              )}
            </Link>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-700">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-slate-100 text-slate-900 pl-4 pr-10 py-2 rounded-lg text-sm"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Search className="w-4 h-4" />
            </button>
          </form>
          <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-medium border-b border-slate-100">
            Products & Categories
          </Link>
          <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-medium border-b border-slate-100">
            My Orders & Tracking
          </Link>
          <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-medium border-b border-slate-100">
            Wishlist ({wishlist.length})
          </Link>
          {isAdmin && (
            <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-emerald-700 font-bold border-b border-slate-100">
              Admin & Research Panel
            </Link>
          )}
        </div>
      )}
    </header>
  );
};
