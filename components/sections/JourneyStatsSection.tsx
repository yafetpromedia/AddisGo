"use client";

import { motion } from "framer-motion";
import { IconBox, FlatIcon, type FlatIconName } from "@/components/ui/FlatIcon";

interface TripStep {
  time: string;
  title: string;
  detail: string;
  fare?: string;
  icon: FlatIconName;
  iconVariant?: "yellow" | "blue" | "green" | "neutral";
}

const tripSteps: TripStep[] = [
  {
    time: "9:12",
    title: "Start — Bole Medhanialem",
    detail: "You open Addis Go and pick your destination.",
    icon: "location",
    iconVariant: "green",
  },
  {
    time: "9:18",
    title: "Walk to taxi stand",
    detail: "6 min on foot · Mexico area",
    icon: "walk",
    iconVariant: "neutral",
  },
  {
    time: "9:24",
    title: "Minibus Route #14",
    detail: "Bole → Megenagna · sit near the front",
    fare: "8 ETB",
    icon: "taxi",
    iconVariant: "yellow",
  },
  {
    time: "9:41",
    title: "Transfer at Megenagna",
    detail: "Switch to Taxi #8 heading to Piassa",
    fare: "12 ETB",
    icon: "transfer",
    iconVariant: "blue",
  },
  {
    time: "10:02",
    title: "Arrive — Piassa",
    detail: "4 min walk from the drop-off point",
    icon: "destination",
    iconVariant: "green",
  },
];

const tripSummary = [
  { label: "Total fare", value: "45 ETB" },
  { label: "Trip time", value: "50 min" },
  { label: "Transfers", value: "1" },
];

export function JourneyStatsSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-near-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_80%_50%,rgba(255,210,63,0.06)_0%,transparent_60%)]" />

      <div className="container-app relative">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,400px)] lg:gap-14 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,420px)] xl:gap-16">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-28 lg:max-w-xl xl:max-w-2xl"
          >
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-taxi-yellow uppercase">
              Your Journey
            </p>
            <h2 className="font-heading text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.25rem]">
              One trip.
              <br />
              <span className="text-gradient-gold">Every step spelled out.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/55 lg:max-w-xl lg:text-xl lg:leading-[1.75]">
              No fake charts. Addis Go walks you through the route the way locals
              actually ride — which minibus, where to transfer, and what you pay
              before you leave the house.
            </p>

            <ul className="mt-10 space-y-4">
              {[
                "Exact taxi or minibus numbers",
                "Fare in ETB at each leg",
                "Where to get off and walk",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3.5 text-base text-white/70 lg:text-lg">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-green/15">
                    <FlatIcon name="check" size={14} className="text-success-green" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Trip log — feels like the app, not a dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c1422] shadow-[0_24px_64px_rgba(0,0,0,0.4)] sm:rounded-3xl"
          >
            {/* Trip header */}
            <div className="border-b border-white/[0.06] px-5 py-4 sm:px-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-white/35 uppercase">
                    Today · Tuesday
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
                    Bole → Piassa
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-success-green/25 bg-success-green/10 px-3 py-1 text-[11px] font-medium text-success-green">
                  Live route
                </span>
              </div>
            </div>

            {/* Timeline */}
            <div className="px-5 py-5 sm:px-6 sm:py-6">
              <ol className="relative space-y-0">
                {tripSteps.map((step, i) => (
                  <motion.li
                    key={step.title}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="relative flex gap-4 pb-6 last:pb-0"
                  >
                    {i < tripSteps.length - 1 && (
                      <div className="absolute top-9 left-[15px] h-[calc(100%-12px)] w-px bg-white/10" />
                    )}

                    <div className="relative z-10 shrink-0">
                      <IconBox
                        name={step.icon}
                        size={16}
                        variant={step.iconVariant ?? "yellow"}
                        className="rounded-lg"
                      />
                    </div>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-heading text-sm font-semibold text-white sm:text-[0.9375rem]">
                          {step.title}
                        </p>
                        <span className="font-numbers text-[11px] text-white/30">{step.time}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-white/45 sm:text-sm">
                        {step.detail}
                      </p>
                      {step.fare && (
                        <p className="mt-1.5 font-numbers text-xs font-semibold text-taxi-yellow">
                          {step.fare}
                        </p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Receipt strip */}
            <div className="border-t border-dashed border-white/10 bg-[#080e18] px-5 py-4 sm:px-6">
              <div className="grid grid-cols-3 gap-3">
                {tripSummary.map((item) => (
                  <div key={item.label} className="text-center sm:text-left">
                    <p className="font-numbers text-base font-bold text-white sm:text-lg">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-[10px] text-white/35 sm:text-xs">{item.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-[11px] text-white/30 sm:text-left sm:text-xs">
                You knew the full route before you left — no stopping to ask strangers.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
