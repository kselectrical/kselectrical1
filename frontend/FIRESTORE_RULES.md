# Firestore Security Rules Configuration

Copy and paste the rules block below into your **Firestore Database -> Rules** tab on the Firebase Console to secure your database collections in production.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // ─── Helper Functions ───────────────────────────────────────────────────
    function isAuthenticated() {
      return request.auth != null;
    }

    function isAdmin() {
      return isAuthenticated() &&
        (request.auth.token.email == 'kaushindrasingh04@gmail.com' ||
         request.auth.token.email == 'kselectrical004@gmail.com' ||
         exists(/databases/$(database)/documents/admins/$(request.auth.token.email)));
    }

    // ─── Public Catalog ─────────────────────────────────────────────────────
    match /services/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /categories/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }

    // ─── Branding & Configuration ───────────────────────────────────────────
    match /branding/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /business_config/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }

    // ─── Customer Profiles ──────────────────────────────────────────────────
    match /Customers/{phone} {
      allow read: if isAdmin() || isAuthenticated();
      allow create, update: if true;
      allow delete: if isAdmin();
    }

    // ─── Bookings (Online Reservations) ─────────────────────────────────────
    match /bookings/{bookingId} {
      allow create: if true;
      allow read: if true;
      allow update, delete: if isAdmin();
    }

    // ─── Invoices (Tax Invoices / Bills) ────────────────────────────────────
    match /invoices/{document} {
      allow read, write: if isAdmin();
    }

    match /invoice_history/{document} {
      allow read, write: if isAdmin();
    }

    // ─── Reviews ─────────────────────────────────────────────────────────────
    match /offline_reviews/{document} {
      allow read, create: if true;
      allow update, delete: if isAdmin();
    }

    // ─── Contact Queries / Callback Leads ───────────────────────────────────
    match /contact_queries/{document} {
      allow create: if true;
      allow read, update, delete: if isAdmin();
    }

    // ─── Marketplace ─────────────────────────────────────────────────────────
    match /products/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /orders/{document} {
      allow create: if true;
      allow read: if true;
      allow update, delete: if isAdmin();
    }

    // ─── Admin Management & Audit Logs ──────────────────────────────────────
    match /admins/{email} {
      allow read, write: if isAdmin();
    }

    match /audit_logs/{document} {
      allow read, write: if isAdmin();
    }

    match /price_history/{document} {
      allow read, write: if isAdmin();
    }

    match /technicians/{document} {
      allow create: if true;
      allow read, update, delete: if isAdmin();
    }
  }
}
```
