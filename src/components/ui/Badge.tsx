import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "outline" | "subtle";
  children: React.ReactNode;
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-background-elevated text-foreground-secondary border-border",
    accent: "bg-accent/10 text-accent border-accent/30",
    outline: "bg-transparent text-foreground border-border",
    subtle: "bg-background-secondary text-foreground-muted border-transparent",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[11px] font-mono tracking-widest uppercase border",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
