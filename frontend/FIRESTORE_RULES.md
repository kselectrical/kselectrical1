# Firestore Security Rules Configuration

Copy and paste the rules block below into your **Firestore Database -> Rules** tab on the Firebase Console (or deploy via `firebase deploy --only firestore:rules` after confirming) to secure your database collections in production.

This file is kept in sync with the root `firestore.rules`.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // ─── Helper Functions ───────────────────────────────────────────────────
    function isAuthenticated() {
      return request.auth != null;
    }

    function isEmailVerified() {
      return isAuthenticated() &&
        request.auth.token.email != null &&
        request.auth.token.email_verified == true;
    }

    function hasValidIndianPhone(phone) {
      return phone is string && phone.matches('^[6-9][0-9]{9}$');
    }

    function isAdmin() {
      return isEmailVerified() && (
        request.auth.token.email.lower() == 'kaushindrasingh04@gmail.com' ||
        request.auth.token.email.lower() == 'kselectrical004@gmail.com' ||
        exists(/databases/$(database)/documents/admins/$(request.auth.token.email.lower()))
      );
    }

    function isTechnician() {
      return isEmailVerified() &&
        exists(/databases/$(database)/documents/technicians/$(request.auth.token.email.lower()));
    }

    // Ownership strictly tied to Firebase UID or verified Google email (never spoofable phone@domain)
    function isOwnerByUidOrEmail(data) {
      return isAuthenticated() && (
        ('uid' in data && data.uid is string && data.uid == request.auth.uid) ||
        ('ownerUid' in data && data.ownerUid is string && data.ownerUid == request.auth.uid) ||
        (isEmailVerified() && 'email' in data && data.email is string &&
          data.email.lower() == request.auth.token.email.lower())
      );
    }

    // Technician can access ONLY bookings explicitly assigned to them
    function isAssignedTechnician(data) {
      return isTechnician() && (
        ('assignedTechnicianUid' in data && data.assignedTechnicianUid is string &&
          data.assignedTechnicianUid.size() > 0 &&
          data.assignedTechnicianUid == request.auth.uid) ||
        ('assignedTechnicianEmail' in data && data.assignedTechnicianEmail is string &&
          data.assignedTechnicianEmail.size() > 0 &&
          data.assignedTechnicianEmail.lower() == request.auth.token.email.lower())
      );
    }

    function noSpoofedAssignment(data) {
      return !('assignedTechnicianEmail' in data) &&
        !('assignedTechnicianUid' in data) &&
        !('assignedTechnicianName' in data);
    }

    function emailMatchesTokenIfPresent(data) {
      return !('email' in data) ||
        (isEmailVerified() && data.email is string &&
          data.email.lower() == request.auth.token.email.lower());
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

    // ─── Google-Authenticated User Accounts (UID-keyed) ─────────────────────
    match /users/{uid} {
      allow read: if isAdmin() || (isAuthenticated() && request.auth.uid == uid);
      allow create: if isAdmin() || (
        isAuthenticated() &&
        request.auth.uid == uid &&
        request.resource.data.uid == uid &&
        hasValidIndianPhone(request.resource.data.phone) &&
        (!('role' in request.resource.data) || request.resource.data.role == 'customer') &&
        emailMatchesTokenIfPresent(request.resource.data)
      );
      allow update: if isAdmin() || (
        isAuthenticated() &&
        request.auth.uid == uid &&
        request.resource.data.uid == uid &&
        hasValidIndianPhone(request.resource.data.phone) &&
        (!('role' in request.resource.data) || request.resource.data.role == 'customer') &&
        emailMatchesTokenIfPresent(request.resource.data)
      );
      allow delete: if isAdmin();
    }

    // ─── Customer Profiles ──────────────────────────────────────────────────
    match /Customers/{phone} {
      allow read: if isAdmin() || isOwnerByUidOrEmail(resource.data);
      allow create: if isAdmin() || (
        isAuthenticated() &&
        hasValidIndianPhone(phone) &&
        request.resource.data.phone == phone &&
        request.resource.data.keys().hasAll(['name', 'phone', 'uid']) &&
        request.resource.data.name is string &&
        request.resource.data.name.size() > 0 &&
        request.resource.data.uid == request.auth.uid &&
        emailMatchesTokenIfPresent(request.resource.data)
      );
      allow update: if isAdmin() || (
        isOwnerByUidOrEmail(resource.data) &&
        request.resource.data.phone == resource.data.phone &&
        request.resource.data.uid == request.auth.uid &&
        (!('uid' in resource.data) || resource.data.uid == request.auth.uid) &&
        emailMatchesTokenIfPresent(request.resource.data)
      );
      allow delete: if isAdmin();
    }

    // ─── Bookings (Online Reservations) ─────────────────────────────────────
    match /bookings/{bookingId} {
      allow create: if isAdmin() || (
        request.resource.data.keys().hasAll(['id', 'customerName', 'phone', 'status', 'createdAt', 'subtotal']) &&
        request.resource.data.status == 'Pending' &&
        request.resource.data.customerName is string &&
        request.resource.data.customerName.size() > 0 &&
        hasValidIndianPhone(request.resource.data.phone) &&
        request.resource.data.subtotal is number &&
        request.resource.data.subtotal >= 0 &&
        noSpoofedAssignment(request.resource.data) &&
        (
          (isAuthenticated() &&
            request.resource.data.ownerUid == request.auth.uid &&
            emailMatchesTokenIfPresent(request.resource.data)) ||
          (!isAuthenticated() &&
            !('ownerUid' in request.resource.data) &&
            !('email' in request.resource.data))
        )
      );
      allow read: if isAdmin() || isAssignedTechnician(resource.data) || isOwnerByUidOrEmail(resource.data);
      allow update: if isAdmin() || (
        isAssignedTechnician(resource.data) &&
        request.resource.data.diff(resource.data).affectedKeys()
          .hasOnly(['status', 'beforePhoto', 'afterPhoto', 'paymentMode', 'completedAt', 'updatedAt']) &&
        request.resource.data.status in ['Pending', 'Completed', 'Cancelled']
      ) || (
        isOwnerByUidOrEmail(resource.data) &&
        resource.data.status == 'Pending' &&
        request.resource.data.status == 'Cancelled' &&
        request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status', 'updatedAt'])
      );
      allow delete: if isAdmin();
    }

    // ─── Invoices (Tax Invoices / Bills) ────────────────────────────────────
    match /invoices/{document} {
      allow read, write: if isAdmin();
    }

    match /invoice_history/{document} {
      allow read, write: if isAdmin();
    }

    // ─── Reviews (Public — NO phone/email allowed) ──────────────────────────
    match /offline_reviews/{document} {
      allow read: if true;
      allow create: if isAdmin() || (
        request.resource.data.keys().hasAll(['name', 'rating', 'comment']) &&
        request.resource.data.rating is number &&
        request.resource.data.rating >= 1 &&
        request.resource.data.rating <= 5 &&
        request.resource.data.name is string &&
        request.resource.data.name.size() > 0 &&
        request.resource.data.comment is string &&
        request.resource.data.comment.size() > 0 &&
        !('phone' in request.resource.data) &&
        !('email' in request.resource.data) &&
        !('mobile' in request.resource.data)
      );
      allow update, delete: if isAdmin();
    }

    // ─── Contact Queries / Callback Leads ───────────────────────────────────
    match /contact_queries/{document} {
      allow create: if request.resource.data.keys().hasAll(['name', 'phone', 'message']) &&
        request.resource.data.name is string &&
        request.resource.data.name.size() > 0 &&
        hasValidIndianPhone(request.resource.data.phone) &&
        request.resource.data.message is string &&
        request.resource.data.message.size() > 0;
      allow read, update, delete: if isAdmin();
    }

    // ─── Marketplace ─────────────────────────────────────────────────────────
    match /products/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /orders/{document} {
      allow create: if isAdmin() || (
        request.resource.data.keys().hasAll(['id', 'customerName', 'phone', 'items', 'totalAmount', 'status', 'paymentStatus']) &&
        request.resource.data.status == 'Pending' &&
        request.resource.data.paymentStatus in ['Pending', 'Failed'] &&
        hasValidIndianPhone(request.resource.data.phone) &&
        request.resource.data.totalAmount is number &&
        request.resource.data.totalAmount >= 0 &&
        (
          (isAuthenticated() &&
            request.resource.data.ownerUid == request.auth.uid &&
            emailMatchesTokenIfPresent(request.resource.data)) ||
          (!isAuthenticated() &&
            !('ownerUid' in request.resource.data) &&
            !('email' in request.resource.data))
        )
      );
      allow read: if isAdmin() || isOwnerByUidOrEmail(resource.data);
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
      allow read, create, update, delete: if isAdmin();
    }

    match /price_history/{document} {
      allow read, write: if isAdmin();
    }

    // ─── Technicians (Admin reads all; technician reads only own doc by verified email)
    match /technicians/{docId} {
      allow read: if isAdmin() || (
        isEmailVerified() && (
          docId.lower() == request.auth.token.email.lower() ||
          ('email' in resource.data && resource.data.email is string &&
            resource.data.email.lower() == request.auth.token.email.lower())
        )
      );
      allow create, update, delete: if isAdmin();
    }

    // ─── Job Applications (Verified Google login only; owner reads/edits own non-status fields; Admin full control)
    match /job_applications/{document} {
      allow create: if isEmailVerified() &&
        request.resource.data.keys().hasAll(['name', 'phone', 'role', 'ownerUid', 'email', 'status', 'services']) &&
        request.resource.data.ownerUid == request.auth.uid &&
        request.resource.data.email is string &&
        request.resource.data.email.lower() == request.auth.token.email.lower() &&
        request.resource.data.status == 'Pending' &&
        request.resource.data.name is string &&
        request.resource.data.name.size() > 0 &&
        hasValidIndianPhone(request.resource.data.phone) &&
        request.resource.data.role is string &&
        request.resource.data.role.size() > 0 &&
        request.resource.data.services is list &&
        request.resource.data.services.size() > 0;
      allow read: if isAdmin() || (
        isAuthenticated() &&
        'ownerUid' in resource.data &&
        resource.data.ownerUid == request.auth.uid
      );
      allow update: if isAdmin() || (
        isEmailVerified() &&
        'ownerUid' in resource.data &&
        resource.data.ownerUid == request.auth.uid &&
        request.resource.data.ownerUid == resource.data.ownerUid &&
        request.resource.data.email == resource.data.email &&
        request.resource.data.status == resource.data.status &&
        !request.resource.data.diff(resource.data).affectedKeys()
          .hasAny(['status', 'ownerUid', 'email', 'reviewedAt', 'reviewedBy', 'technicianDocId']) &&
        request.resource.data.name is string &&
        request.resource.data.name.size() > 0 &&
        hasValidIndianPhone(request.resource.data.phone) &&
        request.resource.data.services is list &&
        request.resource.data.services.size() > 0
      );
      allow delete: if isAdmin();
    }

    // ─── Default Deny ────────────────────────────────────────────────────────
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```
