"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Phone3DScene } from "@/components/three/Phone3DScene";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

const SplineScene = dynamic(() => import("@/components/three/SplineScene"), {
  ssr: false,
});

interface SplinePhoneSceneProps {
  sceneUrl: string;
  className?: string;
}

function SplinePhoneScene({ sceneUrl, className = "" }: SplinePhoneSceneProps) {
  return <SplineScene sceneUrl={sceneUrl} className={className} />;
}

interface InteractivePhoneProps {
  variant?: "hero" | "detail";
  className?: string;
}

export function InteractivePhone({
  variant = "detail",
  className = "",
}: InteractivePhoneProps) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const splineUrl = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  const handleMouseLeave = () => setMouse({ x: 0, y: 0 });

  const r3fFallback = (
    <Phone3DScene mouse={mouse} variant={variant} />
  );

  return (
    <div
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {splineUrl ? (
        <ErrorBoundary fallback={r3fFallback}>
          <SplinePhoneScene sceneUrl={splineUrl} />
        </ErrorBoundary>
      ) : (
        r3fFallback
      )}
    </div>
  );
}
