"use client";

import { motion } from "framer-motion";

const liveStats = [
  { value: "12K+", label: "Active riders" },
  { value: "324", label: "Routes mapped" },
  { value: "96", label: "Taxi terminals" },
  { value: "4.9", label: "App rating" },
];

export function LiveStatsBar() {
  return (
    <section className="relative border-y border-white/5 bg-midnight-navy/60 backdrop-blur-xl">
      <div className="container-app py-6 sm:py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {liveStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center sm:text-left"
            >
              <p className="font-numbers text-2xl font-bold text-taxi-yellow sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-white/40 sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
