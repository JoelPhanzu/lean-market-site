"use client";

import { useSelection } from "./SelectionContext";

type Variant = "primary" | "primary-alt" | "secondary" | "ghost-dark";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gold text-navy-deep hover:brightness-95 active:scale-[0.98] shadow-sm",
  "primary-alt":
    "bg-navy-deep text-white hover:brightness-125 active:scale-[0.98] shadow-sm",
  secondary:
    "bg-transparent text-navy border border-border hover:border-navy hover:bg-navy-soft active:scale-[0.98]",
  "ghost-dark":
    "bg-transparent text-white border border-white/30 hover:border-white/60 hover:bg-white/10 active:scale-[0.98]",
};

export function CTAButton({
  children,
  serviceId,
  variant = "primary",
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  serviceId?: string;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
}) {
  const { addAndGo } = useSelection();
  const sizeClasses =
    size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm";

  return (
    <button
      type="button"
      onClick={() => addAndGo(serviceId ?? null)}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-[-0.01em] whitespace-nowrap transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${sizeClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
