import type { SVGProps } from "react";

export type FlatIconName =
  | "home"
  | "walk"
  | "taxi"
  | "transfer"
  | "destination"
  | "location"
  | "route"
  | "money"
  | "time"
  | "shield"
  | "signal"
  | "map"
  | "student"
  | "professional"
  | "visitor"
  | "family"
  | "road-closed"
  | "taxi-missing"
  | "wrong-info"
  | "construction"
  | "check"
  | "menu"
  | "close"
  | "star";

interface FlatIconProps extends SVGProps<SVGSVGElement> {
  name: FlatIconName;
  size?: number;
}

const paths: Record<FlatIconName, React.ReactNode> = {
  home: (
    <>
      <path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-9.5z" />
    </>
  ),
  walk: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M10 22v-6l-2-5 4-2 2 4v9M14 13l3 9" />
    </>
  ),
  taxi: (
    <>
      <path d="M5 16h14l-1.5-5H6.5L5 16z" />
      <circle cx="7.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
      <path d="M5 16H3M21 16h-2M8 11h8" />
    </>
  ),
  transfer: (
    <>
      <path d="M7 8h10M17 8l-3-3M17 8l-3 3" />
      <path d="M17 16H7M7 16l3 3M7 16l3-3" />
    </>
  ),
  destination: (
    <>
      <path d="M12 21s6-5.2 6-10a6 6 0 10-12 0c0 4.8 6 10 6 10z" />
      <circle cx="12" cy="11" r="2" />
    </>
  ),
  location: (
    <>
      <path d="M12 21s6-5.2 6-10a6 6 0 10-12 0c0 4.8 6 10 6 10z" />
      <circle cx="12" cy="11" r="2.5" />
    </>
  ),
  route: (
    <>
      <path d="M4 16c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />
      <circle cx="4" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="20" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  money: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M7 9h.01M17 15h.01" />
    </>
  ),
  time: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  signal: (
    <>
      <path d="M4 16v-2M8 16V9M12 16V6M16 16v-4M20 16V3" />
    </>
  ),
  map: (
    <>
      <path d="M4 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
      <path d="M10 4v14M16 6v14" />
    </>
  ),
  student: (
    <>
      <path d="M12 3L2 8l10 5 10-5-10-5z" />
      <path d="M6 11v4c0 2 2.7 4 6 4s6-2 6-4v-4" />
    </>
  ),
  professional: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="1" />
      <path d="M9 8V6a3 3 0 016 0v2" />
    </>
  ),
  visitor: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </>
  ),
  family: (
    <>
      <circle cx="9" cy="8" r="2.5" />
      <circle cx="16" cy="9" r="2" />
      <path d="M4 20v-1a4 4 0 014-4h2a4 4 0 014 4v1M14 20v-1a3 3 0 013-3h.5" />
    </>
  ),
  "road-closed": (
    <>
      <path d="M4 12h16" />
      <path d="M6 6l12 12M18 6L6 18" />
    </>
  ),
  "taxi-missing": (
    <>
      <path d="M5 16h10l-1-4H6L5 16z" />
      <circle cx="7" cy="17" r="1.5" />
      <path d="M19 19l-4-4" />
    </>
  ),
  "wrong-info": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16h.01" />
    </>
  ),
  construction: (
    <>
      <path d="M4 20h16M6 20V10l6-4 6 4v10" />
      <path d="M10 14h4M10 17h4" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12l2.5 2.5L16 9" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6L6 18" />
    </>
  ),
  star: (
    <path
      d="M12 3l2.4 6.2H21l-5 4.2 1.9 6.3L12 16.8 6.1 19.7 8 13.4 3 9.2h6.6L12 3z"
      fill="currentColor"
      stroke="none"
    />
  ),
};

export function FlatIcon({
  name,
  size = 24,
  className = "",
  ...props
}: FlatIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

interface IconBoxProps {
  name: FlatIconName;
  size?: number;
  className?: string;
  variant?: "yellow" | "blue" | "green" | "neutral";
}

const variantStyles = {
  yellow: "bg-taxi-yellow/10 text-taxi-yellow",
  blue: "bg-gps-blue/10 text-gps-blue",
  green: "bg-success-green/10 text-success-green",
  neutral: "bg-white/5 text-white/70",
};

export function IconBox({
  name,
  size = 20,
  className = "",
  variant = "yellow",
}: IconBoxProps) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl p-2.5 ${variantStyles[variant]} ${className}`}
    >
      <FlatIcon name={name} size={size} />
    </div>
  );
}
