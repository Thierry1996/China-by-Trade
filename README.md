# CBT — China By Trade

> Foreign-owned B2B sourcing platform connecting buyers across **Africa, Europe and South America** with trusted Chinese manufacturers. HQ Guangzhou.

A production-grade Next.js 15 / React 19 / TypeScript scaffold for sourcing operations, logistics tracking, and a live B2B marketplace experience.

```
┌────────────────────────────────────────────────────────────────┐
│  CBT                                                           │
│  China By Trade — Sourcing Without Borders                     │
└────────────────────────────────────────────────────────────────┘
```

---

## What's in here

### Marketing site (`/`)
- **Home** — hero, marketplace carousel (auto-slide left), categories, services grid, process, CTA
- **About Us** — values, regional coverage
- **Services** — overview, plus detail pages for:
  - Product Sourcing
  - Quality Assurance
  - Supply Chain Representation
  - Logistics Management
  - Retainer plans (Bronze → Enterprise) with Stripe-ready pricing
- **Marketplace** — full product grid with search and category pills
- **Consultation** — lead-qualification form (name, company, country, phone, email, product, quantity, budget, message)
- **Blog** — listing, featured post, related articles, dynamic post pages
- **Testimonials** — video carousel + text grid + 5-star rating system + verified badges
- **Contact** — Google-Maps embed, channel cards (phone, WhatsApp, email), contact form
- **Legal** — Privacy, Terms, Cookies, GDPR (dynamic from a single CMS-style source)
- **Auth** — `/login` and `/signup` with Google, LinkedIn, and email magic-link
- **404** — branded not-found page

### Authenticated dashboard (`/dashboard`)
- Persistent **sidebar** (Overview, Marketplace, Projects, Orders, Suppliers, Shipments, Quality Reports, Invoices, Messages, Consultations, Analytics, CRM, Profile, Settings)
- **Topbar** with global search and notifications
- **Overview** — KPI cards (orders, containers, RFQs, spend), area chart (orders × spend), shipment-mode donut, recent activity, embedded marketplace carousel
- **Projects** — table view with statuses and ETAs
- **Marketplace** — full dashboard variant with carousel + grid
- **CRM** — searchable client database (phone, WhatsApp, email, tags, project count)

### Backend
- **Prisma** schema covering:
  - Auth (User, Account, Session, VerificationToken — NextAuth-compatible)
  - Sourcing pipeline (Lead, Project, RFQ, RFQResponse)
  - Supplier + Product (Alibaba sync ready)
  - Orders, Shipments, ShipmentEvents, ShipmentDocuments
  - QualityReport (4 inspection stages, AQL-compatible)
  - Invoice + Subscription (Stripe-ready, Bronze → Enterprise plans)
  - Messages, Testimonials, BlogPost
  - AuditLog (for RBAC + compliance)
- **NextAuth v5 / Auth.js** config with Prisma adapter, Google + LinkedIn + Resend (email magic links)
- **Server actions** for lead intake (consultation, contact, newsletter)
- **Alibaba Open Platform** client — falls back to a curated mock dataset when credentials are absent, so the marketplace UI always renders

### Brand
- **Logo** — `CBT` in Playfair Display Black, gradient-clipped + `CHINA BY TRADE` sub-text
- **Fonts** — Inter (body), Space Grotesk (display), Playfair Display Black (logo)
- **Theme** — Dark by default; neon-blue accent, glassmorphism panels, animated grid + radial-glow backgrounds
- **Social** — Instagram, Facebook, Threads, TikTok, YouTube, LinkedIn (with custom Threads + TikTok SVG icons)
- **WhatsApp floating button** — `+86 185 3426 9871`

---

## Tech stack

| Layer | Tech |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS + ShadCN primitives + `tailwindcss-animate` |
| Forms | React Hook Form + Zod |
| State | Zustand + React Query |
| Animation | Framer Motion + custom Tailwind keyframes |
| Charts | Recharts |
| Auth | NextAuth v5 / Auth.js + Prisma adapter |
| Database | PostgreSQL + Prisma ORM |
| Email | Resend |
| Storage | AWS S3 (BLs, packing lists, inspection photos) |
| Payments | Stripe (retainer subscriptions) |
| Analytics | Google Analytics + PostHog |
| Deploy | Vercel + Docker |

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
# edit .env.local with your secrets

# 3. Spin up a local Postgres
docker compose up -d postgres

# 4. Generate Prisma client + push schema
npm run db:generate
npm run db:push

# 5. Seed demo data (suppliers, leads, testimonials, a blog post)
npm run db:seed

# 6. Run the dev server
npm run dev
# → http://localhost:3000
```

### Full Docker stack

```bash
docker compose up --build
# Postgres + app on http://localhost:3000
```

---

## Wiring real integrations

The scaffold is built to **degrade gracefully** when credentials are missing, so you can develop the UI without external accounts. Here's where to plug each one in:

### Alibaba Open Platform marketplace
- File: [`src/lib/alibaba.ts`](src/lib/alibaba.ts)
- Apply for an app at <https://openapi.alibaba.com>, request the `icbu.product.list` (or `1688.product.search`) scope, and obtain a long-lived access token for the seller account you represent.
- Set `ALIBABA_APP_KEY`, `ALIBABA_APP_SECRET`, `ALIBABA_ACCESS_TOKEN` in `.env.local`.
- Replace the `// Real Alibaba Open Platform call would go here` block with the live `fetch` + HMAC-SHA256 signing per Alibaba's spec, then map the response into the `MarketplaceProduct` shape.
- Without those env vars, the marketplace renders 18 curated mock products so the UI never breaks.

### NextAuth (Google / LinkedIn / Email)
- File: [`src/lib/auth.ts`](src/lib/auth.ts), route handler in [`src/app/api/auth/[...nextauth]/route.ts`](src/app/api/auth/[...nextauth]/route.ts)
- Create OAuth apps and drop the credentials into `.env.local`.
- The current `AuthForm` ([`src/components/auth/auth-form.tsx`](src/components/auth/auth-form.tsx)) is a UI shell — flip the commented `signIn(provider)` calls back on once your providers are configured.

### Stripe retainer subscriptions
- The pricing UI is in [`src/app/(site)/services/retainer/page.tsx`](src/app/(site)/services/retainer/page.tsx).
- The data model is in `prisma/schema.prisma` → `Subscription`, `RetainerPlan`.
- Add a checkout server action and a webhook handler at `src/app/api/stripe/webhook/route.ts` that updates the `Subscription` row.

### Lead persistence + Resend notifications
- File: [`src/app/actions/leads.ts`](src/app/actions/leads.ts)
- Replace the `console.info` calls with `prisma.lead.create({ ... })` and `resend.emails.send({ ... })`.

### S3 uploads (BL, packing list, inspection photos)
- Wire `@aws-sdk/client-s3` into a server action that returns a pre-signed URL.
- Persist the resulting key/URL into `ShipmentDocument.url`.

### Analytics
- Drop the Google Analytics + PostHog snippets into `src/app/layout.tsx` once `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_POSTHOG_KEY` are set.

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Marketing home |
| `/about` | About us |
| `/services` | Services overview |
| `/services/[sourcing\|quality\|supply-chain\|logistics]` | Detail pages |
| `/services/retainer` | Pricing (Bronze → Enterprise) |
| `/marketplace` | Product grid |
| `/consultation` | Lead-qualification form |
| `/contact` | Contact channels + form + map |
| `/blog`, `/blog/[slug]` | Blog index + post |
| `/testimonials` | Video carousel + grid |
| `/legal`, `/legal/[slug]` | Privacy, Terms, Cookies, GDPR |
| `/login`, `/signup` | Auth |
| `/dashboard` | Authenticated overview |
| `/dashboard/marketplace` | Embedded marketplace |
| `/dashboard/projects` | Project portfolio |
| `/dashboard/crm` | Client database |
| `/sitemap.xml`, `/robots.txt` | SEO |

> **Stubbed in the sidebar but not yet implemented:** `/dashboard/orders`, `/suppliers`, `/shipments`, `/quality`, `/invoices`, `/messages`, `/consultations`, `/analytics`, `/profile`, `/settings`. Mirror the patterns in `projects` and `crm`.

---

## Project structure

```
ChinaByTrade/
├─ prisma/
│  ├─ schema.prisma       # Full data model
│  └─ seed.ts             # Demo data
├─ src/
│  ├─ app/
│  │  ├─ (site)/          # Public marketing site
│  │  ├─ (auth)/          # Login / signup
│  │  ├─ (dashboard)/     # Authenticated app
│  │  ├─ actions/         # Server actions (leads, etc.)
│  │  ├─ api/             # Route handlers (NextAuth, webhooks)
│  │  ├─ layout.tsx       # Root layout (fonts, theme, toaster)
│  │  ├─ globals.css      # Theme tokens + utility layers
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ not-found.tsx
│  ├─ components/
│  │  ├─ brand/           # Logo
│  │  ├─ layout/          # Navbar, Footer, social, WhatsApp
│  │  ├─ home/            # Hero, categories, services-grid, etc.
│  │  ├─ marketplace/     # Carousel + product card
│  │  ├─ testimonials/    # Video carousel, text grid, star rating
│  │  ├─ forms/           # Consultation, contact
│  │  ├─ auth/            # Auth form
│  │  ├─ dashboard/       # Sidebar, topbar, KPI, charts, activity
│  │  ├─ ui/              # Button, Card, Input, Textarea, Label
│  │  └─ theme-provider.tsx
│  └─ lib/
│     ├─ alibaba.ts       # Marketplace API client + mock fallback
│     ├─ auth.ts          # NextAuth config
│     ├─ prisma.ts        # Singleton Prisma client
│     ├─ blog.ts          # Static blog content
│     ├─ legal.ts         # Static legal docs
│     ├─ services.ts      # Service detail content
│     └─ utils.ts         # cn, formatCurrency, formatDate
├─ Dockerfile
├─ docker-compose.yml
├─ next.config.mjs
├─ tailwind.config.ts
├─ tsconfig.json
└─ package.json
```

---

## What's intentionally **not** built

This is a strong foundation, not a finished SaaS. To save you time, here's what was de-scoped from the brief and where to start when you tackle each:

- **Real OAuth flows** — providers are wired in `auth.ts` but `AuthForm` is a UI shell. Flip the stubs back on once your credentials are configured.
- **Stripe checkout + webhook** — pricing page renders; checkout + webhook handler not implemented.
- **Live Alibaba sync** — client falls back to mock data. Signing logic stubbed.
- **Admin panel** — schema supports `ADMIN` / `SUPER_ADMIN` roles, but a `/admin` route group is not built.
- **Multi-language (i18n)** — Tailwind + next-intl ready, no locale files yet.
- **2FA, rate limiting, audit-log writes** — `AuditLog` model is defined; emit events from your server actions.
- **Trade-finance / RFQ board / AI sourcing assistant** — schema covers `RFQ` + `RFQResponse`; UI not yet built.
- **Container-tracking map + document uploads** — `Shipment` / `ShipmentEvent` / `ShipmentDocument` modelled; UI not yet built.

---

## Deployment

### Vercel (recommended)
```bash
vercel link
vercel env add DATABASE_URL          # Neon / Supabase / RDS
vercel env add NEXTAUTH_SECRET
# ...repeat for every key in .env.example
vercel --prod
```

### Self-host via Docker
```bash
docker compose up --build -d
```
The `Dockerfile` uses Next.js [standalone output](https://nextjs.org/docs/pages/api-reference/next-config-js/output#automatically-copying-traced-files) for a slim runtime image.

---

## Contact

- **HQ** — Tianhe District, Guangzhou, Guangdong, China
- **Phone / WhatsApp** — +86 185 3426 9871
- **Email** — hello@chinabytrade.com
- **Markets served** — Africa · Europe · South America

© China By Trade. Sourcing without borders.
