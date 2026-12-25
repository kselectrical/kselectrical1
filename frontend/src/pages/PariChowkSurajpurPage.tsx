import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageSquare,
  MapPin,
  Wind,
  Flame,
  Droplets,
  ShieldCheck,
  Clock,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  UserCheck,
  HelpCircle,
  ArrowRight,
  Zap,
  Calculator,
  Calendar,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BRAND_CONFIG } from '../config/brand';

const TECH_NAME = 'Imran Khan';
const TECH_PHONE_DISPLAY = '+91 9762952956';
const TECH_PHONE_DIGITS = '919762952956';
const MAIN_HELPLINE = BRAND_CONFIG.contacts[0] || '7500012911';
const MAIN_HELPLINE_DISPLAY = `+91 ${MAIN_HELPLINE}`;
const MAIN_HELPLINE_E164 = `+91-${MAIN_HELPLINE}`;
const PAGE_URL = 'https://www.kselectrical.in/pari-chowk-surajpur';

const CONFIRMED_SERVICES = [
  {
    title: 'AC सर्विस / रिपेयर / इंस्टॉलेशन',
    englishTitle: 'AC Service, Repair & Installation',
    description:
      'Split और Window AC की रूटीन सर्विस, कूलिंग चेकअप, रिपेयर, नई इंस्टॉलेशन और अनइंस्टॉलेशन — परी चौक और सूरजपुर में डोरस्टेप विज़िट।',
    rateCardPath: '/services/ac-service',
    rateCardLabel: 'AC रेट कार्ड देखें',
    icon: Wind,
    accent: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    title: 'AC गैस चार्जिंग (R32 / R22 / R410A)',
    englishTitle: 'AC Gas Charging (R32 / R22 / R410A)',
    description:
      'लीकेज जाँच, प्रेशर टेस्ट और सही रेफ्रिजरेंट (R32, R22, R410A) के साथ AC गैस रिफिल ताकि कम बिजली में तेज़ कूलिंग मिले।',
    rateCardPath: '/services/ac-gas-refill',
    rateCardLabel: 'गैस रिफिल रेट देखें',
    icon: Flame,
    accent: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    title: 'RO वॉटर प्यूरीफायर सर्विस / रिपेयर',
    englishTitle: 'RO Water Purifier Service & Repair',
    description:
      'RO फिल्टर व मेम्ब्रेन सर्विस, TDS चेकअप, लीकेज ठीक करना और वॉटर प्यूरीफायर रिपेयर सीधे आपके घर पर।',
    rateCardPath: '/services/ro-service',
    rateCardLabel: 'RO रेट कार्ड देखें',
    icon: Droplets,
    accent: 'bg-blue-50 text-blue-700 border-blue-200',
  },
];

const QUICK_SEO_LINKS = [
  { label: 'AC Service Rate Card', path: '/services/ac-service', icon: Wind },
  { label: 'AC Gas Refill Details', path: '/services/ac-gas-refill', icon: Flame },
  { label: 'RO Service & Filter', path: '/services/ro-service', icon: Droplets },
  { label: 'Electrician Services', path: '/services/electrician-service', icon: Zap },
  { label: 'AC Bill Calculator', path: '/ac-bill-calculator', icon: Calculator },
  { label: 'Book Online', path: '/book', icon: Calendar },
];

const FAQS = [
  {
    q: 'परी चौक और सूरजपुर में AC सर्विस या RO रिपेयर कैसे बुक करें?',
    a: `परी चौक और सूरजपुर के लिए आप हमारे सक्रिय टेक्नीशियन ${TECH_NAME} से सीधे ${TECH_PHONE_DISPLAY} पर कॉल या WhatsApp कर सकते हैं, या KS Electrical की मुख्य हेल्पलाइन ${MAIN_HELPLINE_DISPLAY} पर संपर्क कर सकते हैं।`,
  },
  {
    q: 'क्या AC गैस चार्जिंग (R32 / R22 / R410A) घर पर की जाती है?',
    a: 'जी हाँ, लीकेज चेक और प्रेशर टेस्ट के बाद आपके घर या ऑफिस पर ही R32, R22 और R410A गैस चार्जिंग की जाती है।',
  },
  {
    q: 'क्या काम से पहले चार्ज बताया जाता है?',
    a: 'जी हाँ, किसी भी रिपेयर या पार्ट बदलने से पहले समस्या और अनुमानित खर्च साफ़ बताया जाता है और आपकी मंज़ूरी के बाद ही काम शुरू होता है।',
  },
  {
    q: 'ऑनलाइन रेट कार्ड और मुख्य सपोर्ट कहाँ से मिलेगा?',
    a: `सभी सेवाओं के पारदर्शी रेट कार्ड www.kselectrical.in पर उपलब्ध हैं। वारंटी या किसी सहायता के लिए KS Electrical हेल्पलाइन ${MAIN_HELPLINE_DISPLAY} पर कॉल करें।`,
  },
];

export const PariChowkSurajpurPage: React.FC = () => {
  const whatsappUrl = useMemo(() => {
    const text = `नमस्ते ${TECH_NAME} जी, मुझे परी चौक / सूरजपुर (Greater Noida) में KS Electrical की AC / RO सर्विस के लिए टेक्नीशियन चाहिए। कृपया समय और चार्ज बताएँ।`;
    return `https://wa.me/${TECH_PHONE_DIGITS}?text=${encodeURIComponent(text)}`;
  }, []);

  const structuredData = useMemo(() => {
    const serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'AC Service, Gas Charging & RO Repair in Pari Chowk & Surajpur',
      serviceType: [
        'AC Service, Repair & Installation',
        'AC Gas Charging (R32 / R22 / R410A)',
        'RO Water Purifier Service & Repair',
      ],
      url: PAGE_URL,
      description:
        'Doorstep AC service, repair, installation, R32/R22/R410A gas charging, and RO water purifier service in Pari Chowk and Surajpur, Greater Noida by KS Electrical & AC Services.',
      provider: {
        '@type': 'LocalBusiness',
        '@id': 'https://www.kselectrical.in/#localbusiness',
        name: BRAND_CONFIG.name,
        url: 'https://www.kselectrical.in',
        telephone: MAIN_HELPLINE_E164,
        parentOrganization: {
          '@id': 'https://www.kselectrical.in/#organization',
        },
        employee: {
          '@type': 'Person',
          name: TECH_NAME,
          jobTitle: 'Field Technician — Pari Chowk & Surajpur',
          telephone: `+${TECH_PHONE_DIGITS}`,
        },
      },
      areaServed: [
        { '@type': 'Place', name: 'Pari Chowk, Greater Noida, Uttar Pradesh' },
        { '@type': 'Place', name: 'Surajpur, Greater Noida, Uttar Pradesh' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Pari Chowk & Surajpur Doorstep Services',
        itemListElement: CONFIRMED_SERVICES.map((svc) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: svc.englishTitle,
            url: `https://www.kselectrical.in${svc.rateCardPath}`,
          },
        })),
      },
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.kselectrical.in/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'We Serve',
          item: 'https://www.kselectrical.in/we-serve',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Pari Chowk & Surajpur',
          item: PAGE_URL,
        },
      ],
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    };

    return [serviceSchema, breadcrumbSchema, faqSchema];
  }, []);

  const pageTitle =
    'AC Service, Gas Charging & RO Repair in Pari Chowk & Surajpur | KS Electrical & AC Services';
  const pageDescription = `KS Electrical & AC Services in Pari Chowk & Surajpur, Greater Noida. Dedicated active technician ${TECH_NAME} (14 yrs exp) at ${TECH_PHONE_DISPLAY} for AC service, repair, installation, R32/R22/R410A gas charging & RO repair. Main Helpline: ${MAIN_HELPLINE_DISPLAY}.`;

  return (
    <div className="bg-slate-50 text-slate-900 font-sans pb-12">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta
          name="keywords"
          content="AC service Pari Chowk, AC repair Surajpur, AC gas charging Pari Chowk Greater Noida, RO service Surajpur, KS Electrical Pari Chowk, KS Electrical Surajpur, KS Electrical and AC Services Greater Noida"
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={BRAND_CONFIG.name} />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={`https://www.kselectrical.in${BRAND_CONFIG.logoUrl}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:url" content={PAGE_URL} />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      {/* Site-standard Breadcrumbs for SEO & Navigation */}
      <Breadcrumbs
        items={[
          { label: 'We Serve', path: '/we-serve' },
          { label: 'Pari Chowk & Surajpur' },
        ]}
      />

      {/* Hero Section (inside PublicLayout with main site Navbar & Footer) */}
      <section className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: KS Electrical SEO Heading & CTAs */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{BRAND_CONFIG.name} • Pari Chowk &amp; Surajpur</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black leading-[1.15] tracking-tight">
                AC Service, Gas Charging &amp; RO Repair in{' '}
                <span className="text-amber-400">Pari Chowk &amp; Surajpur</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                ग्रेटर नोएडा के <strong>परी चौक</strong> और <strong>सूरजपुर</strong> क्षेत्र में{' '}
                <strong>KS Electrical &amp; AC Services</strong> की भरोसेमंद डोरस्टेप AC सर्विस,
                रिपेयर, गैस चार्जिंग (R32/R22/R410A) और RO वॉटर प्यूरीफायर रिपेयर। इन दोनों लोकेशन
                के लिए हमारे सक्रिय टेक्नीशियन{' '}
                <strong className="text-white">{TECH_NAME}</strong> से सीधे संपर्क करें।
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={`tel:+${TECH_PHONE_DIGITS}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-black shadow-lg transition-all active:scale-95"
                >
                  <Phone size={18} />
                  <span>Call {TECH_NAME}: {TECH_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black shadow-lg transition-all active:scale-95"
                >
                  <MessageSquare size={18} />
                  <span>WhatsApp Booking</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-semibold text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-sky-400" />
                  <span>सुबह 8:00 – रात 10:00</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span>काम से पहले साफ़ चार्ज</span>
                </span>
                <a
                  href={`tel:+91${MAIN_HELPLINE}`}
                  className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white hover:underline transition-colors"
                >
                  <Phone size={13} />
                  <span>Main Helpline: {MAIN_HELPLINE_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Right: Imran Khan Biodata Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-5 text-left">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <UserCheck size={24} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-black uppercase tracking-wider text-blue-600">
                        Dedicated Area Technician
                      </p>
                      <h2 className="text-xl font-black text-slate-900 leading-tight">
                        {TECH_NAME}
                      </h2>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-black uppercase shrink-0">
                    Active
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm font-bold text-slate-700">
                  <div className="flex items-center justify-between gap-3 bg-blue-50 border border-blue-200 rounded-2xl px-4 py-3">
                    <span className="inline-flex items-center gap-2 text-blue-900">
                      <Phone size={15} className="text-blue-600 shrink-0" />
                      <span>Direct Mobile</span>
                    </span>
                    <a
                      href={`tel:+${TECH_PHONE_DIGITS}`}
                      className="text-blue-700 font-black hover:underline whitespace-nowrap"
                    >
                      {TECH_PHONE_DISPLAY}
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-3">
                      <span className="flex items-center gap-1 text-[10px] font-black text-slate-500 uppercase">
                        <Briefcase size={12} className="text-amber-600" />
                        <span>Experience</span>
                      </span>
                      <span className="block text-sm font-black text-slate-900 mt-0.5">
                        14 Years
                      </span>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-3">
                      <span className="flex items-center gap-1 text-[10px] font-black text-slate-500 uppercase">
                        <GraduationCap size={12} className="text-indigo-600" />
                        <span>Qualification</span>
                      </span>
                      <span className="block text-sm font-black text-slate-900 mt-0.5">
                        10वीं पास (10th)
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase tracking-wider">
                      <MapPin size={12} className="text-rose-500" />
                      <span>कार्य क्षेत्र (Service Locations)</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-xs font-black">
                        परी चौक (Pari Chowk)
                      </span>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-xs font-black">
                        सूरजपुर (Surajpur)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12 text-left">
        {/* Confirmed Services with Internal Rate Card SEO Links */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="inline-block text-[10px] font-black uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
              Our Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              परी चौक और सूरजपुर में उपलब्ध मुख्य सेवाएँ
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {TECH_NAME} द्वारा प्रदान की जाने वाली प्रमुख डोरस्टेप सेवाएँ — तुरंत कॉल करके बुकिंग
              या रेट कार्ड देखें।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CONFIRMED_SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.englishTitle}
                  className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${svc.accent}`}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-slate-900 leading-snug">
                        {svc.title}
                      </h3>
                      <p className="text-[11px] font-bold text-slate-500 mt-0.5">
                        {svc.englishTitle}
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {svc.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={`tel:+${TECH_PHONE_DIGITS}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-black transition-colors"
                    >
                      <Phone size={13} />
                      <span>कॉल करें • {TECH_PHONE_DISPLAY}</span>
                    </a>
                    <Link
                      to={svc.rateCardPath}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[11px] font-black transition-colors"
                    >
                      <span>{svc.rateCardLabel}</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-slate-600 font-semibold bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
            <span>
              अन्य घरेलू अप्लायंस या रिपेयर सेवाओं के लिए सीधे {TECH_NAME} (
              <a
                href={`tel:+${TECH_PHONE_DIGITS}`}
                className="text-blue-700 font-black hover:underline"
              >
                {TECH_PHONE_DISPLAY}
              </a>
              ) या हमारी मुख्य हेल्पलाइन (
              <a
                href={`tel:+91${MAIN_HELPLINE}`}
                className="text-slate-900 font-black hover:underline"
              >
                {MAIN_HELPLINE_DISPLAY}
              </a>
              ) पर संपर्क करें।
            </span>
          </p>
        </section>

        {/* Dedicated Coverage Areas */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-2.5">
            <div className="flex items-center gap-2 text-blue-700">
              <MapPin size={18} />
              <h2 className="text-lg font-black text-slate-900">परी चौक (Pari Chowk)</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              परी चौक मेट्रो स्टेशन, अंसल प्लाज़ा, जेपी ग्रीन्स, अल्फा / बीटा / गामा / डेल्टा के आसपास
              घर, पीजी और ऑफिस के लिए तेज़ डोरस्टेप AC सर्विस, गैस चार्जिंग और RO रिपेयर।
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-2.5">
            <div className="flex items-center gap-2 text-blue-700">
              <MapPin size={18} />
              <h2 className="text-lg font-black text-slate-900">सूरजपुर (Surajpur)</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              सूरजपुर चौक, सूरजपुर बाज़ार, कस्बा और आसपास की आवासीय व कमर्शियल लोकेशन पर AC रिपेयर,
              इंस्टॉलेशन, गैस रिफिल और RO सर्विस के लिए सीधा स्थानीय संपर्क।
            </p>
          </div>
        </section>

        {/* Internal SEO Links to Main Website Services & Tools */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-lg font-black text-slate-900">
                KS Electrical रेट कार्ड और अन्य सेवाएँ
              </h2>
              <p className="text-xs text-slate-500 font-semibold">
                पारदर्शी रेट देखने, AC बिजली बिल जोड़ने या ऑनलाइन बुकिंग के लिए नीचे क्लिक करें।
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-xs font-black text-blue-700 hover:underline shrink-0"
            >
              <span>सभी सेवाएँ देखें</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {QUICK_SEO_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-bold text-slate-800 hover:text-blue-800 transition-colors"
                >
                  <Icon size={14} className="text-blue-600 shrink-0" />
                  <span className="leading-snug">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle size={20} className="text-blue-600" />
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              अक्सर पूछे जाने वाले सवाल (FAQ)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-1.5"
              >
                <h3 className="text-sm font-black text-slate-900">{item.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="bg-gradient-to-r from-blue-700 to-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 shadow-lg">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-wider text-sky-300">
              {BRAND_CONFIG.name} • Pari Chowk &amp; Surajpur
            </p>
            <h2 className="text-xl sm:text-2xl font-black">
              तुरंत बुकिंग के लिए {TECH_NAME} को कॉल करें
            </h2>
            <p className="text-xs sm:text-sm text-slate-200">
              14 साल का अनुभव • तेज़ डोरस्टेप सर्विस • मुख्य हेल्पलाइन:{' '}
              <a
                href={`tel:+91${MAIN_HELPLINE}`}
                className="text-amber-300 font-black hover:underline"
              >
                {MAIN_HELPLINE_DISPLAY}
              </a>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <a
              href={`tel:+${TECH_PHONE_DIGITS}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white text-xs sm:text-sm font-black shadow-md transition-colors"
            >
              <Phone size={16} />
              <span>{TECH_PHONE_DISPLAY}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black shadow-md transition-colors"
            >
              <MessageSquare size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PariChowkSurajpurPage;
