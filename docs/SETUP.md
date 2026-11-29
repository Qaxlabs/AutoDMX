# Setup Guide — Self-Hosting AutoDMX

This guide walks you through setting up **AutoDMX** from scratch: creating your Supabase database, configuring your Meta Instagram App, setting environment variables, deploying to Netlify (or running locally), and connecting webhooks and cron automation.

> **Time required:** ~15 minutes

---

## Prerequisites

- **Node.js 18+** and **npm**
- A **GitHub** account (to host your fork and run the scheduled queue-drain workflow)
- A **Supabase** account ([supabase.com](https://supabase.com/)) — free tier works
- A **Meta Developer** account ([developers.facebook.com](https://developers.facebook.com/))
- An **Instagram Professional account** (**Creator** or **Business**)

---

## Step 1: Fork & Clone AutoDMX

```bash
git clone https://github.com/Qaxlabs/AutoDMX.git
cd AutoDMX
npm install
```

---

## Step 2: Create & Initialize Your Supabase Database

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) and click **New Project**.
2. Once the project is ready, open **SQL Editor** in the left sidebar.
3. Copy the entire contents of [`supabase/migrations/20260628000000_init.sql`](../supabase/migrations/20260628000000_init.sql) and run it (or push with `supabase db push` via the Supabase CLI).
4. Verify in **Table Editor** that these 9 tables exist:
   - `accounts`
   - `automations`
   - `contacts`
   - `conversation_state`
   - `message_log`
   - `send_queue`
   - `tracked_links`
   - `link_clicks`
   - `processed_comments`
5. Go to **Project Settings → API** and copy:
   - **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`)
   - **`anon` public key** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - **`service_role` secret key** (`SUPABASE_SERVICE_ROLE_KEY`)

> ⚠️ Keep `SUPABASE_SERVICE_ROLE_KEY` strictly server-side. Never expose it in client code or commit it to Git.

---

## Step 3: Set Up Your Instagram Account & Meta App

### 3a. Enable Instagram API Message Access
On the Instagram mobile app (logged into your Creator or Business account):
1. Open **Profile → Settings and activity**.
2. Go to **Messages and story replies → Message controls**.
3. Under **Connected tools**, turn **Allow access to messages** **ON**.

### 3b. Create a Meta App
1. Open [Meta for Developers](https://developers.facebook.com/apps/) and click **Create App**.
2. Select **Other** (or **Business**) and add the **Instagram** product (**Instagram API with Instagram Login**).
3. Inside **Instagram → API setup with Instagram login**:
   - Click **Add account** and authorize your Instagram Creator/Business account.
   - Generate a **long-lived Instagram User Access Token** (copy it for `META_INITIAL_ACCESS_TOKEN`).
   - Copy the **Instagram App ID** (`META_APP_ID`) and **Instagram App Secret** (`META_APP_SECRET`).
4. Request/enable these scopes on your token:
   - `instagram_business_basic`
   - `instagram_business_manage_comments`
   - `instagram_business_manage_messages`

### 3c. Development Mode vs. Live Mode (Important!)
While your Meta App is in **Development Mode**:
- Meta **only allows sending DMs to accounts that have a role in your Meta App**.
- To test with another Instagram account:
  1. Go to **App Roles → Roles** in your Meta App Dashboard and add the test username under **Instagram Testers**.
  2. Log into that test Instagram account → **Settings → Website permissions → Apps and Websites → Tester Invites → Accept**.
- When ready for **any** public Instagram user to receive DMs, complete Meta App Review for the Instagram scopes and toggle your App Mode to **Live**.

---

## Step 4: Configure Environment Variables

Copy `.env.example` to `.env.local` for local testing, and add the exact same variables to your hosting provider (Netlify / Vercel):

```bash
cp .env.example .env.local
```

Generate a strong 32-byte hex `ENCRYPTION_KEY`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (`https://<ref>.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon public key |
| `ENCRYPTION_KEY` | 32+ character random string used to encrypt tokens with AES-256-GCM |
| `META_APP_ID` | Your Meta/Instagram App ID |
| `META_APP_SECRET` | Your Meta/Instagram App Secret (used to verify webhook HMAC signatures) |
| `META_VERIFY_TOKEN` | Any random secret string you choose for webhook verification |
| `META_INITIAL_ACCESS_TOKEN` | Long-lived Instagram User Access Token for initial account connection |
| `CRON_SECRET` | Random bearer token protecting `/api/cron/drain-queue` |
| `DASHBOARD_PASSWORD` | Password used to unlock `/login` and access `/dashboard` |
| `NEXT_PUBLIC_SITE_URL` | Your live URL (e.g. `https://your-site.netlify.app` or `http://localhost:3000` locally) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public support email displayed on `/privacy`, `/terms`, and `/data-deletion` |
| `OPERATOR_NAME` | Your name or organization shown on compliance pages |

---

## Step 5: Deploy (or Run Locally)

### Local Development
```bash
npm run dev
```
Visit `http://localhost:3000/dashboard`, unlock with `DASHBOARD_PASSWORD`, and verify your Instagram account auto-connects. *(For local webhook testing, expose port 3000 with ngrok or a tunnel.)*

### Production on Netlify (Recommended)
1. Push your repository to GitHub (ensure your production branch is **`main`**).
2. In [app.netlify.com](https://app.netlify.com/), click **Add new site → Import an existing project** and select your repo.
3. Accept Next.js defaults (`npm run build`), add all environment variables from Step 4 under **Site configuration → Environment variables**, and deploy.
4. Open `https://your-site.netlify.app/dashboard` and sign in with `DASHBOARD_PASSWORD` so AutoDMX connects and encrypts your Instagram account on first load.

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for Vercel, Docker, and bare-Node options.

---

## Step 6: Subscribe Meta Webhooks

1. In your **Meta App Dashboard**, open **Instagram → API setup with Instagram login → Webhooks** (or **Webhooks** in the sidebar).
2. Set:
   - **Callback URL:** `https://your-site.netlify.app/api/webhook` *(must be HTTPS with no trailing slash)*
   - **Verify Token:** the exact value of `META_VERIFY_TOKEN`
3. Click **Verify and save**.
4. Subscribe to **both** fields:
   - **`comments`** — triggers automations when someone comments on a post or reel
   - **`messages`** — required for the **Follow Gate** so AutoDMX receives the `"I followed!"` quick-reply confirmation

---

## Step 7: Configure the Scheduled Queue Cron

AutoDMX enforces Meta's 200 DMs/hour guardrail by queuing overflow sends in `send_queue`. The workflow in [`.github/workflows/cron.yml`](../.github/workflows/cron.yml) drains that queue every 10 minutes and pings Supabase to keep the free tier from pausing.

Add these **4 Repository Secrets** in GitHub (**Settings → Secrets and variables → Actions**):

- `NETLIFY_SITE_URL` — your deployed URL without a trailing slash (e.g. `https://your-site.netlify.app`)
- `CRON_SECRET` — must match `CRON_SECRET` in your host's environment variables
- `SUPABASE_URL` — your `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_ANON_KEY` — your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Step 8: Create & Test Your First Automation

1. Open `/dashboard` and click any Instagram post or reel.
2. Set your trigger keywords (or check **Match any**), rotating public reply variants, DM message, and up to 3 destination links.
3. Optionally enable **Advanced · Follow gate** (`Require a follow before sending`) to verify followers before releasing links.
4. Leave a test comment from a follower or registered Instagram Tester account and watch the reply, DM, contact record, and analytics update live.
