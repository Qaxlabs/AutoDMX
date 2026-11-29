# Deploying AutoDMX

AutoDMX is a Next.js 14 App Router application designed for serverless hosts like **Netlify** or **Vercel**, as well as **Docker** and **bare Node.js**.

> **Before deploying:** Complete the database and Meta App setup steps in [`SETUP.md`](./SETUP.md).

---

## Pre-Flight Checklist

- [ ] Supabase project created with [`supabase/migrations/20260628000000_init.sql`](../supabase/migrations/20260628000000_init.sql) applied
- [ ] Meta App created with Instagram API access and a long-lived `META_INITIAL_ACCESS_TOKEN`
- [ ] Strong 32+ char `ENCRYPTION_KEY`, `DASHBOARD_PASSWORD`, and `CRON_SECRET` generated
- [ ] All values from [`.env.example`](../.env.example) ready for your host

---

## 1. Netlify (Recommended)

1. Push your repository to GitHub (make sure your production branch is **`main`**).
2. In [app.netlify.com](https://app.netlify.com/), choose **Add new site → Import an existing project** and select your fork.
3. Build settings (auto-detected by Netlify's Next.js runtime):
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
4. Add every variable from [`.env.example`](../.env.example) under **Site configuration → Environment variables** (set `NEXT_PUBLIC_SITE_URL` to your Netlify URL, e.g. `https://your-site.netlify.app`).
5. Trigger a deploy and verify:
   - `/` loads the landing page.
   - `/dashboard` redirects to `/login` and unlocks with `DASHBOARD_PASSWORD`.
   - `/api/webhook?hub.mode=subscribe&hub.verify_token=YOUR_TOKEN&hub.challenge=test` echoes `test`.

Every push to `main` automatically triggers a new production deployment.

---

## 2. Vercel

1. Push your repository to GitHub.
2. Import the project in [vercel.com](https://vercel.com/) and keep the default Next.js settings.
3. Add all variables from [`.env.example`](../.env.example) in **Project Settings → Environment Variables**.
4. Deploy and test `/`, `/dashboard`, and `/api/webhook`.

---

## 3. Docker (Self-Hosted)

```dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t autodmx .
docker run -p 3000:3000 --env-file .env.local autodmx
```

Place it behind [Caddy](https://caddyserver.com), [Traefik](https://traefik.io), or [nginx](https://nginx.org) for automatic HTTPS (Meta requires HTTPS for webhooks).

---

## 4. Bare Node.js

```bash
git clone https://github.com/Qaxlabs/AutoDMX.git
cd AutoDMX
cp .env.example .env.local
# Fill in .env.local
npm ci --omit=dev
npm run build
NODE_ENV=production npm start
```

Manage the process with `pm2` or `systemd`.

---

## Setting Up the Queue Cron

### Option A: GitHub Actions (Included)
[`.github/workflows/cron.yml`](../.github/workflows/cron.yml) runs every 10 minutes to drain `/api/cron/drain-queue` and keep Supabase's free tier active. Add these secrets under **Settings → Secrets and variables → Actions**:

- `NETLIFY_SITE_URL` — your live URL without trailing slash
- `CRON_SECRET` — matching your host environment variable
- `SUPABASE_URL` — your `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_ANON_KEY` — your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Option B: External Scheduler / Crontab
Call `/api/cron/drain-queue` every 10 minutes with a bearer token:

```cron
*/10 * * * * curl -X POST "https://your-domain.com/api/cron/drain-queue" -H "Authorization: Bearer YOUR_CRON_SECRET"
```

---

## Connecting Meta Webhooks

1. In your Meta App Dashboard, configure the Instagram webhook:
   - **Callback URL:** `https://your-domain.com/api/webhook`
   - **Verify Token:** your `META_VERIFY_TOKEN`
2. Subscribe to **both**:
   - `comments`
   - `messages` (needed for Follow Gate quick-reply / DM confirmations)

---

## Troubleshooting

- **Webhook returns `403 Invalid signature`:** Verify `META_APP_SECRET` matches the Instagram App Secret and no proxy modifies the raw request body.
- **Cron returns `401 Unauthorized`:** Confirm `CRON_SECRET` matches identically in GitHub Secrets and your hosting environment variables.
- **Dashboard shows a database or connection error:** Confirm `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `supabase/migrations/20260628000000_init.sql` are all configured.
- **Changes not live on Netlify:** Verify commits are pushed to the **`main`** branch (Netlify's production branch), not only `master`.
