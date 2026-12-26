import React from 'react';
import { PhoneCall, AlertTriangle, X, Check } from 'lucide-react';

interface PriceConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  helplinePhone?: string;
}

export const PriceConfirmationModal: React.FC<PriceConfirmationModalProps> = ({
  isOpen,
  onClose,
  helplinePhone = '+917500012911'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/70 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-lg border border-amber-200 overflow-hidden transform animate-in zoom-in-95 duration-200 text-left font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600" />

        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-full text-slate-500 hover:text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close price confirmation dialog"
        >
          <span className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center">
            <X size={16} />
          </span>
        </button>

        <div className="p-6 sm:p-7 space-y-5">
          <div className="flex items-start space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shrink-0 shadow-sm">
              <AlertTriangle size={24} className="stroke-[2.5]" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-100/80 text-amber-800 text-[10px] font-black uppercase tracking-wider">
                Important Notice
              </div>
              <h3 className="text-lg font-black text-slate-900 leading-tight mt-1">
                Please Confirm Final Price on Phone
              </h3>
              <p className="text-xs font-bold text-slate-500">
                Before service work begins
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1.5 text-slate-700">
            <p className="text-xs font-medium leading-relaxed">
              Your service request has been received. Please <strong>call our helpline or confirm with the technician</strong> to verify the exact final price based on on-site inspection before work begins.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            <a
              href={`tel:${helplinePhone}`}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-black text-sm rounded-2xl shadow-lg shadow-emerald-600/25 transition-all duration-150 hover:scale-[1.01] active:scale-[0.98] cursor-pointer text-center"
            >
              <PhoneCall size={18} className="animate-pulse" />
              <span>Call to Confirm Price ({helplinePhone})</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-2xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Check size={14} />
              <span>Got it, Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
