"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlatIcon, IconBox } from "@/components/ui/FlatIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";

const popularRoutes = [
  {
    from: "Bole",
    to: "Piassa",
    route: "Route #12 → #8",
    fare: "45 ETB",
    time: "28 min",
    transfers: 1,
  },
  {
    from: "Megenagna",
    to: "Mercato",
    route: "Route #5 → #3",
    fare: "35 ETB",
    time: "22 min",
    transfers: 1,
  },
  {
    from: "Mexico",
    to: "Bole",
    route: "Direct #14",
    fare: "30 ETB",
    time: "18 min",
    transfers: 0,
  },
  {
    from: "Piassa",
    to: "Megenagna",
    route: "Route #8 → #12",
    fare: "25 ETB",
    time: "20 min",
    transfers: 1,
  },
];

export function RouteFinderSection() {
  const [from, setFrom] = useState("Bole");
  const [to, setTo] = useState("Piassa");
  const [searched, setSearched] = useState(false);

  const result = popularRoutes.find(
    (r) =>
      r.from.toLowerCase() === from.toLowerCase() &&
      r.to.toLowerCase() === to.toLowerCase()
  ) ?? popularRoutes[0];

  return (
    <section id="finder" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-near-black via-midnight-navy/50 to-near-black" />

      <div className="container-app relative">
        <SectionHeader
          label="Route Finder"
          labelClassName="text-gps-blue"
          title={
            <>
              Don&apos;t get lost
              <br className="hidden sm:block" />
              <span className="text-gradient-gold"> in Addis.</span>
            </>
          }
          description="Search real taxi routes — fares, transfers, and arrival times before you leave."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >
          <div className="glass-card glow-blue rounded-2xl p-4 sm:rounded-3xl sm:p-6">
            <div className="space-y-3">
              <div className="relative">
                <IconBox
                  name="location"
                  size={16}
                  className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-lg p-1.5"
                />
                <input
                  type="text"
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    setSearched(false);
                  }}
                  placeholder="From — e.g. Bole"
                  className="w-full rounded-xl border border-white/10 bg-near-black/80 py-3.5 pr-4 pl-14 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-taxi-yellow/40"
                />
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setFrom(to);
                    setTo(from);
                  }}
                  className="rounded-full border border-white/10 p-2 text-white/50 transition-colors hover:border-gps-blue/40 hover:text-gps-blue"
                  aria-label="Swap locations"
                >
                  <FlatIcon name="transfer" size={18} />
                </button>
              </div>

              <div className="relative">
                <IconBox
                  name="destination"
                  size={16}
                  variant="blue"
                  className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-lg p-1.5"
                />
                <input
                  type="text"
                  value={to}
                  onChange={(e) => {
                    setTo(e.target.value);
                    setSearched(false);
                  }}
                  placeholder="To — e.g. Piassa"
                  className="w-full rounded-xl border border-white/10 bg-near-black/80 py-3.5 pr-4 pl-14 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-gps-blue/40"
                />
              </div>

              <button
                type="button"
                onClick={() => setSearched(true)}
                className="btn-primary w-full py-3.5"
              >
                Find Route
              </button>
            </div>

            <AnimatePresence mode="wait">
              {searched && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 overflow-hidden rounded-xl border border-taxi-yellow/20 bg-taxi-yellow/5 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-medium text-taxi-yellow">
                      Recommended route
                    </span>
                    <span className="rounded-full bg-success-green/10 px-2 py-0.5 text-[10px] text-success-green">
                      Live
                    </span>
                  </div>
                  <p className="font-heading text-lg font-semibold">
                    {result.from} → {result.to}
                  </p>
                  <p className="mt-1 text-sm text-white/50">{result.route}</p>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-lg bg-black/20 p-2 text-center">
                      <p className="font-numbers text-sm font-bold text-taxi-yellow">
                        {result.fare}
                      </p>
                      <p className="text-[10px] text-white/40">Fare</p>
                    </div>
                    <div className="rounded-lg bg-black/20 p-2 text-center">
                      <p className="font-numbers text-sm font-bold text-gps-blue">
                        {result.time}
                      </p>
                      <p className="text-[10px] text-white/40">ETA</p>
                    </div>
                    <div className="rounded-lg bg-black/20 p-2 text-center">
                      <p className="font-numbers text-sm font-bold text-white">
                        {result.transfers}
                      </p>
                      <p className="text-[10px] text-white/40">Transfers</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-center text-xs text-white/40 uppercase tracking-wider">
              Popular routes today
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {popularRoutes.map((route) => (
                <button
                  key={`${route.from}-${route.to}`}
                  type="button"
                  onClick={() => {
                    setFrom(route.from);
                    setTo(route.to);
                    setSearched(true);
                  }}
                  className="rounded-full border border-white/8 bg-white/5 px-3 py-1.5 text-xs text-white/60 transition-all hover:border-taxi-yellow/30 hover:text-taxi-yellow"
                >
                  {route.from} → {route.to}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
