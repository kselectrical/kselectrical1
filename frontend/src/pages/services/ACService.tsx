import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Droplets,
  HelpCircle,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Wrench,
  X,
  Settings,
} from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { ServiceGrid } from '../../components/ServiceGrid';
import { ACBillMascotCard } from '../../components/ACBillMascotCard';
import type { TechnicalService, CartItem } from '../../types';
import type { BusinessConfig } from '../../data';

interface ACServiceProps {
  cityName?: string;
  customServiceSlug?: string;
  customServiceName?: string;
  services: TechnicalService[];
  cart: Record<string, CartItem>;
  onAddToCart: (service: TechnicalService, brand?: string) => void;
  onRemoveFromCart: (serviceId: string, brand?: string) => void;
  businessConfig: BusinessConfig;
  customServiceType?: string;
}

interface RateRow {
  item: string;
  charge: string;
  note: string;
}

interface RateGroup {
  id: string;
  title: string;
  rows: RateRow[];
}

const SUBCATEGORY_ORDER = [
  'Service',
  'Repair & Gas Refill',
  'Installation / Uninstallation',
];

const QUICK_JUMP_TABS = [
  { label: 'Service', subcat: 'Service', icon: Droplets },
  { label: 'Repair & Gas Refill', subcat: 'Repair & Gas Refill', icon: Wrench },
  { label: 'Installation / Uninstallation', subcat: 'Installation / Uninstallation', icon: Settings },
] as const;

const AC_SPARE_PARTS_RATES: RateGroup[] = [
  {
    id: 'gas-and-leak',
    title: 'Gas Charging & Leak Work',
    rows: [
      { item: 'Split AC Gas Refill (R32 / R22)', charge: '₹2,799', note: 'Complete refill; approval before work' },
      { item: 'Nitrogen Pressure Leak Test', charge: '₹399', note: 'When pinhole leak trace is required; approval before work' },
      { item: 'Minor Flare Joint Re-flaring & Nut', charge: '₹349', note: 'Per joint; approval before work' },
      { item: 'Copper Coil Brazing / Leak Repair', charge: '₹499 – ₹999', note: 'Depends on leak location; approval before work' },
      { item: 'Vacuuming (Standalone)', charge: '₹299', note: 'Included with full gas refill; approval before work' },
    ],
  },
  {
    id: 'electrical-parts',
    title: 'Electrical & Cooling Spare Parts',
    rows: [
      { item: 'Dual Run Capacitor (35–60 MFD)', charge: '₹399 – ₹599', note: 'Genuine part; approval before work' },
      { item: 'Fan Motor Capacitor (2–6 MFD)', charge: '₹199 – ₹299', note: 'Genuine part; approval before work' },
      { item: 'Contactor (Single / Double Pole)', charge: '₹499 – ₹799', note: 'Depends on tonnage; approval before work' },
      { item: 'Room / Coil Temperature Sensor', charge: '₹299 – ₹449', note: 'OEM-compatible; approval before work' },
      { item: 'Non-Inverter PCB Repair', charge: '₹999 – ₹1,499', note: 'Bench repair estimate; approval before work' },
      { item: 'Inverter PCB Repair (Indoor/Outdoor)', charge: '₹1,699 – ₹2,999', note: 'Based on model & fault; approval before work' },
      { item: 'Indoor Blower / Swing Motor', charge: '₹899 – ₹1,899', note: 'Depends on brand; approval before work' },
      { item: 'Outdoor Condenser Fan Motor', charge: '₹1,499 – ₹2,499', note: 'Depends on tonnage; approval before work' },
    ],
  },
  {
    id: 'install-materials',
    title: 'Installation Piping & Mounting Materials',
    rows: [
      { item: 'Insulated Copper Pipe Pair (Per Meter)', charge: '₹850 – ₹1,150 / m', note: '0.8mm seamless copper; approval before work' },
      { item: 'Heavy-Duty Outdoor Wall Stand (Pair)', charge: '₹699 – ₹899', note: 'Powder-coated steel; approval before work' },
      { item: 'Flexible Drain Pipe (Per Meter)', charge: '₹80 / m', note: 'Measured on site; approval before work' },
      { item: 'Wall Core Drilling (Per Hole)', charge: '₹399 – ₹599', note: 'Standard brick/RCC wall; approval before work' },
      { item: '4-Core Communication Cable (Per Meter)', charge: '₹140 – ₹180 / m', note: 'Copper flexible cable; approval before work' },
      { item: 'Anti-Vibration Rubber Pads (Set of 4)', charge: '₹249', note: 'Reduces outdoor shaking; approval before work' },
    ],
  },
  {
    id: 'drain-and-coil',
    title: 'Drain Line & Coil Care Charges',
    rows: [
      { item: 'Drain Pipe Blockage Flush', charge: '₹299', note: 'Water leakage clearing labour; approval before work' },
      { item: 'Anti-Rust Protective Coil Coating', charge: '₹399', note: 'Recommended near drains/dust; approval before work' },
      { item: 'Evaporator / Condenser Coil Replacement', charge: 'Quoted after inspection', note: 'Model-specific OEM part; approval before work' },
    ],
  },
];

const WORK_STEPS = [
  {
    step: 1,
    title: 'Pre-Service Electrical & Cooling Check',
    desc: 'Before opening the unit, the technician checks power supply, remote response, airflow, drain slope, and existing cooling output.',
  },
  {
    step: 2,
    title: 'Mess-Free Waterproof AC Jacket Jet Cleaning',
    desc: 'A waterproof catch jacket is wrapped under the indoor unit to protect your bedroom wall and floor while high-pressure water cleans coils, blower wheel, and drain tray.',
  },
  {
    step: 3,
    title: 'Gas Pressure & Compressor AMP Check',
    desc: 'Using a digital clamp meter and pressure gauge, we verify compressor current draw (AMP) and refrigerant pressure—no guesswork.',
  },
  {
    step: 4,
    title: 'Genuine Spare Parts (Only If Approved)',
    desc: 'If any faulty capacitor, sensor, pipe, or gas refill is needed, we share the exact rate upfront and proceed only after your confirmation.',
  },
  {
    step: 5,
    title: 'Final Cooling Test & Spotless Cleanup',
    desc: 'We confirm steady cool air, clear drain flow, wipe down the work area, and issue a digital bill with eligible post-service warranty.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Upfront Rate Card',
    ks: 'Fixed transparent rates shown online before booking',
    local: 'Verbal estimates that change after opening the unit',
  },
  {
    feature: 'Inspection Fee Policy',
    ks: '₹299 check-up adjusted in final bill if repair availed',
    local: 'Visit charges often not adjusted or vary by technician',
  },
  {
    feature: 'Jet Cleaning Cleanliness',
    ks: 'Waterproof catch jacket prevents wall & floor splashes',
    local: 'Basic bucket wash or dry brush with messy splashes',
  },
  {
    feature: 'Spare Parts & Approval',
    ks: 'Customer approval before work; genuine parts billed clearly',
    local: 'Unbranded spares fitted without written itemized bill',
  },
  {
    feature: 'Post-Service Warranty',
    ks: 'Written warranty on eligible repairs (15–60 days)',
    local: 'No receipt or follow-up guarantee once paid',
  },
  {
    feature: 'Technician Accountability',
    ks: 'Background-verified local team & direct helpline support',
    local: 'Unverified freelancer with no central support line',
  },
];

const getLocalFaqs = (locationLabel: string) => [
  {
    q: `Is the ₹299 AC repair check-up fee adjusted if I go ahead with the repair?`,
    a: `Yes. The ₹299 fee covers inspection and diagnosis only—it is fully adjusted in your final bill when you avail the repair on the same visit. Spare parts and gas charging are billed separately after your approval.`,
  },
  {
    q: `What is included in the ₹499 Split AC Jet Wash & Service?`,
    a: `Our ₹499 Split AC Jet Wash covers indoor coil and blower high-pressure cleaning using a waterproof catch jacket, filter wash, drain tray flush, outdoor condenser fin wash, and basic cooling check. Gas refill and spare parts are not included.`,
  },
  {
    q: `Which areas do you cover for same-day AC service?`,
    a: `We dispatch local AC technicians across ${locationLabel}, including Gaur City 1, Gaur City 2, Char Murti, Ek Murti, Noida Extension, Greater Noida West, Crossings Republik, and Ghaziabad.`,
  },
  {
    q: `When does an AC actually need gas refilling?`,
    a: `AC gas runs in a sealed copper loop and does not finish during normal use. Refilling is only needed if there is a leak or frost/low pressure issue. We verify pressure and AMP readings first before recommending the ₹2,799 R32/R22 gas refill.`,
  },
  {
    q: `Are copper pipe, wall stand, and core drilling included in the ₹1,299 Split AC installation?`,
    a: `No. ₹1,299 covers standard Split AC mounting labour, drain setup, and trial run. Copper piping, outdoor wall bracket, core drilling, extra cable, and gas top-up (if needed) are charged strictly per the transparent rate table above after your approval.`,
  },
  {
    q: `How quickly can a technician reach Gaur City 1 & 2, Char Murti, or Ek Murti?`,
    a: `Because our team operates from Greater Noida West hubs, typical arrival time in Gaur City 1 & 2, Char Murti, Ek Murti, and nearby high-rise societies is 30–60 minutes depending on slot availability.`,
  },
];

const LOCAL_AREAS = [
  { label: 'Gaur City 1', to: '/services/ac-service/gaur-city-1' },
  { label: 'Gaur City 2', to: '/services/ac-service/gaur-city-2' },
  { label: 'Char Murti', to: '/services/ac-service/char-murti' },
  { label: 'Ek Murti', to: '/services/ac-service/ek-murti' },
  { label: 'Noida Extension', to: '/services/ac-service/noida-extension' },
  { label: 'Greater Noida West', to: '/services/ac-service/greater-noida-west' },
  { label: 'Crossings Republik', to: '/services/ac-service/crossings-republik' },
  { label: 'Ghaziabad', to: '/services/ac-service/indirapuram' },
];

export const ACService: React.FC<ACServiceProps> = ({
  cityName,
  services,
  cart,
  onAddToCart,
  onRemoveFromCart,
  businessConfig,
  customServiceType,
  customServiceSlug,
  customServiceName,
}) => {
  const navigate = useNavigate();
  const [activeSubcat, setActiveSubcat] = useState<string>('Service');
  const [openRateTable, setOpenRateTable] = useState<boolean>(true);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const displayCity = cityName ? cityName.trim() : '';
  const locationLabel = displayCity || 'Gaur City 1 & 2, Noida Extension, Greater Noida West & Ghaziabad';
  const primaryPhone = businessConfig.contacts[0] || '7500012911';

  const isRepair = customServiceType === 'ac-repair';
  const isInst = customServiceType === 'ac-installation';
  const pageTitleLabel = customServiceName || (isRepair ? 'AC Repair & Gas Refill' : isInst ? 'AC Installation' : 'AC Service & Repair');

  // Filter AC Services and sort into exact 3-tab order
  const orderedAcServices = useMemo(() => {
    const filtered = services.filter((s) => s.category === 'AC Services');
    return [...filtered].sort((a, b) => {
      const aIdx = SUBCATEGORY_ORDER.indexOf(a.subcategory);
      const bIdx = SUBCATEGORY_ORDER.indexOf(b.subcategory);
      const safeA = aIdx === -1 ? 99 : aIdx;
      const safeB = bIdx === -1 ? 99 : bIdx;
      if (safeA !== safeB) return safeA - safeB;
      return a.price - b.price;
    });
  }, [services]);

  const faqs = useMemo(() => getLocalFaqs(locationLabel), [locationLabel]);

  const scrollToSubcategory = (subcat: string) => {
    setActiveSubcat(subcat);
    const id = `sec-${subcat.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`;
    const el = document.getElementById(id);
    if (el) {
      const offset = window.innerWidth < 768 ? 140 : 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const siteDomain = businessConfig.website.startsWith('http')
    ? businessConfig.website
    : `https://${businessConfig.website}`;
  const normalizedLocSlug = displayCity
    ? (() => {
        const s = displayCity.toLowerCase().replace(/\s+/g, '-');
        if (s.startsWith('char-murti')) return 'char-murti';
        if (s.startsWith('ek-murti')) return 'ek-murti';
        if (s === 'crossing-republik' || s === 'crossings-republik') return 'crossings-republik';
        return s;
      })()
    : '';
  const canonicalServiceSlug = customServiceSlug || 'ac-service';
  const canonicalPath = displayCity
    ? `/services/${canonicalServiceSlug}/${normalizedLocSlug}`
    : `/services/${canonicalServiceSlug}`;
  const canonicalUrl = `${siteDomain}${canonicalPath}`;

  const seoTitle = displayCity
    ? `${pageTitleLabel} in ${displayCity} | Transparent Rate Card | KS Electrical`
    : `${pageTitleLabel} in Gaur City & Greater Noida West | Rate Card | KS Electrical`;

  const seoDescription = `Transparent ${pageTitleLabel.toLowerCase()} in ${locationLabel}. AC check-up ₹299 (adjusted on repair), Split Jet Wash ₹499, R32/R22 Gas Refill ₹2,799, Install ₹1,299, Uninstall ₹699.`;

  const breadcrumbsList = [
    { label: 'Services', path: '/services' },
    { label: 'AC Service', path: '/services/ac-service' },
    ...(displayCity ? [{ label: displayCity, path: canonicalPath }] : []),
  ];

  const lowestPrice = orderedAcServices.length > 0
    ? Math.min(...orderedAcServices.map((s) => s.price))
    : 299;
  const highestPrice = orderedAcServices.length > 0
    ? Math.max(...orderedAcServices.map((s) => s.price))
    : 2799;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${pageTitleLabel} in ${displayCity || 'Gaur City & Greater Noida West'}`,
    provider: {
      '@type': 'LocalBusiness',
      name: businessConfig.name,
      telephone: `+91-${primaryPhone}`,
      contactPoint: (businessConfig.contacts?.length ? businessConfig.contacts : ['7500012911', '7895321472']).map((num) => ({
        '@type': 'ContactPoint',
        telephone: `+91-${num}`,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi'],
      })),
      url: siteDomain,
    },
    areaServed: displayCity ? [displayCity] : businessConfig.serviceAreas,
    description: seoDescription,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: lowestPrice,
      highPrice: highestPrice,
      offerCount: orderedAcServices.length,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: businessConfig.name,
    image: `${siteDomain}/images/services/ac-service-gaur-city.webp`,
    telephone: `+91-${primaryPhone}`,
    contactPoint: (businessConfig.contacts?.length ? businessConfig.contacts : ['7500012911', '7895321472']).map((num) => ({
      '@type': 'ContactPoint',
      telephone: `+91-${num}`,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    })),
    email: businessConfig.email,
    url: siteDomain,
    priceRange: '₹299 - ₹2799',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Gaur City 1, Greater Noida West',
      addressLocality: 'Noida Extension',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201301',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.5997,
      longitude: 77.4526,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: 4.8,
      reviewCount: 185,
      bestRating: 5,
      worstRating: 1,
    },
    areaServed: displayCity ? [displayCity] : businessConfig.serviceAreas,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbsList.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `${siteDomain}${item.path}`,
    })),
  };

  const whatsappText = encodeURIComponent(
    `Hello KS Electrical, I would like to book ${pageTitleLabel} in ${displayCity || 'Gaur City / Noida Extension'}. Please share available time slots.`
  );

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Breadcrumbs items={breadcrumbsList} />

      {/* Top Quick Highlight Strip */}
      <div className="bg-emerald-700 text-white px-4 py-2.5 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs sm:text-sm font-bold">
          <div className="flex items-center gap-2">
            <MapPin size={15} className="shrink-0" />
            <span>
              Same-day AC Service in{' '}
              <span className="font-black underline underline-offset-2">
                {displayCity || 'Gaur City 1 & 2, Char Murti, Ek Murti & Noida Extension'}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-xs font-black">
            <span className="bg-white/20 border border-white/30 rounded-lg px-2.5 py-1 whitespace-nowrap">
              Check-up ₹299 • Jet Wash ₹499
            </span>
            <a
              href={`tel:+91${primaryPhone}`}
              className="bg-white text-emerald-800 hover:bg-emerald-50 rounded-lg px-3 py-1 whitespace-nowrap transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-slate-950 text-white py-12 sm:py-16 px-4 sm:px-6 text-left font-sans border-b border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange border border-brand-orange/30">
                KS Electrical &amp; AC Services
              </span>
              <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Transparent Rate Card
              </span>
              <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                No Hidden Charges
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {displayCity
                ? `${pageTitleLabel} in ${displayCity}`
                : `${pageTitleLabel} in Gaur City & Greater Noida West`}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed max-w-2xl">
              Clear upfront labour pricing for Split AC jet cleaning, repair check-up, R32/R22 gas
              refill, installation, and uninstallation. The ₹299 inspection fee is adjusted in your
              final bill if repair is availed.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#ac-services-grid"
                className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white rounded-xl px-5 py-3 text-xs font-black uppercase tracking-wider shadow-sm transition-colors"
              >
                <span>Select Service</span>
                <ArrowRight size={14} />
              </a>
              <a
                href="#spare-parts-rate-card"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white rounded-xl px-5 py-3 text-xs font-black uppercase tracking-wider transition-colors"
              >
                <span>View Parts Rate Card</span>
              </a>
              <a
                href={`https://wa.me/91${primaryPhone}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl px-5 py-3 text-xs font-black uppercase tracking-wider transition-colors"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:+91${primaryPhone}`}
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl px-4 py-3 text-xs font-black uppercase tracking-wider transition-colors"
              >
                <PhoneCall size={14} />
                <span>+91 {primaryPhone}</span>
              </a>
            </div>
          </div>

          {/* Quick Rate Summary Card */}
          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-300 border-b border-slate-800 pb-2.5">
              Quick AC Rate Summary
            </h2>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li className="flex justify-between gap-2">
                <span className="text-slate-300">Repair / Check-up</span>
                <span className="font-black text-white">₹299</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-slate-300">Split AC Jet Wash</span>
                <span className="font-black text-white">₹499</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-slate-300">Gas Refill (R32 / R22)</span>
                <span className="font-black text-white">₹2,799</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-slate-300">Split AC Install</span>
                <span className="font-black text-white">₹1,299</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-slate-300">Split AC Uninstallation</span>
                <span className="font-black text-white">₹699</span>
              </li>
            </ul>
            <p className="text-[11px] text-amber-300 font-semibold pt-2 border-t border-slate-800 leading-relaxed">
              Check-up fee is adjusted if repair is availed. Spare parts &amp; gas are extra after
              your approval.
            </p>
          </div>
        </div>
      </section>

      {/* PART 1: Sub-category Quick Jump Links */}
      <div className="sticky top-14 z-30 bg-white border-b border-slate-200 px-4 py-3 font-sans">
        <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 shrink-0 mr-1 hidden sm:inline">
            Jump to:
          </span>
          {QUICK_JUMP_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubcat === tab.subcat;
            return (
              <button
                key={tab.subcat}
                type="button"
                onClick={() => scrollToSubcategory(tab.subcat)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-orange-50 hover:border-brand-orange/40 hover:text-brand-orange'
                }`}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
              </button>
            );
          })}
          <a
            href="#spare-parts-rate-card"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap border border-blue-200 bg-blue-50 text-brand-blue hover:bg-blue-100 transition-colors shrink-0 ml-auto"
          >
            <span>Standard Parts Rates</span>
          </a>
        </div>
      </div>

      {/* PART 2: Clean Service Cards */}
      <div id="ac-services-grid" className="bg-slate-50 border-b border-slate-200">
        <ServiceGrid
          services={orderedAcServices}
          selectedCategory="AC Services"
          cart={cart}
          onAddToCart={onAddToCart}
          onRemoveFromCart={onRemoveFromCart}
          onProceedToCheckout={() => navigate('/checkout')}
        />
      </div>

      {/* Animated Cartoon AC Bill Calculator Promo Card */}
      <div className="bg-white pt-10 pb-2 px-4 sm:px-6 font-sans">
        <div className="max-w-5xl mx-auto">
          <ACBillMascotCard />
        </div>
      </div>

      {/* PART 3: Standard Rate Card & Spare Parts Table */}
      <section
        id="spare-parts-rate-card"
        className="bg-white py-14 px-4 sm:px-6 border-b border-slate-200 text-left font-sans scroll-mt-24"
      >
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-brand-blue bg-blue-50 border border-blue-200 px-3 py-1 rounded-full inline-block">
                Transparent Billing
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight pt-1">
                Standard AC Rate Card &amp; Spare Parts List
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Indicative charges for common AC parts and installation materials. Customer approval
                is always taken before any work or replacement begins.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenRateTable((prev) => !prev)}
              aria-expanded={openRateTable}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black shrink-0 cursor-pointer transition-colors"
            >
              <span>{openRateTable ? 'Hide Rate Table' : 'Show Rate Table'}</span>
              {openRateTable ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
          </div>

          {/* Inspection Policy Note */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
            <ShieldCheck size={18} className="text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-900 font-semibold leading-relaxed">
              <strong>Important Note:</strong> The ₹299 inspection fee is adjusted in your final
              bill if repair is availed during the same visit. Spare parts, gas charging, copper
              pipe, and wall stand are not included in inspection or jet-wash labour rates.
            </p>
          </div>

          {openRateTable && (
            <div className="space-y-5">
              {AC_SPARE_PARTS_RATES.map((group) => (
                <div
                  key={group.id}
                  className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
                >
                  <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between">
                    <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider">
                      {group.title}
                    </h3>
                    <span className="text-[10px] font-bold text-slate-300">
                      Customer approval before work
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase tracking-wider text-slate-500">
                          <th className="px-5 py-3">Part / Service Item</th>
                          <th className="px-5 py-3 whitespace-nowrap">Standard Rate</th>
                          <th className="px-5 py-3">Billing Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                        {group.rows.map((row) => (
                          <tr key={row.item} className="hover:bg-slate-50/70">
                            <td className="px-5 py-3.5 font-bold text-slate-900">{row.item}</td>
                            <td className="px-5 py-3.5 font-black text-brand-orange whitespace-nowrap">
                              {row.charge}
                            </td>
                            <td className="px-5 py-3.5 text-xs text-slate-500 font-medium">
                              {row.note}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                * Final spare part pricing may vary slightly by AC brand, tonnage (1T / 1.5T / 2T),
                and inverter vs. non-inverter model. Written estimate is shared before work starts.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* PART 4: How Our Service Works (Step-by-Step) & Inclusions */}
      <section className="bg-slate-50 py-14 px-4 sm:px-6 border-b border-slate-200 text-left font-sans">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full inline-block">
              Step-by-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight pt-1">
              How Our AC Service Works &amp; What&apos;s Included
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 5 Steps */}
            <div className="lg:col-span-7 space-y-4">
              {WORK_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-start gap-4 shadow-xs"
                >
                  <span className="w-8 h-8 rounded-xl bg-slate-900 text-white text-xs font-black flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Inclusions vs Exclusions */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-3 shadow-xs">
                <h3 className="text-sm font-black text-emerald-800 uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Included in AC Jet Service (₹499)</span>
                </h3>
                <ul className="space-y-2 text-xs font-semibold text-slate-700">
                  {[
                    'Pre-service electrical & airflow inspection',
                    'Waterproof AC catch jacket for mess-free cleaning',
                    'High-pressure jet wash of indoor coils & blower',
                    'Filter cleaning & drain tray flush',
                    'Outdoor condenser fin wash',
                    'Gas pressure & AMP reading check',
                    'Final cooling test & cleanup',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                  <X size={16} className="text-rose-500" />
                  <span>Charged Extra (Only If Approved)</span>
                </h3>
                <ul className="space-y-2 text-xs font-semibold text-slate-600">
                  {[
                    'Refrigerant gas refill (R32 / R22) — ₹2,799',
                    'Genuine spare parts (capacitor, sensor, PCB, motor)',
                    'Copper pipe, wall bracket, drain pipe, core cutting',
                    'Ladder/scaffolding for unreachable outdoor ledges',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-rose-500 font-black mt-0.5">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 5: KS Electrical vs. Local Unorganized Mechanics + Local SEO FAQ */}
      <section className="bg-white py-14 px-4 sm:px-6 border-b border-slate-200 text-left font-sans">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Comparison Table */}
          <div className="space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-brand-orange bg-orange-50 border border-orange-200 px-3 py-1 rounded-full inline-block">
                Why Homeowners Trust Us
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight pt-1">
                KS Electrical vs. Local Unorganized Mechanics
              </h2>
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white text-[11px] font-black uppercase tracking-wider">
                      <th className="px-5 py-3.5">Comparison Point</th>
                      <th className="px-5 py-3.5 text-emerald-300">KS Electrical &amp; AC Services</th>
                      <th className="px-5 py-3.5 text-slate-300">Local Unorganized Mechanics</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5 font-extrabold text-slate-900 whitespace-nowrap">
                          {row.feature}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-emerald-800 bg-emerald-50/40">
                          <span className="inline-flex items-start gap-2">
                            <Check size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                            <span>{row.ks}</span>
                          </span>
                        </td>
                        <td className="px-5 py-3.5 font-medium text-slate-500">
                          <span className="inline-flex items-start gap-2">
                            <X size={14} className="text-slate-400 shrink-0 mt-0.5" />
                            <span>{row.local}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Local SEO FAQs */}
          <div className="space-y-5 max-w-4xl">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Helpful answers for homeowners in Gaur City 1 &amp; 2, Noida Extension, Greater Noida
                West, Char Murti, Ek Murti, Crossings Republik &amp; Ghaziabad.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-slate-50/60 border border-slate-200 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold text-slate-900">
                        <HelpCircle size={16} className="text-brand-orange shrink-0" />
                        <span>{faq.q}</span>
                      </span>
                      {isOpen ? (
                        <ChevronUp size={16} className="text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown size={16} className="text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed border-t border-slate-200/70 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Local Areas Internal Links */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              AC Service Areas We Cover
            </h3>
            <div className="flex flex-wrap gap-2">
              {LOCAL_AREAS.map((area) => (
                <Link
                  key={area.to}
                  to={area.to}
                  className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-brand-orange/40 text-xs font-bold text-slate-700 hover:text-brand-orange transition-colors"
                >
                  AC Service in {area.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ACService;
