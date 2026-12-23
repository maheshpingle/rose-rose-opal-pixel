import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <rect
        width="40"
        height="40"
        rx="6"
        fill="#14181c"
        stroke="#f1ece3"
        strokeOpacity="0.28"
        strokeWidth="1.25"
      />
      <path
        d="M7 22.5h26"
        stroke="#f1ece3"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M11 11.5 L20 27 L29 11.5"
        fill="none"
        stroke="#8aa0ad"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="20" cy="22.5" r="2.1" fill="#f1ece3" />
    </svg>
  );
}

export function Wordmark({
  className,
  inverted,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <Mark className="size-8" />
      <span className="leading-none">
        <span
          className={cn(
            "font-display block text-[1.15rem] font-semibold tracking-[0.12em] uppercase",
            inverted ? "text-paper" : "text-ink",
          )}
        >
          Poweraid
        </span>
        <span
          className={cn(
            "block text-[0.62rem] font-medium tracking-[0.22em] uppercase",
            inverted ? "text-paper/65" : "text-muted",
          )}
        >
          India Pvt Ltd
        </span>
      </span>
    </span>
  );
}
