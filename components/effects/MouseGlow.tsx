"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden
    >
      <div
        className="absolute h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[100px] transition-transform duration-300 ease-out"
        style={{
          left: position.x,
          top: position.y,
          background:
            "radial-gradient(circle, rgba(255,210,63,0.15) 0%, rgba(0,212,255,0.08) 40%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
