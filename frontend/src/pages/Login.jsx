import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { ShieldCheck, User, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('password123');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = await login(email, password);
    const destination = location.state?.from?.pathname || (user.role === 'ADMIN' ? '/admin' : '/');
    navigate(destination, { replace: true });
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center mx-auto shadow-md shadow-brand-500/20">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-slate-900">Welcome Back</h1>
          <p className="text-xs text-slate-500">Sign in to access your SafeCart account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 pl-10 pr-4 py-3 rounded-2xl border border-slate-200 text-xs font-medium outline-none focus:ring-2 focus:ring-brand-500"
              />
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 pl-10 pr-4 py-3 rounded-2xl border border-slate-200 text-xs font-medium outline-none focus:ring-2 focus:ring-brand-500"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl text-xs shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2 transition-all"
          >
            <span>SIGN IN</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Login Buttons */}
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <p className="text-[11px] text-slate-400 font-bold uppercase text-center">Quick Demo Login</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={async () => {
                setEmail('user@example.com');
                const user = await login('user@example.com', 'pass');
                const destination = location.state?.from?.pathname || (user.role === 'ADMIN' ? '/admin' : '/');
                navigate(destination, { replace: true });
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 rounded-xl text-xs"
              type="button"
            >
              Customer Login
            </button>
            <button
              onClick={async () => {
                setEmail('admin@safecart.io');
                const user = await login('admin@safecart.io', 'pass');
                const destination = location.state?.from?.pathname || (user.role === 'ADMIN' ? '/admin' : '/');
                navigate(destination, { replace: true });
              }}
              className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold py-2 rounded-xl text-xs"
              type="button"
            >
              Admin Login
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

