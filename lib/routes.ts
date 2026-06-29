export interface RouteStop {
  name: string;
  lng: number;
  lat: number;
}

export interface TaxiRoute {
  id: string;
  name: string;
  stops: RouteStop[];
  cost: string;
  duration: string;
  transfers: string;
  color: string;
}

export const ADDIS_CENTER: [number, number] = [38.7578, 9.0054];

export const taxiRoutes: TaxiRoute[] = [
  {
    id: "mexico-mercato",
    name: "Mexico → Megenagna → Piassa → Mercato",
    stops: [
      { name: "Mexico", lng: 38.7525, lat: 9.0194 },
      { name: "Megenagna", lng: 38.7908, lat: 8.9978 },
      { name: "Piassa", lng: 38.75, lat: 9.035 },
      { name: "Mercato", lng: 38.74, lat: 9.03 },
    ],
    cost: "35–50 ETB",
    duration: "45 min",
    transfers: "2 transfers",
    color: "#FFD23F",
  },
  {
    id: "bole-piassa",
    name: "Bole → Megenagna → Piassa",
    stops: [
      { name: "Bole", lng: 38.799, lat: 8.989 },
      { name: "Megenagna", lng: 38.7908, lat: 8.9978 },
      { name: "Piassa", lng: 38.75, lat: 9.035 },
    ],
    cost: "25–40 ETB",
    duration: "35 min",
    transfers: "1 transfer",
    color: "#00D4FF",
  },
];

export function routeToGeoJSON(route: TaxiRoute): GeoJSON.Feature {
  return {
    type: "Feature",
    properties: {
      id: route.id,
      name: route.name,
      cost: route.cost,
      duration: route.duration,
      transfers: route.transfers,
      color: route.color,
    },
    geometry: {
      type: "LineString",
      coordinates: route.stops.map((s) => [s.lng, s.lat]),
    },
  };
}

export function stopsToGeoJSON(stops: RouteStop[]): GeoJSON.FeatureCollection {
  return {
    type: "FeatureCollection",
    features: stops.map((stop) => ({
      type: "Feature",
      properties: { name: stop.name },
      geometry: {
        type: "Point",
        coordinates: [stop.lng, stop.lat],
      },
    })),
  };
}
