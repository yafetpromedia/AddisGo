"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IconBox, type FlatIconName } from "@/components/ui/FlatIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const journeySteps: {
  icon: FlatIconName;
  label: string;
  sublabel: string;
  type: string;
}[] = [
  { icon: "home", label: "Home", sublabel: "Starting point", type: "location" },
  { icon: "walk", label: "Walk 2 min", sublabel: "To taxi stand", type: "walk" },
  { icon: "taxi", label: "Taxi to Megenagna", sublabel: "Route #12 · 15 ETB", type: "taxi" },
  { icon: "transfer", label: "Transfer", sublabel: "Change at Megenagna", type: "transfer" },
  { icon: "taxi", label: "Taxi to Piassa", sublabel: "Route #8 · 12 ETB", type: "taxi" },
  { icon: "walk", label: "Walk 1 min", sublabel: "Final stretch", type: "walk" },
  { icon: "destination", label: "Destination", sublabel: "You've arrived!", type: "destination" },
];

export function InteractiveJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const steps = timelineRef.current?.querySelectorAll(".journey-step");
      if (!steps) return;

      steps.forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0.2, scale: 0.97, x: -12 },
          {
            opacity: 1,
            scale: 1,
            x: 0,
            scrollTrigger: {
              trigger: step,
              start: "top 80%",
              end: "top 45%",
              scrub: 1,
            },
          }
        );

        if (i < steps.length - 1) {
          const connector = step.nextElementSibling;
          if (connector?.classList.contains("journey-connector")) {
            gsap.fromTo(
              connector,
              { scaleY: 0 },
              {
                scaleY: 1,
                scrollTrigger: {
                  trigger: connector,
                  start: "top 85%",
                  end: "top 55%",
                  scrub: 1,
                },
              }
            );
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-near-black via-midnight-navy/30 to-near-black" />

      <div className="container-app relative max-w-3xl">
        <SectionHeader
          label="Interactive Journey"
          labelClassName="text-gps-blue"
          title={
            <>
              Don&apos;t explain it.
              <br className="hidden sm:block" />
              <span className="text-gradient-gold"> Show it.</span>
            </>
          }
          description="Scroll to follow a real journey through Addis Ababa"
        />

        <div ref={timelineRef} className="relative">
          {journeySteps.map((step, i) => (
            <div key={step.label}>
              <div
                className={`journey-step glass-card flex items-center gap-4 rounded-2xl p-4 sm:gap-5 sm:p-5 ${
                  step.type === "destination"
                    ? "border border-taxi-yellow/20 glow-yellow"
                    : step.type === "taxi"
                      ? "border border-taxi-yellow/10"
                      : ""
                }`}
              >
                <IconBox
                  name={step.icon}
                  variant={
                    step.type === "destination"
                      ? "yellow"
                      : step.type === "taxi"
                        ? "yellow"
                        : "neutral"
                  }
                  className="h-12 w-12 rounded-2xl sm:h-14 sm:w-14"
                  size={22}
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-base font-semibold sm:text-lg">
                    {step.label}
                  </h3>
                  <p className="text-sm text-white/40">{step.sublabel}</p>
                </div>
                {step.type === "taxi" && (
                  <div className="ml-auto hidden shrink-0 sm:block">
                    <div className="h-1 w-16 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full bg-taxi-yellow"
                        animate={{ width: ["0%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {i < journeySteps.length - 1 && (
                <div className="journey-connector flex justify-center py-1.5 origin-top sm:py-2">
                  <div className="h-6 w-px bg-gradient-to-b from-taxi-yellow/50 to-gps-blue/50 sm:h-8" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
