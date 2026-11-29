import React from "react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  tagVariant?: "default" | "accent" | "outline";
}

export function SectionHeading({
  tag,
  title,
  subtitle,
  align = "left",
  className,
  tagVariant = "accent",
}: SectionHeadingProps) {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  return (
    <div
      className={cn(
        "flex flex-col mb-10 sm:mb-14 max-w-3xl",
        alignmentClasses[align],
        className
      )}
    >
      {tag && (
        <Badge variant={tagVariant} className="mb-4">
          {tag}
        </Badge>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground leading-[1.05]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base md:text-lg text-foreground-secondary leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
}
