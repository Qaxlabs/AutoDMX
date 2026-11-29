# Architecture

> Technical overview of how **AutoDMX** works internally. For step-by-step installation, see [`SETUP.md`](./SETUP.md).

---

## Goals

- **Self-hostable & serverless-first** — runs cleanly on Netlify, Vercel, or Node.js without Redis or dedicated worker VMs.
- **Meta-compliant** — enforces a database-backed 200 DMs/hour limit, handles 7-day private reply windows, and verifies `X-Hub-Signature-256` payloads.
- **Secure by default** — encrypts Instagram access tokens at rest using AES-256-GCM and protects dashboard controls behind signed session cookies.

---

## High-Level Components

```text
┌────────────────────┐   HTTPS Webhook    ┌────────────────────────────┐
│  Meta / Instagram  │ ─────────────────► │   app/api/webhook/route.ts │
└────────────────────┘                    └─────────────┬──────────────┘
         ▲                                              │
         │ Graph API v21.0                              ▼
         │                                ┌────────────────────────────┐
         └─────────────────────────────── │      lib/instagram.ts      │
                                          │  - Comment & DM handlers   │
                                          │  - Follow Gate state       │
                                          │  - Button Template builder │
                                          └─────────────┬──────────────┘
                                                        │
                         ┌──────────────────────────────┼──────────────────────────────┐
                         ▼                              ▼                              ▼
           ┌──────────────────────────┐   ┌──────────────────────────┐   ┌──────────────────────────┐
           │    Supabase Postgres     │   │    app/r/[id]/route.ts   │   │  GitHub Actions Cron     │
           │  - accounts, automations │   │  - Logs link_clicks      │   │  - Every 10 minutes      │
           │  - contacts, message_log │   │  - 307 redirect to URL   │   │  - Hits /api/cron/       │
           │  - conversation_state    │   └──────────────────────────┘   │    drain-queue           │
           │  - send_queue, clicks    │                                  └──────────────────────────┘
           └──────────────────────────┘
```

---

## Codebase Map

```text
AutoDMX/
├── app/
│   ├── page.tsx                        # Public marketing landing page
│   ├── layout.tsx                      # Root layout, Geist/Inter fonts, ThemeProvider
│   ├── globals.css                     # Editorial palette & dashboard utility classes
│   ├── _components/                    # Shared AppShell, Logo, SocialLinks, FAQ, Banner
│   ├── login/                          # Password login page + server action
│   ├── dashboard/
│   │   ├── page.tsx                    # Connected account posts & automation grid
│   │   ├── actions.ts                  # Create/update automation rules
│   │   ├── error.tsx                   # Dashboard error boundary
│   │   ├── AutomationSlideOver.tsx     # Rule editor drawer (keywords, replies, links, follow gate)
│   │   ├── contacts/                   # Contacts table, tagging, CSV export
│   │   ├── analytics/                  # Per-rule comments, DMs, follow rate, link clicks
│   │   └── settings/                   # Connected account status & token refresh
│   ├── r/[id]/route.ts                 # Click-tracking 307 redirector
│   ├── api/
│   │   ├── webhook/route.ts            # Meta GET verification + POST comment/DM handler
│   │   └── cron/drain-queue/route.ts   # Drains deferred sends from send_queue
│   ├── privacy/ & terms/ & data-deletion/
├── lib/
│   ├── crypto.ts                       # AES-256-GCM encryption/decryption helpers
│   ├── instagram.ts                    # Meta Graph API v21.0 integration & state machine
│   └── supabase.ts                     # Server-side service-role Supabase client
├── utils/supabase/server.ts            # Cookie-aware SSR Supabase client
├── supabase/migrations/
│   └── 20260628000000_init.sql         # Full database schema
├── middleware.ts                       # SHA-256 signed session cookie gate
└── .github/workflows/cron.yml          # Scheduled cron runner
```

---

## Request Flows

### 1. Comment Trigger Flow (`/api/webhook` → `handleCommentTrigger`)

1. Meta sends a `POST` payload to [`app/api/webhook/route.ts`](../app/api/webhook/route.ts).
2. The handler reads the raw body and verifies `X-Hub-Signature-256` against `META_APP_SECRET`.
3. For each comment change event:
   - **Deduplication:** Inserts `comment_id` into `processed_comments` (primary key constraint `23505` immediately skips duplicate Meta retries).
   - **Reply-loop protection:** Skips any comment with `parent_id` (threaded replies), skips comments authored by the connected account (`ig_user_id`, `webhook_account_id`, `entryId`, or `ig_username`), and skips comments whose text matches a configured `public_reply_variants` string.
   - **Rule matching:** Loads active `comment` automations, prioritizes `specific` post rules over `any` post rules, matches keywords (or `match_any_comment` / empty list), and breaks after the first matched automation.
4. `handleCommentTrigger()` in [`lib/instagram.ts`](../lib/instagram.ts):
   - Decrypts the account access token via `lib/crypto.ts`.
   - Posts one random public reply from `public_reply_variants` to `/{comment.id}/replies`.
   - Upserts the commenter in `contacts` and logs `comment_received` in `message_log`.
   - Evaluates the Follow Gate (`requires_follow`) or builds the final link payload immediately.
   - Calls `sendOrQueueReply()`: if outbound sends in the last hour are `< 200`, dispatches the DM immediately via `dispatchInstagramDm()`; otherwise queues it in `send_queue`.

### 2. Follow Gate & DM Confirmation Flow (`handleMessageEvent`)

1. Meta's User Profile API restricts `is_user_follow_business` until the user has sent a DM to your business (granting user consent).
2. On an initial comment when `requires_follow` is enabled:
   - `checkFollowStatus(..., failOpenOnError = false)` calls `GET /{igsid}?fields=is_user_follow_business`.
   - If Meta returns `false` or `"User consent is required"`, AutoDMX sends a clean Follow Prompt (`@username` mention without external URLs + an `"I followed!"` quick-reply button) and sets `conversation_state.current_step = 'awaiting_follow_recheck'`.
3. When the user taps `"I followed!"` (or replies `"I followed"`, `"followed"`, or `"done"`):
   - `/api/webhook` routes `entry.messaging` / `entry.changes[messages]` (supporting `quick_reply.payload`, `message.text`, and `postback.payload`, while ignoring `is_echo`) to `handleMessageEvent()`.
   - Now that Meta has user consent, `checkFollowStatus(..., failOpenOnError = true)` queries `is_user_follow_business`, updates `contacts.follows_business`, and if following, atomically claims each pending `conversation_state` row (`current_step = 'completed'`) and delivers the link DM.

### 3. Tracked Link & Button Template Delivery

- Destination links (up to 3 per automation) are stored in `tracked_links` and wrapped as `${NEXT_PUBLIC_SITE_URL}/r/{id}`.
- `buildFinalMessagePayload()` constructs a Meta **Button Template** (`attachment.type = "template"`, `template_type = "button"`, `web_url` buttons) so links render as clean native buttons in the Instagram mobile app.
- If Meta ever rejects a template payload, `dispatchInstagramDm()` automatically retries once as plain text so delivery never fails silently.
- When a user taps the button, [`app/r/[id]/route.ts`](../app/r/%5Bid%5D/route.ts) records a row in `link_clicks` and responds with a `307` redirect to the original URL.

### 4. Background Queue Drain (`/api/cron/drain-queue`)

1. Every 10 minutes, GitHub Actions sends a `POST` request to `/api/cron/drain-queue` with `Authorization: Bearer ${CRON_SECRET}`.
2. The handler loads up to 50 unsent items from `send_queue` (`sent = false`, `scheduled_for <= now()`, `attempts < 5`).
3. Respecting the 200 DMs/hour/account budget and Meta's 7-day private-reply window, it dispatches each queued payload (`message_payload || { text }`), marks `sent = true`, and logs the outcome in `message_log`.

---

## Database Schema

Defined in [`supabase/migrations/20260628000000_init.sql`](../supabase/migrations/20260628000000_init.sql):

| Table | Purpose |
| --- | --- |
| `accounts` | Connected Instagram accounts, encrypted access tokens, app metadata |
| `automations` | Comment trigger rules, keywords, reply variants, DM text, links, follow gate |
| `contacts` | Commenters/leads (`igsid`, `username`, `follows_business`, `email`, `tags`) |
| `conversation_state` | Tracks `awaiting_follow_recheck` vs `completed` within the 24h DM window |
| `message_log` | Audit log for comments received, DMs sent/failed, and follow check outcomes |
| `send_queue` | Rate-limit overflow queue drained by `/api/cron/drain-queue` |
| `tracked_links` | Maps short UUID redirect IDs to destination URLs |
| `link_clicks` | Records timestamped click events from `/r/[id]` |
| `processed_comments` | Primary-key deduplication table preventing duplicate webhook processing |

---

## Security Model

- **Token Encryption at Rest:** `lib/crypto.ts` derives a 32-byte key from `ENCRYPTION_KEY` and stores tokens using AES-256-GCM (`iv:authTag:ciphertext`).
- **Webhook Verification:** Every `POST /api/webhook` request must pass HMAC-SHA256 verification against `META_APP_SECRET`.
- **Dashboard Authentication:** `middleware.ts` checks the `autodmx_session` cookie (SHA-256 signed expiry timestamp using `DASHBOARD_PASSWORD`) on all `/dashboard/*` and non-excluded `/api/*` routes.
- **Server-Only Database Access:** All database queries run server-side via `SUPABASE_SERVICE_ROLE_KEY`; the service key is never shipped to client components.
