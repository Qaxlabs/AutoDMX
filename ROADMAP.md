# 🗺️ Roadmap

This is a high-level, community-driven roadmap for AutoDMX. It is **not a commitment** — priorities shift based on user feedback, contributions, and Meta API changes.

Want to influence the roadmap? Open a [feature request](https://github.com/Qaxlabs/AutoDMX/issues/new?template=feature_request.md) or check [`CONTRIBUTING.md`](./CONTRIBUTING.md).

---

## ✅ Released

See [`CHANGELOG.md`](./CHANGELOG.md) for details.

- Instagram comment-to-DM automation engine (`lib/instagram.ts`)
- HMAC-SHA256 verified Meta webhook listener (`app/api/webhook/route.ts`)
- Comment deduplication (`processed_comments`) & multi-layer self-reply loop prevention
- Follow Gate (`is_user_follow_business` verification after DM user consent)
- Meta Button Template (`web_url`) link delivery with automatic plain-text fallback
- Tracked `/r/[id]` link redirector & analytics dashboard
- Contacts table with tags & CSV export
- Rate-limited `send_queue` + GitHub Actions cron drain (`/api/cron/drain-queue`)
- Password-protected dashboard (`middleware.ts`) & AES-256-GCM token encryption
- Privacy, Terms, and Data Deletion compliance pages

---

## 🚧 In Progress

- Automated unit and integration tests for webhook verification, Follow Gate state transitions, and queue draining
- Story reply and DM keyword trigger UI editors

---

## 🔮 Planned

### Core Platform
- [ ] **Multi-user authentication** — Optional Supabase Auth support for multi-operator teams
- [ ] **Rate-limit budget widget** — Dashboard indicator showing remaining hourly Meta DM capacity
- [ ] **Health check endpoint** — `/api/health` for uptime monitors

### Automation Features
- [ ] **Regex & negative keywords** — Exclude comments containing specified words
- [ ] **Multi-step DM sequences** — Follow-up reminders and lead-capture email collection flows
- [ ] **Story reply & mention triggers** — Dedicated UI rules for `story_reply` and `story_mention`

### Developer Experience
- [ ] **Automated test suite** — Vitest / Playwright coverage for webhook & dashboard flows
- [ ] **Official Dockerfile & Compose** — One-command container deployment alongside Supabase

---

## 🛑 Out of Scope

- General social media post scheduling
- Spam or growth-hacking features that violate Meta's Platform Terms

---

<div align="center">

Last updated November 2026.

</div>
