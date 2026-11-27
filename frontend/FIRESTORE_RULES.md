# Firestore Security Rules Configuration

Copy and paste the rules block below into your **Firestore Database -> Rules** tab on the Firebase Console (or deploy via `firebase deploy --only firestore:rules`) to secure your database collections in production.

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
        request.auth.token.email != null &&
        (request.auth.token.email == 'kaushindrasingh04@gmail.com' ||
         request.auth.token.email == 'kselectrical004@gmail.com' ||
         exists(/databases/$(database)/documents/admins/$(request.auth.token.email)));
    }

    function isTechnician() {
      return isAuthenticated() && request.auth.token.email != null && (
        (request.auth.token.email.matches('^[0-9]{10}@kselectrical\\.in$') &&
         exists(/databases/$(database)/documents/technicians/$(request.auth.token.email.split('@')[0]))) ||
        exists(/databases/$(database)/documents/technicians/$(request.auth.token.email))
      );
    }

    function isPhoneOwner(phone) {
      return isAuthenticated() && (
        (request.auth.token.email != null && request.auth.token.email == (phone + '@kselectrical.in')) ||
        (request.auth.token.phone_number != null &&
          (request.auth.token.phone_number == phone || request.auth.token.phone_number == ('+91' + phone)))
      );
    }

    function isBookingOwner() {
      return isAuthenticated() && (
        ('phone' in resource.data && resource.data.phone is string && (
          (request.auth.token.email != null && (
            request.auth.token.email == (resource.data.phone + '@kselectrical.in') ||
            ('+91' + request.auth.token.email) == (resource.data.phone + '@kselectrical.in')
          )) ||
          (request.auth.token.phone_number != null && (
            request.auth.token.phone_number == resource.data.phone ||
            request.auth.token.phone_number == ('+91' + resource.data.phone)
          ))
        )) ||
        ('email' in resource.data && resource.data.email is string &&
         request.auth.token.email != null &&
         resource.data.email == request.auth.token.email)
      );
    }

    function isOrderOwner() {
      return isAuthenticated() &&
        'phone' in resource.data && resource.data.phone is string && (
          (request.auth.token.email != null && (
            request.auth.token.email == (resource.data.phone + '@kselectrical.in') ||
            ('+91' + request.auth.token.email) == (resource.data.phone + '@kselectrical.in')
          )) ||
          (request.auth.token.phone_number != null && (
            request.auth.token.phone_number == resource.data.phone ||
            request.auth.token.phone_number == ('+91' + resource.data.phone)
          ))
        );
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
      allow read: if isAdmin() || isPhoneOwner(phone);
      allow create: if isAdmin() || isPhoneOwner(phone) ||
        (phone.matches('^[0-9]{10}$') &&
         request.resource.data.phone == phone &&
         request.resource.data.keys().hasAll(['name', 'phone']) &&
         request.resource.data.name is string &&
         request.resource.data.name.size() > 0);
      allow update: if isAdmin() || isPhoneOwner(phone);
      allow delete: if isAdmin();
    }

    // ─── Bookings (Online Reservations) ─────────────────────────────────────
    match /bookings/{bookingId} {
      allow create: if isAdmin() ||
        (request.resource.data.keys().hasAll(['id', 'customerName', 'phone', 'status', 'createdAt']) &&
         request.resource.data.status == 'Pending' &&
         request.resource.data.customerName is string &&
         request.resource.data.phone is string &&
         request.resource.data.subtotal is number &&
         request.resource.data.subtotal >= 0);
      allow read: if isAdmin() || isTechnician() || isBookingOwner();
      allow update: if isAdmin() || isTechnician();
      allow delete: if isAdmin();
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
      allow read: if true;
      allow create: if isAdmin() ||
        (request.resource.data.keys().hasAll(['name', 'rating', 'comment']) &&
         request.resource.data.rating is number &&
         request.resource.data.rating >= 1 &&
         request.resource.data.rating <= 5 &&
         request.resource.data.name is string &&
         request.resource.data.name.size() > 0 &&
         request.resource.data.comment is string &&
         request.resource.data.comment.size() > 0);
      allow update, delete: if isAdmin();
    }

    // ─── Contact Queries / Callback Leads ───────────────────────────────────
    match /contact_queries/{document} {
      allow create: if request.resource.data.keys().hasAll(['name', 'phone', 'message']) &&
        request.resource.data.name is string &&
        request.resource.data.phone is string;
      allow read, update, delete: if isAdmin();
    }

    // ─── Marketplace ─────────────────────────────────────────────────────────
    match /products/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /orders/{document} {
      allow create: if isAdmin() ||
        (request.resource.data.keys().hasAll(['id', 'customerName', 'phone', 'items', 'totalAmount', 'status', 'paymentStatus']) &&
         request.resource.data.status == 'Pending' &&
         request.resource.data.paymentStatus in ['Pending', 'Failed'] &&
         request.resource.data.totalAmount is number &&
         request.resource.data.totalAmount >= 0);
      allow read: if isAdmin() || isOrderOwner();
      allow update, delete: if isAdmin();
    }

    // ─── Admin Management & Audit / System Logs ─────────────────────────────
    match /admins/{email} {
      allow read, write: if isAdmin();
    }

    match /audit_logs/{document} {
      allow read, write: if isAdmin();
    }

    match /admin_logs/{document} {
      allow read, create: if isAdmin();
      allow update, delete: if isAdmin();
    }

    match /price_history/{document} {
      allow read, write: if isAdmin();
    }

    match /technicians/{docId} {
      allow read: if isAdmin() || (isAuthenticated() && (
        docId == request.auth.token.email ||
        ('phone' in resource.data && resource.data.phone is string &&
         request.auth.token.email != null &&
         request.auth.token.email == (resource.data.phone + '@kselectrical.in')) ||
        ('email' in resource.data && resource.data.email is string &&
         request.auth.token.email != null &&
         resource.data.email == request.auth.token.email)
      ));
      allow create, update, delete: if isAdmin();
    }

    match /job_applications/{document} {
      allow create: if request.resource.data.keys().hasAll(['name', 'phone', 'role']) &&
        request.resource.data.name is string &&
        request.resource.data.phone is string;
      allow read, update, delete: if isAdmin();
    }
  }
}
```
