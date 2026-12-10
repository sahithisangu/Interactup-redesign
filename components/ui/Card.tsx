import type { HTMLAttributes, ReactNode } from "react";

type CardTone = "cream" | "blue" | "purple" | "teal" | "pink" | "yellow" | "white";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tone?: CardTone;
  hoverable?: boolean;
  padding?: "sm" | "md" | "lg";
}

const tones: Record<CardTone, string> = {
  cream: "bg-cream text-ink",
  blue: "bg-blue text-white",
  purple: "bg-purple text-white",
  teal: "bg-teal text-ink",
  pink: "bg-pink text-ink",
  yellow: "bg-yellow text-ink",
  white: "bg-surface text-ink"
};

const paddings = { sm: "p-5", md: "p-6 md:p-8", lg: "p-7 md:p-10" };

export function Card({
  children,
  tone = "white",
  hoverable = false,
  padding = "md",
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-[1.75rem] border border-ink/8 ${tones[tone]} ${paddings[padding]} ${hoverable ? "transition duration-300 hover:-translate-y-1 hover:shadow-card" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}