import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  isExternal?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      isExternal,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold uppercase tracking-wider transition-all duration-300 select-none disabled:opacity-50 disabled:pointer-events-none rounded-none";

    const variantStyles = {
      primary:
        "bg-accent text-background hover:bg-accent-hover active:bg-accent-dark shadow-[0_0_20px_rgba(185,255,69,0.25)] hover:shadow-[0_0_28px_rgba(185,255,69,0.4)]",
      secondary:
        "bg-background-secondary text-foreground hover:bg-background-elevated hover:text-accent border border-border hover:border-accent/40",
      outline:
        "bg-transparent text-foreground hover:text-background hover:bg-foreground border border-border hover:border-foreground",
      accent:
        "bg-transparent text-accent border border-accent/60 hover:bg-accent hover:text-background",
      ghost:
        "bg-transparent text-foreground-secondary hover:text-foreground hover:bg-background-secondary/60",
    };

    const sizeStyles = {
      sm: "text-xs px-3.5 py-2 space-x-1.5",
      md: "text-xs sm:text-sm px-5 py-3 space-x-2",
      lg: "text-sm sm:text-base px-7 py-3.5 space-x-2.5",
      xl: "text-sm sm:text-base px-9 py-4 space-x-3 tracking-widest",
    };

    const combinedClasses = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    if (href) {
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={combinedClasses}
          >
            {children}
          </a>
        );
      }
      return (
        <Link href={href} className={combinedClasses}>
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={combinedClasses}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
