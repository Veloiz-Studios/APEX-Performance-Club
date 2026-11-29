"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQProps {
  items: {
    question: string;
    answer: string;
  }[];
  className?: string;
}

export function FAQ({ items, className }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={cn("space-y-4 w-full", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border border-border bg-background-secondary/60 transition-colors duration-200"
          >
            <button
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              <span className="font-display text-base sm:text-lg uppercase tracking-tight text-foreground pr-4">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-accent shrink-0 transition-transform duration-300",
                  isOpen && "rotate-180 text-foreground"
                )}
              />
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-in-out text-foreground-secondary text-sm sm:text-base leading-relaxed px-5 sm:px-6",
                isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] pb-0 opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="border-t border-border/50 pt-4">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
