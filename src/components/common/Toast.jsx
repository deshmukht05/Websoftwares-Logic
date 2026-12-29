import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message, tone = 'success' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold flex items-center gap-2 ws-animate-fade ${
        tone === 'info' ? 'bg-slate-900 text-white' : 'bg-emerald-600 text-white'
      }`}
    >
      <CheckCircle2 className="w-4 h-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
