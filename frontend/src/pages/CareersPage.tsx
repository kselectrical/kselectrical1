import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  Briefcase,
  Phone,
  MapPin,
  User,
  Star,
  CheckCircle,
  GraduationCap,
  Wrench,
  Loader,
  AlertCircle,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import {
  db,
  isFirebaseConfigured,
  isValidIndianPhone,
  normalizePhone,
} from '../firebase';
import { sendTelegramApplicationAlert } from '../utils/telegramAlert';
import { businessConfig as defaultBusinessConfig, type BusinessConfig } from '../data';
import {
  SERVICE_AREA_OPTIONS,
  QUALIFICATION_OPTIONS,
  OTHER_QUALIFICATION_OPTION,
  TECHNICIAN_SERVICES_CHECKLIST,
  getTechnicianAreas,
} from '../technicianConstants';
import { SearchableAreaPicker } from '../components/SearchableAreaPicker';

interface CareersPageProps {
  businessConfig?: BusinessConfig;
}

export const CareersPage: React.FC<CareersPageProps> = ({
  businessConfig = defaultBusinessConfig,
}) => {
  const helplinePhone = normalizePhone(businessConfig.contacts?.[0] || '7500012911') || '7500012911';
  const whatsappApplyUrl = `https://wa.me/91${helplinePhone}?text=${encodeURIComponent(
    'Hello KS Electrical, I want to join as a technician. (नमस्ते, मैं टेक्नीशियन के रूप में जुड़ना चाहता हूँ।)'
  )}`;

  // Direct form fields (NO Google Sign-In required)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [customAreas, setCustomAreas] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [qualification, setQualification] = useState('');
  const [qualificationOther, setQualificationOther] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [currentEmployment, setCurrentEmployment] = useState('');
  const [note, setNote] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const roles = [
    {
      title: 'AC Technician / HVAC Engineer',
      type: 'Full-Time / Part-Time',
      experience: '1+ Year Recommended',
      desc: 'Split & Window AC installation, jet wash service, capacitor/PCB repair, and R32/R22 gas charging.',
    },
    {
      title: 'Certified Residential Electrician',
      type: 'Full-Time / Part-Time',
      experience: '1+ Year Recommended',
      desc: 'Short circuits, modular switchboards, MCB/DB upgrades, inverter wiring, fans, and light fittings.',
    },
    {
      title: 'RO, Geyser & Appliance Specialist',
      type: 'Full-Time / Part-Time',
      experience: '1+ Year Recommended',
      desc: 'RO filters/membranes, geyser, washing machine, refrigerator, chimney, microwave, and pigeon netting.',
    },
  ];

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
    if (submitError) setSubmitError('');
  };

  const handleAddArea = (area: string) => {
    const clean = area.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();
    const mainMatch = SERVICE_AREA_OPTIONS.find((opt) => opt.toLowerCase() === lower);
    if (mainMatch) {
      setSelectedAreas((prev) => (prev.includes(mainMatch) ? prev : [...prev, mainMatch]));
    } else {
      setCustomAreas((prev) =>
        prev.some((item) => item.toLowerCase() === lower) ? prev : [...prev, clean]
      );
    }
    if (submitError) setSubmitError('');
  };

  const handleRemoveCustomArea = (area: string) => {
    setCustomAreas((prev) => prev.filter((item) => item !== area));
    if (submitError) setSubmitError('');
  };

  const toggleService = (serviceLabel: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceLabel)
        ? prev.filter((item) => item !== serviceLabel)
        : [...prev, serviceLabel]
    );
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanPhone = normalizePhone(phone);
    const combinedAreas = getTechnicianAreas(undefined, [...selectedAreas, ...customAreas]);

    if (cleanName.length < 2) {
      setSubmitError('Please enter your full name. (कृपया अपना पूरा नाम लिखें।)');
      return;
    }
    if (!isValidIndianPhone(cleanPhone)) {
      setSubmitError(
        'Please enter a valid 10-digit mobile number starting with 6–9. (सही 10-अंकीय मोबाइल नंबर लिखें।)'
      );
      return;
    }
    if (experience.trim() === '' || Number(experience) < 0 || Number(experience) > 50) {
      setSubmitError('Please enter your work experience in years (e.g. 0, 2, 5). (अनुभव सालों में लिखें।)');
      return;
    }
    if (!qualification) {
      setSubmitError('Please select your education / qualification. (पढ़ाई / योग्यता चुनें।)');
      return;
    }
    if (qualification === OTHER_QUALIFICATION_OPTION && !qualificationOther.trim()) {
      setSubmitError('Please enter your technical course name. (टेक्निकल कोर्स का नाम लिखें।)');
      return;
    }
    if (combinedAreas.length === 0) {
      setSubmitError('Please select or enter at least one service area. (कम से कम एक एरिया चुनें।)');
      return;
    }
    if (selectedServices.length === 0) {
      setSubmitError(
        'Please tick at least one service you can perform. (कम से कम एक काम पर टिक करें।)'
      );
      return;
    }

    if (!isFirebaseConfigured || !db) {
      setSubmitError('Service is temporarily unavailable. Please use Call Now or WhatsApp above.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    const finalQualification =
      qualification === OTHER_QUALIFICATION_OPTION && qualificationOther.trim()
        ? `${qualification} — ${qualificationOther.trim()}`
        : qualification;

    const areaString = combinedAreas.join(', ');
    const roleSummary =
      selectedServices.slice(0, 3).join(', ') +
      (selectedServices.length > 3 ? ` +${selectedServices.length - 3} more` : '');
    const now = new Date().toISOString();

    try {
      const docRef = await addDoc(collection(db, 'job_applications'), {
        name: cleanName,
        phone: cleanPhone,
        role: roleSummary,
        services: selectedServices,
        location: areaString,
        area: areaString,
        areas: combinedAreas,
        preferred_locations: areaString,
        experience: String(Number(experience)),
        qualification: finalQualification,
        ...(qualification === OTHER_QUALIFICATION_OPTION && qualificationOther.trim()
          ? { qualificationOther: qualificationOther.trim() }
          : {}),
        current_employment: currentEmployment.trim(),
        note: note.trim(),
        status: 'Pending',
        submittedAt: now,
      });

      // Fire non-blocking background Telegram alert so owner is notified immediately
      sendTelegramApplicationAlert({
        id: docRef.id,
        name: cleanName,
        phone: cleanPhone,
        area: areaString,
        experience: String(Number(experience)),
        qualification: finalQualification,
        services: selectedServices,
      });

      setSubmittedRef(docRef.id);
      setName('');
      setPhone('');
      setSelectedAreas([]);
      setCustomAreas([]);
      setExperience('');
      setQualification('');
      setQualificationOther('');
      setSelectedServices([]);
      setCurrentEmployment('');
      setNote('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Technician application save failed:', err);
      setSubmitError(
        'Could not submit your application right now. Please try again or use Call Now / WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Join as Technician | Careers &amp; Jobs | KS Electrical &amp; AC Services</title>
        <meta
          name="description"
          content="Join KS Electrical & AC Services as an AC technician, electrician, or appliance specialist in Gaur City & Greater Noida West. Quick direct application — no login required."
        />
        <link rel="canonical" href="https://www.kselectrical.in/careers" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Join as Technician' }]} />

      <div className="bg-gray-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-6xl mx-auto">
          {/* Header + 2 Big Clean Action Buttons */}
          <div className="text-center mb-10 space-y-4">
            <span className="text-[10px] text-brand-blue bg-blue-50 border border-blue-100 px-3 py-1 rounded-full font-black uppercase tracking-wider inline-block">
              We Are Hiring Technicians
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Join as Technician (टेक्नीशियन जुड़ें)
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Work with our local team in Gaur City 1 &amp; 2, Ek Murti, Char Murti, Crossings
              Republik &amp; Greater Noida West. No login needed — apply in 1 minute below or call
              us directly.
            </p>

            {/* 2 Big Clean Top Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-lg mx-auto">
              <a
                href={`tel:+91${helplinePhone}`}
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-black shadow-md transition-all active:scale-95"
              >
                <Phone size={18} />
                <span>Call Now (+91 {helplinePhone})</span>
              </a>
              <a
                href={whatsappApplyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black shadow-md transition-all active:scale-95"
              >
                <MessageSquare size={18} />
                <span>Apply on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Roles & Benefits */}
            <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
              <h2 className="text-base sm:text-lg font-black text-gray-900 uppercase tracking-tight border-l-4 border-brand-blue pl-3 text-left">
                Active Openings (उपलब्ध काम)
              </h2>

              <div className="space-y-3.5">
                {roles.map((role, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-xs text-left space-y-1.5"
                  >
                    <h3 className="font-extrabold text-gray-900 text-sm flex items-center">
                      <Briefcase size={15} className="text-brand-blue mr-2 shrink-0" />
                      <span>{role.title}</span>
                    </h3>
                    {/* Plain muted text (NOT styled like a clickable button or pill) */}
                    <p className="text-[11px] font-semibold text-slate-500 pl-6">
                      {role.type} • {role.experience}
                    </p>
                    <p className="text-gray-600 text-xs pt-1 leading-relaxed">{role.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-brand-blue-dark text-white rounded-2xl p-6 text-left shadow-sm">
                <h3 className="font-black text-sm uppercase tracking-wider text-blue-300">
                  Why Join Us? (हमारे साथ क्यों जुड़ें?)
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs font-semibold text-gray-200">
                  <li className="flex items-start">
                    <CheckCircle size={14} className="text-green-400 mr-2 mt-0.5 shrink-0" />
                    <span>Direct, on-time payouts after job completion.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={14} className="text-green-400 mr-2 mt-0.5 shrink-0" />
                    <span>Flexible full-time or part-time working hours.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={14} className="text-green-400 mr-2 mt-0.5 shrink-0" />
                    <span>Regular bookings across Gaur City, Noida Extension &amp; Ghaziabad.</span>
                  </li>
                  <li className="flex items-start">
                    <ShieldCheck size={14} className="text-blue-300 mr-2 mt-0.5 shrink-0" />
                    <span>Your phone number and application are private — visible only to our Admin team.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Direct Registration Form (NO Login Required) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-md text-left">
                {submittedRef ? (
                  <div className="py-10 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle size={36} />
                    </div>
                    <div className="space-y-2">
                      <span className="inline-block text-[11px] font-mono font-bold bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1 rounded-full">
                        Ref ID: {submittedRef.slice(-8).toUpperCase()}
                      </span>
                      <h2 className="text-2xl font-black text-emerald-800">
                        Application Received!
                      </h2>
                      <p className="text-sm font-bold text-slate-700">
                        आपका आवेदन मिल गया है, हमारी टीम जल्द ही आपको कॉल करेगी।
                      </p>
                      <p className="text-xs text-slate-500 font-medium">
                        Our team will review your details and contact you shortly.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={`tel:+91${helplinePhone}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition-colors"
                      >
                        <Phone size={15} />
                        <span>Call Now</span>
                      </a>
                      <a
                        href={whatsappApplyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-colors"
                      >
                        <MessageSquare size={15} />
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedRef(null)}
                        className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black transition-colors cursor-pointer"
                      >
                        Submit Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-b border-slate-100 pb-4">
                      <h2 className="text-lg sm:text-xl font-black text-slate-900">
                        Technician Registration Form (सीधा आवेदन फॉर्म)
                      </h2>
                      <p className="text-xs text-slate-500 font-semibold mt-1">
                        Fill your details below — no Google login or OTP required.
                      </p>
                    </div>

                    {submitError && (
                      <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-xs font-bold">
                        <AlertCircle size={15} className="shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Name & Mobile */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          <User size={13} className="text-brand-blue" />
                          <span>Full Name (पूरा नाम) *</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (submitError) setSubmitError('');
                          }}
                          placeholder="e.g. Ramesh Kumar"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 text-sm font-semibold text-slate-900 outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          <Phone size={13} className="text-brand-blue" />
                          <span>10-Digit Mobile (मोबाइल नंबर) *</span>
                        </label>
                        <input
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                            if (submitError) setSubmitError('');
                          }}
                          placeholder="e.g. 9876543210"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 text-sm font-semibold text-slate-900 outline-none"
                        />
                      </div>
                    </div>

                    {/* Experience & Education */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          <Star size={13} className="text-amber-500" />
                          <span>Experience in Years (अनुभव - साल) *</span>
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={50}
                          step={1}
                          required
                          value={experience}
                          onChange={(e) => {
                            setExperience(e.target.value);
                            if (submitError) setSubmitError('');
                          }}
                          placeholder="e.g. 2"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 text-sm font-semibold text-slate-900 outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          <GraduationCap size={14} className="text-indigo-600" />
                          <span>Education / Qualification (पढ़ाई / योग्यता) *</span>
                        </label>
                        <select
                          required
                          value={qualification}
                          onChange={(e) => {
                            setQualification(e.target.value);
                            if (submitError) setSubmitError('');
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-blue-100 text-sm font-semibold text-slate-900 outline-none bg-white"
                        >
                          <option value="">Select qualification (योग्यता चुनें)</option>
                          {QUALIFICATION_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {qualification === OTHER_QUALIFICATION_OPTION && (
                      <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-800">
                          Technical Course Name (कोर्स का नाम) *
                        </label>
                        <input
                          type="text"
                          required
                          value={qualificationOther}
                          onChange={(e) => setQualificationOther(e.target.value)}
                          placeholder="e.g. HVAC Diploma / Electrician Certificate"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue text-sm font-semibold text-slate-900 outline-none"
                        />
                      </div>
                    )}

                    {/* Service Areas */}
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                        <MapPin size={14} className="text-rose-500" />
                        <span>Preferred Areas (काम करने का एरिया) *</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {SERVICE_AREA_OPTIONS.map((area) => {
                          const checked = selectedAreas.includes(area);
                          return (
                            <label
                              key={area}
                              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                                checked
                                  ? 'bg-blue-50 border-brand-blue text-blue-900'
                                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleArea(area)}
                                className="w-4 h-4 accent-blue-600 rounded shrink-0"
                              />
                              <span>{area}</span>
                            </label>
                          );
                        })}
                      </div>
                      <SearchableAreaPicker
                        selectedAreas={selectedAreas}
                        customAreas={customAreas}
                        onAddArea={handleAddArea}
                        onRemoveCustomArea={handleRemoveCustomArea}
                        inputId="careers-area-search"
                      />
                    </div>

                    {/* Services Checkboxes */}
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                        <Wrench size={14} className="text-brand-orange" />
                        <span>Services You Know (आप कौन-कौन से काम जानते हैं?) *</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {TECHNICIAN_SERVICES_CHECKLIST.map((svc) => {
                          const checked = selectedServices.includes(svc.label);
                          return (
                            <label
                              key={svc.id}
                              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                                checked
                                  ? 'bg-orange-50 border-brand-orange text-slate-900'
                                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleService(svc.label)}
                                className="w-4 h-4 accent-orange-500 rounded shrink-0"
                              />
                              <span>{svc.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Optional Current Work & Note */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          Current Work (वर्तमान काम, Optional)
                        </label>
                        <input
                          type="text"
                          value={currentEmployment}
                          onChange={(e) => setCurrentEmployment(e.target.value)}
                          placeholder="e.g. Self-employed / Shop"
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 outline-none focus:border-brand-blue"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          Additional Note (अन्य जानकारी, Optional)
                        </label>
                        <input
                          type="text"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="e.g. Own bike & tools available"
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 outline-none focus:border-brand-blue"
                        />
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-brand-orange hover:bg-brand-orange-dark disabled:opacity-60 text-white text-sm font-black shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader size={16} className="animate-spin" />
                          <span>Submitting... (भेजा जा रहा है...)</span>
                        </>
                      ) : (
                        <span>Submit Application (आवेदन भेजें)</span>
                      )}
                    </button>

                    <p className="text-[11px] text-center text-slate-500 font-medium flex items-center justify-center gap-1.5">
                      <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
                      <span>Private &amp; secure: visible only to KS Electrical Admin team.</span>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CareersPage;
