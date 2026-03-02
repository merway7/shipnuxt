# ShipNuxt

**Ship your SaaS in days, not weeks.**

A production-ready Nuxt 4 SaaS boilerplate with auth, billing, dashboard, and admin panel pre-built.

**Tech Stack**: Nuxt 4.3 · Nuxt UI v4 · Better Auth · Stripe · Drizzle ORM · Resend · TypeScript

[Get ShipNuxt ($49)](https://merwander.gumroad.com/l/shipnuxt) · [Live Demo](https://merway7.github.io/shipnuxt-landing/)

---

## Quick Start

```bash
# 1. Clone and install
git clone <your-repo> shipnuxt
cd shipnuxt
npm install

# 2. Set up environment
cp .env.example .env
# Fill in your API keys (see Environment Variables below)

# 3. Set up database
npm run db:push

# 4. Seed demo data (optional)
npm run db:seed

# 5. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you're live.

### Demo Accounts (after seeding)

| Email | Password | Role |
|-------|----------|------|
| admin@demo.com | password123 | Admin |
| jane@demo.com | password123 | Pro subscriber |
| bob@demo.com | password123 | Business subscriber |
| alice@demo.com | password123 | Free user |

---

## Environment Variables

Create a `.env` file in the project root:

```env
# App
NUXT_PUBLIC_APP_URL=http://localhost:3000

# Database (SQLite for dev, Turso for production)
DATABASE_URL=file:./db.sqlite
TURSO_DATABASE_URL=
TURSO_AUTH_TOKEN=

# Auth (Better Auth)
AUTH_SECRET=your-random-secret-min-32-chars
BETTER_AUTH_URL=http://localhost:3000

# OAuth Providers
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Stripe Price IDs
STRIPE_PRICE_ID_PRO=price_...
STRIPE_PRICE_ID_BUSINESS=price_...

# Email (Resend)
RESEND_API_KEY=re_...
EMAIL_FROM=noreply@yourdomain.com
```

---

## Features

| Feature | Details |
|---------|---------|
| **Authentication** | Email/password, Google, GitHub via Better Auth |
| **Billing** | Stripe subscriptions with webhook handling |
| **Admin Panel** | User management, subscription stats, MRR tracking |
| **Database** | Drizzle ORM with SQLite (dev) / Turso (prod) |
| **Email** | Transactional emails via Resend |
| **UI** | Nuxt UI v3 with dark mode, responsive design |
| **TypeScript** | Full type safety across client and server |

---

## Project Structure

```
app/
  components/
    app/           # Sidebar, Header (app shell)
    billing/       # Pricing cards, subscription management
    landing/       # Hero, features, CTA sections
  composables/     # Shared composables
  layouts/
    dashboard.vue  # Authenticated layout with sidebar
    default.vue    # Public layout
  middleware/
    auth.ts        # Redirect unauthenticated users
    admin.ts       # Restrict to admin role
  pages/
    index.vue      # Landing page
    login.vue      # Sign in
    register.vue   # Sign up
    dashboard/
      index.vue    # User dashboard
      billing.vue  # Manage subscription
      settings.vue # User settings
    admin/
      index.vue    # Admin panel
  plugins/         # Nuxt plugins
server/
  api/
    auth/          # Better Auth handler
    billing/       # Stripe checkout, webhooks, portal
    admin/         # Admin-only endpoints
  database/
    schema.ts      # Drizzle schema
    migrations/    # Database migrations
  utils/           # Server utilities (auth, db, stripe, email)
shared/
  types/           # Shared TypeScript types
```

---

## Authentication Setup

ShipNuxt uses [Better Auth](https://better-auth.com) for authentication.

### Email/Password

Works out of the box. Just set `BETTER_AUTH_SECRET`.

### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create an OAuth 2.0 Client ID
3. Set authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
4. Copy Client ID and Secret to `.env`

### GitHub OAuth

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set callback URL: `http://localhost:3000/api/auth/callback/github`
4. Copy Client ID and Secret to `.env`

---

## Billing Setup (Stripe)

### 1. Get API Keys

Copy your keys from the [Stripe Dashboard](https://dashboard.stripe.com/apikeys) to `.env`.

### 2. Create Products

Create two products in Stripe with monthly recurring prices:

| Plan | Suggested Price | Env Variable |
|------|----------------|--------------|
| Pro | $29/mo | `STRIPE_PRO_PRICE_ID` |
| Business | $99/mo | `STRIPE_BUSINESS_PRICE_ID` |

### 3. Set Up Webhooks

**Local development:**

```bash
stripe listen --forward-to http://localhost:3000/api/billing/webhook
```

Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`.

**Production:**

Add a webhook endpoint in the Stripe Dashboard pointing to `https://yourdomain.com/api/billing/webhook` with these events:
- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

---

## Database

### Local Development (SQLite)

SQLite works out of the box. The database file is created automatically.

```bash
npm run db:push     # Apply schema to database
npm run db:generate # Generate migration files
npm run db:migrate  # Run migrations
```

### Production (Turso)

1. Create a database at [turso.tech](https://turso.tech)
2. Get your database URL and auth token
3. Set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` in your production environment

---

## Email Setup (Resend)

1. Sign up at [resend.com](https://resend.com)
2. Add and verify your domain
3. Create an API key and set `RESEND_API_KEY` in `.env`
4. Set `EMAIL_FROM` to an address on your verified domain

---

## Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

Set all environment variables in the Vercel dashboard. The Nuxt Vercel preset is auto-detected.

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --build
```

### Node.js Server

```bash
npm run build
node .output/server/index.mjs
```

---

## Customization

### Adding a New Page

Create a file in `app/pages/`. It's auto-registered as a route.

```vue
<!-- app/pages/dashboard/analytics.vue -->
<script setup lang="ts">
definePageMeta({
  layout: 'dashboard',
  middleware: ['auth'],
})
</script>

<template>
  <div>
    <h1>Analytics</h1>
  </div>
</template>
```

### Adding a New API Route

Create a file in `server/api/`.

```ts
// server/api/example.get.ts
export default defineEventHandler(async (event) => {
  const session = await requireAuth(event)
  return { message: `Hello, ${session.user.name}` }
})
```

### Adding Sidebar Navigation

Edit `app/components/app/Sidebar.vue` and add an entry to the `navigation` array:

```ts
{ label: 'Analytics', icon: 'i-lucide-bar-chart', to: '/dashboard/analytics' }
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run db:push` | Push schema to database |
| `npm run db:generate` | Generate migrations |
| `npm run db:migrate` | Run migrations |

---

## License

Private — for use by licensed purchasers only.
