"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { AddisGoIcon } from "@/components/ui/AddisGoIcon";
import { IconBox, type FlatIconName } from "@/components/ui/FlatIcon";

/* iPhone 15 Pro proportions: 393 × 852 pt → 9:19.5 */
const IPHONE = {
  width: "w-[228px] sm:w-[248px] md:w-[260px]",
  radius: "rounded-[2.65rem]",
  screenRadius: "rounded-[2.35rem]",
  bezel: "p-[4px]",
};

function StatusBar({ minimal = false }: { minimal?: boolean }) {
  if (minimal) {
    return <div className="relative z-20 h-[44px] shrink-0" aria-hidden />;
  }

  return (
    <div className="relative z-20 flex shrink-0 items-center justify-between px-4 pt-[14px] pb-1 text-[9px] font-medium text-white/90">
      <span className="w-10">9:41</span>
      <span className="w-[68px]" aria-hidden />
      <div className="flex w-10 items-center justify-end gap-1">
        <svg viewBox="0 0 16 12" className="h-2.5 w-3.5 fill-white/80">
          <rect x="0" y="8" width="3" height="4" rx="0.5" />
          <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
          <rect x="9" y="2" width="3" height="10" rx="0.5" />
          <rect x="13" y="0" width="3" height="12" rx="0.5" opacity="0.35" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-2.5 w-4 fill-white/80">
          <path d="M8 2.5c2.2 0 4.2.9 5.7 2.3l1.2-1.2C13 1.8 10.6.8 8 .8S3 1.8 1.1 3.6l1.2 1.2C3.8 3.4 5.8 2.5 8 2.5zm0 3c1.3 0 2.5.5 3.4 1.4l1.2-1.2C11.2 4.7 9.7 4 8 4s-3.2.7-4.6 1.7l1.2 1.2c.9-.9 2.1-1.4 3.4-1.4zm0 3c.7 0 1.3.3 1.8.7l1.8-1.8C10.4 6.8 9.2 6.2 8 6.2s-2.4.6-3.6 1.7L6.2 9.7c.5-.4 1.1-.7 1.8-.7zM8 12l1.5-1.5h-3L8 12z" />
        </svg>
        <div className="flex h-2.5 w-5 items-center rounded-[3px] border border-white/50 px-[1px]">
          <div className="h-full w-[70%] rounded-[2px] bg-white/90" />
        </div>
      </div>
    </div>
  );
}

function DynamicIsland() {
  return (
    <div
      className="absolute top-[10px] left-1/2 z-40 h-[22px] w-[72px] -translate-x-1/2 rounded-full bg-black"
      aria-hidden
    />
  );
}

function HomeIndicator() {
  return (
    <div className="absolute bottom-[6px] left-1/2 z-30 h-[4px] w-[80px] -translate-x-1/2 rounded-full bg-white/35" />
  );
}

const heroSteps = [
  { label: "Current Location", value: "Bole, Addis Ababa", icon: "location" as FlatIconName },
  { label: "Destination", value: "Piassa", icon: "destination" as FlatIconName },
];

const detailSteps = [
  { label: "Current Location", value: "Bole, Addis Ababa", icon: "location" as FlatIconName },
  { label: "Destination", value: "Piassa", icon: "destination" as FlatIconName },
  { label: "Recommended Route", value: "Bole → Megenagna → Piassa", icon: "route" as FlatIconName },
  { label: "Taxi Number", value: "Route #12 → #8", icon: "taxi" as FlatIconName },
  { label: "Estimated Cost", value: "45 ETB", icon: "money" as FlatIconName, highlight: "yellow" as const },
  { label: "Arrival Time", value: "28 minutes", icon: "time" as FlatIconName, highlight: "blue" as const },
];

function HeroScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-gradient-to-b from-[#0d1424] to-near-black px-2.5 pb-2 pt-0">
      <StatusBar />
      <div className="flex min-h-0 flex-1 flex-col gap-1.5 px-0.5">
        {heroSteps.map((step) => (
          <div key={step.label} className="glass-card flex shrink-0 items-center gap-2 rounded-xl p-2">
            <IconBox name={step.icon} size={14} className="rounded-md p-1" />
            <div className="min-w-0 flex-1">
              <p className="text-[8px] text-white/40">{step.label}</p>
              <p className="truncate text-[11px] font-medium">{step.value}</p>
            </div>
          </div>
        ))}

        <div className="min-h-0 flex-1 overflow-hidden rounded-xl bg-midnight-navy/90">
          <svg viewBox="0 0 200 120" className="size-full" preserveAspectRatio="xMidYMid slice">
            <path d="M 20 60 Q 60 40 100 70 T 180 50" fill="none" stroke="#FFD23F" strokeWidth="2" className="route-line" />
            <path d="M 100 70 Q 130 90 160 80" fill="none" stroke="#00D4FF" strokeWidth="2" className="route-line" />
            <circle cx="20" cy="60" r="4" fill="#00C853" />
            <circle cx="160" cy="80" r="4" fill="#FFD23F" />
          </svg>
        </div>

        <div className="grid shrink-0 grid-cols-2 gap-1.5">
          <div className="glass-card rounded-lg p-1.5 text-center">
            <p className="font-numbers text-base font-bold text-taxi-yellow">45</p>
            <p className="text-[8px] text-white/40">ETB</p>
          </div>
          <div className="glass-card rounded-lg p-1.5 text-center">
            <p className="font-numbers text-base font-bold text-gps-blue">28m</p>
            <p className="text-[8px] text-white/40">ETA</p>
          </div>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function DetailScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-gradient-to-b from-[#0d1424] to-near-black px-2.5 pb-2 pt-0">
      <StatusBar />
      <div className="mb-2 shrink-0 text-center">
        <AddisGoIcon size={22} className="mx-auto" />
        <h3 className="font-heading text-[13px] font-bold">Addis Go</h3>
        <p className="text-[9px] text-white/40">Plan your journey</p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-1 px-0.5">
        {detailSteps.map((step) => (
          <div
            key={step.label}
            className="glass-card flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5"
          >
            <IconBox name={step.icon} size={12} className="rounded-md p-1" variant={step.highlight === "blue" ? "blue" : "yellow"} />
            <div className="min-w-0 flex-1">
              <p className="text-[7px] text-white/40">{step.label}</p>
              <p
                className={`truncate text-[10px] font-medium ${
                  step.highlight === "yellow"
                    ? "font-numbers text-taxi-yellow"
                    : step.highlight === "blue"
                      ? "font-numbers text-gps-blue"
                      : ""
                }`}
              >
                {step.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="btn-primary mx-0.5 mt-1.5 shrink-0 py-2 text-[10px]">Start Navigation</button>
      <HomeIndicator />
    </div>
  );
}

function DownloadScreen() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#0d1424] to-near-black px-4 pt-0 pb-2">
      <StatusBar minimal />
      <div className="flex flex-1 flex-col items-center justify-center">
        <AddisGoIcon size={52} />
        <h3 className="mt-3 font-heading text-lg font-bold">Addis Go</h3>
        <p className="mt-1 text-center text-[10px] text-white/40">Navigate with confidence</p>
        <div className="mt-5 w-full">
          <div className="h-1.5 w-full rounded-full bg-white/5">
            <div className="h-full w-3/4 rounded-full bg-taxi-yellow" />
          </div>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function IPhoneFrame({
  children,
  glow = "yellow",
}: {
  children: React.ReactNode;
  glow?: "yellow" | "blue";
}) {
  return (
    <div
      className={`relative ${IPHONE.width} ${IPHONE.bezel} ${IPHONE.radius} bg-gradient-to-b from-[#5a5a5c] via-[#3a3a3c] to-[#1d1d1f] shadow-[0_20px_50px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.06)_inset] ${
        glow === "yellow" ? "glow-yellow" : "glow-blue"
      }`}
    >
      {/* Titanium side buttons */}
      <div className="absolute -left-[2px] top-[72px] z-20 h-6 w-[3px] rounded-l-sm bg-[#48484a]" />
      <div className="absolute -left-[2px] top-[108px] z-20 h-10 w-[3px] rounded-l-sm bg-[#48484a]" />
      <div className="absolute -left-[2px] top-[152px] z-20 h-10 w-[3px] rounded-l-sm bg-[#48484a]" />
      <div className="absolute -right-[2px] top-[118px] z-20 h-14 w-[3px] rounded-r-sm bg-[#48484a]" />

      <div
        className={`relative aspect-[9/19.5] max-h-[min(520px,68svh)] w-full overflow-hidden ${IPHONE.screenRadius} bg-black`}
      >
        {children}
        <DynamicIsland />
      </div>
    </div>
  );
}

interface PhoneMockupProps {
  variant?: "hero" | "detail" | "download";
  className?: string;
  showFloatCards?: boolean;
}

export function PhoneMockup({
  variant = "hero",
  className = "",
  showFloatCards = false,
}: PhoneMockupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative mx-auto ${className}`}
      style={{ perspective: "1400px" }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative inline-flex"
      >
        <IPhoneFrame glow={variant === "hero" ? "yellow" : "blue"}>
          {variant === "hero" && <HeroScreen />}
          {variant === "detail" && <DetailScreen />}
          {variant === "download" && <DownloadScreen />}
        </IPhoneFrame>

        {showFloatCards && (
          <>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-1 -left-4 z-10 hidden items-center gap-1 glass-card rounded-lg px-2.5 py-1.5 text-[10px] sm:flex"
            >
              <IconBox name="taxi" size={12} className="rounded-md p-0.5" />
              Taxi #42
            </motion.div>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
              className="absolute -right-3 bottom-16 z-10 hidden items-center gap-1 glass-card rounded-lg px-2.5 py-1.5 text-[10px] sm:flex"
            >
              <IconBox name="transfer" size={12} className="rounded-md p-0.5" variant="green" />
              Transfer
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}
