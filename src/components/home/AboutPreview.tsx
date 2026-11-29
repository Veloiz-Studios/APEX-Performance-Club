"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function AboutPreview() {
  const pillars = [
    {
      title: "Biomechanical Precision",
      desc: "Every movement is audited to eliminate compensatory patterns and build structural longevity.",
    },
    {
      title: "No-Distraction Culture",
      desc: "A strictly capped membership with zero filming tripods, zero overcrowding, and pure athletic intent.",
    },
    {
      title: "Progressive Adaptation",
      desc: "Evidence-based strength periodization that guarantees measurable, compound progress.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-background relative overflow-hidden border-t border-border">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="accent">About APEX Performance Club</Badge>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-foreground leading-[1.08]">
              A SANCTUARY FOR THOSE WHO DEMAND MORE FROM THEIR BODIES.
            </h2>

            <p className="text-base sm:text-lg text-foreground-secondary leading-relaxed font-light">
              APEX was conceived as the direct antithesis to mainstream fitness culture. We rejected chaotic crowds, gimmicky trends, and vanity workouts in pursuit of one singular goal: building physically capable, structurally resilient human athletes.
            </p>

            <p className="text-sm sm:text-base text-foreground-muted leading-relaxed">
              Whether you are preparing for a competitive athletic season or looking to reverse years of corporate desk posture, our club merges sports science, Olympic-grade machinery, and elite human coaching into an uncompromising standard of training.
            </p>

            {/* Pillars */}
            <div className="pt-4 space-y-4">
              {pillars.map((pillar, i) => (
                <div key={i} className="flex items-start space-x-3.5">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm uppercase tracking-wider text-foreground">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-foreground-muted mt-0.5">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Button href="/about" variant="secondary" size="lg" className="group">
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          {/* Right Dual Image Editorial Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Primary Large Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-border shadow-2xl">
                <Image
                  src="/images/about/about-story.webp"
                  alt="Athlete lifting with precision at APEX"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-mono text-xs text-accent uppercase tracking-widest block">
                    Metropolis Facility
                  </span>
                  <span className="font-display text-lg uppercase text-foreground">
                    Private Free-Weight & Platform Suite
                  </span>
                </div>
              </div>

              {/* Overlapping Floating Element */}
              <div className="hidden sm:block absolute -bottom-8 -left-8 bg-background-secondary border border-border p-6 shadow-2xl max-w-xs">
                <span className="font-display text-3xl text-accent font-black block">
                  100%
                </span>
                <span className="font-display text-sm uppercase text-foreground tracking-wider block mt-1">
                  Purpose-Built Training
                </span>
                <p className="text-xs text-foreground-muted mt-2 leading-relaxed">
                  Calibrated Eleiko plates, custom steel racks, and zero fluff.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
