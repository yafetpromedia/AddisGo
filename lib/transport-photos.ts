import type { FlatIconName } from "@/components/ui/FlatIcon";

export interface TransportPhoto {
  src: string;
  alt: string;
  caption: string;
  location: string;
  icon: FlatIconName;
  className: string;
}

export const transportPhotos: TransportPhoto[] = [
  {
    src: "/images/transport/addis-light-rail.png",
    alt: "Addis Ababa light rail at Menelik II Square at dusk",
    caption: "Light rail & taxis — one connected network",
    location: "Menelik II Square, Addis Ababa",
    icon: "route",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/transport/rainy-streets.png",
    alt: "Bus driving through rainy streets at night",
    caption: "Navigate even when the city slows down",
    location: "Addis Ababa streets",
    icon: "taxi",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    src: "/images/transport/night-bus.png",
    alt: "Blue bus moving through city lights at night",
    caption: "Night routes, still covered",
    location: "City center",
    icon: "map",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/images/transport/shared-minibus-van.png",
    alt: "White shared minibus on the road",
    caption: "Minibuses on every corner",
    location: "Addis Ababa routes",
    icon: "taxi",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/images/transport/daily-commute.png",
    alt: "Passengers riding a bus in Addis Ababa",
    caption: "The people who move the city",
    location: "Addis Ababa, Ethiopia",
    icon: "family",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/images/transport/taxi-driver.png",
    alt: "Taxi driver leaning out of a shared minibus window",
    caption: "Drivers who know every shortcut",
    location: "Shared taxi routes",
    icon: "professional",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/images/transport/shared-minibus.png",
    alt: "Shared minibus on a city street",
    caption: "Public transport, everywhere you go",
    location: "East Africa",
    icon: "transfer",
    className: "md:col-span-2 md:row-span-1",
  },
];
