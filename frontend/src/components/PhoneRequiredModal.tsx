import React, { useState } from 'react';
import { Phone, ShieldCheck, Loader, LogOut, AlertCircle } from 'lucide-react';
import { saveUserPhoneProfile, isValidIndianPhone } from '../firebase';

interface PhoneRequiredModalProps {
  isOpen: boolean;
  uid: string;
  name: string;
  email: string;
  photoUrl?: string;
  address?: string;
  onPhoneSaved: (phone: string) => void;
  onSignOut: () => void;
}

/**
 * Non-dismissible compulsory mobile number capture modal shown after Google Sign-In
 * whenever a customer's UID does not yet have a valid 10-digit Indian phone (6-9).
 */
export const PhoneRequiredModal: React.FC<PhoneRequiredModalProps> = ({
  isOpen,
  uid,
  name,
  email,
  photoUrl,
  address,
  onPhoneSaved,
  onSignOut,
}) => {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '').slice(0, 10);

    if (!isValidIndianPhone(cleanPhone)) {
      setError('Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await saveUserPhoneProfile({
        uid,
        name,
        email,
        phone: cleanPhone,
        photoUrl,
        address,
      });
      onPhoneSaved(cleanPhone);
    } catch (err) {
      console.error('Failed to save customer mobile number:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Could not save your mobile number. Please check your internet connection and try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-slate-950/75 md:backdrop-blur-sm flex items-center justify-center z-[100] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="phone-required-title"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 text-left space-y-5">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mx-auto border border-blue-100 shadow-xs">
            <Phone size={22} />
          </div>
          <h2 id="phone-required-title" className="text-gray-900 font-black text-base sm:text-lg leading-snug">
            Please enter your 10-digit mobile number to continue.
          </h2>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Google sign-in successful. Please add your mobile number once to access bookings and your customer dashboard.
          </p>
        </div>

        {/* Verified Google Identity Badge */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-center gap-3">
          {photoUrl && photoUrl !== '/profile.webp' ? (
            <img src={photoUrl} alt={name} className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0" 
                  decoding="async"
                  loading="lazy"
                  width={96}
                  height={96} />
          ) : (
            <div className="w-9 h-9 rounded-full bg-brand-blue text-white font-black text-sm flex items-center justify-center shrink-0 uppercase">
              {(name || 'C').charAt(0)}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-black text-slate-900 truncate">{name || 'Customer'}</p>
            <p className="text-[11px] text-slate-500 font-semibold truncate">{email}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-[9px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full uppercase shrink-0">
            <ShieldCheck size={10} /> Verified
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="required-phone-input" className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
              Mobile Number *
            </label>
            <div className="flex border border-slate-300 rounded-xl overflow-hidden focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-blue-100 transition-all bg-white">
              <div className="border-r border-slate-200 px-3 py-2.5 text-slate-500 flex items-center bg-slate-50 text-xs font-black">
                +91
              </div>
              <input
                id="required-phone-input"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                required
                autoFocus
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                  if (error) setError('');
                }}
                placeholder="10-digit mobile number"
                className="flex-1 bg-white text-slate-900 text-sm font-bold px-3 py-2.5 focus:outline-none placeholder-slate-400"
                autoComplete="tel"
              />
            </div>
            <p className="text-[10px] text-slate-400 font-semibold">
              Must start with 6–9. Your number is never shown on any public page.
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 text-[11px] font-bold text-red-600">
              <AlertCircle size={14} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={saving || phone.length !== 10}
            className="w-full bg-brand-blue hover:bg-brand-blue-dark disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl py-3 text-xs font-black uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            {saving ? (
              <>
                <Loader size={14} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <span>Save Number &amp; Continue</span>
            )}
          </button>
        </form>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400">
          <span className="flex items-center gap-1">
            <ShieldCheck size={12} className="text-emerald-600" /> Privacy Protected
          </span>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1 text-red-500 hover:text-red-700 hover:underline cursor-pointer"
          >
            <LogOut size={11} />
            <span>Log Out / Switch Account</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhoneRequiredModal;
