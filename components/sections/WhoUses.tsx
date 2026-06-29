"use client";

import { motion } from "framer-motion";
import { IconBox, type FlatIconName } from "@/components/ui/FlatIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";

const users: {
  icon: FlatIconName;
  title: string;
  description: string;
  color: string;
  variant: "yellow" | "blue" | "green" | "neutral";
}[] = [
  {
    icon: "student",
    title: "Students",
    description: "Get to campus easily without missing morning classes.",
    color: "from-gps-blue/10 to-gps-blue/5",
    variant: "blue",
  },
  {
    icon: "professional",
    title: "Professionals",
    description: "Save time every day with optimized commute routes.",
    color: "from-taxi-yellow/10 to-taxi-yellow/5",
    variant: "yellow",
  },
  {
    icon: "visitor",
    title: "Visitors",
    description: "Explore Addis confidently without getting lost.",
    color: "from-success-green/10 to-success-green/5",
    variant: "green",
  },
  {
    icon: "family",
    title: "Families",
    description: "Travel safely together with clear route guidance.",
    color: "from-white/10 to-white/5",
    variant: "neutral",
  },
];

export function WhoUses() {
  return (
    <section className="section-padding relative">
      <div className="container-app">
        <SectionHeader
          label="Who Uses Addis Go?"
          labelClassName="text-gps-blue"
          title={
            <>
              For everyone who moves
              <br className="hidden sm:block" />
              <span className="text-gradient-gold"> through Addis</span>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {users.map((user, i) => (
            <motion.div
              key={user.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className={`glass-card glass-card-hover rounded-2xl bg-gradient-to-br p-5 sm:p-6 ${user.color}`}
            >
              <IconBox name={user.icon} variant={user.variant} className="mb-4" />
              <h3 className="mb-2 font-heading text-base font-semibold sm:text-lg">
                {user.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/50">
                {user.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
