import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  const isError = toast.type === 'error';
  const isInfo = toast.type === 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-lg shadow-2xl border border-white/15 bg-[#0B0B0B] text-white text-sm font-medium animate-fade-in"
    >
      {isError ? (
        <AlertCircle className="w-4 h-4 text-[#E50914] shrink-0" />
      ) : isInfo ? (
        <Info className="w-4 h-4 text-neutral-300 shrink-0" />
      ) : (
        <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0" />
      )}
      <span>{toast.message}</span>
    </div>
  );
}
