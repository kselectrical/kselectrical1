import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { ServiceGrid } from '../../components/ServiceGrid';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Check,
  CheckCircle,
  CheckCircle2,
  ArrowRight,
  Shield,
  ShieldCheck,
  MessageCircle,
  PhoneCall,
  Wrench,
  X,
} from 'lucide-react';
import type { TechnicalService, CartItem } from '../../types';
import type { BusinessConfig } from '../../data';
import { generateLocalContent, generateLocalSchemas } from './localSeoEngine';
import { RICH_SERVICES_MAP } from './serviceRichData';

const COMPARISON_ROWS = [
  {
    feature: 'Upfront Rate Card',
    ks: 'Fixed standard rates shown online before booking',
    local: 'Verbal estimates that often change after starting work',
  },
  {
    feature: 'Inspection Fee Policy',
    ks: 'Check-up fee adjusted in final bill if repair is availed',
    local: 'Visit charges rarely adjusted or vary per technician',
  },
  {
    feature: 'Spare Parts & Approval',
    ks: 'Exact quote & customer approval before replacing any part',
    local: 'Unbranded parts fitted without clear itemized billing',
  },
  {
    feature: 'Workmanship & Cleanup',
    ks: 'Post-work testing, safety checks & clean work area',
    local: 'Minimal testing and mess left behind after repair',
  },
  {
    feature: 'Post-Service Warranty',
    ks: '30-day doorstep warranty on eligible repairs & service',
    local: 'No receipt or follow-up guarantee once payment is done',
  },
  {
    feature: 'Technician Accountability',
    ks: 'Verified local team with direct phone & WhatsApp support',
    local: 'Unverified freelancer with no central support desk',
  },
];

const getLocalSeoFaqs = (serviceName: string, locationLabel: string, lowestPrice: number): FAQ[] => [
  {
    q: `Which areas do you cover for doorstep ${serviceName.toLowerCase()}?`,
    a: `We provide same-day ${serviceName.toLowerCase()} across ${locationLabel}, including Gaur City 1 & 2, Noida Extension, Greater Noida West, Char Murti, Ek Murti, Crossings Republik, and nearby Ghaziabad societies.`,
  },
  {
    q: `Is the inspection fee adjusted if I proceed with ${serviceName.toLowerCase()}?`,
    a: `Yes. The inspection/check-up charge (starting ₹${lowestPrice} depending on the task) is adjusted in your final bill if you avail the repair on the same visit. Spare parts are charged extra only after your prior approval.`,
  },
  {
    q: `How quickly can a technician reach Gaur City 1 & 2, Char Murti, or Ek Murti?`,
    a: `Our local field technicians operate around Greater Noida West and Noida Extension, so typical doorstep arrival in Gaur City 1 & 2, Char Murti, Ek Murti, and Crossings Republik is 30–60 minutes based on slot availability.`,
  },
  {
    q: `Do you share spare part prices before replacing anything?`,
    a: `Yes. Our spare parts rate table above shows estimated ranges upfront. The technician inspects the appliance, shares the exact quote, and replaces parts only after your confirmation.`,
  },
  {
    q: `Do I get a warranty on ${serviceName.toLowerCase()} repairs in Noida Extension & Ghaziabad?`,
    a: `Yes. Eligible repairs and workmanship carry a 30-day doorstep service warranty (and 60-day warranty on eligible refrigerator/AC gas charging) with digital invoice support.`,
  },
];

interface SEOOverride {
  title: string;
  description: string;
  keyword: string;
  heading: string;
  intro: string;
}

const getSEOContent = (
  serviceSlug: string,
  serviceName: string,
  cityName: string,
  businessName: string,
  overviewText: string
): SEOOverride => {
  const normCity = cityName ? cityName.trim() : '';
  const locationHeader = normCity ? `in ${normCity}` : 'in Greater Noida, Gaur City & Noida Extension';
  const displayCity = normCity || 'Greater Noida, Gaur City & Noida Extension';

  // Standardize slug
  let cleanSlug = serviceSlug.toLowerCase();
  if (cleanSlug === 'electrician-service') cleanSlug = 'electrician';

  // Local SEO enriched keywords list
  const keyword = `Electrician near me, AC repair in Gaur City, Best RO service Noida Extension, Greater Noida Electrician, ${serviceName} in Greater Noida, ${serviceName} Gaur City, home service ${displayCity}, ${serviceName} Noida Extension, Best ${serviceName} near me`;

  let title = `Best ${serviceName} ${locationHeader} | ${businessName}`;
  let description = `Trusted ${serviceName.toLowerCase()} ${locationHeader}. Verified technicians, clear upfront quote, fast doorstep visit & 30-day warranty.`;
  let heading = `Professional ${serviceName} ${locationHeader}`;
  let intro = overviewText;

  // Custom optimized texts based on slug
  if (cleanSlug === 'ac-service') {
    title = `Best AC Repair & Service in Greater Noida | ${businessName}`;
    description = `Professional AC service & repair in Greater Noida, Gaur City & Noida Extension at the lowest price with 100% safety and warranty. deep high-pressure jet washing and maintenance.`;
    heading = `Best AC Repair & Service in Greater Noida`;
    intro = `Looking for prompt AC service in Greater Noida? Our certified team is nearby to dispatch expert technicians to your home within 90 minutes. We offer deep high-pressure jet washing and general maintenance at transparent, upfront rates.`;
  } else if (cleanSlug === 'ac-repair') {
    title = `Expert AC Repair & Gas Charging in Greater Noida | ${businessName}`;
    description = `Professional AC Repair in Greater Noida, Gaur City & Noida Extension. Compressor diagnostics, copper pipe welding, gas leaks, and fan motor repairs with 30-day warranty.`;
    heading = `Expert AC Repair & Gas Charging in Greater Noida`;
    intro = `If your AC is not cooling properly, book expert AC repair in Greater Noida, Noida Extension & Gaur City. We resolve compressor faults, copper pipe welding, gas leaks, and fan motor issues with official 30-day warranty coverage.`;
  } else if (cleanSlug === 'ac-installation') {
    title = `Professional AC Installation in Noida Extension & Gaur City | ${businessName}`;
    description = `Professional Split & Window AC Installation in Noida Extension, Gaur City & Greater Noida at the lowest price with 100% safety and warranty. Bracket mounting, leak testing, and uninstallation.`;
    heading = `Professional AC Installation in Noida Extension & Gaur City`;
    intro = `Get seamless Split & Window AC installation in Greater Noida, Noida Extension & Gaur City by certified technicians. We handle bracket mounting, copper piping layout, insulation, and leak testing.`;
  } else if (cleanSlug === 'ro-service') {
    title = `Best RO Service & Water Purifier Repair in Greater Noida | ${businessName}`;
    description = `Professional RO Service in Greater Noida, Gaur City & Noida Extension. Filter replacement, membrane cleaning, TDS level tuning, and leak repairs with certified spares at lowest price.`;
    heading = `Best RO Service & Water Purifier Repair in Greater Noida`;
    intro = `Ensure safe drinking water for your family with our expert RO service in Greater Noida, Gaur City & Noida Extension. We clean filter housings, adjust TDS levels, flush the membrane, and verify UV/UF chamber performance.`;
  } else if (cleanSlug === 'electrician') {
    title = `Greater Noida's Most Trusted Electrical Service | ${businessName}`;
    description = `Professional Electrician Service in Greater Noida, Gaur City & Noida Extension. Short circuit detection, modular switch repair, MCB upgrades, and rewiring. Same day service.`;
    heading = `Greater Noida's Most Trusted Electrical Service`;
    intro = `For any urgent electrical faults, hire a safe, certified electrician in Greater Noida, Gaur City & Noida Extension. We handle short circuit troubleshooting, light fittings, geyser installations, and modular board repairs.`;
  } else if (cleanSlug === 'washing-machine-repair') {
    title = `Best Washing Machine Repair & Service in Greater Noida | ${businessName}`;
    description = `Professional Washing Machine Repair in Greater Noida, Gaur City & Noida Extension. Drum noise, spinning failure, drain issues, and tub deep cleaning with warranty.`;
    heading = `Washing Machine Repair & Service in Greater Noida`;
  } else if (cleanSlug === 'refrigerator-repair') {
    title = `Best Refrigerator Repair & Fridge Gas in Greater Noida | ${businessName}`;
    description = `Professional Refrigerator Repair in Greater Noida, Gaur City & Noida Extension. Single/double door fridge cooling fixes, compressor relay, and gas charging.`;
    heading = `Doorstep Refrigerator Repair in Greater Noida`;
  } else if (cleanSlug === 'geyser-service') {
    title = `Geyser Service, Repair & Descaling in Gaur City & Noida | KS Electrical`;
    description = `Geyser not heating, leaking or tripping MCB? Fast doorstep repair & descaling in Gaur City, Greater Noida West & Noida with 30-day warranty.`;
    heading = `Geyser Repair, Service & Descaling in Greater Noida West & Gaur City`;
  } else if (cleanSlug === 'chimney-service') {
    title = `Best Kitchen Chimney Service & Cleaning in Greater Noida | ${businessName}`;
    description = `Professional Kitchen Chimney Service in Greater Noida, Gaur City & Noida Extension. Deep baffle filter degreasing, motor check, and blower cleaning.`;
    heading = `Kitchen Chimney Service & Deep Cleaning in Greater Noida`;
  }

  return {
    title,
    description,
    keyword,
    heading,
    intro
  };
};

const resolveCanonicalLocationSlug = (cityOrSlug: string): string => {
  const slug = cityOrSlug.trim().toLowerCase().replace(/\s+/g, '-');
  if (slug.startsWith('char-murti')) return 'char-murti';
  if (slug.startsWith('ek-murti')) return 'ek-murti';
  if (slug === 'crossing-republik' || slug === 'crossings-republik') return 'crossings-republik';
  return slug;
};

const resolveCanonicalServiceSlug = (slug: string): string => {
  const clean = slug.trim().toLowerCase();
  if (clean === 'ac-repair' || clean === 'ac-installation') return 'ac-service';
  if (clean === 'electrician') return 'electrician-service';
  return clean;
};

const getCityInternalLinks = (currentServiceSlug: string, currentCityName: string) => {
  const normCity = currentCityName.trim();
  if (normCity === 'Greater Noida, Gaur City & Noida Extension') {
    return [];
  }
  const citySlug = resolveCanonicalLocationSlug(normCity);
  const linksList: { label: string; path: string }[] = [];

  const servicesList = [
    { slug: 'ac-service', label: 'AC Service' },
    { slug: 'ro-service', label: 'RO Service' },
    { slug: 'electrician-service', label: 'Electrician Service' },
    { slug: 'washing-machine-repair', label: 'Washing Machine Repair' },
    { slug: 'refrigerator-repair', label: 'Refrigerator Repair' },
    { slug: 'chimney-service', label: 'Chimney Service' },
    { slug: 'geyser-service', label: 'Geyser Service' },
    { slug: 'fan-service', label: 'Fan Service' },
    { slug: 'light-service', label: 'Light Service' },
    { slug: 'home-installations', label: 'Home Installations' },
    { slug: 'microwave-service', label: 'Microwave Service' }
  ];

  const canonicalCurrentSlug = resolveCanonicalServiceSlug(currentServiceSlug);
  servicesList.forEach(service => {
    if (service.slug !== canonicalCurrentSlug) {
      linksList.push({
        label: `${service.label} in ${normCity}`,
        path: `/services/${service.slug}/${citySlug}`
      });
    }
  });

  return linksList;
};

const getNearbyLocationLinks = (currentServiceSlug: string, currentCityName: string) => {
  const normCity = resolveCanonicalLocationSlug(currentCityName);
  const canonicalService = resolveCanonicalServiceSlug(currentServiceSlug);
  
  const locations = [
    { slug: 'gaur-city-1', label: 'Gaur City 1' },
    { slug: 'gaur-city-2', label: 'Gaur City 2' },
    { slug: 'char-murti', label: 'Char Murti' },
    { slug: 'ek-murti', label: 'Ek Murti' },
    { slug: 'noida-extension', label: 'Noida Extension' },
    { slug: 'greater-noida-west', label: 'Greater Noida West' },
    { slug: 'indirapuram', label: 'Indirapuram' },
    { slug: 'vaishali', label: 'Vaishali' },
    { slug: 'vasundhara', label: 'Vasundhara' },
    { slug: 'raj-nagar-extension', label: 'Raj Nagar Extension' },
    { slug: 'crossings-republik', label: 'Crossings Republik' },
    { slug: 'noida-sector-62', label: 'Noida Sector 62' }
  ];

  return locations
    .filter(loc => loc.slug !== normCity)
    .slice(0, 4)
    .map(loc => ({
      label: `${loc.label}`,
      path: `/services/${canonicalService}/${loc.slug}`
    }));
};

const getRelatedBlogLinks = (currentServiceSlug: string) => {
  const slug = currentServiceSlug.toLowerCase();
  if (slug.includes('ac')) {
    return [
      { label: 'Why AC Cooling Drops & Fixes', path: '/blog/why-ac-cooling-drops' },
      { label: 'How Often to Service Your AC', path: '/blog/how-often-should-we-do-ac-service' },
      { label: 'Summer AC Maintenance Tips', path: '/blog/summer-ac-maintenance-tips' }
    ];
  }
  if (slug.includes('ro-') || slug.includes('purifier')) {
    return [
      { label: 'RO Water Purifier Maintenance Guide', path: '/blog/ro-water-purifier-maintenance-guide' }
    ];
  }
  return [];
};

interface FAQ {
  q: string;
  a: string;
}

/** A clickable symptom item shown as accordion above the FAQ section */
interface Symptom {
  /** Short symptom label, e.g. "Continuous buzzing" */
  title: string;
  /** 1-2 line root cause explanation */
  cause: string;
}

/** Related service link for cross-sell section */
interface RelatedService {
  label: string;
  path: string;
  icon: string;
  price?: string;
}

interface BaseServicePageProps {
  serviceSlug: string;
  serviceName: string;
  cityName?: string;
  overviewText: string;
  benefits: string[];
  processSteps: string[];
  faqs: FAQ[];
  /** Optional symptom accordion items shown above FAQs */
  symptoms?: Symptom[];
  /** Optional related services for cross-linking at page bottom */
  relatedServices?: RelatedService[];
  catalogCategory: string;
  catalogSubcategory?: string;
  serviceIdPrefix?: string;
  services: TechnicalService[];
  cart: Record<string, CartItem>;
  onAddToCart: (service: TechnicalService, brand?: string) => void;
  onRemoveFromCart: (serviceId: string, brand?: string) => void;
  businessConfig: BusinessConfig;
}

const getBrandsForCategory = (slug: string, city: string) => {
  const normCity = city ? `in ${city}` : 'in Noida';
  const cleanSlug = slug.toLowerCase();
  const brands = cleanSlug.includes('ac')
    ? ['Voltas', 'Daikin', 'LG', 'Mitsubishi', 'Samsung', 'O General', 'Carrier', 'Hitachi', 'Lloyd', 'Godrej']
    : (cleanSlug.includes('ro-') || cleanSlug.includes('purifier'))
    ? ['Kent', 'Aquaguard', 'Pureit', 'Livpure', 'Eureka Forbes', 'Blue Star', 'AO Smith', 'Havells']
    : (cleanSlug.includes('washing') || cleanSlug.includes('machine'))
    ? ['LG', 'Samsung', 'IFB', 'Whirlpool', 'Bosch', 'Haier', 'Godrej', 'Panasonic']
    : (cleanSlug.includes('refrigerator') || cleanSlug.includes('fridge'))
    ? ['Samsung', 'LG', 'Whirlpool', 'Haier', 'Godrej', 'Bosch', 'Panasonic']
    : (cleanSlug.includes('electrician') || cleanSlug.includes('wiring') || cleanSlug.includes('switch') || cleanSlug.includes('mcb'))
    ? ['Havells', 'Anchor', 'Schneider', 'Legrand', 'L&T', 'Bajaj', 'Polycab', 'Anchor Roma']
    : ['Bajaj', 'Havells', 'V-Guard', 'Crompton', 'Usha', 'Orient', 'AO Smith', 'Philips'];

  return brands.map(b => `${b} Service & Repair ${normCity}`);
};

export const BaseServicePage: React.FC<BaseServicePageProps> = ({
  serviceSlug,
  serviceName,
  cityName,
  overviewText,
  benefits,
  processSteps,
  faqs,
  symptoms,
  relatedServices,
  catalogCategory,
  catalogSubcategory,
  serviceIdPrefix,
  services,
  cart,
  onAddToCart,
  onRemoveFromCart,
  businessConfig
}) => {
  const navigate = useNavigate();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [openSymptomIdx, setOpenSymptomIdx] = useState<number | null>(null);
  const [openRateTable, setOpenRateTable] = useState<boolean>(true);
  const [activeJumpKey, setActiveJumpKey] = useState<string>('');

  // Filter services belonging to this category and optional subcategory
  const activeCategoryServices = useMemo(() => {
    return services.filter(s => {
      let matches = catalogSubcategory
        ? s.category === catalogCategory && s.subcategory === catalogSubcategory
        : s.category === catalogCategory;

      if (matches && serviceIdPrefix) {
        matches = s.id.startsWith(serviceIdPrefix);
      }
      return matches;
    });
  }, [services, catalogCategory, catalogSubcategory, serviceIdPrefix]);

  const displayCity = cityName || '';
  const locationLabel = displayCity || 'Gaur City 1 & 2, Noida Extension, Greater Noida West & Ghaziabad';
  const canonicalServiceSlug = resolveCanonicalServiceSlug(serviceSlug);
  const locationSlug = cityName ? resolveCanonicalLocationSlug(cityName) : '';

  const lowestPrice = activeCategoryServices.length > 0
    ? Math.min(...activeCategoryServices.map(s => s.price))
    : 199;
  const highestPrice = activeCategoryServices.length > 0
    ? Math.max(...activeCategoryServices.map(s => s.price))
    : 1499;

  // Universal rich data source for spare parts rate table, step-by-step process & inclusions
    const cleanPartsFallbackKey =
      canonicalServiceSlug === 'ac-service'
        ? 'ac-repair'
        : canonicalServiceSlug === 'fan-service'
        ? 'fan-repair'
        : canonicalServiceSlug === 'electrician-service' || catalogCategory === 'Electrician Services'
        ? 'mcb-upgrade'
        : undefined;
    const partsSource =
      RICH_SERVICES_MAP[canonicalServiceSlug] ||
      (cleanPartsFallbackKey ? RICH_SERVICES_MAP[cleanPartsFallbackKey] : undefined);

    // Connect existing rich category content on primary category pages (without overriding local city pages)
    const exactRichData = !cityName ? RICH_SERVICES_MAP[canonicalServiceSlug] : undefined;
    const supplementalRichKey = !cityName ? cleanPartsFallbackKey : undefined;
  const richContent = exactRichData || (supplementalRichKey ? RICH_SERVICES_MAP[supplementalRichKey] : undefined);

  // Build sub-category quick jump chips matching ServiceGrid section IDs
  const quickJumpChips = useMemo(() => {
    const uniqueSubcats = Array.from(new Set(activeCategoryServices.map(s => s.subcategory)));
    if (uniqueSubcats.length > 1) {
      return uniqueSubcats.map(sub => ({
        key: sub,
        label: sub,
        targetId: `sec-${sub.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`,
      }));
    }

    const baseTargetId = uniqueSubcats[0]
      ? `sec-${uniqueSubcats[0].replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`
      : 'pricing';
    const namesLower = activeCategoryServices.map(s => s.name.toLowerCase());
    const smartChips: { key: string; label: string; targetId: string }[] = [];

    if (namesLower.some(n => n.includes('service') || n.includes('clean') || n.includes('descal') || n.includes('wash'))) {
      smartChips.push({ key: 'service', label: 'Service & Cleaning', targetId: baseTargetId });
    }
    if (namesLower.some(n => n.includes('repair') || n.includes('check-up') || n.includes('diagnostic'))) {
      smartChips.push({ key: 'repair', label: 'Repair & Check-up', targetId: baseTargetId });
    }
    if (namesLower.some(n => n.includes('install') || n.includes('uninstall'))) {
      smartChips.push({ key: 'install', label: 'Install / Uninstall', targetId: baseTargetId });
    }
    if (smartChips.length === 0) {
      smartChips.push({ key: 'rates', label: 'All Services', targetId: 'pricing' });
    }
    return smartChips;
  }, [activeCategoryServices]);

  const scrollToSectionId = (targetId: string, key?: string) => {
    if (key) setActiveJumpKey(key);
    const el = document.getElementById(targetId);
    if (el) {
      const offset = window.innerWidth < 768 ? 140 : 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Local SEO Combinatorial Content Engine integration
  const localSEO = useMemo(
    () => (cityName ? generateLocalContent(serviceSlug, locationSlug, businessConfig, serviceName) : null),
    [cityName, serviceSlug, locationSlug, businessConfig, serviceName]
  );

  const genericSeo = getSEOContent(serviceSlug, serviceName, displayCity, businessConfig.name, overviewText);
  const seo = localSEO 
    ? {
        title: localSEO.title,
        description: localSEO.description,
        keyword: localSEO.keyword,
        heading: localSEO.heading,
        intro: localSEO.intro
      }
    : exactRichData
    ? {
        ...genericSeo,
        title: exactRichData.seoTitle,
        description: exactRichData.metaDescription,
        heading: exactRichData.h1,
        intro: overviewText || exactRichData.simpleExplanation
      }
    : genericSeo;

  const activeBenefits = localSEO 
    ? localSEO.whyChooseUs.map(w => `${w.title}: ${w.desc}`) 
    : benefits;

  const activeSteps = localSEO 
    ? localSEO.processSteps.map(p => `${p.title}: ${p.desc}`) 
    : processSteps;

  const structuredSteps = partsSource?.workProcess?.length
    ? partsSource.workProcess
    : activeSteps.map((raw, idx) => {
        const sepIdx = raw.indexOf(':');
        return {
          stepNumber: idx + 1,
          title: sepIdx > -1 ? raw.slice(0, sepIdx).trim() : `Step ${idx + 1}`,
          description: sepIdx > -1 ? raw.slice(sepIdx + 1).trim() : raw.trim(),
        };
      });

  const activeInclusions = partsSource?.inclusions?.length
    ? partsSource.inclusions
    : [
        'Pre-service safety & fault diagnosis check',
        'Inspection fee adjusted in final bill if repair availed',
        'Post-work testing & basic cleanup',
        '30-day doorstep service warranty on eligible work',
      ];

  const activeExclusions = partsSource?.exclusions?.length
    ? partsSource.exclusions
    : [
        'Spare parts & consumables (billed after prior approval)',
        'Additional wiring, piping, or hardware materials',
        'Masonry, plastering, or false-ceiling patchwork',
      ];

  // Combine base/local FAQs with deduplicated local SEO FAQs for Gaur City & NCR coverage
  const finalActiveFaqs = useMemo(() => {
    const baseFaqs = localSEO ? localSEO.faqs : faqs;
    const localExtraFaqs = getLocalSeoFaqs(serviceName, locationLabel, lowestPrice);
    const seen = new Set(baseFaqs.map(f => f.q.toLowerCase().trim()));
    const merged = [...baseFaqs];
    for (const item of localExtraFaqs) {
      const normalized = item.q.toLowerCase().trim();
      const isAreaDup =
        normalized.includes('which areas') &&
        Array.from(seen).some(q => q.includes('which areas') || q.includes('areas do you cover'));
      const isFeeDup =
        normalized.includes('inspection fee') &&
        Array.from(seen).some(q => q.includes('inspection fee') || q.includes('adjusted'));
      if (!seen.has(normalized) && !isAreaDup && !isFeeDup && merged.length < 6) {
        merged.push(item);
        seen.add(normalized);
      }
    }
    return merged;
  }, [localSEO, faqs, serviceName, locationLabel, lowestPrice]);

  const siteDomain = businessConfig.website.startsWith('http') ? businessConfig.website : `https://${businessConfig.website}`;
  const canonicalPath = displayCity
    ? `/services/${canonicalServiceSlug}/${locationSlug}`
    : `/services/${canonicalServiceSlug}`;
  const canonicalUrl = `${siteDomain}${canonicalPath}`;

  // JSON-LD structured schemas
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "provider": {
      "@type": "LocalBusiness",
      "name": businessConfig.name,
      "image": `${siteDomain}${businessConfig.logoUrl}`,
      "telephone": `+91-${businessConfig.contacts[0]}`,
      "contactPoint": businessConfig.contacts.map((num) => ({
        "@type": "ContactPoint",
        "telephone": `+91-${num}`,
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["en", "hi"]
      })),
      "url": siteDomain
    },
    "areaServed": displayCity ? [displayCity] : businessConfig.serviceAreas,
    "description": seo.description,
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "lowPrice": lowestPrice,
      "highPrice": highestPrice,
      "offerCount": activeCategoryServices.length
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": businessConfig.name,
    "image": `${siteDomain}${businessConfig.logoUrl}`,
    "telephone": `+91-${businessConfig.contacts[0]}`,
    "contactPoint": businessConfig.contacts.map((num) => ({
      "@type": "ContactPoint",
      "telephone": `+91-${num}`,
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"]
    })),
    "email": businessConfig.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gaur City 1, Greater Noida West",
      "addressLocality": "Noida Extension",
      "addressRegion": "Uttar Pradesh",
      "postalCode": "201301",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.5997,
      "longitude": 77.4526
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": 4.8,
      "reviewCount": 185,
      "bestRating": 5,
      "worstRating": 1
    },
    "url": siteDomain,
    "priceRange": `₹${lowestPrice} - ₹${highestPrice}`,
    "areaServed": displayCity ? [displayCity] : businessConfig.serviceAreas
  };

  let categoryPath = `/services/${serviceSlug}`;
  if (serviceSlug === 'ac-repair' || serviceSlug === 'ac-installation') {
    categoryPath = '/services/ac-service';
  }

  const breadcrumbsList = [
    { label: 'Services', path: '/services' },
    { label: serviceName, path: categoryPath }
  ];

  if (displayCity && cityName) {
    breadcrumbsList.push({ label: cityName, path: canonicalPath });
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbsList.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.label,
      "item": item.path ? `${siteDomain}${item.path}` : canonicalUrl
    }))
  };

  const schemasObj = (cityName && localSEO) 
    ? generateLocalSchemas(serviceSlug, locationSlug, {
        name: businessConfig.name,
        contacts: businessConfig.contacts,
        email: businessConfig.email,
        website: businessConfig.website,
        logoUrl: businessConfig.logoUrl
      }, localSEO)
    : null;

  const finalServiceSchema = schemasObj ? schemasObj.serviceSchema : serviceSchema;
  const finalFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": finalActiveFaqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };
  const finalLocalBusinessSchema = schemasObj ? schemasObj.localBusinessSchema : localBusinessSchema;
  const finalBreadcrumbSchema = schemasObj ? schemasObj.breadcrumbSchema : breadcrumbSchema;

  // Handle CTA Booking Action
  const handleProceedToCheckout = () => {
    navigate('/checkout');
  };

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keyword} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify(finalServiceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(finalFaqSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(finalLocalBusinessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(finalBreadcrumbSchema)}
        </script>
      </Helmet>

      {/* Breadcrumb path navigation */}
      <Breadcrumbs items={breadcrumbsList} />

      {/* ── Point 3: Location & Price Highlight Banner ── */}
      {/* Prominently shown above the fold so users never have to hunt for coverage area or pricing */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-4 py-2.5 font-sans">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
          <div className="flex items-center gap-2 text-sm font-bold">
            <span className="text-lg shrink-0" aria-hidden="true">📍</span>
            <span>
              Doorstep {serviceName}{' '}
              <span className="font-black underline underline-offset-2">
                {displayCity ? `in ${displayCity}` : 'in Gaur City & Greater Noida West'}
              </span>
              {' '}— within <span className="font-black">60 Minutes</span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs font-black shrink-0">
            <span className="bg-white/20 border border-white/30 rounded-lg px-3 py-1 whitespace-nowrap">
              Starting ₹{activeCategoryServices.length > 0
                ? Math.min(...activeCategoryServices.map(s => s.price))
                : 199}
            </span>
            <a
              href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
              className="bg-white text-emerald-700 hover:bg-emerald-50 rounded-lg px-3 py-1 transition-colors whitespace-nowrap active:scale-95"
            >
              📞 Call Now
            </a>
          </div>
        </div>
      </div>


      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-b border-slate-900 text-white py-20 px-6 sm:px-12 text-left relative overflow-hidden font-sans">
        
        {/* Decorative premium ambient blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl select-none pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl select-none pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] text-brand-orange bg-brand-orange/10 border border-brand-orange/20 px-3 py-1 rounded-full font-black uppercase tracking-wider select-none">
              Verified Doorstep Utility
            </span>
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full font-black uppercase tracking-wider select-none">
              Starting from ₹{activeCategoryServices.length > 0 ? Math.min(...activeCategoryServices.map(s => s.price)) : 199}
            </span>
            <span className="text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full font-black uppercase tracking-wider select-none">
              30-Min Fast Dispatch
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-none text-white">
            {seo.heading}
          </h1>
          <p className="text-sm sm:text-base text-slate-350 font-medium leading-relaxed max-w-2xl">
            {seo.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 select-none">
            <a 
              href="#pricing"
              className="bg-brand-orange hover:bg-brand-orange-dark text-white rounded-xl px-5 py-3.5 text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer inline-flex items-center space-x-1.5 hover:shadow-lg hover:shadow-orange-950/20"
            >
              <span>View Service Rates</span>
              <ArrowRight size={13} />
            </a>
            <a 
              href={`https://wa.me/91${businessConfig.contacts[0]}?text=${encodeURIComponent(`Hello KS Electrical, I would like to book ${serviceName} at my doorstep in ${displayCity || 'Gaur City / Noida Extension'}. Please confirm technician availability.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl px-5 py-3.5 text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer inline-flex items-center space-x-1.5"
            >
              <MessageCircle size={14} />
              <span>Book via WhatsApp</span>
            </a>
            <a 
              href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
              className="bg-white/10 hover:bg-white/15 text-white border border-white/10 rounded-xl px-5 py-3.5 text-xs font-black uppercase tracking-wider transition-all cursor-pointer inline-flex items-center space-x-1.5"
            >
              <PhoneCall size={14} />
              <span>Call +91 {businessConfig.contacts[0]}</span>
            </a>
          </div>

          {/* Above-the-fold Trust Bar to stop Quick Back bounces */}
          <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-[11px] font-bold text-slate-400 border-t border-white/10">
            <span className="flex items-center gap-1.5 text-slate-350">
              <CheckCircle size={13} className="text-emerald-400 shrink-0" />
              Transparent Rates &amp; No Hidden Charges
            </span>
            <span className="flex items-center gap-1.5 text-slate-350">
              <Shield size={13} className="text-blue-400 shrink-0" />
              30-Day Service Guarantee
            </span>
            <span className="flex items-center gap-1.5 text-slate-350">
              <CheckCircle size={13} className="text-amber-400 shrink-0" />
              100% Genuine OEM Spares
            </span>
          </div>
        </div>
      </div>

      {/* PART 1: Sticky Sub-category Quick Jump Chips */}
      <div className="sticky top-14 z-30 bg-white border-b border-slate-200 px-4 py-3 font-sans">
        <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 shrink-0 mr-1 hidden sm:inline">
            Jump to:
          </span>
          {quickJumpChips.map((chip, idx) => {
            const isActive = activeJumpKey ? activeJumpKey === chip.key : idx === 0;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => scrollToSectionId(chip.targetId, chip.key)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-orange-50 hover:border-brand-orange/40 hover:text-brand-orange'
                }`}
              >
                <span>{chip.label}</span>
              </button>
            );
          })}
          {partsSource?.sparePartsRates && partsSource.sparePartsRates.length > 0 && (
            <button
              type="button"
              onClick={() => scrollToSectionId('spare-parts-rate-card', 'parts-table')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap border border-blue-200 bg-blue-50 text-brand-blue hover:bg-blue-100 transition-colors shrink-0 ml-auto cursor-pointer"
            >
              <Wrench size={12} />
              <span>Parts Rate Table</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollToSectionId('how-it-works', 'how-it-works')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold whitespace-nowrap border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer ${
              partsSource?.sparePartsRates?.length ? '' : 'ml-auto'
            }`}
          >
            <span>How It Works</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSectionId('service-faqs', 'faqs')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold whitespace-nowrap border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <span>FAQs</span>
          </button>
        </div>
      </div>

      {/* PART 2: Clean Service Cards (Real Rates from data.ts) */}
      <div className="bg-slate-50 py-14 border-b border-slate-200 scroll-mt-24" id="pricing">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="text-left space-y-1">
            <h2 className="text-gray-900 font-black text-2xl tracking-tight leading-none">
              Transparent {serviceName} Rates {displayCity ? `in ${displayCity}` : 'in Greater Noida, Gaur City & Noida Extension'}
            </h2>
            <p className="text-xs text-gray-500 font-semibold mt-1">
              Select the exact task below to add it to your booking card — no fake discounts or hidden fees.
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex items-start gap-2.5 text-left">
            <ShieldCheck size={17} className="text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-900 font-semibold leading-relaxed">
              Inspection fee is adjusted in final bill if repair is availed. Spare parts extra with prior approval.
            </p>
          </div>

          <ServiceGrid 
            services={activeCategoryServices} 
            selectedCategory={catalogCategory}
            cart={cart}
            onAddToCart={onAddToCart}
            onRemoveFromCart={onRemoveFromCart}
            onProceedToCheckout={handleProceedToCheckout}
          />
        </div>
      </div>

      {/* PART 3: Transparent Spare Parts & Standard Rate Table */}
      {partsSource?.sparePartsRates && partsSource.sparePartsRates.length > 0 && (
        <section
          id="spare-parts-rate-card"
          className="bg-white py-14 px-4 sm:px-6 border-b border-slate-200 text-left font-sans scroll-mt-24"
        >
          <div className="max-w-5xl mx-auto space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-brand-blue bg-blue-50 border border-blue-200 px-3 py-1 rounded-full inline-block">
                  Transparent Billing
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight pt-1">
                  Standard {serviceName} Spare Parts &amp; Rate Table
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-semibold">
                  Estimated rates — technician shares exact quote &amp; takes your approval before replacing any part.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenRateTable(prev => !prev)}
                aria-expanded={openRateTable}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black shrink-0 cursor-pointer transition-colors"
              >
                <span>{openRateTable ? 'Hide Rate Table' : 'Show Rate Table'}</span>
                {openRateTable ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
            </div>

            {openRateTable && (
              <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="bg-slate-900 text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider">
                    Common Spare Parts &amp; Material Charges
                  </h3>
                  <span className="text-[10px] font-bold text-slate-300">
                    Prior customer approval required
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase tracking-wider text-slate-500">
                        <th className="px-5 py-3">Spare Part / Item</th>
                        <th className="px-5 py-3 whitespace-nowrap">Estimated Rate</th>
                        <th className="px-5 py-3">Billing Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {partsSource.sparePartsRates.map(row => (
                        <tr key={row.item} className="hover:bg-slate-50/70">
                          <td className="px-5 py-3.5 font-bold text-slate-900">{row.item}</td>
                          <td className="px-5 py-3.5 font-black text-brand-orange whitespace-nowrap">
                            {row.rate}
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
            )}

            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              * Estimated prices may vary slightly based on appliance brand, model, or capacity. Exact quote is shared before any part is replaced.
            </p>
          </div>
        </section>
      )}

      {/* PART 4: How Our Service Works (Step-by-Step) & Inclusions */}
      <section
        id="how-it-works"
        className="bg-slate-50 py-14 px-4 sm:px-6 border-b border-slate-200 text-left font-sans scroll-mt-24"
      >
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full inline-block">
              Step-by-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight pt-1">
              How Our {serviceName} Works &amp; What&apos;s Included
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {structuredSteps.map(item => (
                <div
                  key={item.stepNumber}
                  className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-start gap-4 shadow-xs"
                >
                  <span className="w-8 h-8 rounded-xl bg-slate-900 text-white text-xs font-black flex items-center justify-center shrink-0">
                    {item.stepNumber}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-3 shadow-xs">
                <h3 className="text-sm font-black text-emerald-800 uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Included in Standard Visit</span>
                </h3>
                <ul className="space-y-2 text-xs font-semibold text-slate-700">
                  {activeInclusions.map(point => (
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
                  {activeExclusions.map(point => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-rose-500 font-black mt-0.5">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {activeBenefits.length > 0 && (
            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeBenefits.slice(0, 3).map((benefit, idx) => {
                const sepIdx = benefit.indexOf(':');
                const title = sepIdx > -1 ? benefit.slice(0, sepIdx).trim() : benefit;
                const desc = sepIdx > -1 ? benefit.slice(sepIdx + 1).trim() : '';
                return (
                  <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-4 flex items-start gap-3">
                    <CheckCircle size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <h3 className="font-extrabold text-xs sm:text-sm text-gray-900">{title}</h3>
                      {desc && <p className="text-[11px] text-gray-500 font-medium leading-relaxed">{desc}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Rich Category Knowledge & Common Problems (from serviceRichData.ts on category pages) */}
      {!cityName && richContent && (
        <div className="bg-slate-50 py-14 border-b border-slate-200 text-left font-sans">
          <div className="max-w-4xl mx-auto px-6 space-y-8">
            <div className="space-y-2">
              <h2 className="text-gray-900 font-black text-2xl tracking-tight leading-tight">
                {supplementalRichKey === 'mcb-upgrade'
                  ? 'Common Electrical Safety Issues & Panel Checks'
                  : `About Our ${serviceName} & Common Faults`}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                {richContent.detailedOverview}
              </p>
            </div>

            {richContent.commonProblems && richContent.commonProblems.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {richContent.commonProblems.map((prob, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-xs"
                  >
                    <h3 className="text-sm font-extrabold text-slate-900">{prob.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">Symptom:</strong> {prob.symptom}
                    </p>
                    <p className="text-xs text-emerald-700 leading-relaxed font-medium">
                      <strong className="text-emerald-800">Solution:</strong> {prob.solution}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {exactRichData?.reviews && exactRichData.reviews.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-700">
                  Recent Customer Feedback
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {exactRichData.reviews.map((rev, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                        <span>{rev.name}</span>
                        <span className="text-amber-500">{'★'.repeat(rev.rating)}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-semibold">
                        {rev.location} • {rev.serviceName}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">"{rev.text}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Point 1: Symptoms / Problems Accordion ── */}
      {/* Only rendered when parent page passes a `symptoms` prop.
          Each symptom expands to show root cause + instant Call/WhatsApp CTA.
          Users were clicking on symptom text expecting interaction → now it works. */}
      {symptoms && symptoms.length > 0 && (
        <div className="bg-amber-50 py-14 border-b border-amber-100 text-left font-sans">
          <div className="max-w-3xl mx-auto px-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-200 rounded-full px-3 py-1 mb-3">
                <span className="text-amber-600 text-[10px] font-black uppercase tracking-wider">⚠️ Diagnose Your Problem</span>
              </div>
              <h2 className="text-gray-900 font-black text-2xl tracking-tight leading-tight">
                What Problem Is Your {serviceName.split(' ')[0]} Showing?
              </h2>
              <p className="text-xs text-gray-500 font-semibold mt-1">
                Click on a symptom below to understand the cause and get it fixed fast.
              </p>
            </div>

            <div className="space-y-2.5">
              {symptoms.map((symptom, idx) => {
                const isOpen = openSymptomIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`bg-white border rounded-xl overflow-hidden shadow-sm transition-all duration-200 ${
                      isOpen
                        ? 'border-amber-400 shadow-amber-100/60 shadow-md'
                        : 'border-slate-200 hover:border-amber-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenSymptomIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between px-5 py-4 font-bold text-gray-900 text-xs sm:text-sm hover:bg-amber-50/40 transition-colors text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 pr-4">
                        <span className="w-7 h-7 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-600 text-[11px] font-black shrink-0 select-none">
                          {idx + 1}
                        </span>
                        <span className="font-extrabold text-gray-800">{symptom.title}</span>
                      </div>
                      {isOpen
                        ? <ChevronUp size={16} className="text-amber-500 shrink-0" />
                        : <ChevronDown size={16} className="text-gray-400 shrink-0" />
                      }
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 border-t border-amber-100 bg-amber-50/30 space-y-4 animate-in fade-in slide-in-from-top-1 duration-150">
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                          <span className="font-extrabold text-gray-800">Root Cause: </span>
                          {symptom.cause}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          <a
                            href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
                            className="inline-flex items-center gap-1.5 bg-brand-orange hover:bg-brand-orange-dark text-white rounded-lg px-4 py-2.5 text-xs font-black uppercase tracking-wide transition-all active:scale-95 shadow-sm"
                          >
                            <PhoneCall size={13} />
                            Fix This Issue — Call Now
                          </a>
                          <a
                            href={`https://wa.me/91${businessConfig.contacts[0]}?text=${encodeURIComponent(`Hi KS Electrical, I have an issue with my ${serviceName}: "${symptom.title}". Please send a technician.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg px-4 py-2.5 text-xs font-black uppercase tracking-wide transition-all active:scale-95 shadow-sm"
                          >
                            <MessageCircle size={13} />
                            WhatsApp for Fix
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* PART 5: KS Electrical vs. Local Unorganized Mechanics + Local SEO FAQs */}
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
                    {COMPARISON_ROWS.map(row => (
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
          <div id="service-faqs" className="space-y-5 max-w-4xl scroll-mt-24">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {serviceName} Service FAQs {displayCity ? `in ${displayCity}` : 'in Greater Noida West'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Helpful answers for homeowners in Gaur City 1 &amp; 2, Noida Extension, Greater Noida West, Char Murti, Ek Murti, Crossings Republik &amp; Ghaziabad.
              </p>
            </div>

            <div className="space-y-3">
              {finalActiveFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-slate-50/60 border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between px-5 py-4 font-extrabold text-slate-900 text-xs sm:text-sm hover:bg-slate-50 transition-colors text-left cursor-pointer gap-4"
                    >
                      <span className="flex items-center gap-3">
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
                      <div className="px-5 pb-4 pt-1 text-slate-600 text-xs sm:text-sm font-medium leading-relaxed border-t border-slate-200/70 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Local Neighborhood Insights & Detailed Overview */}
      {cityName && localSEO && (
        <div className="bg-white py-16 border-b border-slate-200 text-left font-sans select-none">
          <div className="max-w-4xl mx-auto px-6 space-y-10">
            
            {/* Neighborhood banner */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="text-gray-900 font-extrabold text-lg flex items-center space-x-2">
                <span>📍</span>
                <span>Serving {cityName} & Nearby Areas</span>
              </h3>
              <p className="text-xs text-gray-650 leading-relaxed font-medium">
                {localSEO.landmarksText} {localSEO.nearbySectorsText} {localSEO.societiesText}
              </p>
              
              {/* Google Maps Search Embed */}
              <div className="w-full rounded-xl overflow-hidden border border-slate-200 shadow-sm relative select-none">
                <iframe 
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(cityName + ' Noida Extension Uttar Pradesh')}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-56 border-none"
                  allowFullScreen
                  loading="lazy"
                  title={`Google Maps location for ${cityName}`}
                />
              </div>

              {/* Google Reviews & Local Trust Grid */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4 text-left">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h4 className="text-slate-900 font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5">
                    <span className="text-amber-500">⭐</span>
                    <span>Google Business Reviews ({cityName})</span>
                  </h4>
                  <span className="text-[10px] bg-green-50 text-green-700 font-black px-2 py-0.5 rounded uppercase">
                    4.8/5 Rating
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "Jitesh Hassani", text: `Very professional AC repair technician near ${cityName}. Arrived on time, completed the work efficiently.`, rating: 5, date: "2 weeks ago" },
                    { name: "Sanitha", text: `The service is excellent and so genuine in feedback. Guided us honestly regarding spare parts near ${cityName}.`, rating: 5, date: "1 month ago" }
                  ].map((r, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-150 rounded-xl p-3.5 space-y-1.5">
                      <div className="flex justify-between items-center text-[9px] font-bold text-slate-500">
                        <span className="text-slate-800 font-black">{r.name}</span>
                        <span>{r.date}</span>
                      </div>
                      <div className="flex text-amber-400 text-[10px]">
                        {"★".repeat(r.rating)}
                      </div>
                      <p className="text-[10px] text-slate-650 leading-relaxed font-medium">"{r.text}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Detailed long-form narrative for search bots & users */}
            <div 
              className="prose prose-slate max-w-none text-xs sm:text-sm text-gray-600 leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: localSEO.longDescription }}
            />

          </div>
        </div>
      )}

      {/* Local Internal Links Cluster */}
      <div className="bg-white py-12 border-b border-gray-150 text-left font-sans select-none">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          
          {/* 1. Other Services in this location / General */}
          <div className="space-y-3">
            <h3 className="text-gray-900 font-extrabold text-lg">
              {displayCity ? `Other Doorstep Services in ${displayCity}` : "Other Doorstep Appliance & Repair Services"}
            </h3>
            <p className="text-xs text-gray-500 font-semibold">
              Find reliable certified technicians and transparent billing rates:
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {displayCity ? (
                getCityInternalLinks(serviceSlug, displayCity).map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.path}
                    className="bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 text-gray-700 hover:text-brand-orange rounded-xl px-4 py-2 text-xs font-black transition-all shadow-xs cursor-pointer"
                  >
                    {link.label}
                  </Link>
                ))
              ) : (
                [
                  { slug: 'ac-service', label: 'AC Service & Jet Wash' },
                  { slug: 'ro-service', label: 'RO Purifier Service' },
                  { slug: 'electrician-service', label: 'Electrician Doorstep Services' },
                  { slug: 'washing-machine-repair', label: 'Washing Machine Repair' },
                  { slug: 'refrigerator-repair', label: 'Refrigerator Repair' },
                  { slug: 'chimney-service', label: 'Kitchen Chimney Service' },
                  { slug: 'geyser-service', label: 'Geyser Repair & Service' },
                  { slug: 'home-installations', label: 'Home Installations & Pigeon Nets' },
                  { slug: 'microwave-service', label: 'Microwave Oven Repair' }
                ]
                  .filter(s => s.slug !== serviceSlug.toLowerCase() && (s.slug !== 'electrician-service' || serviceSlug.toLowerCase() !== 'electrician'))
                  .map((link, idx) => (
                    <Link
                      key={idx}
                      to={`/services/${link.slug}`}
                      className="bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 text-gray-700 hover:text-brand-orange rounded-xl px-4 py-2 text-xs font-black transition-all shadow-xs cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  ))
              )}
            </div>
          </div>

          {/* 2. Nearby locations for this service / General Locations Directory */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <h3 className="text-gray-900 font-extrabold text-sm uppercase tracking-wider">
              {displayCity ? `${serviceName} Serviced Areas Nearby` : `${serviceName} Service Locations`}
            </h3>
            <p className="text-xs text-slate-500 font-semibold">
              {displayCity 
                ? "Get express 90-minute dispatch assignments to adjacent sectors and apartment complexes:"
                : "Get same-day certified technician dispatch across priority zones in Noida, Gaur City, and Ghaziabad:"
              }
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {displayCity ? (
                getNearbyLocationLinks(canonicalServiceSlug, displayCity).map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.path}
                    className="bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-slate-700 hover:text-blue-600 rounded-xl px-4 py-2 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                  >
                    {serviceName} in {link.label}
                  </Link>
                ))
              ) : (
                [
                  { slug: 'gaur-city-1', label: 'Gaur City 1' },
                  { slug: 'gaur-city-2', label: 'Gaur City 2' },
                  { slug: 'char-murti', label: 'Char Murti' },
                  { slug: 'ek-murti', label: 'Ek Murti' },
                  { slug: 'noida-extension', label: 'Noida Extension' },
                  { slug: 'greater-noida-west', label: 'Greater Noida West' },
                  { slug: 'indirapuram', label: 'Indirapuram' },
                  { slug: 'vaishali', label: 'Vaishali' },
                  { slug: 'vasundhara', label: 'Vasundhara' },
                  { slug: 'raj-nagar-extension', label: 'Raj Nagar Extension' },
                  { slug: 'crossings-republik', label: 'Crossings Republik' }
                ].map((link, idx) => (
                  <Link
                    key={idx}
                    to={`/services/${canonicalServiceSlug}/${link.slug}`}
                    className="bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-slate-700 hover:text-blue-600 rounded-xl px-4 py-2 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                  >
                    {serviceName} in {link.label}
                  </Link>
                ))
              )}
            </div>
          </div>

          {/* 3. Related blogs for this service */}
          {getRelatedBlogLinks(serviceSlug).length > 0 && (
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <h3 className="text-gray-900 font-extrabold text-sm uppercase tracking-wider">
                Helpful Guides & Troubleshooting Tips
              </h3>
              <p className="text-xs text-slate-500 font-semibold">
                Read expert advice from Kaushindra Singh to save on electricity bills and prevent faults:
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                {getRelatedBlogLinks(serviceSlug).map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.path}
                    className="bg-white hover:bg-orange-50 border border-slate-200 hover:border-brand-orange/30 p-3.5 rounded-xl shadow-3xs transition-all flex items-center space-x-2 text-xs font-extrabold text-slate-700 hover:text-brand-orange"
                  >
                    <span>📖</span>
                    <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Brands We Serve Tag Cloud */}
      <div className="bg-slate-50 py-12 border-b border-slate-200 text-left font-sans select-none">
        <div className="max-w-4xl mx-auto px-6 space-y-4">
          <h3 className="text-gray-900 font-extrabold text-lg">
            Brands We Serve {displayCity ? `in ${displayCity}` : 'in Noida'}
          </h3>
          <p className="text-xs text-slate-500 font-semibold">
            We provide expert doorstep diagnostics, filter replacements, brand original spares, and repairs for all major appliance makes:
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {getBrandsForCategory(serviceSlug, displayCity).map((brandTag, idx) => (
              <span
                key={idx}
                className="bg-white border border-slate-200 text-slate-700 rounded-lg px-3 py-1.5 text-[10px] font-bold shadow-xs"
              >
                {brandTag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Point 4: Related Services Cross-Links ── */}
      {/* Only renders when parent page passes a `relatedServices` prop.
          Keeps users inside the service funnel with 1-click access to related services
          (e.g. Geyser Uninstall page → Geyser Repair / Geyser Installation). */}
      {relatedServices && relatedServices.length > 0 && (
        <div className="bg-blue-50 py-10 border-b border-blue-100 text-left font-sans select-none">
          <div className="max-w-4xl mx-auto px-6 space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-3 py-1 mb-2">
                <span className="text-blue-600 text-[10px] font-black uppercase tracking-wider">🔗 You Might Also Need</span>
              </div>
              <h2 className="text-gray-900 font-black text-xl tracking-tight leading-tight">
                Related Services — Book in 1 Click
              </h2>
              <p className="text-xs text-gray-500 font-semibold mt-0.5">
                Customers who booked this service also found these helpful:
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {relatedServices.map((rs, idx) => (
                <Link
                  key={idx}
                  to={rs.path}
                  className="flex items-center gap-3 bg-white hover:bg-blue-50 border border-blue-200 hover:border-blue-400 rounded-2xl px-4 py-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm group"
                >
                  <span className="text-2xl shrink-0">{rs.icon}</span>
                  <div className="leading-tight min-w-0">
                    <span className="block text-xs font-extrabold text-gray-800 group-hover:text-blue-700 truncate transition-colors">
                      {rs.label}
                    </span>
                    {rs.price && (
                      <span className="block text-[10px] text-gray-500 font-bold mt-0.5">
                        Starting from {rs.price}
                      </span>
                    )}
                  </div>
                  <ArrowRight size={14} className="ml-auto text-gray-400 group-hover:text-blue-500 shrink-0 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Explore Other Premium Services */}

      <div className="bg-white py-12 pb-28 md:pb-12 border-b border-slate-200 text-left font-sans select-none">
        <div className="max-w-4xl mx-auto px-6 space-y-5">
          <h3 className="text-gray-900 font-extrabold text-lg">
            Explore Other Premium Services
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'AC Service & Gas', path: '/services/ac-service', price: '₹299', icon: '❄️' },
              { label: 'RO Filter Service', path: '/services/ro-service', price: '₹299', icon: '💧' },
              { label: 'Certified Electrician', path: '/services/electrician-service', price: '₹79', icon: '⚡' },
              { label: 'Washing Machine', path: '/services/washing-machine-repair', price: '₹249', icon: '🧺' }
            ].map((item, idx) => (
              <Link
                key={idx}
                to={item.path}
                className="flex items-center space-x-3 p-3.5 bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-brand-orange/30 rounded-2xl shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-lg shrink-0">
                  {item.icon}
                </div>
                <div className="truncate text-left leading-tight">
                  <span className="text-[10px] font-black text-slate-800 block truncate">{item.label}</span>
                  <span className="text-[9px] text-slate-550 font-bold block mt-0.5">Starting from {item.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Google Ads CTA banner */}
      <div className="bg-slate-950 border-t border-slate-900 text-white py-16 px-6 text-center relative overflow-hidden select-none font-sans">
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange/10 to-blue-550/10 opacity-70" />
        <div className="max-w-2xl mx-auto space-y-5 relative z-10">
          <Shield className="mx-auto text-brand-orange animate-pulse" size={40} />
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-none text-white">
            Ready to book your {serviceName.toLowerCase()}?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed max-w-lg mx-auto">
            Book now and get dispatch assignments within 90 minutes. Backed by our official 30-Day Service Warranty cover.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                // Add a default item if cart is empty to help them check out
                if (activeCategoryServices.length > 0 && Object.keys(cart).length === 0) {
                  onAddToCart(activeCategoryServices[0]);
                }
                navigate('/checkout');
              }}
              className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-dark text-white rounded-xl px-6 py-3.5 text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer inline-flex items-center justify-center space-x-1.5 hover:shadow-lg"
            >
              <span>Book Service Now</span>
              <ArrowRight size={13} />
            </button>

            <a
              href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-850 text-white border border-slate-800 rounded-xl px-6 py-3.5 text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer inline-flex items-center justify-center space-x-1.5"
            >
              <PhoneCall size={13} className="text-blue-500" />
              <span>Call Helpline</span>
            </a>

            <a
              href={`https://wa.me/91${businessConfig.contacts[0]}?text=${encodeURIComponent(`Hi, I want to book ${serviceName} service ${displayCity ? `in ${displayCity}` : ''}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-6 py-3.5 text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer inline-flex items-center justify-center space-x-1.5"
            >
              <MessageCircle size={13} className="fill-white" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
