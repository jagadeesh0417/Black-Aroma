"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "gold" | "primary" | "outline";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "default", children, className }: BadgeProps) {
  const variants = {
    default: "bg-white/10 text-cream",
    gold: "bg-gold/20 text-gold border border-gold/30",
    primary: "bg-primary/20 text-primary border border-primary/30",
    outline: "border border-white/20 text-cream",
  };

  return (
    <span className={cn("inline-flex items-center px-3 py-1 text-xs font-medium rounded-full", variants[variant], className)}>
      {children}
    </span>
  );
}
