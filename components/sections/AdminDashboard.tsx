"use client";

import { motion } from "framer-motion";
import { IconBox, type FlatIconName } from "@/components/ui/FlatIcon";

const platformStats = [
  { value: "324", label: "Routes mapped" },
  { value: "96", label: "Taxi terminals" },
  { value: "18", label: "Reports today" },
  { value: "12", label: "Verified updates" },
];

const recentActivity: {
  action: string;
  detail: string;
  time: string;
  icon: FlatIconName;
  status: "verified" | "review" | "new";
}[] = [
  {
    action: "Route #14 verified",
    detail: "Bole → Megenagna · minibus",
    time: "2h ago",
    icon: "route",
    status: "verified",
  },
  {
    action: "Fare update approved",
    detail: "Merkato terminal · shared taxi",
    time: "4h ago",
    icon: "money",
    status: "verified",
  },
  {
    action: "Community report reviewed",
    detail: "Construction near Mexico square",
    time: "6h ago",
    icon: "construction",
    status: "review",
  },
  {
    action: "New route added",
    detail: "Sarbet → Piazza · morning service",
    time: "1d ago",
    icon: "taxi",
    status: "new",
  },
];

const statusStyles = {
  verified: "border-success-green/25 bg-success-green/10 text-success-green",
  review: "border-gps-blue/25 bg-gps-blue/10 text-gps-blue",
  new: "border-taxi-yellow/25 bg-taxi-yellow/10 text-taxi-yellow",
};

const statusLabels = {
  verified: "Verified",
  review: "Reviewed",
  new: "New",
};

export function AdminDashboard() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-near-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_0%,rgba(0,212,255,0.06)_0%,transparent_55%)]" />

      <div className="relative mx-auto w-full px-4 sm:px-6 md:px-8 lg:max-w-[min(920px,78vw)] lg:px-10 xl:max-w-[min(1000px,68vw)] 2xl:max-w-[min(1200px,60vw)] 2xl:px-12">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center xl:max-w-3xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/40 uppercase sm:text-sm">
            Platform Data
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl xl:text-[3.25rem] xl:leading-[1.08]">
            Always updating.
            <br className="hidden sm:block" />
            <span className="text-gradient-gold">Always accurate.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/50 sm:text-base xl:mt-5 xl:max-w-xl xl:text-lg">
            Our team and the Addis Go community verify routes, fares, and terminals
            every day — so what you see in the app matches the street.
          </p>
        </div>

        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c1422] shadow-[0_32px_80px_rgba(0,0,0,0.45)] sm:mt-12 sm:rounded-3xl"
        >
          {/* Status bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-[#080e18] px-5 py-4 sm:px-6 xl:px-8 xl:py-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-green opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success-green" />
              </span>
              <span className="text-sm font-medium text-white/85 xl:text-base">Live platform</span>
              <span className="text-xs text-white/30 xl:text-sm">· synced 4 min ago</span>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/40 xl:text-sm">
              <span>
                <span className="font-numbers font-semibold text-taxi-yellow">324</span> routes mapped
              </span>
              <span>
                <span className="font-numbers font-semibold text-taxi-yellow">96</span> taxi terminals
              </span>
            </div>
          </div>

          {/* Body — stacked on mobile, split on xl+ */}
          <div className="xl:grid xl:grid-cols-[minmax(260px,34%)_1fr]">
            {/* Stats */}
            <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06] border-b border-white/[0.06] xl:grid-cols-1 xl:divide-x-0 xl:border-b-0 xl:border-r">
              {platformStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="px-5 py-5 text-center xl:px-8 xl:py-6 xl:text-left"
                >
                  <p className="font-numbers text-2xl font-bold text-white sm:text-3xl xl:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] text-white/40 sm:text-xs xl:text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Activity */}
            <div className="px-5 py-5 sm:px-6 sm:py-6 xl:px-8 xl:py-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <p className="text-xs font-medium tracking-wide text-white/45 uppercase xl:text-sm">
                  Recent activity
                </p>
                <span className="text-[11px] text-white/25 xl:text-xs">Last 24 hours</span>
              </div>

              <ul className="space-y-1">
                {recentActivity.map((item, i) => (
                  <motion.li
                    key={item.action}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    className="flex items-center gap-3 rounded-xl px-3 py-3.5 transition-colors hover:bg-white/[0.04] sm:gap-4 sm:px-4 xl:py-4"
                  >
                    <IconBox name={item.icon} size={18} variant="yellow" className="shrink-0 rounded-lg" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-white/90 xl:text-[0.9375rem]">{item.action}</p>
                      <p className="mt-0.5 text-xs text-white/40 xl:text-sm">{item.detail}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium xl:text-[11px] ${statusStyles[item.status]}`}
                    >
                      {statusLabels[item.status]}
                    </span>
                    <span className="shrink-0 font-numbers text-[11px] text-white/30 xl:text-xs">{item.time}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
