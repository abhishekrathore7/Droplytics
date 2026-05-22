# Deploying Droplytics to Vercel

Step-by-step guide to get Droplytics live in under 15 minutes.

---

## Prerequisites

- A [GitHub](https://github.com) account
- A [Vercel](https://vercel.com) account (free)
- A PostgreSQL database (see options below)

---

## Step 1 — Get a PostgreSQL Database

Choose one of these free options:

### Option A: Neon (Recommended)
1. Go to [neon.tech](https://neon.tech) → Sign up free
2. Create a new project → name it `droplytics`
3. Copy the **Connection String** (looks like `postgresql://user:pass@host/db?sslmode=require`)

### Option B: Supabase
1. Go to [supabase.com](https://supabase.com) → New project
2. Settings → Database → Copy **Connection string** (URI format)

---

## Step 2 — Push Code to GitHub

```bash
cd droplytics
git init
git add .
git commit -m "Initial Droplytics commit"
gh repo create droplytics --public --push
# OR manually: create repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/droplytics.git
git push -u origin main
```

---

## Step 3 — Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your `droplytics` repo
4. Vercel auto-detects Next.js — click **Deploy**

**It will fail on first deploy** — that's expected. You need to add env vars next.

---

## Step 4 — Add Environment Variables

In your Vercel project dashboard:

1. Go to **Settings → Environment Variables**
2. Add each of these:

| Variable | Value | Notes |
|----------|-------|-------|
| `DATABASE_URL` | `postgresql://...` | Your DB connection string from Step 1 |
| `NEXTAUTH_SECRET` | `<random string>` | Generate: `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `https://your-app.vercel.app` | Your Vercel URL (after first deploy) |
| `ANTHROPIC_API_KEY` | `sk-ant-...` | Optional — users can add their own in Settings |

> **Important:** After getting your Vercel URL from the first deploy, update `NEXTAUTH_URL` to match.

---

## Step 5 — Run Database Migrations

After adding env vars, run the database migration from your local machine:

```bash
# In your project directory, with .env.local set up
npm run db:push
```

This pushes the Prisma schema to your production database.

---

## Step 6 — Redeploy

1. Go to Vercel dashboard → **Deployments**
2. Click the **three dots** on the latest deployment → **Redeploy**

Your app should now be live at `https://your-app.vercel.app` 🎉

---

## Vercel Build Settings (auto-detected, no changes needed)

| Setting | Value |
|---------|-------|
| Framework | Next.js |
| Build Command | `prisma generate && next build` |
| Output Directory | `.next` |
| Install Command | `npm install` |

---

## Custom Domain (Optional)

1. Vercel dashboard → **Settings → Domains**
2. Add your domain (e.g. `droplytics.com`)
3. Update `NEXTAUTH_URL` to your custom domain
4. Update your domain's DNS as Vercel instructs

---

## Troubleshooting

**Build error: "Cannot find module @prisma/client"**
→ Make sure your build command is `prisma generate && next build` in Vercel settings.

**Auth not working after deploy**
→ Check `NEXTAUTH_URL` matches your exact deployment URL (no trailing slash).

**Database connection error**
→ Verify `DATABASE_URL` includes `?sslmode=require` for Neon/Supabase.

**AI features not working**
→ Users need to add their Anthropic API key in Settings, OR set `ANTHROPIC_API_KEY` env var.

---

## Environment Variables Checklist

```
✅ DATABASE_URL          — PostgreSQL connection string
✅ NEXTAUTH_SECRET       — Random 32-char secret
✅ NEXTAUTH_URL          — Your Vercel deployment URL
⚡ ANTHROPIC_API_KEY     — Optional (users can add their own)
```
