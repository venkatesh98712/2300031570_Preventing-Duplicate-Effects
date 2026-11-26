import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, MapPin, Phone } from 'lucide-react';

export const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
          <div className="w-16 h-16 rounded-full bg-brand-600 text-white font-bold text-2xl flex items-center justify-center shadow-md">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900">{user?.fullName || 'KL University Student'}</h1>
            <p className="text-xs text-slate-500">{user?.email || 'user@example.com'}</p>
            <span className="inline-block mt-1 bg-brand-100 text-brand-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
              Role: {user?.role || 'CUSTOMER'}
            </span>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <h3 className="font-bold text-slate-900 text-sm">Account Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-slate-400 block font-semibold mb-0.5">Phone Number</span>
              <span className="font-bold text-slate-800">+91 9123456789</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-slate-400 block font-semibold mb-0.5">Default Address</span>
              <span className="font-bold text-slate-800">KL University Area</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
