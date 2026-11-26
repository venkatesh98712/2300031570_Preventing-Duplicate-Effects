import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingSpinner = ({ label = 'Loading SafeCart...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-slate-500 min-h-[300px]">
      <Loader2 className="w-10 h-10 animate-spin text-brand-600 mb-3" />
      <span className="text-sm font-semibold text-slate-700">{label}</span>
    </div>
  );
};
