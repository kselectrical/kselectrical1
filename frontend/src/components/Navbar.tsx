import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Phone, MapPin, ChevronDown, ShoppingCart, User,
  ShoppingBag, Menu, X, Home, Wrench, Calendar, ShieldCheck, PlayCircle
} from 'lucide-react';
import type { BusinessConfig } from '../data';

interface NavbarProps {
  selectedLocation: string;
  setSelectedLocation: (location: string) => void;
  cartCount: number;
  onCartClick: () => void;
  isLoggedIn: boolean;
  userRole: 'customer' | 'admin' | 'technician' | null;
  currentUser: { name: string; email?: string; photoUrl: string; phone?: string } | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onAdminPanelClick: () => void;
  onProfileClick: () => void;
  businessConfig: BusinessConfig;
}

const LOCATIONS = [
  'Gaur City 1, Noida Extension, UP',
  'Gaur City 2, Noida Extension, UP',
  'Char Murti (Gaur Chowk), Noida Extension, UP',
  'Ek Murti, Sector 16B / Techzone 4, UP',
  'Greater Noida West (All High-Rise Societies)',
  'Greater Noida West, UP',
  'Crossing Republik, Ghaziabad, UP',
  'Indirapuram, Ghaziabad, UP',
  'Siddharth Vihar, Ghaziabad, UP',
  'Sector 62, Noida, UP'
];

export const Navbar: React.FC<NavbarProps> = ({
  selectedLocation,
  setSelectedLocation,
  cartCount,
  onCartClick,
  isLoggedIn,
  userRole,
  currentUser,
  onLoginClick,
  onAdminPanelClick,
  onProfileClick,
  businessConfig
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleLogoClick = () => {
    closeMobileMenu();
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Lock background scroll when mobile menu drawer is open and clean up on close or unmount
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverscroll = document.body.style.overscrollBehavior;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overscrollBehavior = prevBodyOverscroll;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isHomeActive = location.pathname === '/';
  const isServicesActive = location.pathname.startsWith('/services');
  const isShopActive = location.pathname.startsWith('/shop');
  const isBookActive =
    location.pathname === '/book' ||
    location.pathname === '/schedule' ||
    location.pathname === '/book-service' ||
    location.pathname === '/schedule-service';

  return (
    <>
      {/* Desktop and Mobile Navigation - Solid opaque bar (no backdrop-blur for low-RAM Android smoothness) */}
      <nav className="fixed top-0 left-0 z-[60] w-full bg-white border-b border-neutral-200 shadow-xs">
        <div className="px-3 sm:px-5 lg:px-6 mx-auto max-w-7xl">
          <div className="flex items-center justify-between h-14 gap-2 sm:gap-4">

            {/* Logo & Brand Name (Compact) */}
            <Link
              to="/"
              onClick={handleLogoClick}
              aria-label="KS Electrical & AC Services - Go to homepage"
              className="flex items-center gap-2 flex-shrink-0 cursor-pointer select-none min-h-[44px]"
            >
              <div className="flex h-8 items-center justify-center bg-transparent overflow-hidden shrink-0">
                <img
                  src="/log.webp"
                  alt="KS Electrical Logo"
                  className="h-full w-auto max-w-[120px] object-contain"
                  loading="eager"
                  fetchPriority="high"
                  width={120}
                  height={32}
                  decoding="async"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src = '/log.png';
                  }}
                />
              </div>

              <div className="flex flex-col leading-tight">
                <span className="font-extrabold text-sm sm:text-base text-primary tracking-tight">KS Electrical</span>
                <span className="text-[9px] text-muted-foreground uppercase tracking-wider font-semibold">AC Services</span>
              </div>
            </Link>

            {/* Navigation Links (Desktop — Clean Single Row, No Duplicated CTA) */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              <Link
                to="/"
                className={`${isHomeActive ? 'text-primary font-bold bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'} transition-colors px-2.5 py-1.5 rounded-md text-xs font-semibold`}
              >
                Home
              </Link>
              <Link
                to="/services"
                className={`${isServicesActive ? 'text-primary font-bold bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'} transition-colors px-2.5 py-1.5 rounded-md text-xs font-semibold`}
              >
                Services
              </Link>
              <Link
                to="/sell-old-ac"
                className={`${location.pathname === '/sell-old-ac' ? 'text-amber-700 font-bold bg-amber-100 border border-amber-200' : 'text-amber-700 bg-amber-50 hover:bg-amber-100/70 border border-amber-200/70'} transition-colors px-2.5 py-1.5 rounded-md text-xs font-bold flex items-center gap-1`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 animate-pulse" />
                <span>Sell Old AC</span>
              </Link>
              <Link
                to="/shop"
                className={`${isShopActive ? 'text-primary font-bold bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'} transition-colors px-2.5 py-1.5 rounded-md text-xs font-semibold`}
              >
                Shop
              </Link>
              <Link
                to="/videos"
                className={`${location.pathname === '/videos' ? 'text-primary font-bold bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'} transition-colors px-2.5 py-1.5 rounded-md text-xs font-semibold`}
              >
                Videos
              </Link>
              <Link
                to="/book"
                className={`${isBookActive ? 'text-primary font-bold bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'} transition-colors px-2.5 py-1.5 rounded-md text-xs font-semibold`}
              >
                Book Service
              </Link>
            </div>

            {/* Right Side Actions — Unified, Compact & Accessible Touch Targets */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

              {/* Location Selector (Desktop) */}
              <div className="hidden lg:block relative">
                <button
                  type="button"
                  onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  aria-expanded={showLocationDropdown}
                  aria-haspopup="listbox"
                  aria-label={`Location: ${selectedLocation}`}
                  className="h-9 flex items-center gap-1.5 px-2.5 rounded-md border border-neutral-200/80 bg-background hover:bg-accent/50 text-xs font-medium text-muted-foreground transition-colors cursor-pointer"
                >
                  <MapPin size={13} className="text-muted-foreground shrink-0" />
                  <span className="truncate max-w-[110px] xl:max-w-[140px] text-[11px]">{selectedLocation.split(',')[0]}</span>
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-200 shrink-0 ${showLocationDropdown ? 'rotate-180' : ''}`}
                  />
                </button>

                {showLocationDropdown && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowLocationDropdown(false)}
                    />
                    <div className="absolute right-0 mt-1 w-56 bg-popover border border-border rounded-lg shadow-md py-1.5 z-50">
                      <div className="px-3 py-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                        Select Location
                      </div>
                      {LOCATIONS.map((loc) => (
                        <button
                          type="button"
                          key={loc}
                          onClick={() => {
                            setSelectedLocation(loc);
                            setShowLocationDropdown(false);
                          }}
                          className={`${selectedLocation === loc ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-accent'} w-full text-left px-3 py-2 rounded-md text-xs font-medium transition-colors`}
                        >
                          <span>{loc}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Single Unified Call CTA Button (Desktop & Tablet) + Secondary Pill */}
              <a
                href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
                aria-label={`Call Primary Helpline ${businessConfig.contacts[0] || '7500012911'}`}
                title={`Primary Helpline: +91 ${businessConfig.contacts[0] || '7500012911'}`}
                className="min-h-[44px] min-w-[44px] sm:min-h-[36px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer shrink-0"
              >
                <Phone size={14} className="fill-white shrink-0" />
                <span className="hidden sm:inline whitespace-nowrap">+91 {businessConfig.contacts[0] || '7500012911'}</span>
                <span className="sm:hidden">Call</span>
              </a>
              {businessConfig.contacts[1] && (
                <a
                  href={`tel:+91${businessConfig.contacts[1]}`}
                  aria-label={`Call ${businessConfig.contacts[1]}`}
                  title={`Call +91 ${businessConfig.contacts[1]}`}
                  className="hidden xl:flex items-center gap-1 h-9 px-2.5 rounded-md border border-neutral-200/80 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer shrink-0"
                >
                  <Phone size={12} className="text-slate-500 shrink-0" />
                  <span className="text-xs font-bold whitespace-nowrap">+91 {businessConfig.contacts[1]}</span>
                </a>
              )}

              {/* Cart Icon Badge */}
              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  onCartClick();
                }}
                aria-label={`Shopping Cart, ${cartCount} items`}
                className="relative min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-lg border border-neutral-200/80 bg-background hover:bg-accent/50 text-muted-foreground transition-colors shrink-0"
              >
                <ShoppingCart size={16} />
                {cartCount > 0 && (
                  <div className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-black">
                    {cartCount}
                  </div>
                )}
              </button>

              {/* Admin & Staff Portal Button (Compact) */}
              <button
                type="button"
                onClick={() => {
                  if (isLoggedIn && userRole === 'admin') {
                    onAdminPanelClick();
                  } else {
                    navigate('/admin/login');
                  }
                }}
                aria-label="Admin Panel Login"
                title="Staff & Admin Panel"
                className="hidden sm:flex min-h-[36px] min-w-[36px] items-center gap-1 px-2.5 rounded-md border border-neutral-200/80 bg-background hover:bg-accent/50 text-muted-foreground hover:text-foreground text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                <ShieldCheck size={14} className="text-slate-500" />
                <span className="hidden xl:inline text-[11px]">Admin</span>
              </button>

              {/* Customer Profile / Login */}
              {isLoggedIn && currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    if (userRole === 'admin') {
                      onAdminPanelClick();
                    } else {
                      onProfileClick();
                    }
                  }}
                  aria-label={userRole === 'admin' ? 'Go to Admin Panel' : `Dashboard for ${currentUser.name}`}
                  title={currentUser.name || 'My Profile'}
                  className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center gap-1 px-2 rounded-lg border border-neutral-200/80 bg-background hover:bg-accent/50 text-foreground text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <User size={15} />
                  <span className="text-[11px] max-w-[65px] truncate">{currentUser.name ? currentUser.name.split(' ')[0] : 'User'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    onLoginClick();
                  }}
                  aria-label="Login or Sign Up"
                  title="Login"
                  className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-lg border border-neutral-200/80 bg-background hover:bg-accent/50 text-muted-foreground transition-colors shrink-0"
                >
                  <User size={16} />
                </button>
              )}

              {/* Mobile Menu Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close mobile navigation menu' : 'Open mobile navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-neutral-200/80 bg-background hover:bg-accent/50 text-muted-foreground transition-colors shrink-0"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE SLIDE-DOWN MENU DRAWER (100% solid opaque bg-white, z-[70], 100vh/100dvh fallback, overscroll-contain) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="lg:hidden fixed top-[56px] left-0 right-0 bg-white z-[70] overflow-y-auto overscroll-contain mobile-drawer-height border-t border-neutral-200 p-5 pb-safe-bar select-none"
        >
          <div className="space-y-4">
            <div className="border-b pb-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-semibold text-primary">KS Electrical</h3>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Close mobile navigation menu"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-600 hover:text-primary hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="text-sm text-muted-foreground">{selectedLocation}</p>
            </div>

            <nav className="space-y-1.5" aria-label="Mobile menu links">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent/50 transition-colors"
              >
                <Home size={20} />
                <span>Home</span>
              </Link>
              <Link
                to="/services"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent/50 transition-colors"
              >
                <Wrench size={20} />
                <span>Our Services</span>
              </Link>
              <Link
                to="/sell-old-ac"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[44px] items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">♻️</span>
                  <span>Sell Old AC / Scrap</span>
                </div>
                <span className="text-[10px] bg-amber-500 text-white font-black px-2 py-0.5 rounded-full uppercase tracking-wider">Top Cash</span>
              </Link>
              <Link
                to="/shop"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent/50 transition-colors"
              >
                <ShoppingBag size={20} />
                <span>Shop</span>
              </Link>
              <Link
                to="/videos"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent/50 transition-colors"
              >
                <PlayCircle size={20} />
                <span>Videos</span>
              </Link>
              <Link
                to="/book"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent/50 transition-colors"
              >
                <Calendar size={20} />
                <span>Book Service</span>
              </Link>
              <Link
                to="/we-serve"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent/50 transition-colors"
              >
                <MapPin size={20} />
                <span>We Serve Areas</span>
              </Link>
              <Link
                to="/about"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent/50 transition-colors"
              >
                <User size={20} />
                <span>About Us</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  if (isLoggedIn && userRole === 'admin') {
                    onAdminPanelClick();
                  } else {
                    navigate('/admin/login');
                  }
                }}
                className="flex w-full min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors text-left"
              >
                <ShieldCheck size={20} />
                <span>{isLoggedIn && userRole === 'admin' ? 'Admin Panel' : 'Staff & Admin Login'}</span>
              </button>
            </nav>

            <div className="border-t pt-4 space-y-2.5">
              <div className="flex items-center gap-3">
                <a
                  href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
                  onClick={closeMobileMenu}
                  className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold"
                >
                  <Phone size={16} />
                  <span className="whitespace-nowrap">+91 {businessConfig.contacts[0] || '7500012911'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    if (isLoggedIn && currentUser) {
                      if (userRole === 'admin') {
                        onAdminPanelClick();
                      } else {
                        onProfileClick();
                      }
                    } else {
                      onLoginClick();
                    }
                  }}
                  className="flex-1 min-h-[44px] flex items-center justify-center px-3 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium"
                >
                  {isLoggedIn ? (userRole === 'admin' ? 'Admin Panel' : 'Profile') : 'Login'}
                </button>
              </div>
              {businessConfig.contacts[1] && (
                <a
                  href={`tel:+91${businessConfig.contacts[1]}`}
                  onClick={closeMobileMenu}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 text-xs font-semibold"
                >
                  <Phone size={13} />
                  <span className="whitespace-nowrap">+91 {businessConfig.contacts[1]}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE STICKY BOTTOM NAVIGATION BAR */}
      {!location.pathname.startsWith('/blog/') && !location.pathname.startsWith('/sell-old-ac') && !location.pathname.startsWith('/ac-on-rent') && (
        <nav
          aria-label="Mobile bottom navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-xs px-2 pt-1.5 pb-safe-bottom z-50 select-none"
        >
          <div className="flex items-stretch justify-around gap-1">
            <Link
              to="/"
              aria-current={isHomeActive ? 'page' : undefined}
              className={`flex-1 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl transition-colors text-[11px] ${
                isHomeActive
                  ? 'bg-blue-50 text-blue-700 font-extrabold'
                  : 'text-slate-600 hover:text-blue-700 font-semibold'
              }`}
            >
              <Home size={19} />
              <span>Home</span>
            </Link>

            <Link
              to="/services"
              aria-current={isServicesActive ? 'page' : undefined}
              className={`flex-1 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl transition-colors text-[11px] ${
                isServicesActive
                  ? 'bg-blue-50 text-blue-700 font-extrabold'
                  : 'text-slate-600 hover:text-blue-700 font-semibold'
              }`}
            >
              <Wrench size={19} />
              <span>Services</span>
            </Link>

            <Link
              to="/shop"
              aria-current={isShopActive ? 'page' : undefined}
              className={`flex-1 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl transition-colors text-[11px] ${
                isShopActive
                  ? 'bg-blue-50 text-blue-700 font-extrabold'
                  : 'text-slate-600 hover:text-blue-700 font-semibold'
              }`}
            >
              <ShoppingBag size={19} />
              <span>Shop</span>
            </Link>

            <Link
              to="/book"
              aria-current={isBookActive ? 'page' : undefined}
              className={`flex-1 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl transition-colors text-[11px] ${
                isBookActive
                  ? 'bg-blue-50 text-blue-700 font-extrabold'
                  : 'text-slate-600 hover:text-blue-700 font-semibold'
              }`}
            >
              <Calendar size={19} />
              <span>Book</span>
            </Link>

            <a
              href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
              aria-label={`Call helpline +91 ${businessConfig.contacts[0] || '7500012911'}`}
              className="flex-1 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl text-emerald-700 hover:bg-emerald-50 font-bold transition-colors text-[11px]"
            >
              <Phone size={19} />
              <span>Call</span>
            </a>
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;
