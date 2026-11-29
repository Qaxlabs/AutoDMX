import Link from "next/link";
import { AppShell } from "./_components/AppShell";
import { FaqAccordion, FaqItem } from "./_components/FaqAccordion";
import { SocialIcon, SocialLink, SocialKey } from "./_components/SocialLinks";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronLeft,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
  Bookmark,
  Star,
  Phone,
  Video,
  Camera,
} from "lucide-react";

const faqItems: FaqItem[] = [
  {
    question: "Is AutoDMX free?",
    answer:
      "Yes. AutoDMX is 100% open-source software released under the MIT license with zero subscriber tiers or seat limits. You host it on your own infrastructure (such as Netlify or Vercel + Supabase).",
  },
  {
    question: "Which Instagram accounts can I connect?",
    answer:
      "Any Instagram Professional account — both Creator and Business accounts work with Meta's official Instagram Messaging and Comments APIs.",
  },
  {
    question: "How does the Follow Gate work?",
    answer:
      "When enabled on a post or reel rule, AutoDMX checks follow status via Meta's is_user_follow_business field. First-time commenters receive a clean follow prompt with an interactive 'I followed!' button; once they tap it, AutoDMX verifies they follow @qaxlabs (or your handle) and delivers your link button.",
  },
  {
    question: "How are links delivered in DMs?",
    answer:
      "AutoDMX wraps your destination URLs into tracked /r/ links stored in Supabase and delivers them using Meta's structured Button Template (up to 3 clickable web_url buttons) with an automatic plain-text fallback.",
  },
  {
    question: "How does AutoDMX protect my account from Meta rate limits?",
    answer:
      "All Instagram tokens are encrypted at rest with AES-256-GCM. Outbound DMs enforce a 200-DMs-per-hour safety cap backed by a Supabase send_queue and a scheduled GitHub Actions cron worker.",
  },
  {
    question: "Can I export leads and track clicks?",
    answer:
      "Yes. Every commenter is saved in your Contacts table with follow status, tags, and interaction timestamps, ready for 1-click CSV export. The Analytics view breaks down comments, DMs, follow pass rates, and link clicks per post.",
  },
];

/* ------------------------------------------------------------------ */
/* Hero Phone Mockups (Editorial Dual-Phone Stage)                    */
/* ------------------------------------------------------------------ */

function HeroPostPhone() {
  return (
    <figure
      aria-label="Instagram post with comment trigger"
      className="w-[292px] shrink-0 rounded-[40px] bg-[#22221f] p-2 shadow-xl dark:border dark:border-neutral-800 dark:bg-[#18181b]"
    >
      <div className="relative min-h-[552px] overflow-hidden rounded-[32px] bg-white pb-4 text-left text-[12px] leading-[16px] text-[#262626]">
        {/* Dynamic Island & Status */}
        <span
          aria-hidden="true"
          className="absolute top-2 left-1/2 z-10 h-5 w-[72px] -translate-x-1/2 rounded-full bg-black"
        />
        <div
          aria-hidden="true"
          className="flex h-9 items-center justify-between px-6 pt-3 text-[12px] font-semibold"
        >
          <span>9:41</span>
          <span>5G</span>
        </div>

        {/* IG Header */}
        <div className="flex items-center gap-2 px-3 py-2">
          <span
            aria-hidden="true"
            className="m-1 inline-grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#22221f] text-[13px] font-semibold text-white ring-2 ring-white shadow-[0_0_0_4px_#e1306c]"
          >
            Q
          </span>
          <div className="grid min-w-0 flex-1">
            <strong className="font-semibold">qaxlabs</strong>
            <span className="text-[11px] leading-[14px] text-[#737373]">
              Instagram
            </span>
          </div>
          <MoreHorizontal className="h-5 w-5 text-[#262626]" />
        </div>

        {/* Post Graphic */}
        <div className="relative flex aspect-square flex-col justify-between overflow-hidden bg-[#f6e6d8] p-6 text-[#22221f]">
          <span
            aria-hidden="true"
            className="absolute -top-8 -right-8 h-36 w-36 rounded-full bg-[#e0834f]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-10 right-4 h-32 w-[72px] rounded-t-full bg-[#22221f]"
          />
          <span className="relative text-[11px] font-semibold tracking-[0.08em] text-[#c4490c] uppercase">
            New setup
          </span>
          <p className="relative max-w-[184px] text-[26px] leading-[29px] font-medium tracking-[-0.04em]">
            Comment LINK below and I&apos;ll send the repo.
          </p>
          <span className="relative self-start rounded-full bg-[#22221f] px-3 py-1.5 text-[11px] font-medium text-white">
            Keyword: LINK
          </span>
        </div>

        {/* IG Actions */}
        <div className="flex items-center gap-3 px-3 pt-2.5 pb-1">
          <Heart className="h-[20px] w-[20px]" />
          <MessageCircle className="h-[20px] w-[20px]" />
          <Send className="h-[20px] w-[20px]" />
          <Bookmark className="ml-auto h-[20px] w-[20px]" />
        </div>

        {/* Comments */}
        <div className="grid gap-2.5 px-3 pt-2">
          <div className="flex items-start gap-2">
            <span className="inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#62625e] text-[10px] font-semibold text-white">
              R
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] leading-[15px]">
                <strong className="font-semibold">rahul.dev</strong> LINK please!
              </p>
              <span className="text-[10px] text-[#737373]">1m · Reply</span>
            </div>
            <Heart className="mt-1 h-3.5 w-3.5 shrink-0 fill-[#ed4956] text-[#ed4956]" />
          </div>

          <div className="flex items-start gap-2 pl-7">
            <span className="inline-grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#22221f] text-[9px] font-semibold text-white">
              Q
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] leading-[15px]">
                <strong className="font-semibold">qaxlabs</strong>{" "}
                <em className="text-[10px] not-italic text-[#737373]">Creator</em>{" "}
                Sent you a DM! 📩
              </p>
              <span className="text-[10px] text-[#737373]">Just now</span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

function HeroDmPhone() {
  return (
    <figure
      aria-label="Instagram DM thread with button template"
      className="w-[292px] shrink-0 rounded-[40px] bg-[#22221f] p-2 shadow-xl dark:border dark:border-neutral-800 dark:bg-[#18181b]"
    >
      <div className="relative flex min-h-[552px] flex-col overflow-hidden rounded-[32px] bg-white pb-3 text-left text-[12px] leading-[16px] text-[#262626]">
        {/* Dynamic Island & Status */}
        <span
          aria-hidden="true"
          className="absolute top-2 left-1/2 z-10 h-5 w-[72px] -translate-x-1/2 rounded-full bg-black"
        />
        <div
          aria-hidden="true"
          className="flex h-9 items-center justify-between px-6 pt-3 text-[12px] font-semibold"
        >
          <span>9:41</span>
          <span>5G</span>
        </div>

        {/* DM Header */}
        <div className="flex items-center gap-2 border-b border-[#efefef] px-3 pt-2 pb-3">
          <ChevronLeft className="h-5 w-5" />
          <span className="inline-grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#22221f] text-[12px] font-semibold text-white">
            Q
          </span>
          <div className="grid min-w-0 flex-1">
            <strong className="font-semibold">qaxlabs</strong>
            <span className="text-[11px] leading-[14px] text-[#737373]">
              Active now
            </span>
          </div>
          <Phone className="h-4 w-4 text-[#262626]" />
          <Video className="h-5 w-5 text-[#262626]" />
        </div>

        {/* Thread */}
        <div className="grid flex-1 content-start gap-2.5 px-3 py-4">
          <span className="text-center text-[11px] text-[#737373]">Today 9:41 AM</span>

          <div className="grid justify-items-end gap-0.5 text-[11px] text-[#737373]">
            <span>Replied to comment</span>
            <em className="rounded-2xl bg-[#f5f5f5] px-3 py-1.5 not-italic text-[#555]">
              LINK please!
            </em>
          </div>

          <div className="max-w-[232px] rounded-2xl bg-[#efefef] px-3 py-2.5 text-[12.5px] leading-[17px] text-[#262626]">
            Please follow @qaxlabs first and tap &quot;I followed!&quot; below.
          </div>

          <div className="justify-self-end rounded-2xl bg-[#5b5bf0] px-3 py-2 text-[12.5px] leading-[17px] text-white">
            I followed!
          </div>

          <div className="max-w-[232px] overflow-hidden rounded-2xl bg-[#efefef] text-[#262626]">
            <p className="p-3 text-[12.5px] leading-[17px]">
              Hey! Thanks for following. Tap below to open the repository:
            </p>
            <div className="grid">
              <span className="border-t border-[#dbdbdb] px-3 py-2.5 text-center text-[12px] font-semibold text-[#0095f6]">
                Open Link
              </span>
            </div>
          </div>
        </div>

        {/* Composer */}
        <div className="mx-3 flex items-center gap-2 rounded-full border border-[#dbdbdb] p-1">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0095f6] text-white">
            <Camera className="h-4 w-4" />
          </span>
          <span className="flex-1 pl-1 text-[13px] text-[#737373]">
            Message...
          </span>
        </div>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  const communityOrder: SocialKey[] = ["instagram", "youtube", "x", "github"];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "AutoDMX",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Node.js, Linux, macOS, Windows",
        url: "https://autodmx.netlify.app",
        downloadUrl: "https://github.com/Qaxlabs/AutoDMX",
        softwareVersion: "0.1.0",
        license: "https://opensource.org/licenses/MIT",
        description:
          "Open-source, self-hosted ManyChat alternative for Instagram comment-to-DM automation with Follow Gate, Meta Button Templates, click analytics, and Supabase data ownership.",
        author: {
          "@type": "Organization",
          name: "Qaxlabs",
          url: "https://github.com/Qaxlabs",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <AppShell
      variant="marketing"
      cta={{ label: "Get started", href: "/dashboard" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ====================== 1. Hero ====================== */}
      <section className="mx-auto w-[min(100%-48px,1080px)] pt-14 text-center sm:w-[min(100%-64px,1080px)] sm:pt-20">
        <h1 className="mx-auto max-w-[800px] text-balance text-[36px] leading-[40px] font-semibold tracking-[-0.045em] text-[#22221f] sm:text-[60px] sm:leading-[60px] dark:text-white">
          Turn Instagram comments
          <br className="hidden sm:inline" /> into private replies.
        </h1>

        <p className="mx-auto mt-6 max-w-[560px] text-pretty text-base leading-6 text-[#62625e] dark:text-neutral-400">
          When someone comments a keyword on your post or reel, AutoDMX sends
          them a DM automatically. Free, open source, self-hosted with Supabase.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/dashboard"
            className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-xl border border-[#22221f] bg-[#22221f] px-6 py-3 text-base font-medium text-white transition-all hover:bg-[#3c3c36] active:scale-[0.98] dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            Open AutoDMX
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href="#how"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#22221f] underline-offset-4 hover:underline dark:text-neutral-200"
          >
            See how it works
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>

        <a
          href="https://github.com/Qaxlabs/AutoDMX"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#62625e] underline-offset-4 transition-colors hover:text-[#22221f] hover:underline dark:text-neutral-400 dark:hover:text-white"
        >
          <Star className="h-3.5 w-3.5 fill-current text-[#22221f] dark:text-white" />
          <span>Built by Qaxlabs · Self-hosted ManyChat alternative on GitHub</span>
        </a>

        {/* Warm Peach Dual-Phone Showcase Stage */}
        <div
          role="group"
          aria-label="A comment on an Instagram post becomes a private DM"
          className="mt-12 overflow-hidden rounded-3xl border border-[#ead9c8] bg-[#f6e6d8] px-4 pt-10 pb-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-6 lg:px-8 lg:pt-12 lg:pb-0 dark:border-[#33261d] dark:bg-[#1a1410]"
        >
          <div className="flex flex-col items-center justify-end gap-4 lg:flex-row lg:items-end">
            <div className="flex h-auto items-start overflow-hidden lg:h-[520px]">
              <HeroPostPhone />
            </div>
          </div>

          <div className="hidden max-w-[176px] justify-items-center gap-3 self-center pb-12 text-center lg:grid">
            <span className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#ead9c8] bg-white px-3.5 py-2 text-xs font-medium text-[#22221f] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200">
              <span>Trigger</span>
              <code className="font-mono font-semibold text-[#c4490c] dark:text-orange-400">
                LINK
              </code>
            </span>
            <span aria-hidden="true" className="h-12 w-px bg-[#d7af8f] dark:bg-neutral-700" />
            <span className="text-xs leading-4 text-[#62625e] dark:text-neutral-400">
              Public reply + button DM in under 1s
            </span>
          </div>

          <div className="mt-6 flex flex-col items-center justify-start gap-4 lg:mt-0 lg:flex-row lg:items-end">
            <div className="flex h-auto items-start overflow-hidden lg:h-[520px]">
              <HeroDmPhone />
            </div>
          </div>
        </div>
      </section>

      {/* ====================== 2. Editorial Tagline ====================== */}
      <section
        aria-label="What AutoDMX does"
        className="mx-auto w-[min(100%-48px,1080px)] py-20 text-center sm:w-[min(100%-64px,1080px)] sm:py-24"
      >
        <p className="mx-auto max-w-[760px] text-balance text-[30px] leading-[36px] font-semibold tracking-[-0.04em] text-[#22221f] sm:text-[48px] sm:leading-[48px] dark:text-white">
          Someone comments{" "}
          <span className="text-[#c4490c] dark:text-orange-400">LINK</span>.
          <br className="hidden sm:inline" /> The button lands in their inbox
          <br className="hidden sm:inline" />{" "}
          <span className="text-[#8b8b85] dark:text-neutral-500">
            before they scroll past your reel.
          </span>
        </p>
      </section>

      {/* ====================== 3. How It Works (3 Steps) ====================== */}
      <section
        id="how"
        className="mx-auto w-[min(100%-48px,1080px)] scroll-mt-24 py-16 sm:w-[min(100%-64px,1080px)] sm:py-20"
      >
        <div className="max-w-[680px]">
          <h2 className="text-[30px] leading-[36px] font-semibold tracking-[-0.03em] text-[#22221f] dark:text-white">
            How it works
          </h2>
          <p className="mt-4 text-base leading-6 text-[#62625e] dark:text-neutral-400">
            Deliver a product link, GitHub repo, or lead magnet the second
            someone comments. You control the triggers, follow gate, and data.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {/* Step 1 */}
          <div className="flex flex-col rounded-3xl border border-[#deded7] bg-white p-2 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="grid min-h-[260px] content-center gap-2 overflow-hidden rounded-2xl bg-[#f3f3ee] p-4 dark:bg-neutral-950/60">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-[#22221f] bg-white px-3 py-2 dark:border-white dark:bg-neutral-900">
                  <p className="text-xs font-medium">Meta Graph API</p>
                  <p className="text-[11px] text-[#62625e] dark:text-neutral-400">
                    Direct webhook
                  </p>
                </div>
                <div className="rounded-lg border border-[#deded7] bg-white px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
                  <p className="text-xs font-medium">AES-256-GCM</p>
                  <p className="text-[11px] text-[#62625e] dark:text-neutral-400">
                    Encrypted token
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-[#deded7] bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#22221f] text-xs font-semibold text-white dark:bg-white dark:text-black">
                    Q
                  </span>
                  <div className="grid min-w-0 flex-1">
                    <span className="text-sm font-medium">@qaxlabs</span>
                    <span className="text-xs text-[#62625e] dark:text-neutral-400">
                      Creator / Business
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#f0fdf4] px-2 py-0.5 text-xs font-medium text-[#166534] dark:bg-emerald-950/50 dark:text-emerald-400">
                    <Check className="h-3 w-3" />
                    Connected
                  </span>
                </div>
              </div>
            </div>
            <div className="px-4 pt-6 pb-4">
              <h3 className="text-xl leading-7 font-semibold tracking-[-0.02em]">
                1. Connect your account
              </h3>
              <p className="mt-2 text-sm leading-5 text-[#62625e] dark:text-neutral-400">
                Add your Meta App and Supabase keys to your host. AutoDMX
                encrypts your access token at rest and syncs your posts.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col rounded-3xl border border-[#deded7] bg-white p-2 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="grid min-h-[260px] content-center gap-2 overflow-hidden rounded-2xl bg-[#f3f3ee] p-4 dark:bg-neutral-950/60">
              <div className="rounded-xl border border-[#deded7] bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#f6e6d8]">
                    <span className="absolute -top-3 -right-3 h-7 w-7 rounded-full bg-[#e0834f]" />
                  </div>
                  <div className="grid min-w-0 flex-1">
                    <span className="truncate text-sm font-medium">
                      AI Agent Setup Reel
                    </span>
                    <span className="text-xs text-[#62625e] dark:text-neutral-400">
                      Specific post rule
                    </span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-[#deded7] bg-[#faf9f6] px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
                <p className="mb-1.5 text-[11px] font-medium text-[#62625e] dark:text-neutral-400">
                  Keywords
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["LINK", "REPO", "GUIDE"].map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md bg-[#22221f] px-2 py-0.5 text-xs font-medium text-white dark:bg-white dark:text-black"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-[#deded7] bg-white px-3 py-2 text-xs dark:border-neutral-800 dark:bg-neutral-900">
                <span className="font-medium">Require follow gate</span>
                <span className="rounded-md bg-[#f0fdf4] px-2 py-0.5 font-medium text-[#166534] dark:bg-emerald-950/50 dark:text-emerald-400">
                  Enabled
                </span>
              </div>
            </div>
            <div className="px-4 pt-6 pb-4">
              <h3 className="text-xl leading-7 font-semibold tracking-[-0.02em]">
                2. Pick a post, set a rule
              </h3>
              <p className="mt-2 text-sm leading-5 text-[#62625e] dark:text-neutral-400">
                Select any reel or post in the dashboard, enter trigger keywords,
                public reply variants, tracked links, and optional follow gate.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col rounded-3xl border border-[#deded7] bg-white p-2 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="grid min-h-[260px] content-center gap-2 overflow-hidden rounded-2xl bg-[#f3f3ee] p-4 dark:bg-neutral-950/60">
              <div className="rounded-xl border border-[#deded7] bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="grid divide-y divide-[#deded7] text-xs dark:divide-neutral-800">
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium">Comment matched</p>
                      <p className="text-[11px] text-[#62625e] dark:text-neutral-400">
                        @rahul.dev · &quot;LINK&quot;
                      </p>
                    </div>
                    <span className="rounded bg-[#f0fdf4] px-2 py-0.5 font-medium text-[#166534] dark:bg-emerald-950/50 dark:text-emerald-400">
                      0.4s
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium">Follow gate verified</p>
                      <p className="text-[11px] text-[#62625e] dark:text-neutral-400">
                        is_user_follow_business
                      </p>
                    </div>
                    <span className="rounded bg-[#f0fdf4] px-2 py-0.5 font-medium text-[#166534] dark:bg-emerald-950/50 dark:text-emerald-400">
                      passed
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium">Button DM delivered</p>
                      <p className="text-[11px] text-[#62625e] dark:text-neutral-400">
                        Tracked /r/ link clicked
                      </p>
                    </div>
                    <span className="rounded bg-[#f0fdf4] px-2 py-0.5 font-medium text-[#166534] dark:bg-emerald-950/50 dark:text-emerald-400">
                      sent
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-4 pt-6 pb-4">
              <h3 className="text-xl leading-7 font-semibold tracking-[-0.02em]">
                3. AutoDMX handles the rest
              </h3>
              <p className="mt-2 text-sm leading-5 text-[#62625e] dark:text-neutral-400">
                Webhooks are deduplicated, self-replies are blocked, contacts are
                saved, and clicks flow straight to your Analytics tab.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== 4. Features Bento Grid ====================== */}
      <section
        id="features"
        className="mx-auto w-[min(100%-48px,1080px)] scroll-mt-24 pt-4 pb-20 sm:w-[min(100%-64px,1080px)]"
      >
        <div className="max-w-[680px]">
          <h2 className="text-[30px] leading-[36px] font-semibold tracking-[-0.03em] text-[#22221f] dark:text-white">
            Features
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-6">
          {/* Cell A (Wide 4 cols): Follow Gate + Button Template */}
          <div className="flex flex-col rounded-3xl border border-[#deded7] bg-white p-2 lg:col-span-4 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="grid min-h-[280px] items-center gap-6 overflow-hidden rounded-2xl bg-[#f3f3ee] p-6 sm:grid-cols-2 dark:bg-neutral-950/60">
              <div className="mx-auto flex w-full max-w-[280px] flex-col overflow-hidden rounded-2xl border border-[#dbdbdb] bg-white pb-3 text-[12px] text-[#262626] shadow-sm">
                <div className="flex items-center gap-2 border-b border-[#efefef] px-3 py-2.5">
                  <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-[#22221f] text-[11px] font-semibold text-white">
                    Q
                  </span>
                  <div className="grid">
                    <strong className="font-semibold">qaxlabs</strong>
                    <span className="text-[10px] text-[#737373]">Active now</span>
                  </div>
                </div>
                <div className="grid gap-2 px-3 pt-3">
                  <div className="rounded-2xl bg-[#efefef] p-3 text-[12px] leading-[17px]">
                    Please follow @qaxlabs first and tap below to unlock your link!
                  </div>
                  <div className="justify-self-end rounded-full border border-[#dbdbdb] bg-white px-3 py-1 text-[11px] font-semibold text-[#0095f6]">
                    I followed!
                  </div>
                </div>
              </div>

              <div className="mx-auto grid w-full max-w-[260px] gap-2 text-[12px] text-[#262626]">
                <div className="justify-self-end rounded-2xl bg-[#5b5bf0] px-3 py-1.5 text-[12px] text-white">
                  I followed!
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#dbdbdb] bg-white shadow-sm">
                  <p className="p-3 text-[12px] leading-[17px]">
                    Here is the link you requested:
                  </p>
                  <div className="border-t border-[#dbdbdb] px-3 py-2.5 text-center font-semibold text-[#0095f6]">
                    Open Link
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 pt-6 pb-4">
              <h3 className="text-xl leading-7 font-semibold tracking-[-0.02em]">
                Follow gate &amp; Button DMs
              </h3>
              <p className="mt-2 text-sm leading-5 text-[#62625e] dark:text-neutral-400">
                Ask non-followers to follow before unlocking links, verify via
                Meta&apos;s API once they tap &quot;I followed!&quot;, and send clean URL
                buttons instead of raw plain-text links.
              </p>
            </div>
          </div>

          {/* Cell B (2 cols): Rotating Replies & Triggers */}
          <div className="flex flex-col rounded-3xl border border-[#deded7] bg-white p-2 lg:col-span-2 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="grid min-h-[280px] content-center gap-2 overflow-hidden rounded-2xl bg-[#f3f3ee] p-5 dark:bg-neutral-950/60">
              {[
                "Thanks! Check your DMs 📩",
                "Sent you a DM! Let me know.",
                "Just dropped it in your inbox!",
              ].map((variant, i) => (
                <div
                  key={variant}
                  className="rounded-xl border border-[#deded7] bg-white px-3 py-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <span className="font-mono text-[10px] text-[#c4490c] uppercase dark:text-orange-400">
                    Variant {i + 1}
                  </span>
                  <p className="mt-0.5 font-medium text-[#22221f] dark:text-neutral-200">
                    {variant}
                  </p>
                </div>
              ))}
            </div>
            <div className="px-4 pt-6 pb-4">
              <h3 className="text-xl leading-7 font-semibold tracking-[-0.02em]">
                Multiple reply variants
              </h3>
              <p className="mt-2 text-sm leading-5 text-[#62625e] dark:text-neutral-400">
                Rotate up to 3 public comment replies automatically with built-in
                self-reply loop guards.
              </p>
            </div>
          </div>

          {/* Cell C (2 cols): Contacts & CSV */}
          <div className="flex flex-col rounded-3xl border border-[#deded7] bg-white p-2 lg:col-span-2 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="grid min-h-[280px] content-center overflow-hidden rounded-2xl bg-[#f3f3ee] p-5 dark:bg-neutral-950/60">
              <div className="rounded-xl border border-[#deded7] bg-white p-3.5 text-[#262626] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
                <div className="flex items-baseline justify-between pb-2.5">
                  <strong className="text-xs font-semibold">Contacts</strong>
                  <span className="text-[11px] text-[#62625e] dark:text-neutral-400">
                    CSV Export
                  </span>
                </div>
                <div className="divide-y divide-[#deded7]/60 dark:divide-neutral-800">
                  {[
                    { user: "@ananya.ui", tag: "Following", active: true },
                    { user: "@dev.kiran", tag: "lead-magnet", active: true },
                    { user: "@rohan_builds", tag: "Not checked", active: false },
                  ].map((row) => (
                    <div
                      key={row.user}
                      className="flex items-center justify-between gap-2 py-2 text-xs"
                    >
                      <span className="truncate font-medium">{row.user}</span>
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                          row.active
                            ? "bg-[#f0fdf4] text-[#166534] dark:bg-emerald-950/50 dark:text-emerald-400"
                            : "bg-[#f3f3ee] text-[#62625e] dark:bg-neutral-800 dark:text-neutral-400"
                        }`}
                      >
                        {row.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="px-4 pt-6 pb-4">
              <h3 className="text-xl leading-7 font-semibold tracking-[-0.02em]">
                Contacts &amp; lead capture
              </h3>
              <p className="mt-2 text-sm leading-5 text-[#62625e] dark:text-neutral-400">
                Every commenter is saved in Supabase with tags, follow status,
                and 1-click CSV export.
              </p>
            </div>
          </div>

          {/* Cell D (Wide 4 cols): Delivery logs & Click analytics */}
          <div className="flex flex-col rounded-3xl border border-[#deded7] bg-white p-2 lg:col-span-4 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="grid min-h-[280px] content-center overflow-hidden rounded-2xl bg-[#f3f3ee] p-6 dark:bg-neutral-950/60">
              <div className="rounded-xl border border-[#deded7] bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="grid grid-cols-2 gap-3 pb-4 sm:grid-cols-4">
                  {[
                    { label: "Comments", value: "2,184" },
                    { label: "DMs sent", value: "1,940" },
                    { label: "Follow rate", value: "74%" },
                    { label: "Link clicks", value: "1,290" },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg bg-[#faf9f6] p-3 dark:bg-neutral-950"
                    >
                      <div className="font-mono text-[10px] text-[#62625e] uppercase dark:text-neutral-400">
                        {m.label}
                      </div>
                      <div className="mt-1 text-lg font-semibold">{m.value}</div>
                    </div>
                  ))}
                </div>
                <div className="divide-y divide-[#deded7] border-t border-[#deded7] text-xs dark:divide-neutral-800 dark:border-neutral-800">
                  <div className="flex items-center justify-between py-2">
                    <span className="truncate font-medium">
                      Reel — AI Agent Turns Web Into MCP
                    </span>
                    <span className="font-mono text-[11px] text-[#166534] dark:text-emerald-400">
                      68% CTR
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="truncate font-medium">
                      Post — Free Self-Hosted Guide
                    </span>
                    <span className="font-mono text-[11px] text-[#166534] dark:text-emerald-400">
                      54% CTR
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-4 pt-6 pb-4">
              <h3 className="text-xl leading-7 font-semibold tracking-[-0.02em]">
                Delivery logs &amp; click analytics
              </h3>
              <p className="mt-2 text-sm leading-5 text-[#62625e] dark:text-neutral-400">
                Track comment triggers, follow verification passes, queued DM
                deliveries, and per-link click-through rates from one dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== 5. Dark Architecture Band ====================== */}
      <section className="mx-auto w-[min(100%-48px,1080px)] pb-20 sm:w-[min(100%-64px,1080px)]">
        <div className="grid items-center gap-10 rounded-3xl bg-[#22221f] p-8 text-white sm:p-14 lg:grid-cols-2 lg:gap-16 dark:border dark:border-neutral-800 dark:bg-[#141416]">
          <div>
            <h2 className="text-[30px] leading-[36px] font-semibold tracking-[-0.03em]">
              Open code you can inspect.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#bdbdb5]">
              AutoDMX owns the webhook deduplication, AES-256-GCM encryption,
              follow-gate state machine, rate-limited send queue, and link
              analytics — connected straight to your Meta App and Supabase.
            </p>
            <a
              href="https://github.com/Qaxlabs/AutoDMX"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline"
            >
              Explore the source
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-6">
            <div className="grid grid-cols-[1fr_1.4fr] gap-x-6 gap-y-1 border-b border-[#4a4a43] pb-5 dark:border-neutral-800">
              <span className="row-span-2 font-mono text-[11px] text-[#bdbdb5]">
                Web &amp; Webhooks
              </span>
              <strong className="text-base font-medium">Next.js 14 + TypeScript</strong>
              <span className="text-xs text-[#bdbdb5]">
                App Router dashboard &amp; HMAC-verified Meta webhooks
              </span>
            </div>

            <div className="grid grid-cols-[1fr_1.4fr] gap-x-6 gap-y-1 border-b border-[#4a4a43] pb-5 dark:border-neutral-800">
              <span className="row-span-2 font-mono text-[11px] text-[#bdbdb5]">
                Your Data
              </span>
              <strong className="text-base font-medium">Supabase Postgres</strong>
              <span className="text-xs text-[#bdbdb5]">
                Contacts, automations, message logs, clicks &amp; tokens
              </span>
            </div>

            <div className="grid grid-cols-[1fr_1.4fr] gap-x-6 gap-y-1 border-b border-[#4a4a43] pb-5 dark:border-neutral-800">
              <span className="row-span-2 font-mono text-[11px] text-[#bdbdb5]">
                Background Queue
              </span>
              <strong className="text-base font-medium">GitHub Actions Cron</strong>
              <span className="text-xs text-[#bdbdb5]">
                Drains queued DMs safely under 200 sends/hour
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== 6. Self-host vs SaaS Comparison ====================== */}
      <section
        id="setup"
        className="mx-auto w-[min(100%-48px,1080px)] scroll-mt-24 pb-20 sm:w-[min(100%-64px,1080px)]"
      >
        <div className="max-w-[680px]">
          <h2 className="text-[30px] leading-[36px] font-semibold tracking-[-0.03em] text-[#22221f] dark:text-white">
            Self-host AutoDMX. Own everything.
          </h2>
          <p className="mt-4 text-base leading-6 text-[#62625e] dark:text-neutral-400">
            Stop paying subscriber taxes as your audience grows. Deploy AutoDMX
            to Netlify or Vercel with your own Supabase database in minutes.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col rounded-3xl border border-[#c4490c] bg-white p-7 sm:p-8 dark:border-orange-500/70 dark:bg-neutral-900/60">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">
              AutoDMX (Self-Hosted)
            </h3>
            <span className="mt-1 text-xs font-medium text-[#c4490c] dark:text-orange-400">
              $0 / month · MIT open-source license
            </span>
            <p className="mt-4 text-sm leading-6 text-[#62625e] dark:text-neutral-400">
              Run directly on Netlify or Vercel with your own Supabase Postgres
              instance and Meta App credentials.
            </p>
            <ul className="my-6 list-disc space-y-2 pl-5 text-sm text-[#62625e] dark:text-neutral-400">
              <li>Unlimited contacts, automations, and tracked links</li>
              <li>AES-256-GCM encrypted Instagram access tokens at rest</li>
              <li>100% ownership of leads, logs, and analytics data</li>
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-6">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22221f] underline-offset-4 hover:underline dark:text-white"
              >
                Launch Dashboard
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="https://github.com/Qaxlabs/AutoDMX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#62625e] underline-offset-4 hover:text-[#22221f] hover:underline dark:text-neutral-400 dark:hover:text-white"
              >
                Setup docs
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border border-[#deded7] bg-white p-7 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900/60">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">
              Hosted SaaS (ManyChat, etc.)
            </h3>
            <span className="mt-1 text-xs text-[#62625e] dark:text-neutral-400">
              Recurring per-subscriber monthly pricing
            </span>
            <p className="mt-4 text-sm leading-6 text-[#62625e] dark:text-neutral-400">
              Convenient to start, but monthly costs climb as your contact count
              scales and your audience data lives on third-party servers.
            </p>
            <ul className="my-6 list-disc space-y-2 pl-5 text-sm text-[#62625e] dark:text-neutral-400">
              <li>Pricing tiers scale up with follower &amp; contact volume</li>
              <li>Contacts and conversation history locked in proprietary SaaS</li>
              <li>Paywalls around analytics, exports, and branding removal</li>
            </ul>
            <div className="mt-auto">
              <span className="text-xs font-mono text-[#8b8b85] dark:text-neutral-500">
                Built as a clean, transparent alternative by Qaxlabs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== 7. FAQ ====================== */}
      <section
        id="faq"
        className="mx-auto w-[min(100%-48px,1080px)] scroll-mt-24 pb-20 sm:w-[min(100%-64px,1080px)]"
      >
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <h2 className="text-[30px] leading-[36px] font-semibold tracking-[-0.03em] text-[#22221f] dark:text-white">
              FAQ
            </h2>
          </div>
          <div>
            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* ====================== 8. Community / Qaxlabs ====================== */}
      <section className="mx-auto w-[min(100%-48px,1080px)] pb-12 sm:w-[min(100%-64px,1080px)]">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#deded7] bg-white p-7 sm:flex-row sm:items-center sm:p-10 dark:border-neutral-800 dark:bg-neutral-900/60">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-wider text-[#c4490c] uppercase dark:text-orange-400">
              Built by Qaxlabs
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#22221f] dark:text-white">
              Follow the open-source build.
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[#62625e] dark:text-neutral-400">
              Walkthroughs, setup tutorials, and releases on Instagram, YouTube,
              X, and GitHub.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {communityOrder.map((n) => (
              <SocialLink key={n} network={n} variant="with-handle" />
            ))}
          </div>
        </div>
      </section>

      {/* ====================== 9. Closing CTA ====================== */}
      <section className="mx-auto w-[min(100%-48px,1080px)] py-20 text-center sm:w-[min(100%-64px,1080px)]">
        <h2 className="text-[30px] leading-[36px] font-semibold tracking-[-0.035em] text-[#22221f] sm:text-[36px] sm:leading-[40px] dark:text-white">
          Set up your first automation
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-6 text-[#62625e] dark:text-neutral-400">
          Connect Instagram, pick a reel, and deliver your first DM in minutes.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
          <Link
            href="/dashboard"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#22221f] bg-[#22221f] px-6 py-3 text-base font-medium text-white transition-all hover:bg-[#3c3c36] active:scale-[0.98] dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            Launch Dashboard
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href="https://github.com/Qaxlabs/AutoDMX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#deded7] bg-transparent px-5 py-3 text-sm font-medium text-[#22221f] transition-colors hover:bg-[#f3f3ee] dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-900"
          >
            <SocialIcon network="github" className="h-4 w-4" />
            Star on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </AppShell>
  );
}
