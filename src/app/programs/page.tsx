import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { programs } from "@/data/programs";
import { Check, Flame, Clock, ArrowRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Training Programs & Disciplines",
  description:
    "Explore APEX's six signature training disciplines: Strength & Conditioning, Personal Training, Functional Fitness, Fat Loss, Mobility, and Sports Performance.",
};

export default function ProgramsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
        <Container size="wide">
          <div className="max-w-3xl">
            <Badge variant="accent" className="mb-4">
              Scientific Disciplines
            </Badge>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
              STRUCTURED PROGRAMMING.<br />
              <span className="text-accent underline decoration-accent/30 underline-offset-8">
                MEASURABLE HUMAN OUTPUT.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-foreground-secondary leading-relaxed font-light">
              No arbitrary routines. Every APEX discipline is anchored in periodization, biomechanical screening, and sustainable neuromuscular adaptation.
            </p>
          </div>
        </Container>
      </section>

      {/* Program Deep Dives */}
      <section className="py-24 sm:py-32">
        <Container size="wide" className="space-y-24">
          {programs.map((program, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={program.slug}
                id={program.slug}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center p-8 sm:p-12 bg-background-secondary border border-border ${
                  isEven ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Visual Column */}
                <div
                  className={`lg:col-span-5 relative ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-border shadow-2xl">
                    <Image
                      src={program.image}
                      alt={program.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent opacity-80" />
                    
                    {/* Floating Info */}
                    <div className="absolute top-4 left-4 flex space-x-2">
                      <Badge variant="default" className="bg-background/90 backdrop-blur-md">
                        <Flame className="w-3.5 h-3.5 mr-1 text-accent" />
                        {program.intensity} Intensity
                      </Badge>
                      <Badge variant="accent" className="bg-background/90 backdrop-blur-md">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        {program.frequency}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-7 space-y-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-1">
                      Curriculum #{index + 1}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-foreground">
                      {program.name}
                    </h2>
                    <p className="text-sm font-mono text-foreground-muted mt-1 uppercase tracking-wider">
                      {program.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed font-light">
                    {program.fullDescription}
                  </p>

                  {/* Two Column Grid for Key Elements and Benefits */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Key Elements */}
                    <div className="space-y-2.5 bg-background border border-border/60 p-4">
                      <h4 className="font-display text-xs uppercase tracking-wider text-accent font-semibold">
                        Core Training Elements
                      </h4>
                      <ul className="space-y-2 text-xs text-foreground-secondary">
                        {program.keyElements.map((el, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{el}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Potential Benefits */}
                    <div className="space-y-2.5 bg-background border border-border/60 p-4">
                      <h4 className="font-display text-xs uppercase tracking-wider text-foreground font-semibold">
                        Anticipated Adaptations
                      </h4>
                      <ul className="space-y-2 text-xs text-foreground-secondary">
                        {program.benefits.map((b, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Intended Audience & Action */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border/60">
                    <div className="text-xs text-foreground-muted">
                      <strong className="text-foreground font-medium uppercase font-mono block text-[11px]">
                        Target Athlete:
                      </strong>
                      <p className="line-clamp-2 max-w-md">{program.intendedAudience}</p>
                    </div>

                    <Button
                      href={`/contact?program=${program.slug}`}
                      variant="primary"
                      size="md"
                      className="shrink-0 self-start sm:self-auto"
                    >
                      <span>Enquire for Program</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      {/* Responsible Non-Medical Fitness Note */}
      <section className="py-12 bg-background-secondary border-t border-border">
        <Container size="default" className="text-center">
          <div className="flex items-center justify-center space-x-2 text-xs font-mono text-foreground-muted">
            <ShieldCheck className="w-4 h-4 text-accent" />
            <span>
              All training programs are structured exercise protocols and do not constitute medical advice or guaranteed physiological outcomes.
            </span>
          </div>
        </Container>
      </section>
    </div>
  );
}
