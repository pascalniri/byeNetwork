"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaAward, FaNewspaper, FaStar } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

const Spotlights = () => {
  return (
    <div className="relative w-full py-20 sm:py-24">
      {/* BYEN Voices feature + Chapter Spotlight + Member Spotlight */}
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="notch-lg bg-brand-brown text-white overflow-hidden flex"
          >
            <div className="w-28 sm:w-36 flex-shrink-0 relative">
              <Image
                src="/images/image7.jpg"
                alt="BYEN House at Morehouse College"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col justify-center min-w-0">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-lime flex items-center gap-1.5">
                <FaAward className="text-sm" /> Chapter Spotlight
              </span>
              <h3 className="text-base sm:text-lg font-bold uppercase mt-1.5 mb-2 leading-snug">
                BYEN House at Morehouse College
              </h3>
              <p className="text-xs sm:text-sm text-brand-cream/80 leading-relaxed">
                Recognized with a <span className="font-bold text-white">Lux Award for Best Registered Student
                Organization</span> for its leadership, campus presence, and commitment to empowering young Black
                leaders.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="notch-lg bg-brand-cream overflow-hidden flex"
          >
            <div className="w-28 sm:w-36 flex-shrink-0 relative">
              <Image
                src="/ethan.jpeg"
                alt="Ethan Ipaye"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col justify-center min-w-0">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-chili flex items-center gap-1.5">
                <FaStar className="text-sm" /> Member Spotlight
              </span>
              <h3 className="text-base sm:text-lg font-bold uppercase text-brand-brown mt-1.5 leading-snug">
                Ethan Ipaye
              </h3>
              <p className="text-xs font-semibold text-brand-brown/50 mb-2">University of Georgia</p>
              <p className="text-xs sm:text-sm text-brand-brown/70 leading-relaxed">
                Recognized on his initiation into{" "}
                <span className="font-bold text-brand-brown">Omega Psi Phi Fraternity, Inc.</span>, reflecting his
                commitment to brotherhood, leadership, and service.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Spotlights;
