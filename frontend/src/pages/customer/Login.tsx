import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, ArrowRight, Loader, ShieldCheck, Star, Wrench, AlertCircle, LogOut } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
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
} from '../../firebase';

interface CustomerLoginPageProps {
  onLoginSuccess: (
    role: 'customer' | 'admin' | 'technician',
    user?: { uid?: string; name: string; email: string; photoUrl: string; phone?: string; address?: string }
  ) => void;
  isLoggedIn: boolean;
  hasValidPhone?: boolean;
}

interface PendingGoogleAccount {
  uid: string;
  name: string;
  email: string;
  photoUrl: string;
  address?: string;
}

export const CustomerLoginPage: React.FC<CustomerLoginPageProps> = ({
  onLoginSuccess,
  isLoggedIn,
  hasValidPhone = false,
}) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'google' | 'phone'>('google');
  const [pendingAccount, setPendingAccount] = useState<PendingGoogleAccount | null>(null);
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect to dashboard only when logged in AND valid 10-digit mobile number exists
  useEffect(() => {
    if (isLoggedIn && hasValidPhone) {
      navigate('/customer/dashboard', { replace: true });
    }
  }, [isLoggedIn, hasValidPhone, navigate]);

  const handleGoogleLogin = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      setError('Google Authentication is currently unavailable. Please check the Firebase configuration.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      const email = (firebaseUser.email || '').trim().toLowerCase();
      const name = firebaseUser.displayName || 'Customer';
      const photoUrl = firebaseUser.photoURL || '/profile.webp';

      // 1. Admin redirect
      const adminFlag = await isAdminEmail(email);
      if (adminFlag) {
        onLoginSuccess('admin', { uid: firebaseUser.uid, name, email, photoUrl });
        navigate('/admin/dashboard', { replace: true });
        return;
      }

      // 2. Technician redirect (verified Google email)
      const techFlag = await isTechnicianUser(email);
      if (techFlag) {
        onLoginSuccess('technician', { uid: firebaseUser.uid, name, email, photoUrl });
        navigate('/technician/dashboard', { replace: true });
        return;
      }

      // 3. Customer: verify saved 10-digit mobile number by UID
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
        navigate('/customer/dashboard', { replace: true });
        return;
      }

      // Phone missing -> stay on mandatory mobile number step
      setPendingAccount({
        uid: firebaseUser.uid,
        name: profile?.name || name,
        email,
        photoUrl: profile?.photoUrl || photoUrl,
        address: profile?.address || '',
      });
      setStep('phone');
    } catch (err: unknown) {
      const code = (err as { code?: string }).code;
      if (code === 'auth/popup-closed-by-user') {
        setError('Google sign-in popup was closed. Please try again.');
      } else if (code === 'auth/popup-blocked') {
        setError('Your browser blocked the popup. Please allow popups and try again.');
      } else if (code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized for Firebase Google Sign-In.');
      } else {
        console.error('Customer Google login error:', err);
        setError('Could not sign in with Google. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingAccount) return;

    const cleanPhone = phone.replace(/\D/g, '').slice(0, 10);
    if (!isValidIndianPhone(cleanPhone)) {
      setError('Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const saved = await saveUserPhoneProfile({
        uid: pendingAccount.uid,
        name: pendingAccount.name,
        email: pendingAccount.email,
        phone: cleanPhone,
        photoUrl: pendingAccount.photoUrl,
        address: pendingAccount.address,
      });

      onLoginSuccess('customer', {
        uid: saved.uid,
        name: saved.name,
        email: saved.email,
        photoUrl: saved.photoUrl || pendingAccount.photoUrl,
        phone: saved.phone,
        address: saved.address || '',
      });
      navigate('/customer/dashboard', { replace: true });
    } catch (err: unknown) {
      console.error('Phone save error:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Could not save your mobile number. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    setPendingAccount(null);
    setPhone('');
    setStep('google');
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo & Brand */}
        <div className="text-center mb-8">
          <img src="/log.webp" alt="KS Electrical" className="h-12 mx-auto mb-4 drop-shadow-lg" 
                  decoding="async"
                  loading="lazy"
                  width={400}
                  height={300} />
          <h1 className="text-2xl font-black text-white tracking-tight">KS Electrical &amp; AC Services</h1>
          <p className="text-blue-300 text-sm mt-1">Customer Portal — Verified Google Sign-In</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/10 md:backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
          {/* Trust Badges */}
          <div className="flex justify-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-green-400 text-xs font-semibold">
              <ShieldCheck size={14} />
              <span>Google Verified</span>
            </div>
            <div className="flex items-center gap-1 text-yellow-400 text-xs font-semibold">
              <Star size={14} />
              <span>4.8★ Rated</span>
            </div>
            <div className="flex items-center gap-1 text-blue-300 text-xs font-semibold">
              <Wrench size={14} />
              <span>5000+ Jobs</span>
            </div>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex-1 h-1 rounded-full bg-blue-400 transition-all duration-500" />
            <div className={`flex-1 h-1 rounded-full transition-all duration-500 ${step === 'phone' ? 'bg-blue-400' : 'bg-white/20'}`} />
          </div>

          {step === 'google' && (
            <div className="space-y-4">
              <p className="text-white/80 text-xs text-center leading-relaxed">
                Sign in securely with your Google account. No password required.
              </p>

              {error && (
                <div className="flex items-start gap-2 text-red-200 text-xs font-semibold bg-red-500/20 border border-red-400/30 rounded-xl px-3 py-2.5">
                  <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full bg-white hover:bg-slate-100 disabled:opacity-60 disabled:cursor-not-allowed text-slate-900 font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-200 shadow-lg cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader size={17} className="animate-spin text-blue-600" />
                    <span>Checking Google Account...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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

              <p className="text-white/45 text-[11px] text-center">
                Your mobile number and email are kept strictly private.
              </p>
            </div>
          )}

          {step === 'phone' && pendingAccount && (
            <form onSubmit={handlePhoneSave} className="space-y-4">
              <div className="bg-blue-500/15 border border-blue-400/25 rounded-xl px-3.5 py-2.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-500 text-white font-black text-sm flex items-center justify-center shrink-0 uppercase">
                  {pendingAccount.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-white text-xs font-black truncate">{pendingAccount.name}</p>
                  <p className="text-blue-200 text-[11px] truncate">{pendingAccount.email}</p>
                </div>
              </div>

              <div>
                <label className="block text-white text-xs font-bold mb-2 leading-snug">
                  Please enter your 10-digit mobile number to continue.
                </label>
                <div className="flex bg-white/10 border border-white/25 rounded-xl overflow-hidden focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-400/30 transition-all">
                  <div className="flex items-center px-3 border-r border-white/20 text-white/70 font-bold text-sm bg-white/5">
                    <Phone size={13} className="mr-1" /> +91
                  </div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[6-9][0-9]{9}"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                      setError('');
                    }}
                    placeholder="10-digit mobile number"
                    className="flex-1 bg-transparent text-white placeholder-white/40 px-3 py-3 focus:outline-none font-bold text-sm"
                    autoComplete="tel"
                    autoFocus
                  />
                </div>
                <p className="text-white/50 text-[11px] mt-1.5">
                  Must start with 6–9. Once saved, you will not be asked again.
                </p>
              </div>

              {error && (
                <div className="flex items-start gap-2 text-red-200 text-xs font-semibold bg-red-500/20 border border-red-400/30 rounded-xl px-3 py-2.5">
                  <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || phone.length !== 10}
                className="w-full bg-green-500 hover:bg-green-400 disabled:bg-white/15 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-lg cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader size={16} className="animate-spin" />
                    <span>Saving Number...</span>
                  </>
                ) : (
                  <>
                    <span>Save Number &amp; Continue</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-1.5 text-white/50 hover:text-white text-xs font-semibold pt-1 cursor-pointer"
              >
                <LogOut size={13} />
                <span>Log Out / Switch Account</span>
              </button>
            </form>
          )}

          {/* Benefits */}
          <div className="mt-6 pt-4 border-t border-white/10">
            <p className="text-white/40 text-xs text-center mb-3">After Logging In You Get:</p>
            <div className="grid grid-cols-2 gap-2">
              {['Live Order Tracking', 'Service History', 'Product Orders', 'Warranty Check'].map((b) => (
                <div key={b} className="flex items-center gap-1.5 text-white/60 text-xs">
                  <div className="w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Admin Link */}
        <p className="text-center mt-4">
          <Link
            to="/admin/login"
            className="text-white/30 hover:text-white/60 text-xs font-semibold transition-colors"
          >
            Employee / Staff Login →
          </Link>
        </p>

        {/* Back to home */}
        <p className="text-center mt-2">
          <Link
            to="/"
            className="text-blue-400/60 hover:text-blue-300 text-xs transition-colors"
          >
            ← Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default CustomerLoginPage;
