"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ArrowRight, Layers, Activity, Dumbbell, HeartPulse } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ExperiencePreview() {
  const facilityHighlights = [
    {
      icon: Dumbbell,
      title: "Olympic Barbell Vault",
      desc: "Custom calibrated steel plates, competition benches, and solid oak lifting platforms.",
      image: "/images/about/facility-strength.webp",
    },
    {
      icon: Activity,
      title: "Functional Athletic Turf",
      desc: "40-meter indoor sprint track, sled lanes, plyometric zones, and SkiErgs.",
      image: "/images/about/facility-turf.webp",
    },
    {
      icon: HeartPulse,
      title: "Contrast Recovery Suite",
      desc: "Full-spectrum infrared saunas, 4°C cold plunge tubs, and compression boots.",
      image: "/images/about/facility-recovery.webp",
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-background border-t border-border relative overflow-hidden">
      <Container size="wide">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeading
            tag="The Environment"
            title="THE APEX EXPERIENCE: CINEMATIC & UNCOMPROMISING."
            subtitle="Explore a precision facility engineered for athletes who demand pristine equipment, focused energy, and total sensory immersion."
            className="mb-0"
          />
          <Button
            href="/experience"
            variant="accent"
            size="lg"
            className="self-start md:self-end shrink-0 group shadow-lg"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            <span>Explore the Gym</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* 3 Large Facility Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilityHighlights.map((facility, i) => {
            const Icon = facility.icon;
            return (
              <div
                key={i}
                className="group relative bg-background-secondary border border-border overflow-hidden flex flex-col justify-between"
              >
                {/* Photo with Overlay */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-background-elevated">
                  <Image
                    src={facility.image}
                    alt={facility.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 bg-background/80 backdrop-blur-md border border-border flex items-center justify-center text-accent">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Description */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                      {facility.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-foreground-secondary leading-relaxed">
                      {facility.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/40 flex items-center text-xs font-mono uppercase tracking-wider text-accent">
                    <span>Precision Standard #{i + 1}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Experience Banner Callout */}
        <div className="mt-14 p-8 sm:p-10 bg-background-secondary border border-border relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="font-mono text-xs text-accent uppercase tracking-widest block">
              Virtual Signature Feature
            </span>
            <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-foreground">
              TAKE THE INTERACTIVE CINEMATIC SCROLL TOUR
            </h3>
            <p className="text-xs sm:text-sm text-foreground-muted max-w-2xl">
              Immerse yourself into a 7-scene scroll-controlled journey moving through the entrance, barbell vault, functional turf, and contrast therapy suite.
            </p>
          </div>
          <Button href="/experience" variant="primary" size="lg" className="shrink-0">
            Launch Experience Tour
          </Button>
        </div>
      </Container>
    </section>
  );
}
