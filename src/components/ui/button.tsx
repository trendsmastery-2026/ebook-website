import { cn } from "@/lib/utils";
import Link from "next/link";
import { type ComponentProps } from "react";

const variants = {
  primary:
    "bg-vermilion text-paper hover:bg-vermilion-deep shadow-sm shadow-vermilion/20 font-semibold tracking-wide focus-visible:outline-vermilion",
  secondary:
    "bg-transparent text-paper border border-gold/40 hover:border-gold hover:bg-gold/10 font-medium focus-visible:outline-gold",
  accent:
    "bg-gold text-ink hover:bg-gold-soft shadow-sm shadow-gold/20 font-semibold tracking-wide focus-visible:outline-gold",
  ghost:
    "text-paper/80 hover:bg-paper/10 hover:text-paper focus-visible:outline-gold",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
};

type BaseProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: BaseProps & ComponentProps<"button">) {
  return (
    <button
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  href,
  ...props
}: BaseProps & ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
