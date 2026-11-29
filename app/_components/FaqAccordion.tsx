"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Interactive FAQ accordion with smooth grid-row reveal and rotating plus icon.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#deded7] border-y border-[#deded7] dark:divide-neutral-800 dark:border-neutral-800">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[#22221f] transition-colors hover:text-black dark:text-neutral-100 dark:hover:text-white"
              >
                <span>{item.question}</span>
                <Plus
                  className={`h-4 w-4 shrink-0 text-[#62625e] transition-transform duration-300 ease-out dark:text-neutral-400 ${
                    isOpen ? "rotate-45 text-[#22221f] dark:text-white" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[600px] pb-5 text-sm leading-relaxed text-[#62625e] dark:text-neutral-400">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
