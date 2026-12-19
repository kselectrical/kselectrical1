import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  collection, doc, getDoc, getDocs, setDoc, deleteDoc, writeBatch,
  query, where
} from 'firebase/firestore';
import { 
  getAuth, GoogleAuthProvider, signOut
} from 'firebase/auth';
import type { TechnicalService } from './types';
import type { BusinessConfig } from './data';

export interface BookingData {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  selectedLocation: string;
  dateTime: string;
  items: {
    serviceId: string;
    serviceName: string;
    price: number;
    quantity: number;
    brand?: string;
    gstRate?: number;
  }[];
  subtotal: number;
  status: 'Pending' | 'Completed' | 'Cancelled';
  createdAt: string;
  urgency?: 'ROUTINE' | 'EMERGENCY' | string;
  email?: string;
  termsAndConditions?: string;
  problemDescription?: string;
  photoBase64?: string;
  sourceType?: 'booking' | 'invoice';
}

export interface CustomerUser {
  name: string;
  phone: string;
  email?: string;
  photoUrl?: string;
  address: string;
  serviceHistory: {
    serviceId: string;
    serviceName: string;
    date: string;
    price: number;
    source?: 'booking' | 'invoice';
    referenceId?: string;
  }[];
  lastBookingDate: string;
  lastInvoiceDate?: string;
  totalBookings: number;
  totalInvoices?: number;
  recordType?: 'booking' | 'invoice' | 'both';
  lastSource?: 'booking' | 'invoice';
  joinedAt: string;
}

export interface AuditLog {
  id: string;
  action: string;      // e.g., 'service_created', 'service_edited', 'service_deleted', 'price_changed', 'invoice_created', 'branding_changed'
  details: string;
  changedBy: string;   // admin email
  timestamp: string;
}

export interface PriceHistory {
  id: string;
  serviceId: string;
  serviceName: string;
  oldPrice: number;
  newPrice: number;
  changedBy: string;
  dateTime: string;
}

export interface InvoiceHistory {
  id: string;
  invoiceNumber: string;
  customerDetails: {
    name: string;
    phone: string;
    address: string;
    selectedLocation: string;
  };
  items: {
    serviceId: string;
    serviceName: string;
    price: number;
    quantity: number;
    brand?: string;
  }[];
  totalAmount: number;
  generatedDate: string;
  pdfMetadata: {
    printDate: string;
    operatorIdentity: string;
  };
}

export interface AdminLog {
  id: string;
  adminEmail: string;
  action: string;
  timestamp: string;
  deviceInfo: string;
}

export interface CategoryData {
  id: string;
  name: string;
  desc: string;
  img: string;
  label: string;
}

// Check if Firebase credentials are fully configured in environmental variables
export const isFirebaseConfigured = !!(
  import.meta.env.VITE_FIREBASE_PROJECT_ID && 
  import.meta.env.VITE_FIREBASE_PROJECT_ID !== 'your-project-id' &&
  import.meta.env.VITE_FIREBASE_PROJECT_ID !== 'YOUR_PROJECT_ID' &&
  !import.meta.env.VITE_FIREBASE_PROJECT_ID.startsWith('YOUR_') &&
  import.meta.env.VITE_FIREBASE_API_KEY &&
  import.meta.env.VITE_FIREBASE_API_KEY !== 'YOUR_API_KEY_HERE' &&
  import.meta.env.VITE_FIREBASE_API_KEY !== 'YOUR_FIREBASE_API_KEY' &&
  !import.meta.env.VITE_FIREBASE_API_KEY.startsWith('YOUR_')
);

// Asset path resolver for subdirectory hosting (e.g. GitHub Pages) & automatic path normalization
export const getAssetPath = (path: string): string => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:')) return path;

  let cleanPath = path;

  // Auto-correct outdated extension (.jpg, .png, .jpeg -> .webp for service assets)
  if (cleanPath.includes('/services/') || cleanPath.startsWith('/images/')) {
    cleanPath = cleanPath.replace(/\.(jpg|png|jpeg)$/i, '.webp');
  }

  // Only prepend images/services/ if it is a bare relative filename without leading / or images/
  if (!cleanPath.startsWith('/') && !cleanPath.startsWith('images/')) {
    if (cleanPath.endsWith('.webp') || cleanPath.endsWith('.jpg') || cleanPath.endsWith('.png')) {
      cleanPath = `images/services/${cleanPath.replace(/\.(jpg|png|jpeg)$/i, '.webp')}`;
    }
  }

  const base = import.meta.env.BASE_URL || '/';
  const finalPath = cleanPath.startsWith('/') ? cleanPath.substring(1) : cleanPath;
  
  return base.endsWith('/') ? `${base}${finalPath}` : `${base}/${finalPath}`;
};

/** Helper to recursively remove undefined properties before passing to Firestore setDoc / updateDoc */
export function sanitizeForFirestore<T>(obj: T): T {
  if (obj === null || obj === undefined) return obj;
  if (Array.isArray(obj)) {
    return obj.map(sanitizeForFirestore) as unknown as T;
  }
  if (typeof obj === 'object' && !(obj instanceof Date)) {
    const cleanObj: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (value !== undefined) {
        cleanObj[key] = sanitizeForFirestore(value);
      }
    }
    return cleanObj as T;
  }
  return obj;
};

/** Normalize any phone number format (+91, spaces, dashes) to clean 10 digits */
export const normalizePhone = (phone: string): string => {
  if (!phone) return '';
  const digits = phone.replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
};

import type { Firestore } from 'firebase/firestore';
import type { Auth } from 'firebase/auth';

// Firebase SDK App Instances
let app;
export let db: Firestore | null = null;
export let auth: Auth | null = null;
export let googleProvider: GoogleAuthProvider | null = null;

if (isFirebaseConfigured) {
  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
  };

  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

  // Enable persistent local cache with multi-tab support.
  // Wrapped in try-catch: if IndexedDB is corrupted/blocked (9% JS error rate
  // seen in Clarity), fall back to in-memory Firestore so the app still works.
  try {
    db = initializeFirestore(app, {
      localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager()
      })
    });
    console.log("🔥 Firebase Web Client initialized with Multi-Tab Offline Cache.");
  } catch (indexedDbError) {
    console.warn("⚠️ IndexedDB persistence unavailable (possibly corrupted). Falling back to in-memory Firestore.", indexedDbError);
    try {
      // Fallback: use getFirestore() without persistent cache (already imported above)
      const { getFirestore } = await import('firebase/firestore');
      db = getFirestore(app);
      console.log("🔥 Firebase Web Client initialized in In-Memory (no persistence) mode.");
    } catch (fallbackError) {
      console.error("❌ Firebase Firestore failed to initialize:", fallbackError);
    }
  }

  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
} else {
  console.warn("⚠️ Firebase environment keys are missing. Running in Simulated LocalStorage Database Mode.");
}


export const signOutUser = async (): Promise<void> => {
  if (isFirebaseConfigured && auth) {
    try {
      await signOut(auth);
      console.log("☁️ User signed out from Firebase Auth.");
    } catch (e) {
      console.error("Firebase SignOut error:", e);
    }
  }
};

/* ==========================================
   1. ADMINS COLLECTION & UTILS
   ========================================== */

/**
 * Checks if a specific email exists in the admins database log.
 * If the collection is completely empty, it seeds the first admin.
 */
export const isAdminEmail = async (email: string): Promise<boolean> => {
  if (!email) return false;
  const cleanEmail = email.trim().toLowerCase();

  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, 'admins', cleanEmail);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        return true;
      }
      
      // Only seed primary authorized admin emails if the collection is empty
      const PRIMARY_ADMIN_EMAILS = ['kselectrical004@gmail.com', 'kaushindrasingh04@gmail.com'];
      if (PRIMARY_ADMIN_EMAILS.includes(cleanEmail)) {
        const adminsCol = await getDocs(collection(db, 'admins'));
        if (adminsCol.empty) {
          await setDoc(doc(db, 'admins', cleanEmail), {
            role: 'admin',
            seededAt: new Date().toISOString()
          });
          console.log(`🌱 Auto-seeded primary admin in Firestore: ${cleanEmail}`);
          return true;
        }
      }
    } catch (e) {
      console.error("Firestore Admin check failed:", e);
    }
  }

  // Simulated / Fallback local check
  return cleanEmail === 'kselectrical004@gmail.com' || cleanEmail === 'kaushindrasingh04@gmail.com';
};

/* ==========================================
   2. BRANDING SETTINGS COLLECTION
   ========================================== */

const sanitizeBrandingContacts = (
  rawContacts: string[],
  fallbackContacts: string[] = ['7500012911', '7895321472']
): string[] => {
  const primaryDefault = fallbackContacts[0] || '7500012911';
  const secondaryDefault = fallbackContacts[1] || '7895321472';

  const mapped = rawContacts.map((c) => {
    const digits = String(c || '').replace(/\D/g, '').slice(-10);
    // Replace retired secondary number cached in Firestore/localStorage/IndexedDB
    if (digits.length === 10 && digits.startsWith('9625') && digits.endsWith('4903')) {
      return primaryDefault;
    }
    return c;
  });

  // Upgrade legacy contact ordering where 7895321472 preceded 7500012911
  const cleanFirst = String(mapped[0] || '').replace(/\D/g, '').slice(-10);
  const cleanSecond = String(mapped[1] || '').replace(/\D/g, '').slice(-10);
  if (cleanFirst === secondaryDefault && (cleanSecond === primaryDefault || mapped.length === 1)) {
    return [primaryDefault, secondaryDefault];
  }
  return mapped;
};

/**
 * Normalize BusinessConfig fetched from Firestore/localStorage so retired
 * contact numbers or broken legacy assets never overwrite current defaults.
 */
const normalizeBusinessConfig = (raw: Partial<BusinessConfig>, fallback: BusinessConfig): BusinessConfig => {
  const rawContacts = Array.isArray(raw.contacts) && raw.contacts.length > 0 ? raw.contacts : fallback.contacts;
  const contacts = sanitizeBrandingContacts(rawContacts, fallback.contacts);

  const reviewLink = !raw.reviewLink || raw.reviewLink.includes('reviewthis.biz')
    ? fallback.reviewLink
    : raw.reviewLink;

  const profileUrl = !raw.profileUrl || raw.profileUrl === '/profile.png'
    ? fallback.profileUrl
    : raw.profileUrl;

  return {
    ...fallback,
    ...raw,
    contacts,
    reviewLink,
    profileUrl,
    logoUrl: raw.logoUrl || fallback.logoUrl || '/log.png',
    serviceAreas: Array.isArray(raw.serviceAreas) && raw.serviceAreas.length > 0
      ? raw.serviceAreas
      : fallback.serviceAreas,
  };
};

export const loadBusinessConfigFromDb = async (fallback: BusinessConfig): Promise<BusinessConfig> => {
  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, 'branding', 'current_branding');
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        const normalized = normalizeBusinessConfig(snap.data() as Partial<BusinessConfig>, fallback);
        localStorage.setItem('ks_business_config', JSON.stringify(normalized));
        return normalized;
      }
      
      // Seed initial configs only when an authenticated admin session is present
      if (auth?.currentUser) {
        await setDoc(docRef, fallback);
      }
      return fallback;
    } catch (e) {
      console.error("Error loading branding from Firestore:", e);
    }
  }

  // Local fallback
  const local = localStorage.getItem('ks_business_config');
  if (local) {
    try {
      const normalized = normalizeBusinessConfig(JSON.parse(local) as Partial<BusinessConfig>, fallback);
      localStorage.setItem('ks_business_config', JSON.stringify(normalized));
      return normalized;
    } catch (err) {
      console.error(err);
    }
  }
  return fallback;
};

export const saveBusinessConfigToDb = async (config: BusinessConfig): Promise<void> => {
  localStorage.setItem('ks_business_config', JSON.stringify(config));

  if (isFirebaseConfigured && db) {
    try {
      await setDoc(doc(db, 'branding', 'current_branding'), config);
      console.log("☁️ Branding synced to Firestore.");

      // Log to audit_logs
      const activeEmail = auth?.currentUser?.email || 'admin@kselectrical.in';
      const auditRef = doc(collection(db, 'audit_logs'));
      await setDoc(auditRef, {
        id: auditRef.id,
        action: 'branding_changed',
        details: `Updated company branding configuration. Name: ${config.name}, Phone: ${config.contacts[0]}`,
        changedBy: activeEmail,
        timestamp: new Date().toISOString()
      });
      return;
    } catch (e) {
      console.error("Error updating branding in Firestore:", e);
    }
  }
};

/* ==========================================
   3. SERVICES CATALOG & CATEGORIES COLLECTIONS
   ========================================== */

export const loadServicesFromDb = async (initialServices: TechnicalService[]): Promise<TechnicalService[]> => {
  const initialMap = new Map(initialServices.map(s => [s.id, s]));
  const nameMap = new Map(initialServices.map(s => [s.name?.toLowerCase(), s]));

  const getSmartFallbackImage = (serviceName: string = '', category: string = '') => {
    const name = serviceName.toLowerCase();
    const cat = category.toLowerCase();
    if (name.includes('switch') || name.includes('board') || name.includes('modular')) {
      return '/images/services/switchboard-repair-greater-noida.webp';
    }
    if (name.includes('chandelier') || name.includes('light') || cat.includes('light')) {
      return '/images/services/chandelier-installation-noida-extension.webp';
    }
    if (name.includes('fan') || cat.includes('fan')) {
      return '/images/services/ceiling-fan-repair-greater-noida.webp';
    }
    if (name.includes('ac') || cat.includes('ac')) {
      return '/images/services/ac-repair-greater-noida.webp';
    }
    return '/images/services/switchboard-repair-greater-noida.webp';
  };

  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'services'));
      if (!snap.empty) {
        const loaded: TechnicalService[] = [];
        snap.forEach(doc => {
          const s = doc.data() as TechnicalService;
          const fallback = initialMap.get(s.id) || nameMap.get(s.name?.toLowerCase());
          if (fallback) {
            // Preserve admin-edited imageUrl if present; only fill when missing
            if (!s.imageUrl) s.imageUrl = fallback.imageUrl;
            if (!s.code) s.code = fallback.code;
          } else if (!s.imageUrl || !s.imageUrl.startsWith('/images/services/')) {
            s.imageUrl = getSmartFallbackImage(s.name, s.category);
          }
          loaded.push(s);
        });
        // Sort by code safely (handle missing code field)
        return loaded.sort((a, b) => (a.code || a.id).localeCompare(b.code || b.id));
      }
      
      // Auto-seed collection if empty (only when authenticated admin is present)
      if (auth?.currentUser) {
        console.log("🌱 Seeding default services in Firestore via writeBatch...");
        const BATCH_LIMIT = 500;
        const _db = db!;
        for (let i = 0; i < initialServices.length; i += BATCH_LIMIT) {
          const batch = writeBatch(_db);
          const chunk = initialServices.slice(i, i + BATCH_LIMIT);
          chunk.forEach(service => {
            batch.set(doc(_db, 'services', service.id), service);
          });
          await batch.commit();
        }
      }
      return initialServices;
    } catch (e) {
      console.error("Error loading services from Firestore:", e);
    }
  }

  // Local fallback
  const local = localStorage.getItem('ks_services');
  if (local) {
    try {
      const parsed = JSON.parse(local) as TechnicalService[];
      return parsed.map(s => {
        const fallback = initialMap.get(s.id) || nameMap.get(s.name?.toLowerCase());
        if (fallback) {
          s.imageUrl = fallback.imageUrl;
        } else if (!s.imageUrl || !s.imageUrl.startsWith('/images/services/')) {
          s.imageUrl = getSmartFallbackImage(s.name, s.category);
        }
        return s;
      });
    } catch (err) {
      console.error(err);
    }
  }
  return initialServices;
};

export const loadCategoriesFromDb = async (): Promise<CategoryData[]> => {
  const defaultCats: CategoryData[] = [
    { id: 'AC Services', name: 'AC Services', desc: 'Gas leaks, jet cleaning & install', img: '/ac_service.webp', label: 'AC Services' },
    { id: 'Electrician Services', name: 'Electrician Services', desc: 'Wiring, MCBs, lighting fitting', img: '/electrical_safety_service.webp', label: 'Electrician Services' },
    { id: 'Appliance Repair', name: 'RO & Appliance Repair', desc: 'RO servicing, fridges & geysers', img: '/refrigerator_service.webp', label: 'RO & Appliance Repair' },
    { id: 'Home Installations', name: 'Home Installations', desc: 'Chimney wash, balcony nets, locks', img: '/geyser_service.webp', label: 'Home Installations' }
  ];

  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'categories'));
      if (!snap.empty) {
        const loaded: CategoryData[] = [];
        snap.forEach(doc => {
          loaded.push(doc.data() as CategoryData);
        });
        return loaded;
      }
      
      // Auto-seed categories — single atomic writeBatch commit (authenticated admin only)
      if (auth?.currentUser) {
        console.log("🌱 Seeding default categories in Firestore via writeBatch...");
        const _catDb = db!;
        const catBatch = writeBatch(_catDb);
        defaultCats.forEach(cat => {
          catBatch.set(doc(_catDb, 'categories', cat.id), cat);
        });
        await catBatch.commit();
      }
      return defaultCats;
    } catch (e) {
      console.error("Error loading categories from Firestore:", e);
    }
  }
  return defaultCats;
};

/**
 * Updates services catalog and logs changes in the 'price_history' and 'audit_logs' collections.
 */
export const saveServicesToDb = async (services: TechnicalService[]): Promise<void> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'services'));
      const oldServicesMap = new Map<string, TechnicalService>();
      snap.forEach(doc => {
        const data = doc.data() as TechnicalService;
        oldServicesMap.set(data.id, data);
      });

      const activeEmail = auth?.currentUser?.email || 'admin@kselectrical.in';
      const newIds = new Set(services.map(s => s.id));

      // 2. Scan for creations, edits, and price changes
      for (const newSrv of services) {
        const oldSrv = oldServicesMap.get(newSrv.id);
        
        if (!oldSrv) {
          // Log service creation
          const auditRef = doc(collection(db, 'audit_logs'));
          await setDoc(auditRef, {
            id: auditRef.id,
            action: 'service_created',
            details: `Created new service: ${newSrv.name} (${newSrv.code}) with price ₹${newSrv.price}`,
            changedBy: activeEmail,
            timestamp: new Date().toISOString()
          });
        } else {
          // Check for price edits
          if (oldSrv.price !== newSrv.price) {
            // Write to price_history collection
            const priceRef = doc(collection(db, 'price_history'));
            await setDoc(priceRef, {
              id: priceRef.id,
              serviceId: newSrv.id,
              serviceName: newSrv.name,
              oldPrice: oldSrv.price,
              newPrice: newSrv.price,
              changedBy: activeEmail,
              dateTime: new Date().toISOString()
            });

            // Log price change in audit_logs collection
            const auditRef = doc(collection(db, 'audit_logs'));
            await setDoc(auditRef, {
              id: auditRef.id,
              action: 'price_changed',
              details: `Changed price of ${newSrv.name} from ₹${oldSrv.price} to ₹${newSrv.price}`,
              changedBy: activeEmail,
              timestamp: new Date().toISOString()
            });
            console.log(`📝 Price history & audit logged: ${newSrv.name} (₹${oldSrv.price} -> ₹${newSrv.price})`);
          } else if (JSON.stringify(oldSrv) !== JSON.stringify(newSrv)) {
            // Log general edit in audit_logs collection
            const auditRef = doc(collection(db, 'audit_logs'));
            await setDoc(auditRef, {
              id: auditRef.id,
              action: 'service_edited',
              details: `Edited service parameters for ${newSrv.name} (${newSrv.code})`,
              changedBy: activeEmail,
              timestamp: new Date().toISOString()
            });
          }
        }
        
        // Save/Update in Firestore
        await setDoc(doc(db, 'services', newSrv.id), newSrv);
      }

      // 3. Scan for deleted services to remove them from Firestore
      for (const oldId of oldServicesMap.keys()) {
        if (!newIds.has(oldId)) {
          const oldSrv = oldServicesMap.get(oldId);
          await deleteDoc(doc(db, 'services', oldId));
          
          // Log deletion in audit_logs collection
          const auditRef = doc(collection(db, 'audit_logs'));
          await setDoc(auditRef, {
            id: auditRef.id,
            action: 'service_deleted',
            details: `Deleted service: ${oldSrv?.name || oldId} (${oldSrv?.code || ''})`,
            changedBy: activeEmail,
            timestamp: new Date().toISOString()
          });
          console.log(`🗑️ Removed deleted service ${oldId} from Firestore.`);
        }
      }
      return;
    } catch (e) {
      console.error("Error saving services to Firestore:", e);
    }
  }

  // Local fallback
  localStorage.setItem('ks_services', JSON.stringify(services));
};

/* ==========================================
   4. BOOKINGS COLLECTION (Online Reservations)
   ========================================== */

export const saveBookingToCloud = async (booking: Omit<BookingData, 'id' | 'createdAt' | 'status'>): Promise<BookingData> => {
  const newBooking: BookingData = {
    ...booking,
    id: `BK-${Date.now().toString().slice(-6)}${Math.floor(100 + Math.random() * 900)}`,
    sourceType: 'booking',
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  if (!isFirebaseConfigured || !db) {
    throw new Error('Booking database is not configured or unavailable.');
  }

  try {
    // 1. Save booking to 'bookings' collection
    await setDoc(doc(db, 'bookings', newBooking.id), sanitizeForFirestore(newBooking));
    console.log(`☁️ Booking ${newBooking.id} saved to Firestore (Online Request).`);
    
    // 2. Create/Update Customer Record in 'Customers' collection (best-effort so guest repeat-update rule never blocks booking)
    const phoneKey = normalizePhone(newBooking.phone);
    if (phoneKey) {
      try {
        const custRef = doc(db, 'Customers', phoneKey);
        let existingData: CustomerUser | null = null;
        try {
          const custSnap = await getDoc(custRef);
          if (custSnap.exists()) {
            existingData = custSnap.data() as CustomerUser;
          }
        } catch (readErr) {
          console.warn("Could not read customer pre-check, will merge directly:", readErr);
        }
        
        const newServiceItems = newBooking.items.map(item => ({
          serviceId: item.serviceId,
          serviceName: item.serviceName,
          date: newBooking.createdAt,
          price: item.price,
          source: 'booking' as const,
          referenceId: newBooking.id
        }));

        const activeEmail = auth?.currentUser?.email || '';
        const currentBookings = (existingData?.totalBookings || 0) + 1;
        const currentInvoices = existingData?.totalInvoices || 0;
        const recordType: 'booking' | 'invoice' | 'both' = currentInvoices > 0 ? 'both' : 'booking';

        const fullCustomer: CustomerUser = {
          name: newBooking.customerName || existingData?.name || 'Customer',
          phone: phoneKey,
          ...(activeEmail && { email: activeEmail }),
          address: newBooking.address && !newBooking.address.includes('pending')
            ? newBooking.address
            : (existingData?.address || newBooking.address || ''),
          serviceHistory: [...(existingData?.serviceHistory || []), ...newServiceItems],
          lastBookingDate: newBooking.createdAt,
          totalBookings: currentBookings,
          totalInvoices: currentInvoices,
          recordType,
          lastSource: 'booking',
          joinedAt: existingData?.joinedAt || new Date().toISOString()
        };

        await setDoc(custRef, sanitizeForFirestore(fullCustomer), { merge: true });
        console.log(`☁️ Customer directory record synced for phone: ${phoneKey} (Booking Request)`);
      } catch (custErr) {
        console.warn("Customer directory record sync skipped/failed (booking itself saved):", custErr);
      }
    }

    return newBooking;
  } catch (e) {
    console.error("Error saving booking to Firestore:", e);
    throw e;
  }
};

export const updateBookingStatusInCloud = async (bookingId: string, newStatus: 'Pending' | 'Completed' | 'Cancelled'): Promise<void> => {
  if (isFirebaseConfigured && db) {
    try {
      const activeEmail = auth?.currentUser?.email || 'admin@kselectrical.in';

      const bookingRef = doc(db, 'bookings', bookingId);
      const bookingSnap = await getDoc(bookingRef);
      if (bookingSnap.exists()) {
        await setDoc(bookingRef, { status: newStatus }, { merge: true });
        console.log(`☁️ Booking ${bookingId} status updated to ${newStatus} in Firestore.`);
        
        // Log to audit
        const auditRef = doc(collection(db, 'audit_logs'));
        await setDoc(auditRef, {
          id: auditRef.id,
          action: 'booking_status_changed',
          details: `Updated booking ${bookingId} status to ${newStatus}`,
          changedBy: activeEmail,
          timestamp: new Date().toISOString()
        });
        return;
      }
      
      const invoiceRef = doc(db, 'invoices', bookingId);
      const invoiceSnap = await getDoc(invoiceRef);
      if (invoiceSnap.exists()) {
        await setDoc(invoiceRef, { status: newStatus }, { merge: true });
        console.log(`☁️ Invoice ${bookingId} status updated to ${newStatus} in Firestore.`);
        
        // Log to audit
        const auditRef = doc(collection(db, 'audit_logs'));
        await setDoc(auditRef, {
          id: auditRef.id,
          action: 'invoice_status_changed',
          details: `Updated invoice ${bookingId} status to ${newStatus}`,
          changedBy: activeEmail,
          timestamp: new Date().toISOString()
        });
        return;
      }
    } catch (e) {
      console.error("Error updating booking/invoice status in Firestore:", e);
    }
  }

  // No-op fallback
};

export const getBookingsFromCloud = async (): Promise<BookingData[]> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'bookings'));
      const bookings: BookingData[] = [];
      snap.forEach(doc => {
        const item = doc.data() as BookingData;
        bookings.push({
          ...item,
          id: item.id || doc.id,
          sourceType: 'booking'
        });
      });
      // Sort newest first
      return bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (e) {
      console.error("Error fetching bookings from Firestore:", e);
    }
  }

  // Local fallback
  const local = localStorage.getItem('ks_bookings');
  if (local) {
    try {
      return JSON.parse(local) as BookingData[];
    } catch (err) {
      console.error(err);
    }
  }
  return [];
};

export const getBookingsForCustomerFromCloud = async (phone: string, email?: string): Promise<BookingData[]> => {
  if (isFirebaseConfigured && db) {
    try {
      const bookingsCol = collection(db, 'bookings');
      const cleanPhone = phone.trim();
      
      const queries = [];
      // 1. Query by exact phone number
      if (cleanPhone) {
        queries.push(getDocs(query(bookingsCol, where('phone', '==', cleanPhone))));
        // Also query with country code prefix (+91) if not already present
        if (!cleanPhone.startsWith('+91') && cleanPhone.length === 10) {
          queries.push(getDocs(query(bookingsCol, where('phone', '==', '+91' + cleanPhone))));
        } else if (cleanPhone.startsWith('+91') && cleanPhone.length === 13) {
          queries.push(getDocs(query(bookingsCol, where('phone', '==', cleanPhone.slice(-10)))));
        }
      }
      
      // 2. Query by email if available
      if (email && email.trim()) {
        queries.push(getDocs(query(bookingsCol, where('email', '==', email.trim()))));
      }
      
      const results = await Promise.all(queries);
      const bookingsMap = new Map<string, BookingData>();
      
      results.forEach(snap => {
        snap.forEach(doc => {
          const data = doc.data() as BookingData;
          bookingsMap.set(data.id, data);
        });
      });
      
      const bookings = Array.from(bookingsMap.values());
      // Sort newest first
      return bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (e) {
      console.error("Error fetching customer bookings from Firestore:", e);
    }
  }
  return [];
};

/* ==========================================
   5. INVOICES & INVOICE_HISTORY COLLECTIONS
   ========================================== */

export const saveInvoiceToCloud = async (invoice: BookingData): Promise<void> => {
  const taggedInvoice: BookingData = {
    ...invoice,
    sourceType: 'invoice'
  };

  if (isFirebaseConfigured && db) {
    try {
      // 1. Save to 'invoices'
      await setDoc(doc(db, 'invoices', taggedInvoice.id), sanitizeForFirestore(taggedInvoice));
      console.log(`☁️ Manual Invoice ${taggedInvoice.id} saved to Firestore.`);

      const activeEmail = auth?.currentUser?.email || 'admin@kselectrical.in';

      // 2. Save to 'invoice_history'
      const historyRef = doc(collection(db, 'invoice_history'));
      const historyRecord: InvoiceHistory = {
        id: historyRef.id,
        invoiceNumber: taggedInvoice.id,
        customerDetails: {
          name: taggedInvoice.customerName,
          phone: taggedInvoice.phone,
          address: taggedInvoice.address,
          selectedLocation: taggedInvoice.selectedLocation
        },
        items: taggedInvoice.items,
        totalAmount: taggedInvoice.subtotal,
        generatedDate: taggedInvoice.createdAt,
        pdfMetadata: {
          printDate: new Date().toISOString(),
          operatorIdentity: activeEmail
        }
      };
      await setDoc(historyRef, historyRecord);
      console.log(`☁️ Invoice history record created: ${historyRef.id}`);

      // 3. Create/Update Customer Record in 'Customers' collection
      const phoneKey = normalizePhone(taggedInvoice.phone);
      if (phoneKey) {
        try {
          const custRef = doc(db, 'Customers', phoneKey);
          let existingData: CustomerUser | null = null;
          try {
            const custSnap = await getDoc(custRef);
            if (custSnap.exists()) {
              existingData = custSnap.data() as CustomerUser;
            }
          } catch (readErr) {
            console.warn("Could not read customer pre-check for invoice, will merge:", readErr);
          }
          
          const newServiceItems = taggedInvoice.items.map(item => ({
            serviceId: item.serviceId,
            serviceName: item.serviceName,
            date: taggedInvoice.createdAt,
            price: item.price,
            source: 'invoice' as const,
            referenceId: taggedInvoice.id
          }));

          const currentBookings = existingData?.totalBookings || 0;
          const currentInvoices = (existingData?.totalInvoices || 0) + 1;
          const recordType: 'booking' | 'invoice' | 'both' = currentBookings > 0 ? 'both' : 'invoice';

          const fullCustomer: CustomerUser = {
            name: taggedInvoice.customerName || existingData?.name || 'Customer',
            phone: phoneKey,
            address: taggedInvoice.address || existingData?.address || '',
            serviceHistory: [...(existingData?.serviceHistory || []), ...newServiceItems],
            lastBookingDate: taggedInvoice.createdAt,
            lastInvoiceDate: taggedInvoice.createdAt,
            totalBookings: currentBookings,
            totalInvoices: currentInvoices,
            recordType,
            lastSource: 'invoice',
            joinedAt: existingData?.joinedAt || new Date().toISOString()
          };

          await setDoc(custRef, sanitizeForFirestore(fullCustomer), { merge: true });
          console.log(`☁️ Customer record updated via invoice for phone: ${phoneKey} (Tax Invoice)`);
        } catch (custErr) {
          console.error("Critical: Could not sync customer directory record via invoice:", custErr);
        }
      }

      // 4. Log to 'audit_logs'
      const auditRef = doc(collection(db, 'audit_logs'));
      await setDoc(auditRef, {
        id: auditRef.id,
        action: 'invoice_created',
        details: `Created manual invoice ${taggedInvoice.id} for ${taggedInvoice.customerName} (Total: ₹${taggedInvoice.subtotal})`,
        changedBy: activeEmail,
        timestamp: new Date().toISOString()
      });

      return;
    } catch (e) {
      console.error("Error saving invoice to Firestore:", e);
    }
  }

  // Local fallback
  const currentInvoices = await getInvoicesFromCloud();
  currentInvoices.unshift(taggedInvoice);
  localStorage.setItem('ks_invoices', JSON.stringify(currentInvoices));
};

// ─── Update an existing invoice (edit mode) ─────────────────────────────────
export const updateInvoiceInCloud = async (invoice: BookingData): Promise<void> => {
  const taggedInvoice: BookingData = {
    ...invoice,
    sourceType: 'invoice'
  };

  if (isFirebaseConfigured && db) {
    try {
      const activeEmail = auth?.currentUser?.email || 'admin@kselectrical.in';

      // Overwrite the invoice doc (keeping same ID)
      await setDoc(doc(db, 'invoices', taggedInvoice.id), sanitizeForFirestore(taggedInvoice));
      console.log(`☁️ Invoice ${taggedInvoice.id} updated in Firestore.`);

      // Audit log
      const auditRef = doc(collection(db, 'audit_logs'));
      await setDoc(auditRef, {
        id: auditRef.id,
        action: 'invoice_updated',
        details: `Edited invoice ${taggedInvoice.id} for ${taggedInvoice.customerName} (Total: ₹${taggedInvoice.subtotal})`,
        changedBy: activeEmail,
        timestamp: new Date().toISOString()
      });
    } catch (e) {
      console.error('Error updating invoice in Firestore:', e);
      throw e;
    }
  } else {
    // Local fallback
    const current = await getInvoicesFromCloud();
    const idx = current.findIndex(i => i.id === taggedInvoice.id);
    if (idx !== -1) current[idx] = taggedInvoice;
    localStorage.setItem('ks_invoices', JSON.stringify(current));
  }
};

export const getInvoicesFromCloud = async (): Promise<BookingData[]> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'invoices'));
      const invoices: BookingData[] = [];
      snap.forEach(doc => {
        const item = doc.data() as BookingData;
        invoices.push({
          ...item,
          id: item.id || doc.id,
          sourceType: 'invoice'
        });
      });
      return invoices.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (e) {
      console.error("Error fetching invoices from Firestore:", e);
    }
  }

  // Local fallback
  const local = localStorage.getItem('ks_invoices');
  if (local) {
    try {
      return JSON.parse(local);
    } catch (err) {
      console.error(err);
    }
  }
  return [];
};

/* ==========================================
   6. CUSTOMERS COLLECTION
   ========================================== */

export const saveCustomerToCloud = async (user: {
  name: string;
  phone: string;
  photoUrl?: string;
  address?: string;
  email?: string;
}): Promise<CustomerUser> => {
  const phoneKey = normalizePhone(user.phone);
  const joinedAt = new Date().toISOString();
  
  const customer: CustomerUser = {
    name: user.name,
    phone: phoneKey,
    photoUrl: user.photoUrl || '/profile.webp',
    joinedAt,
    address: user.address || '',
    email: user.email,
    serviceHistory: [],
    totalBookings: 0,
    totalInvoices: 0,
    recordType: 'booking',
    lastBookingDate: joinedAt
  };

  if (isFirebaseConfigured && db && phoneKey) {
    try {
      const docRef = doc(db, 'Customers', phoneKey);
      let existingData: CustomerUser | null = null;
      try {
        const existing = await getDoc(docRef);
        if (existing.exists()) {
          existingData = existing.data() as CustomerUser;
        }
      } catch (readErr) {
        console.warn("Could not read customer pre-check, will merge directly:", readErr);
      }
      
      const currentJoinedAt = existingData?.joinedAt || joinedAt;
      const address = user.address && !user.address.includes('pending')
        ? user.address
        : (existingData?.address || user.address || '');
      const email = user.email || existingData?.email || undefined;
      const serviceHistory = existingData?.serviceHistory || [];
      const totalBookings = existingData?.totalBookings || 0;
      const totalInvoices = existingData?.totalInvoices || 0;
      const lastBookingDate = existingData?.lastBookingDate || currentJoinedAt;
      const finalName = user.name && !user.name.includes('pending')
        ? user.name
        : (existingData?.name || user.name || 'Customer');

      const fullCustomer: CustomerUser = {
        name: finalName,
        phone: phoneKey,
        photoUrl: user.photoUrl || existingData?.photoUrl || '/profile.webp',
        joinedAt: currentJoinedAt,
        address,
        ...(email && { email }),
        serviceHistory,
        totalBookings,
        totalInvoices,
        recordType: existingData?.recordType || (totalInvoices > 0 ? 'invoice' : 'booking'),
        lastBookingDate
      };

      await setDoc(docRef, sanitizeForFirestore(fullCustomer), { merge: true });
      console.log(`☁️ Customer ${phoneKey} synced in Firestore Customers collection.`);
      return fullCustomer;
    } catch (e) {
      console.error("Error saving customer to Firestore:", e);
    }
  }

  return customer;
};

export const getCustomersFromCloud = (): CustomerUser[] => {
  const local = localStorage.getItem('ks_registered_customers');
  if (local) {
    try {
      return JSON.parse(local);
    } catch (e) {
      console.error("Error parsing local customer directory:", e);
    }
  }
  return [];
};

export const getCustomersFromFirestore = async (): Promise<CustomerUser[]> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'Customers'));
      const customers: CustomerUser[] = [];
      snap.forEach(doc => {
        const data = doc.data() as CustomerUser;
        const phone = data.phone || doc.id;
        
        // Count online requests vs invoices from serviceHistory if counters are 0
        const hist = data.serviceHistory || [];
        const bookingItemsCount = hist.filter(s => s.source === 'booking').length;
        const invoiceItemsCount = hist.filter(s => s.source === 'invoice').length;
        
        const bCount = Math.max(data.totalBookings || 0, bookingItemsCount > 0 ? 1 : 0);
        const iCount = Math.max(data.totalInvoices || 0, invoiceItemsCount > 0 ? 1 : 0);
        
        let recordType = data.recordType;
        if (!recordType) {
          if (bCount > 0 && iCount > 0) recordType = 'both';
          else if (iCount > 0) recordType = 'invoice';
          else recordType = 'booking';
        }

        customers.push({
          ...data,
          phone,
          totalBookings: bCount,
          totalInvoices: iCount,
          recordType
        });
      });

      // Sort newest activity first
      return customers.sort((a, b) => {
        const dateA = new Date(a.lastBookingDate || a.lastInvoiceDate || a.joinedAt || 0).getTime();
        const dateB = new Date(b.lastBookingDate || b.lastInvoiceDate || b.joinedAt || 0).getTime();
        return dateB - dateA;
      });
    } catch (e) {
      console.error("Error fetching customers from Firestore:", e);
    }
  }
  
  // Local fallback
  return getCustomersFromCloud();
};

export const getCustomerProfileFromFirestore = async (phone: string): Promise<CustomerUser | null> => {
  const cleanPhone = normalizePhone(phone);
  if (!cleanPhone) return null;

  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, 'Customers', cleanPhone);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data() as CustomerUser;
      }
    } catch (e) {
      console.error("Error fetching single customer profile from Firestore:", e);
    }
  }
  return null;
};

/* ==========================================
   7. LOGS & HISTORY RETRIEVALS
   ========================================== */

export const saveAdminLogToCloud = async (adminEmail: string, action: 'admin_login' | 'admin_logout' | 'admin_refresh'): Promise<void> => {
  const logRecord: AdminLog = {
    id: 'log-' + Math.floor(100000 + Math.random() * 900000),
    adminEmail,
    action,
    timestamp: new Date().toISOString(),
    deviceInfo: navigator.userAgent
  };

  if (isFirebaseConfigured && db) {
    try {
      const logRef = doc(collection(db, 'admin_logs'));
      await setDoc(logRef, { ...logRecord, id: logRef.id });
      console.log(`☁️ Admin log created: ${action} for ${adminEmail}`);
    } catch (e) {
      console.error("Error saving admin log to Firestore:", e);
    }
    return;
  }

  // No-op fallback
};

export const getAuditLogsFromCloud = async (): Promise<AuditLog[]> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'audit_logs'));
      const logs: AuditLog[] = [];
      snap.forEach(doc => {
        logs.push(doc.data() as AuditLog);
      });
      return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    } catch (e) {
      console.error("Error fetching audit logs from Firestore:", e);
    }
  }

  // Local fallback
  const local = localStorage.getItem('ks_audit_logs');
  if (local) {
    try {
      return JSON.parse(local) as AuditLog[];
    } catch (err) {
      console.error(err);
    }
  }
  return [];
};

export const getPriceHistoryFromCloud = async (): Promise<PriceHistory[]> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'price_history'));
      const loaded: PriceHistory[] = [];
      snap.forEach(doc => {
        loaded.push(doc.data() as PriceHistory);
      });
      return loaded.sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());
    } catch (e) {
      console.error("Error fetching price history:", e);
    }
  }

  // Local fallback
  return [];
};

export const getInvoiceHistoryFromCloud = async (): Promise<InvoiceHistory[]> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'invoice_history'));
      const loaded: InvoiceHistory[] = [];
      snap.forEach(doc => {
        loaded.push(doc.data() as InvoiceHistory);
      });
      return loaded.sort((a, b) => new Date(b.generatedDate).getTime() - new Date(a.generatedDate).getTime());
    } catch (e) {
      console.error("Error fetching invoice history:", e);
    }
  }
  return [];
};

export const getAdminLogsFromCloud = async (): Promise<AdminLog[]> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'admin_logs'));
      const loaded: AdminLog[] = [];
      snap.forEach(doc => {
        loaded.push(doc.data() as AdminLog);
      });
      return loaded.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    } catch (e) {
      console.error("Error fetching admin logs:", e);
    }
  }

  // Local fallback
  return [];
};

/* ==========================================
   8. MIGRATION UTILITY
   ========================================== */

export const runMigrationToFirestore = async (): Promise<{ success: boolean; migratedCount: number }> => {
  if (!isFirebaseConfigured || !db) {
    return { success: false, migratedCount: 0 };
  }

  // If already migrated, skip
  if (localStorage.getItem('ks_migration_completed') === 'true') {
    return { success: true, migratedCount: 0 };
  }

  console.log("🚀 Starting LocalStorage to Firestore data migration...");
  let count = 0;

  try {
    // 1. Migrate Branding Configuration (only if not yet seeded in Firestore)
    const localConfig = localStorage.getItem('ks_business_config');
    if (localConfig) {
      const brandingRef = doc(db, 'branding', 'current_branding');
      const existingBranding = await getDoc(brandingRef);
      if (!existingBranding.exists()) {
        const parsed = JSON.parse(localConfig) as Partial<BusinessConfig>;
        if (Array.isArray(parsed.contacts)) {
          parsed.contacts = sanitizeBrandingContacts(parsed.contacts);
        }
        await setDoc(brandingRef, parsed);
        count++;
        console.log("✅ Config migrated.");
      }
    }

    // 2. Migrate Services Catalog
    const localServices = localStorage.getItem('ks_services');
    if (localServices) {
      const parsed = JSON.parse(localServices) as TechnicalService[];
      for (const service of parsed) {
        await setDoc(doc(db, 'services', service.id), service);
        count++;
      }
      console.log(`✅ ${parsed.length} services migrated.`);
    }

    // 3. Migrate Bookings & populate customers
    const localBookings = localStorage.getItem('ks_bookings');
    if (localBookings) {
      const parsed = JSON.parse(localBookings) as BookingData[];
      for (const booking of parsed) {
        await setDoc(doc(db, 'bookings', booking.id), booking);
        count++;
        
        // Populate customer record for booking if possible
        const phoneKey = booking.phone.trim();
        if (phoneKey) {
          const custRef = doc(db, 'Customers', phoneKey);
          const custSnap = await getDoc(custRef);
          const newServiceItems = booking.items.map(item => ({
            serviceId: item.serviceId,
            serviceName: item.serviceName,
            date: booking.createdAt,
            price: item.price
          }));
          if (custSnap.exists()) {
            const existing = custSnap.data() as CustomerUser;
            const updatedHistory = [...(existing.serviceHistory || []), ...newServiceItems];
            await setDoc(custRef, {
              ...existing,
              serviceHistory: updatedHistory,
              totalBookings: (existing.totalBookings || 0) + 1
            }, { merge: true });
          } else {
            await setDoc(custRef, {
              name: booking.customerName,
              phone: phoneKey,
              address: booking.address,
              serviceHistory: newServiceItems,
              lastBookingDate: booking.createdAt,
              totalBookings: 1,
              joinedAt: new Date().toISOString()
            });
          }
        }
      }
      console.log(`✅ ${parsed.length} bookings migrated.`);
    }

    // 4. Migrate Invoices
    const localInvoices = localStorage.getItem('ks_invoices');
    if (localInvoices) {
      const parsed = JSON.parse(localInvoices) as BookingData[];
      for (const invoice of parsed) {
        await setDoc(doc(db, 'invoices', invoice.id), invoice);
        count++;

        // Add history log in invoice_history
        const historyRef = doc(collection(db, 'invoice_history'));
        const historyRecord: InvoiceHistory = {
          id: historyRef.id,
          invoiceNumber: invoice.id,
          customerDetails: {
            name: invoice.customerName,
            phone: invoice.phone,
            address: invoice.address,
            selectedLocation: invoice.selectedLocation
          },
          items: invoice.items,
          totalAmount: invoice.subtotal,
          generatedDate: invoice.createdAt,
          pdfMetadata: {
            printDate: new Date().toISOString(),
            operatorIdentity: 'system_migration'
          }
        };
        await setDoc(historyRef, historyRecord);
        count++;
      }
      console.log(`✅ ${parsed.length} invoices migrated.`);
    }

    // 5. Migrate Registered Customers
    const localCustomers = localStorage.getItem('ks_registered_customers');
    if (localCustomers && db) {
      const parsed = JSON.parse(localCustomers) as Partial<CustomerUser>[];
      for (const customer of parsed) {
        const phoneKey = customer.phone || (customer.email ? customer.email.split('@')[0] : '');
        if (phoneKey) {
          const custRef = doc(db, 'Customers', phoneKey);
          const snap = await getDoc(custRef);
          if (!snap.exists()) {
            await setDoc(custRef, {
              name: customer.name,
              phone: phoneKey,
              email: customer.email,
              photoUrl: customer.photoUrl,
              address: customer.address || 'Address migrated',
              serviceHistory: customer.serviceHistory || [],
              lastBookingDate: customer.lastBookingDate || customer.joinedAt,
              totalBookings: customer.totalBookings || 1,
              joinedAt: customer.joinedAt || new Date().toISOString()
            });
            count++;
          }
        }
      }
      console.log(`✅ ${parsed.length} customers migrated.`);
    }

    // 6. Migrate Audit Logs
    const localAudits = localStorage.getItem('ks_audit_logs');
    if (localAudits && db) {
      const parsed = JSON.parse(localAudits) as Partial<AuditLog & { serviceName?: string; oldPrice?: number; newPrice?: number }>[];
      for (const log of parsed) {
        const docRef = doc(collection(db, 'audit_logs'));
        await setDoc(docRef, {
          id: docRef.id,
          action: log.action || 'price_changed',
          details: log.details || `Price of ${log.serviceName || ''} changed from ₹${log.oldPrice || 0} to ₹${log.newPrice || 0}`,
          changedBy: log.changedBy || 'admin@kselectrical.in',
          timestamp: log.timestamp || new Date().toISOString()
        });
        count++;
      }
      console.log(`✅ ${parsed.length} audit logs migrated.`);
    }

    // Set migration complete
    localStorage.setItem('ks_migration_completed', 'true');
    console.log("🎉 Migration completed successfully!");

    // Clean up old items to stop using localStorage permanently
    localStorage.removeItem('ks_business_config');
    localStorage.removeItem('ks_services');
    localStorage.removeItem('ks_bookings');
    localStorage.removeItem('ks_invoices');
    localStorage.removeItem('ks_registered_customers');
    localStorage.removeItem('ks_audit_logs');
    
    return { success: true, migratedCount: count };
  } catch (e) {
    console.error("❌ Migration failed:", e);
    return { success: false, migratedCount: count };
  }
};

// ─────────────────────────────────────────────────────────────
// MARKETPLACE — Products & Orders
// ─────────────────────────────────────────────────────────────
import type { Product, ProductOrder } from './types';

/** Fetch all products from Firestore with LocalStorage fallback */
export const getProductsFromDb = async (): Promise<Product[]> => {
  let products: Product[] = [];
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'products'));
      if (!snap.empty) {
        products = snap.docs.map(d => ({ id: d.id, ...d.data() } as Product));
        localStorage.setItem('ks_products_catalog', JSON.stringify(products));
        return products;
      }
    } catch (e) {
      console.error('getProductsFromDb error:', e);
    }
  }

  // Local fallback
  const local = localStorage.getItem('ks_products_catalog');
  if (local) {
    try {
      return JSON.parse(local) as Product[];
    } catch (err) {
      console.error(err);
    }
  }
  return products;
};

/** Fetch a single product by ID */
export const getProductById = async (id: string): Promise<Product | null> => {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDoc(doc(db, 'products', id));
      if (snap.exists()) return { id: snap.id, ...snap.data() } as Product;
    } catch (e) {
      console.error('getProductById error:', e);
    }
  }

  const all = await getProductsFromDb();
  return all.find(p => p.id === id) || null;
};

/** Save (create or update) a product — admin only */
export const saveProductToDb = async (product: Product): Promise<boolean> => {
  let cloudSaved = false;
  const updatedProduct = {
    ...product,
    updatedAt: new Date().toISOString(),
  };

  // 1. Attempt Firestore save
  if (isFirebaseConfigured && db) {
    try {
      await setDoc(doc(db, 'products', product.id), updatedProduct);
      cloudSaved = true;
      console.log(`☁️ Product ${product.id} saved in Firestore.`);
    } catch (e) {
      console.error('saveProductToDb Firestore error:', e);
    }
  }

  // 2. Always sync to LocalStorage
  try {
    const existingStr = localStorage.getItem('ks_products_catalog');
    const existingList: Product[] = existingStr ? JSON.parse(existingStr) : [];
    const index = existingList.findIndex(p => p.id === product.id);
    if (index >= 0) {
      existingList[index] = updatedProduct;
    } else {
      existingList.push(updatedProduct);
    }
    localStorage.setItem('ks_products_catalog', JSON.stringify(existingList));
    console.log(`💾 Product ${product.id} saved in LocalStorage.`);
    return true; // Always successful if saved locally or in cloud
  } catch (err) {
    console.error('LocalStorage save error:', err);
    return cloudSaved;
  }
};

/** Delete a product — admin only */
export const deleteProductFromDb = async (id: string): Promise<boolean> => {
  let cloudDeleted = false;
  if (isFirebaseConfigured && db) {
    try {
      await deleteDoc(doc(db, 'products', id));
      cloudDeleted = true;
    } catch (e) {
      console.error('deleteProductFromDb error:', e);
    }
  }

  try {
    const existingStr = localStorage.getItem('ks_products_catalog');
    if (existingStr) {
      let existingList: Product[] = JSON.parse(existingStr);
      existingList = existingList.filter(p => p.id !== id);
      localStorage.setItem('ks_products_catalog', JSON.stringify(existingList));
    }
    return true;
  } catch {
    return cloudDeleted;
  }
};

/** Place a new order */
export const saveOrderToDb = async (order: ProductOrder): Promise<boolean> => {
  let cloudSaved = false;
  const updatedOrder = {
    ...order,
    createdAt: order.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      const sanitizedDoc = sanitizeForFirestore(updatedOrder);
      await setDoc(doc(db, 'orders', order.id), sanitizedDoc);
      cloudSaved = true;

      if (order.phone) {
        const rawPhone = order.phone.trim().replace(/\D/g, '');
        const tenDigits = rawPhone.length >= 10 ? rawPhone.slice(-10) : rawPhone;
        if (tenDigits) {
          try {
            const custRef = doc(db, 'Customers', tenDigits);
            await setDoc(custRef, sanitizeForFirestore({
              name: order.customerName,
              phone: tenDigits,
              address: order.address,
              lastBookingDate: updatedOrder.createdAt
            }), { merge: true });
          } catch (custErr) {
            console.warn('Customer directory sync from order error:', custErr);
          }
        }
      }
    } catch (e) {
      console.error('saveOrderToDb cloud save error:', e);
    }
  }

  try {
    const existingStr = localStorage.getItem('ks_product_orders');
    const existingList: ProductOrder[] = existingStr ? JSON.parse(existingStr) : [];
    const index = existingList.findIndex(o => o.id === order.id);
    if (index >= 0) {
      existingList[index] = updatedOrder;
    } else {
      existingList.unshift(updatedOrder);
    }
    localStorage.setItem('ks_product_orders', JSON.stringify(existingList));
    return true;
  } catch {
    return cloudSaved;
  }
};

/** Get all orders — admin */
export const getAllOrdersFromDb = async (): Promise<ProductOrder[]> => {
  let cloudOrders: ProductOrder[] = [];
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'orders'));
      if (!snap.empty) {
        cloudOrders = snap.docs
          .map(d => ({ id: d.id, ...d.data() } as ProductOrder))
          .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      }
    } catch (e) {
      console.error('getAllOrdersFromDb error:', e);
    }
  }

  const localStr = localStorage.getItem('ks_product_orders');
  let localOrders: ProductOrder[] = [];
  if (localStr) {
    try {
      localOrders = JSON.parse(localStr) as ProductOrder[];
    } catch (err) {
      console.error(err);
    }
  }

  // Merge cloud orders and local orders by ID, with cloud taking precedence
  const mergedMap = new Map<string, ProductOrder>();
  localOrders.forEach(o => { if (o && o.id) mergedMap.set(o.id, o); });
  cloudOrders.forEach(o => { if (o && o.id) mergedMap.set(o.id, o); });

  const finalOrders = Array.from(mergedMap.values()).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  localStorage.setItem('ks_product_orders', JSON.stringify(finalOrders));
  return finalOrders;
};

/** Get orders for a specific customer by phone without leaking global store orders */
export const getOrdersByPhoneFromDb = async (phone: string): Promise<ProductOrder[]> => {
  const rawClean = phone.trim().replace(/\D/g, '');
  const targetTen = rawClean.length >= 10 ? rawClean.slice(-10) : rawClean;

  const orders: ProductOrder[] = [];
  if (isFirebaseConfigured && db) {
    try {
      const ordersCol = collection(db, 'orders');
      const snap = await getDocs(query(ordersCol, where('phone', '==', targetTen)));
      snap.forEach(d => {
        orders.push({ id: d.id, ...d.data() } as ProductOrder);
      });

      if (rawClean !== targetTen) {
        const snapRaw = await getDocs(query(ordersCol, where('phone', '==', rawClean)));
        snapRaw.forEach(d => {
          if (!orders.some(o => o.id === d.id)) {
            orders.push({ id: d.id, ...d.data() } as ProductOrder);
          }
        });
      }

      const snapPlus = await getDocs(query(ordersCol, where('phone', '==', `+91${targetTen}`)));
      snapPlus.forEach(d => {
        if (!orders.some(o => o.id === d.id)) {
          orders.push({ id: d.id, ...d.data() } as ProductOrder);
        }
      });
    } catch (e) {
      console.error('getOrdersByPhoneFromDb query error:', e);
    }
  }

  // Also check local cache if offline or simulating
  const localStr = localStorage.getItem('ks_product_orders');
  if (localStr) {
    try {
      const localOrders = JSON.parse(localStr) as ProductOrder[];
      localOrders.forEach(o => {
        const oClean = (o.phone || '').replace(/\D/g, '');
        const oTen = oClean.length >= 10 ? oClean.slice(-10) : oClean;
        if (oTen === targetTen && !orders.some(existing => existing.id === o.id)) {
          orders.push(o);
        }
      });
    } catch (err) {
      console.error(err);
    }
  }

  return orders.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
};

/** Update order status — admin */
export const updateOrderStatusInDb = async (
  orderId: string,
  status: ProductOrder['status'],
  paymentStatus?: ProductOrder['paymentStatus'],
  screenshotUrl?: string
): Promise<boolean> => {
  let cloudUpdated = false;
  const updates: Partial<ProductOrder> = { status, updatedAt: new Date().toISOString() };
  if (paymentStatus) updates.paymentStatus = paymentStatus;
  if (screenshotUrl) updates.screenshotUrl = screenshotUrl;

  if (isFirebaseConfigured && db) {
    try {
      await setDoc(doc(db, 'orders', orderId), sanitizeForFirestore(updates), { merge: true });
      cloudUpdated = true;
    } catch (e) {
      console.error('updateOrderStatusInDb error:', e);
    }
  }

  try {
    const existingStr = localStorage.getItem('ks_product_orders');
    if (existingStr) {
      let existingList: ProductOrder[] = JSON.parse(existingStr);
      existingList = existingList.map(o => o.id === orderId ? { ...o, ...updates } : o);
      localStorage.setItem('ks_product_orders', JSON.stringify(existingList));
    }
    return true;
  } catch {
    return cloudUpdated;
  }
};

export interface CustomerRecord {
  name?: string;
  phone?: string;
  address?: string;
  email?: string;
  photoUrl?: string;
}

/** Get customer profile by 10-digit phone number from Firestore (only when authenticated) or local session */
export const getCustomerByPhoneFromDb = async (phone: string): Promise<CustomerRecord | null> => {
  const rawClean = phone.trim().replace(/\D/g, '');
  const tenDigits = rawClean.length >= 10 ? rawClean.slice(-10) : rawClean;
  if (!tenDigits || tenDigits.length !== 10) return null;

  // Only query protected Firestore customer/order/booking records when authenticated
  const currentEmail = auth?.currentUser?.email?.toLowerCase() || '';
  const isOwnerOrAdmin = !!(
    auth?.currentUser &&
    (currentEmail === `${tenDigits}@kselectrical.in` ||
     currentEmail === 'kaushindrasingh04@gmail.com' ||
     currentEmail === 'kselectrical004@gmail.com')
  );

  // 1. Check Cloud Firestore Customers collection
  if (isFirebaseConfigured && db && isOwnerOrAdmin) {
    try {
      let docRef = doc(db, 'Customers', tenDigits);
      let docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        docRef = doc(db, 'Customers', `+91${tenDigits}`);
        docSnap = await getDoc(docRef);
      }
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data && (data.name || data.address)) {
          return {
            name: data.name || '',
            phone: tenDigits,
            address: data.address || '',
            email: data.email || `${tenDigits}@kselectrical.in`,
            photoUrl: data.photoUrl || '/profile.webp'
          };
        }
      }
    } catch (e) {
      console.warn('getCustomerByPhoneFromDb firestore lookup error:', e);
    }
  }

  // 2. Check past orders for customer name and address (only when authenticated owner/admin)
  if (isOwnerOrAdmin) {
    try {
      const orders = await getOrdersByPhoneFromDb(tenDigits);
      if (orders && orders.length > 0) {
        const lastOrder = orders[0];
        if (lastOrder.customerName || lastOrder.address) {
          return {
            name: lastOrder.customerName || '',
            phone: tenDigits,
            address: lastOrder.address || '',
            email: `${tenDigits}@kselectrical.in`,
            photoUrl: '/profile.webp'
          };
        }
      }
    } catch (err) {
      console.warn('getCustomerByPhoneFromDb orders lookup error:', err);
    }

    // 3. Check past bookings for customer name and address
    try {
      const bookings = await getBookingsForCustomerFromCloud(tenDigits);
      if (bookings && bookings.length > 0) {
        const lastBooking = bookings[0];
        if (lastBooking.customerName || lastBooking.address) {
          return {
            name: lastBooking.customerName || '',
            phone: tenDigits,
            address: lastBooking.address || '',
            email: lastBooking.email || `${tenDigits}@kselectrical.in`,
            photoUrl: '/profile.webp'
          };
        }
      }
    } catch (err) {
      console.warn('getCustomerByPhoneFromDb bookings lookup error:', err);
    }
  }

  // 4. Check local session
  try {
    const sessionStr = localStorage.getItem('ks_auth_session');
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      if (session?.currentUser?.phone?.replace(/\D/g, '').slice(-10) === tenDigits) {
        return session.currentUser;
      }
    }
  } catch (err) {
    console.warn('localStorage lookup error:', err);
  }

  return null;
};

/**
 * Check if a phone or email belongs to an authorized technician in Firestore
 */
export const isTechnicianUser = async (phone?: string, email?: string): Promise<boolean> => {
  if (!isFirebaseConfigured || !db) return false;
  try {
    const cleanPhone = phone ? phone.replace(/\D/g, '').slice(-10) : '';
    if (cleanPhone) {
      const qPhone = query(collection(db, 'technicians'), where('phone', '==', cleanPhone));
      const snap = await getDocs(qPhone);
      if (!snap.empty) return true;
    }
    if (email) {
      if (email.endsWith('@kselectrical.in')) {
        const emailPhone = email.split('@')[0].replace(/\D/g, '').slice(-10);
        if (emailPhone) {
          const qEmailPhone = query(collection(db, 'technicians'), where('phone', '==', emailPhone));
          const snap2 = await getDocs(qEmailPhone);
          if (!snap2.empty) return true;
        }
      }
      const qEmail = query(collection(db, 'technicians'), where('email', '==', email.toLowerCase()));
      const snap3 = await getDocs(qEmail);
      if (!snap3.empty) return true;
    }
    return false;
  } catch (err) {
    console.warn('isTechnicianUser check failed:', err);
    return false;
  }
};

