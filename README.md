# Kithva

**Weekend trips, made together.**

Kithva is a web application for connecting verified solo travelers into small groups of 4–6 for curated 2–3 day weekend escapes across India—starting with corridors from **Hyderabad** and **Bengaluru**.

---

## Why Kithva

Planning weekend getaways solo or in ad-hoc chats usually breaks down over solo surcharges, flaky plans, and unpaid group-chat coordination. Kithva frames a streamlined four-step experience:

1. **Verify in seconds** — Government ID verification via DigiLocker to keep cohorts real and accountable.
2. **Meet your small group** — Match with 4–6 travelers aligned on destination, budget, pace, and travel style (including female-only cohort options).
3. **Commit together** — Reserve your share in your own bank via UPI before bookings are finalized; automatically released if a cohort does not fill.
4. **Pack your bags** — Group stays and intercity travel are coordinated, followed by post-trip peer ratings.

---

## What's Included

- **Landing & Storytelling Sections** ([`app/components/landing-sections.tsx`](app/components/landing-sections.tsx))
  - **Hero** with trip cohort preview card and core trust promises
  - **Vision & Mission (`#mission`)** contrasting Kithva against common solo/group travel pain points
  - **How It Works (`#how-it-works`)** four-step onboarding and commitment flow
  - **Safety First (`#safety`)** verification, payment-reservation, and peer-accountability pillars
  - **Interactive Weekend Escapes (`#escapes`)** departure-city switcher (`From Hyderabad` ↔ `From Bengaluru`) featuring Hampi, Gokarna, Araku Valley, Coorg, and Wayanad
- **Early Access Waitlist (`#waitlist`)** ([`app/components/waitlist-section.tsx`](app/components/waitlist-section.tsx), [`app/lib/google-sheets.server.ts`](app/lib/google-sheets.server.ts)) — Minimal waitlist form (`Full name`, `Email address`, `Where are you based?`, `I'm interested in`) backed by a React Router server `action` that appends rows to Google Sheets
- **Header & Footer** ([`app/components/site-header.tsx`](app/components/site-header.tsx), [`app/components/site-footer.tsx`](app/components/site-footer.tsx)) — Sticky navigation, responsive mobile bar, and direct contact links
- **Security Headers & SSR** ([`app/root.tsx`](app/root.tsx), [`react-router.config.ts`](react-router.config.ts)) — Server-side rendering enabled with security response headers (`X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `Permissions-Policy`)

---

## Tech Stack

- **Framework:** [React Router](https://reactrouter.com/) (`react-router`, `@react-router/dev`, `@react-router/node`, `@react-router/serve`) with SSR enabled
- **UI & Runtime:** React 19, TypeScript 5.7, Vite 8
- **Styling & Icons:** Tailwind CSS v4 (`@tailwindcss/vite`), Base UI (`@base-ui/react`), Lucide React (`lucide-react`), `class-variance-authority`, `clsx`, `tailwind-merge`
- **Package Manager:** `pnpm` (`pnpm@12.3.4`)

---

## Project Structure

```text
kithva/
├── app/
│   ├── components/
│   │   ├── kithva-site.tsx          # Main page composition
│   │   ├── landing-sections.tsx     # Hero, Mission, How It Works, Safety, Escapes
│   │   ├── site-footer.tsx          # Footer navigation & contact links
│   │   ├── site-header.tsx          # Sticky top header & section links
│   │   └── waitlist-section.tsx     # Early Access waitlist form
│   ├── lib/
│   │   ├── google-sheets.server.ts  # Server-side Google Sheets append helper
│   │   └── waitlist.ts              # Shared waitlist options & form validation
│   ├── routes/
│   │   └── home.tsx                 # Index route, metadata & waitlist action
│   ├── globals.css                  # Theme tokens, layout & responsive styles
│   ├── root.tsx                     # Root HTML layout, fonts & security headers
│   └── routes.ts                    # Route configuration
├── components/ui/
│   └── button.tsx                   # Base UI + CVA button primitive
├── lib/
│   └── utils.ts                     # Classname merge helper (`cn`)
├── public/
│   └── images/                      # Destination photography (Hampi, Gokarna, Araku, Coorg, Wayanad)
├── .env.example                     # Google Sheets environment variable template
├── google-apps-script.gs            # Apps Script webhook handler for Google Sheets
├── react-router.config.ts           # React Router SSR configuration
├── vite.config.ts                   # Vite + Tailwind v4 + React Router plugins
├── tsconfig.json                    # TypeScript configuration
└── package.json                     # Scripts and dependencies
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 22.22.0` (required by `@react-router/dev`)
- **pnpm** (`12.x` recommended)

### Install & Run Locally

```bash
pnpm install
pnpm dev
```

The development server starts on `http://localhost:3000`.

### Connect the Waitlist Form to Google Sheets

Copy `.env.example` to `.env` and configure **one** of the two server options:

1. **Google Apps Script Web App (Recommended):**
   - Open your Google Sheet → **Extensions → Apps Script**
   - Paste [`google-apps-script.gs`](google-apps-script.gs), deploy as a **Web app** (*Execute as: Me*, *Who has access: Anyone*), and set `GOOGLE_SHEETS_WEBHOOK_URL` in `.env`.
2. **Google Sheets API Service Account:**
   - Share your Google Sheet with the service account email as **Editor**, then set `GOOGLE_SHEET_ID` and `GOOGLE_SERVICE_ACCOUNT_JSON` (or `GOOGLE_CLIENT_EMAIL` + `GOOGLE_PRIVATE_KEY`) in `.env`.

### Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the React Router + Vite dev server on port `3000` (`--host 0.0.0.0`) |
| `pnpm typecheck` | Generate React Router route types and run `tsc --noEmit` |
| `pnpm build` | Build client and SSR server bundles into `build/` |
| `pnpm start` | Serve the production SSR build via `react-router-serve ./build/server/index.js` |

---

## Contact

- **Email:** [rbhoyar729@gmail.com](mailto:rbhoyar729@gmail.com)
- **LinkedIn:** [linkedin.com/in/raj-bhoyar](https://www.linkedin.com/in/raj-bhoyar/)
