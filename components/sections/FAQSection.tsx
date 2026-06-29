"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const faqs = [
  {
    q: "How does Addis Go work?",
    a: "Enter your starting point and destination. Addis Go finds the best public taxi route, tells you which taxi to take, where to transfer, and when to get off — with estimated fare and arrival time.",
  },
  {
    q: "Is it free to use?",
    a: "Yes. The free plan covers basic navigation and popular routes. Pro unlocks unlimited routes, offline maps, live community updates, and priority support.",
  },
  {
    q: "Does it work offline?",
    a: "Pro users can download route maps for offline use. Basic route info is cached so you can check your journey even with weak signal.",
  },
  {
    q: "How accurate are the fares?",
    a: "Fares are based on real route data and community reports. They are estimates — actual taxi fares may vary slightly depending on traffic and time of day.",
  },
  {
    q: "Can visitors use Addis Go?",
    a: "Absolutely. Addis Go is built for anyone navigating Addis Ababa — students, workers, visitors, and families. No local knowledge required.",
  },
  {
    q: "How do community updates work?",
    a: "Users report route changes, road closures, and missing taxis. Admins verify each report before it goes live, so you always get accurate information.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-midnight-navy/20 to-transparent" />

      <div className="container-app relative max-w-3xl">
        <SectionHeader
          label="FAQ"
          labelClassName="text-gps-blue"
          title={
            <>
              Everything you
              <br className="hidden sm:block" />
              <span className="text-gradient-blue"> need to know</span>
            </>
          }
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
              >
                <span className="font-heading text-sm font-semibold sm:text-base">
                  {faq.q}
                </span>
                <span
                  className={`shrink-0 text-xl font-light text-taxi-yellow transition-transform duration-200 ${
                    open === i ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="border-t border-white/5 px-4 pb-4 text-sm leading-relaxed text-white/50 sm:px-5 sm:pb-5">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
