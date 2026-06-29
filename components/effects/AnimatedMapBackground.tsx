"use client";

import { motion } from "framer-motion";

const routes = [
  { d: "M 80 200 Q 200 180 320 220 T 560 200", color: "#FFD23F", delay: 0 },
  { d: "M 100 350 Q 250 320 400 360 T 700 340", color: "#FFB347", delay: 0.5 },
  { d: "M 150 120 Q 300 150 450 130 T 750 160", color: "#00D4FF", delay: 1 },
  { d: "M 50 450 Q 200 420 350 460 T 650 440", color: "#FFD23F", delay: 1.5 },
];

const markers = [
  { x: 200, y: 190, label: "Megenagna" },
  { x: 400, y: 350, label: "Piassa" },
  { x: 550, y: 210, label: "Mexico" },
  { x: 320, y: 130, label: "Bole" },
  { x: 680, y: 340, label: "Mercato" },
];

export function AnimatedMapBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-near-black via-midnight-navy to-near-black" />

      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFD23F" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFD23F" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFD23F" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid */}
        {Array.from({ length: 20 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 30}
            x2="800"
            y2={i * 30}
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 27 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 30}
            y1="0"
            x2={i * 30}
            y2="600"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="1"
          />
        ))}

        {/* Animated routes */}
        {routes.map((route, i) => (
          <motion.path
            key={i}
            d={route.d}
            fill="none"
            stroke={route.color}
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0.4, 0.8, 0.4] }}
            transition={{
              pathLength: { duration: 2, delay: route.delay },
              opacity: { duration: 3, repeat: Infinity, delay: route.delay },
            }}
            className="route-line"
          />
        ))}

        {/* Destination markers */}
        {markers.map((marker, i) => (
          <g key={i}>
            <motion.circle
              cx={marker.x}
              cy={marker.y}
              r="6"
              fill="#FFD23F"
              filter="url(#glow)"
              animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
            <motion.circle
              cx={marker.x}
              cy={marker.y}
              r="12"
              fill="none"
              stroke="#FFD23F"
              strokeWidth="1"
              opacity="0.3"
              animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
          </g>
        ))}

        {/* Moving taxi icons */}
        {[
          { path: routes[0].d, delay: 0 },
          { path: routes[1].d, delay: 2 },
        ].map((taxi, i) => (
          <motion.g key={`taxi-${i}`}>
            <motion.circle
              r="5"
              fill="#FFD23F"
              filter="url(#glow)"
              animate={{ offsetDistance: ["0%", "100%"] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                delay: taxi.delay,
                ease: "linear",
              }}
              style={{
                offsetPath: `path('${taxi.path}')`,
              }}
            />
          </motion.g>
        ))}
      </svg>

      {/* Aurora overlay */}
      <div className="absolute inset-0 aurora-bg opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-near-black via-transparent to-near-black/50" />
    </div>
  );
}
