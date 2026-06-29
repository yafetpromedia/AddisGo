"use client";

import dynamic from "next/dynamic";
import { FallbackRouteMap } from "@/components/map/FallbackRouteMap";

const MapboxRouteMap = dynamic(
  () =>
    import("@/components/map/MapboxRouteMap").then((m) => m.MapboxRouteMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-near-black">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gps-blue border-t-transparent" />
      </div>
    ),
  }
);

function hasMapboxToken() {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  return Boolean(token && !token.includes("your_mapbox_token"));
}

export function RouteMap() {
  if (!hasMapboxToken()) {
    return (
      <div className="relative h-full w-full">
        <FallbackRouteMap />
        <div className="absolute top-4 left-4 glass-card rounded-xl px-4 py-2 text-xs text-white/50">
          Add <code className="text-gps-blue">NEXT_PUBLIC_MAPBOX_TOKEN</code> to{" "}
          <code className="text-gps-blue">.env.local</code> for live Mapbox map
        </div>
      </div>
    );
  }

  return <MapboxRouteMap />;
}
