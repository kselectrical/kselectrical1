import React, { useState, useEffect, Suspense, lazy, useMemo } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate, useParams } from 'react-router-dom';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { 
  loadServicesFromDb, getBookingsFromCloud, saveBookingToCloud,
  loadBusinessConfigFromDb, getCustomersFromFirestore,
  getUserProfileFromFirestore, isValidIndianPhone, getInvoicesFromCloud, signOutUser, auth,
  isFirebaseConfigured, isAdminEmail, isTechnicianUser, runMigrationToFirestore, loadCategoriesFromDb,
  saveAdminLogToCloud, getAssetPath, db, getBookingsForCustomerFromCloud, getBookingsForTechnicianFromCloud
} from './firebase';
import { servicesData, businessConfig } from './data';
import { serviceCatalog } from './serviceCatalog';
import { getSearchSuggestions, getUniqueSuggestionSlug } from './searchUtils';
import type { TechnicalService, CartItem } from './types';
import type { BookingData, CustomerUser } from './firebase';
import type { BusinessConfig } from './data';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Shared Components
import { LoginModal } from './components/LoginModal';
import { PhoneRequiredModal } from './components/PhoneRequiredModal';
import { CustomerProfileModal } from './components/CustomerProfileModal';
import { PriceConfirmationModal } from './components/PriceConfirmationModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';

// Pages - Lazy loaded with auto-retry on stale chunk load errors
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function lazyWithRetry<T extends React.ComponentType<any>>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  factory: () => Promise<{ default: T } | any>,
  name?: string
) {
  return lazy(async () => {
    const key = `retry-chunk-${name || 'page'}`;
    try {
      const module = await factory();
      sessionStorage.removeItem(key);
      return module.default ? module : { default: module };
    } catch (error) {
      console.warn(`Dynamic import error for module ${name || 'chunk'}:`, error);
      const hasRetried = sessionStorage.getItem(key);
      if (!hasRetried) {
        sessionStorage.setItem(key, 'true');
        window.location.reload();
      }
      throw error;
    }
  });
}

// Pages - Lazy loaded
const HomePage = lazyWithRetry(() => import('./pages/HomePage'), 'HomePage');
const ServicesPage = lazyWithRetry(() => import('./pages/ServicesPage'), 'ServicesPage');
const CheckoutPage = lazyWithRetry(() => import('./pages/CheckoutPage'), 'CheckoutPage');
const AboutPage = lazyWithRetry(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })), 'AboutPage');
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })), 'ContactPage');
const FAQPage = lazyWithRetry(() => import('./pages/FAQPage').then(m => ({ default: m.FAQPage })), 'FAQPage');
const PrivacyPage = lazyWithRetry(() => import('./pages/PrivacyPage').then(m => ({ default: m.PrivacyPage })), 'PrivacyPage');
const TermsPage = lazyWithRetry(() => import('./pages/TermsPage').then(m => ({ default: m.TermsPage })), 'TermsPage');
const ACOnRentPage = lazyWithRetry(() => import('./pages/ACOnRentPage').then(m => ({ default: m.ACOnRentPage })), 'ACOnRentPage');
const SellOldAcPage = lazyWithRetry(() => import('./pages/SellOldAcPage').then(m => ({ default: m.SellOldAcPage })), 'SellOldAcPage');
const BookServicePage = lazyWithRetry(() => import('./pages/BookServicePage').then(m => ({ default: m.BookServicePage })), 'BookServicePage');
const EmergencyElectricianPage = lazyWithRetry(() => import('./pages/EmergencyElectricianPage').then(m => ({ default: m.EmergencyElectricianPage })), 'EmergencyElectricianPage');
const AreaHubPage = lazyWithRetry(() => import('./pages/AreaHubPage').then(m => ({ default: m.AreaHubPage })), 'AreaHubPage');
const LocalLandingPage = lazyWithRetry(() => import('./pages/LocalLandingPage'), 'LocalLandingPage');
const LocalDirectoryPage = lazyWithRetry(() => import('./pages/LocalDirectoryPage'), 'LocalDirectoryPage');
const NotFound = lazyWithRetry(() => import('./pages/NotFound'), 'NotFound');
const ReviewsPage = lazyWithRetry(() => import('./pages/ReviewsPage'), 'ReviewsPage');
const BlogPage = lazyWithRetry(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })), 'BlogPage');
const BlogPostPage = lazyWithRetry(() => import('./pages/BlogPostPage').then(m => ({ default: m.BlogPostPage })), 'BlogPostPage');
const VideosPage = lazyWithRetry(() => import('./pages/VideosPage'), 'VideosPage');
const CareersPage = lazyWithRetry(() => import('./pages/CareersPage').then(m => ({ default: m.CareersPage })), 'CareersPage');
const AntiDiscriminationPage = lazyWithRetry(() => import('./pages/AntiDiscriminationPage').then(m => ({ default: m.AntiDiscriminationPage })), 'AntiDiscriminationPage');

// Service Pages - Lazy loaded
const ACService = lazyWithRetry(() => import('./pages/services/ACService'), 'ACService');
const ROService = lazyWithRetry(() => import('./pages/services/ROService'), 'ROService');
const ElectricianService = lazyWithRetry(() => import('./pages/services/ElectricianService'), 'ElectricianService');
const WashingMachineRepair = lazyWithRetry(() => import('./pages/services/WashingMachineRepair'), 'WashingMachineRepair');
const RefrigeratorRepair = lazyWithRetry(() => import('./pages/services/RefrigeratorRepair'), 'RefrigeratorRepair');
const ChimneyService = lazyWithRetry(() => import('./pages/services/ChimneyService'), 'ChimneyService');
const GeyserService = lazyWithRetry(() => import('./pages/services/GeyserService'), 'GeyserService');
const FanService = lazyWithRetry(() => import('./pages/services/FanService'), 'FanService');
const LightService = lazyWithRetry(() => import('./pages/services/LightService'), 'LightService');
const HomeInstallations = lazyWithRetry(() => import('./pages/services/HomeInstallations'), 'HomeInstallations');
const MicrowaveService = lazyWithRetry(() => import('./pages/services/MicrowaveService'), 'MicrowaveService');
const ServiceDetailsPage = lazyWithRetry(() => import('./pages/services/ServiceDetailsPage'), 'ServiceDetailsPage');

// Admin Dashboard Pages - Lazy loaded
const Login = lazyWithRetry(() => import('./pages/admin/Login'), 'AdminLogin');
const Dashboard = lazyWithRetry(() => import('./pages/admin/Dashboard'), 'AdminDashboard');
const CustomerDashboard = lazyWithRetry(() => import('./pages/customer/Dashboard'), 'CustomerDashboard');
const CustomerLoginPage = lazyWithRetry(() => import('./pages/customer/Login'), 'CustomerLoginPage');
const TechnicianDashboard = lazyWithRetry(() => import('./pages/technician/Dashboard'), 'TechnicianDashboard');

const Customers = lazyWithRetry(() => import('./pages/admin/Customers'), 'AdminCustomers');
const Requests = lazyWithRetry(() => import('./pages/admin/Requests'), 'AdminRequests');
const BillBook = lazyWithRetry(() => import('./pages/admin/BillBook'), 'AdminBillBook');
const CreateManualInvoice = lazyWithRetry(() => import('./pages/admin/CreateManualInvoice'), 'CreateManualInvoice');
const AdminProducts = lazyWithRetry(() => import('./pages/admin/Products'), 'AdminProducts');
const AddTechnician = lazyWithRetry(() => import('./pages/admin/AddTechnician'), 'AddTechnician');
const ShopPage = lazyWithRetry(() => import('./pages/shop/ShopPage'), 'ShopPage');
const ProductDetail = lazyWithRetry(() => import('./pages/shop/ProductDetail'), 'ProductDetail');
const ShopCheckoutPage = lazyWithRetry(() => import('./pages/shop/ShopCheckoutPage'), 'ShopCheckoutPage');
const AdminCatalog = lazyWithRetry(() => import('./pages/admin/Catalog').then(m => ({ default: m.Catalog })), 'AdminCatalog');
const AdminCategories = lazyWithRetry(() => import('./pages/admin/Categories').then(m => ({ default: m.Categories })), 'AdminCategories');
const AdminBranding = lazyWithRetry(() => import('./pages/admin/Branding').then(m => ({ default: m.Branding })), 'AdminBranding');

// Ambient Loading Screen Placeholder
// Ambient Isolated Sub-components for CPU-efficient DOM updates
const CYCLER_SERVICES = [
  { label: 'AC Repair & Service', icon: '❄️' },
  { label: 'RO Water Purifier', icon: '💧' },
  { label: 'Certified Electrician', icon: '⚡' },
  { label: 'Washing Machine Repair', icon: '🧺' },
  { label: 'Geyser Repair & Service', icon: '🔥' },
  { label: 'Kitchen Chimney Service', icon: '🍳' },
  { label: 'Home Electrical Services', icon: '🏠' }
];

const ServiceCycler: React.FC = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx(prev => (prev + 1) % CYCLER_SERVICES.length);
    }, 650);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center space-x-2.5 bg-slate-50 border border-slate-200 px-4 py-2 rounded-2xl shadow-2xs animate-slide-up">
      <span className="text-lg animate-bounce">{CYCLER_SERVICES[idx].icon}</span>
      <span className="text-xs font-black text-slate-800 tracking-wide uppercase transition-all duration-300">
        {CYCLER_SERVICES[idx].label}
      </span>
    </div>
  );
};

const MessageCycler: React.FC<{ messages?: string[] }> = ({
  messages = [
    "Preparing your local technician...",
    "Finding nearby service experts...",
    "Checking service availability...",
    "Loading trusted home services...",
    "Almost ready...",
  ],
}) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (messages.length === 0) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [messages]);

  if (messages.length === 0) {
    return <p className="text-xs font-bold text-slate-500 animate-pulse transition-all duration-300">Loading...</p>;
  }

  return (
    <p className="text-xs font-bold text-slate-500 animate-pulse transition-all duration-300">
      {messages[idx]}
    </p>
  );
};

const LoadingSpinner: React.FC = () => {
  const [shouldRender, setShouldRender] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Defer showing the loading screen by 180ms to avoid flickers on fast connections
    const renderTimer = setTimeout(() => {
      setShouldRender(true);
      requestAnimationFrame(() => {
        setMounted(true);
      });
    }, 180);

    // Show skeleton UI after branding showtime (300ms since start of render)
    const skeletonTimer = setTimeout(() => {
      setShowSkeleton(true);
    }, 480);

    return () => {
      clearTimeout(renderTimer);
      clearTimeout(skeletonTimer);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Step 1: Branding Fade-In (Shown initially, fades out when skeleton takes over) */}
      {!showSkeleton ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-50 transition-opacity duration-300">
          <div className="flex flex-col items-center text-center space-y-4 animate-fade-in">
            {/* Branded Premium Shield Icon */}
            <div className="w-16 h-16 rounded-3xl bg-brand-orange/10 flex items-center justify-center border border-brand-orange/20 shadow-md">
              <span className="text-3xl text-brand-orange font-black">KS</span>
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-black tracking-tight text-slate-900">KS Electrical & AC Services</h2>
              <p className="text-xs text-slate-550 font-bold tracking-wider uppercase">Professional Home Appliance Services</p>
            </div>
          </div>
        </div>
      ) : (
        /* Step 2 & 3: Skeleton UI & Cycling Services Loader */
        <div className="w-full flex-1 flex flex-col animate-fade-in">
          
          {/* Header Skeleton */}
          <header className="h-[72px] border-b border-slate-200 bg-white px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-slate-200 animate-pulse" />
              <div className="w-24 h-4 bg-slate-200 rounded-md animate-pulse" />
            </div>
            <div className="hidden md:flex space-x-6">
              <div className="w-16 h-3 bg-slate-200 rounded-md animate-pulse" />
              <div className="w-16 h-3 bg-slate-200 rounded-md animate-pulse" />
              <div className="w-16 h-3 bg-slate-200 rounded-md animate-pulse" />
            </div>
            <div className="w-20 h-8 bg-slate-200 rounded-xl animate-pulse" />
          </header>

          {/* Body Skeleton */}
          <div className="flex-1 max-w-4xl w-full mx-auto p-6 space-y-8 overflow-y-auto">
            
            {/* Hero Banner Skeleton */}
            <div className="w-full h-48 sm:h-64 rounded-3xl bg-slate-200/80 relative overflow-hidden flex flex-col justify-end p-6 space-y-3">
              {/* Shimmer overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
              <div className="w-2/3 h-6 bg-slate-300 rounded-lg" />
              <div className="w-1/2 h-4 bg-slate-300 rounded-md" />
            </div>

            {/* Search Bar Skeleton */}
            <div className="max-w-xl mx-auto w-full h-12 rounded-2xl bg-white border border-slate-200 flex items-center px-4 space-x-3 shadow-xs">
              <div className="w-4 h-4 rounded-full bg-slate-200" />
              <div className="flex-1 h-3 bg-slate-100 rounded-md" />
            </div>

            {/* Categories Circle Skeletons */}
            <div className="space-y-3">
              <div className="w-32 h-4 bg-slate-200 rounded-md" />
              <div className="flex justify-between sm:justify-start sm:space-x-8">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="flex flex-col items-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-slate-200/80 animate-pulse" />
                    <div className="w-10 h-2.5 bg-slate-200 rounded-md" />
                  </div>
                ))}
              </div>
            </div>

            {/* Service Cards Skeletons */}
            <div className="space-y-4">
              <div className="w-40 h-4 bg-slate-200 rounded-md" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-2xs">
                    <div className="w-full h-24 bg-slate-100 rounded-xl" />
                    <div className="w-3/4 h-3 bg-slate-200 rounded-md" />
                    <div className="w-1/2 h-2.5 bg-slate-100 rounded-md" />
                    <div className="flex justify-between items-center pt-2">
                      <div className="w-12 h-4 bg-slate-200 rounded-md" />
                      <div className="w-16 h-7 bg-slate-200 rounded-lg" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Step 3 & 4: Active Service cycling, Dynamic status messaging, & Progress bar */}
          <div className="border-t border-slate-200 bg-white p-6 shrink-0 relative flex flex-col items-center space-y-4 shadow-lg z-40">
            
            {/* Dynamic messaging & icon cycling */}
            <ServiceCycler />

            {/* Friendly loading status */}
            <div className="text-center space-y-1">
              <MessageCycler />
            </div>

            {/* Custom Modern Progress Bar - Asymptotic CSS Width Transition */}
            <div className="w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200 relative">
              <div 
                className="h-full bg-brand-orange transition-all duration-[8000ms] ease-out" 
                style={{ width: mounted ? '92%' : '0%' }} 
              />
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

const LegacyServiceDetailsRedirect: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    if (!serviceId) {
      navigate('/404', { replace: true });
      return;
    }

    const target = serviceCatalog.find((item) => item.id === serviceId);
    if (target) {
      navigate(`/services/${target.slug}`, { replace: true });
    } else {
      navigate('/404', { replace: true });
    }
  }, [serviceId, navigate]);

  return null;
};

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // General App State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedLocation, setSelectedLocation] = useState('Gaur City 1, Noida Extension, UP');
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  
  // Dynamic Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('ks_auth_session');
    return saved ? JSON.parse(saved).isLoggedIn : false;
  });
  const [userRole, setUserRole] = useState<'customer' | 'admin' | 'technician' | null>(() => {
    const saved = localStorage.getItem('ks_auth_session');
    return saved ? JSON.parse(saved).userRole : null;
  });
  const [currentUser, setCurrentUser] = useState<{ uid?: string; name: string; email?: string; photoUrl: string; phone?: string; address?: string } | null>(() => {
    const saved = localStorage.getItem('ks_auth_session');
    return saved ? JSON.parse(saved).currentUser : null;
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPriceConfirmModal, setShowPriceConfirmModal] = useState(false);
  const [loginTriggerSource, setLoginTriggerSource] = useState<'navbar' | 'checkout' | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [phoneCheckDone, setPhoneCheckDone] = useState(false);

  // Sync / Real-time Datastores State
  const [services, setServices] = useState<TechnicalService[]>(servicesData);
  const [customerRequests, setCustomerRequests] = useState<BookingData[]>([]);
  const [invoices, setInvoices] = useState<BookingData[]>([]);
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [businessConfigState, setBusinessConfigState] = useState<BusinessConfig>(businessConfig);
  const [customers, setCustomers] = useState<CustomerUser[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);

  const handleUpdateBookingStatus = async (bookingId: string, status: 'Pending' | 'Completed' | 'Cancelled') => {
    setCustomerRequests(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
    if (db) {
      try {
        const bookingDocRef = doc(db, 'bookings', bookingId);
        await updateDoc(bookingDocRef, { status });
      } catch {
        try {
          const invoiceDocRef = doc(db, 'invoices', bookingId);
          await updateDoc(invoiceDocRef, { status });
        } catch (e) {
          console.warn("Could not sync booking status to Firestore:", e);
        }
      }
    }
  };

  const handleUpdateCustomerRequests = (updated: BookingData[]) => {
    setCustomerRequests(updated);
    setBookings(prev => [
      ...updated,
      ...prev.filter(b => b.sourceType === 'invoice' || b.id.startsWith('INV-'))
    ]);
  };

  const handleUpdateInvoices = (updated: BookingData[]) => {
    setInvoices(updated);
    setBookings(prev => [
      ...prev.filter(b => b.sourceType !== 'invoice' && !b.id.startsWith('INV-')),
      ...updated
    ]);
  };

  // Scroll to top automatically on route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Dedicated redirect for billing subdomain to Staff Portal
  useEffect(() => {
    if (window.location.hostname === 'billing.kselectrical.in' && !location.pathname.startsWith('/admin')) {
      navigate('/admin/login');
    }
  }, [location.pathname, navigate]);

  // Async load public data from Firestore database on mount
  // PERF FIX: Migration runs in background (non-blocking); all Firestore
  // reads are parallelised with Promise.all to reduce total round-trip time.
  useEffect(() => {
    const loadInitialData = async () => {
      setIsDataLoading(true);
      try {
        // 1. Fire migration in the background — do NOT await on the critical path.
        //    It exits instantly via localStorage flag for returning users.
        runMigrationToFirestore().catch((e) =>
          console.warn('Migration background task failed (non-critical):', e)
        );

        // 2. Parallelise all independent Firestore reads (saves 2-3 sequential RTTs).
        const [srvs, config] = await Promise.all([
          loadServicesFromDb(servicesData),
          loadBusinessConfigFromDb(businessConfig),
          loadCategoriesFromDb(),   // seeds/caches categories; result unused here
        ]);

        setServices(srvs);
        setBusinessConfigState(config);
      } catch (e) {
        console.error("Error loading initial public data from Firestore:", e);
      } finally {
        setIsDataLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Async load authenticated data (bookings, invoices, customers) once auth resolves
  useEffect(() => {
    const loadAuthData = async () => {
      if (isAuthLoading) return;

      if (isLoggedIn && currentUser && userRole) {
        try {
          if (userRole === 'admin') {
            // Admin: Load everything with explicit source classification
            const rawBks = await getBookingsFromCloud();
            const rawInvs = await getInvoicesFromCloud();

            // In Firestore, rawBks comes from 'bookings' collection and rawInvs comes from 'invoices' collection
            const cleanBks = (rawBks || [])
              .filter(b => b && b.id)
              .map(b => ({ ...b, sourceType: 'booking' as const }));

            const cleanInvs = (rawInvs || [])
              .filter(i => i && i.id)
              .map(i => ({ ...i, sourceType: 'invoice' as const }));
            
            const getSafeSortDate = (val: unknown): Date => {
              if (!val) return new Date(0);
              if (typeof val === 'object' && val !== null) {
                if ('toDate' in val && typeof (val as { toDate: unknown }).toDate === 'function') {
                  return (val as { toDate: () => Date }).toDate();
                }
                if ('seconds' in val && typeof (val as { seconds: unknown }).seconds === 'number') {
                  return new Date((val as { seconds: number }).seconds * 1000);
                }
              }
              const d = new Date(val as string | number | Date);
              return isNaN(d.getTime()) ? new Date(0) : d;
            };

            const sortedBks = [...cleanBks].sort(
              (a, b) => getSafeSortDate(b.createdAt).getTime() - getSafeSortDate(a.createdAt).getTime()
            );
            const sortedInvs = [...cleanInvs].sort(
              (a, b) => getSafeSortDate(b.createdAt).getTime() - getSafeSortDate(a.createdAt).getTime()
            );

            setCustomerRequests(sortedBks);
            setInvoices(sortedInvs);
            setBookings([...sortedBks, ...sortedInvs]);

            const custs = await getCustomersFromFirestore();
            setCustomers(custs);
          } else if (userRole === 'technician') {
            // Technician: Load ONLY bookings explicitly assigned to this technician
            const assignedBks = await getBookingsForTechnicianFromCloud(
              currentUser.email || '',
              currentUser.uid || ''
            );
            setCustomerRequests(assignedBks);
            setBookings(assignedBks);
            setInvoices([]);
            setCustomers([]);
          } else if (userRole === 'customer') {
            // Customer: Load only bookings owned by their UID / verified Google email
            const customerBookings = await getBookingsForCustomerFromCloud(
              currentUser.phone || '',
              currentUser.email || '',
              currentUser.uid || ''
            );
            setCustomerRequests(customerBookings);
            setBookings(customerBookings);
            setInvoices([]);
            setCustomers([]); // Customers don't read customer directory
          }
        } catch (err) {
          console.error("Error loading authenticated data from Firestore:", err);
        }
      } else {
        // Guest: Load mock/local data only if Firebase is not active
        if (!isFirebaseConfigured) {
          const bks = await getBookingsFromCloud();
          setCustomerRequests(bks);
          setBookings(bks);
          const custs = await getCustomersFromFirestore();
          setCustomers(custs);
        } else {
          // Firebase active guest: reset states to empty array, no queries to restricted tables!
          setCustomerRequests([]);
          setInvoices([]);
          setBookings([]);
          setCustomers([]);
        }
      }
    };

    loadAuthData();
  }, [isLoggedIn, currentUser, userRole, isAuthLoading]);

  // Monitor Authentication Session Status dynamically (Admins Google OAuth & Customers Phone Login)
  useEffect(() => {
    let unsubscribe = () => {};
    if (isFirebaseConfigured && auth) {
      unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        setIsAuthLoading(true);
        try {
          if (firebaseUser) {
            const email = (firebaseUser.email || '').trim().toLowerCase();
            const name = firebaseUser.displayName || 'User';
            const photoUrl = firebaseUser.photoURL || '/profile.webp';
            
            const saved = localStorage.getItem('ks_auth_session');
            let parsed = null;
            try {
              parsed = saved ? JSON.parse(saved) : null;
            } catch (e) {
              console.warn("Stale session parse failed:", e);
            }
            
            // Verify admin role strictly from verified Firebase Auth email (never trust localStorage/anonymous session)
            const isAdmin = !firebaseUser.isAnonymous && firebaseUser.emailVerified && (await isAdminEmail(email));
            
            let role: 'customer' | 'admin' | 'technician' = 'customer';
            let activeUser: { uid: string; name: string; email: string; photoUrl: string; phone?: string; address?: string };
            if (isAdmin) {
              role = 'admin';
              activeUser = {
                uid: firebaseUser.uid,
                name: parsed?.currentUser?.name || name,
                email,
                photoUrl,
              };
              setIsLoggedIn(true);
              setUserRole('admin');
              setCurrentUser(activeUser);
              setPhoneCheckDone(true);
              if (email) {
                await saveAdminLogToCloud(email, 'admin_refresh');
              }
            } else {
              // Verify technician role directly from Firestore technicians/{email} (verified Google email only)
              const isTech = !firebaseUser.isAnonymous && firebaseUser.emailVerified && (await isTechnicianUser(email));

              if (isTech) {
                role = 'technician';
                activeUser = {
                  uid: firebaseUser.uid,
                  name: parsed?.currentUser?.name || name,
                  email,
                  photoUrl,
                };
                setIsLoggedIn(true);
                setUserRole('technician');
                setCurrentUser(activeUser);
                setPhoneCheckDone(true);
              } else {
                // Customer: fetch UID-keyed profile from Firestore users/{uid}
                role = 'customer';
                const userProfile = await getUserProfileFromFirestore(firebaseUser.uid);
                const savedPhone = userProfile?.phone && isValidIndianPhone(userProfile.phone)
                  ? userProfile.phone
                  : '';

                activeUser = {
                  uid: firebaseUser.uid,
                  name: userProfile?.name || name,
                  email,
                  photoUrl: userProfile?.photoUrl || photoUrl,
                  ...(savedPhone ? { phone: savedPhone } : {}),
                  address: userProfile?.address || '',
                };
                setIsLoggedIn(true);
                setUserRole('customer');
                setCurrentUser(activeUser);
                setPhoneCheckDone(true);
              }
            }
            localStorage.setItem('ks_auth_session', JSON.stringify({
              isLoggedIn: true,
              userRole: role,
              currentUser: activeUser,
              isBackupAdmin: false
            }));
          } else {
            const saved = localStorage.getItem('ks_auth_session');
            let parsed = null;
            try {
              parsed = saved ? JSON.parse(saved) : null;
            } catch (e) {
              console.warn("Stale session parse failed:", e);
            }
            if (parsed && parsed.isBackupAdmin && !isFirebaseConfigured) {
              setIsLoggedIn(true);
              setUserRole('admin');
              setCurrentUser(parsed.currentUser);
            } else {
              setIsLoggedIn(false);
              setUserRole(null);
              setCurrentUser(null);
              localStorage.removeItem('ks_auth_session');
            }
            setPhoneCheckDone(true);
          }
        } catch (authErr) {
          console.error("Auth state handling error:", authErr);
          setPhoneCheckDone(true);
        } finally {
          setIsAuthLoading(false);
        }
      });
    } else {
      // For local fallback mode, check if there is a local session
      const saved = localStorage.getItem('ks_auth_session');
      if (saved) {
        const parsed = JSON.parse(saved);
        setTimeout(() => {
          setIsLoggedIn(parsed.isLoggedIn);
          setUserRole(parsed.userRole);
          setCurrentUser(parsed.currentUser);
        }, 0);
      }
      setTimeout(() => {
        setPhoneCheckDone(true);
        setIsAuthLoading(false);
      }, 50);
    }
    return () => unsubscribe();
  }, []);

  // Extracted lists
  const categories = Array.from(new Set(services.map((s) => s.category)));

  const searchSuggestions = useMemo(() => {
    if (!searchQuery) return [];
    return getSearchSuggestions(searchQuery, serviceCatalog)
      .filter((service) => selectedCategory === 'ALL' || service.category === selectedCategory);
  }, [searchQuery, selectedCategory]);

  const filteredServices = useMemo(() => {
    if (!searchQuery) {
      return services.filter(service => 
        selectedCategory === 'ALL' || service.category === selectedCategory
      );
    }

    return searchSuggestions
      .map((matchedService) => services.find((service) => service.id === matchedService.id))
      .filter((service): service is TechnicalService => Boolean(service));
  }, [services, searchQuery, selectedCategory, searchSuggestions]);

  const handleSearchSubmit = (query: string) => {
    const slug = getUniqueSuggestionSlug(query, serviceCatalog);
    if (slug) {
      navigate(`/services/${slug}`);
    } else {
      navigate('/services');
    }
  };

  const spellingCorrection = null;

  // Cart Functions
  const handleAddToCart = (service: TechnicalService, brand?: string) => {
    const key = service.id + (brand ? `-${brand}` : '');
    setCart((prev) => {
      const existing = prev[key];
      if (existing) {
        return {
          ...prev,
          [key]: { ...existing, quantity: existing.quantity + 1 }
        };
      }
      return {
        ...prev,
        [key]: {
          serviceId: service.id,
          serviceName: service.name,
          price: service.price,
          quantity: 1,
          brand
        }
      };
    });
  };

  const handleRemoveFromCart = (serviceId: string, brand?: string) => {
    const key = serviceId + (brand ? `-${brand}` : '');
    setCart((prev) => {
      const existing = prev[key];
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return {
        ...prev,
        [key]: { ...existing, quantity: existing.quantity - 1 }
      };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  // Auth Callbacks
  const handleProceedToCheckout = () => {
    if (!isLoggedIn) {
      setLoginTriggerSource('checkout');
      setShowLoginModal(true);
    } else {
      navigate('/checkout');
    }
  };

  const handleLoginSuccess = (
    role: 'customer' | 'admin' | 'technician', 
    user?: { uid?: string; name: string; email: string; photoUrl: string; phone?: string; address?: string },
    isBackupAdmin: boolean = false
  ) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setPhoneCheckDone(true);
    
    // Create admin user object if missing
    const activeUser = user || (role === 'admin' ? {
      name: 'Kaushindra Singh',
      email: 'kaushindrasingh04@gmail.com',
      photoUrl: '/profile.webp'
    } : undefined);

    if (activeUser) {
      setCurrentUser(activeUser);
      localStorage.setItem('ks_auth_session', JSON.stringify({
        isLoggedIn: true,
        userRole: role,
        currentUser: activeUser,
        isBackupAdmin: isBackupAdmin
      }));

      if (role === 'admin') {
        saveAdminLogToCloud(activeUser.email, 'admin_login');
      }
    }
    
    // Close modal immediately and run navigation check
    setShowLoginModal(false);
    setTimeout(() => {
      if (role === 'admin') {
        navigate('/admin/dashboard');
      } else if (role === 'technician') {
        navigate('/technician/dashboard');
      } else if (loginTriggerSource === 'checkout') {
        navigate('/checkout');
      }
      setLoginTriggerSource(null);
    }, 100);
  };

  const handleUpdateCurrentUser = (updatedUser: { uid?: string; name: string; email?: string; photoUrl: string; phone?: string; address?: string }) => {
    setCurrentUser(updatedUser);
    const saved = localStorage.getItem('ks_auth_session');
    const parsed = saved ? JSON.parse(saved) : {};
    parsed.currentUser = updatedUser;
    localStorage.setItem('ks_auth_session', JSON.stringify(parsed));
  };

  const handleLogout = async () => {
    const activeEmail = currentUser?.email || '';
    if (userRole === 'admin' && activeEmail) {
      await saveAdminLogToCloud(activeEmail, 'admin_logout');
    }
    await signOutUser();
    setIsLoggedIn(false);
    setUserRole(null);
    setCurrentUser(null);
    setPhoneCheckDone(true);
    localStorage.removeItem('ks_auth_session');
    navigate('/');
  };

  const handleBookingSubmit = async (bookingDetails: Omit<BookingData, 'id' | 'createdAt' | 'status'>): Promise<BookingData> => {
    const saved = await saveBookingToCloud(bookingDetails);
    setCustomerRequests(prev => [saved, ...prev]);
    setBookings(prev => [saved, ...prev]);
    if (userRole === 'admin') {
      getCustomersFromFirestore().then(custs => {
        if (custs && custs.length > 0) setCustomers(custs);
      }).catch(console.warn);
    }
    return saved;
  };

  // True when a Google-logged-in customer still owes their mandatory 10-digit mobile number
  const customerHasValidPhone = isValidIndianPhone(currentUser?.phone);
  const needsMandatoryPhone =
    isFirebaseConfigured &&
    !isAuthLoading &&
    phoneCheckDone &&
    isLoggedIn &&
    userRole === 'customer' &&
    Boolean(currentUser?.uid) &&
    !customerHasValidPhone;

  // Used by BookServicePage after it already persisted the booking via saveBookingToCloud (prevents duplicate BK-... writes)
  const handleBookingRecorded = (saved: BookingData) => {
    setCustomerRequests(prev => [saved, ...prev]);
    setBookings(prev => [saved, ...prev]);
  };

  // Tax Invoice PDF Generation Logic
  const handleGenerateInvoice = (booking: BookingData) => {
    const escapeHtml = (unsafe: string): string => {
      if (!unsafe) return '';
      return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    const getSafeInvoiceDate = (val: unknown): Date => {
      if (!val) return new Date();
      if (typeof val === 'object' && val !== null) {
        if ('toDate' in val && typeof (val as { toDate: unknown }).toDate === 'function') {
          return (val as { toDate: () => Date }).toDate();
        }
        if ('seconds' in val && typeof (val as { seconds: unknown }).seconds === 'number') {
          return new Date((val as { seconds: number }).seconds * 1000);
        }
      }
      const d = new Date(val as string | number | Date);
      return isNaN(d.getTime()) ? new Date() : d;
    };
    const invoiceDate = getSafeInvoiceDate(booking.createdAt);

    let iframe = document.getElementById('print-invoice-iframe') as HTMLIFrameElement;
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'print-invoice-iframe';
      iframe.style.position = 'absolute';
      iframe.style.width = '0px';
      iframe.style.height = '0px';
      iframe.style.border = 'none';
      iframe.style.left = '-9999px';
      iframe.style.top = '-9999px';
      document.body.appendChild(iframe);
    }

    // Dynamic tax calculations based on individual item GST rates
    const validItems = (booking.items || []).filter(Boolean);
    let totalBase = 0;
    let totalGst = 0;
    validItems.forEach(item => {
      const itemTotal = item.price * item.quantity;
      const rate = item.gstRate ?? 18;
      const base = itemTotal / (1 + (rate / 100));
      const gst = itemTotal - base;
      totalBase += base;
      totalGst += gst;
    });

    const totalAmount = booking.subtotal;
    const baseAmount = Math.round(totalBase);
    const cgst = Math.round((totalGst / 2) * 100) / 100;
    const sgst = Math.round((totalGst / 2) * 100) / 100;

    const itemsRows = validItems.map((item, idx) => {
      const rate = item.gstRate ?? 18;
      return `
        <tr style="font-size: 9.5px;">
          <td style="padding: 4px 6px; border-bottom: 1px solid #e5e7eb; text-align: center; font-weight: bold; color: #4b5563;">${idx + 1}</td>
          <td style="padding: 4px 6px; border-bottom: 1px solid #e5e7eb; text-align: left;">
            <div style="font-weight: 800; color: #111827;">${escapeHtml(item.serviceName)}</div>
            ${item.brand ? `<span style="font-size: 7.5px; background: #eff6ff; color: #2563eb; padding: 1px 4px; border: 1px solid #bfdbfe; border-radius: 3px; display: inline-block; margin-top: 1px; font-weight: 800; text-transform: uppercase;">${escapeHtml(item.brand)}</span>` : ''}
          </td>
          <td style="padding: 4px 6px; border-bottom: 1px solid #e5e7eb; text-align: center; font-weight: bold; color: #111827;">${item.quantity}</td>
          <td style="padding: 4px 6px; border-bottom: 1px solid #e5e7eb; text-align: right; font-weight: bold; color: #111827;">₹${item.price.toLocaleString('en-IN')}</td>
          <td style="padding: 4px 6px; border-bottom: 1px solid #e5e7eb; text-align: center; font-weight: bold; color: #2563eb;">${rate}%</td>
          <td style="padding: 4px 6px; border-bottom: 1px solid #e5e7eb; text-align: right; font-weight: 900; color: #1e3a8a;">₹ ${(item.price * item.quantity).toLocaleString('en-IN')}</td>
        </tr>
      `;
    }).join('');

    const stampClass = booking.status === 'Completed' ? 'stamp' : booking.status === 'Cancelled' ? 'stamp-cancelled' : 'stamp-pending';
    const stampLabel = booking.status === 'Completed' ? 'PAID' : booking.status === 'Cancelled' ? 'CANCELLED' : 'PENDING';

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice - ${escapeHtml(booking.id)}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playball&display=swap');
            @page {
              size: A4;
              margin: 0; /* Suppresses browser default headers and URL footers completely */
            }
            body {
              font-family: 'Inter', sans-serif;
              color: #1f2937;
              margin: 0;
              padding: 14mm 16mm 14mm 16mm; /* Reconstructs elegant page margins in print layout */
              line-height: 1.3;
              background: #fff;
              font-size: 10.5px;
              box-sizing: border-box;
            }
            @media print {
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
              .no-print { display: none; }
            }
            .header-bar { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #2563eb; padding-bottom: 12px; margin-bottom: 15px; position: relative; }
            .details-text { font-size: 9.5px; color: #4b5563; font-weight: 500; margin: 2px 0; }
            .info-grid { display: grid; grid-template-cols: 1fr 1fr; gap: 20px; margin-bottom: 15px; }
            .card-block { border: 1px solid #e5e7eb; padding: 10px 12px; border-radius: 8px; background: #f9fafb; text-align: left; }
            .section-title { font-size: 8px; font-weight: 900; color: #9ca3af; text-transform: uppercase; margin-bottom: 6px; border-bottom: 1px solid #e5e7eb; padding-bottom: 3px; letter-spacing: 0.05em; }
            .card-bold { font-size: 11.5px; font-weight: 800; color: #111827; margin-bottom: 4px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
            th { background: #1f2937; color: white; padding: 8px 6px; font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.05em; }
            
            .summary-payment-wrapper { display: flex; justify-content: space-between; margin-bottom: 15px; gap: 25px; align-items: start; }
            .payment-card { border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px 12px; background: #f9fafb; flex: 1; text-align: left; }
            .totals-container { width: 280px; border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px 12px; background: #f9fafb; }
            .totals-row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 10.5px; font-weight: 650; color: #4b5563; }
            .totals-final { border-top: 2px solid #2563eb; padding-top: 6px; margin-top: 4px; font-size: 13px; font-weight: 900; color: #1e3a8a; }
            
            .signature-section { display: flex; justify-content: space-between; align-items: end; margin-top: 20px; }
            
            /* Stamp Styles */
            .stamp {
              position: absolute;
              top: 5px;
              right: 200px;
              border: 3px double #10b981;
              color: #10b981;
              font-size: 13px;
              font-weight: 900;
              text-transform: uppercase;
              padding: 4px 10px;
              border-radius: 6px;
              transform: rotate(-8deg);
              letter-spacing: 1px;
              background: rgba(16, 185, 129, 0.05);
              box-shadow: 0 0 0 1.5px #10b981;
            }
            .stamp-pending {
              position: absolute;
              top: 5px;
              right: 200px;
              border: 3px double #d97706;
              color: #d97706;
              font-size: 13px;
              font-weight: 900;
              text-transform: uppercase;
              padding: 4px 10px;
              border-radius: 6px;
              transform: rotate(-8deg);
              letter-spacing: 1px;
              background: rgba(217, 119, 6, 0.05);
              box-shadow: 0 0 0 1.5px #d97706;
            }
            .stamp-cancelled {
              position: absolute;
              top: 5px;
              right: 200px;
              border: 3px double #dc2626;
              color: #dc2626;
              font-size: 13px;
              font-weight: 900;
              text-transform: uppercase;
              padding: 4px 10px;
              border-radius: 6px;
              transform: rotate(-8deg);
              letter-spacing: 1px;
              background: rgba(220, 38, 38, 0.05);
              box-shadow: 0 0 0 1.5px #dc2626;
            }
          </style>
        </head>
        <body>
          <div class="header-bar" style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #2563eb; padding-bottom: 12px; margin-bottom: 15px; position: relative;">
            <div style="display: flex; gap: 14px; text-align: left; max-width: 65%;">
              <div style="width: 52px; height: 52px; border-radius: 50%; overflow: hidden; border: 1.5px solid #2563eb; display: flex; align-items: center; justify-content: center; background: #f9fafb; flex-shrink: 0; margin-top: 2px;">
                <img src="${getAssetPath(businessConfigState.logoUrl)}" alt="${escapeHtml(businessConfigState.name)} Logo" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'; var s=document.createElement('span'); s.innerText='KS'; s.style.fontWeight='900'; s.style.color='#2563eb'; s.style.fontSize='16px'; this.parentElement.appendChild(s);" />
              </div>
              <div>
                <div style="font-size: 20px; font-weight: 900; color: #1e3a8a; letter-spacing: -0.025em; line-height: 1.1;">${escapeHtml(businessConfigState.name)}</div>
                <div style="font-size: 8px; color: #3b82f6; font-weight: 800; text-transform: uppercase; margin-top: 1px; letter-spacing: 0.8px;">${escapeHtml(businessConfigState.tagline)}</div>
                <div style="font-size: 8.5px; color: #4b5563; font-weight: 600; margin-top: 3px; line-height: 1.3;">
                  📍 Gaur City 1, Greater Noida West, Noida Extension, UP 201301
                </div>
                <div style="font-size: 8.5px; color: #1f2937; font-weight: 700; margin-top: 4px; display: flex; flex-wrap: wrap; gap: 8px; line-height: 1.3;">
                  <span>📞 <strong>Contact:</strong> +91 ${escapeHtml(businessConfigState.contacts[0])} / +91 ${escapeHtml(businessConfigState.contacts[1])}</span>
                  <span>✉️ <strong>Email:</strong> ${escapeHtml(businessConfigState.email)}</span>
                  <span>🌐 <strong>Web:</strong> ${escapeHtml(businessConfigState.website)}</span>
                </div>
              </div>
            </div>
            
            <div class="${stampClass}">${stampLabel}</div>
            
            <div class="invoice-details" style="text-align: right; max-width: 30%;">
              <div class="invoice-title" style="font-size: 20px; font-weight: 900; color: #111827; text-transform: uppercase; letter-spacing: 0.05em; line-height: 1;">Tax Invoice</div>
              <div class="invoice-id" style="font-size: 10px; font-weight: 800; color: #2563eb; margin-top: 3px;">INVOICE ID: ${escapeHtml(booking.id)}</div>
              <div class="details-text" style="margin-top: 3px; font-size: 9px; color: #4b5563; font-weight: 650; text-align: right;">Date: ${invoiceDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>
          </div>

          <div class="info-grid">
            <div class="card-block" style="border-left: 3px solid #2563eb;">
              <div class="section-title">Bill To (Customer Details)</div>
              <div class="card-bold">${escapeHtml(booking.customerName)}</div>
              <div class="details-text">📞 <strong>Contact:</strong> +91 ${escapeHtml(booking.phone)}</div>
              <div class="details-text">📍 <strong>Address:</strong> ${escapeHtml(booking.address)}</div>
            </div>
            <div class="card-block">
              <div class="section-title">Invoice & Schedule Details</div>
              <div class="details-text"><strong>Invoice Number:</strong> ${escapeHtml(booking.id)}</div>
              <div class="details-text"><strong>Billing Date:</strong> ${invoiceDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</div>
              <div class="details-text"><strong>Schedule Slot:</strong> ${escapeHtml(booking.dateTime)}</div>
              <div class="details-text"><strong>Service Status:</strong> ${escapeHtml(booking.status === 'Completed' ? 'Completed & Handed Over' : booking.status)}</div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width: 8%; text-align: center; padding: 8px 6px;">S.No</th>
                <th style="width: 48%; text-align: left; padding: 8px 6px;">Job / Service Description</th>
                <th style="width: 10%; text-align: center; padding: 8px 6px;">Qty</th>
                <th style="width: 14%; text-align: right; padding: 8px 6px;">Rate</th>
                <th style="width: 8%; text-align: center; padding: 8px 6px;">GST</th>
                <th style="width: 12%; text-align: right; padding: 8px 6px;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsRows}
            </tbody>
          </table>

          <div class="summary-payment-wrapper">
            <div class="payment-card" style="flex: 1; min-height: 80px; padding: 10px 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; text-align: left;">
              <div class="section-title" style="font-size: 8.5px; font-weight: 900; color: #475569; border-bottom: 1px dashed #cbd5e1; padding-bottom: 4px; margin-bottom: 6px; text-transform: uppercase;">Terms & Conditions / Warranty</div>
              <div style="font-size: 8.5px; color: #4b5563; line-height: 1.45; white-space: pre-line; font-weight: 550;">${escapeHtml(booking.termsAndConditions || `1. 30-Day doorstep warranty applies on AC repairs.\n2. Kindly check all fittings and cooling before final handoff.\n3. Physical damage or third-party repair voids warranty.`)}</div>
            </div>
            
            <div class="totals-container">
              <div class="totals-row">
                <span>Taxable Value (Base):</span>
                <span>₹${baseAmount.toLocaleString('en-IN')}</span>
              </div>
              <div class="totals-row">
                <span>CGST (Central Tax):</span>
                <span>₹${cgst.toLocaleString('en-IN')}</span>
              </div>
              <div class="totals-row">
                <span>SGST (State Tax):</span>
                <span>₹${sgst.toLocaleString('en-IN')}</span>
              </div>
              <div class="totals-row totals-final">
                <span>Grand Total:</span>
                <span>₹${totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div class="signature-section" style="display: flex; justify-content: flex-end; align-items: end; margin-top: 15px;">
            <div style="text-align: center; width: 160px; padding-top: 5px;">
              <div style="font-family: 'Playball', 'Brush Script MT', cursive; font-size: 20px; color: #1e3a8a; line-height: 1; margin-bottom: 2px; transform: rotate(-3deg); display: inline-block;">Kaushindra Singh</div>
              <div style="border-top: 1px solid #9ca3af; margin-top: 4px; padding-top: 3px; font-size: 8px; font-weight: 800; color: #4b5563; text-transform: uppercase; letter-spacing: 0.5px;">Authorized Signatory</div>
            </div>
          </div>
        </body>
      </html>
    `;

    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (iframeDoc) {
      iframeDoc.open();
      iframeDoc.write(htmlContent);
      iframeDoc.close();
      
      setTimeout(() => {
        if (iframe.contentWindow) {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        }
      }, 500);
    }
  };

  // Cart totals
  const cartItems = Object.values(cart);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Cart checkout bar visibility checks
  const showMobileCartBar = cartCount > 0 && !location.pathname.startsWith('/admin') && location.pathname !== '/checkout';

  // NOTE: We intentionally do NOT block render on isAuthLoading to prevent hero section blink.
  // Auth state is resolved in background — UI renders immediately with guest state.


  return (
    <div className="relative min-h-screen bg-white">
      <ScrollToTop />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Public customer pages layout */}
          <Route element={
            <PublicLayout 
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              cartCount={cartCount}
              isLoggedIn={isLoggedIn}
              userRole={userRole}
              currentUser={currentUser}
              onLoginClick={() => navigate('/customer/login')}
              onLogoutClick={handleLogout}
              onProfileClick={() => navigate('/customer/dashboard')}
              businessConfig={businessConfigState}
            />
          }>
            {/* Redirect index.html to / */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/services/ac-repair" element={<Navigate to="/services/ac-service" replace />} />
            <Route path="/services/ac-installation" element={<Navigate to="/services/ac-service" replace />} />

            {/* Top-level Service Route Aliases to prevent 404s when accessed directly */}
            <Route path="/ac-service" element={<Navigate to="/services/ac-service" replace />} />
            <Route path="/ac-repair" element={<Navigate to="/services/ac-service" replace />} />
            <Route path="/ac-installation" element={<Navigate to="/services/ac-service" replace />} />
            <Route path="/ro-service" element={<Navigate to="/services/ro-service" replace />} />
            <Route path="/electrician-service" element={<Navigate to="/services/electrician-service" replace />} />
            <Route path="/electrician" element={<Navigate to="/services/electrician-service" replace />} />
            <Route path="/washing-machine-repair" element={<Navigate to="/services/washing-machine-repair" replace />} />
            <Route path="/refrigerator-repair" element={<Navigate to="/services/refrigerator-repair" replace />} />
            <Route path="/chimney-service" element={<Navigate to="/services/chimney-service" replace />} />
            <Route path="/geyser-service" element={<Navigate to="/services/geyser-service" replace />} />
            <Route path="/geyser-repair" element={<Navigate to="/services/geyser-service" replace />} />
            <Route path="/winter-special" element={<Navigate to="/services/geyser-service" replace />} />
            <Route path="/geyser-repair-greater-noida" element={<Navigate to="/services/geyser-service" replace />} />
            <Route path="/water-heater-repair-gaur-city" element={<Navigate to="/services/geyser-service" replace />} />
            <Route path="/fan-service" element={<Navigate to="/services/fan-service" replace />} />
            <Route path="/light-service" element={<Navigate to="/services/light-service" replace />} />
            <Route path="/home-installations" element={<Navigate to="/services/home-installations" replace />} />
            <Route path="/microwave-service" element={<Navigate to="/services/microwave-service" replace />} />

            <Route path="/" element={
              <HomePage 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                spellingCorrection={spellingCorrection}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categories={categories}
                filteredServices={filteredServices}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                onProceedToCheckout={handleProceedToCheckout}
                onSearchSubmit={handleSearchSubmit}
                businessConfig={businessConfigState}
              />
            } />
            
            <Route path="/services" element={
              <ServicesPage 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                spellingCorrection={spellingCorrection}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categories={categories}
                filteredServices={filteredServices}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                onProceedToCheckout={handleProceedToCheckout}
                onSearchSubmit={handleSearchSubmit}
                businessConfig={businessConfigState}
              />
            } />

            {/* Service Pages */}
            <Route path="/ac-on-rent" element={
              <ACOnRentPage businessConfig={businessConfigState} />
            } />
            <Route path="/sell-old-ac" element={
              <SellOldAcPage businessConfig={businessConfigState} />
            } />
            <Route path="/old-ac-scrap-buyer" element={<Navigate to="/sell-old-ac" replace />} />
            <Route path="/purani-ac-kabadi" element={<Navigate to="/sell-old-ac" replace />} />
            <Route path="/ac-scrap" element={<Navigate to="/sell-old-ac" replace />} />
            <Route path="/services/ac-service" element={
              <ACService 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/ro-service" element={
              <ROService 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/electrician-service" element={
              <ElectricianService 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/washing-machine-repair" element={
              <WashingMachineRepair 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/refrigerator-repair" element={
              <RefrigeratorRepair 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/chimney-service" element={
              <ChimneyService 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/geyser-service" element={
              <GeyserService 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/fan-service" element={
              <FanService 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/light-service" element={
              <LightService 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/home-installations" element={
              <HomeInstallations 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/microwave-service" element={
              <MicrowaveService 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />
            <Route path="/services/details/:serviceId" element={<LegacyServiceDetailsRedirect />} />
            <Route path="/services/:serviceSlug" element={
              <ServiceDetailsPage 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                onProceedToCheckout={handleProceedToCheckout}
                businessConfig={businessConfigState}
              />
            } />

            {/* Checkout Page */}
            <Route path="/checkout" element={
              <CheckoutPage 
                cart={cart}
                onClearCart={handleClearCart}
                selectedLocation={selectedLocation}
                onSubmitBooking={handleBookingSubmit}
                businessConfig={businessConfigState}
              />
            } />

            <Route path="/customer/login" element={
              <CustomerLoginPage
                onLoginSuccess={handleLoginSuccess}
                isLoggedIn={isLoggedIn && userRole === 'customer'}
                hasValidPhone={customerHasValidPhone}
              />
            } />

            <Route path="/customer/dashboard" element={
              needsMandatoryPhone ? (
                <div className="min-h-[60vh] bg-slate-50 flex items-center justify-center p-6">
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full text-center space-y-2 shadow-sm">
                    <h2 className="text-base font-black text-slate-900">Please enter your 10-digit mobile number to continue.</h2>
                    <p className="text-xs text-slate-500 font-medium">Your dashboard will open as soon as your mobile number is saved.</p>
                  </div>
                </div>
              ) : (
                <CustomerDashboard 
                  currentUser={currentUser}
                  bookings={bookings}
                  services={services}
                  onLogout={handleLogout}
                  onUpdateCurrentUser={handleUpdateCurrentUser}
                  handleGenerateInvoice={handleGenerateInvoice}
                />
              )
            } />

            <Route path="/shop" element={
              <ShopPage isLoggedIn={isLoggedIn} />
            } />

            <Route path="/shop/product/:id" element={
              <ProductDetail isLoggedIn={isLoggedIn} />
            } />

            <Route path="/shop/checkout" element={
              <ShopCheckoutPage 
                currentUser={currentUser}
                isLoggedIn={isLoggedIn}
              />
            } />

            <Route path="/technician/dashboard" element={
              isLoggedIn && (userRole === 'technician' || userRole === 'admin') ? (
                <TechnicianDashboard 
                  bookings={bookings}
                  onUpdateBookingStatus={handleUpdateBookingStatus}
                />
              ) : (
                <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-md w-full text-center space-y-4">
                    <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                      🔒
                    </div>
                    <h2 className="text-lg font-black text-slate-800">Technician Portal Restricted</h2>
                    <p className="text-xs text-slate-600">Please log in with an authorized technician or admin account to view assigned jobs.</p>
                    <button 
                      onClick={() => setShowLoginModal(true)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-sm transition-colors shadow-md"
                    >
                      Login to Access
                    </button>
                  </div>
                </div>
              )
            } />

            {/* Direct Booking & Scheduling Pages */}
            <Route path="/book" element={<BookServicePage onBookingComplete={handleBookingRecorded} />} />
            <Route path="/schedule" element={<BookServicePage onBookingComplete={handleBookingRecorded} />} />
            <Route path="/book-service" element={<BookServicePage onBookingComplete={handleBookingRecorded} />} />
            <Route path="/schedule-service" element={<BookServicePage onBookingComplete={handleBookingRecorded} />} />

            {/* 24x7 Emergency Electrician SEO Landing Pages */}
            <Route path="/emergency-electrician" element={<EmergencyElectricianPage />} />
            <Route path="/24x7-electrician" element={<EmergencyElectricianPage />} />
            <Route path="/emergency-electrician-near-me" element={<EmergencyElectricianPage />} />
            <Route path="/24-hour-electrician-greater-noida-west" element={<EmergencyElectricianPage />} />

            {/* We Serve Area Directory Hub & SEO Pages */}
            <Route path="/we-serve" element={<AreaHubPage onAddToCart={handleAddToCart} cart={cart} />} />
            <Route path="/service-areas" element={<AreaHubPage onAddToCart={handleAddToCart} cart={cart} />} />
            <Route path="/locations" element={<AreaHubPage onAddToCart={handleAddToCart} cart={cart} />} />
            <Route path="/we-serve/:areaSlug" element={<AreaHubPage onAddToCart={handleAddToCart} cart={cart} />} />

            {/* Informational Pages */}
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage businessConfig={businessConfigState} />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/privacy-policy" element={<PrivacyPage />} />
            <Route path="/terms-and-cond" element={<TermsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/ac-cooling-kam-kyun-kar-raha-hai" element={<Navigate to="/blog/why-ac-cooling-drops" replace />} />
            <Route path="/blog/ac-low-cooling-problem" element={<Navigate to="/blog/why-ac-cooling-drops" replace />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/careers" element={<CareersPage businessConfig={businessConfigState} />} />
            <Route path="/anti-discrimination" element={<AntiDiscriminationPage />} />

            {/* Dynamic Local City SEO Landing Page */}
            <Route path="/services/:serviceSlug/:locationSlug" element={
              <LocalLandingPage 
                services={services}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                businessConfig={businessConfigState}
              />
            } />

            {/* Local Areas Directory Page */}
            <Route path="/local-landing" element={<LocalDirectoryPage />} />

            {/* Custom 404 Route */}
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Standalone Admin Login Page */}
          <Route path="/admin/login" element={
            <Login 
              isLoggedIn={isLoggedIn}
              userRole={userRole}
              onLoginSuccess={handleLoginSuccess}
            />
          } />

          {/* Admin Layout Scope */}
          <Route element={
            <AdminLayout 
              isLoggedIn={isLoggedIn}
              userRole={userRole}
              onLogout={handleLogout}
              businessConfig={businessConfigState}
            />
          }>
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/dashboard" element={
              <Dashboard 
                bookings={customerRequests}
                invoices={invoices}
                customers={customers}
                businessConfig={businessConfigState}
              />
            } />

            {/* Redirect decommissioned admin routes to Dashboard */}
            <Route path="/admin/catalog" element={
              <AdminCatalog services={services} onUpdateServices={setServices} />
            } />
            <Route path="/admin/categories" element={
              <AdminCategories services={services} onUpdateServices={setServices} />
            } />
            <Route path="/admin/branding" element={
              <AdminBranding businessConfig={businessConfigState} onUpdateBusinessConfig={setBusinessConfigState} />
            } />
            <Route path="/admin/customers" element={
              <Customers 
                customers={customers}
                bookings={customerRequests}
                invoices={invoices}
                onRefresh={async () => {
                  const refreshed = await getCustomersFromFirestore();
                  setCustomers(refreshed);
                }}
              />
            } />
            <Route path="/admin/requests" element={
              <Requests 
                bookings={customerRequests}
                onUpdateBookings={handleUpdateCustomerRequests}
                handleGenerateInvoice={handleGenerateInvoice}
              />
            } />
            <Route path="/admin/billbook" element={
              <BillBook 
                invoices={invoices}
                bookings={invoices}
                onUpdateInvoices={handleUpdateInvoices}
                onUpdateBookings={handleUpdateInvoices}
                handleGenerateInvoice={handleGenerateInvoice}
                isDataLoading={isDataLoading}
              />
            } />
            <Route path="/admin/billbook/create" element={
              <CreateManualInvoice 
                services={services}
                invoices={invoices}
                bookings={invoices}
                onUpdateInvoices={handleUpdateInvoices}
                onUpdateBookings={handleUpdateInvoices}
                businessConfig={businessConfigState}
                handleGenerateInvoice={handleGenerateInvoice}
              />
            } />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/technicians/add" element={<AddTechnician />} />
            <Route path="/admin/technicians/edit/:techId" element={<AddTechnician />} />
          </Route>
        </Routes>
      </Suspense>

      {/* Google Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Compulsory Mobile Number Gate after Google Sign-In */}
      {needsMandatoryPhone && currentUser && currentUser.uid && (
        <PhoneRequiredModal
          isOpen={true}
          uid={currentUser.uid}
          name={currentUser.name || 'Customer'}
          email={currentUser.email || ''}
          photoUrl={currentUser.photoUrl}
          address={currentUser.address}
          onPhoneSaved={(savedPhone) => {
            handleUpdateCurrentUser({ ...currentUser, phone: savedPhone });
            if (loginTriggerSource === 'checkout') {
              navigate('/checkout');
              setLoginTriggerSource(null);
            }
          }}
          onSignOut={handleLogout}
        />
      )}

      {/* Customer Profile Modal */}
      <CustomerProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        currentUser={currentUser}
        bookings={bookings}
        onLogout={handleLogout}
      />

      {/* Mandatory Price Confirmation Notice Modal */}
      <PriceConfirmationModal
        isOpen={showPriceConfirmModal}
        onClose={() => setShowPriceConfirmModal(false)}
      />

      {/* 1-Click Floating WhatsApp Help Widget (shifts above mobile cart bar, hidden on checkout/book/admin) */}
      <FloatingWhatsApp
        hasCartItems={cartCount > 0}
        hidden={
          location.pathname === '/checkout' ||
          location.pathname === '/book' ||
          location.pathname === '/schedule' ||
          location.pathname === '/book-service' ||
          location.pathname === '/schedule-service' ||
          location.pathname.startsWith('/admin')
        }
      />

      {/* Mobile Sticky Bottom Checkout Bar */}
      {showMobileCartBar && (
        <div className="fixed bottom-16 left-0 w-full bg-white border-t border-gray-200 py-3.5 px-5 flex items-center justify-between z-45 shadow-lg md:hidden animate-in slide-in-from-bottom duration-250 font-sans select-none">
          <div className="flex items-center space-x-3 text-left">
            <div className="w-9 h-9 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center border border-blue-100 shadow-sm shrink-0">
              <ShoppingCart size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-gray-900 leading-tight">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} • ₹{cartSubtotal}
              </span>
              <span className="text-[9px] text-green-600 font-bold leading-tight mt-0.5">
                Free visitation included
              </span>
            </div>
          </div>
          
          <button
            type="button"
            onClick={handleProceedToCheckout}
            className="bg-brand-blue hover:bg-brand-blue-dark text-white rounded-lg py-2 px-4 text-xs font-black uppercase tracking-wider flex items-center space-x-1 shadow-sm transition-all cursor-pointer active:scale-95 text-center"
          >
            <span>Proceed</span>
            <ArrowRight size={12} />
          </button>
        </div>
      )}
    </div>
  );
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('AppErrorBoundary caught error:', error, errorInfo);
    if (
      error.message &&
      (error.message.includes('Loading chunk') ||
       error.message.includes('dynamically imported module') ||
       error.message.includes('Failed to fetch'))
    ) {
      const key = 'boundary_chunk_reload';
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, 'true');
        window.location.reload();
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center space-y-4 font-sans">
          <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-3xl flex items-center justify-center mx-auto mb-2 border border-blue-500/30">
            <svg className="w-8 h-8 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" strokeOpacity="0.25"></circle>
              <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"></path>
            </svg>
          </div>
          <h2 className="text-xl font-black text-white">KS Electrical & AC Services</h2>
          <p className="text-sm text-slate-300 max-w-sm font-medium">
            Loading latest version...
          </p>
          <button
            onClick={() => {
              sessionStorage.clear();
              window.location.reload();
            }}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase px-6 py-3 rounded-2xl transition-all shadow-md cursor-pointer"
          >
            🔄 Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const AppWithErrorBoundary: React.FC = () => (
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);

export default AppWithErrorBoundary;
