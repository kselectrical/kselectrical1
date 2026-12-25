# KS Electrical & AC Services - Project Instructions & Guidelines

This document serves as the foundational source of truth and development mandates for the **KS Electrical & AC Services** workspace. All developers and AI agents must strictly adhere to the guidelines, architectures, and workflows outlined below.

---

## 1. Project Overview

KS Electrical & AC Services is a dual-structured web application featuring:
1. **Frontend (React Client):** A modern, highly interactive React 19 + TypeScript + Vite customer-facing portal styled with TailwindCSS, hosted on **Google Firebase Hosting** (`kselectrical-3db7e` / `kselectrical.in`), and powered by Google Firebase (Google Sign-In Auth & Cloud Firestore) for live services catalog, bookings, offline reviews, and admin dashboard controls.
2. **Backend (PHP Admin Billing Panel):** A lightweight procedural PHP administration panel used for billing, tax invoices, customer databases, and technician registrations, running on a MySQL database (local XAMPP/MAMP or InfinityFree host).

---

## 2. Workspace Directory Structure

```
C:\Users\A\OneDrive\Desktop\ks-2.0\
├── .firebaserc                # Firebase CLI project binding (default: kselectrical-3db7e)
├── .gitignore                 # Root ignore rules (.env, .env.deploy, db_config.php, caches)
├── .env.deploy.example        # Template for untracked FTP deployment credentials
├── firebase.json              # Firebase configuration (Firestore rules/indexes, hosting)
├── firestore.rules            # Production-grade Cloud Firestore security rules
├── firestore.indexes.json     # Firestore query indexes
├── 57_services_list.csv       # Reference CSV containing raw service configurations
├── deploy_all.ps1             # Deploy script (Git push + Firebase Hosting & Firestore rules)
├── upload_backend_main.ps1    # Backend PHP FTP upload script (reads untracked .env.deploy)
├── scripts\                   # Shared FTP env loader & utility scripts (load_ftp_env.ps1)
├── backend\                   # PHP Administration & Billing Backend
│   ├── auth_check.php         # Admin session validation logic
│   ├── db_connect.php         # MySQL connector (reads env / backend/.env / db_config.php)
│   ├── db_config.example.php  # Untracked DB config template
│   ├── .env.example           # Backend .env template
│   ├── setup.php              # Automated MySQL table schema installer
│   ├── index.php              # Backend administrator dashboard
│   ├── create_invoice.php     # Tax invoice generator interface
│   ├── view_invoice.php       # Vyapar-style printable tax invoice generator (PDF)
│   ├── customers.php          # Customer lists and bookings viewer
│   ├── technicians.php        # Job applicants and staff portal
│   ├── style.css              # Styling rules for backend UI
│   └── js/                    # Client-side validation scripts (admin.js, billing.js, auth.js)
└── frontend\                  # React + TypeScript + Vite Customer Web App
    ├── .env                   # Local active environment variables (untracked)
    ├── .env.example           # Example/template environment variables configuration
    ├── package.json           # Node.js build dependencies and scripting definitions
    ├── eslint.config.js       # ESLint rules configuration
    ├── tailwind.config.js     # Tailwind CSS theme customization
    ├── vite.config.ts         # Vite bundler parameters
    ├── FIREBASE_SETUP.md      # Step-by-step developer Firestore cloud setup guide
    ├── FIRESTORE_RULES.md     # Production firestore rules reference (mirrors root firestore.rules)
    ├── public/                # Static public assets, SEO configurations, and service images
    │   ├── images/            # Organized media folder
    │   ├── manifest.json      # Progressive Web App webmanifest
    │   └── sitemap.xml        # Automatically generated SEO sitemap
    ├── scripts/               # Operational automation tools (sitemap, image pipeline, legacy FTP)
    │   ├── ftp-env.mjs        # Loads FTP credentials from env / untracked .env.deploy
    │   ├── generate-sitemap.js # Sitemap.xml builder
    │   └── compress-images.mjs # Media compression tool for optimizing static assets
    └── src/                   # Client application codebase
        ├── assets/            # Uncompiled local frontend styling assets
        ├── components/        # Reusable functional UI widgets (LoginModal, PhoneRequiredModal, etc.)
        ├── layouts/           # Page structural framing components
        ├── pages/             # Distinct app pages (Home, Services, Customer/Admin/Tech portals)
        ├── App.tsx            # Main state machine, auth listener, phone gate, and router
        ├── firebase.ts        # Firebase Core SDK, Auth, and Firestore helper wrappers
        ├── types.ts           # Shared TypeScript interfaces (e.g., TechnicalService, CartItem)
        └── data.ts            # Local fallback mock databases of services and prices
```

---

## 3. Core Architecture & Developer Mandates

### 3.1 Frontend Development (React + TypeScript)
- **Framework & State:** Built on React 19. Core routing, state flow, auth session tracking, mandatory mobile gate, and cart management are handled within `frontend/src/App.tsx`.
- **Authentication:** Uses **Firebase Google Sign-In** (`signInWithPopup` with `GoogleAuthProvider`). Synthetic `phone@kselectrical.in` email/password login is strictly forbidden. After first Google sign-in, customers must enter a valid 10-digit Indian mobile number (`^[6-9]\d{9}$`), stored under `users/{uid}`.
- **Firebase Sync:** Firestore is the database of record for customer accounts (`users/{uid}`), bookings, services catalog, and config. Helper methods are centered in `frontend/src/firebase.ts`.
- **Privacy:** Never display customer or technician mobile numbers or emails on public pages (home, services, reviews, etc.). Customers see only their own phone inside `customer/Dashboard.tsx`; all customer/technician emails and phone numbers are restricted to the Admin Dashboard.
- **Firestore Schema & Rules:** Ensure any schema changes match `firestore.rules` (and mirror them in `frontend/FIRESTORE_RULES.md`) and the types in `frontend/src/types.ts`.
- **Tailwind CSS Styling:** Follow established responsive patterns using Tailwind CSS utility classes.
- **Type Safety:** Enforce strict TypeScript declarations. Avoid `any` bypasses.

### 3.2 Backend Development (PHP + MySQL)
- **Database Connection (`backend/db_connect.php`):** Loads MySQL credentials strictly from environment variables, untracked `backend/.env` (see `backend/.env.example`), or untracked `backend/db_config.php` (see `backend/db_config.example.php`). **NEVER** hardcode production hostnames, usernames, or passwords inside `db_connect.php` or secondary files.
- **Table Schema Setup (`backend/setup.php`):** Run this script to recreate or inspect table layouts. Ensure database changes are safe and fully backward-compatible.
- **Session Control (`backend/auth_check.php`):** Every administrative backend script must include `require_once 'auth_check.php'` at the very top.

---

## 4. Deployment & Operation Workflows

### 4.1 Frontend Deployments (Firebase Hosting — NOT FTP)
Live frontend (`kselectrical.in` / `www.kselectrical.in`) is deployed **strictly to Google Firebase Hosting**, **NOT** to the old InfinityFree FTP server.
1. **Build Step:** Always compile and verify the build locally prior to deploying:
   ```bash
   cd frontend
   npm run build
   ```
2. **Deploy Frontend to Firebase Hosting:** From the repository root:
   ```bash
   firebase deploy --only hosting
   ```
3. **Deploy Frontend + Security Rules Together (when `firestore.rules` changes):** Confirm rule updates before deploying live:
   ```bash
   firebase deploy --only hosting,firestore:rules
   ```
   *(Legacy FTP scripts such as `frontend/upload_react.ps1` and `frontend/scripts/deploy.mjs` are retained for historical reference only and must NOT be used for live frontend deployments.)*

### 4.2 Backend Deployments (Legacy PHP/MySQL on InfinityFree)
1. Copy `.env.deploy.example` to untracked `.env.deploy` at the repo root and fill in FTP credentials (or set `FTP_HOST`, `FTP_USER`, `FTP_PASS` environment variables).
2. Ensure untracked `backend/db_config.php` (or `backend/.env`) exists on the remote server with live MySQL credentials.
3. Deploy server-side admin PHP files from the repo root:
   ```powershell
   .\upload_backend_main.ps1
   ```
   *Alternative:* Use `backend\upload_php_billing.ps1` for the billing subdomain.

---

## 5. Daily Development Utility Commands

Execute these within the `/frontend` subdirectory:

| Command | Purpose |
|:---|:---|
| `npm run dev` | Spins up the local Vite HMR development server. |
| `npm run build` | Compiles production assets into `/dist` and auto-runs sitemap generation. |
| `npm run lint` | Performs strict ESLint syntax and code quality analysis. |
| `node scripts/compress-images.mjs` | Runs the Node image-compression script to optimize public assets. |

---

## 6. Security and Environmental Integrity
- **Credential Storage:** **NEVER** hardcode or commit InfinityFree FTP/MySQL passwords, API secrets, `.env`, `.env.deploy`, or `backend/db_config.php`. Keep templates synchronized in `.env.deploy.example`, `frontend/.env.example`, `backend/.env.example`, and `backend/db_config.example.php`.
- **Firestore Security Rules:** Root `firestore.rules` enforces:
  - UID / verified-email ownership for `users`, `Customers`, `bookings`, and `orders`.
  - Assigned-only read/update access for technicians (matched by verified Google email/UID, never all bookings).
  - Admin-only read/update/delete for `job_applications`, `contact_queries`, `Customers`, `technicians` (except self-read), `invoices`, and audit collections.
  - No phone/email fields permitted in public `offline_reviews`.
- **Deploy Coordination:** Always deploy updated `firestore.rules` alongside frontend auth changes only after explicit confirmation.
