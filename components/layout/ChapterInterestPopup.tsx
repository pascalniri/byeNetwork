"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiX } from "react-icons/fi";
import { chapterInterestForm } from "@/lib/chapterInterest";

const OPEN_DELAY_MS = 1200;

/**
 * Home page popup for the open chapter interest form. It opens shortly after every page
 * load (nothing is remembered between visits) and closes on the X, a backdrop click, or Escape.
 */
export default function ChapterInterestPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!chapterInterestForm.isOpen) return;
    const timer = setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] bg-brand-brown/70 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="chapter-popup-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="notch-lg relative w-full max-w-md bg-white overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[3/2] bg-brand-brown">
              <Image
                src="/collegiate-chapters.jpg"
                alt="BYEN chapter members"
                fill
                sizes="448px"
                className="object-cover"
              />
              <span className="notch-sm absolute bottom-3 left-3 bg-brand-lime text-brand-brown text-xs font-bold uppercase tracking-widest px-3 py-1">
                Now open
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <h2 id="chapter-popup-title" className="text-xl font-bold uppercase text-brand-brown leading-tight">
                {chapterInterestForm.season} Chapter Interest Form
              </h2>
              <p className="text-sm text-brand-brown/70 leading-relaxed mt-3">
                Want to bring BYEN to your campus? Applications to start a chapter are open. Tell us about your
                campus, your founding team, and your vision.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={chapterInterestForm.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="notch-md inline-flex items-center justify-center gap-2 bg-brand-chili hover:bg-brand-brown text-white font-semibold uppercase tracking-wide text-xs py-3 px-5 transition-colors"
                >
                  Apply now
                  <FiArrowRight />
                </a>
                <Link
                  href="/start-chapter"
                  onClick={() => setOpen(false)}
                  className="notch-md inline-flex items-center justify-center bg-brand-cream hover:bg-brand-cream/70 text-brand-brown font-semibold uppercase tracking-wide text-xs py-3 px-5 transition-colors"
                >
                  Learn more
                </Link>
              </div>
            </div>

            <button
              ref={closeRef}
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="notch-sm absolute top-3 right-3 bg-white/90 hover:bg-white text-brand-brown p-1.5 shadow"
            >
              <FiX size={18} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
