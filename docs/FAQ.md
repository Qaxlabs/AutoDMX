# Frequently Asked Questions

---

## General

### What is AutoDMX?
AutoDMX is an **open-source, self-hosted Instagram comment-to-DM automation platform** built by [Qaxlabs](https://github.com/Qaxlabs). When someone comments a matching keyword on a post or reel, AutoDMX replies publicly, optionally checks if they follow your account, and delivers tracked links via DM.

### Is AutoDMX free?
Yes. AutoDMX is released under the [MIT License](../LICENSE) with zero subscriber tiers or feature paywalls. You only pay for your own hosting and Supabase plan (both have free tiers to get started).

### Does AutoDMX work with both Creator and Business Instagram accounts?
Yes. Both **Creator** and **Business** accounts are supported by Meta's Instagram Messaging API. Personal Instagram accounts are not supported. Make sure **Settings → Messages and story replies → Message controls → Allow access to messages** is enabled inside the Instagram app.

---

## Setup & Deployment

### Why did my live Netlify site not update after `git push`?
The repository's default and production branch on GitHub (`Qaxlabs/AutoDMX`) is **`main`**. Make sure your changes are pushed to `main` (e.g., `git push origin master:main` if your local branch is named `master`).

### Why do I need to subscribe to both `comments` and `messages` webhooks?
- `comments` notifies AutoDMX when someone comments on your post or reel.
- `messages` notifies AutoDMX when a user replies or taps the **`I followed!`** quick-reply button in DMs so the Follow Gate can complete verification.

### What is `ENCRYPTION_KEY` used for?
`lib/crypto.ts` encrypts your Instagram access tokens using **AES-256-GCM** before writing them to Supabase. Generate a 32-byte key with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Automation, Follow Gate & Delivery

### How does the Follow Gate work?
Meta's User Profile API restricts `is_user_follow_business` until the user has sent your account a DM (establishing user consent). When **Require a follow before sending** is enabled:
1. On the initial comment, if Meta hasn't granted user consent yet (or returns `false`), AutoDMX sends your **Follow Prompt** mentioning `@yourhandle` with an **`I followed!`** quick-reply button (and no external links).
2. When the user taps **`I followed!`** (or replies `"followed"` / `"done"`), Meta grants consent and opens the 24-hour messaging window.
3. AutoDMX verifies `is_user_follow_business` and immediately sends your tracked links.

### How are links delivered in DMs?
AutoDMX wraps destination URLs into tracked `/r/[id]` links and sends them using Meta's structured **Button Template** (`template_type: "button"`, up to 3 `web_url` buttons). If Meta rejects a template payload on an edge case, AutoDMX automatically retries once as plain text. *(Note: Instagram renders interactive Button Templates inside the mobile app, not desktop web.)*

### Why did a new test account receive the public reply but not the DM?
Two common Meta rules cause this during testing:
1. **Meta App in Development Mode:** While in Development Mode, Meta blocks DMs to anyone who has not been added under **App Roles → Instagram Testers** (and accepted the invite in their Instagram app). Switch to **Live Mode** after App Review for public users.
2. **Non-follower link filtering / inbox privacy:** If Follow Gate is off and you test from a brand-new account that doesn't follow you and has strict message-request privacy settings, Instagram may filter or hide unsolicited DMs. Have the test account follow or accept tester invites, or enable **Follow Gate** so the initial prompt contains no external URLs.

### How does AutoDMX prevent spamming multiple replies to one comment?
AutoDMX guards against duplicate replies across multiple layers:
- Deduplicates `comment_id` in `processed_comments`
- Ignores threaded replies (`parent_id`)
- Ignores self-comments matching your `ig_user_id`, `webhook_account_id`, `ig_username`, or `public_reply_variants` text
- Stops after triggering the first matching automation rule

---

## Operations & Troubleshooting

### Why does `/api/webhook` return `403`?
- `META_APP_SECRET` does not match your Meta App Secret, or a proxy modified the raw request body before HMAC-SHA256 verification.

### Why does `/api/cron/drain-queue` return `401`?
- `CRON_SECRET` in GitHub Repository Secrets does not match `CRON_SECRET` in Netlify/Vercel.

### Where can I get help or report a bug?
- Open a [Bug Report or Feature Request](https://github.com/Qaxlabs/AutoDMX/issues)
- Join [GitHub Discussions](https://github.com/Qaxlabs/AutoDMX/discussions)
- Report security issues privately via [`SECURITY.md`](../SECURITY.md)
