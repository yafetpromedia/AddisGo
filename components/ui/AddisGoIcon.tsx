interface AddisGoIconProps {
  size?: number;
  className?: string;
}

export function AddisGoIcon({ size = 36, className = "" }: AddisGoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <rect width="32" height="32" rx="8" fill="#FFD23F" />
      <path
        d="M16 7c-3.314 0-6 2.462-6 5.5 0 4.125 6 10.5 6 10.5s6-6.375 6-10.5C22 9.462 19.314 7 16 7z"
        fill="#05070A"
      />
      <circle cx="16" cy="12.5" r="2" fill="#FFD23F" />
      <path
        d="M8 26h16"
        stroke="#05070A"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
