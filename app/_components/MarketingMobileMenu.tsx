"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const marketingLinks = [
  { label: "How it works", href: "/#how" },
  { label: "Features", href: "/#features" },
  { label: "Self-host it", href: "/#setup" },
  { label: "FAQ", href: "/#faq" },
];

/**
 * Mobile drawer toggle and overlay panel for the marketing header.
 */
export function MarketingMobileMenu({
  ctaHref = "/dashboard",
  ctaLabel = "Get started",
}: {
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#deded7] bg-white text-[#22221f] md:hidden dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
      >
        <span
          className={`absolute h-[2px] w-[18px] rounded-full bg-current transition-transform duration-300 ${
            open ? "translate-y-0 rotate-45" : "-translate-y-[3.5px]"
          }`}
        />
        <span
          className={`absolute h-[2px] w-[18px] rounded-full bg-current transition-transform duration-300 ${
            open ? "translate-y-0 -rotate-45" : "translate-y-[3.5px]"
          }`}
        />
      </button>

      {open && (
        <div className="fixed inset-x-0 top-[73px] bottom-0 z-50 flex flex-col bg-[#faf9f6] px-6 py-8 md:hidden dark:bg-[#09090b]">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {marketingLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#deded7] py-3.5 text-2xl font-semibold tracking-tight text-[#22221f] dark:border-neutral-800 dark:text-neutral-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto grid gap-2.5">
            <Link
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#22221f] px-6 py-3 text-base font-medium text-white dark:bg-white dark:text-neutral-950"
            >
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#deded7] bg-transparent px-6 py-3 text-base font-medium text-[#22221f] dark:border-neutral-800 dark:text-neutral-100"
            >
              Sign in
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
