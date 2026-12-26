import React, { useState } from 'react';
import { MessageCircle, X, Zap, Snowflake, Droplets, Flame, ArrowRight } from 'lucide-react';
import { businessConfig } from '../data';

interface FloatingWhatsAppProps {
  hasCartItems?: boolean;
  hidden?: boolean;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  hasCartItems = false,
  hidden = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const rawPhone = (businessConfig.contacts[0] || '7500012911').replace(/\D/g, '');
  const waPhone = `91${rawPhone}`;

  if (hidden) return null;

  const openWhatsApp = (msg: string) => {
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${waPhone}?text=${encoded}`, '_blank');
    setIsOpen(false);
  };

  const quickOptions = [
    {
      label: 'AC Jet Wash / Repair',
      desc: 'Same-day cooling restore in Gaur City',
      icon: Snowflake,
      msg: 'Hello KS Electrical, I need AC Jet Wash / Repair in Gaur City / Noida Extension. Please share technician availability.'
    },
    {
      label: 'Kitchen Chimney Deep Cleaning',
      desc: 'Filter degreasing, blower & suction fix',
      icon: Flame,
      msg: 'Hello KS Electrical, I want to book Kitchen Chimney Deep Cleaning / Repair in Gaur City / Noida Extension. Please share available slot.'
    },
    {
      label: 'Geyser / RO Service',
      desc: 'Heating check, descaling & filter change',
      icon: Droplets,
      msg: 'Hello KS Electrical, I need Geyser / RO Water Purifier service and check-up in Gaur City / Noida Extension. Please confirm available slot.'
    },
    {
      label: '24x7 Emergency Electrician',
      desc: 'MCB tripping, wire burning, urgent visit',
      icon: Zap,
      msg: 'Hello KS Electrical, I need a 24x7 Emergency Electrician for an urgent electrical fault in my flat. Please dispatch quickly.'
    }
  ];

  return (
    <div
      className={`fixed ${
        hasCartItems ? 'bottom-36' : 'bottom-20'
      } right-4 md:bottom-6 md:right-6 z-40 font-sans select-none print:hidden transition-all duration-200`}
    >
      {/* Quick Action Popup Modal */}
      {isOpen && (
        <div className="mb-3 w-72 sm:w-80 bg-white border border-slate-200 rounded-2xl shadow-lg p-4 animate-in fade-in slide-in-from-bottom-4 duration-200 text-left">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold">
                <MessageCircle size={18} />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 leading-tight">Quick WhatsApp Help</h4>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Replies in ~5 mins
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp help"
              className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <X size={16} />
            </button>
          </div>

          <p className="text-[11px] text-slate-600 font-medium mb-3">
            Choose your requirement for 1-click WhatsApp booking:
          </p>

          <div className="space-y-1.5 mb-3">
            {quickOptions.map((opt, idx) => {
              const Icon = opt.icon;
              return (
                <button
                  key={idx}
                  onClick={() => openWhatsApp(opt.msg)}
                  className="w-full text-left p-2.5 rounded-xl border border-slate-100 hover:border-emerald-200 bg-slate-50/70 hover:bg-emerald-50/50 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-emerald-600 flex items-center justify-center shrink-0">
                      <Icon size={14} />
                    </div>
                    <div>
                      <div className="text-[11px] font-black text-slate-800 group-hover:text-emerald-700">
                        {opt.label}
                      </div>
                      <div className="text-[9px] text-slate-400 font-medium leading-tight">
                        {opt.desc}
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={12} className="text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                </button>
              );
            })}
          </div>

          <button
            onClick={() => openWhatsApp('Hello KS Electrical & AC Services, I need assistance with home services in Noida Extension.')}
            className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <MessageCircle size={14} />
            <span>Open Direct WhatsApp Chat</span>
          </button>
        </div>
      )}

      {/* Floating Action Button (Positioned cleanly above mobile Bottom Nav) */}
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        aria-label="Contact on WhatsApp"
        className="min-w-[44px] min-h-[44px] w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-md md:shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer relative group"
      >
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 md:w-3.5 md:h-3.5 bg-red-500 border-2 border-white rounded-full"></span>
        <MessageCircle className="w-5 h-5 md:w-7 md:h-7 text-white drop-shadow-sm" />
      </button>
    </div>
  );
};
