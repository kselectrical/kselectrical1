import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  TrendingUp, Users, Wrench, Calendar, Phone, 
  CheckCircle, Clock, XCircle, Star, MapPin, Plus, Trash2,
  MessageSquare, GraduationCap, Briefcase, UserCheck, UserX, Pencil, RefreshCw
} from 'lucide-react';
import type { BookingData, CustomerUser } from '../../firebase';
import type { BusinessConfig } from '../../data';
import { servicesData as defaultServicesData } from '../../data';
import { db, auth, saveBusinessConfigToDb, normalizePhone, syncDefaultRateCardToFirestore } from '../../firebase';
import { collection, getDocs, addDoc, setDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';

interface DashboardProps {
  bookings: BookingData[];
  invoices?: BookingData[];
  customers: CustomerUser[];
  businessConfig: BusinessConfig;
}

interface Technician {
  id?: string;
  name: string;
  phone: string;
  email?: string;
  specialization: string;
  services?: string[];
  area?: string;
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
  status?: 'Pending' | 'Approved' | 'Rejected';
  submittedAt?: string;
}

interface OfflineReview {
  id?: string;
  name: string;
  rating: number;
  service: string;
  text: string;
  date: string;
}

export const Dashboard: React.FC<DashboardProps> = ({
  bookings,
  invoices = [],
  customers,
  businessConfig
}) => {
  const location = useLocation();
  const initialTab = (location.state as { tab?: string } | null)?.tab;
  const [activeTab, setActiveTab] = useState<'overview' | 'technicians' | 'applications' | 'reviews' | 'areas'>(
    initialTab === 'technicians' || initialTab === 'applications' || initialTab === 'reviews' || initialTab === 'areas'
      ? initialTab
      : 'overview'
  );

  useEffect(() => {
    const requestedTab = (location.state as { tab?: string } | null)?.tab;
    if (
      requestedTab === 'overview' ||
      requestedTab === 'technicians' ||
      requestedTab === 'applications' ||
      requestedTab === 'reviews' ||
      requestedTab === 'areas'
    ) {
      setActiveTab(requestedTab);
    }
  }, [location.state]);

  // Local state for Job Applications (Technician Applications)
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [appFilter, setAppFilter] = useState<'all' | 'Pending' | 'Approved' | 'Rejected'>('all');
  const [processingAppId, setProcessingAppId] = useState<string | null>(null);
  const [appFeedback, setAppFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Local state for Technicians
  const [technicians, setTechnicians] = useState<Technician[]>([
    { name: "Rahul Sharma", phone: "9871234560", specialization: "AC Services", status: "Active" },
    { name: "Amit Kumar", phone: "9650987123", specialization: "Electrical Services", status: "On Service" },
    { name: "Sunil Yadav", phone: "8800123987", specialization: "RO Services", status: "Active" }
  ]);

  // Local state for Offline Reviews
  const [reviews, setReviews] = useState<OfflineReview[]>([
    { name: "Suresh Gupta", rating: 5, service: "AC Service", text: "Very polite technician. Cleaned the split AC filters thoroughly and checked gas pressure. Satisfied.", date: "2026-06-28" },
    { name: "Ananya Dixit", rating: 5, service: "Electrician", text: "Fixed the sparking main circuit breaker within 30 minutes. Extremely prompt service.", date: "2026-06-26" }
  ]);
  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [newReview, setNewReview] = useState<OfflineReview>({ name: "", rating: 5, service: "AC Service", text: "", date: new Date().toISOString().split('T')[0] });

  // Local state for Service Areas
  const [serviceAreas, setServiceAreas] = useState<string[]>(businessConfig.serviceAreas || []);
  const [newArea, setNewArea] = useState("");

  // Admin-only Default Rate Card sync state
  const [isSyncingRates, setIsSyncingRates] = useState(false);
  const [rateSyncFeedback, setRateSyncFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSyncDefaultRateCard = async () => {
    const confirmed = window.confirm(
      `This will replace all services in Firestore with the latest default rate card from data.ts (${defaultServicesData.length} services) and remove obsolete legacy records (such as old ₹799/₹349 entries). Continue?`
    );
    if (!confirmed) return;

    setIsSyncingRates(true);
    setRateSyncFeedback(null);
    try {
      const result = await syncDefaultRateCardToFirestore(defaultServicesData);
      setRateSyncFeedback({
        type: 'success',
        text: `Rate card synced to Firestore: ${result.updated} services updated, ${result.deleted} obsolete legacy records removed. Refresh the site to see updated live prices.`,
      });
    } catch (err) {
      console.error('Failed to sync rate card:', err);
      setRateSyncFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to sync default rate card to Firestore.',
      });
    } finally {
      setIsSyncingRates(false);
    }
  };

  // Load persistence data
  useEffect(() => {
    const loadTechsAndReviews = async () => {
      if (db) {
        try {
          const techSnap = await getDocs(collection(db, 'technicians'));
          const techList = techSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Technician));
          if (techList.length > 0) setTechnicians(techList);

          const reviewSnap = await getDocs(collection(db, 'offline_reviews'));
          const reviewList = reviewSnap.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              name: data.name || '',
              rating: data.rating || 5,
              service: data.service || '',
              text: data.text || data.comment || '',
              date: data.date || (data.createdAt ? data.createdAt.split('T')[0] : '')
            } as OfflineReview;
          });
          if (reviewList.length > 0) setReviews(reviewList);

          const appSnap = await getDocs(collection(db, 'job_applications'));
          const appList = appSnap.docs
            .map(d => {
              const data = d.data();
              return {
                id: d.id,
                name: data.name || '',
                phone: data.phone || '',
                email: data.email || '',
                role: data.role || '',
                services: Array.isArray(data.services) ? data.services : undefined,
                location: data.location || '',
                area: data.area || '',
                areas: Array.isArray(data.areas) ? data.areas : undefined,
                preferred_locations: data.preferred_locations || '',
                experience: data.experience !== undefined ? String(data.experience) : '',
                qualification: data.qualification || '',
                current_employment: data.current_employment || '',
                note: data.note || '',
                status: (data.status === 'Approved' || data.status === 'Rejected' ? data.status : 'Pending') as 'Pending' | 'Approved' | 'Rejected',
                submittedAt: data.submittedAt || '',
              } as JobApplication;
            })
            .sort((a, b) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime());
          setApplications(appList);
        } catch (e) {
          console.warn("Could not load from Firestore, using local default states:", e);
        }
      }
    };
    loadTechsAndReviews();
  }, []);

  // Stats Calculations
  // Strictly separate customer requests from bill book invoices
  const customerRequestsList = bookings.filter(b => b && b.sourceType !== 'invoice' && !b.id.startsWith('INV-'));
  const invoicesList = invoices.length > 0 
    ? invoices 
    : bookings.filter(b => b && (b.sourceType === 'invoice' || b.id.startsWith('INV-')));

  const completedBookings = customerRequestsList.filter(b => b.status === 'Completed');
  const pendingBookings = customerRequestsList.filter(b => b.status === 'Pending');

  const requestsRevenue = completedBookings.reduce((sum, b) => sum + (b.subtotal || 0), 0);
  const invoiceRevenue = invoicesList.filter(i => i.status === 'Completed').reduce((sum, i) => sum + (i.subtotal || 0), 0);
  const totalRevenue = requestsRevenue + invoiceRevenue;

  const totalBookingsCount = customerRequestsList.length;
  const averageOrderValue = completedBookings.length > 0 ? Math.round(requestsRevenue / completedBookings.length) : 0;

  // Group bookings by area
  const areaCounts: Record<string, number> = {};
  customerRequestsList.forEach(b => {
    const area = b.selectedLocation || 'Noida Extension';
    areaCounts[area] = (areaCounts[area] || 0) + 1;
  });
  const busiestArea = Object.entries(areaCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Gaur City 1';

  const handleDeleteTechnician = async (idx: number, id?: string) => {
    if (id && db) {
      try {
        await deleteDoc(doc(db, 'technicians', id));
      } catch (err) {
        console.error(err);
      }
    }
    setTechnicians(technicians.filter((_, i) => i !== idx));
  };

  // Handling Job Application Approve / Reject
  const pendingApplicationsCount = applications.filter(a => (a.status || 'Pending') === 'Pending').length;
  const filteredApplications = applications.filter(a => {
    if (appFilter === 'all') return true;
    return (a.status || 'Pending') === appFilter;
  });

  const handleApproveApplication = async (app: JobApplication) => {
    if (!db || processingAppId) return;
    setProcessingAppId(app.id);
    setAppFeedback(null);

    const cleanPhone = normalizePhone(app.phone);
    const cleanEmail = (app.email || '').trim().toLowerCase();
    const techDocId = cleanEmail && cleanEmail.includes('@') ? cleanEmail : (cleanPhone || app.id);
    const servicesList = app.services && app.services.length > 0
      ? app.services
      : (app.role ? [app.role] : ['General Service']);
    const areaLabel = app.area || app.location || app.preferred_locations || 'Noida Extension';
    const now = new Date().toISOString();

    const newTechRecord: Technician = {
      id: techDocId,
      name: app.name.trim(),
      phone: cleanPhone || app.phone.trim(),
      ...(cleanEmail ? { email: cleanEmail } : {}),
      specialization: servicesList.slice(0, 3).join(', ') + (servicesList.length > 3 ? ` +${servicesList.length - 3}` : ''),
      services: servicesList,
      area: areaLabel,
      experience: app.experience || '',
      qualification: app.qualification || '',
      status: 'Active',
      approvedAt: now,
      applicationId: app.id,
    };

    try {
      const firestorePayload = {
        name: newTechRecord.name,
        phone: newTechRecord.phone,
        ...(cleanEmail ? { email: cleanEmail } : {}),
        specialization: newTechRecord.specialization,
        services: servicesList,
        area: areaLabel,
        experience: newTechRecord.experience,
        qualification: newTechRecord.qualification,
        status: 'Active' as const,
        approvedAt: now,
        applicationId: app.id,
      };
      await setDoc(doc(db, 'technicians', techDocId), firestorePayload, { merge: true });
      await updateDoc(doc(db, 'job_applications', app.id), {
        status: 'Approved',
        reviewedAt: now,
        reviewedBy: auth?.currentUser?.email || 'admin',
        technicianDocId: techDocId,
      });

      setApplications(prev => prev.map(item => item.id === app.id ? { ...item, status: 'Approved' } : item));
      setTechnicians(prev => {
        const exists = prev.some(t => t.id === techDocId || (cleanPhone && normalizePhone(t.phone) === cleanPhone));
        if (exists) {
          return prev.map(t => (t.id === techDocId || (cleanPhone && normalizePhone(t.phone) === cleanPhone)) ? { ...t, ...newTechRecord } : t);
        }
        return [newTechRecord, ...prev];
      });
      setAppFeedback({
        type: 'success',
        text: `${app.name} को Approve कर दिया गया है और वे मुख्य टेक्नीशियन लिस्ट में जुड़ गए हैं।`,
      });
    } catch (err) {
      console.error('Failed to approve application:', err);
      setAppFeedback({
        type: 'error',
        text: 'आवेदन Approve नहीं हो सका। कृपया दोबारा प्रयास करें।',
      });
    } finally {
      setProcessingAppId(null);
    }
  };

  const handleRejectApplication = async (app: JobApplication) => {
    if (!db || processingAppId) return;
    setProcessingAppId(app.id);
    setAppFeedback(null);
    try {
      await updateDoc(doc(db, 'job_applications', app.id), {
        status: 'Rejected',
        reviewedAt: new Date().toISOString(),
        reviewedBy: auth?.currentUser?.email || 'admin',
      });
      setApplications(prev => prev.map(item => item.id === app.id ? { ...item, status: 'Rejected' } : item));
      setAppFeedback({
        type: 'success',
        text: `${app.name} का आवेदन Reject मार्क कर दिया गया है।`,
      });
    } catch (err) {
      console.error('Failed to reject application:', err);
      setAppFeedback({
        type: 'error',
        text: 'आवेदन Reject नहीं हो सका। कृपया दोबारा प्रयास करें।',
      });
    } finally {
      setProcessingAppId(null);
    }
  };

  // Handling Offline Reviews Add
  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;
    const reviewData = {
      name: newReview.name,
      rating: newReview.rating,
      service: newReview.service,
      text: newReview.text,
      comment: newReview.text,
      date: newReview.date || new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    };
    if (db) {
      try {
        const docRef = await addDoc(collection(db, 'offline_reviews'), reviewData);
        setReviews([...reviews, { id: docRef.id, ...newReview }]);
      } catch (err) {
        console.error(err);
      }
    } else {
      setReviews([...reviews, newReview]);
    }
    setNewReview({ name: "", rating: 5, service: "AC Service", text: "", date: new Date().toISOString().split('T')[0] });
    setShowAddReviewModal(false);
  };

  // Handling Service Areas Add & Delete with cloud persistence
  const handleAddArea = async () => {
    if (!newArea || serviceAreas.includes(newArea)) return;
    const updated = [...serviceAreas, newArea];
    setServiceAreas(updated);
    setNewArea("");
    try {
      await saveBusinessConfigToDb({ ...businessConfig, serviceAreas: updated });
    } catch (e) {
      console.warn("Could not save updated service areas to Firestore:", e);
    }
  };

  const handleDeleteArea = async (areaToDelete: string) => {
    const updated = serviceAreas.filter(a => a !== areaToDelete);
    setServiceAreas(updated);
    try {
      await saveBusinessConfigToDb({ ...businessConfig, serviceAreas: updated });
    } catch (e) {
      console.warn("Could not save updated service areas to Firestore:", e);
    }
  };

  return (
    <div className="space-y-6 font-sans text-left pb-12 select-none">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">ADMIN OVERVIEW</h1>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Live metrics dashboard & technicians allocation control</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {([
            { id: 'overview', label: 'overview' },
            { id: 'technicians', label: 'technicians' },
            { id: 'applications', label: 'टेक्नीशियन आवेदन (Applications)' },
            { id: 'reviews', label: 'reviews' },
            { id: 'areas', label: 'areas' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 border cursor-pointer flex items-center gap-1.5 ${
                activeTab === tab.id 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100' 
                  : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
              }`}
            >
              <span>{tab.label}</span>
              {tab.id === 'applications' && pendingApplicationsCount > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-black ${
                  activeTab === 'applications' ? 'bg-white text-blue-700' : 'bg-orange-500 text-white'
                }`}>
                  {pendingApplicationsCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Admin-Only Rate Card Firestore Sync Bar */}
          <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-xs">
            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider">Rate Card Sync (Admin Only)</h3>
              <p className="text-[11px] text-slate-300 font-medium">
                Push the latest transparent rates from <code className="text-amber-300">data.ts</code> to Firestore and remove obsolete legacy service entries.
              </p>
            </div>
            <button
              type="button"
              disabled={isSyncingRates}
              onClick={() => void handleSyncDefaultRateCard()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-black uppercase tracking-wider shrink-0 transition-colors cursor-pointer"
            >
              <RefreshCw size={14} className={isSyncingRates ? 'animate-spin' : ''} />
              <span>{isSyncingRates ? 'Syncing...' : 'Sync Default Rate Card to Firestore'}</span>
            </button>
          </div>

          {rateSyncFeedback && (
            <div className={`px-4 py-3 rounded-2xl border text-xs font-bold ${
              rateSyncFeedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}>
              {rateSyncFeedback.text}
            </div>
          )}

          {/* Key Metric Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Stat Card 1: Revenue */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[125px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase">Total Revenue</span>
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                  <TrendingUp size={16} />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xl md:text-2xl font-black text-slate-900 leading-none font-mono">₹{totalRevenue.toLocaleString('en-IN')}</span>
                <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-emerald-600">
                  <span>₹{averageOrderValue} avg booking</span>
                </div>
              </div>
            </div>

            {/* Stat Card 2: Bookings */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[125px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase">Bookings Log</span>
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                  <Calendar size={16} />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xl md:text-2xl font-black text-slate-900 leading-none">{totalBookingsCount} Total</span>
                <div className="flex items-center space-x-2 mt-1 text-[9px] font-bold text-slate-500">
                  <span className="text-blue-600">{pendingBookings.length} Pending</span>
                  <span>•</span>
                  <span className="text-green-600">{completedBookings.length} Completed</span>
                </div>
              </div>
            </div>

            {/* Stat Card 3: Customers */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[125px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase">Customers</span>
                <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <Users size={16} />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xl md:text-2xl font-black text-slate-900 leading-none">{customers.length} Accounts</span>
                <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-indigo-600">
                  <span>Verified phone profiles</span>
                </div>
              </div>
            </div>

            {/* Stat Card 4: Service Areas */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[125px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase">Busiest Area</span>
                <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100">
                  <MapPin size={16} />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm md:text-base font-black text-slate-950 truncate block max-w-full">{busiestArea}</span>
                <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-orange-650">
                  <span>{serviceAreas.length} Total active areas</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bookings log table list */}
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-150 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-slate-900 uppercase">Recent Incoming Requests &amp; Leads</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Live domestic bookings pipeline with full customer transparency</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black bg-blue-50 text-blue-600 border border-blue-200 px-3 py-1 rounded-xl uppercase">
                  {pendingBookings.length} Active Pending
                </span>
                <span className="text-[10px] font-black bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1 rounded-xl uppercase">
                  {bookings.length} Total Logs
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-150">
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">Booking ID &amp; Received</th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">Customer &amp; Contact</th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">Area &amp; Doorstep Address</th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">Service Items</th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">Preferred Slot</th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {customerRequestsList.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-xs text-slate-400 font-semibold">
                        No customer bookings logged yet. Any booking from website or WhatsApp will display here live.
                      </td>
                    </tr>
                  ) : (
                    customerRequestsList.slice(0, 15).map((booking, idx) => {
                      const formattedDate = booking.createdAt
                        ? new Date(booking.createdAt).toLocaleString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
                        : 'Recent';

                      return (
                        <tr key={booking.id || idx} className="hover:bg-slate-50/50 transition-colors">
                          {/* Booking ID & Received */}
                          <td className="px-6 py-4 align-top min-w-[130px]">
                            <span className="text-xs font-black text-slate-900 block font-mono">{booking.id}</span>
                            <span className="text-[10px] text-slate-400 font-bold block mt-0.5">
                              🕒 {formattedDate}
                            </span>
                            {booking.urgency === 'EMERGENCY' && (
                              <span className="inline-block mt-1 text-[8px] bg-red-100 text-red-700 font-black px-1.5 py-0.5 rounded border border-red-200 uppercase">
                                🚨 Urgent
                              </span>
                            )}
                          </td>

                          {/* Customer & Contact */}
                          <td className="px-6 py-4 align-top min-w-[160px]">
                            <span className="text-xs font-black text-slate-900 block">{booking.customerName}</span>
                            <a
                              href={`tel:${booking.phone}`}
                              className="text-[11px] text-blue-600 font-bold block mt-0.5 hover:underline"
                            >
                              📞 +91 {booking.phone}
                            </a>
                            {booking.email && (
                              <span className="text-[9px] text-slate-400 font-medium block truncate max-w-[160px]">
                                ✉️ {booking.email}
                              </span>
                            )}
                          </td>

                          {/* Area & Doorstep Address */}
                          <td className="px-6 py-4 align-top max-w-[200px]">
                            <span className="inline-flex items-center gap-1 text-[10px] bg-blue-50 text-blue-700 font-black px-2 py-0.5 rounded-md border border-blue-100 uppercase">
                              <MapPin size={10} className="shrink-0" />
                              {booking.selectedLocation || 'Noida Extension'}
                            </span>
                            <p className="text-[11px] text-slate-600 font-semibold leading-snug mt-1.5 line-clamp-2">
                              {booking.address || 'Address pending'}
                            </p>
                          </td>

                          {/* Service Items */}
                          <td className="px-6 py-4 align-top max-w-[220px]">
                            <div className="space-y-1">
                              {(booking.items || []).map((i, itemIdx) => (
                                <div key={itemIdx} className="text-[11px] font-bold text-slate-800 flex items-center justify-between">
                                  <span className="truncate pr-2">• {i.serviceName}</span>
                                  <span className="text-[10px] text-slate-400 font-black shrink-0">x{i.quantity}</span>
                                </div>
                              ))}
                            </div>
                            {booking.problemDescription && (
                              <p className="text-[10px] text-amber-700 bg-amber-50 border border-amber-200 rounded p-1 mt-1 font-medium italic">
                                Note: {booking.problemDescription}
                              </p>
                            )}
                          </td>

                          {/* Preferred Slot */}
                          <td className="px-6 py-4 align-top min-w-[140px]">
                            <span className="text-xs font-bold text-slate-800 block">
                              📅 {booking.dateTime || 'Not specified'}
                            </span>
                          </td>

                          {/* Amount */}
                          <td className="px-6 py-4 align-top min-w-[90px]">
                            <span className="text-xs font-black text-slate-900 font-mono block">
                              ₹{(booking.subtotal || 0).toLocaleString('en-IN')}
                            </span>
                          </td>

                          {/* Status */}
                          <td className="px-6 py-4 align-top min-w-[110px]">
                            <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider inline-flex items-center space-x-1.5 ${
                              booking.status === 'Completed' 
                                ? 'bg-green-50 border border-green-200 text-green-700' 
                                : booking.status === 'Cancelled'
                                ? 'bg-red-50 border border-red-200 text-red-700'
                                : 'bg-blue-50 border border-blue-200 text-blue-700 animate-pulse'
                            }`}>
                              {booking.status === 'Completed' && <CheckCircle size={10} />}
                              {booking.status === 'Pending' && <Clock size={10} />}
                              {booking.status === 'Cancelled' && <XCircle size={10} />}
                              <span>{booking.status}</span>
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'technicians' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white border border-slate-200 p-5 rounded-3xl shadow-xs">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase">Technicians Management</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Track field technician allocation and specializations</p>
            </div>
            <Link
              to="/admin/technicians/add"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs cursor-pointer flex items-center space-x-2 transition-transform hover:scale-102"
            >
              <Plus size={14} />
              <span>टेक्नीशियन जोड़ें (Add Technician)</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {technicians.map((tech, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="text-sm font-black text-slate-900">{tech.name}</h4>
                    <span className="inline-block bg-slate-50 border border-slate-200 text-slate-700 text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {tech.specialization}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider ${
                    tech.status === 'Active' 
                      ? 'bg-green-50 border border-green-200 text-green-700'
                      : tech.status === 'On Service'
                      ? 'bg-amber-50 border border-amber-200 text-amber-700'
                      : 'bg-slate-100 border border-slate-250 text-slate-500'
                  }`}>
                    {tech.status}
                  </span>
                </div>

                <div className="mt-6 space-y-2 border-t border-slate-100 pt-4 text-xs font-bold text-slate-500">
                  <div className="flex items-center space-x-2">
                    <Phone size={12} className="text-slate-400" />
                    <span>+91 {tech.phone}</span>
                  </div>
                  {tech.email && (
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-400">✉️</span>
                      <span className="truncate">{tech.email}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <Wrench size={12} className="text-slate-400" />
                    <span className="truncate">{tech.area || 'Noida Extension Hub'}</span>
                  </div>
                  {(tech.experience || tech.qualification) && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tech.experience && (
                        <span className="text-[9px] bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded font-bold">
                          अनुभव: {tech.experience} वर्ष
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

                <div className="mt-6 flex items-center justify-end gap-2">
                  {tech.id && (
                    <Link
                      to={`/admin/technicians/edit/${encodeURIComponent(tech.id)}`}
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl text-[11px] font-black transition-colors"
                    >
                      <Pencil size={12} />
                      <span>Edit</span>
                    </Link>
                  )}
                  <button
                    onClick={() => handleDeleteTechnician(idx, tech.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-xl transition-colors cursor-pointer"
                    title="Delete Technician"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'applications' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-slate-200 p-5 rounded-3xl shadow-xs">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase">
                टेक्नीशियन आवेदन (Applications)
              </h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                केवल Admin को दिखने वाले नए टेक्नीशियन रजिस्ट्रेशन आवेदन • कुल {applications.length} ({pendingApplicationsCount} Pending)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'Pending', 'Approved', 'Rejected'] as const).map((status) => (
                <button
                  key={status}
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

          {appFeedback && (
            <div className={`px-4 py-3 rounded-2xl border text-xs font-bold ${
              appFeedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}>
              {appFeedback.text}
            </div>
          )}

          {filteredApplications.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-xs space-y-2">
              <Briefcase size={34} className="text-slate-300 mx-auto" />
              <h4 className="text-sm font-black text-slate-800">कोई आवेदन उपलब्ध नहीं है</h4>
              <p className="text-xs text-slate-500 font-medium">
                जब कोई टेक्नीशियन वेबसाइट पर रजिस्ट्रेशन फॉर्म भरेगा, तो उसका आवेदन यहाँ दिखाई देगा।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredApplications.map((app) => {
                const status = app.status || 'Pending';
                const cleanPhone = normalizePhone(app.phone);
                const servicesList = app.services && app.services.length > 0
                  ? app.services
                  : (app.role ? [app.role] : []);
                const areaText = app.area || app.location || app.preferred_locations || 'निर्दिष्ट नहीं';
                const formattedDate = app.submittedAt
                  ? new Date(app.submittedAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
                  : 'Recent';
                const waText = encodeURIComponent(
                  `नमस्ते ${app.name}, KS Electrical & AC Services से आपके टेक्नीशियन आवेदन के संबंध में संपर्क कर रहे हैं।`
                );

                return (
                  <div
                    key={app.id}
                    className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="text-base font-black text-slate-900 truncate">{app.name}</h4>
                          <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                            आवेदन समय: {formattedDate}
                          </p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 border ${
                          status === 'Approved'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : status === 'Rejected'
                            ? 'bg-red-50 border-red-200 text-red-700'
                            : 'bg-amber-50 border-amber-200 text-amber-700'
                        }`}>
                          {status}
                        </span>
                      </div>

                      {/* Contact & Core Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-150 rounded-2xl p-3.5">
                        <div className="flex items-center gap-2">
                          <Phone size={13} className="text-blue-600 shrink-0" />
                          <span>+91 {cleanPhone || app.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase size={13} className="text-amber-600 shrink-0" />
                          <span>अनुभव: {app.experience || '0'} वर्ष</span>
                        </div>
                        <div className="flex items-start gap-2 sm:col-span-2">
                          <GraduationCap size={14} className="text-indigo-600 shrink-0 mt-0.5" />
                          <span>डिग्री / पढ़ाई: {app.qualification || 'निर्दिष्ट नहीं'}</span>
                        </div>
                        <div className="flex items-start gap-2 sm:col-span-2">
                          <MapPin size={14} className="text-rose-500 shrink-0 mt-0.5" />
                          <span>एरिया: {areaText}</span>
                        </div>
                        {app.email && (
                          <div className="flex items-center gap-2 sm:col-span-2 text-slate-600">
                            <span className="shrink-0">✉️</span>
                            <span className="truncate">{app.email}</span>
                          </div>
                        )}
                      </div>

                      {/* Ticked Services */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                          चुनी गई सर्विसेज ({servicesList.length})
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {servicesList.map((svc, idx) => (
                            <span
                              key={idx}
                              className="bg-orange-50 border border-orange-200 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-lg"
                            >
                              ✓ {svc}
                            </span>
                          ))}
                        </div>
                      </div>

                      {(app.current_employment || app.note) && (
                        <div className="text-[11px] text-slate-600 font-medium space-y-1 border-t border-slate-100 pt-3">
                          {app.current_employment && (
                            <p><strong className="text-slate-800">वर्तमान काम:</strong> {app.current_employment}</p>
                          )}
                          {app.note && (
                            <p><strong className="text-slate-800">नोट:</strong> {app.note}</p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Actions: Call, WhatsApp, Approve, Reject */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100">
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
                        disabled={status === 'Approved' || processingAppId === app.id}
                        onClick={() => handleApproveApplication(app)}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed text-white text-[11px] font-black transition-colors cursor-pointer"
                      >
                        <UserCheck size={12} />
                        <span>{status === 'Approved' ? 'Approved' : 'Approve'}</span>
                      </button>

                      <button
                        type="button"
                        disabled={status === 'Rejected' || processingAppId === app.id}
                        onClick={() => handleRejectApplication(app)}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 disabled:opacity-45 disabled:cursor-not-allowed text-red-600 border border-red-200 text-[11px] font-black transition-colors cursor-pointer"
                      >
                        <UserX size={12} />
                        <span>{status === 'Rejected' ? 'Rejected' : 'Reject'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white border border-slate-200 p-5 rounded-3xl shadow-xs">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase">Customer Reviews Log</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Offline reviews tracker and rating logs</p>
            </div>
            <button
              onClick={() => setShowAddReviewModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs cursor-pointer flex items-center space-x-2 transition-transform hover:scale-102"
            >
              <Plus size={14} />
              <span>Log Offline Review</span>
            </button>
          </div>

          <div className="space-y-4">
            {reviews.map((rev, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase">{rev.name}</h4>
                    <span className="text-[9px] text-slate-450 font-bold uppercase tracking-wider block mt-0.5">
                      Service: {rev.service} • Logged: {rev.date}
                    </span>
                  </div>
                  <div className="flex items-center space-x-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} fill={s <= rev.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-650 font-medium leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'areas' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Active locations catalog */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase">Active Service Areas</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Active coverage zones listing</p>
            </div>
            
            <div className="flex flex-wrap gap-2.5 pt-2">
              {serviceAreas.map((area, idx) => (
                <div 
                  key={idx} 
                  className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 flex items-center space-x-3 text-xs font-extrabold text-slate-800 shadow-3xs"
                >
                  <MapPin size={12} className="text-blue-500" />
                  <span>{area}</span>
                  <button 
                    onClick={() => handleDeleteArea(area)}
                    className="text-slate-400 hover:text-red-500 transition-colors pl-2 border-l border-slate-200 cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add location selector panel */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4 h-fit">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase">Expand Coverage Zone</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Add a new service area / sector</p>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="e.g. Gaur City 5th Avenue"
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={handleAddArea}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer shadow-xs"
              >
                Add Coverage Area
              </button>
            </div>
          </div>

        </div>
      )}

      {/* Add Review Modal */}
      {showAddReviewModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-md p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black text-slate-900 uppercase">Log Offline Review</h3>
              <button onClick={() => setShowAddReviewModal(false)} className="text-slate-400 hover:text-slate-950 font-black cursor-pointer">×</button>
            </div>
            
            <form onSubmit={handleAddReview} className="space-y-4 text-xs font-bold text-slate-650">
              <div className="space-y-1.5">
                <label className="block">Customer Name</label>
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block">Rating (1 to 5 Stars)</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  required
                  value={newReview.rating}
                  onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) || 5 })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block">Service Category</label>
                <input
                  type="text"
                  required
                  value={newReview.service}
                  onChange={(e) => setNewReview({ ...newReview, service: e.target.value })}
                  placeholder="e.g. Split AC Repair"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block">Review Text</label>
                <textarea
                  required
                  value={newReview.text}
                  onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-850 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Log Review
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
export default Dashboard;
