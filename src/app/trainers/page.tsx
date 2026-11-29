import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { trainers } from "@/data/trainers";
import { ArrowRight, Award, ShieldAlert, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Elite Performance Coaches & Directors",
  description:
    "Meet our master strength architects and human performance specialists at APEX Performance Club.",
};

export default function TrainersPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
        <Container size="wide">
          <div className="max-w-3xl">
            <Badge variant="accent" className="mb-4">
              Coaching Staff
            </Badge>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
              MASTER COACHES.<br />
              <span className="text-accent underline decoration-accent/30 underline-offset-8">
                UNCOMPROMISING STANDARDS.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-foreground-secondary leading-relaxed font-light">
              Our directors do not supervise; they diagnose, instruct, and elevate. Meet the three leaders directing our strength, functional movement, and longevity curricula.
            </p>
          </div>
        </Container>
      </section>

      {/* Concept Disclaimer */}
      <div className="bg-background-elevated border-b border-border py-3">
        <Container size="wide">
          <div className="flex items-center space-x-2 text-xs font-mono text-foreground-muted">
            <ShieldAlert className="w-3.5 h-3.5 text-accent" />
            <span>
              All trainer profiles, certifications, and career achievements represent fictional illustrative personas designed for portfolio demonstration.
            </span>
          </div>
        </Container>
      </div>

      {/* Directory Grid */}
      <section className="py-24 sm:py-32">
        <Container size="wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {trainers.map((trainer) => (
              <div
                key={trainer.slug}
                className="group bg-background-secondary border border-border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-accent hover:shadow-2xl hover:-translate-y-1.5"
              >
                <div>
                  {/* Portrait with overlay */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-background-elevated">
                    <Image
                      src={trainer.image}
                      alt={trainer.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-115 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent opacity-95" />

                    {/* Specialization Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge variant="accent" className="bg-background/90 backdrop-blur-md">
                        {trainer.specialization}
                      </Badge>
                    </div>

                    {/* Philosophy Quote */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-xs italic text-foreground-secondary/90 line-clamp-2">
                        &ldquo;{trainer.quote}&rdquo;
                      </p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-7">
                    <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-1">
                      {trainer.role}
                    </span>
                    <h2 className="font-display text-2xl uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                      {trainer.name}
                    </h2>
                    <p className="mt-3 text-xs sm:text-sm text-foreground-secondary leading-relaxed line-clamp-3 font-light">
                      {trainer.shortIntro}
                    </p>

                    {/* Areas of Expertise */}
                    <div className="mt-6 pt-5 border-t border-border/40">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-foreground-muted block mb-2">
                        Areas of Mastery:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {trainer.areasOfExpertise.slice(0, 3).map((item, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono bg-background px-2 py-0.5 border border-border/60 text-foreground-secondary"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profile CTA */}
                <div className="p-7 pt-0">
                  <Button
                    href={`/trainers/${trainer.slug}`}
                    variant="primary"
                    size="md"
                    className="w-full group/btn"
                  >
                    <span>View Biography & Methodology</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
