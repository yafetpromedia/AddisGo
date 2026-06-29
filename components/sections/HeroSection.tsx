"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FlatIcon } from "@/components/ui/FlatIcon";
import { PhoneMockup } from "@/components/ui/PhoneMockup";

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      {/* Real Addis street photo — visible on the right, scrim on the left for text */}
      <div className="absolute inset-0">
        <Image
          src="/images/transport/rainy-streets.png"
          alt="Addis Ababa streets at night"
          fill
          priority
          quality={90}
          className="scale-105 object-cover object-[72%_center] brightness-[1.08] saturate-[1.15] sm:object-[82%_center] lg:object-[92%_center] xl:object-[98%_center]"
          sizes="100vw"
        />

        {/* Left panel scrim — dark zone for copy; photo opens up on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-near-black/95 from-0% via-near-black/88 via-[24%] via-near-black/45 via-[42%] to-near-black/5 to-[68%]" />

        {/* Soft edge fade only */}
        <div className="absolute inset-0 bg-gradient-to-b from-near-black/35 via-transparent to-near-black/55" />

        {/* Warm glow — ties photo to brand yellow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_72%_45%,rgba(255,210,63,0.18)_0%,transparent_65%)]" />
      </div>

      <div className="relative z-10 min-h-[100svh] w-full px-4 pt-28 pb-14 sm:px-6 sm:pt-32 sm:pb-16 lg:px-8 lg:pt-28 lg:pb-20 xl:pl-14 xl:pr-4 2xl:pl-20 2xl:pr-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex w-full max-w-[560px] flex-col justify-center text-center lg:max-w-[540px] lg:py-10 lg:text-left xl:max-w-[580px] xl:py-12 2xl:max-w-[620px]"
        >
          <div className="space-y-6 lg:space-y-8">
            <h1 className="font-heading text-[clamp(2.125rem,4.8vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.02em] drop-shadow-lg">
              <span className="block">Navigate Addis Ababa</span>
              <span className="text-gradient-gold block">Without Asking Anyone</span>
            </h1>

            <p className="mx-auto max-w-xl text-base leading-[1.75] text-white/72 sm:text-lg lg:mx-0 lg:max-w-[28rem] lg:text-xl lg:leading-[1.8]">
              Real taxi routes. Real fares. Real people moving through the same
              streets you do — now with a guide in your pocket.
            </p>
          </div>

          <div className="mt-10 flex w-full flex-col gap-4 sm:mt-11 sm:flex-row sm:justify-center lg:justify-start lg:gap-5">
            <Link href="#download" className="btn-primary w-full px-10 py-4.5 text-base sm:w-auto lg:px-12 lg:py-5 lg:text-lg">
              Try for Free
            </Link>
            <Link href="#finder" className="btn-secondary w-full px-10 py-4.5 text-base sm:w-auto lg:px-12 lg:py-5 lg:text-lg">
              Find a Route
            </Link>
          </div>

          <div className="mt-12 flex flex-col items-center gap-3.5 border-t border-white/[0.08] pt-9 sm:flex-row sm:gap-5 lg:mt-14 lg:items-center lg:pt-10">
            <div className="flex gap-1 text-taxi-yellow">
              {Array.from({ length: 5 }).map((_, i) => (
                <FlatIcon key={i} name="star" size={20} className="fill-taxi-yellow stroke-taxi-yellow" />
              ))}
            </div>
            <span className="text-center text-base text-white/50 lg:text-left">
              Trusted by <span className="font-numbers font-semibold text-white/70">12,000+</span> riders in Addis Ababa
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-10 flex justify-center lg:absolute lg:top-1/2 lg:left-[66%] lg:mt-0 lg:-translate-y-1/2 xl:left-[68%] 2xl:left-[70%]"
        >
          <PhoneMockup variant="hero" />
        </motion.div>
      </div>
    </section>
  );
}
