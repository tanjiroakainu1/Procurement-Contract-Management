# Procurement Contract Management System (PCMS)

A TypeScript React + Tailwind CSS application for managing procurement contracts across 4 role-based portals.

## Roles

| Role | Folder | Features |
|------|--------|----------|
| Super Admin | `src/pages/roles/super-admin/` | Users, roles, settings, categories, contracts, reports, backup |
| Procurement Manager | `src/pages/roles/procurement-manager/` | Requests, procurement, suppliers, contracts, tracking, reports |
| Contract Officer | `src/pages/roles/contract-officer/` | Drafts, documents, terms review, renewals, amendments, compliance |
| Supplier / Vendor | `src/pages/roles/supplier/` | Quotations, contracts, documents, offers, status, payments, notifications |

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173/login or http://localhost:5173/register.

### Auth Routes

| Route | Page |
|-------|------|
| `/login` | Sign in |
| `/register` | Create account |

Each page includes a redirect button to switch between sign in and registration.

### Default Accounts (Quick Access)

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@system.com | admin123 |
| Procurement Manager | manager@system.com | manager123 |
| Contract Officer | officer@system.com | officer123 |
| Supplier / Vendor | vendor@system.com | vendor123 |

Use the **Quick Access** buttons on the login page for one-click dashboard access.

## Build

```bash
npm run build
```

## Deploy (Vercel)

This project deploys to Vercel with the Vite SPA + `/api/chat` serverless function (`api/chat.js`).

### Quick import link

Open this URL while logged into Vercel (GitHub must be connected):

**https://vercel.com/new/import?repository-url=https://github.com/tanjiroakainu1/Procurement-Contract-Management**

### Recommended settings

| Setting | Value |
|---------|-------|
| Framework Preset | **Vite** |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

### Fix: `gitSource missing required property repoId`

This is a **Vercel ↔ GitHub connection** issue, not a code problem. Do this:

1. **Vercel** → Account Settings → **Git** → connect/reconnect **GitHub**
2. On GitHub: **Settings → Applications → Vercel** → grant access to `tanjiroakainu1` and the **Procurement-Contract-Management** repo
3. Go to **vercel.com/new** → pick the repo from the **Import Git Repository** list (do not paste a broken import)
4. Click **Deploy**

### Alternative: Vercel CLI

```bash
npm install -g vercel
vercel login
cd /path/to/system10
vercel --prod
```

> **Note:** Do not place `chat.php` in the root `api/` folder — Vercel treats both `chat.js` and `chat.php` as the same `/api/chat` route and the build will fail. The XAMPP/PHP version lives in `xampp/api/chat.php` for local Apache use only.

## Local XAMPP (optional PHP API)

For external Emerald AI answers on XAMPP, copy the PHP handler into your web root:

```bash
cp xampp/api/chat.php api/chat.php
```

Remove `api/chat.php` before pushing to GitHub/Vercel if you add it locally.

## Project Structure

```
api/
└── chat.js                # Vercel serverless function (production)
xampp/api/
└── chat.php               # XAMPP/Apache only (local dev)
src/
├── components/
│   ├── auth/              # Login layout, quick access, redirect links
│   └── common/            # Shared UI (sidebar, tables, modals)
├── context/               # Auth context
├── data/                  # Persistent data store (localStorage)
├── pages/
│   ├── auth/              # Login.tsx, Register.tsx
│   └── roles/
│       ├── super-admin/
│       ├── procurement-manager/
│       ├── contract-officer/
│       └── supplier/
└── types/                 # TypeScript interfaces
```

Each role has a dedicated dashboard and responsive sidebar navigation for all role-specific functionality.
