import React from 'react';
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  MapPin, CheckCircle2, ShieldCheck, Zap, PhoneCall, 
  ArrowRight, Star, Clock, Sparkles, Building
} from 'lucide-react';
import { servicesData, businessConfig } from '../data';
import type { TechnicalService, CartItem } from '../types';
import { GREATER_NOIDA_WEST_SOCIETIES } from '../societiesData';
import { getServiceSlugById } from '../serviceCatalog';

const VALID_LOCAL_HUBS = [
  'gaur-city-1',
  'gaur-city-2',
  'char-murti',
  'ek-murti',
  'noida-extension',
  'greater-noida-west',
  'crossings-republik',
  'ghaziabad',
];

const AREA_CORE_SERVICE_LINKS = [
  { label: 'AC Service & Repair', slug: 'ac-service', icon: '❄️' },
  { label: 'Kitchen Chimney Service', slug: 'chimney-service', icon: '🍳' },
  { label: 'Electrician Service', slug: 'electrician-service', icon: '⚡' },
  { label: 'RO Water Purifier', slug: 'ro-service', icon: '💧' },
  { label: 'Geyser Service', slug: 'geyser-service', icon: '🔥' },
  { label: 'Washing Machine Repair', slug: 'washing-machine-repair', icon: '🧺' },
  { label: 'Refrigerator Repair', slug: 'refrigerator-repair', icon: '🧊' },
  { label: 'Microwave Repair', slug: 'microwave-service', icon: '🍲' },
  { label: 'Fan Service & Repair', slug: 'fan-service', icon: '🌀' },
  { label: 'Light & Chandelier', slug: 'light-service', icon: '💡' },
  { label: 'Home Installations', slug: 'home-installations', icon: '🏠' },
];

const mapServiceToAreaCategorySlug = (svc: TechnicalService): string => {
  const cat = svc.category.toLowerCase();
  const sub = svc.subcategory.toLowerCase();
  const id = svc.id.toLowerCase();
  if (cat.includes('ac')) return 'ac-service';
  if (cat.includes('electrician')) return 'electrician-service';
  if (cat.includes('fan')) return 'fan-service';
  if (cat.includes('light')) return 'light-service';
  if (cat.includes('home installations')) return 'home-installations';
  if (id.includes('chimney') || sub.includes('chimney')) return 'chimney-service';
  if (id.includes('microwave') || sub.includes('microwave')) return 'microwave-service';
  if (id.includes('geyser') || sub.includes('geyser')) return 'geyser-service';
  if (id.includes('ro') || sub.includes('purifier')) return 'ro-service';
  if (id.includes('washing') || sub.includes('washing')) return 'washing-machine-repair';
  if (id.includes('fridge') || sub.includes('refrigerator')) return 'refrigerator-repair';
  return 'electrician-service';
};

export interface AreaInfo {
  name: string;
  slug: string;
  tagline: string;
  landmarks: string[];
  postalCode: string;
  popularServices: string[];
}

const AREA_LIST: AreaInfo[] = [
  {
    name: 'Gaur City 1',
    slug: 'gaur-city-1',
    tagline: '1st to 7th Avenues, Gaur Saundaryam, Gaur City Mall & Galaxy Plaza',
    landmarks: ['1st Avenue', '2nd Avenue', '4th Avenue', '5th Avenue', '6th Avenue', '7th Avenue', 'Gaur Saundaryam', 'Gaur City Mall', 'Galaxy Diamond Plaza', 'City Plaza'],
    postalCode: '201301',
    popularServices: ['AC Service & Jet Wash', 'Electrician', 'RO Filter Replacement', 'Washing Machine Repair']
  },
  {
    name: 'Gaur City 2',
    slug: 'gaur-city-2',
    tagline: '10th, 11th, 12th, 14th, 16th Avenues, Gaur City Center & Galleria Market',
    landmarks: ['10th Avenue', '11th Avenue', '12th Avenue', '14th Avenue', '16th Avenue', 'Gaur City Center', 'Galleria Market', 'Sanskriti Vihar', 'Radicon Vedantam'],
    postalCode: '201301',
    popularServices: ['AC Repair & Diagnostics', 'AC Gas Refill', 'Electrician Doorstep Fix', 'Refrigerator Repair']
  },
  {
    name: 'Char Murti (Gaur Chowk)',
    slug: 'char-murti',
    tagline: 'Char Murti Chowk, Gaur Saundaryam, Mahagun Mywoods, Fusion Homes & Kisan Chowk Societies',
    landmarks: ['Char Murti Chowk', 'Gaur Chowk', 'Kisan Chowk', 'Gaur Saundaryam', 'Mahagun Mywoods', 'Fusion Homes', 'Gaur City Arcade', 'Apex Golf Avenue', 'Amrapali Golf Homes'],
    postalCode: '201301',
    popularServices: ['AC Jet Wash Service', 'Emergency Electrician', 'RO Water Purifier', 'Kitchen Chimney Service']
  },
  {
    name: 'Ek Murti Chowk',
    slug: 'ek-murti',
    tagline: 'Ek Murti, Eco Village 1-2-3, Panchsheel Greens, Cherry County, Ace City & Nirala Estate',
    landmarks: ['Ek Murti Chowk', 'Supertech Eco Village 1, 2 & 3', 'Panchsheel Greens 1 & 2', 'Cherry County', 'Ace City', 'Arihant Arden', 'Nirala Estate', 'Stellar Jeevan', 'Hawelia Valencia'],
    postalCode: '201306',
    popularServices: ['AC Gas Refill', 'AC Jet Wash Service', 'Emergency Electrician', 'RO Membrane Change', 'Geyser Service']
  },
  {
    name: 'Noida Extension',
    slug: 'noida-extension',
    tagline: 'Greater Noida West High-Rise Societies, Commercial Plazas & Tech Hubs',
    landmarks: ['Char Murti Chowk', 'Ek Murti Chowk', 'Kisan Chowk', 'Noida Extension Mall', 'Gaur City', 'Eco Village'],
    postalCode: '201301',
    popularServices: ['AC Service', 'RO Filter Replacement', 'Electrician', 'Appliance Repair']
  },
  {
    name: 'Crossings Republik',
    slug: 'crossings-republik',
    tagline: 'NH-24 Crossings Township, Panchsheel & Supertech Societies',
    landmarks: ['Clement Town', 'Mahagun Mascot', 'Panchsheel Wellington', 'Crossings Galleria', 'GH-7 Crossings'],
    postalCode: '201016',
    popularServices: ['Electrician', 'AC Service', 'Chimney Service', 'Geyser Service', 'Fan Repair']
  },
  {
    name: 'Sector 4',
    slug: 'sector-4',
    tagline: 'Noida Extension Sector 4 Township, Gaur Saundaryam & High-Rise Enclaves',
    landmarks: ['Gaur Saundaryam', 'Amrapali Dream Valley', 'La Residentia', 'Town Park'],
    postalCode: '201306',
    popularServices: ['AC Repair', 'Electrician', 'Chimney Service', 'RO Purifier Service']
  },
  {
    name: 'Sector 16B',
    slug: 'sector-16b',
    tagline: 'Sector 16B High Rise Townships, AJNARA & Eco Village Belt',
    landmarks: ['AJNARA Le Garden', 'Supertech Eco Village 2 & 3', 'Panchsheel Greens 2', 'Nirala Aspire'],
    postalCode: '201306',
    popularServices: ['Electrician', 'RO Service', 'AC Installation', 'Washing Machine Repair']
  },
  {
    name: 'Pari Chowk',
    slug: 'pari-chowk',
    tagline: 'Greater Noida Central Commercial, Metro Station & Sector Hub',
    landmarks: ['Ansal Plaza', 'Jaypee Greens', 'Omega 1', 'Alpha 1 Metro Station', 'Delta 1'],
    postalCode: '201310',
    popularServices: ['Electrician', 'AC on Rent', 'Commercial Wiring', 'AC Servicing']
  },
  {
    name: 'Bisrakh',
    slug: 'bisrakh',
    tagline: 'Bisrakh Jalalpur Township & Surrounding High-Rise Societies',
    landmarks: ['Bisrakh Temple Road', 'Eco Village 1', 'Nirala Estate Phase 1', 'Trident Embassy'],
    postalCode: '201306',
    popularServices: ['Electrician', 'Refrigerator Repair', 'Fan Service', 'AC Wet Wash']
  },
  {
    name: 'Techzone 4',
    slug: 'techzone-4',
    tagline: 'IT Park, Supertech Eco Village 1, Cherry County & Spring Elmas Belt',
    landmarks: ['Supertech Eco Village 1', 'Cherry County', 'Spring Elmas', 'Stellar Jeevan', 'Patwari'],
    postalCode: '201306',
    popularServices: ['AC Service', 'Electrician', 'Washing Machine Repair', 'RO Service']
  },
  {
    name: 'Ecotech',
    slug: 'ecotech',
    tagline: 'Ecotech Industrial & Commercial Zones Greater Noida',
    landmarks: ['Ecotech 2', 'Ecotech 3', 'Ecotech 12', 'Toy City', 'Udyog Kendra'],
    postalCode: '201306',
    popularServices: ['Commercial Electrician', '3-Phase Wiring', 'AC Servicing', 'Industrial Maintenance']
  },
  {
    name: 'Greater Noida West',
    slug: 'greater-noida-west',
    tagline: 'Complete Greater Noida West Township, Gaur City & Sector Network',
    landmarks: ['Gaur City 1 & 2', 'Char Murti', 'Ek Murti', 'Shahberi', 'Surajpur', 'Bisrakh'],
    postalCode: '201306',
    popularServices: ['AC Service & Repair', 'RO Service', 'Electrician', 'All Appliance Services']
  },
  {
    name: 'Ghaziabad',
    slug: 'ghaziabad',
    tagline: 'Indirapuram, Vaishali, Vasundhara, Crossing Republik & Vijay Nagar NCR',
    landmarks: ['Indirapuram Habitat Centre', 'Vaishali Metro', 'Vasundhara Sector 10', 'Shipra Mall'],
    postalCode: '201014',
    popularServices: ['Electrician', 'AC Service', 'Appliances Repair', 'Geyser Service']
  }
];

interface AreaHubPageProps {
  onAddToCart?: (service: TechnicalService, brand?: string) => void;
  cart?: Record<string, CartItem>;
}

export const AreaHubPage: React.FC<AreaHubPageProps> = ({ onAddToCart }) => {
  const { areaSlug } = useParams<{ areaSlug?: string }>();
  const navigate = useNavigate();

  // Redirect legacy singular alias /we-serve/crossing-republik -> /we-serve/crossings-republik
  const rawSlug = areaSlug?.toLowerCase();
  if (rawSlug === 'crossing-republik') {
    return <Navigate to="/we-serve/crossings-republik" replace />;
  }
  const currentArea = rawSlug
    ? AREA_LIST.find(a => a.slug === rawSlug)
    : null;

  // Render Individual Area Landing Page
  if (areaSlug && currentArea) {
    const canonicalSlug = currentArea.slug;
    const isCrossingsHub = canonicalSlug === 'crossings-republik';
    const supportsLocalLanding = VALID_LOCAL_HUBS.includes(canonicalSlug);
    // Filter relevant residential societies for this area
    const matchingSocieties = GREATER_NOIDA_WEST_SOCIETIES.filter(s => {
      if (currentArea.slug === 'greater-noida-west' || currentArea.slug === 'noida-extension') return true;
      if (currentArea.slug === 'gaur-city-1') return s.zone === 'Gaur City 1';
      if (currentArea.slug === 'gaur-city-2') return s.zone === 'Gaur City 2';
      if (currentArea.slug === 'char-murti') return s.zone === 'Char Murti' || s.zone === 'Gaur City 1';
      if (currentArea.slug === 'ek-murti') return s.zone === 'Ek Murti' || s.zone === 'Sector 16B' || s.zone === 'Techzone 4';
      if (currentArea.slug === 'sector-16b') return s.zone === 'Ek Murti' || s.zone === 'Sector 16B';
      if (currentArea.slug === 'techzone-4') return s.zone === 'Techzone 4' || s.sector.includes('Techzone 4');
      return s.hubSlug === currentArea.slug;
    });

    return (
      <div className="min-h-screen bg-slate-50 font-sans pb-16">
        <Helmet>
          <title>{`${currentArea.name} Doorstep AC Service, Electrician & Appliance Repair | KS Electrical`}</title>
          <meta
            name="description"
            content={`Fast 15-30 min doorstep electrician, AC repair, RO service, and appliance repair in ${currentArea.name} (${currentArea.tagline}). Verified local technicians with 30-day warranty.`}
          />
          {matchingSocieties.length === 0 && !isCrossingsHub && (
            <meta name="robots" content="noindex, follow" />
          )}
          <meta 
            name="keywords" 
            content={`AC service ${currentArea.name}, electrician ${currentArea.name}, AC repair Gaur City 1, AC service Gaur City 2, electrician Char Murti, AC mechanic Ek Murti, ${currentArea.landmarks.slice(0, 5).join(', ')}`} 
          />
          <link rel="canonical" href={`https://www.kselectrical.in/we-serve/${canonicalSlug}`} />
        </Helmet>
        
        {/* Dynamic SEO JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": `KS Electrical & AC Services - ${currentArea.name}`,
              "description": `Certified doorstep electrician, AC repair, RO service, and appliance repair in ${currentArea.name}. Under 30-minute dispatch guaranteed.`,
              "telephone": `+91-${businessConfig.contacts[0]}`,
              "url": `https://www.kselectrical.in/we-serve/${canonicalSlug}`,
              "areaServed": {
                "@type": "AdministrativeArea",
                "name": currentArea.name
              },
              "postalCode": currentArea.postalCode,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": currentArea.landmarks.slice(0, 3).join(', '),
                "addressLocality": currentArea.name,
                "addressRegion": "Uttar Pradesh",
                "postalCode": currentArea.postalCode,
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 28.5997,
                "longitude": 77.4526
              },
              "priceRange": "₹49 - ₹4999"
            })
          }}
        />

        {/* HERO SECTION FOR AREA */}
        <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <CheckCircle2 size={14} className="text-emerald-400" />
              Verified Local Hub in {currentArea.name}
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Doorstep AC &amp; Electrician Services in <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue-light via-blue-300 to-emerald-400">
                {currentArea.name}
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {currentArea.tagline}. Certified technicians equipped with digital billing, genuine factory spare parts, and 30-day warranty cover.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
              <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Clock size={13} className="text-amber-400" /> 15-30 Min Dispatch
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-emerald-400" /> 30-Day Money-Back Warranty
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Star size={13} className="text-yellow-400 fill-yellow-400" /> 4.8★ Local Rating (1,200+ Reviews)
              </span>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <Link
                to="/book"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all shadow-lg hover:scale-105"
              >
                <Zap size={16} />
                <span>Book Service Now</span>
              </Link>
              <a
                href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-sm transition-all"
              >
                <PhoneCall size={16} />
                <span>Call Technician</span>
              </a>
            </div>

          </div>
        </section>

        {/* LANDMARKS & COVERED SOCIETIES BADGE BAR */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto -mt-6 relative z-20">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-lg flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0">
                <Building size={20} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
                  Top Societies &amp; Landmarks Covered in {currentArea.name}
                </span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {currentArea.landmarks.map((landmark, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-bold">
                      📍 {landmark}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/we-serve"
              className="text-xs font-bold text-brand-blue hover:underline shrink-0"
            >
              View All Locations →
            </Link>
          </div>
        </section>

        {/* DEDICATED RESIDENTIAL SOCIETIES DIRECTORY FOR THIS AREA */}
        {matchingSocieties.length > 0 ? (
          <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-4">
            <div className="text-left space-y-1">
              <div className="flex items-center gap-2 text-brand-orange text-xs font-black uppercase tracking-wider">
                <Sparkles size={14} />
                <span>Society Doorstep Coverage</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                High-Rise Societies We Serve in {currentArea.name} (15–20 Min Visit)
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm font-semibold">
                Dedicated technician vans stationed near your society gate for instant arrival.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchingSocieties.map((soc, idx) => (
                <div
                  key={idx}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate('/book')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate('/book');
                    }
                  }}
                  className="bg-white border border-slate-200 rounded-2xl p-4.5 shadow-xs hover:shadow-md hover:border-brand-blue transition-all space-y-3 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm leading-snug">
                        {soc.name}
                      </h3>
                      <p className="text-[11px] font-bold text-slate-400">
                        {soc.sector} • {soc.zone}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[10px] font-black shrink-0">
                      ⚡ {soc.avgArrivalTimeMinutes}m
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-100">
                    {soc.popularServices.map((srv, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold">
                        {srv}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400 text-[11px]">Pin: {soc.pincode}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/book');
                      }}
                      className="px-3 py-1.5 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                    >
                      Book in Society
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs text-left">
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Service Coverage Around {currentArea.name} (PIN: {currentArea.postalCode})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our technician team handles doorstep visits across verified sectors and landmarks near {currentArea.landmarks.join(', ')}. We are actively expanding the society-level directory for {currentArea.name}. Call or book online with your exact flat and sector details to confirm slot availability.
              </p>
              <div className="flex flex-wrap gap-2">
                {currentArea.popularServices.map((srv, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold">
                    {srv}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* DIRECT DOORSTEP SERVICE LINKS FOR THIS AREA */}
        <section className="pt-4 pb-2 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <h2 className="text-sm sm:text-base font-black text-slate-900 uppercase tracking-wider">
              Explore Specific Services in {currentArea.name}
            </h2>
            <div className="flex flex-wrap gap-2">
              {AREA_CORE_SERVICE_LINKS.map((srv) => (
                <Link
                  key={srv.slug}
                  to={supportsLocalLanding ? `/services/${srv.slug}/${canonicalSlug}` : `/services/${srv.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-brand-blue rounded-xl text-xs font-bold text-slate-800 hover:text-brand-blue transition-colors"
                >
                  <span>{srv.icon}</span>
                  <span>{srv.label} in {currentArea.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES CATALOG GRID */}
        <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Available Doorstep Services in {currentArea.name}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Select a service below to book certified technician visit in {currentArea.name}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesData.map((svc) => {
              const areaCatSlug = mapServiceToAreaCategorySlug(svc);
              const serviceLinkPath = supportsLocalLanding
                ? `/services/${areaCatSlug}/${canonicalSlug}`
                : `/services/${getServiceSlugById(svc.id) || areaCatSlug}`;
              return (
              <div
                key={svc.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-brand-blue transition-all duration-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{svc.imageUrl ? '⚡' : '🔧'}</span>
                    <span className="px-2 py-0.5 bg-blue-50 text-brand-blue text-[10px] font-bold uppercase rounded">
                      {svc.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">
                    <Link to={serviceLinkPath} className="hover:text-brand-blue hover:underline transition-colors">
                      {svc.name}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {svc.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">Inspection Rate</span>
                    <span className="text-base font-black text-slate-900">₹{svc.price}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={serviceLinkPath}
                      className="px-2.5 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-brand-blue rounded-xl text-xs font-bold transition-colors"
                    >
                      Rates
                    </Link>
                    {onAddToCart && (
                      <button
                        type="button"
                        onClick={() => onAddToCart(svc)}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        + Cart
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate('/book')}
                      className="px-3.5 py-2 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </section>

      </div>
    );
  }

  // Render MAIN AREA DIRECTORY HUB (`/we-serve`)
  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-16">
      <Helmet>
        <title>Areas We Serve | Gaur City 1, Gaur City 2, Char Murti, Ek Murti &amp; Greater Noida West</title>
        <meta
          name="description"
          content="Explore all areas and residential societies served by KS Electrical across Gaur City 1, Gaur City 2, Char Murti Chowk, Ek Murti, Eco Village, Panchsheel Greens, and Greater Noida West. 15-30 min arrival guaranteed."
        />
        <meta 
          name="keywords" 
          content="Gaur City 1 AC service, Gaur City 2 electrician, Char Murti AC repair, Ek Murti electrician, Eco Village AC service, Panchsheel Greens, Cherry County, Noida Extension, Greater Noida West societies"
        />
        <link rel="canonical" href="https://www.kselectrical.in/we-serve" />
      </Helmet>
      
      {/* Top Header */}
      <section className="bg-slate-900 text-white py-12 md:py-16 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-extrabold text-xs uppercase tracking-wider">
          <Sparkles size={14} className="text-blue-400" />
          Coverage Area Network
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
          Areas &amp; Societies We Serve
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Select your area or residential society below for instant 15-30 minute doorstep technician dispatch in Gaur City 1, Gaur City 2, Char Murti, Ek Murti &amp; Greater Noida West.
        </p>
      </section>

      {/* Interactive Location Checklist Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 space-y-8">
        
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <MapPin size={22} className="text-brand-blue" />
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Primary Regional Hubs (Gaur City, Char Murti, Ek Murti)
              </h2>
            </div>
            <span className="hidden sm:inline-block text-xs font-bold text-slate-400">
              {AREA_LIST.length} Hubs Available
            </span>
          </div>

          {/* Area Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {AREA_LIST.map((area) => {
              const isHighPriority = ['gaur-city-1', 'gaur-city-2', 'char-murti', 'ek-murti'].includes(area.slug);
              return (
                <Link
                  key={area.slug}
                  to={`/we-serve/${area.slug}`}
                  className={`group p-5 rounded-2xl transition-all duration-200 flex flex-col justify-between space-y-3 cursor-pointer shadow-sm hover:shadow-md border ${
                    isHighPriority
                      ? 'bg-blue-50/50 border-blue-200 hover:border-brand-blue'
                      : 'bg-slate-50 hover:bg-blue-50/40 border-slate-200 hover:border-brand-blue'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-emerald-600 font-extrabold text-sm">
                      <CheckCircle2 size={18} className="shrink-0" />
                      <span className="group-hover:text-brand-blue transition-colors">{area.name}</span>
                    </div>
                    <ArrowRight size={16} className="text-slate-400 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {area.tagline}
                  </p>

                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold text-slate-400">
                    <span>Pin: {area.postalCode}</span>
                    <span className="text-brand-blue font-extrabold">View Hub →</span>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>

        {/* COMPLETE RESIDENTIAL SOCIETIES DIRECTORY */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] text-brand-orange bg-orange-50 border border-orange-200 px-3 py-1 rounded-full font-black uppercase tracking-wider inline-block mb-1">
                30+ High-Rise Societies
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Residential Societies Network in Gaur City, Char Murti &amp; Ek Murti
              </h2>
            </div>
            <Link to="/book" className="hidden sm:inline-flex items-center gap-1.5 text-xs font-black text-brand-blue hover:underline">
              <span>Book Doorstep Visit</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GREATER_NOIDA_WEST_SOCIETIES.map((soc, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between space-y-3 hover:border-brand-blue hover:bg-white transition-all shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-100/60 px-2 py-0.5 rounded">
                      {soc.zone}
                    </span>
                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      ⚡ {soc.avgArrivalTimeMinutes}m Dispatch
                    </span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm mt-2 leading-snug">
                    {soc.name}
                  </h3>
                  <p className="text-[11px] font-bold text-slate-500 mt-0.5">
                    {soc.sector}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-bold">Pin: {soc.pincode}</span>
                  <Link
                    to={`/we-serve/${soc.hubSlug}`}
                    className="text-xs font-black text-brand-blue hover:underline"
                  >
                    View Hub →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
};

export default AreaHubPage;
