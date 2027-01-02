import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { trackLeadEvent } from '../utils/analytics';
import type { BusinessConfig } from '../data';
import { BRAND_CONFIG } from '../config/brand';

interface ContactPageProps {
  businessConfig: BusinessConfig;
}

export const ContactPage: React.FC<ContactPageProps> = ({ businessConfig }) => {
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = formPhone.trim().replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      if (db) {
        await addDoc(collection(db, 'contact_queries'), {
          name: formName.trim(),
          phone: cleanPhone,
          email: formEmail.trim(),
          message: formMessage.trim(),
          submittedAt: new Date().toISOString(),
          source: 'contact_page'
        });
      }
      trackLeadEvent({ method: 'form', page: '/contact' });
      setSubmitStatus('success');
      setFormName('');
      setFormPhone('');
      setFormEmail('');
      setFormMessage('');
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Compile JSON-LD Schema (Complies strictly with Google Rich Results)
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": businessConfig.name,
    "image": "https://www.kselectrical.in/log.png",
    "telephone": `+91-${businessConfig.contacts[0]}`,
    "contactPoint": businessConfig.contacts.map((num) => ({
      "@type": "ContactPoint",
      "telephone": `+91-${num}`,
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"]
    })),
    "email": businessConfig.email,
    "url": "https://www.kselectrical.in",
    "priceRange": "₹49 - ₹2500",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gaur City 1, Greater Noida West",
      "addressLocality": "Noida Extension",
      "addressRegion": "Uttar Pradesh",
      "postalCode": "201301",
      "addressCountry": "IN"
    },
    "areaServed": businessConfig.serviceAreas,
    "sameAs": [
      BRAND_CONFIG.social.googleMaps,
      BRAND_CONFIG.social.youtube,
      BRAND_CONFIG.social.facebook
    ]
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | KS Electrical And AC Services Noida Extension & Gaur City</title>
        <meta name="description" content={`Connect with ${businessConfig.name} operators. Call +91-${businessConfig.contacts[0]} or log doorstep service dispatch queries in Gaur City & Noida Extension.`} />
        <link rel="canonical" href="https://www.kselectrical.in/contact" />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </Helmet>

      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <section className="max-w-5xl mx-auto px-6 py-12 text-left font-sans animate-in fade-in duration-200">
        
        {/* Page Title */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-gray-900 font-black text-3xl sm:text-4xl tracking-tight leading-none mb-3">
            Contact Support & Dispatch
          </h1>
          <p className="text-gray-500 text-sm sm:text-base font-semibold leading-relaxed">
            Need urgent technicians or customized service pricing? Write to us or call our operators directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Info Side */}
          <div className="space-y-6">
            <h2 className="text-gray-800 font-extrabold text-xl mb-4">Official Channels</h2>
            
            <div className="space-y-4">
              
              {/* Phone cards */}
              <div className="flex items-start space-x-3.5 bg-white p-4 border border-gray-200 rounded-xl shadow-sm hover:border-brand-blue hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Helpline Dispatch</span>
                  <a
                    href={`tel:+91${businessConfig.contacts[0] || '7500012911'}`}
                    onClick={() => trackLeadEvent({ method: 'call', page: '/contact' })}
                    className="text-gray-900 font-extrabold text-sm sm:text-base hover:text-brand-blue block mt-0.5 cursor-pointer whitespace-nowrap"
                  >
                    +91 {businessConfig.contacts[0] || '7500012911'}
                  </a>
                  {businessConfig.contacts[1] && (
                    <a
                      href={`tel:+91${businessConfig.contacts[1]}`}
                      onClick={() => trackLeadEvent({ method: 'call', page: '/contact' })}
                      className="text-gray-700 font-bold text-sm hover:text-brand-blue block mt-1 cursor-pointer whitespace-nowrap"
                    >
                      +91 {businessConfig.contacts[1]}
                    </a>
                  )}
                </div>
              </div>

              {/* Email */}
              <a
                href={`mailto:${businessConfig.email}`}
                className="flex items-start space-x-3.5 bg-white p-4 border border-gray-200 rounded-xl shadow-sm hover:border-emerald-400 hover:shadow-md transition-all duration-200 cursor-pointer block"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Official Mail</span>
                  <span className="text-gray-900 font-extrabold text-sm sm:text-base hover:text-brand-blue block mt-0.5 truncate">
                    {businessConfig.email}
                  </span>
                </div>
              </a>

              {/* Coverage Hub */}
              <div className="flex items-start space-x-3.5 bg-white p-4 border border-gray-200 rounded-xl shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Service Coverage Zone</span>
                  <span className="text-gray-900 font-extrabold text-sm block mt-0.5">
                    Gaur City 1 & 2, Greater Noida West, Noida Extension, Ghaziabad
                  </span>
                  <span className="text-[10px] text-gray-500 font-semibold block mt-1 leading-normal">
                    Servicing over 25 high-rise residential townships with fast 30-min technician dispatch.
                  </span>
                </div>
              </div>

              {/* Official Social Pages */}
              <div className="bg-white p-4 border border-gray-200 rounded-xl shadow-sm space-y-2.5">
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">
                  Official Brand Pages
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={BRAND_CONFIG.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-red-50 hover:bg-red-600 border border-red-200 text-red-700 hover:text-white text-xs font-bold transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span>YouTube</span>
                  </a>
                  <a
                    href={BRAND_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-50 hover:bg-blue-600 border border-blue-200 text-blue-700 hover:text-white text-xs font-bold transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    <span>Facebook Page</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white border border-gray-250 rounded-2xl p-6 shadow-sm">
            <h2 className="text-gray-800 font-extrabold text-lg mb-4">Request Callback</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Your Name</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Ramesh Singh"
                  className="w-full bg-white text-gray-800 text-xs font-semibold px-3 py-2 border border-gray-250 rounded-lg focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Mobile Number (10 Digits)</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 9876543210"
                  className="w-full bg-white text-gray-800 text-xs font-semibold px-3 py-2 border border-gray-250 rounded-lg focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Email Address</label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="e.g. name@domain.com"
                  className="w-full bg-white text-gray-800 text-xs font-semibold px-3 py-2 border border-gray-250 rounded-lg focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Explain Requirement</label>
                <textarea
                  required
                  rows={3}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="Explain service required, appliance details, or bulk booking requests..."
                  className="w-full bg-white text-gray-800 text-xs font-semibold px-3 py-2 border border-gray-250 rounded-lg focus:outline-none focus:border-brand-blue"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-blue hover:bg-brand-blue-dark disabled:opacity-60 text-white rounded-lg py-2.5 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all shadow-sm cursor-pointer active:scale-95"
              >
                <Send size={13} />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Callback Request'}</span>
              </button>

              {submitStatus === 'success' && (
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg px-3 py-2.5 text-xs font-bold">
                  <CheckCircle size={14} className="shrink-0" />
                  Thank you! Your callback query has been registered. Our operator will call you back shortly.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 rounded-lg px-3 py-2.5 text-xs font-bold">
                  <AlertCircle size={14} className="shrink-0" />
                  Please enter a valid 10-digit mobile number and details to submit.
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Interactive Google Map Embed */}
        <div className="mt-12 bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-red-500" />
              <span className="text-xs font-black text-gray-800 uppercase tracking-wider">
                Service Hub Location & Coverage (Gaur City 1, Greater Noida West)
              </span>
            </div>
            <a
              href="https://maps.google.com/?q=Gaur+City+1+Greater+Noida+West"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-brand-blue hover:underline"
            >
              Open in Google Maps ↗
            </a>
          </div>
          <div className="w-full h-72 rounded-xl overflow-hidden border border-gray-200">
            <iframe
              title="KS Electrical and AC Services Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.88210330689!2d77.4243689!3d28.6006886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cee22c6085a1b%3A0xb3c37651a5470b1f!2sGaur%20City%201%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </section>
    </>
  );
};

export default ContactPage;
