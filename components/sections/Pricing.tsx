"use client";

import { motion } from "framer-motion";
import { FlatIcon } from "@/components/ui/FlatIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";

const plans = [
  {
    name: "Free",
    price: "0",
    currency: "ETB",
    period: "forever",
    description: "Start navigating today",
    features: ["5 routes / day", "Basic navigation", "Community updates", "Standard map"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Weekly",
    price: "49",
    currency: "ETB",
    period: "/week",
    description: "Best for short stays & visitors",
    features: [
      "Unlimited routes",
      "Transfer alerts",
      "Offline maps",
      "Live updates",
    ],
    cta: "Go Weekly",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "99",
    currency: "ETB",
    period: "/month",
    description: "For daily commuters",
    features: [
      "Everything in Weekly",
      "Smart guidance",
      "Priority support",
      "Journey analytics",
      "Early route alerts",
    ],
    cta: "Go Pro",
    highlighted: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-midnight-navy/30 to-transparent" />

      <div className="container-app relative">
        <SectionHeader
          label="Pricing"
          labelClassName="text-gps-blue"
          title={
            <>
              For every journey,
              <br className="hidden sm:block" />
              <span className="text-gradient-blue"> every budget</span>
            </>
          }
          description="Start free. Upgrade when Addis Go becomes part of your daily life."
        />

        <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col rounded-2xl p-6 sm:rounded-3xl sm:p-8 ${
                plan.highlighted
                  ? "border border-taxi-yellow/30 bg-gradient-to-br from-taxi-yellow/8 to-midnight-navy glow-yellow lg:scale-[1.02]"
                  : "glass-card"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-taxi-yellow px-4 py-1 text-xs font-bold text-near-black">
                  Best Value
                </div>
              )}

              <h3 className="font-heading text-xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-white/40">{plan.description}</p>

              <div className="mt-5 flex flex-wrap items-baseline gap-1">
                <span className="font-numbers text-4xl font-bold text-taxi-yellow">
                  {plan.price}
                </span>
                <span className="text-sm text-white/40">
                  {plan.currency}
                  {plan.period !== "forever" && plan.period}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-white/70">
                    <FlatIcon name="check" size={16} className="shrink-0 text-success-green" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 w-full rounded-xl py-3 text-sm font-bold transition-all hover:scale-[1.02] ${
                  plan.highlighted
                    ? "bg-taxi-yellow text-near-black"
                    : "border border-white/10 text-white/80 hover:border-taxi-yellow/30"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
