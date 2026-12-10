import type { HTMLAttributes, ReactNode } from "react";

type BadgeTone = "blue" | "purple" | "teal" | "pink" | "yellow" | "neutral";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: BadgeTone;
}

const tones: Record<BadgeTone, string> = {
  blue: "bg-blue/10 text-blue",
  purple: "bg-purple/10 text-purple",
  teal: "bg-teal/15 text-[#087f73]",
  pink: "bg-pink/20 text-[#a62d5b]",
  yellow: "bg-yellow/35 text-[#765600]",
  neutral: "bg-ink/7 text-ink/70"
};

export function Badge({ children, tone = "neutral", className = "", ...props }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] ${tones[tone]} ${className}`} {...props}>
      {children}
    </span>
  );
}