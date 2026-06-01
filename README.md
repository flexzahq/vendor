# Queba Vendor Portal

Responsive web portal for clinic and doctor staff to manage the daily queue, patients, bookings, and clinic profile. Built as a **frontend-only** prototype: no backend API — mock data drives the UI, with selected settings persisted in the browser via `localStorage`.

## Features

- **Dashboard** — Token analytics chart with Today / Week / Month / Year filters
- **Queue control** — Current, Skipped, and Completed tabs; search; drag-and-drop reorder (menu handle); Mark Complete and Skip with automatic promotion of the next waiting token
- **Patients** — Directory and detail views with visit history
- **Notifications** — Booking and queue alerts
- **Profiles** — Staff profile (availability, avg checkup time, max daily tokens) and business profile (name, hours, about) via profile drawer; edits saved locally
- **Auth screens** — Login, registration, and verification (UI flow only)
- **Responsive layout** — Mobile bottom nav; desktop sidebar and top bar

## Tech stack

| Layer | Tools |
|-------|--------|
| UI | React 19, TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 3, Anek Gujarati |
| Routing | React Router 7 |
| Components | Radix UI (Dialog, Tabs), Lucide icons, Sonner toasts |

## Prerequisites

- [Node.js](https://nodejs.org/) 20+ (LTS recommended)
- npm 10+

## Getting started

```bash
# Clone the repository
git clone https://github.com/Hardikkareliya/queba-vendor.git
cd queba-vendor

# Install dependencies
npm install

# Start dev server (http://localhost:8082)
npm run dev
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server on port **8082** |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Routes

| Path | Screen |
|------|--------|
| `/login` | Staff login |
| `/register` | Registration |
| `/verification` | Pending approval |
| `/clinic` | Dashboard (home) |
| `/token` | Queue control |
| `/notifications` | Booking alerts |
| `/patients` | Patient directory |
| `/patients/:id` | Patient detail and history |
| `/business-profile` | Clinic details and hours (also via profile drawer) |
| `/profile/edit` | Edit staff profile (via profile drawer) |
| `/help` | Contact and support |

## Data and persistence

- Queue, patients, and notifications use **mock fixtures** in `src/mocks/data.ts`.
- **Vendor profile** and **business profile** are stored in `localStorage` (`src/lib/vendor-profile-storage.ts`, `src/lib/business-profile-storage.ts`).
- There is no Firebase or REST API in this repo — integrate a backend when moving to production.

## Project structure

```
src/
├── components/     # Layout, UI primitives, charts, queue, dialogs
├── contexts/       # Profile and menu state
├── layouts/        # Vendor shell (sidebar, top bar, drawer)
├── lib/            # Utils, dashboard stats, localStorage helpers
├── mocks/          # Static demo data
├── pages/          # Route screens
└── types/          # Shared TypeScript types
```

## Responsive layout

- **Mobile:** Bottom navigation, compact header, full-width cards
- **Desktop (md+):** Left sidebar, sticky top bar, content capped at `max-w-5xl`

## License

Private — all rights reserved. Not licensed for public use without permission.
