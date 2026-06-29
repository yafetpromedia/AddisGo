"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { IconBox, type FlatIconName } from "@/components/ui/FlatIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";

const features: {
  icon: FlatIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "route",
    title: "Smart Routes",
    description: "Find the fastest public taxi route across Addis Ababa.",
  },
  {
    icon: "location",
    title: "Know Where To Get Off",
    description: "Never miss your stop again with precise drop-off alerts.",
  },
  {
    icon: "transfer",
    title: "Transfer Guidance",
    description: "Exactly where to change taxis — no confusion at terminals.",
  },
  {
    icon: "money",
    title: "Fare Estimation",
    description: "Know your transport cost before you even leave home.",
  },
  {
    icon: "signal",
    title: "Live Community Updates",
    description: "Users report road closures and route changes in real time.",
  },
  {
    icon: "shield",
    title: "Travel With Confidence",
    description: "No more asking strangers for directions. Navigate independently.",
  },
];

export function WhyAddisGo() {
  return (
    <section id="features" className="section-padding relative">
      <div className="container-app">
        <SectionHeader
          label="Why Addis Go?"
          title={
            <>
              Built for how Addis
              <br className="hidden sm:block" />
              <span className="text-gradient-gold"> actually moves</span>
            </>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {features.map((feature, i) => (
            <GlassCard key={feature.title} delay={i * 0.06}>
              <IconBox name={feature.icon} className="mb-4" />
              <h3 className="mb-2 font-heading text-base font-semibold sm:text-lg">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/50">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
