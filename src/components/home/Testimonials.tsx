"use client";

import React from "react";
import { Star, Quote, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-background-secondary border-t border-border relative overflow-hidden">
      <Container size="wide">
        {/* Sample Disclaimer Notice */}
        <div className="mb-6 flex items-center space-x-2 text-xs font-mono text-accent bg-accent/10 border border-accent/20 px-3.5 py-1.5 w-fit">
          <Info className="w-3.5 h-3.5" />
          <span>Illustrative Sample Testimonials — Fictional representations for portfolio demonstration</span>
        </div>

        <SectionHeading
          tag="Member Voices"
          title="WHAT ATHLETES & EXECUTIVES EXPERIENCE AT APEX."
          subtitle="Reflections from dedicated members who value our quiet environment, sports science rigor, and unwavering coaching standard."
        />

        {/* Testimonials 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-background border border-border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-accent/40 hover:shadow-xl relative group"
            >
              <div>
                {/* Rating and Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex space-x-1 text-accent">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-border group-hover:text-accent/30 transition-colors" />
                </div>

                {/* Feedback */}
                <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed font-light italic">
                  &ldquo;{item.feedback}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-6 border-t border-border/40">
                <h4 className="font-display text-lg uppercase tracking-tight text-foreground">
                  {item.author}
                </h4>
                <p className="text-xs text-accent font-mono uppercase tracking-wider mt-0.5">
                  {item.role}
                </p>
                <div className="flex items-center justify-between text-[11px] text-foreground-muted mt-2 font-mono">
                  <span>{item.companyOrBackground}</span>
                  <span className="text-border">|</span>
                  <span>{item.programFocus}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
