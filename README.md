# University Resource Booking — SOEN-287 Project

Lightweight React + TypeScript web app for booking university resources (rooms, labs, courts). Provides user dashboard for requesting/modifying/cancelling bookings and admin dashboard to approve/reject.

---

## Main stack
- React (TypeScript)
- Vite (dev server / build)
- React Bootstrap (UI)
- react-calendar (date picker)
- uuid (ids)
- LocalStorage (simple persistence)
- Tooling: npm / Node.js, VS Code (recommended)

---

## Repo layout (important files)
- src/main.tsx — app entry; mount providers (BookingProvider, ResourceProvider) and App
- src/pages — UserDash, AdminDash, Login, SignUp, etc.
- src/components — UI components, BookingRequestModal, ResourceCard, etc.
- src/context — BookingProvider.tsx, ResourceProvider.tsx, useBookings.ts, useResources.ts
- src/utils — helper utilities (e.g., ensureSeeded)
- src/assets — images and static assets

---

## Quick start (Windows / PowerShell)

1. Install dependencies
```bash
# filepath: c:\Users\user\Desktop\Code\WebApp\SOEN-287-Project---University-Resource-Booking\README.md
npm install
```

2. Start dev server
```bash
npm run dev
```
Open http://localhost:5173 (Vite default).