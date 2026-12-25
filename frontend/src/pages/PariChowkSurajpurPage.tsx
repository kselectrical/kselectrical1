import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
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
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const TECH_NAME = 'Imran Khan';
const TECH_PHONE_DISPLAY = '+91 9762952956';
const TECH_PHONE_DIGITS = '919762952956';
const PAGE_URL = 'https://www.kselectrical.in/pari-chowk-surajpur';

const CONFIRMED_SERVICES = [
  {
    title: 'AC सर्विस / रिपेयर / इंस्टॉलेशन',
    englishTitle: 'AC Service, Repair & Installation',
    description:
      'Split और Window AC की रूटीन सर्विस, कूलिंग चेकअप, रिपेयर, नई इंस्टॉलेशन और अनइंस्टॉलेशन — परी चौक और सूरजपुर में डोरस्टेप विज़िट।',
    icon: Wind,
    accent: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    title: 'AC गैस चार्जिंग (R32 / R22 / R410A)',
    englishTitle: 'AC Gas Charging (R32 / R22 / R410A)',
    description:
      'लीकेज जाँच, प्रेशर टेस्ट और सही रेफ्रिजरेंट (R32, R22, R410A) के साथ AC गैस रिफिल ताकि कम बिजली में तेज़ कूलिंग मिले।',
    icon: Flame,
    accent: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    title: 'RO वॉटर प्यूरीफायर सर्विस / रिपेयर',
    englishTitle: 'RO Water Purifier Service & Repair',
    description:
      'RO फिल्टर व मेम्ब्रेन सर्विस, TDS चेकअप, लीकेज ठीक करना और वॉटर प्यूरीफायर रिपेयर सीधे आपके घर पर।',
    icon: Droplets,
    accent: 'bg-blue-50 text-blue-700 border-blue-200',
  },
];

const FAQS = [
  {
    q: 'परी चौक और सूरजपुर में AC सर्विस या RO रिपेयर कैसे बुक करें?',
    a: `परी चौक और सूरजपुर के लिए हमारे सक्रिय टेक्नीशियन ${TECH_NAME} से सीधे ${TECH_PHONE_DISPLAY} पर कॉल या WhatsApp करके तुरंत स्लॉट बुक करें।`,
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
    q: 'क्या RO सर्विस और अन्य घरेलू रिपेयर भी उपलब्ध हैं?',
    a: `जी हाँ, AC सर्विस और गैस चार्जिंग के साथ RO वॉटर प्यूरीफायर सर्विस/रिपेयर भी उपलब्ध है। किसी अन्य सर्विस की जानकारी के लिए सीधे ${TECH_PHONE_DISPLAY} पर कॉल करें।`,
  },
];

export const PariChowkSurajpurPage: React.FC = () => {
  const whatsappUrl = useMemo(() => {
    const text = `नमस्ते ${TECH_NAME} जी, मुझे परी चौक / सूरजपुर (Greater Noida) में AC / RO सर्विस के लिए टेक्नीशियन चाहिए। कृपया समय और चार्ज बताएँ।`;
    return `https://wa.me/${TECH_PHONE_DIGITS}?text=${encodeURIComponent(text)}`;
  }, []);

  const structuredData = useMemo(() => {
    const localBusiness = {
      '@context': 'https://schema.org',
      '@type': 'HVACBusiness',
      name: `${BRAND_CONFIG.name} — Pari Chowk & Surajpur`,
      url: PAGE_URL,
      image: `https://www.kselectrical.in${BRAND_CONFIG.logoUrl}`,
      telephone: `+${TECH_PHONE_DIGITS}`,
      description:
        'Doorstep AC service, repair, installation, R32/R22/R410A gas charging, and RO water purifier service in Pari Chowk and Surajpur, Greater Noida.',
      areaServed: [
        { '@type': 'Place', name: 'Pari Chowk, Greater Noida, Uttar Pradesh' },
        { '@type': 'Place', name: 'Surajpur, Greater Noida, Uttar Pradesh' },
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Greater Noida',
        addressRegion: 'UP',
        postalCode: '201310',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: `+${TECH_PHONE_DIGITS}`,
        areaServed: 'IN',
        availableLanguage: ['Hindi', 'English'],
      },
      employee: {
        '@type': 'Person',
        name: TECH_NAME,
        jobTitle: 'AC & RO Technician',
        telephone: `+${TECH_PHONE_DIGITS}`,
      },
      openingHours: 'Mo-Su 08:00-22:00',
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

    return [localBusiness, faqSchema];
  }, []);

  const pageTitle =
    'AC Service, Gas Charging & RO Repair in Pari Chowk & Surajpur | KS Electrical & AC Services';
  const pageDescription = `KS Electrical & AC Services in Pari Chowk & Surajpur, Greater Noida. Contact active technician ${TECH_NAME} (14 yrs exp) at ${TECH_PHONE_DISPLAY} for AC service, repair, installation, R32/R22/R410A gas charging & RO purifier service.`;

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 sm:pb-10">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta
          name="keywords"
          content="AC service Pari Chowk, AC repair Surajpur, AC gas charging Pari Chowk Greater Noida, RO service Surajpur, KS Electrical Pari Chowk, KS Electrical Surajpur, technician Pari Chowk Surajpur"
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

      {/* Standalone Brand Header (exclusively shows dedicated technician contact) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5 min-w-0">
            <img
              src={BRAND_CONFIG.logoUrl}
              alt={BRAND_CONFIG.name}
              width={40}
              height={40}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-contain bg-slate-50 border border-slate-200 shrink-0"
            />
            <div className="min-w-0 text-left">
              <span className="block text-sm sm:text-base font-black text-slate-900 truncate leading-tight">
                {BRAND_CONFIG.name}
              </span>
              <span className="block text-[10px] font-bold text-blue-700 truncate">
                Pari Chowk &amp; Surajpur Desk
              </span>
            </div>
          </a>

          <a
            href={`tel:+${TECH_PHONE_DIGITS}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm transition-colors shrink-0"
          >
            <Phone size={14} />
            <span className="hidden sm:inline">{TECH_PHONE_DISPLAY}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: SEO Heading & CTA */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Pari Chowk &amp; Surajpur • Active Service</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black leading-[1.15] tracking-tight">
                AC Service, Gas Charging &amp; RO Repair in{' '}
                <span className="text-amber-400">Pari Chowk &amp; Surajpur</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                ग्रेटर नोएडा के <strong>परी चौक</strong> और <strong>सूरजपुर</strong> क्षेत्र में
                भरोसेमंद डोरस्टेप AC सर्विस, रिपेयर, गैस चार्जिंग (R32/R22/R410A) और RO वॉटर
                प्यूरीफायर रिपेयर। सीधे हमारे अनुभवी टेक्नीशियन{' '}
                <strong className="text-white">{TECH_NAME}</strong> से संपर्क करें।
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={`tel:+${TECH_PHONE_DIGITS}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-black shadow-lg transition-all active:scale-95"
                >
                  <Phone size={18} />
                  <span>Call Now: {TECH_PHONE_DISPLAY}</span>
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
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-amber-400" />
                  <span>Same-Day Doorstep Visit</span>
                </span>
              </div>
            </div>

            {/* Right: Technician Biodata Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-5 text-left">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <UserCheck size={24} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-black uppercase tracking-wider text-blue-600">
                        Dedicated Technician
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
                      <span>Mobile / WhatsApp</span>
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
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12 text-left">
        {/* Confirmed Services */}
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
              या रेट पूछें।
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

                  <a
                    href={`tel:+${TECH_PHONE_DIGITS}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-black transition-colors"
                  >
                    <Phone size={13} />
                    <span>कॉल करें • {TECH_PHONE_DISPLAY}</span>
                  </a>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-slate-600 font-semibold bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
            <span>
              अन्य घरेलू अप्लायंस या रिपेयर सेवाओं की उपलब्धता के लिए सीधे {TECH_NAME} से{' '}
              <a
                href={`tel:+${TECH_PHONE_DIGITS}`}
                className="text-blue-700 font-black hover:underline"
              >
                {TECH_PHONE_DISPLAY}
              </a>{' '}
              पर संपर्क करें।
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
              14 साल का अनुभव • तेज़ डोरस्टेप सर्विस • परी चौक &amp; सूरजपुर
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
      </main>

      {/* Standalone Footer (exclusively displays this page's dedicated contact) */}
      <footer className="bg-slate-950 text-slate-400 py-8 px-4 sm:px-6 text-center space-y-2 text-xs">
        <p className="font-black text-white text-sm">{BRAND_CONFIG.name}</p>
        <p>
          Pari Chowk &amp; Surajpur, Greater Noida • Dedicated Technician:{' '}
          <strong className="text-white">{TECH_NAME}</strong> (
          <a href={`tel:+${TECH_PHONE_DIGITS}`} className="text-sky-400 hover:underline font-bold">
            {TECH_PHONE_DISPLAY}
          </a>
          )
        </p>
        <p className="text-[11px] text-slate-500">
          © {new Date().getFullYear()} {BRAND_CONFIG.name} • {BRAND_CONFIG.website}
        </p>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 flex items-center gap-2.5 shadow-lg">
        <a
          href={`tel:+${TECH_PHONE_DIGITS}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-blue-600 text-white text-xs font-black shadow-sm"
        >
          <Phone size={15} />
          <span>Call {TECH_PHONE_DISPLAY}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-600 text-white text-xs font-black shadow-sm"
        >
          <MessageSquare size={15} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export default PariChowkSurajpurPage;
