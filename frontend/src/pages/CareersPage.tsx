import React, { useState, useEffect, useCallback } from 'react';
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
  Mail,
  Loader,
  AlertCircle,
  ShieldCheck,
  MessageSquare,
  LogOut,
  Clock,
  XCircle,
  Save,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, type User as FirebaseUser } from 'firebase/auth';
import { collection, addDoc, updateDoc, doc, getDocs, query, where } from 'firebase/firestore';
import {
  auth,
  googleProvider,
  db,
  isFirebaseConfigured,
  isValidIndianPhone,
  normalizePhone,
  signOutUser,
} from '../firebase';
import { businessConfig as defaultBusinessConfig, type BusinessConfig } from '../data';
import {
  SERVICE_AREA_OPTIONS,
  QUALIFICATION_OPTIONS,
  OTHER_QUALIFICATION_OPTION,
  TECHNICIAN_SERVICES_CHECKLIST,
  parseStoredAreas,
  parseStoredQualification,
} from '../technicianConstants';

interface CareersPageProps {
  businessConfig?: BusinessConfig;
}

type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';

interface ExistingApplicationData {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  role?: string;
  services?: string[];
  location?: string;
  area?: string;
  areas?: string[];
  preferred_locations?: string;
  experience?: string | number;
  qualification?: string;
  qualificationOther?: string;
  current_employment?: string;
  note?: string;
  status?: ApplicationStatus;
  submittedAt?: string;
  updatedAt?: string;
}

export const CareersPage: React.FC<CareersPageProps> = ({
  businessConfig = defaultBusinessConfig,
}) => {
  const helplinePhone = normalizePhone(businessConfig.contacts?.[0] || '7500012911') || '7500012911';
  const whatsappApplyUrl = `https://wa.me/91${helplinePhone}?text=${encodeURIComponent(
    'नमस्ते KS Electrical, मैं टेक्नीशियन के रूप में जुड़ना चाहता हूँ।'
  )}`;

  // Auth & loading state (NEVER auto-trigger popup on mount — mobile browsers block it)
  const [fbUser, setFbUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [appLoading, setAppLoading] = useState(false);

  // Existing application for this UID
  const [existingAppId, setExistingAppId] = useState<string | null>(null);
  const [existingStatus, setExistingStatus] = useState<ApplicationStatus | null>(null);
  const [existingSubmittedAt, setExistingSubmittedAt] = useState('');
  const [existingUpdatedAt, setExistingUpdatedAt] = useState('');

  // Form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [customArea, setCustomArea] = useState('');
  const [experience, setExperience] = useState('');
  const [qualification, setQualification] = useState('');
  const [qualificationOther, setQualificationOther] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [currentEmployment, setCurrentEmployment] = useState('');
  const [note, setNote] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState('');
  const [justSubmittedNew, setJustSubmittedNew] = useState(false);

  const roles = [
    {
      title: 'AC Technician / HVAC Engineer',
      type: 'Full-Time / Part-Time',
      experience: '1+ Year Recommended',
      desc: 'Split व Window AC इंस्टॉलेशन, जेट वॉश सर्विसिंग, कंप्रेसर/कैपेसिटर रिपेयर और R32/R22 गैस चार्जिंग।',
    },
    {
      title: 'Certified Residential Electrician',
      type: 'Full-Time / Part-Time',
      experience: '1+ Year Recommended',
      desc: 'शॉर्ट सर्किट, मॉड्यूलर स्विचबोर्ड, MCB/DB अपग्रेड, इन्वर्टर वायरिंग, पंखा और लाइट फिटिंग।',
    },
    {
      title: 'RO, Geyser & Appliance Specialist',
      type: 'Full-Time / Part-Time',
      experience: '1+ Year Recommended',
      desc: 'RO फ़िल्टर/मेम्ब्रेन, गीज़र, वॉशिंग मशीन, फ्रिज, चिमनी, माइक्रोवेव और कबूतर जाली इंस्टॉलेशन।',
    },
  ];

  const loadOwnApplication = useCallback(async (user: FirebaseUser) => {
    if (!db) return;
    setAppLoading(true);
    setSubmitError('');
    try {
      // Strictly query ONLY this user's own ownerUid (enforced by firestore.rules)
      const q = query(
        collection(db, 'job_applications'),
        where('ownerUid', '==', user.uid)
      );
      const snap = await getDocs(q);

      if (!snap.empty) {
        // Pick the newest application if more than one somehow exists
        const docs = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<ExistingApplicationData, 'id'>) }))
          .sort(
            (a, b) =>
              new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime()
          );
        const app = docs[0];
        const statusVal: ApplicationStatus =
          app.status === 'Approved' || app.status === 'Rejected' ? app.status : 'Pending';

        setExistingAppId(app.id);
        setExistingStatus(statusVal);
        setExistingSubmittedAt(app.submittedAt || '');
        setExistingUpdatedAt(app.updatedAt || '');

        setName(app.name || user.displayName || '');
        setPhone(app.phone || '');
        const parsedArea = parseStoredAreas(
          app.area || app.location || app.preferred_locations,
          app.areas
        );
        setSelectedAreas(parsedArea.selected);
        setCustomArea(parsedArea.custom);
        setExperience(app.experience !== undefined ? String(app.experience) : '');
        const parsedQual = parseStoredQualification(app.qualification, app.qualificationOther);
        setQualification(parsedQual.qualification);
        setQualificationOther(parsedQual.qualificationOther);
        setSelectedServices(Array.isArray(app.services) ? app.services : []);
        setCurrentEmployment(app.current_employment || '');
        setNote(app.note || '');
      } else {
        setExistingAppId(null);
        setExistingStatus(null);
        setExistingSubmittedAt('');
        setExistingUpdatedAt('');
        setName(user.displayName || '');
        setPhone('');
        setSelectedAreas([]);
        setCustomArea('');
        setExperience('');
        setQualification('');
        setQualificationOther('');
        setSelectedServices([]);
        setCurrentEmployment('');
        setNote('');
      }
    } catch (err) {
      console.error('Could not load existing application:', err);
      setSubmitError('पुराना आवेदन लोड नहीं हो सका। कृपया पेज रीफ्रेश करके दोबारा प्रयास करें।');
    } finally {
      setAppLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthReady(true);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      const verifiedUser = user && !user.isAnonymous && user.emailVerified ? user : null;
      setFbUser(verifiedUser);
      setAuthReady(true);
      if (verifiedUser) {
        await loadOwnApplication(verifiedUser);
      } else {
        setExistingAppId(null);
        setExistingStatus(null);
        setFeedbackBanner('');
        setJustSubmittedNew(false);
      }
    });
    return () => unsubscribe();
  }, [loadOwnApplication]);

  const handleGoogleSignIn = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      setAuthError('Google लॉगिन अभी उपलब्ध नहीं है। कृपया कॉल या WhatsApp से जुड़ें।');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
      // onAuthStateChanged will hydrate user & load their own application
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Google लॉगिन पॉप-अप बंद हो गया। कृपया दोबारा बटन दबाएँ।');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('ब्राउज़र ने पॉप-अप ब्लॉक किया है। कृपया पॉप-अप Allow करें या नीचे कॉल/WhatsApp से जुड़ें।');
      } else {
        console.error('Careers Google login error:', err);
        setAuthError('Google से लॉगिन नहीं हो सका। कृपया दोबारा प्रयास करें या कॉल/WhatsApp से जुड़ें।');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    setFbUser(null);
    setExistingAppId(null);
    setExistingStatus(null);
    setFeedbackBanner('');
    setJustSubmittedNew(false);
    setSubmitError('');
  };

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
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
    if (!fbUser || !fbUser.email || !fbUser.emailVerified) {
      setSubmitError('आवेदन भेजने के लिए कृपया पहले वेरिफ़ाइड Google अकाउंट से लॉगिन करें।');
      return;
    }

    const cleanName = name.trim();
    const cleanPhone = normalizePhone(phone);
    const verifiedEmail = fbUser.email.trim().toLowerCase();
    const combinedAreas = [...selectedAreas];
    if (customArea.trim()) {
      combinedAreas.push(customArea.trim());
    }

    if (cleanName.length < 2) {
      setSubmitError('कृपया अपना पूरा नाम दर्ज करें।');
      return;
    }
    if (!isValidIndianPhone(cleanPhone)) {
      setSubmitError('कृपया 6, 7, 8 या 9 से शुरू होने वाला सही 10-अंकीय मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (combinedAreas.length === 0) {
      setSubmitError('कृपया कम से कम एक शहर / एरिया चुनें या लिखें।');
      return;
    }
    if (experience.trim() === '' || Number(experience) < 0 || Number(experience) > 50) {
      setSubmitError('कृपया काम का सही अनुभव (सालों में, जैसे 0, 2, 5) दर्ज करें।');
      return;
    }
    if (!qualification) {
      setSubmitError('कृपया अपनी पढ़ाई / डिग्री / योग्यता चुनें।');
      return;
    }
    if (qualification === OTHER_QUALIFICATION_OPTION && !qualificationOther.trim()) {
      setSubmitError('कृपया अपने टेक्निकल कोर्स का नाम लिखें।');
      return;
    }
    if (selectedServices.length === 0) {
      setSubmitError('कृपया कम से कम एक सर्विस पर टिक करें जो आप जानते हैं।');
      return;
    }

    if (!isFirebaseConfigured || !db) {
      setSubmitError('आवेदन सेवा अभी उपलब्ध नहीं है। कृपया थोड़ी देर बाद दोबारा प्रयास करें।');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    setFeedbackBanner('');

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
      if (existingAppId) {
        // Applicant updates ONLY mutable fields — NEVER touch status, ownerUid, or email
        await updateDoc(doc(db, 'job_applications', existingAppId), {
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
          qualificationOther:
            qualification === OTHER_QUALIFICATION_OPTION ? qualificationOther.trim() : '',
          current_employment: currentEmployment.trim(),
          note: note.trim(),
          updatedAt: now,
        });
        setExistingUpdatedAt(now);
        setJustSubmittedNew(false);
        setFeedbackBanner('आपकी जानकारी सफलतापूर्वक अपडेट हो गई है।');
      } else {
        // New application bound strictly to verified Google UID & email with status: 'Pending'
        const docRef = await addDoc(collection(db, 'job_applications'), {
          ownerUid: fbUser.uid,
          email: verifiedEmail,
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
        setExistingAppId(docRef.id);
        setExistingStatus('Pending');
        setExistingSubmittedAt(now);
        setJustSubmittedNew(true);
        setFeedbackBanner('आपका आवेदन मिल गया है, हमारी टीम जल्द ही आपको कॉल करेगी।');
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Technician application save/update failed:', err);
      setSubmitError('आवेदन सेव नहीं हो सका। कृपया इंटरनेट कनेक्शन जांचकर दोबारा प्रयास करें।');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStatusBadge = (status: ApplicationStatus) => {
    if (status === 'Approved') {
      return (
        <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 rounded-full text-xs font-black uppercase">
          <CheckCircle size={13} /> Approved (स्वीकृत)
        </span>
      );
    }
    if (status === 'Rejected') {
      return (
        <span className="inline-flex items-center gap-1.5 bg-red-100 text-red-700 border border-red-300 px-3 py-1 rounded-full text-xs font-black uppercase">
          <XCircle size={13} /> Rejected (अस्वीकृत)
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 border border-amber-300 px-3 py-1 rounded-full text-xs font-black uppercase">
        <Clock size={13} /> Pending (समीक्षा जारी)
      </span>
    );
  };

  return (
    <>
      <Helmet>
        <title>टेक्नीशियन जुड़ें | Careers &amp; Jobs | KS Electrical &amp; AC Services</title>
        <meta
          name="description"
          content="KS Electrical & AC Services की टीम से जुड़ें। Google अकाउंट से सुरक्षित लॉगिन करके टेक्नीशियन आवेदन भरें या अपने आवेदन का स्टेटस देखें।"
        />
        <link rel="canonical" href="https://www.kselectrical.in/careers" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'टेक्नीशियन जुड़ें (Join as Technician)' }]} />

      <div className="bg-gray-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 space-y-2.5">
            <span className="text-[10px] text-brand-blue bg-blue-50 border border-blue-100 px-3 py-1 rounded-full font-black uppercase tracking-wider select-none inline-block">
              We Are Hiring Technicians
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              टेक्नीशियन जुड़ें (Join as Technician)
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              गौर सिटी 1 &amp; 2, एक मूर्ति, चार मूर्ति, क्रॉसिंग रिपब्लिक और ग्रेटर नोएडा वेस्ट में हमारी टीम के साथ काम करें। आपका मोबाइल नंबर और आवेदन केवल आपको व हमारी Admin टीम को दिखता है।
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Roles & Benefits */}
            <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
              <h2 className="text-base sm:text-lg font-black text-gray-900 uppercase tracking-tight border-l-4 border-brand-blue pl-3 text-left">
                उपलब्ध काम (Active Openings)
              </h2>

              <div className="space-y-3.5">
                {roles.map((role, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-xs text-left"
                  >
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <h3 className="font-extrabold text-gray-900 text-sm flex items-center">
                        <Briefcase size={15} className="text-brand-blue mr-2 shrink-0" />
                        {role.title}
                      </h3>
                      <span className="bg-green-50 border border-green-200 text-green-700 text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                        {role.type}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-gray-500 mt-1.5">
                      <Star size={12} className="text-yellow-500 shrink-0" fill="currentColor" />
                      <span>{role.experience}</span>
                    </div>
                    <p className="text-gray-600 text-xs mt-2.5 leading-relaxed">{role.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-brand-blue-dark text-white rounded-2xl p-6 text-left shadow-sm">
                <h3 className="font-black text-sm uppercase tracking-wider text-blue-300">
                  हमारे साथ क्यों जुड़ें?
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs font-semibold text-gray-200">
                  <li className="flex items-start">
                    <CheckCircle size={14} className="text-green-400 mr-2 mt-0.5 shrink-0" />
                    <span>काम पूरा होते ही समय पर सीधा भुगतान।</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={14} className="text-green-400 mr-2 mt-0.5 shrink-0" />
                    <span>अपनी सुविधा के अनुसार Full-time या Part-time समय चुनें।</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={14} className="text-green-400 mr-2 mt-0.5 shrink-0" />
                    <span>गौर सिटी, नोएडा एक्सटेंशन और ग़ाज़ियाबाद में नियमित बुकिंग्स।</span>
                  </li>
                  <li className="flex items-start">
                    <ShieldCheck size={14} className="text-blue-300 mr-2 mt-0.5 shrink-0" />
                    <span>कोई भी दूसरा टेक्नीशियन आपका आवेदन या मोबाइल नंबर नहीं देख सकता।</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Google Login Gate OR Protected Registration / Edit Form */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-md text-left">
                {!authReady ? (
                  <div className="py-16 text-center space-y-3">
                    <Loader size={28} className="animate-spin text-brand-blue mx-auto" />
                    <p className="text-xs font-bold text-slate-500">सुरक्षित सेशन जांचा जा रहा है...</p>
                  </div>
                ) : !fbUser ? (
                  /* ── Clean Google Sign-In Gate Card (NO auto popup) ── */
                  <div className="py-6 sm:py-10 text-center space-y-6 max-w-md mx-auto">
                    <div className="w-14 h-14 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mx-auto border border-blue-100 shadow-xs">
                      <ShieldCheck size={28} />
                    </div>

                    <div className="space-y-2">
                      <h2 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                        आवेदन भरने या अपने पुराने आवेदन का स्टेटस देखने के लिए पहले अपने Google अकाउंट से लॉगिन करें।
                      </h2>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        बिना पासवर्ड और ₹0 OTP के सुरक्षित लॉगिन। आपका डेटा केवल आपको और हमारी एडमिन टीम को दिखेगा।
                      </p>
                    </div>

                    {authError && (
                      <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 text-xs text-red-600 font-bold text-left">
                        <AlertCircle size={15} className="shrink-0 mt-0.5" />
                        <span>{authError}</span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      disabled={authLoading}
                      className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-50 border-2 border-slate-300 hover:border-brand-blue text-slate-900 rounded-2xl py-4 px-5 text-sm font-black shadow-sm hover:shadow transition-all cursor-pointer active:scale-98 disabled:opacity-60"
                    >
                      {authLoading ? (
                        <>
                          <Loader size={18} className="animate-spin text-brand-blue" />
                          <span>Google से जुड़ रहे हैं...</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="#EA4335"
                              d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.47 15.01 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.86 3C6.31 7.55 8.94 5.04 12 5.04z"
                            />
                            <path
                              fill="#4285F4"
                              d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.43 3.58l3.77 2.92c2.2-2.03 3.69-5.01 3.69-8.65z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.36 14.5c-.24-.72-.38-1.49-.38-2.3s.14-1.58.38-2.3L1.5 6.9C.54 8.82 0 10.96 0 13.2s.54 4.38 1.5 6.3l3.86-3z"
                            />
                            <path
                              fill="#34A853"
                              d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.77-2.92c-1.11.75-2.53 1.19-4.19 1.19-3.06 0-5.69-2.51-6.64-5.46L1.5 15.9C3.4 19.75 7.35 23 12 23z"
                            />
                          </svg>
                          <span>Continue with Google</span>
                        </>
                      )}
                    </button>

                    {/* Fallback Call / WhatsApp Option */}
                    <div className="pt-4 border-t border-slate-100 space-y-2.5">
                      <p className="text-[11px] font-bold text-slate-500">
                        कॉल या WhatsApp से जुड़ें
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <a
                          href={`tel:+91${helplinePhone}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                        >
                          <Phone size={13} />
                          <span>कॉल: +91 {helplinePhone}</span>
                        </a>
                        <a
                          href={whatsappApplyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold transition-colors"
                        >
                          <MessageSquare size={13} />
                          <span>WhatsApp से जुड़ें</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ) : appLoading ? (
                  <div className="py-16 text-center space-y-3">
                    <Loader size={28} className="animate-spin text-brand-blue mx-auto" />
                    <p className="text-xs font-bold text-slate-500">आपका आवेदन स्टेटस लोड हो रहा है...</p>
                  </div>
                ) : (
                  /* ── Authenticated Registration / Status & Self-Update Form ── */
                  <div className="space-y-5">
                    {/* Verified Google Account Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-brand-blue text-white font-black text-sm flex items-center justify-center shrink-0 uppercase">
                          {(fbUser.displayName || fbUser.email || 'T').charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-black text-slate-900 truncate">
                            {fbUser.displayName || 'Verified User'}
                          </p>
                          <p className="text-[11px] text-slate-500 font-semibold truncate">
                            {fbUser.email}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 hover:text-red-700 hover:underline cursor-pointer shrink-0"
                      >
                        <LogOut size={12} />
                        <span>Log Out</span>
                      </button>
                    </div>

                    {/* Existing Application Status Card */}
                    {existingAppId && existingStatus && (
                      <div
                        className={`rounded-2xl border p-4 space-y-2 ${
                          existingStatus === 'Approved'
                            ? 'bg-emerald-50 border-emerald-200'
                            : existingStatus === 'Rejected'
                            ? 'bg-red-50 border-red-200'
                            : 'bg-amber-50 border-amber-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                            आपके आवेदन का स्टेटस:
                          </span>
                          {renderStatusBadge(existingStatus)}
                        </div>
                        <p className="text-[11px] font-semibold text-slate-600 leading-relaxed">
                          {existingStatus === 'Approved'
                            ? 'बधाई हो! आपका आवेदन स्वीकृत (Approved) हो चुका है। नीचे आप अपनी जानकारी अपडेट रख सकते हैं।'
                            : existingStatus === 'Rejected'
                            ? 'आपका पिछला आवेदन अभी स्वीकार नहीं हुआ है। आप अपनी जानकारी अपडेट करके पुनः समीक्षा के लिए रख सकते हैं।'
                            : 'आपका आवेदन हमारी एडमिन टीम की समीक्षा में है। आप नीचे कभी भी अपनी जानकारी अपडेट कर सकते हैं।'}
                        </p>
                        {(existingSubmittedAt || existingUpdatedAt) && (
                          <p className="text-[10px] font-bold text-slate-500">
                            {existingSubmittedAt &&
                              `आवेदन तारीख: ${new Date(existingSubmittedAt).toLocaleDateString('en-IN')}`}
                            {existingUpdatedAt &&
                              ` • अंतिम अपडेट: ${new Date(existingUpdatedAt).toLocaleDateString('en-IN')}`}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Success Banner */}
                    {feedbackBanner && (
                      <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-300 rounded-2xl px-4 py-3.5 text-emerald-900">
                        <CheckCircle size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <p className="text-sm font-black leading-snug">{feedbackBanner}</p>
                          {justSubmittedNew && (
                            <p className="text-[11px] font-medium text-emerald-700">
                              आप इस पेज पर कभी भी लॉगिन करके अपना स्टेटस देख और जानकारी अपडेट कर सकते हैं।
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="pb-2 border-b border-slate-100">
                      <h2 className="text-lg font-black text-gray-900 tracking-tight">
                        {existingAppId
                          ? 'अपनी आवेदन जानकारी देखें / अपडेट करें'
                          : 'टेक्नीशियन रजिस्ट्रेशन फॉर्म'}
                      </h2>
                      <p className="text-gray-500 text-xs mt-1">
                        नाम और वेरिफ़ाइड Google ईमेल अपने आप भर गए हैं। बाकी सही जानकारी भरें।
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name & Mobile */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="tech-name"
                            className="block text-[10px] font-black text-gray-600 uppercase tracking-wider mb-1.5"
                          >
                            पूरा नाम (Full Name) *
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                              <User size={14} />
                            </span>
                            <input
                              id="tech-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                if (submitError) setSubmitError('');
                              }}
                              className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                              placeholder="जैसे: राजेश कुमार"
                              autoComplete="name"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="tech-phone"
                            className="block text-[10px] font-black text-gray-600 uppercase tracking-wider mb-1.5"
                          >
                            मोबाइल नंबर (10 अंक) *
                          </label>
                          <div className="flex border border-gray-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-brand-blue bg-white">
                            <span className="bg-slate-50 border-r border-gray-200 px-3 flex items-center text-xs font-bold text-gray-500">
                              <Phone size={12} className="mr-1" /> +91
                            </span>
                            <input
                              id="tech-phone"
                              type="tel"
                              required
                              inputMode="numeric"
                              pattern="[6-9][0-9]{9}"
                              maxLength={10}
                              value={phone}
                              onChange={(e) => {
                                setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                                if (submitError) setSubmitError('');
                              }}
                              className="w-full px-3 py-2.5 text-xs font-bold focus:outline-none"
                              placeholder="6–9 से शुरू होने वाला नंबर"
                              autoComplete="tel"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Read-only Verified Google Email */}
                      <div>
                        <label
                          htmlFor="tech-email"
                          className="block text-[10px] font-black text-gray-600 uppercase tracking-wider mb-1.5"
                        >
                          Google ईमेल (वेरिफ़ाइड — बदला नहीं जा सकता)
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                            <Mail size={14} />
                          </span>
                          <input
                            id="tech-email"
                            type="email"
                            readOnly
                            value={fbUser.email || ''}
                            className="w-full pl-9 pr-3 py-2.5 border border-gray-200 bg-slate-100 text-slate-600 rounded-xl text-xs font-semibold cursor-not-allowed focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Experience & Qualification */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="tech-experience"
                            className="block text-[10px] font-black text-gray-600 uppercase tracking-wider mb-1.5"
                          >
                            काम का अनुभव (सालों में) *
                          </label>
                          <input
                            id="tech-experience"
                            type="number"
                            required
                            min="0"
                            max="50"
                            step="1"
                            value={experience}
                            onChange={(e) => {
                              setExperience(e.target.value);
                              if (submitError) setSubmitError('');
                            }}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                            placeholder="जैसे: 3"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="tech-qualification"
                            className="block text-[10px] font-black text-gray-600 uppercase tracking-wider mb-1.5"
                          >
                            पढ़ाई / डिग्री / योग्यता *
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                              <GraduationCap size={14} />
                            </span>
                            <select
                              id="tech-qualification"
                              required
                              value={qualification}
                              onChange={(e) => {
                                setQualification(e.target.value);
                                if (submitError) setSubmitError('');
                              }}
                              className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                            >
                              <option value="" disabled>
                                योग्यता चुनें...
                              </option>
                              {QUALIFICATION_OPTIONS.map((q) => (
                                <option key={q} value={q}>
                                  {q}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      {qualification === OTHER_QUALIFICATION_OPTION && (
                        <div>
                          <label
                            htmlFor="tech-qual-other"
                            className="block text-[10px] font-black text-gray-600 uppercase tracking-wider mb-1.5"
                          >
                            अपने टेक्निकल कोर्स का नाम लिखें *
                          </label>
                          <input
                            id="tech-qual-other"
                            type="text"
                            required
                            value={qualificationOther}
                            onChange={(e) => {
                              setQualificationOther(e.target.value);
                              if (submitError) setSubmitError('');
                            }}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                            placeholder="जैसे: HVAC सर्टिफिकेट कोर्स / इलेक्ट्रिकल ट्रेनिंग"
                          />
                        </div>
                      )}

                      {/* Areas Checklist */}
                      <div className="space-y-2">
                        <label className="flex items-center gap-1.5 text-[10px] font-black text-gray-600 uppercase tracking-wider">
                          <MapPin size={13} className="text-brand-blue" />
                          <span>शहर / काम करने का एरिया चुनें (एक या अधिक) *</span>
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {SERVICE_AREA_OPTIONS.map((area) => {
                            const checked = selectedAreas.includes(area);
                            return (
                              <label
                                key={area}
                                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                                  checked
                                    ? 'bg-blue-50 border-brand-blue text-brand-blue-dark'
                                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleArea(area)}
                                  className="accent-brand-blue w-4 h-4 shrink-0"
                                />
                                <span className="leading-tight">{area}</span>
                              </label>
                            );
                          })}
                        </div>
                        <input
                          type="text"
                          value={customArea}
                          onChange={(e) => {
                            setCustomArea(e.target.value);
                            if (submitError) setSubmitError('');
                          }}
                          className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue mt-1.5"
                          placeholder="कोई अन्य शहर / कॉलोनी / सेक्टर लिखें (वैकल्पिक)"
                        />
                      </div>

                      {/* All 14 Services Checklist */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <label className="flex items-center gap-1.5 text-[10px] font-black text-gray-600 uppercase tracking-wider">
                            <Wrench size={13} className="text-brand-orange" />
                            <span>आप कौन-कौन सी सर्विसेज जानते हैं? (टिक करें) *</span>
                          </label>
                          <span className="text-[10px] font-black text-brand-blue">
                            {selectedServices.length} / {TECHNICIAN_SERVICES_CHECKLIST.length}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {TECHNICIAN_SERVICES_CHECKLIST.map((svc) => {
                            const checked = selectedServices.includes(svc.label);
                            return (
                              <label
                                key={svc.id}
                                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                                  checked
                                    ? 'bg-orange-50 border-brand-orange text-slate-900 shadow-xs'
                                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleService(svc.label)}
                                  className="accent-orange-500 w-4 h-4 shrink-0"
                                />
                                <span className="leading-snug">{svc.label}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* Optional Employment & Note */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="tech-employment"
                            className="block text-[10px] font-black text-gray-600 uppercase tracking-wider mb-1.5"
                          >
                            अभी कहाँ काम करते हैं? (वैकल्पिक)
                          </label>
                          <input
                            id="tech-employment"
                            type="text"
                            value={currentEmployment}
                            onChange={(e) => setCurrentEmployment(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                            placeholder="जैसे: Self-employed / दुकान का नाम"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="tech-note"
                            className="block text-[10px] font-black text-gray-600 uppercase tracking-wider mb-1.5"
                          >
                            अतिरिक्त नोट (वैकल्पिक)
                          </label>
                          <input
                            id="tech-note"
                            type="text"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                            placeholder="अपने काम या उपलब्धता के बारे में लिखें"
                          />
                        </div>
                      </div>

                      {submitError && (
                        <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 text-xs text-red-600 font-bold">
                          <AlertCircle size={15} className="shrink-0 mt-0.5" />
                          <span>{submitError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-brand-orange hover:bg-brand-orange-dark disabled:opacity-60 text-white text-xs sm:text-sm font-black uppercase py-3.5 rounded-xl shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader size={16} className="animate-spin" />
                            <span>{existingAppId ? 'अपडेट हो रहा है...' : 'आवेदन सबमिट हो रहा है...'}</span>
                          </>
                        ) : existingAppId ? (
                          <>
                            <Save size={16} />
                            <span>जानकारी अपडेट करें (Update Application)</span>
                          </>
                        ) : (
                          <span>आवेदन सबमिट करें (Submit Application)</span>
                        )}
                      </button>

                      <p className="text-[10px] text-slate-400 font-semibold text-center flex items-center justify-center gap-1.5">
                        <ShieldCheck size={12} className="text-emerald-600 shrink-0" />
                        <span>आप केवल अपना आवेदन देख व अपडेट कर सकते हैं — स्टेटस केवल Admin बदल सकता है।</span>
                      </p>
                    </form>
                  </div>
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
