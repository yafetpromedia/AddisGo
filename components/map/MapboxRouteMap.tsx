"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { motion, AnimatePresence } from "framer-motion";
import {
  ADDIS_CENTER,
  taxiRoutes,
  routeToGeoJSON,
  stopsToGeoJSON,
  type TaxiRoute,
} from "@/lib/routes";

interface HoveredRoute {
  route: TaxiRoute;
  x: number;
  y: number;
}

export function MapboxRouteMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [hovered, setHovered] = useState<HoveredRoute | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (!token || token.includes("your_mapbox_token")) return;

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: ADDIS_CENTER,
      zoom: 12.5,
      pitch: 45,
      bearing: -15,
      antialias: true,
    });

    mapRef.current = map;

    map.addControl(
      new mapboxgl.NavigationControl({ visualizePitch: true }),
      "top-left"
    );

    map.on("load", () => {
      taxiRoutes.forEach((route) => {
        const sourceId = `route-${route.id}`;
        const layerId = `route-line-${route.id}`;
        const glowLayerId = `route-glow-${route.id}`;

        map.addSource(sourceId, {
          type: "geojson",
          data: routeToGeoJSON(route),
        });

        map.addLayer({
          id: glowLayerId,
          type: "line",
          source: sourceId,
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": route.color,
            "line-width": 12,
            "line-opacity": 0.15,
            "line-blur": 4,
          },
        });

        map.addLayer({
          id: layerId,
          type: "line",
          source: sourceId,
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": route.color,
            "line-width": 4,
            "line-opacity": 0.9,
          },
        });

        map.on("mouseenter", layerId, (e) => {
          map.getCanvas().style.cursor = "pointer";
          if (e.features?.[0]) {
            setHovered({
              route,
              x: e.point.x,
              y: e.point.y,
            });
          }
        });

        map.on("mousemove", layerId, (e) => {
          if (e.features?.[0]) {
            setHovered({
              route,
              x: e.point.x,
              y: e.point.y,
            });
          }
        });

        map.on("mouseleave", layerId, () => {
          map.getCanvas().style.cursor = "";
          setHovered(null);
        });
      });

      const allStops = taxiRoutes.flatMap((r) => r.stops);
      const uniqueStops = allStops.filter(
        (stop, i, arr) => arr.findIndex((s) => s.name === stop.name) === i
      );

      map.addSource("stops", {
        type: "geojson",
        data: stopsToGeoJSON(uniqueStops),
      });

      map.addLayer({
        id: "stop-glow",
        type: "circle",
        source: "stops",
        paint: {
          "circle-radius": 18,
          "circle-color": "#FFD23F",
          "circle-opacity": 0.12,
          "circle-blur": 0.8,
        },
      });

      map.addLayer({
        id: "stops",
        type: "circle",
        source: "stops",
        paint: {
          "circle-radius": 6,
          "circle-color": "#FFD23F",
          "circle-stroke-width": 2,
          "circle-stroke-color": "#05070A",
        },
      });

      map.addLayer({
        id: "stop-labels",
        type: "symbol",
        source: "stops",
        layout: {
          "text-field": ["get", "name"],
          "text-size": 12,
          "text-offset": [0, -1.5],
          "text-anchor": "bottom",
          "text-font": ["DIN Pro Medium", "Arial Unicode MS Regular"],
        },
        paint: {
          "text-color": "#ffffff",
          "text-halo-color": "#05070A",
          "text-halo-width": 1.5,
          "text-opacity": 0.85,
        },
      });

      setLoaded(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full" />

      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-near-black/80">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-taxi-yellow border-t-transparent" />
            <p className="text-sm text-white/40">Loading Addis Ababa map…</p>
          </div>
        </div>
      )}

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="pointer-events-none absolute z-10 glass-card min-w-[220px] rounded-2xl p-5"
            style={{
              left: Math.min(hovered.x + 16, (containerRef.current?.clientWidth ?? 400) - 240),
              top: Math.max(hovered.y - 120, 16),
            }}
          >
            <h4 className="mb-3 font-heading text-sm font-semibold text-taxi-yellow">
              Taxi Route
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-white/40">Route</span>
                <span className="text-right text-xs">{hovered.route.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Expected Cost</span>
                <span className="font-numbers text-taxi-yellow">
                  {hovered.route.cost}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Duration</span>
                <span className="font-numbers">{hovered.route.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Transfers</span>
                <span>{hovered.route.transfers}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute right-0 bottom-0 left-0 bg-gradient-to-t from-near-black via-near-black/60 to-transparent py-6">
        <div className="flex flex-wrap items-center justify-center gap-4 px-4">
          {taxiRoutes[0].stops.map((stop, i) => (
            <div key={stop.name} className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-taxi-yellow" />
              <span className="text-xs text-white/60">{stop.name}</span>
              {i < taxiRoutes[0].stops.length - 1 && (
                <div className="hidden h-px w-6 bg-taxi-yellow/30 sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
