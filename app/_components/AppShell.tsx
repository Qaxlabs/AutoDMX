import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark, SocialIcon, SocialLinks } from "./SocialLinks";
import { ThemeToggle } from "./ThemeToggle";
import { MarketingMobileMenu } from "./MarketingMobileMenu";
import { DemoBanner } from "./DemoBanner";

/* ------------------------------------------------------------------ */
/* AppShell                                                            */
/* ------------------------------------------------------------------ */

type NavItem = { label: string; href: string; active?: boolean };

export type AppShellProps = {
  /** When true, renders the marketing nav (Home). When false, renders the dashboard nav. */
  variant: "marketing" | "dashboard";
  /** Active route for the dashboard variant. */
  activeNav?: "dashboard" | "contacts" | "analytics" | "settings";
  /** Status pill text shown on the dashboard variant. */
  statusText?: string;
  /** Optional CTA button in the top right (e.g. "Launch Dashboard" on home). */
  cta?: { label: string; href: string };
  children: React.ReactNode;
  /** Suppress the in-page footer (used by legal pages that print their own). */
  hideFooter?: boolean;
};

const marketingNav: NavItem[] = [
  { label: "How it works", href: "/#how" },
  { label: "Features", href: "/#features" },
  { label: "Self-host it", href: "/#setup" },
  { label: "FAQ", href: "/#faq" },
];

const dashboardNav: NavItem[] = [
  { label: "Overview", href: "/dashboard" },
  { label: "Contacts", href: "/dashboard/contacts" },
  { label: "Analytics", href: "/dashboard/analytics" },
  { label: "Settings", href: "/dashboard/settings" },
];

function isActive(item: NavItem, current?: string) {
  if (!current) return false;
  if (item.href === "/dashboard") return current === "dashboard";
  return item.href.endsWith(`/${current}`);
}

/**
 * Shared chrome: sticky editorial header, main content, and minimalist footer.
 */
export function AppShell({
  variant,
  activeNav,
  statusText = "System online",
  cta,
  children,
  hideFooter = false,
}: AppShellProps) {
  const isMarketing = variant === "marketing";

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#22221f] transition-colors duration-200 dark:bg-[#09090b] dark:text-neutral-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[#22221f] focus:shadow"
      >
        Skip to content
      </a>

      {isMarketing && <DemoBanner />}

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#deded7] bg-[#faf9f6]/95 backdrop-blur-md dark:border-neutral-800 dark:bg-[#09090b]/90">
        <div
          className={`mx-auto flex items-center justify-between gap-6 px-6 sm:px-8 ${
            isMarketing ? "min-h-[76px] max-w-[1280px]" : "h-16 max-w-7xl"
          }`}
        >
          {/* Left: Brand + GitHub Pill (Marketing) or Nav (Dashboard) */}
          <div className="flex items-center gap-4 sm:gap-5">
            <BrandMark />

            {isMarketing && (
              <a
                href="https://github.com/Qaxlabs/AutoDMX"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View AutoDMX on GitHub"
                className="hidden items-center gap-1.5 text-sm font-medium text-[#62625e] transition-colors hover:text-[#22221f] sm:inline-flex dark:text-neutral-400 dark:hover:text-white"
              >
                <SocialIcon network="github" className="h-4 w-4" />
                <span>Open source</span>
              </a>
            )}

            {variant === "dashboard" && (
              <nav className="ml-3 hidden items-center gap-1 md:flex">
                {dashboardNav.map((item) => {
                  const active = isActive(item, activeNav);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "bg-[#22221f] text-white shadow-sm dark:bg-white dark:text-black"
                          : "text-[#62625e] hover:bg-[#f3f3ee] hover:text-[#22221f] dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            )}
          </div>

          {/* Center: Marketing Section Links */}
          {isMarketing && (
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-7 text-sm text-[#62625e] md:flex dark:text-neutral-400"
            >
              {marketingNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#22221f] dark:hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          {/* Right: Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            {variant === "dashboard" && (
              <>
                <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-700 sm:flex dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-400">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  {statusText}
                </div>
                <div className="hidden md:block">
                  <SocialLinks />
                </div>
              </>
            )}

            {isMarketing && (
              <Link
                href="/login"
                className="hidden text-sm font-medium whitespace-nowrap text-[#62625e] transition-colors hover:text-[#22221f] md:inline-block dark:text-neutral-400 dark:hover:text-white"
              >
                Sign in
              </Link>
            )}

            <ThemeToggle />

            {isMarketing && cta && (
              <Link
                href={cta.href}
                className="hidden min-h-[40px] items-center justify-center gap-2 rounded-xl border border-[#22221f] bg-[#22221f] px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-all hover:bg-[#3c3c36] active:scale-[0.98] md:inline-flex dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
              >
                {cta.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}

            {isMarketing && (
              <MarketingMobileMenu
                ctaHref={cta?.href || "/dashboard"}
                ctaLabel={cta?.label || "Get started"}
              />
            )}
          </div>
        </div>

        {/* Mobile nav (dashboard only) */}
        {variant === "dashboard" && (
          <nav className="flex items-center gap-1 overflow-x-auto border-t border-[#deded7]/60 px-4 py-2 md:hidden dark:border-white/[0.04]">
            {dashboardNav.map((item) => {
              const active = isActive(item, activeNav);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#22221f] text-white dark:bg-white dark:text-black"
                      : "text-[#62625e] hover:bg-[#f3f3ee] hover:text-[#22221f] dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      {!hideFooter && (
        <footer className="border-t border-[#deded7] py-10 dark:border-neutral-800">
          <div
            className={`mx-auto px-6 sm:px-8 ${
              isMarketing ? "max-w-[1080px]" : "max-w-7xl"
            }`}
          >
            <div className="flex flex-col justify-between gap-10 md:flex-row">
              <div>
                <BrandMark />
                <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#62625e] dark:text-neutral-400">
                  Open-source, self-hosted Instagram comment-to-DM automation by{" "}
                  <a
                    href="https://github.com/Qaxlabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#22221f] underline underline-offset-4 dark:text-neutral-200"
                  >
                    Qaxlabs
                  </a>
                  .
                </p>
                <div className="mt-4">
                  <SocialLinks />
                </div>
              </div>

              <div className="flex flex-wrap gap-12 sm:gap-16">
                <div className="grid content-start gap-2.5 text-sm">
                  <h4 className="mb-1 text-xs font-semibold text-[#8b8b85] dark:text-neutral-500">
                    Product
                  </h4>
                  <Link
                    href="/#how"
                    className="text-[#62625e] transition-colors hover:text-[#22221f] dark:text-neutral-400 dark:hover:text-white"
                  >
                    How it works
                  </Link>
                  <Link
                    href="/#features"
                    className="text-[#62625e] transition-colors hover:text-[#22221f] dark:text-neutral-400 dark:hover:text-white"
                  >
                    Features
                  </Link>
                  <Link
                    href="/dashboard"
                    className="text-[#62625e] transition-colors hover:text-[#22221f] dark:text-neutral-400 dark:hover:text-white"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/dashboard/analytics"
                    className="text-[#62625e] transition-colors hover:text-[#22221f] dark:text-neutral-400 dark:hover:text-white"
                  >
                    Analytics
                  </Link>
                </div>

                <div className="grid content-start gap-2.5 text-sm">
                  <h4 className="mb-1 text-xs font-semibold text-[#8b8b85] dark:text-neutral-500">
                    Resources
                  </h4>
                  <a
                    href="https://github.com/Qaxlabs/AutoDMX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#62625e] transition-colors hover:text-[#22221f] dark:text-neutral-400 dark:hover:text-white"
                  >
                    GitHub Repo
                  </a>
                  <Link
                    href="/login"
                    className="text-[#62625e] transition-colors hover:text-[#22221f] dark:text-neutral-400 dark:hover:text-white"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/dashboard/contacts"
                    className="text-[#62625e] transition-colors hover:text-[#22221f] dark:text-neutral-400 dark:hover:text-white"
                  >
                    Contacts
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    className="text-[#62625e] transition-colors hover:text-[#22221f] dark:text-neutral-400 dark:hover:text-white"
                  >
                    Settings
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-col items-start justify-between gap-4 border-t border-[#deded7] pt-5 text-xs text-[#62625e] sm:flex-row sm:items-center dark:border-neutral-800 dark:text-neutral-400">
              <p>
                © {new Date().getFullYear()} AutoDMX · MIT License · Built by{" "}
                <a
                  href="https://github.com/Qaxlabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#22221f] underline underline-offset-4 dark:text-neutral-200"
                >
                  Qaxlabs
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-[#22221f] dark:hover:text-white"
                >
                  Privacy
                </Link>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-[#22221f] dark:hover:text-white"
                >
                  Terms
                </Link>
                <Link
                  href="/data-deletion"
                  className="transition-colors hover:text-[#22221f] dark:hover:text-white"
                >
                  Data Deletion
                </Link>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
