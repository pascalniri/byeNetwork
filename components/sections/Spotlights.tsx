"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaNewspaper } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

// Chapter and Member spotlight cards were removed in Dec 2026; add new spotlight cards here.
const Spotlights = () => {
  return (
    <div className="relative w-full py-20 sm:py-24">
      {/* BYEN Voices feature */}
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/news-and-blog#byen-uga-presidents"
            className="group notch-lg bg-brand-brown text-white overflow-hidden flex flex-col md:flex-row"
          >
            <div className="relative w-full md:w-1/2 aspect-video flex-shrink-0">
              <Image
                src="/byen-uga-presidents.jpg"
                alt="Zion Wright and Kiersten Johnson at their Fall 2026 Greek-letter initiations"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-center min-w-0">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-lime flex items-center gap-1.5">
                <FaNewspaper className="text-sm" /> BYEN Voices Spotlight
              </span>
              <h3 className="text-lg sm:text-xl font-bold uppercase mt-1.5 mb-3 leading-snug">
                BYEN UGA Presidents Reflect on Service, Legacy, and Greek Life
              </h3>
              <p className="text-xs sm:text-sm text-brand-cream/80 leading-relaxed mb-5">
                Founding president <span className="font-bold text-white">Kiersten Johnson</span> and current
                president <span className="font-bold text-white">Zion Wright</span> celebrate their Fall 2026
                initiations into <span className="font-bold text-white">Delta Sigma Theta Sorority, Inc.</span> and{" "}
                <span className="font-bold text-white">Kappa Alpha Psi Fraternity, Inc.</span>, and reflect on
                what it means to serve and carry a legacy forward.
              </p>
              <span className="text-sm font-bold text-brand-lime flex items-center gap-2">
                Read the story
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default Spotlights;
