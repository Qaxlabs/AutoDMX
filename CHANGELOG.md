# Changelog

All notable changes to AutoDMX are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added
- Meta **Button Template** (`template_type: "button"`, `web_url` buttons) link delivery with automatic plain-text fallback (`lib/instagram.ts`)
- Dashboard React error boundary (`app/dashboard/error.tsx`) and client-side `AccountSwitcher` (`app/dashboard/analytics/AccountSwitcher.tsx`)
- Comprehensive self-hosting setup guide (`docs/SETUP.md`)
- Editorial landing page redesign with dual-phone showcase, FAQ accordion, and dismissible demo notice (`app/page.tsx`, `app/_components/`)

### Fixed
- Fixed Follow Gate querying nonexistent `follows_business` field instead of `is_user_follow_business` and failing open before DM user consent (`lib/instagram.ts`)
- Fixed Follow Prompt containing an external URL and added atomic `conversation_state` claiming + forgiving follow-confirmation matching (`lib/instagram.ts`)
- Added `quick_reply.payload` and `postback` handling plus `is_echo` filtering in `/api/webhook`
- Eliminated bot self-reply comment loops by skipping threaded `parent_id` replies, checking `ig_username` / `webhook_account_id` / `entryId` / reply-variant text, and breaking after the first matched rule (`app/api/webhook/route.ts`, `lib/instagram.ts`)
- Guarded `searchParams` and contact `tags` nulls across dashboard pages (`app/dashboard/**`, `app/login/page.tsx`)

### Removed
- Removed committed local logs (`dev_server.log`, `supabase_out.log`), scratch stub (`test_supabase.js`), and redundant placeholder docs

---

## [0.1.0] — 2026-07-01

### Added
- Instagram comment-to-DM automation engine (`lib/instagram.ts`)
- Webhook listener with Meta Graph API signature verification and deduplication (`app/api/webhook/route.ts`)
- Rate-limited `send_queue` + cron drain endpoint (`app/api/cron/drain-queue/route.ts`) + GitHub Actions workflow (`.github/workflows/cron.yml`)
- Tracked link redirector (`/r/[id]`) and Analytics dashboard (`app/dashboard/analytics/`)
- Contacts management, tagging, and CSV export (`app/dashboard/contacts/`)
- Settings page with Instagram credential refresh (`app/dashboard/settings/`)
- Password-protected dashboard middleware (`middleware.ts`)
- AES-256-GCM encryption for stored access tokens (`lib/crypto.ts`)
- Consolidated Supabase PostgreSQL schema (`supabase/migrations/20260628000000_init.sql`)
- Privacy, Terms, and Data Deletion compliance pages

[Unreleased]: https://github.com/Qaxlabs/AutoDMX/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/Qaxlabs/AutoDMX/releases/tag/v0.1.0
