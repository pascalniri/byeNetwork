"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { FiArrowRight, FiX } from "react-icons/fi";
import { chapterInterestForm } from "@/lib/chapterInterest";

/**
 * Slim bar above the navbar on the home page announcing the open chapter interest form.
 * Closing it only hides it until the page is reloaded, so it shows again on every visit.
 */
export default function AnnouncementBar() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(false);

  if (pathname !== "/" || !chapterInterestForm.isOpen || dismissed) return null;

  return (
    <div className="relative bg-brand-chili text-white">
      <div className="max-w-7xl mx-auto pl-4 pr-12 sm:px-12 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-sm">
        <span>
          <span className="font-bold uppercase tracking-wide">Now open:</span> The {chapterInterestForm.season} Chapter
          Interest Form. Bring BYEN to your campus!
        </span>
        <a
          href={chapterInterestForm.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-bold underline underline-offset-2 hover:text-brand-cream whitespace-nowrap"
        >
          Apply to start a chapter
          <FiArrowRight />
        </a>
      </div>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-1.5 text-white/80 hover:text-white"
      >
        <FiX size={16} />
      </button>
    </div>
  );
}
