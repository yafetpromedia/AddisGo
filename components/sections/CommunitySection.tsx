"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconBox, type FlatIconName } from "@/components/ui/FlatIcon";

const reportTypes: {
  icon: FlatIconName;
  label: string;
  variant: "yellow" | "blue" | "green" | "neutral";
}[] = [
  { icon: "road-closed", label: "Road Closed", variant: "neutral" },
  { icon: "taxi-missing", label: "Taxi Missing", variant: "yellow" },
  { icon: "wrong-info", label: "Wrong Information", variant: "neutral" },
  { icon: "construction", label: "Construction", variant: "blue" },
];

const verifications = ["Approved by Admin", "Updated in Real Time"];

export function CommunitySection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-midnight-navy/50 via-near-black to-midnight-navy/50" />

      <div className="container-app relative">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card glow-yellow mx-auto max-w-sm rounded-3xl p-6 text-center sm:p-8">
              <IconBox name="signal" className="mx-auto mb-4" size={24} />
              <h3 className="font-heading text-lg font-bold sm:text-xl">
                Report Route Changes
              </h3>
              <p className="mt-2 text-sm text-white/50">
                Help the community stay informed
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
              {reportTypes.map((report, i) => (
                <motion.div
                  key={report.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card flex flex-col items-center rounded-xl p-4 text-center"
                >
                  <IconBox name={report.icon} variant={report.variant} className="mb-2" size={18} />
                  <p className="text-xs font-medium text-white/70">{report.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-success-green uppercase sm:text-sm">
              Community Powered
            </p>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Real people.
              <br />
              <span className="text-gradient-gold">Real updates.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/50 sm:text-base">
              When routes change in Addis Ababa, the community reports it first.
              Every update is verified by admins before going live.
            </p>

            <div className="space-y-3">
              <h4 className="font-heading text-xs font-semibold tracking-wider text-white/60 uppercase">
                Community Verified
              </h4>
              {verifications.map((item, i) => (
                <GlassCard key={item} delay={i * 0.08} className="flex items-center gap-3 !p-4">
                  <IconBox name="check" variant="green" size={18} />
                  <span className="font-medium">{item}</span>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
