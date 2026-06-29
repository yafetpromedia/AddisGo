"use client";

import { motion } from "framer-motion";

const visionSteps = [
  { period: "Today", location: "Addis Ababa", active: true },
  { period: "Tomorrow", location: "Ethiopia", active: false },
  { period: "Future", location: "East Africa", active: false },
];

export function FutureVision() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 aurora-bg" />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-sm font-medium tracking-widest text-gps-blue uppercase">
            Future Vision
          </p>
          <h2 className="font-heading text-3xl font-bold md:text-5xl">
            Starting in Addis,
            <br />
            <span className="text-gradient-gold">growing across Africa</span>
          </h2>
        </motion.div>

        {/* Globe illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative mx-auto my-16 aspect-square max-w-sm"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gps-blue/10 via-midnight-navy to-taxi-yellow/10 border border-white/5" />

          {/* Africa highlight */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full p-8">
            <defs>
              <radialGradient id="africaGlow">
                <stop offset="0%" stopColor="#FFD23F" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FFD23F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

            {/* Simplified Africa shape */}
            <motion.path
              d="M 105 70 Q 115 65 120 75 Q 125 85 118 95 Q 110 105 108 115 Q 105 130 100 140 Q 95 130 92 115 Q 90 100 95 85 Q 98 75 105 70 Z"
              fill="url(#africaGlow)"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.circle
              cx="108"
              cy="95"
              r="4"
              fill="#FFD23F"
              animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </svg>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 rounded-full border border-dashed border-white/5"
          />
        </motion.div>

        {/* Vision timeline */}
        <div className="flex flex-col items-center gap-4">
          {visionSteps.map((step, i) => (
            <motion.div
              key={step.period}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center"
            >
              <div
                className={`glass-card rounded-2xl px-8 py-4 ${
                  step.active ? "border border-taxi-yellow/30 glow-yellow" : ""
                }`}
              >
                <p className="text-xs tracking-widest text-white/40 uppercase">
                  {step.period}
                </p>
                <p
                  className={`font-heading text-xl font-bold ${
                    step.active ? "text-taxi-yellow" : "text-white/80"
                  }`}
                >
                  {step.location}
                </p>
              </div>
              {i < visionSteps.length - 1 && (
                <motion.div
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="my-2 text-white/30"
                >
                  ↓
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
