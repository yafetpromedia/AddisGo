interface SectionHeaderProps {
  label: string;
  title: React.ReactNode;
  description?: string;
  labelClassName?: string;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  labelClassName = "text-taxi-yellow",
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`section-header ${className}`}>
      <p
        className={`mb-3 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm ${labelClassName}`}
      >
        {label}
      </p>
      <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/50 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
