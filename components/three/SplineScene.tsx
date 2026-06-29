"use client";

import Spline from "@splinetool/react-spline/next";

interface SplineSceneProps {
  sceneUrl: string;
  className?: string;
}

export default function SplineScene({ sceneUrl, className = "" }: SplineSceneProps) {
  return (
    <div className={`relative h-[520px] w-full ${className}`}>
      <Spline scene={sceneUrl} className="h-full w-full" />
    </div>
  );
}
