"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { taxiRoutes } from "@/lib/routes";

const routeStops = taxiRoutes[0].stops.map((s, i) => ({
  name: s.name,
  x: [15, 35, 55, 75][i] ?? 50,
  y: [60, 40, 55, 35][i] ?? 50,
}));

const routeInfo = taxiRoutes[0];

export function FallbackRouteMap() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        viewBox="0 0 100 70"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="mapGlow">
            <feGaussianBlur stdDeviation="0.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`gh-${i}`}
            x1="0"
            y1={i * 5}
            x2="100"
            y2={i * 5}
            stroke="rgba(255,255,255,0.02)"
            strokeWidth="0.1"
          />
        ))}

        <motion.path
          d={`M ${routeStops[0].x} ${routeStops[0].y} Q 25 50 ${routeStops[1].x} ${routeStops[1].y} T ${routeStops[2].x} ${routeStops[2].y} T ${routeStops[3].x} ${routeStops[3].y}`}
          fill="none"
          stroke="#FFD23F"
          strokeWidth="0.4"
          strokeLinecap="round"
          filter="url(#mapGlow)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          className="route-line"
        />

        {routeStops.map((stop, i) => (
          <g key={stop.name}>
            <motion.circle
              cx={stop.x}
              cy={stop.y}
              r="1.2"
              fill="#FFD23F"
              filter="url(#mapGlow)"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
            />
            <text
              x={stop.x}
              y={stop.y - 3}
              textAnchor="middle"
              fill="white"
              fontSize="2.5"
              opacity="0.8"
            >
              {stop.name}
            </text>
          </g>
        ))}
      </svg>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-6 right-6 glass-card min-w-[220px] rounded-2xl p-5"
          >
            <h4 className="mb-3 font-heading text-sm font-semibold text-taxi-yellow">
              Taxi Route
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-white/40">Route</span>
                <span className="text-right text-xs">{routeInfo.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Expected Cost</span>
                <span className="font-numbers text-taxi-yellow">
                  {routeInfo.cost}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Duration</span>
                <span className="font-numbers">{routeInfo.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Transfers</span>
                <span>{routeInfo.transfers}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute right-0 bottom-0 left-0 flex items-center justify-center gap-8 bg-gradient-to-t from-near-black to-transparent py-6">
        {routeStops.map((stop, i) => (
          <div key={stop.name} className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-taxi-yellow" />
            <span className="text-xs text-white/60">{stop.name}</span>
            {i < routeStops.length - 1 && (
              <div className="hidden h-px w-8 bg-taxi-yellow/30 sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
