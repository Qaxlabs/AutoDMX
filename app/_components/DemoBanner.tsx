"use client";

import { useState } from "react";
import { X } from "lucide-react";

/**
 * Dismissible top banner informing visitors that the hosted site is a demo
 * and linking to the self-hosted GitHub repository.
 */
export function DemoBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative border-b border-[#ead9c8] bg-[#fdf5ed] px-10 py-2.5 text-center text-xs leading-5 text-[#22221f] dark:border-[#33261d] dark:bg-[#1a1410] dark:text-neutral-200">
      <p className="mx-auto max-w-[1080px]">
        <strong className="font-semibold">autodmx.netlify.app</strong> is a demo.
        AutoDMX is self-hosted — signing in here will not send DMs for your
        account.{" "}
        <a
          href="https://github.com/Qaxlabs/AutoDMX"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline underline-offset-4 hover:text-[#c4490c] dark:hover:text-orange-400"
        >
          Deploy your own copy.
        </a>
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss demo notice"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-[#62625e] transition-colors hover:bg-[#f6e6d8] hover:text-[#22221f] dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
