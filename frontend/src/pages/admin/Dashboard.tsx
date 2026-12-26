import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  TrendingUp,
  Users,
  Wrench,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Star,
  MapPin,
  Plus,
} from 'lucide-react';
import type { BookingData, CustomerUser } from '../../firebase';
import type { BusinessConfig } from '../../data';
import { db } from '../../firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';

interface DashboardProps {
  bookings: BookingData[];
  invoices?: BookingData[];
  customers: CustomerUser[];
  businessConfig: BusinessConfig;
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
  businessConfig,
}) => {
  const location = useLocation();
  const initialTab = (location.state as { tab?: string } | null)?.tab;
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'areas'>(
    initialTab === 'reviews' || initialTab === 'areas' ? initialTab : 'overview'
  );

  const [prevLocationState, setPrevLocationState] = useState(location.state);
  if (prevLocationState !== location.state) {
    setPrevLocationState(location.state);
    const requestedTab = (location.state as { tab?: string } | null)?.tab;
    if (requestedTab === 'overview' || requestedTab === 'reviews' || requestedTab === 'areas') {
      setActiveTab(requestedTab);
    }
  }

  // Local state for Offline Reviews
  const [reviews, setReviews] = useState<OfflineReview[]>([
    {
      name: 'Suresh Gupta',
      rating: 5,
      service: 'AC Service',
      text: 'Very polite technician. Cleaned the split AC filters thoroughly and checked gas pressure. Satisfied.',
      date: '2026-06-28',
    },
    {
      name: 'Ananya Dixit',
      rating: 5,
      service: 'Electrician',
      text: 'Fixed the sparking main circuit breaker within 30 minutes. Extremely prompt service.',
      date: '2026-06-26',
    },
  ]);
  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [newReview, setNewReview] = useState<OfflineReview>({
    name: '',
    rating: 5,
    service: 'AC Service',
    text: '',
    date: new Date().toISOString().split('T')[0],
  });

  // Service Areas come strictly from local brand config (no Firestore business_settings read/write)
  const serviceAreas = businessConfig.serviceAreas || [];

  // Load offline reviews from Firestore
  useEffect(() => {
    const loadReviews = async () => {
      if (!db) return;
      try {
        const reviewSnap = await getDocs(collection(db, 'offline_reviews'));
        const reviewList = reviewSnap.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            name: data.name || '',
            rating: data.rating || 5,
            service: data.service || '',
            text: data.text || data.comment || '',
            date: data.date || (data.createdAt ? String(data.createdAt).split('T')[0] : ''),
          } as OfflineReview;
        });
        if (reviewList.length > 0) setReviews(reviewList);
      } catch (e) {
        console.warn('Could not load offline reviews from Firestore:', e);
      }
    };
    void loadReviews();
  }, []);

  // Stats Calculations
  const customerRequestsList = bookings.filter(
    (b) => b && b.sourceType !== 'invoice' && !b.id.startsWith('INV-')
  );
  const invoicesList =
    invoices.length > 0
      ? invoices
      : bookings.filter((b) => b && (b.sourceType === 'invoice' || b.id.startsWith('INV-')));

  const completedBookings = customerRequestsList.filter((b) => b.status === 'Completed');
  const pendingBookings = customerRequestsList.filter((b) => b.status === 'Pending');

  const requestsRevenue = completedBookings.reduce((sum, b) => sum + (b.subtotal || 0), 0);
  const invoiceRevenue = invoicesList
    .filter((i) => i.status === 'Completed')
    .reduce((sum, i) => sum + (i.subtotal || 0), 0);
  const totalRevenue = requestsRevenue + invoiceRevenue;

  const totalBookingsCount = customerRequestsList.length;
  const averageOrderValue =
    completedBookings.length > 0 ? Math.round(requestsRevenue / completedBookings.length) : 0;

  // Group bookings by area
  const areaCounts: Record<string, number> = {};
  customerRequestsList.forEach((b) => {
    const area = b.selectedLocation || 'Noida Extension';
    areaCounts[area] = (areaCounts[area] || 0) + 1;
  });
  const busiestArea =
    Object.entries(areaCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Gaur City 1';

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
      createdAt: new Date().toISOString(),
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
    setNewReview({
      name: '',
      rating: 5,
      service: 'AC Service',
      text: '',
      date: new Date().toISOString().split('T')[0],
    });
    setShowAddReviewModal(false);
  };

  return (
    <div className="space-y-6 font-sans text-left pb-12 select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            CUSTOMER OVERVIEW
          </h1>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">
            Live metrics dashboard &amp; recent booking pipeline
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'overview', label: 'overview' },
              { id: 'reviews', label: 'reviews' },
              { id: 'areas', label: 'areas' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100'
                  : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <Link
            to="/admin/technicians"
            className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border border-slate-300 bg-slate-900 hover:bg-slate-800 text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <Wrench size={13} />
            <span>Technicians</span>
          </Link>
        </div>
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Key Metric Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Stat Card 1: Revenue */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[125px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase">
                  Total Revenue
                </span>
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                  <TrendingUp size={16} />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xl md:text-2xl font-black text-slate-900 leading-none font-mono">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </span>
                <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-emerald-600">
                  <span>₹{averageOrderValue} avg booking</span>
                </div>
              </div>
            </div>

            {/* Stat Card 2: Bookings */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[125px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase">
                  Bookings Log
                </span>
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                  <Calendar size={16} />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xl md:text-2xl font-black text-slate-900 leading-none">
                  {totalBookingsCount} Total
                </span>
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
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase">
                  Customers
                </span>
                <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <Users size={16} />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xl md:text-2xl font-black text-slate-900 leading-none">
                  {customers.length} Accounts
                </span>
                <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-indigo-600">
                  <span>Verified phone profiles</span>
                </div>
              </div>
            </div>

            {/* Stat Card 4: Service Areas */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[125px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-wider text-slate-500 uppercase">
                  Busiest Area
                </span>
                <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100">
                  <MapPin size={16} />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm md:text-base font-black text-slate-950 truncate block max-w-full">
                  {busiestArea}
                </span>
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
                <h3 className="text-sm font-black text-slate-900 uppercase">
                  Recent Incoming Requests &amp; Leads
                </h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                  Live domestic bookings pipeline with full customer transparency
                </p>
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
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">
                      Booking ID &amp; Received
                    </th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">
                      Customer &amp; Contact
                    </th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">
                      Area &amp; Doorstep Address
                    </th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">
                      Service Items
                    </th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">
                      Preferred Slot
                    </th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3.5 text-[10px] font-black text-slate-550 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {customerRequestsList.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-xs text-slate-400 font-semibold"
                      >
                        No customer bookings logged yet. Any new website booking will display here
                        live.
                      </td>
                    </tr>
                  ) : (
                    customerRequestsList.slice(0, 15).map((booking, idx) => {
                      const formattedDate = booking.createdAt
                        ? new Date(booking.createdAt).toLocaleString('en-IN', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : 'Recent';

                      return (
                        <tr key={booking.id || idx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 align-top min-w-[130px]">
                            <span className="text-xs font-black text-slate-900 block font-mono">
                              {booking.id}
                            </span>
                            <span className="text-[10px] text-slate-400 font-bold block mt-0.5">
                              {formattedDate}
                            </span>
                            {booking.urgency === 'EMERGENCY' && (
                              <span className="inline-block mt-1 text-[8px] bg-red-100 text-red-700 font-black px-1.5 py-0.5 rounded border border-red-200 uppercase">
                                Urgent
                              </span>
                            )}
                          </td>

                          <td className="px-6 py-4 align-top min-w-[160px]">
                            <span className="text-xs font-black text-slate-900 block">
                              {booking.customerName}
                            </span>
                            <a
                              href={`tel:${booking.phone}`}
                              className="text-[11px] text-blue-600 font-bold block mt-0.5 hover:underline"
                            >
                              +91 {booking.phone}
                            </a>
                            {booking.email && (
                              <span className="text-[9px] text-slate-400 font-medium block truncate max-w-[160px]">
                                {booking.email}
                              </span>
                            )}
                          </td>

                          <td className="px-6 py-4 align-top max-w-[200px]">
                            <span className="inline-flex items-center gap-1 text-[10px] bg-blue-50 text-blue-700 font-black px-2 py-0.5 rounded-md border border-blue-100 uppercase">
                              <MapPin size={10} className="shrink-0" />
                              {booking.selectedLocation || 'Noida Extension'}
                            </span>
                            <p className="text-[11px] text-slate-600 font-semibold leading-snug mt-1.5 line-clamp-2">
                              {booking.address || 'Address pending'}
                            </p>
                          </td>

                          <td className="px-6 py-4 align-top max-w-[220px]">
                            <div className="space-y-1">
                              {(booking.items || []).map((i, itemIdx) => (
                                <div
                                  key={itemIdx}
                                  className="text-[11px] font-bold text-slate-800 flex items-center justify-between"
                                >
                                  <span className="truncate pr-2">• {i.serviceName}</span>
                                  <span className="text-[10px] text-slate-400 font-black shrink-0">
                                    x{i.quantity}
                                  </span>
                                </div>
                              ))}
                            </div>
                            {booking.problemDescription && (
                              <p className="text-[10px] text-amber-700 bg-amber-50 border border-amber-200 rounded p-1 mt-1 font-medium italic">
                                Note: {booking.problemDescription}
                              </p>
                            )}
                          </td>

                          <td className="px-6 py-4 align-top min-w-[140px]">
                            <span className="text-xs font-bold text-slate-800 block">
                              {booking.dateTime || 'Not specified'}
                            </span>
                          </td>

                          <td className="px-6 py-4 align-top min-w-[90px]">
                            <span className="text-xs font-black text-slate-900 font-mono block">
                              ₹{(booking.subtotal || 0).toLocaleString('en-IN')}
                            </span>
                          </td>

                          <td className="px-6 py-4 align-top min-w-[110px]">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider inline-flex items-center space-x-1.5 ${
                                booking.status === 'Completed'
                                  ? 'bg-green-50 border border-green-200 text-green-700'
                                  : booking.status === 'Cancelled'
                                    ? 'bg-red-50 border border-red-200 text-red-700'
                                    : 'bg-blue-50 border border-blue-200 text-blue-700 animate-pulse'
                              }`}
                            >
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

      {activeTab === 'reviews' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white border border-slate-200 p-5 rounded-3xl shadow-xs">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase">Customer Reviews Log</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                Offline reviews tracker and rating logs
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddReviewModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs cursor-pointer flex items-center space-x-2"
            >
              <Plus size={14} />
              <span>Log Offline Review</span>
            </button>
          </div>

          <div className="space-y-4">
            {reviews.map((rev, idx) => (
              <div
                key={rev.id || idx}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase">{rev.name}</h4>
                    <span className="text-[9px] text-slate-450 font-bold uppercase tracking-wider block mt-0.5">
                      Service: {rev.service} • Logged: {rev.date}
                    </span>
                  </div>
                  <div className="flex items-center space-x-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} fill={s <= rev.rating ? 'currentColor' : 'none'} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-650 font-medium leading-relaxed italic">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'areas' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-black text-slate-900 uppercase">Active Service Areas</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
              Managed directly in code via <code>frontend/src/config/brand.ts</code>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 flex items-center space-x-2 text-xs font-extrabold text-slate-800"
              >
                <MapPin size={12} className="text-blue-500" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Review Modal */}
      {showAddReviewModal && (
        <div className="fixed inset-0 bg-slate-900/50 md:backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-md p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black text-slate-900 uppercase">Log Offline Review</h3>
              <button
                type="button"
                onClick={() => setShowAddReviewModal(false)}
                className="text-slate-400 hover:text-slate-950 font-black cursor-pointer"
              >
                ×
              </button>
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
                  onChange={(e) =>
                    setNewReview({ ...newReview, rating: parseInt(e.target.value, 10) || 5 })
                  }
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
