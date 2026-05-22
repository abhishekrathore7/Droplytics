# Droplytics 📊

> **Drag a CSV. Get insights in seconds.**
> AI-powered analytics for spreadsheets, exports, and messy business data.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwind-css)](https://tailwindcss.com)
[![Prisma](https://img.shields.io/badge/Prisma-5-2d3748?logo=prisma)](https://prisma.io)

---

## ✨ Features

- **Drag & Drop CSV Upload** — drop any CSV and get instant analysis
- **Auto Schema Detection** — infers numeric, categorical, date, text, and ID column types
- **KPI Cards** — auto-generated summary metrics from your data
- **Smart Charts** — bar, line, area, pie, scatter, histogram — chosen based on your data
- **AI Insights** — business-style insights via Claude AI (trend, warning, anomaly)
- **AI Chat** — ask questions in plain English about your CSV
- **Data Table** — sortable, filterable, paginated table with export
- **Dataset History** — saved datasets per user (requires auth + DB)
- **Auth** — email/password sign-up and login via NextAuth
- **Dark Mode** — full dark/light theme support
- **Export** — CSV and insights export

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/droplytics.git
cd droplytics
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
DATABASE_URL="postgresql://..."      # Your PostgreSQL connection string
NEXTAUTH_SECRET="..."                # Run: openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"
ANTHROPIC_API_KEY="sk-ant-..."       # Optional — users can add their own
```

### 3. Set Up Database

```bash
npm run db:push        # Push schema to your DB
npm run db:generate    # Generate Prisma client
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🗄️ Database Options (Free Tier)

| Provider | Free Tier | Setup |
|----------|-----------|-------|
| [Neon](https://neon.tech) | 0.5 GB | Copy connection string |
| [Supabase](https://supabase.com) | 500 MB | Copy connection string |
| [Railway](https://railway.app) | $5 credit | One-click PostgreSQL |
| [PlanetScale](https://planetscale.com) | 5 GB reads | MySQL (update schema) |

---

## 🏗️ Project Structure

```
droplytics/
├── app/
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── dashboard/
│   │   ├── layout.tsx            # Sidebar + nav
│   │   ├── page.tsx              # Dashboard (KPIs + insights + table)
│   │   ├── upload/page.tsx       # CSV upload
│   │   ├── schema/page.tsx       # Column schema explorer
│   │   ├── explore/page.tsx      # Charts
│   │   ├── chat/page.tsx         # AI chat
│   │   └── settings/page.tsx     # API key settings
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   └── api/
│       ├── auth/[...nextauth]/   # NextAuth handler
│       ├── auth/signup/          # User registration
│       ├── chat/                 # AI chat endpoint
│       ├── insights/             # AI insights endpoint
│       └── analyze/              # Dataset save/load
├── components/
│   ├── dashboard/
│   │   ├── KPICards.tsx
│   │   ├── InsightsPanel.tsx
│   │   └── DataTable.tsx
│   └── ui/
│       └── toaster.tsx
├── lib/
│   ├── analytics.ts              # CSV analysis utilities
│   ├── auth.ts                   # NextAuth config
│   ├── prisma.ts                 # Prisma singleton
│   ├── store.ts                  # Zustand state
│   └── utils.ts                  # cn(), formatNumber()
├── types/index.ts                # TypeScript types
├── prisma/schema.prisma          # Database schema
└── public/demo_sales.csv         # Demo dataset
```

---

## 🔑 AI Setup

Droplytics uses the **Anthropic API** for AI features. Users can add their own key in **Settings** — it's stored in localStorage only and sent directly to Anthropic.

Alternatively, set `ANTHROPIC_API_KEY` in `.env.local` for a shared server-side key.

Get your API key at [console.anthropic.com](https://console.anthropic.com).

---

## 🌐 Deploy to Vercel

See [DEPLOY.md](./DEPLOY.md) for step-by-step Vercel deployment instructions.

Quick deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand |
| Charts | Recharts |
| CSV Parsing | PapaParse |
| AI | Anthropic Claude (claude-sonnet-4) |
| Database | PostgreSQL via Prisma |
| Auth | NextAuth v5 |
| Deploy | Vercel |

---

## 📄 License

MIT — free to use, modify, and deploy.
