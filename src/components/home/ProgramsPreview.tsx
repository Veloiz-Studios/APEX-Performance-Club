"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { programs } from "@/data/programs";

export function ProgramsPreview() {
  return (
    <section className="py-24 sm:py-32 bg-background-secondary border-t border-border">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeading
            tag="Curated Disciplines"
            title="TRAINING ARCHITECTURE DESIGNED FOR OUTPUT."
            subtitle="Six scientific performance disciplines tailored to build strength, functional endurance, and joint longevity."
            className="mb-0"
          />
          <Button href="/programs" variant="outline" size="md" className="self-start md:self-end shrink-0 group">
            <span>Explore All 6 Programs</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* 6 Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div
              key={program.slug}
              className="group relative bg-background border border-border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-accent/60 hover:shadow-2xl hover:-translate-y-1"
            >
              <div>
                {/* Image Aspect Box */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-elevated">
                  <Image
                    src={program.image}
                    alt={program.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.85] group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                  
                  {/* Intensity Pill */}
                  <div className="absolute top-4 right-4">
                    <Badge variant="default" className="bg-background/80 backdrop-blur-md">
                      <Flame className="w-3 h-3 mr-1 text-accent" />
                      {program.intensity}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <span className="font-mono text-[11px] text-accent uppercase tracking-widest block mb-2">
                    {program.frequency}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {program.name}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-foreground-secondary leading-relaxed line-clamp-3">
                    {program.shortDescription}
                  </p>
                </div>
              </div>

              {/* Action Link at Bottom */}
              <div className="px-6 pb-6 pt-2 border-t border-border/40 flex items-center justify-between">
                <span className="text-xs uppercase font-mono tracking-wider text-foreground-muted group-hover:text-foreground">
                  View Curriculum
                </span>
                <Link
                  href="/programs"
                  className="w-9 h-9 bg-background-elevated border border-border flex items-center justify-center text-foreground group-hover:bg-accent group-hover:text-background group-hover:border-accent transition-all duration-200"
                  aria-label={`Explore ${program.name}`}
                >
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
