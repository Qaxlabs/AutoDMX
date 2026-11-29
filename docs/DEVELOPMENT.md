# Development Guide

> For self-hosting setup instructions, see [`SETUP.md`](./SETUP.md). This guide is for contributors working directly on the AutoDMX codebase.

---

## Stack & Tooling

| Tool | Purpose |
| --- | --- |
| **Node.js 18+** | JavaScript runtime |
| **npm** | Package manager (`npm ci` for reproducible installs) |
| **TypeScript 5** | Strict type checking |
| **Next.js 14** | App Router UI & API route handlers |
| **Tailwind CSS** | Utility styling |
| **Supabase** | PostgreSQL database (`@supabase/supabase-js`, `@supabase/ssr`) |
| **ESLint** | Linting (`eslint-config-next`) |

---

## Common Commands

```bash
npm install          # Install dependencies
npm run dev          # Start local dev server at http://localhost:3000
npm run lint         # Run ESLint
npx tsc --noEmit     # Type-check without emitting files
npm run build        # Production build (requires valid Supabase URL/key in .env.local)
```

---

## Where Code Lives

| Area | Location |
| --- | --- |
| Landing page & marketing shell | `app/page.tsx`, `app/_components/` |
| Dashboard & automation rule editor | `app/dashboard/page.tsx`, `AutomationSlideOver.tsx`, `actions.ts` |
| Contacts & Analytics | `app/dashboard/contacts/`, `app/dashboard/analytics/` |
| Settings & token refresh | `app/dashboard/settings/` |
| Webhook & cron API routes | `app/api/webhook/route.ts`, `app/api/cron/drain-queue/route.ts` |
| Tracked link redirector | `app/r/[id]/route.ts` |
| Meta Graph API & Follow Gate engine | `lib/instagram.ts` |
| AES-256-GCM encryption | `lib/crypto.ts` |
| Supabase clients | `lib/supabase.ts`, `utils/supabase/server.ts` |
| Password auth middleware | `middleware.ts` |
| SQL schema migration | `supabase/migrations/20260628000000_init.sql` |
| Scheduled queue drain | `.github/workflows/cron.yml` |

---

## Local Testing Helpers

The repository includes two Node scripts for verifying routes and webhook signatures locally while `npm run dev` is running:

1. **Test webhook verification & cron auth:**
   ```bash
   node test-routes.js
   ```
2. **Simulate a signed Meta comment or DM webhook locally:**
   ```bash
   node mock-trigger.js comment <IG_USER_ID> <MEDIA_ID> "LINK"
   node mock-trigger.js dm <IG_USER_ID> <SENDER_IGSID> "I followed!"
   ```

For live end-to-end testing with Meta, expose port `3000` using a tunnel (such as `ngrok`) and temporarily point your Meta App webhook callback URL to the tunnel URL.

---

## Database Migrations

Schema changes must be additive and backward-compatible:

1. Create a new timestamped migration in `supabase/migrations/` rather than editing `20260628000000_init.sql` once deployed.
2. Apply and verify locally via `supabase db push` or the Supabase SQL Editor.
3. Document schema additions in [`ARCHITECTURE.md`](./ARCHITECTURE.md) and [`CHANGELOG.md`](../CHANGELOG.md).

---

## Contribution Checklist

- Run `npx tsc --noEmit` and `npm run lint` before opening a pull request.
- Never commit `.env.local`, access tokens, or `.log` files.
- Ensure any new sensitive API routes verify signatures or bearer secrets, and document any new environment variables in [`.env.example`](../.env.example) and [`SETUP.md`](./SETUP.md).
- Branch from `main` (which is the repository's default and production deployment branch).
