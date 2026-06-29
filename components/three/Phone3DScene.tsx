"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Html } from "@react-three/drei";
import * as THREE from "three";

interface PhoneModelProps {
  mouse: { x: number; y: number };
  variant?: "hero" | "detail";
}

function PhoneScreen({ variant }: { variant: "hero" | "detail" }) {
  if (variant === "hero") {
    return (
      <div className="h-full w-full overflow-hidden rounded-[1.2rem] bg-gradient-to-b from-midnight-navy to-near-black p-3">
        <div className="mb-2 flex items-center justify-between text-[8px] text-white/40">
          <span>9:41</span>
          <span className="text-success-green">● GPS</span>
        </div>
        <div className="space-y-2">
          <div className="rounded-lg bg-white/5 p-2">
            <p className="text-[7px] text-white/40">Destination</p>
            <p className="text-[10px] font-medium">Piassa</p>
          </div>
          <div className="h-16 rounded-lg bg-midnight-navy/80">
            <svg viewBox="0 0 100 60" className="h-full w-full">
              <path
                d="M 10 30 Q 40 20 70 35 T 90 30"
                fill="none"
                stroke="#FFD23F"
                strokeWidth="2"
              />
              <circle cx="10" cy="30" r="3" fill="#00C853" />
              <circle cx="90" cy="30" r="3" fill="#FFD23F" />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div className="rounded-lg bg-white/5 p-1.5 text-center">
              <p className="font-numbers text-sm font-bold text-taxi-yellow">45</p>
              <p className="text-[6px] text-white/40">ETB</p>
            </div>
            <div className="rounded-lg bg-white/5 p-1.5 text-center">
              <p className="font-numbers text-sm font-bold text-gps-blue">28m</p>
              <p className="text-[6px] text-white/40">ETA</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full overflow-hidden rounded-[1.2rem] bg-gradient-to-b from-midnight-navy to-near-black p-3">
      <div className="mb-3 text-center">
        <p className="font-heading text-sm font-bold">Addis Go</p>
        <p className="text-[8px] text-white/40">Plan your journey</p>
      </div>
      {[
        ["📍", "Bole, Addis Ababa"],
        ["🎯", "Piassa"],
        ["🚖", "Route #12 → #8"],
        ["💰", "45 ETB"],
      ].map(([icon, val]) => (
        <div
          key={val}
          className="mb-1.5 flex items-center gap-2 rounded-lg bg-white/5 p-2"
        >
          <span className="text-xs">{icon}</span>
          <span className="text-[9px]">{val}</span>
        </div>
      ))}
      <div className="mt-2 rounded-lg bg-taxi-yellow py-1.5 text-center text-[9px] font-bold text-near-black">
        Start Navigation
      </div>
    </div>
  );
}

function PhoneModel({ mouse, variant = "detail" }: PhoneModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.5,
      0.08
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouse.y * 0.35,
      0.08
    );
  });

  const scale = variant === "hero" ? 1 : 1.1;

  return (
    <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.4}>
      <group ref={groupRef} scale={scale}>
        <RoundedBox
          args={[1.45, 2.95, 0.14]}
          radius={0.18}
          smoothness={4}
          castShadow
        >
          <meshStandardMaterial
            color="#0B1220"
            metalness={0.85}
            roughness={0.15}
          />
        </RoundedBox>

        <RoundedBox
          args={[1.38, 2.82, 0.02]}
          radius={0.16}
          smoothness={4}
          position={[0, 0, 0.075]}
        >
          <meshStandardMaterial color="#05070A" />
        </RoundedBox>

        <mesh position={[0, 1.25, 0.08]}>
          <boxGeometry args={[0.5, 0.04, 0.02]} />
          <meshStandardMaterial color="#05070A" />
        </mesh>

        <Html
          transform
          occlude
          distanceFactor={1.4}
          position={[0, 0, 0.09]}
          style={{
            width: "180px",
            height: "360px",
            pointerEvents: "none",
          }}
        >
          <PhoneScreen variant={variant} />
        </Html>

        <mesh position={[0.6, 0.3, 0.08]}>
          <boxGeometry args={[0.02, 0.25, 0.02]} />
          <meshStandardMaterial color="#1a2332" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

interface Phone3DSceneProps {
  mouse: { x: number; y: number };
  variant?: "hero" | "detail";
  className?: string;
}

export function Phone3DScene({
  mouse,
  variant = "detail",
  className = "",
}: Phone3DSceneProps) {
  return (
    <div className={`h-[520px] w-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 4]} intensity={1.2} color="#FFD23F" />
        <pointLight position={[-4, -2, 3]} intensity={0.6} color="#00D4FF" />
        <spotLight
          position={[0, 5, 2]}
          intensity={0.5}
          color="#ffffff"
          angle={0.5}
        />
        <PhoneModel mouse={mouse} variant={variant} />
      </Canvas>
    </div>
  );
}
