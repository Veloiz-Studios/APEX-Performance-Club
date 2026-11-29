"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { trainers } from "@/data/trainers";

export function TrainersPreview() {
  return (
    <section className="py-24 sm:py-32 bg-background-secondary border-t border-border">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeading
            tag="Elite Directors"
            title="MEET THE ARCHITECTS OF HUMAN PERFORMANCE."
            subtitle="Master strength coaches and biomechanics specialists committed to transforming your physical capability with surgical precision."
            className="mb-0"
          />
          <Button href="/trainers" variant="outline" size="md" className="self-start md:self-end shrink-0 group">
            <span>Meet All Trainers</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* 3 Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer) => (
            <div
              key={trainer.slug}
              className="group relative bg-background border border-border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-accent/60 hover:shadow-2xl"
            >
              <div>
                {/* Portrait */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-background-elevated">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-[1.1] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />

                  {/* Role Tag */}
                  <div className="absolute top-4 left-4">
                    <Badge variant="accent" className="bg-background/80 backdrop-blur-md">
                      {trainer.specialization}
                    </Badge>
                  </div>

                  {/* Quote Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs italic text-foreground-secondary/90 line-clamp-2">
                      &ldquo;{trainer.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 sm:p-7">
                  <span className="font-mono text-[11px] text-accent uppercase tracking-widest block mb-1">
                    {trainer.role}
                  </span>
                  <h3 className="font-display text-2xl uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-foreground-secondary leading-relaxed line-clamp-3">
                    {trainer.shortIntro}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="p-6 pt-0">
                <Button
                  href={`/trainers/${trainer.slug}`}
                  variant="secondary"
                  size="sm"
                  className="w-full group/btn"
                >
                  <span>View Full Profile</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
