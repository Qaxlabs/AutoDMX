<div align="center">

<img src="./public/logo.svg" alt="AutoDMX — Automate. Engage. Convert." width="360" />

<br />

# AutoDMX

### Turn Instagram Comments into Private DMs — Automatically.

> **Self-hosted, open-source ManyChat alternative for Instagram.**  
> Watch your Instagram posts and reels for trigger keywords, verify followers via Meta's API, and deliver tracked link buttons straight to their inbox — built with **Next.js 14**, **TypeScript**, and **Supabase**.

<!--
name: AutoDMX
description: Self-hosted, open-source Instagram comment-to-DM automation. Capture leads, deliver link buttons, and grow followers — straight from your comments.
homepage: https://autodmx.netlify.app
topics: instagram-automation, instagram-bot, comment-to-dm, instagram-dm, auto-reply, lead-generation, instagram-marketing, meta-graph-api, manychat-alternative, self-hosted, open-source, nextjs, typescript, supabase, tailwindcss, webhooks
-->

<p align="center">
  <a href="https://github.com/Qaxlabs/AutoDMX/stargazers"><img src="https://img.shields.io/github/stars/Qaxlabs/AutoDMX?style=social" alt="GitHub stars" /></a>
  <a href="https://github.com/Qaxlabs/AutoDMX/network/members"><img src="https://img.shields.io/github/forks/Qaxlabs/AutoDMX?style=social" alt="GitHub forks" /></a>
  <a href="https://github.com/Qaxlabs/AutoDMX/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" /></a>
  <a href="https://github.com/Qaxlabs/AutoDMX/issues"><img src="https://img.shields.io/github/issues/Qaxlabs/AutoDMX" alt="Open issues" /></a>
  <a href="https://github.com/Qaxlabs/AutoDMX/pulls"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Supabase-Postgres-3FCF8E?logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Meta-Graph_API-1877F2?logo=meta&logoColor=white" alt="Meta Graph API" />
</p>

<p align="center">
  <a href="https://autodmx.netlify.app"><strong>Live Demo</strong></a> ·
  <a href="./docs/SETUP.md"><strong>Setup Guide</strong></a> ·
  <a href="./docs/ARCHITECTURE.md"><strong>Architecture</strong></a> ·
  <a href="#-demo"><strong>Video</strong></a> ·
  <a href="https://github.com/Qaxlabs/AutoDMX/discussions"><strong>Discussions</strong></a>
</p>

Built by **[Qaxlabs](https://github.com/Qaxlabs)** ·
[Instagram](https://instagram.com/qaxlabs) ·
[YouTube](https://www.youtube.com/@Qaxlabs) ·
[X](https://x.com/qaxlabs)

</div>

---

## 🔎 What is AutoDMX?

**AutoDMX** is an open-source, self-hosted **Instagram comment-to-DM automation platform**. Use it to:

- 🤖 Auto-reply to comments with **keyword triggers** (`"LINK"`, `"GUIDE"`, `"PRICE"`) or **Match any comment**
- 🔘 Deliver tracked links as native **Meta Button Templates** (`web_url` buttons) with plain-text fallback
- 🔁 Gate links behind a **Follow Gate** (`is_user_follow_business` verification + `"I followed!"` quick reply)
- 📊 Track **comments, DMs, follow pass rates, and link clicks** in real time
- 🛡️ Stay within **Meta's 200 DMs/hour limit** with database-backed queuing and GitHub Actions cron

No monthly subscriber taxes, no vendor lock-in, and 100% ownership of your leads in Supabase.

---

## ✨ Features

- **Comment-to-DM Automation** — Trigger on specific reels/posts or across all posts with rotating public reply variants.
- **Follow Gate Verification** — Sends a clean `@username` follow prompt with an interactive `"I followed!"` button, verifies follow status after DM consent via `is_user_follow_business`, and unlocks your links.
- **Button Template Delivery** — Sends up to 3 tracked `/r/[id]` links as clean `web_url` buttons in DMs.
- **Self-Reply & Deduplication Guards** — Deduplicates `comment_id` in `processed_comments`, skips threaded replies (`parent_id`), ignores self-comments, and stops after the first matching rule.
- **AES-256-GCM Encryption** — Encrypts Instagram access tokens at rest (`lib/crypto.ts`) before saving to Postgres.
- **Contacts & CSV Export** — Searchable contact directory with custom tags, follow status badges, and 1-click CSV export.
- **Meta Compliance Ready** — Includes `/privacy`, `/terms`, and `/data-deletion` routes plus password-gated `/dashboard` middleware.

---

## 🖼️ Demo

Watch the walkthrough on YouTube:

<p align="center">
  <a href="https://youtu.be/vFVAcZa-Epk?si=p8wHPPWTRetEcK3i" target="_blank" rel="noopener">
    <img
      src="https://i.ytimg.com/vi/Yu7mTyr_rkU/maxresdefault.jpg"
      alt="AutoDMX — Demo Walkthrough"
      width="720"
    />
  </a>
</p>

<p align="center">
  <a href="https://youtu.be/vFVAcZa-Epk?si=p8wHPPWTRetEcK3i" target="_blank" rel="noopener">
    <strong>▶ Watch on YouTube</strong>
  </a>
  &nbsp;·&nbsp;
  <a href="https://youtu.be/vFVAcZa-Epk?si=p8wHPPWTRetEcK3i" target="_blank" rel="noopener">Short link</a>
</p>

---

## 🚀 Quick Start

For the full walkthrough (including Meta App setup, Tester invites, Netlify deployment, and GitHub Actions secrets), read the **[Setup Guide](./docs/SETUP.md)**.

### 1. Clone & install
```bash
git clone https://github.com/Qaxlabs/AutoDMX.git
cd AutoDMX
npm install
```

### 2. Apply Supabase schema
Create a project at [supabase.com](https://supabase.com/) and run [`supabase/migrations/20260628000000_init.sql`](./supabase/migrations/20260628000000_init.sql) in the SQL Editor (or run `supabase db push`).

### 3. Configure environment variables
```bash
cp .env.example .env.local
```

Generate a 32-byte encryption key:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Fill in `.env.local` (and your hosting provider's environment variables):

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `ENCRYPTION_KEY` | 32+ char secret for AES-256-GCM token encryption |
| `META_APP_ID` | Meta / Instagram App ID |
| `META_APP_SECRET` | Meta / Instagram App Secret |
| `META_VERIFY_TOKEN` | Random string you choose for webhook verification |
| `META_INITIAL_ACCESS_TOKEN` | Long-lived Instagram User Access Token |
| `CRON_SECRET` | Bearer secret protecting `/api/cron/drain-queue` |
| `DASHBOARD_PASSWORD` | Password protecting `/dashboard` |
| `NEXT_PUBLIC_SITE_URL` | Deployed URL (used for tracked `/r/` links) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public support email for legal/compliance pages |
| `OPERATOR_NAME` | Your name or brand for legal/compliance pages |

> ⚠️ **Never commit `.env.local`** — it is ignored by `.gitignore`.

### 4. Run locally or deploy to Netlify
```bash
npm run dev
```
Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) and sign in with `DASHBOARD_PASSWORD` to preview the UI and configure rules.

> ⚠️ **Important:** Live Instagram comment webhooks **will not trigger on `localhost`** because Meta requires a public HTTPS domain (such as your deployed **Netlify** URL) verified with your `META_VERIFY_TOKEN`. For local webhook simulation, use `node mock-trigger.js` or expose port `3000` with `ngrok`.

### 5. Deploy & connect Meta webhooks
1. Deploy the `main` branch to **Netlify** (or Vercel) with the environment variables above.
2. In your Meta App Dashboard, set the webhook Callback URL to `https://your-site.netlify.app/api/webhook` using your `META_VERIFY_TOKEN`, and subscribe to **both** `comments` and `messages`.

👉 **Follow [`docs/SETUP.md`](./docs/SETUP.md) for the complete, step-by-step instructions** covering Supabase SQL setup, Meta App permissions, Tester invites, Netlify deployment, webhook verification, and GitHub Actions cron secrets.

---

## 🏗️ Architecture

```text
┌─────────────────┐    webhook     ┌──────────────────┐
│  Instagram API  │ ─────────────► │  /api/webhook    │
└─────────────────┘                └────────┬─────────┘
         ▲                                  │
         │ Graph API v21.0                  ▼
         │                         ┌──────────────────┐
         └──────────────────────── │  lib/instagram   │
                                   │  (rules + gate)  │
                                   └────────┬─────────┘
                                            │
                            ┌───────────────┼───────────────┐
                            ▼               ▼               ▼
                      ┌──────────┐   ┌──────────┐   ┌──────────────┐
                      │ Supabase │   │ /r/[id]  │   │ GitHub       │
                      │ Postgres │   │ redirect │   │ Actions cron │
                      └──────────┘   └──────────┘   └──────────────┘
```

Read the full breakdown in **[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)**.

---

## 📚 Documentation

| Document | Description |
| --- | --- |
| **[Setup Guide](./docs/SETUP.md)** | Complete step-by-step self-hosting & Meta App configuration |
| **[Architecture](./docs/ARCHITECTURE.md)** | Code layout, webhook & Follow Gate flows, DB schema, security model |
| **[Deployment Guide](./docs/DEPLOYMENT.md)** | Netlify, Vercel, Docker, bare Node.js, and cron configuration |
| **[Development Guide](./docs/DEVELOPMENT.md)** | Local scripts (`mock-trigger.js`, `test-routes.js`), migrations, workflow |
| **[FAQ](./docs/FAQ.md)** | Common questions on Follow Gate, Button Templates, Meta modes, troubleshooting |
| **[Contributing](./CONTRIBUTING.md)** | How to report issues, propose features, and submit PRs |
| **[Security Policy](./SECURITY.md)** | Vulnerability disclosure and self-hosting hardening checklist |
| **[Roadmap](./ROADMAP.md)** & **[Changelog](./CHANGELOG.md)** | Planned improvements and release history |

---

## 📈 Why developers pick AutoDMX

| Feature | AutoDMX | Hosted SaaS (ManyChat, etc.) |
| --- | :---: | :---: |
| Self-hosted / full data ownership | ✅ | ❌ |
| Open source (MIT) | ✅ | ❌ |
| Meta rate-limit queue & guardrails | ✅ | ✅ |
| Follow Gate + Button Template DMs | ✅ | 💲 |
| Built-in click & conversion analytics | ✅ | 💲 |
| Free-tier deploy (Netlify / Vercel + Supabase) | ✅ | ❌ |

---

## 🪪 License & Support

Distributed under the **[MIT License](./LICENSE)**.

- 🐛 **Bugs & Features:** [GitHub Issues](https://github.com/Qaxlabs/AutoDMX/issues)
- 💬 **Questions:** [GitHub Discussions](https://github.com/Qaxlabs/AutoDMX/discussions)
- 🔒 **Security:** Follow [`SECURITY.md`](./SECURITY.md)

<div align="center">

**Built by [Qaxlabs](https://github.com/Qaxlabs) and contributors.**  
⭐ **Star this repository** if AutoDMX helps you automate your Instagram workflow!

</div>
