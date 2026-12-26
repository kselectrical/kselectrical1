import React, { useState } from 'react';
import { X, ShieldCheck, Loader, Phone, AlertCircle, LogOut } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { Link } from 'react-router-dom';
import {
  auth,
  googleProvider,
  isFirebaseConfigured,
  isAdminEmail,
  isTechnicianUser,
  getUserProfileFromFirestore,
  saveUserPhoneProfile,
  isValidIndianPhone,
  signOutUser,
} from '../firebase';

export interface AuthenticatedUserPayload {
  uid?: string;
  name: string;
  email: string;
  photoUrl: string;
  phone?: string;
  address?: string;
}

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (
    role: 'customer' | 'admin' | 'technician',
    user?: AuthenticatedUserPayload
  ) => void;
}

interface PendingGoogleUser {
  uid: string;
  name: string;
  email: string;
  photoUrl: string;
  address?: string;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [step, setStep] = useState<'google' | 'phone'>('google');
  const [pendingUser, setPendingUser] = useState<PendingGoogleUser | null>(null);
  const [phoneInput, setPhoneInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetState = () => {
    setStep('google');
    setPendingUser(null);
    setPhoneInput('');
    setError('');
    setIsLoading(false);
  };

  // Prevent dismissing while compulsory phone step is active
  const handleClose = () => {
    if (step === 'phone') return;
    resetState();
    onClose();
  };

  const handleCancelAndSignOut = async () => {
    await signOutUser();
    resetState();
    onClose();
  };

  const handleGoogleSignIn = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      setError('Google Login is currently unavailable. Please check the Firebase configuration.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      const email = (firebaseUser.email || '').trim().toLowerCase();
      const name = firebaseUser.displayName || 'Customer';
      const photoUrl = firebaseUser.photoURL || '/profile.webp';

      // 1. Check Admin role
      const adminFlag = await isAdminEmail(email);
      if (adminFlag) {
        onLoginSuccess('admin', { uid: firebaseUser.uid, name, email, photoUrl });
        resetState();
        onClose();
        return;
      }

      // 2. Check Technician role (verified Google email doc in technicians/{email})
      const techFlag = await isTechnicianUser(email);
      if (techFlag) {
        onLoginSuccess('technician', { uid: firebaseUser.uid, name, email, photoUrl });
        resetState();
        onClose();
        return;
      }

      // 3. Customer: check Firestore users/{uid} for a saved valid 10-digit mobile number
      const profile = await getUserProfileFromFirestore(firebaseUser.uid);
      if (profile && isValidIndianPhone(profile.phone)) {
        onLoginSuccess('customer', {
          uid: firebaseUser.uid,
          name: profile.name || name,
          email,
          photoUrl: profile.photoUrl || photoUrl,
          phone: profile.phone,
          address: profile.address || '',
        });
        resetState();
        onClose();
        return;
      }

      // Phone missing → force compulsory mobile number capture step
      setPendingUser({
        uid: firebaseUser.uid,
        name: profile?.name || name,
        email,
        photoUrl: profile?.photoUrl || photoUrl,
        address: profile?.address || '',
      });
      setStep('phone');
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code === 'auth/popup-closed-by-user') {
        setError('Google sign-in popup was closed. Please try again.');
      } else if (code === 'auth/popup-blocked') {
        setError('Your browser blocked the popup. Please allow popups and try again.');
      } else if (code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized for Firebase Google Sign-In.');
      } else {
        console.error('Google Sign-In error:', err);
        setError('Could not sign in with Google. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSavePhone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingUser) return;

    const cleanPhone = phoneInput.replace(/\D/g, '').slice(0, 10);
    if (!isValidIndianPhone(cleanPhone)) {
      setError('Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.');
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      const saved = await saveUserPhoneProfile({
        uid: pendingUser.uid,
        name: pendingUser.name,
        email: pendingUser.email,
        phone: cleanPhone,
        photoUrl: pendingUser.photoUrl,
        address: pendingUser.address,
      });

      onLoginSuccess('customer', {
        uid: saved.uid,
        name: saved.name,
        email: saved.email,
        photoUrl: saved.photoUrl || pendingUser.photoUrl,
        phone: saved.phone,
        address: saved.address || '',
      });
      resetState();
      onClose();
    } catch (err) {
      console.error('Failed to save phone after Google Sign-In:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Could not save your mobile number. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-[80] p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop click closes only during initial Google step (never during mandatory phone step) */}
      <div className="absolute inset-0" onClick={handleClose} />

      <div className="bg-white rounded-2xl max-w-sm w-full p-6 relative z-10 shadow-lg font-sans text-center border border-gray-100">
        {step === 'google' && (
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-gray-50 transition-all cursor-pointer select-none"
            aria-label="Close login modal"
          >
            <X size={18} />
          </button>
        )}

        <div className="mb-5 mt-1">
          <div className="w-11 h-11 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mx-auto border border-blue-100 shadow-sm mb-2.5">
            {step === 'google' ? <ShieldCheck size={22} /> : <Phone size={20} />}
          </div>
          <h2 className="text-gray-900 font-black text-base sm:text-lg tracking-tight leading-snug">
            {step === 'google'
              ? 'KS Portal Secure Login'
              : 'Please enter your 10-digit mobile number to continue.'}
          </h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1">
            {step === 'google' ? 'Verified Google Authentication' : 'Mandatory one-time step'}
          </p>
        </div>

        {step === 'google' ? (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Sign in securely with your Google account. Your name, email, and booking history remain completely private.
            </p>

            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 text-[11px] font-bold text-red-600 text-left">
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2.5 bg-white hover:bg-slate-50 border border-slate-300 hover:border-brand-blue rounded-xl py-3 px-4 text-xs font-extrabold text-slate-800 transition-all shadow-sm hover:shadow cursor-pointer active:scale-98 disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader size={15} className="animate-spin text-brand-blue" />
                  <span>Connecting to Google...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#EA4335"
                      d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.47 15.01 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.86 3C6.31 7.55 8.94 5.04 12 5.04z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.43 3.58l3.77 2.92c2.2-2.03 3.69-5.01 3.69-8.65z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.36 14.5c-.24-.72-.38-1.49-.38-2.3s.14-1.58.38-2.3L1.5 6.9C.54 8.82 0 10.96 0 13.2s.54 4.38 1.5 6.3l3.86-3z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.77-2.92c-1.11.75-2.53 1.19-4.19 1.19-3.06 0-5.69-2.51-6.64-5.46L1.5 15.9C3.4 19.75 7.35 23 12 23z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-gray-400 font-semibold leading-normal">
              Secure passwordless login • ₹0 OTP fees • 100% private
            </p>
          </div>
        ) : (
          <form onSubmit={handleSavePhone} className="space-y-4 text-left">
            {pendingUser && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs">
                <p className="font-black text-slate-900 truncate">{pendingUser.name}</p>
                <p className="text-[10px] text-slate-500 font-semibold truncate">{pendingUser.email}</p>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="modal-required-phone" className="text-[10px] font-black text-gray-500 uppercase tracking-wider block">
                Mobile Number *
              </label>
              <div className="flex border border-gray-300 rounded-xl overflow-hidden focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-blue-100 transition-all bg-white">
                <div className="border-r border-gray-200 px-3 py-2.5 text-gray-500 flex items-center bg-gray-50 text-xs font-black">
                  +91
                </div>
                <input
                  id="modal-required-phone"
                  type="tel"
                  required
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  inputMode="numeric"
                  autoFocus
                  value={phoneInput}
                  onChange={(e) => {
                    setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10));
                    if (error) setError('');
                  }}
                  placeholder="10-digit mobile number"
                  className="flex-1 bg-white text-gray-900 text-sm font-bold px-3 py-2.5 focus:outline-none placeholder-gray-400"
                  autoComplete="tel"
                />
              </div>
              <p className="text-[10px] text-slate-400 font-semibold">
                Must start with 6–9. Once saved, you will not be asked again.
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
              disabled={isLoading || phoneInput.length !== 10}
              className="w-full bg-brand-blue hover:bg-brand-blue-dark disabled:opacity-50 text-white rounded-xl py-2.5 text-xs font-black uppercase tracking-wider transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
            >
              {isLoading ? (
                <>
                  <Loader size={13} className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save &amp; Continue</span>
              )}
            </button>

            <button
              type="button"
              onClick={handleCancelAndSignOut}
              className="w-full flex items-center justify-center gap-1 text-[10px] font-bold text-red-500 hover:text-red-700 hover:underline pt-1 cursor-pointer"
            >
              <LogOut size={11} />
              <span>Log Out / Switch Account</span>
            </button>
          </form>
        )}

        {step === 'google' && (
          <div className="mt-5 pt-4 border-t border-gray-100 text-center">
            <Link
              to="/admin/login"
              onClick={handleClose}
              className="text-[10px] text-gray-400 hover:text-brand-blue font-bold uppercase tracking-wider transition-colors"
            >
              Are you an employee? Staff Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
