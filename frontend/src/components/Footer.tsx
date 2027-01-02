import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Star, ShieldCheck, ShoppingBag, Wrench } from 'lucide-react';
import { servicesData } from '../data';
import type { BusinessConfig } from '../data';
import { BRAND_CONFIG } from '../config/brand';
import { getServiceSlugById } from '../serviceCatalog';

interface FooterProps {
  businessConfig: BusinessConfig;
}

export const Footer: React.FC<FooterProps> = ({ businessConfig }) => {

  // Extract all categories dynamically from servicesData
  const categories = Array.from(new Set(servicesData.map(s => s.category)));

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 font-sans px-6 pt-8 pb-24 md:p-12 relative overflow-hidden select-none">
      
      {/* Decorative subtle ambient background glow */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Dynamic Complete Services Index - Always Visible */}
        <div className="border-b border-slate-800/80 pb-8 mb-8 text-left space-y-4">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            <h5 className="text-white font-black uppercase tracking-wider text-xs">Our Services</h5>
          </div>
          <div id="footer-services-list" className="bg-slate-900/20 border border-slate-800/70 rounded-[20px] p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 text-[10px] leading-relaxed font-semibold shadow-soft">
            {categories.map((catName) => {
              const catServices = servicesData.filter(s => s.category === catName);
              return (
                <div key={catName} className="space-y-2">
                  <h6 className="text-brand-orange font-extrabold uppercase tracking-wider text-[9px] border-b border-slate-900 pb-1">
                    {catName}
                  </h6>
                  <ul className="space-y-1.5 flex flex-col">
                    {catServices.map((svc) => (
                      <li key={svc.id}>
                        <Link 
                          to={`/services/${getServiceSlugById(svc.id) || svc.id}`}
                          className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-0.5 block leading-tight"
                        >
                          {svc.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Three Explicit Columns Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
          
          {/* Column 1: About & Area */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-2xl bg-orange-500/10 text-brand-orange flex items-center justify-center border border-orange-500/20 shadow-sm">
                <ShieldCheck size={18} />
              </div>
              <h4 className="text-white font-black text-base tracking-wide uppercase">
                {businessConfig.name}
              </h4>
            </div>
            
            <p className="text-xs text-slate-400 font-semibold leading-relaxed max-w-sm">
              "{businessConfig.tagline || 'Powering Your Home, Safely'}" - Professional doorstep repair, installation, and general maintenance visits backed by certified technicians and transparent billing.
            </p>
            
            <div className="space-y-2 pt-2 border-t border-slate-800/60">
              <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider block">
                Operational Coverage Areas:
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { label: 'Gaur City 1', to: '/we-serve/gaur-city-1' },
                  { label: 'Gaur City 2', to: '/we-serve/gaur-city-2' },
                  { label: 'Char Murti', to: '/we-serve/char-murti' },
                  { label: 'Ek Murti', to: '/we-serve/ek-murti' },
                  { label: 'Noida Extension', to: '/we-serve/noida-extension' },
                  { label: 'Greater Noida West', to: '/we-serve/greater-noida-west' },
                  { label: 'Ghaziabad', to: '/local-landing' }
                ].map((area) => (
                  <Link
                    key={area.label}
                    to={area.to}
                    className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 text-[10px] font-black px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                  >
                    {area.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-black text-xs uppercase tracking-wider border-b border-slate-800 pb-2">
              Quick Links
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-semibold">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/emergency-electrician" className="text-red-400 font-bold hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 animate-ping" />
                  <span>24x7 Emergency Electrician</span>
                </Link>
              </li>
              <li>
                <Link to="/book" className="text-emerald-400 font-bold hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2 animate-pulse" />
                  <span>Book Service</span>
                </Link>
              </li>
              <li>
                <Link to="/we-serve" className="text-blue-400 font-bold hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2" />
                  <span>We Serve Areas</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>Our Services</span>
                </Link>
              </li>
              <li>
                <Link to="/ac-on-rent" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>AC on Rent</span>
                </Link>
              </li>
              <li>
                <Link to="/ac-bill-calculator" className="text-sky-400 font-bold hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full mr-2" />
                  <span>AC Bill Calculator</span>
                </Link>
              </li>
              <li>
                <Link to="/sell-old-ac" className="text-amber-400 font-bold hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2 animate-pulse" />
                  <span>Sell Old AC / Scrap Buyback</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>Contact Us</span>
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>Reviews</span>
                </Link>
              </li>
              <li>
                <Link to="/videos" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2" />
                  <span>Videos</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>FAQs</span>
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link to="/terms-and-cond" className="text-slate-400 hover:text-white transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2" />
                  <span>Terms &amp; Conditions</span>
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-amber-400 font-bold hover:text-amber-300 transition-colors hover:underline flex items-center">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2 animate-pulse" />
                  <span>Staff &amp; Admin Portal</span>
                </Link>
              </li>
              <li className="sm:col-span-2 pt-2">
                <Link
                  to="/careers"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-brand-orange/15 hover:bg-brand-orange border border-brand-orange/40 text-brand-orange hover:text-white text-xs font-black transition-all duration-200 shadow-sm active:scale-95"
                >
                  <Wrench size={14} />
                  <span>Join as Technician</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Trust */}
          <div className="space-y-4">
            <h4 className="text-white font-black text-xs uppercase tracking-wider border-b border-slate-800 pb-2">
              Contact & Trust
            </h4>
            
            <div className="space-y-3 text-xs font-semibold">
              <a
                href={BRAND_CONFIG.social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-slate-400 hover:text-white group transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 group-hover:border-slate-500 flex items-center justify-center text-slate-300 shrink-0 transition-colors">
                  <MapPin size={13} />
                </span>
                <span className="leading-snug text-[11px] group-hover:underline">
                  📍 Gaur City 1, Greater Noida West, UP 201301 (View on Google Maps)
                </span>
              </a>

              {/* Phone — Icon + Primary number in one link, Secondary number independently clickable */}
              <div className="flex flex-col text-left space-y-1.5 text-slate-400">
                <a
                  href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
                  className="flex items-center space-x-3 hover:text-white group transition-colors duration-200 whitespace-nowrap font-bold text-slate-200"
                >
                  <span className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 group-hover:border-slate-500 flex items-center justify-center text-slate-300 shrink-0 transition-colors">
                    <Phone size={13} />
                  </span>
                  <span>+91 {businessConfig.contacts[0] || '7500012911'}</span>
                </a>
                {businessConfig.contacts[1] && (
                  <a
                    href={`tel:+91${businessConfig.contacts[1]}`}
                    className="flex items-center space-x-3 hover:text-white group transition-colors duration-200 whitespace-nowrap"
                  >
                    <span className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 group-hover:border-slate-500 flex items-center justify-center text-slate-300 shrink-0 transition-colors">
                      <Phone size={13} />
                    </span>
                    <span>+91 {businessConfig.contacts[1]}</span>
                  </a>
                )}
              </div>

              <a
                href={`mailto:${businessConfig.email || BRAND_CONFIG.email}`}
                className="flex items-center space-x-3 text-slate-400 hover:text-white group transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 group-hover:border-slate-500 flex items-center justify-center text-slate-300 shrink-0 transition-colors">
                  <Mail size={13} />
                </span>
                <span className="truncate group-hover:underline">
                  {businessConfig.email || BRAND_CONFIG.email}
                </span>
              </a>
            </div>

            <div className="pt-3 border-t border-slate-800/60 text-left space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href={businessConfig.reviewLink || BRAND_CONFIG.reviewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-200 shadow-button hover:shadow-card-hover active:scale-95 cursor-pointer w-full sm:w-auto"
                >
                  <Star size={13} fill="currentColor" />
                  <span>Write Google Review</span>
                </a>
                
                <Link 
                  to="/shop"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-600 text-slate-950 px-4 py-2.5 rounded-2xl text-xs font-black transition-all duration-200 shadow-lg hover:shadow-card-hover active:scale-95 cursor-pointer w-full sm:w-auto z-10"
                >
                  <ShoppingBag size={14} fill="currentColor" />
                  <span>Visit Shop</span>
                </Link>
              </div>
              
              <div className="pt-3 border-t border-slate-800/40 text-left space-y-2">
                <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">
                  Follow Official Pages:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={BRAND_CONFIG.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="KS Electrical & AC Services on YouTube"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/15 hover:bg-red-600 border border-red-500/30 text-red-400 hover:text-white text-[11px] font-bold transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span>YouTube</span>
                  </a>
                  <a
                    href={BRAND_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="KS Electrical & AC Services on Facebook"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/15 hover:bg-blue-600 border border-blue-500/30 text-blue-400 hover:text-white text-[11px] font-bold transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/40 text-left space-y-1">
                <span className="text-[9px] text-brand-orange font-black uppercase tracking-wider block">
                  Our Top Service Areas &amp; Societies:
                </span>
                <p className="text-[10px] text-slate-400 font-extrabold leading-relaxed">
                  Gaur City 1 &amp; 2, Char Murti, Ek Murti, Eco Village, Panchsheel Greens, Cherry County, Nirala Estate, Greater Noida West, Ghaziabad
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Corporate Copyright Notice Banner at the absolute bottom */}
        <div className="border-t border-slate-850 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-semibold select-none gap-4">
          <p className="text-center sm:text-left">
            © 2026 KS Electrical And AC Services. All Rights Reserved.
          </p>
          <div className="flex space-x-4 items-center">
            <span>Owner supervised service guarantee</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
