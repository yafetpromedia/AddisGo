"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PhoneMockup } from "@/components/ui/PhoneMockup";

export function DownloadSection() {
  return (
    <section id="download" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-midnight-navy via-near-black to-midnight-navy" />
      <div className="absolute inset-0 aurora-bg opacity-50" />

      <div className="container-app relative">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 flex justify-center lg:order-1"
          >
            <PhoneMockup variant="download" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 text-center lg:order-2 lg:text-left"
          >
            <h2 className="font-heading text-[clamp(2rem,5vw,3rem)] font-bold leading-tight">
              Ready to Travel
              <br />
              <span className="text-gradient-gold">Smarter?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-white/50 sm:text-lg lg:mx-0">
              Download Addis Go today and navigate Addis Ababa without asking
              anyone for directions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="#"
                className="flex items-center justify-center gap-3 rounded-2xl bg-white px-5 py-3.5 text-near-black transition-transform hover:scale-[1.02] sm:px-6 sm:py-4"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] leading-none opacity-60">Download on the</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </Link>

              <Link
                href="#"
                className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-white transition-all hover:border-taxi-yellow/30 hover:bg-white/10 sm:px-6 sm:py-4"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a01.996 1.996 0 01-.354-1.117V2.93a1.996 1.996 0 01.353-1.116zm3.89 20.295l9.806-5.534-2.576-2.576-7.23 8.11zm12.686-9.005l2.707-1.531a1 1 0 000-1.729l-2.707-1.531-2.865 2.865 2.865 2.916zM7.499 3.313L16.305 8.847l-2.576 2.576L7.499 3.313z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] leading-none opacity-60">Get it on</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
