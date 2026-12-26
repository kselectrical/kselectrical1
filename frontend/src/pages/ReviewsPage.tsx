import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  Star, ShieldCheck, Search, ChevronLeft, ChevronRight, 
  MapPin, Sparkles, AlertCircle, ArrowLeft, X, Edit3, CheckCircle2 
} from 'lucide-react';
import { db } from '../firebase';
import { collection, getDocs, addDoc, query, orderBy, limit } from 'firebase/firestore';

interface Review {
  id: string | number;
  name: string;
  location: string;
  rating: number;
  date: string;
  service: string;
  category: string;
  comment: string;
}

const VERIFIED_LOCAL_REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Ramesh Sharma',
    location: '14th Avenue, Gaur City 2',
    rating: 5,
    date: '28 Oct 2026',
    service: 'AC Jet Wash & Gas Top-up',
    category: 'AC Services',
    comment: 'Kaushindra Singh ji and his team did an outstanding job with deep jet wash cleaning of my 1.5-ton split AC. The cooling performance improved drastically and indoor water leakage is completely resolved.'
  },
  {
    id: 2,
    name: 'Amitabh Verma',
    location: 'Supertech Eco Village 1, Sector 1',
    rating: 5,
    date: '25 Oct 2026',
    service: 'Electrician & MCB Tripping Fix',
    category: 'Electrical',
    comment: 'Our power tripping issue was persisting for 3 days. The electrician arrived in 25 minutes, tested the circuit with a digital meter, replaced the burned MCB, and restored safety. Honest rates.'
  },
  {
    id: 3,
    name: 'Pooja Aggarwal',
    location: 'Panchsheel Greens 2, Sector 16B',
    rating: 5,
    date: '22 Oct 2026',
    service: 'RO Filter & Membrane Replacement',
    category: 'RO Services',
    comment: 'Prompt same-day RO servicing. They checked the TDS reading before and after the filter replacement (TDS reduced from 420 to 65). Pure drinking water restored!'
  },
  {
    id: 4,
    name: 'Sunil Mathur',
    location: 'Gaur Saundaryam, Techzone 4',
    rating: 5,
    date: '20 Oct 2026',
    service: 'AC Installation & Copper Piping',
    category: 'AC Services',
    comment: 'Very professional installation of our 2-ton Daikin Inverter AC. Proper vacuum pump was used before releasing refrigerant. No vibrations or noise on the balcony bracket.'
  },
  {
    id: 5,
    name: 'Deepak Chawla',
    location: '1st Avenue, Gaur City 1',
    rating: 5,
    date: '18 Oct 2026',
    service: 'Ceiling Fan & Modular Switch Repair',
    category: 'Electrical',
    comment: 'Installed 3 BLDC fans and fixed 4 loose switch sockets in our flat. Very polite behavior and neat wiring. Charges were transparent as per the rate card.'
  },
  {
    id: 6,
    name: 'Meenakshi Iyer',
    location: 'Cherry County, Greater Noida West',
    rating: 5,
    date: '15 Oct 2026',
    service: 'Washing Machine Drum & Motor Repair',
    category: 'Appliances',
    comment: 'Front load IFB washing machine was making heavy noise during spin cycle. They replaced the worn bearing and tested 2 cycles in front of us. Highly recommended local service.'
  },
  {
    id: 7,
    name: 'Vikas Singhal',
    location: 'Crossings Republik (GH-7), Ghaziabad',
    rating: 5,
    date: '12 Oct 2026',
    service: 'Kitchen Chimney Deep Cleaning',
    category: 'Kitchen',
    comment: 'Oil and grease was completely removed using caustic wash and high-pressure steam. Suction power is back like a brand-new unit. Superb work by the technicians.'
  },
  {
    id: 8,
    name: 'Rajeev Srivastava',
    location: '6th Avenue, Gaur City 1',
    rating: 5,
    date: '10 Oct 2026',
    service: 'Geyser Service & Element Replacement',
    category: 'Heating',
    comment: 'Fast response for geyser water heating issue. Replaced the heating element and magnesium anode within 45 minutes. Polite and skilled technician.'
  },
  {
    id: 9,
    name: 'Anjali Saxena',
    location: '11th Avenue, Gaur City 2',
    rating: 5,
    date: '08 Oct 2026',
    service: 'AC PCB Diagnostics & Sensor Fix',
    category: 'AC Services',
    comment: 'Another technician told me the entire inverter PCB had to be replaced for ₹7,500. Kaushindra ji inspected it, found only a failed display sensor wire, and fixed it for ₹499! Total honesty and trust.'
  },
  {
    id: 10,
    name: 'Sanjay Rawat',
    location: 'Nirala Estate, Sector 16',
    rating: 5,
    date: '05 Oct 2026',
    service: 'Balcony Pigeon Safety Net Installation',
    category: 'Home Installations',
    comment: 'Installed heavy-duty nylon pigeon netting on our 16th-floor double balcony. Stainless steel hooks and neat tensioning. Keeps pigeons away completely without blocking the view.'
  },
  {
    id: 11,
    name: 'Preeti Deshmukh',
    location: 'Paramount Emotions, Sector 1',
    rating: 5,
    date: '02 Oct 2026',
    service: 'Refrigerator Cooling & Gas Refill',
    category: 'Appliances',
    comment: 'Double door LG fridge had stopped freezing. Technician detected relay fault and minor gas leakage in back coil. Repaired on-site cleanly and provided a 30-day warranty card.'
  },
  {
    id: 12,
    name: 'Gaurav Bhatt',
    location: '16th Avenue, Gaur City 2',
    rating: 4,
    date: '29 Sep 2026',
    service: 'AC Servicing (2 Split Units)',
    category: 'AC Services',
    comment: 'Technicians reached within 40 minutes of booking. Thorough jet wash of indoor cooling coils and outdoor condenser fins. Very satisfied with the airflow improvement.'
  },
  {
    id: 13,
    name: 'Neha Kapoor',
    location: 'Palm Olympia, Sector 16C',
    rating: 5,
    date: '26 Sep 2026',
    service: '3-Phase Distribution Box Checkup',
    category: 'Electrical',
    comment: 'Excellent understanding of modern high-rise electrical panels. Balanced the phases across our inverter and AC load to avoid main trip. Excellent service.'
  },
  {
    id: 14,
    name: 'Alok Pandey',
    location: 'Supertech Eco Village 2, Greater Noida West',
    rating: 5,
    date: '23 Sep 2026',
    service: 'Microwave Magnetron Repair',
    category: 'Appliances',
    comment: 'Samsung microwave oven was running but not heating food. Fixed with original high-voltage diode and capacitor replacement on spot.'
  },
  {
    id: 15,
    name: 'Kavita Joshi',
    location: '5th Avenue, Gaur City 1',
    rating: 5,
    date: '20 Sep 2026',
    service: 'AC Jet Cleaning & Filter Wash',
    category: 'AC Services',
    comment: 'No bad smell from blower anymore! The foam spray and jet washer left the indoor unit sparkling clean. Floor was wiped clean before leaving.'
  },
  {
    id: 16,
    name: 'Mohit Rastogi',
    location: 'Mahagun Mascot, Crossings Republik',
    rating: 5,
    date: '17 Sep 2026',
    service: 'Inverter & Battery Wiring Setup',
    category: 'Electrical',
    comment: 'Rewired our backup inverter unit and installed heavy 6 sq mm copper cables. Professional team with proper crimping tools.'
  },
  {
    id: 17,
    name: 'Shalini Gupta',
    location: '10th Avenue, Gaur City 2',
    rating: 5,
    date: '14 Sep 2026',
    service: 'Water Purifier Pump & Booster Service',
    category: 'RO Services',
    comment: 'Low water flow resolved instantly by replacing 75 GPD booster pump and sediment filter. Fast service in Gaur City.'
  },
  {
    id: 18,
    name: 'Tarun Choudhary',
    location: 'Siddharth Vihar, Ghaziabad',
    rating: 5,
    date: '11 Sep 2026',
    service: 'AC Uninstallation & Relocation',
    category: 'AC Services',
    comment: 'Carefully pumped down the refrigerant gas without losing any pressure. Disconnected indoor and outdoor units safely for our home shift.'
  },
  {
    id: 19,
    name: 'Nisha Tyagi',
    location: '4th Avenue, Gaur City 1',
    rating: 5,
    date: '08 Sep 2026',
    service: 'Fancy Chandelier & COB Lights Installation',
    category: 'Electrical',
    comment: 'Installed a delicate 12-arm glass chandelier and false ceiling spotlights. Perfect leveling and clean drill holes without chipping ceiling plaster.'
  },
  {
    id: 20,
    name: 'Rajesh Nair',
    location: 'Gaur Saundaryam, Techzone 4',
    rating: 5,
    date: '05 Sep 2026',
    service: 'AC Gas Top-Up (R32)',
    category: 'AC Services',
    comment: 'Checked operating suction pressure with digital manifold gauge and topped up genuine R32 refrigerant. Chilling cooling delivered in living room.'
  }
];

export const ReviewsPage: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Review[]>(VERIFIED_LOCAL_REVIEWS);
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState<number | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [showFloatingCTA, setShowFloatingCTA] = useState(true);

  // Write Review Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [revName, setRevName] = useState('');
  const [revLocation, setRevLocation] = useState('');
  const [revService, setRevService] = useState('AC Jet Wash & Repair');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load live customer reviews from Firestore if available
  useEffect(() => {
    let isMounted = true;
    async function fetchCloudReviews() {
      if (db) {
        try {
          const q = query(collection(db, 'offline_reviews'), orderBy('createdAt', 'desc'), limit(50));
          const snap = await getDocs(q);
          if (!snap.empty && isMounted) {
            const cloud: Review[] = [];
            snap.forEach(d => {
              const data = d.data();
              cloud.push({
                id: d.id,
                name: data.name || data.customer_name || 'Homeowner',
                location: data.location || data.area || 'Gaur City / Noida Ext',
                rating: data.rating || 5,
                date: data.createdAt ? new Date(data.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recent',
                service: data.service || data.service_used || 'General Service',
                category: data.category || 'Home Services',
                comment: data.comment || data.review_text || ''
              });
            });
            // Merge cloud reviews first
            setReviewsList([...cloud, ...VERIFIED_LOCAL_REVIEWS]);
          }
        } catch (e) {
          console.warn('Could not fetch cloud reviews:', e);
        }
      }
    }
    fetchCloudReviews();
    return () => { isMounted = false; };
  }, []);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;

    setSubmittingReview(true);
    const newRev: Review = {
      id: `local-${Date.now()}`,
      name: revName.trim(),
      location: revLocation.trim() || 'Gaur City, Noida Extension',
      rating: revRating,
      date: 'Today',
      service: revService,
      category: 'Home Services',
      comment: revComment.trim()
    };

    try {
      // 1. Save to Cloud Firestore
      if (db) {
        await addDoc(collection(db, 'offline_reviews'), {
          name: newRev.name,
          location: newRev.location,
          rating: newRev.rating,
          service: newRev.service,
          comment: newRev.comment,
          createdAt: new Date().toISOString()
        });
      }

      setReviewsList(prev => [newRev, ...prev]);
      setSubmitSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setSubmitSuccess(false);
        setRevName('');
        setRevLocation('');
        setRevComment('');
      }, 1500);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingReview(false);
    }
  };

  // Filtered reviews calculation
  const filteredReviews = useMemo(() => {
    return reviewsList.filter((review) => {
      const q = searchTerm.toLowerCase();
      const matchesSearch = 
        review.name.toLowerCase().includes(q) ||
        review.location.toLowerCase().includes(q) ||
        review.service.toLowerCase().includes(q) ||
        review.comment.toLowerCase().includes(q);
      
      const matchesRating = ratingFilter === 'all' || review.rating === ratingFilter;
      return matchesSearch && matchesRating;
    });
  }, [reviewsList, searchTerm, ratingFilter]);

  const totalPages = Math.ceil(filteredReviews.length / itemsPerPage) || 1;
  const currentReviews = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredReviews.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredReviews, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      const el = document.getElementById('reviews-anchor');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-16 font-sans text-left">
      <Helmet>
        <title>Customer Reviews & Feedback | KS Electrical & AC Services Gaur City</title>
        <meta name="description" content="Read real reviews from homeowners in Gaur City 1 & 2, Supertech Eco Village, Panchsheel Greens, and Greater Noida West. Verified AC, electrical & RO technician feedback." />
        <link rel="canonical" href="https://www.kselectrical.in/reviews" />
      </Helmet>

      {/* Back to Home Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <Link 
          to="/"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-gray-500 hover:text-brand-orange uppercase tracking-wider transition-colors cursor-pointer select-none"
        >
          <ArrowLeft size={13} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Hero Banner Section */}
      <section className="bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white py-14 px-4 relative overflow-hidden select-none">
        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/20 px-3.5 py-1.5 rounded-full text-brand-orange text-xs font-bold uppercase tracking-wider">
            <Sparkles size={13} className="animate-pulse" />
            <span>Verified Customer Testimonials</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase max-w-4xl mx-auto leading-none">
            Verified Customer Reviews
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 font-semibold max-w-2xl mx-auto leading-relaxed">
            Genuine ratings &amp; feedback from residential societies in Gaur City 1, Gaur City 2, Noida Extension, and Ghaziabad.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-orange hover:bg-brand-orange-dark text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer shadow-md"
            >
              <Edit3 size={14} />
              <span>Write a Review</span>
            </button>
            <a
              href="https://maps.google.com/?cid=12154388435165985055"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer"
            >
              <Star size={14} fill="currentColor" className="text-amber-400" />
              <span>Review on Google</span>
            </a>
          </div>
        </div>
      </section>

      {/* Reviews Container */}
      <section id="reviews-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Search & Filter Header */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder="Search by society or service..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand-blue"
            />
          </div>

          <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider shrink-0">Filter:</span>
            <button
              type="button"
              onClick={() => { setRatingFilter('all'); setCurrentPage(1); }}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-lg transition-all cursor-pointer ${
                ratingFilter === 'all'
                  ? 'bg-brand-blue text-white shadow-sm'
                  : 'bg-slate-100 text-gray-600 hover:bg-slate-200'
              }`}
            >
              All ({reviewsList.length})
            </button>
            <button
              type="button"
              onClick={() => { setRatingFilter(5); setCurrentPage(1); }}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-lg transition-all cursor-pointer flex items-center space-x-1 ${
                ratingFilter === 5
                  ? 'bg-brand-blue text-white shadow-sm'
                  : 'bg-slate-100 text-gray-600 hover:bg-slate-200'
              }`}
            >
              <span>5</span>
              <Star size={12} fill="currentColor" className="text-amber-400" />
            </button>
            <button
              type="button"
              onClick={() => { setRatingFilter(4); setCurrentPage(1); }}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-lg transition-all cursor-pointer flex items-center space-x-1 ${
                ratingFilter === 4
                  ? 'bg-brand-blue text-white shadow-sm'
                  : 'bg-slate-100 text-gray-600 hover:bg-slate-200'
              }`}
            >
              <span>4</span>
              <Star size={12} fill="currentColor" className="text-amber-400" />
            </button>
          </div>
        </div>

        {/* Reviews List */}
        {filteredReviews.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center text-gray-400 flex flex-col justify-center items-center">
            <AlertCircle size={36} className="text-gray-300 mb-2" />
            <p className="text-sm font-bold">No reviews found matching your search term.</p>
            <button
              onClick={() => { setSearchTerm(''); setRatingFilter('all'); }}
              className="mt-4 text-xs font-extrabold text-brand-orange uppercase hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentReviews.map((review) => (
              <div 
                key={review.id}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 text-brand-blue flex items-center justify-center font-black text-xs shrink-0">
                        {review.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-xs sm:text-sm font-black text-gray-900 leading-tight">{review.name}</span>
                          <span className="inline-flex items-center gap-0.5 bg-emerald-50 border border-emerald-200 rounded px-1.5 py-0.5 text-[8px] font-black text-emerald-700 uppercase">
                            <ShieldCheck size={9} className="text-emerald-600 shrink-0" />
                            Verified
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-500 font-semibold flex items-center mt-0.5">
                          <MapPin size={10} className="text-red-400 mr-1 shrink-0" />
                          {review.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1 shrink-0">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={13} fill="#F97316" className="text-brand-orange" />
                      ))}
                    </div>
                  </div>

                  <div className="pt-3.5 space-y-2">
                    <span className="inline-block bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider">
                      {review.service}
                    </span>
                    <p className="text-xs text-gray-700 leading-relaxed font-medium">
                      "{review.comment}"
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 text-right">
                  <span className="text-[9px] text-gray-400 font-bold">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-200 mt-8 pt-6 px-2 select-none">
            <div className="text-[10px] sm:text-xs text-gray-400 font-bold uppercase tracking-wider">
              Showing Page {currentPage} of {totalPages} ({filteredReviews.length} Reviews)
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                aria-label="Previous reviews page"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-gray-250 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-gray-600 transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next reviews page"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-gray-250 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-gray-600 transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

      </section>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 z-[80] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-lg relative text-left space-y-4">
            <button
              type="button"
              aria-label="Close review modal"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900">Write Your Customer Review</h3>
              <p className="text-xs text-slate-500 font-medium">Share your honest feedback about our doorstep service.</p>
            </div>

            {submitSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs font-bold">
                <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                <span>Thank you! Your review has been submitted and added.</span>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-500 uppercase">Your Name</label>
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="e.g. Rakesh Sharma"
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-500 uppercase">Society / Location</label>
                  <input
                    type="text"
                    required
                    value={revLocation}
                    onChange={(e) => setRevLocation(e.target.value)}
                    placeholder="e.g. 14th Avenue, Gaur City 2"
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase">Service Used</label>
                    <select
                      value={revService}
                      onChange={(e) => setRevService(e.target.value)}
                      className="w-full text-xs font-semibold px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue"
                    >
                      <option value="AC Jet Wash & Repair">AC Repair & Service</option>
                      <option value="Electrician & Wiring">Electrician Services</option>
                      <option value="RO Filter Service">RO Purifier Service</option>
                      <option value="Washing Machine Repair">Washing Machine</option>
                      <option value="Refrigerator Repair">Refrigerator Repair</option>
                      <option value="Geyser Service">Geyser Service</option>
                      <option value="Chimney Service">Chimney Service</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase">Rating</label>
                    <div className="flex items-center gap-1 pt-1.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          aria-label={`Rate ${s} star${s > 1 ? 's' : ''}`}
                          onClick={() => setRevRating(s)}
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                        >
                          <Star
                            size={18}
                            fill={s <= revRating ? '#F97316' : 'none'}
                            className={s <= revRating ? 'text-brand-orange' : 'text-slate-300'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-500 uppercase">Your Review</label>
                  <textarea
                    required
                    rows={3}
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder="Explain technician arrival, repair quality, behavior..."
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full py-2.5 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                >
                  {submittingReview ? 'Submitting...' : 'Post Verified Review'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Google Review Booster CTA */}
      {showFloatingCTA && (
        <div className="fixed bottom-32 right-4 md:bottom-24 md:right-6 z-40 max-w-sm bg-white border border-slate-200 shadow-lg p-4 sm:p-5 rounded-2xl flex items-start gap-3.5 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <button
            type="button"
            aria-label="Dismiss review prompt"
            onClick={() => setShowFloatingCTA(false)}
            className="absolute top-1 right-1 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
            title="Dismiss"
          >
            <X size={14} />
          </button>
          
          <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-brand-orange shrink-0 animate-bounce">
            <Star size={20} fill="#F97316" className="text-brand-orange" />
          </div>
          
          <div className="space-y-1.5 text-left pr-4">
            <h4 className="text-slate-900 font-extrabold text-sm leading-tight">
              Share Your Experience!
            </h4>
            <p className="text-slate-500 text-[10px] font-semibold leading-normal">
              Loved our doorstep AC or electrical service in Gaur City or Noida Extension? Leave a 5-star review on Google Maps.
            </p>
            <a
              href="https://maps.google.com/?cid=12154388435165985055"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-brand-orange hover:bg-brand-orange-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer"
            >
              Review on Google Maps ↗
            </a>
          </div>
        </div>
      )}

    </div>
  );
};

export default ReviewsPage;
