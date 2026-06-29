"use client";

import { RouteMap } from "@/components/map/RouteMap";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function MapSection() {
  return (
    <section id="map" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-near-black via-midnight-navy to-near-black" />

      <div className="container-app relative">
        <SectionHeader
          label="Route Map"
          labelClassName="text-gps-blue"
          title={
            <>
              Explore Addis Ababa&apos;s
              <br className="hidden sm:block" />
              <span className="text-gradient-blue"> taxi network</span>
            </>
          }
          description="Hover over glowing routes to see cost, duration, and transfers"
        />

        <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/5 bg-near-black sm:min-h-[360px] sm:rounded-3xl md:min-h-[420px] lg:aspect-[16/7] lg:min-h-0">
          <RouteMap />
        </div>
      </div>
    </section>
  );
}
