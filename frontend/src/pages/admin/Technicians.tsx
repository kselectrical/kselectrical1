import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  Phone,
  Wrench,
  MessageSquare,
  GraduationCap,
  Briefcase,
  MapPin,
  UserCheck,
  UserX,
  Loader,
  Search,
  X,
} from 'lucide-react';
import {
  collection,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db, auth, normalizePhone } from '../../firebase';
import { getTechnicianAreas } from '../../technicianConstants';

interface Technician {
  id: string;
  name: string;
  phone: string;
  email?: string;
  specialization: string;
  services?: string[];
  area?: string;
  areas?: string[];
  experience?: string;
  qualification?: string;
  status: 'Active' | 'On Service' | 'Inactive';
  approvedAt?: string;
  applicationId?: string;
}

interface JobApplication {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role?: string;
  services?: string[];
  location?: string;
  area?: string;
  areas?: string[];
  preferred_locations?: string;
  experience?: string;
  qualification?: string;
  current_employment?: string;
  note?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt?: string;
}

export const Technicians: React.FC = () => {
  const location = useLocation();
  const initialTab = (location.state as { tab?: string } | null)?.tab;
  const [activeTab, setActiveTab] = useState<'active' | 'applications'>(
    initialTab === 'applications' ? 'applications' : 'active'
  );

  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [techSearch, setTechSearch] = useState('');
  const [appFilter, setAppFilter] = useState<'all' | 'Pending' | 'Approved' | 'Rejected'>('all');
  const [loading, setLoading] = useState(Boolean(db));
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [prevLocationState, setPrevLocationState] = useState(location.state);
  if (prevLocationState !== location.state) {
    setPrevLocationState(location.state);
    const requestedTab = (location.state as { tab?: string } | null)?.tab;
    if (requestedTab === 'active' || requestedTab === 'applications') {
      setActiveTab(requestedTab);
    }
  }

  useEffect(() => {
    if (!db) return;
    let active = true;

    Promise.all([
      getDocs(collection(db, 'technicians')),
      getDocs(collection(db, 'job_applications')),
    ])
      .then(([techSnap, appSnap]) => {
        if (!active) return;

        const techList: Technician[] = techSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name || ''),
            phone: String(data.phone || ''),
            email: data.email ? String(data.email) : undefined,
            specialization: String(data.specialization || 'General Service'),
            services: Array.isArray(data.services) ? data.services.map(String) : undefined,
            area: data.area ? String(data.area) : undefined,
            areas: Array.isArray(data.areas) ? data.areas.map(String) : undefined,
            experience: data.experience !== undefined ? String(data.experience) : undefined,
            qualification: data.qualification ? String(data.qualification) : undefined,
            status:
              data.status === 'On Service' || data.status === 'Inactive'
                ? data.status
                : 'Active',
            approvedAt: data.approvedAt ? String(data.approvedAt) : undefined,
            applicationId: data.applicationId ? String(data.applicationId) : undefined,
          };
        });

        const appList: JobApplication[] = appSnap.docs
          .map((d) => {
            const data = d.data();
            const status: 'Pending' | 'Approved' | 'Rejected' =
              data.status === 'Approved' || data.status === 'Rejected'
                ? data.status
                : 'Pending';
            return {
              id: d.id,
              name: String(data.name || ''),
              phone: String(data.phone || ''),
              email: data.email ? String(data.email) : undefined,
              role: data.role ? String(data.role) : undefined,
              services: Array.isArray(data.services) ? data.services.map(String) : undefined,
              location: data.location ? String(data.location) : undefined,
              area: data.area ? String(data.area) : undefined,
              areas: Array.isArray(data.areas) ? data.areas.map(String) : undefined,
              preferred_locations: data.preferred_locations ? String(data.preferred_locations) : undefined,
              experience: data.experience !== undefined ? String(data.experience) : '',
              qualification: data.qualification ? String(data.qualification) : '',
              current_employment: data.current_employment ? String(data.current_employment) : '',
              note: data.note ? String(data.note) : '',
              status,
              submittedAt: data.submittedAt ? String(data.submittedAt) : '',
            };
          })
          .sort(
            (a, b) =>
              new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime()
          );

        setTechnicians(techList);
        setApplications(appList);
      })
      .catch((err) => {
        if (!active) return;
        console.error('Failed to load technicians/applications from Firestore:', err);
        setFeedback({
          type: 'error',
          text: 'Could not load technician records from Firestore. Please refresh and try again.',
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleDeleteTechnician = async (tech: Technician) => {
    if (!db || busyId) return;
    const confirmed = window.confirm(
      `Permanently delete technician "${tech.name || tech.id}" from Firestore? This cannot be undone.`
    );
    if (!confirmed) return;

    setBusyId(tech.id);
    setFeedback(null);
    try {
      await deleteDoc(doc(db, 'technicians', tech.id));
      setTechnicians((prev) => prev.filter((item) => item.id !== tech.id));
      setFeedback({
        type: 'success',
        text: `Technician "${tech.name || tech.id}" has been permanently deleted from Firestore.`,
      });
    } catch (err) {
      console.error('Failed to delete technician:', err);
      setFeedback({
        type: 'error',
        text: 'Could not delete technician from Firestore. Please try again.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteApplication = async (app: JobApplication) => {
    if (!db || busyId) return;
    const confirmed = window.confirm(
      `Permanently delete application from "${app.name || app.id}" from Firestore? This cannot be undone.`
    );
    if (!confirmed) return;

    setBusyId(app.id);
    setFeedback(null);
    try {
      await deleteDoc(doc(db, 'job_applications', app.id));
      setApplications((prev) => prev.filter((item) => item.id !== app.id));
      setFeedback({
        type: 'success',
        text: `Application from "${app.name || app.id}" has been permanently deleted from Firestore.`,
      });
    } catch (err) {
      console.error('Failed to delete application:', err);
      setFeedback({
        type: 'error',
        text: 'Could not delete application from Firestore. Please try again.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleApproveApplication = async (app: JobApplication) => {
    if (!db || busyId) return;
    setBusyId(app.id);
    setFeedback(null);

    const cleanPhone = normalizePhone(app.phone);
    const cleanEmail = (app.email || '').trim().toLowerCase();
    const techDocId = cleanEmail && cleanEmail.includes('@') ? cleanEmail : cleanPhone || app.id;
    const servicesList =
      app.services && app.services.length > 0
        ? app.services
        : app.role
          ? [app.role]
          : ['General Service'];
    const areaLabel = app.area || app.location || app.preferred_locations || 'Noida Extension';
    const areaTags = getTechnicianAreas(areaLabel, app.areas);
    const now = new Date().toISOString();

    const techRecord: Technician = {
      id: techDocId,
      name: app.name.trim(),
      phone: cleanPhone || app.phone.trim(),
      ...(cleanEmail ? { email: cleanEmail } : {}),
      specialization:
        servicesList.slice(0, 3).join(', ') +
        (servicesList.length > 3 ? ` +${servicesList.length - 3}` : ''),
      services: servicesList,
      area: areaTags.join(', ') || areaLabel,
      areas: areaTags,
      experience: app.experience || '',
      qualification: app.qualification || '',
      status: 'Active',
      approvedAt: now,
      applicationId: app.id,
    };

    try {
      await setDoc(
        doc(db, 'technicians', techDocId),
        {
          name: techRecord.name,
          phone: techRecord.phone,
          ...(cleanEmail ? { email: cleanEmail } : {}),
          specialization: techRecord.specialization,
          services: servicesList,
          area: techRecord.area,
          areas: areaTags,
          experience: techRecord.experience,
          qualification: techRecord.qualification,
          status: 'Active',
          approvedAt: now,
          applicationId: app.id,
        },
        { merge: true }
      );

      await updateDoc(doc(db, 'job_applications', app.id), {
        status: 'Approved',
        reviewedAt: now,
        reviewedBy: auth?.currentUser?.email || 'admin',
        technicianDocId: techDocId,
      });

      setApplications((prev) =>
        prev.map((item) => (item.id === app.id ? { ...item, status: 'Approved' } : item))
      );
      setTechnicians((prev) => {
        const exists = prev.some(
          (t) => t.id === techDocId || (cleanPhone && normalizePhone(t.phone) === cleanPhone)
        );
        if (exists) {
          return prev.map((t) =>
            t.id === techDocId || (cleanPhone && normalizePhone(t.phone) === cleanPhone)
              ? { ...t, ...techRecord }
              : t
          );
        }
        return [techRecord, ...prev];
      });
      setFeedback({
        type: 'success',
        text: `${app.name} has been approved and added to Active Technicians.`,
      });
    } catch (err) {
      console.error('Failed to approve application:', err);
      setFeedback({
        type: 'error',
        text: 'Could not approve application. Please try again.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleRejectApplication = async (app: JobApplication) => {
    if (!db || busyId) return;
    setBusyId(app.id);
    setFeedback(null);
    try {
      await updateDoc(doc(db, 'job_applications', app.id), {
        status: 'Rejected',
        reviewedAt: new Date().toISOString(),
        reviewedBy: auth?.currentUser?.email || 'admin',
      });
      setApplications((prev) =>
        prev.map((item) => (item.id === app.id ? { ...item, status: 'Rejected' } : item))
      );
      setFeedback({
        type: 'success',
        text: `${app.name}'s application has been marked as Rejected.`,
      });
    } catch (err) {
      console.error('Failed to reject application:', err);
      setFeedback({
        type: 'error',
        text: 'Could not reject application. Please try again.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const pendingCount = applications.filter((a) => a.status === 'Pending').length;
  const filteredApplications = applications.filter((a) =>
    appFilter === 'all' ? true : a.status === appFilter
  );

  const filteredTechnicians = useMemo(() => {
    const trimmed = techSearch.trim().toLowerCase();
    if (!trimmed) return technicians;
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return technicians.filter((tech) => {
      const areaTags = getTechnicianAreas(tech.area, tech.areas);
      const haystack = [
        tech.name,
        tech.phone,
        normalizePhone(tech.phone),
        tech.email || '',
        tech.specialization,
        ...(tech.services || []),
        tech.area || '',
        ...areaTags,
        tech.qualification || '',
        tech.status,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [technicians, techSearch]);

  return (
    <div className="space-y-6 font-sans text-left pb-12">
      {/* Header Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight uppercase">
            Technicians
          </h1>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">
            Manage active technicians and review new applications (Firestore synced)
          </p>
        </div>

        <Link
          to="/admin/technicians/add"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider px-5 py-3 rounded-xl shadow-sm transition-colors shrink-0"
        >
          <Plus size={15} />
          <span>Add Technician</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('active')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'active'
              ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <span>Active Technicians</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
              activeTab === 'active' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {technicians.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('applications')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'applications'
              ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <span>New Applications</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
              activeTab === 'applications'
                ? 'bg-white text-blue-700'
                : pendingCount > 0
                  ? 'bg-orange-500 text-white'
                  : 'bg-slate-100 text-slate-700'
            }`}
          >
            {pendingCount > 0 ? `${pendingCount} Pending` : applications.length}
          </span>
        </button>
      </div>

      {feedback && (
        <div
          className={`px-4 py-3 rounded-2xl border text-xs font-bold ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-14 text-center space-y-3 shadow-xs">
          <Loader size={26} className="animate-spin text-blue-600 mx-auto" />
          <p className="text-xs font-bold text-slate-500">Loading records from Firestore...</p>
        </div>
      ) : activeTab === 'active' ? (
        technicians.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3 shadow-xs">
            <Wrench size={32} className="text-slate-300 mx-auto" />
            <h2 className="text-sm font-black text-slate-800">No active technicians found</h2>
            <p className="text-xs text-slate-500 font-medium">
              Add a technician manually or approve a pending application from the New Applications tab.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Search & Area Filter Bar */}
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-3 shadow-xs">
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                  <Search size={15} />
                </span>
                <input
                  type="text"
                  value={techSearch}
                  onChange={(e) => setTechSearch(e.target.value)}
                  placeholder="नाम, मोबाइल नंबर, सर्विस या एरिया सर्च करें (जैसे: Surajpur, Pari Chowk, Beta)..."
                  aria-label="Search technicians by name, phone, service, or area"
                  className="w-full pl-10 pr-9 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {techSearch && (
                  <button
                    type="button"
                    onClick={() => setTechSearch('')}
                    aria-label="Clear search"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              <div className="text-[11px] font-black text-slate-600 bg-slate-100 border border-slate-200 px-3 py-2 rounded-xl shrink-0 text-center">
                {filteredTechnicians.length} / {technicians.length} टेक्नीशियन
              </div>
            </div>

            {filteredTechnicians.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3 shadow-xs">
                <Search size={30} className="text-slate-300 mx-auto" />
                <h2 className="text-sm font-black text-slate-800">
                  &ldquo;{techSearch.trim()}&rdquo; के लिए कोई टेक्नीशियन नहीं मिला
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  कोई दूसरा एरिया (जैसे Surajpur, Pari Chowk, Gaur City), नाम, मोबाइल या सर्विस सर्च करें।
                </p>
                <button
                  type="button"
                  onClick={() => setTechSearch('')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black cursor-pointer transition-colors"
                >
                  <X size={13} />
                  <span>सर्च साफ़ करें</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTechnicians.map((tech) => {
                  const areaTags = getTechnicianAreas(tech.area, tech.areas);
                  const cleanPhone = normalizePhone(tech.phone);
                  return (
                    <div
                      key={tech.id}
                      className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <h2 className="text-sm font-black text-slate-900 break-words">
                              {tech.name}
                            </h2>
                            <span className="inline-block bg-slate-50 border border-slate-200 text-slate-700 text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                              {tech.specialization}
                            </span>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider shrink-0 ${
                              tech.status === 'Active'
                                ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                                : tech.status === 'On Service'
                                  ? 'bg-amber-50 border border-amber-200 text-amber-700'
                                  : 'bg-slate-100 border border-slate-200 text-slate-500'
                            }`}
                          >
                            {tech.status}
                          </span>
                        </div>

                        <div className="space-y-2.5 border-t border-slate-100 pt-3 text-xs font-bold text-slate-600">
                          <div className="flex items-center gap-2">
                            <Phone size={12} className="text-blue-600 shrink-0" />
                            <a
                              href={`tel:+91${cleanPhone || tech.phone}`}
                              className="text-blue-700 hover:underline"
                            >
                              +91 {cleanPhone || tech.phone}
                            </a>
                          </div>
                          {tech.email && (
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400 shrink-0">@</span>
                              <span className="break-all">{tech.email}</span>
                            </div>
                          )}
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase tracking-wider">
                              <MapPin size={12} className="text-rose-500 shrink-0" />
                              <span>
                                एरिया ({areaTags.length > 0 ? areaTags.length : 1})
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {areaTags.length > 0 ? (
                                areaTags.map((area) => (
                                  <span
                                    key={area}
                                    className="inline-block bg-sky-50 border border-sky-200 text-sky-900 text-[10px] font-bold px-2 py-0.5 rounded-full leading-snug"
                                  >
                                    {area}
                                  </span>
                                ))
                              ) : (
                                <span className="inline-block bg-sky-50 border border-sky-200 text-sky-900 text-[10px] font-bold px-2 py-0.5 rounded-full leading-snug">
                                  Greater Noida West
                                </span>
                              )}
                            </div>
                          </div>
                          {(tech.experience || tech.qualification) && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {tech.experience && (
                                <span className="text-[9px] bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded font-bold">
                                  Exp: {tech.experience} yrs
                                </span>
                              )}
                              {tech.qualification && (
                                <span className="text-[9px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded font-bold">
                                  {tech.qualification}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Actions: Edit & Delete / Remove */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/technicians/edit/${encodeURIComponent(tech.id)}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[11px] font-black transition-colors"
                        >
                          <Pencil size={12} />
                          <span>Edit</span>
                        </Link>
                        <button
                          type="button"
                          disabled={busyId === tech.id}
                          onClick={() => void handleDeleteTechnician(tech)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 border border-red-200 text-[11px] font-black transition-colors cursor-pointer"
                        >
                          <Trash2 size={12} />
                          <span>Delete / Remove</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )
      ) : (
        <div className="space-y-5">
          {/* Status Sub-Filters */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-black text-slate-700 uppercase tracking-wider">
              Filter Applications ({applications.length} Total)
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'Pending', 'Approved', 'Rejected'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setAppFilter(status)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
                    appFilter === status
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {status === 'all' ? `All (${applications.length})` : status}
                </button>
              ))}
            </div>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-xs space-y-2">
              <Briefcase size={32} className="text-slate-300 mx-auto" />
              <h2 className="text-sm font-black text-slate-800">No applications found</h2>
              <p className="text-xs text-slate-500 font-medium">
                New registrations submitted from /careers will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredApplications.map((app) => {
                const cleanPhone = normalizePhone(app.phone);
                const servicesList =
                  app.services && app.services.length > 0
                    ? app.services
                    : app.role
                      ? [app.role]
                      : [];
                const areaText =
                  app.area || app.location || app.preferred_locations || 'Not specified';
                const formattedDate = app.submittedAt
                  ? new Date(app.submittedAt).toLocaleString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : 'Recent';
                const waText = encodeURIComponent(
                  `Hello ${app.name}, we are reaching out from KS Electrical & AC Services regarding your technician application.`
                );

                return (
                  <div
                    key={app.id}
                    className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="text-base font-black text-slate-900 truncate">
                            {app.name}
                          </h2>
                          <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                            Submitted: {formattedDate}
                          </p>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 border ${
                            app.status === 'Approved'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                              : app.status === 'Rejected'
                                ? 'bg-red-50 border-red-200 text-red-700'
                                : 'bg-amber-50 border-amber-200 text-amber-700'
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
                        <div className="flex items-center gap-2">
                          <Phone size={13} className="text-blue-600 shrink-0" />
                          <span>+91 {cleanPhone || app.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase size={13} className="text-amber-600 shrink-0" />
                          <span>Exp: {app.experience || '0'} yrs</span>
                        </div>
                        <div className="flex items-start gap-2 sm:col-span-2">
                          <GraduationCap size={14} className="text-indigo-600 shrink-0 mt-0.5" />
                          <span>Qualification: {app.qualification || 'Not specified'}</span>
                        </div>
                        <div className="flex items-start gap-2 sm:col-span-2">
                          <MapPin size={14} className="text-rose-500 shrink-0 mt-0.5" />
                          <span>Area: {areaText}</span>
                        </div>
                        {app.email && (
                          <div className="flex items-center gap-2 sm:col-span-2 text-slate-600">
                            <span className="shrink-0">@</span>
                            <span className="truncate">{app.email}</span>
                          </div>
                        )}
                      </div>

                      {servicesList.length > 0 && (
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                            Selected Services ({servicesList.length})
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {servicesList.map((svc, idx) => (
                              <span
                                key={idx}
                                className="bg-orange-50 border border-orange-200 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-lg"
                              >
                                {svc}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {(app.current_employment || app.note) && (
                        <div className="text-[11px] text-slate-600 font-medium space-y-1 border-t border-slate-100 pt-3">
                          {app.current_employment && (
                            <p>
                              <strong className="text-slate-800">Current Work:</strong>{' '}
                              {app.current_employment}
                            </p>
                          )}
                          {app.note && (
                            <p>
                              <strong className="text-slate-800">Note:</strong> {app.note}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="space-y-2 pt-3 border-t border-slate-100">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <a
                          href={`tel:+91${cleanPhone || app.phone}`}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[11px] font-black transition-colors"
                        >
                          <Phone size={12} />
                          <span>Call</span>
                        </a>
                        <a
                          href={`https://wa.me/91${cleanPhone || app.phone}?text=${waText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-black transition-colors"
                        >
                          <MessageSquare size={12} />
                          <span>WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          disabled={app.status === 'Approved' || busyId === app.id}
                          onClick={() => void handleApproveApplication(app)}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed text-white text-[11px] font-black transition-colors cursor-pointer"
                        >
                          <UserCheck size={12} />
                          <span>{app.status === 'Approved' ? 'Approved' : 'Approve'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={app.status === 'Rejected' || busyId === app.id}
                          onClick={() => void handleRejectApplication(app)}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 disabled:opacity-45 disabled:cursor-not-allowed text-red-600 border border-red-200 text-[11px] font-black transition-colors cursor-pointer"
                        >
                          <UserX size={12} />
                          <span>{app.status === 'Rejected' ? 'Rejected' : 'Reject'}</span>
                        </button>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={busyId === app.id}
                          onClick={() => void handleDeleteApplication(app)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50/70 hover:bg-red-100 disabled:opacity-50 text-red-600 border border-red-200 text-[11px] font-black transition-colors cursor-pointer"
                        >
                          <Trash2 size={12} />
                          <span>Delete / Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Technicians;
