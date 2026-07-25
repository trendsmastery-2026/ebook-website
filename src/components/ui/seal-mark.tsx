import { cn } from "@/lib/utils";

export function SealMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="8"
        fill="var(--color-vermilion)"
      />
      <rect
        x="7.5"
        y="7.5"
        width="33"
        height="33"
        rx="5"
        fill="none"
        stroke="var(--color-paper)"
        strokeWidth="1.4"
        opacity="0.85"
      />
      <text
        x="24"
        y="33"
        textAnchor="middle"
        fontFamily="var(--font-cormorant), serif"
        fontWeight="700"
        fontSize="26"
        fill="var(--color-paper)"
      >
        V
      </text>
    </svg>
  );
}
