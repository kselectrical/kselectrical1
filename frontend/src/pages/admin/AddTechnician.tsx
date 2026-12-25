import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Wrench,
  CheckCircle,
  AlertCircle,
  Loader,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured, isValidIndianPhone, normalizePhone } from '../../firebase';
import {
  SERVICE_AREA_OPTIONS,
  QUALIFICATION_OPTIONS,
  OTHER_QUALIFICATION_OPTION,
  TECHNICIAN_SERVICES_CHECKLIST,
  parseStoredAreas,
  parseStoredQualification,
  getTechnicianAreas,
} from '../../technicianConstants';
import { SearchableAreaPicker } from '../../components/SearchableAreaPicker';

interface StoredTechnician {
  name?: string;
  phone?: string;
  email?: string;
  specialization?: string;
  services?: string[];
  area?: string;
  areas?: string[];
  experience?: string;
  qualification?: string;
  qualificationOther?: string;
  current_employment?: string;
  note?: string;
  status?: 'Active' | 'On Service' | 'Inactive';
  approvedAt?: string;
  applicationId?: string;
}

export const AddTechnician: React.FC = () => {
  const navigate = useNavigate();
  const { techId } = useParams<{ techId?: string }>();
  const isEditMode = Boolean(techId);
  const decodedTechId = techId ? decodeURIComponent(techId) : '';

  const [loadingExisting, setLoadingExisting] = useState(isEditMode);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'Active' | 'On Service' | 'Inactive'>('Active');
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [customAreas, setCustomAreas] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [qualification, setQualification] = useState('');
  const [qualificationOther, setQualificationOther] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [currentEmployment, setCurrentEmployment] = useState('');
  const [note, setNote] = useState('');
  const [existingMeta, setExistingMeta] = useState<{ approvedAt?: string; applicationId?: string }>({});

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const topErrorRef = useRef<HTMLDivElement>(null);

  const showError = (message: string) => {
    setError(message);
    requestAnimationFrame(() => {
      topErrorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const formatSaveError = (err: unknown): string => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code || '')
        : '';
    const message =
      err instanceof Error ? err.message : typeof err === 'string' ? err : 'Unknown error';
    if (code === 'permission-denied') {
      return `Firestore अनुमति नहीं मिली (permission-denied): कृपया सही Admin Google ईमेल से लॉगिन जाँचें। [${message}]`;
    }
    if (code) {
      return `टेक्नीशियन सेव नहीं हो सका (${code}): ${message}`;
    }
    return `टेक्नीशियन सेव नहीं हो सका: ${message}`;
  };

  useEffect(() => {
    if (!isEditMode || !decodedTechId || !db) {
      setLoadingExisting(false);
      return;
    }

    let active = true;
    const loadTech = async () => {
      try {
        const snap = await getDoc(doc(db!, 'technicians', decodedTechId));
        if (!active) return;
        if (!snap.exists()) {
          setError('यह टेक्नीशियन रिकॉर्ड डेटाबेस में नहीं मिला।');
          setLoadingExisting(false);
          return;
        }
        const data = snap.data() as StoredTechnician;
        setName(data.name || '');
        setPhone(normalizePhone(data.phone || ''));
        setEmail(data.email || (decodedTechId.includes('@') ? decodedTechId : ''));
        setStatus(data.status || 'Active');
        const parsedArea = parseStoredAreas(data.area, data.areas);
        setSelectedAreas(parsedArea.selected);
        setCustomAreas(parsedArea.customAreas);
        setExperience(data.experience !== undefined ? String(data.experience) : '');
        const parsedQual = parseStoredQualification(data.qualification, data.qualificationOther);
        setQualification(parsedQual.qualification);
        setQualificationOther(parsedQual.qualificationOther);
        setSelectedServices(Array.isArray(data.services) ? data.services : []);
        setCurrentEmployment(data.current_employment || '');
        setNote(data.note || '');
        setExistingMeta({
          approvedAt: data.approvedAt,
          applicationId: data.applicationId,
        });
      } catch (err) {
        console.error('Failed to load technician:', err);
        const detail = err instanceof Error ? err.message : String(err);
        showError(`टेक्नीशियन की जानकारी लोड नहीं हो सकी: ${detail}`);
      } finally {
        if (active) setLoadingExisting(false);
      }
    };
    loadTech();
    return () => {
      active = false;
    };
  }, [isEditMode, decodedTechId]);

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
    if (error) setError('');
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
    if (error) setError('');
  };

  const handleRemoveCustomArea = (area: string) => {
    setCustomAreas((prev) => prev.filter((item) => item !== area));
    if (error) setError('');
  };

  const toggleService = (serviceLabel: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceLabel)
        ? prev.filter((item) => item !== serviceLabel)
        : [...prev, serviceLabel]
    );
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = normalizePhone(phone);
    const cleanEmail = email.trim().toLowerCase();
    const combinedAreas = getTechnicianAreas(undefined, [...selectedAreas, ...customAreas]);
    const expTrimmed = experience.trim();
    const expNum = Number(expTrimmed);

    if (cleanName.length < 2) {
      showError('कृपया टेक्नीशियन का पूरा नाम दर्ज करें।');
      return;
    }
    if (!isValidIndianPhone(cleanPhone)) {
      showError('कृपया 6, 7, 8 या 9 से शुरू होने वाला सही 10-अंकीय मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      showError('कृपया सही Google ईमेल दर्ज करें या इसे खाली छोड़ दें।');
      return;
    }
    if (combinedAreas.length === 0) {
      showError('कृपया कम से कम एक शहर / एरिया चुनें या सर्च करके जोड़ें।');
      return;
    }
    if (expTrimmed === '' || !Number.isFinite(expNum) || expNum < 0 || expNum > 50) {
      showError('कृपया काम का सही अनुभव (0 से 50 सालों के बीच संख्या) दर्ज करें।');
      return;
    }
    if (!qualification) {
      showError('कृपया पढ़ाई / डिग्री / योग्यता चुनें।');
      return;
    }
    if (qualification === OTHER_QUALIFICATION_OPTION && !qualificationOther.trim()) {
      showError('कृपया टेक्निकल कोर्स का नाम लिखें।');
      return;
    }
    if (selectedServices.length === 0) {
      showError('कृपया कम से कम एक सर्विस चुनें।');
      return;
    }

    if (!isFirebaseConfigured || !db) {
      showError('Firestore डेटाबेस उपलब्ध नहीं है।');
      return;
    }

    setSaving(true);
    setError('');
    setSuccess('');

    // Doc ID rule: email if provided (enables Google Sign-In O(1) lookup), else 10-digit phone
    const targetDocId = cleanEmail ? cleanEmail : cleanPhone;
    const finalQualification =
      qualification === OTHER_QUALIFICATION_OPTION && qualificationOther.trim()
        ? `${qualification} — ${qualificationOther.trim()}`
        : qualification;
    const areaString = combinedAreas.join(', ');
    const specializationSummary =
      selectedServices.slice(0, 3).join(', ') +
      (selectedServices.length > 3 ? ` +${selectedServices.length - 3}` : '');
    const now = new Date().toISOString();

    const payload: Record<string, unknown> = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      specialization: specializationSummary,
      services: selectedServices,
      area: areaString,
      areas: combinedAreas,
      experience: String(expNum),
      qualification: finalQualification,
      qualificationOther:
        qualification === OTHER_QUALIFICATION_OPTION ? qualificationOther.trim() : '',
      current_employment: currentEmployment.trim(),
      note: note.trim(),
      status,
      updatedAt: now,
      approvedAt: existingMeta.approvedAt || now,
      ...(existingMeta.applicationId ? { applicationId: existingMeta.applicationId } : {}),
    };

    try {
      // Prevent accidental silent overwrite of another existing technician document
      if (!isEditMode || targetDocId !== decodedTechId) {
        const collision = await getDoc(doc(db, 'technicians', targetDocId));
        if (collision.exists()) {
          showError(
            `इस ${cleanEmail ? 'ईमेल' : 'मोबाइल नंबर'} (${targetDocId}) से पहले से एक टेक्नीशियन मौजूद है। कृपया उसे Edit करें।`
          );
          setSaving(false);
          return;
        }
      }

      // Always save the new/updated document FIRST before deleting any old migrated doc ID
      await setDoc(doc(db, 'technicians', targetDocId), payload, { merge: true });

      // If Admin added/changed email or phone so doc ID migrated, remove old doc only after save succeeds
      if (isEditMode && decodedTechId && decodedTechId !== targetDocId) {
        try {
          await deleteDoc(doc(db, 'technicians', decodedTechId));
        } catch (delErr) {
          console.error('New doc saved, failed to delete old technician doc:', delErr);
          const delMsg = delErr instanceof Error ? delErr.message : String(delErr);
          showError(
            `नया रिकॉर्ड (${targetDocId}) सेव हो गया है, लेकिन पुराना रिकॉर्ड (${decodedTechId}) हटाया नहीं जा सका: ${delMsg}`
          );
          setSaving(false);
          return;
        }
      }

      setSuccess(
        isEditMode
          ? `${cleanName} की जानकारी अपडेट हो गई है।`
          : `${cleanName} मुख्य टेक्नीशियन लिस्ट में सक्रिय (Approved) रूप से जुड़ गए हैं।`
      );
      setTimeout(() => {
        navigate('/admin/technicians', { state: { tab: 'active' } });
      }, 900);
    } catch (err) {
      console.error('Failed to save technician:', err);
      showError(formatSaveError(err));
    } finally {
      setSaving(false);
    }
  };

  if (loadingExisting) {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-16 text-center space-y-3 shadow-xs">
        <Loader size={28} className="animate-spin text-blue-600 mx-auto" />
        <p className="text-xs font-bold text-slate-500">टेक्नीशियन रिकॉर्ड लोड हो रहा है...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans text-left pb-12">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-3xl p-5 shadow-xs">
        <div className="space-y-1">
          <Link
            to="/admin/technicians"
            state={{ tab: 'active' }}
            className="inline-flex items-center gap-1.5 text-[11px] font-black text-blue-600 hover:underline"
          >
            <ArrowLeft size={13} />
            <span>वापस Technicians लिस्ट पर जाएँ</span>
          </Link>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            {isEditMode ? 'टेक्नीशियन एडिट करें (Edit Technician)' : 'नया टेक्नीशियन जोड़ें (Add Technician)'}
          </h1>
          <p className="text-xs text-slate-500 font-semibold">
            यहाँ से जोड़ा गया टेक्नीशियन सीधे मुख्य <code className="bg-slate-100 px-1 rounded">technicians</code> कलेक्शन में सक्रिय (Approved) रूप से सेव होता है।
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[10px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full uppercase">
          <ShieldCheck size={13} /> Admin Only
        </span>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6"
      >
        {/* Top Error Banner (auto-scrolled into view) */}
        <div ref={topErrorRef}>
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-xs font-bold text-red-700"
            >
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Name & Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="admin-tech-name"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              पूरा नाम (Full Name) *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <User size={14} />
              </span>
              <input
                id="admin-tech-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="जैसे: रमेश कुमार"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-tech-phone"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              मोबाइल नंबर (10 अंक) *
            </label>
            <div className="flex border border-slate-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 bg-white">
              <span className="bg-slate-50 border-r border-slate-200 px-3 flex items-center text-xs font-bold text-slate-500">
                <Phone size={12} className="mr-1" /> +91
              </span>
              <input
                id="admin-tech-phone"
                type="tel"
                required
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                  if (error) setError('');
                }}
                className="w-full px-3 py-2.5 text-xs font-bold focus:outline-none"
                placeholder="6–9 से शुरू होने वाला नंबर"
              />
            </div>
          </div>
        </div>

        {/* Optional Google Email & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="admin-tech-email"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              Google ईमेल (वैकल्पिक / Optional)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <Mail size={14} />
              </span>
              <input
                id="admin-tech-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="उदा. tech@gmail.com (बाद में भी जोड़ सकते हैं)"
              />
            </div>
            <p className="text-[10px] text-slate-400 font-semibold mt-1">
              ईमेल देने पर रिकॉर्ड <code className="bg-slate-100 px-1 rounded">technicians/{'{email}'}</code> पर सेव होगा ताकि वह पोर्टल में लॉगिन कर सके; खाली रखने पर <code className="bg-slate-100 px-1 rounded">technicians/{'{phone}'}</code> पर सेव होगा।
            </p>
          </div>

          <div>
            <label
              htmlFor="admin-tech-status"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              स्थिति (Status)
            </label>
            <select
              id="admin-tech-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as 'Active' | 'On Service' | 'Inactive')}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Active">Active (Approved / सक्रिय)</option>
              <option value="On Service">On Service (कार्य पर)</option>
              <option value="Inactive">Inactive (निष्क्रिय)</option>
            </select>
          </div>
        </div>

        {/* Experience & Qualification */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="admin-tech-experience"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              काम का अनुभव (सालों में) *
            </label>
            <input
              id="admin-tech-experience"
              type="number"
              required
              min="0"
              max="50"
              step="1"
              value={experience}
              onChange={(e) => {
                setExperience(e.target.value);
                if (error) setError('');
              }}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="जैसे: 4"
            />
          </div>

          <div>
            <label
              htmlFor="admin-tech-qualification"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              पढ़ाई / डिग्री / योग्यता *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <GraduationCap size={14} />
              </span>
              <select
                id="admin-tech-qualification"
                required
                value={qualification}
                onChange={(e) => {
                  setQualification(e.target.value);
                  if (error) setError('');
                }}
                className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              htmlFor="admin-tech-qual-other"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              टेक्निकल कोर्स का नाम *
            </label>
            <input
              id="admin-tech-qual-other"
              type="text"
              required
              value={qualificationOther}
              onChange={(e) => {
                setQualificationOther(e.target.value);
                if (error) setError('');
              }}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="जैसे: HVAC सर्टिफिकेट कोर्स"
            />
          </div>
        )}

        {/* City / Area Checklist */}
        <div className="space-y-2">
          <label className="flex items-center gap-1.5 text-[10px] font-black text-slate-600 uppercase tracking-wider">
            <MapPin size={13} className="text-blue-600" />
            <span>शहर / काम करने का एरिया चुनें *</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {SERVICE_AREA_OPTIONS.map((area) => {
              const checked = selectedAreas.includes(area);
              return (
                <label
                  key={area}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                    checked
                      ? 'bg-blue-50 border-blue-600 text-blue-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleArea(area)}
                    className="accent-blue-600 w-4 h-4 shrink-0"
                  />
                  <span className="leading-tight">{area}</span>
                </label>
              );
            })}
          </div>
          <SearchableAreaPicker
            selectedAreas={selectedAreas}
            customAreas={customAreas}
            onAddArea={handleAddArea}
            onRemoveCustomArea={handleRemoveCustomArea}
            inputId="admin-tech-area-search"
          />
        </div>

        {/* All 14 Services Checklist */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-[10px] font-black text-slate-600 uppercase tracking-wider">
              <Wrench size={13} className="text-orange-500" />
              <span>सभी 14 सर्विसेज की लिस्ट (टिक करें) *</span>
            </label>
            <span className="text-[10px] font-black text-blue-600">
              {selectedServices.length} / {TECHNICIAN_SERVICES_CHECKLIST.length} चुनी गईं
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
                      ? 'bg-orange-50 border-orange-500 text-slate-900 shadow-2xs'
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

        {/* Current Employment & Additional Note */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="admin-tech-employment"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              वर्तमान रोज़गार / दुकान (वैकल्पिक)
            </label>
            <input
              id="admin-tech-employment"
              type="text"
              value={currentEmployment}
              onChange={(e) => setCurrentEmployment(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="उदा. Self-employed / वर्कशॉप"
            />
          </div>

          <div>
            <label
              htmlFor="admin-tech-note"
              className="block text-[10px] font-black text-slate-600 uppercase tracking-wider mb-1.5"
            >
              अतिरिक्त नोट (वैकल्पिक)
            </label>
            <input
              id="admin-tech-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="ID वेरिफिकेशन, उपलब्ध समय या विशेष जानकारी"
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-xs font-bold text-red-700"
          >
            <AlertCircle size={15} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-xs font-bold text-emerald-800">
            <CheckCircle size={15} className="shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-100">
          <Link
            to="/admin/technicians"
            state={{ tab: 'active' }}
            className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black uppercase tracking-wider transition-colors"
          >
            रद्द करें (Cancel)
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-black uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
          >
            {saving ? (
              <>
                <Loader size={14} className="animate-spin" />
                <span>सेव हो रहा है...</span>
              </>
            ) : (
              <>
                <Save size={14} />
                <span>{isEditMode ? 'बदलाव सेव करें (Update)' : 'टेक्नीशियन सेव करें (Save)'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTechnician;
