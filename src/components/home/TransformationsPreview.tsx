"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Target, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { transformations } from "@/data/transformations";

export function TransformationsPreview() {
  return (
    <section className="py-24 sm:py-32 bg-background border-t border-border">
      <Container size="wide">
        {/* Concept Disclaimer Pill */}
        <div className="mb-8 flex items-center space-x-2 text-xs font-mono text-accent bg-accent/10 border border-accent/20 px-3.5 py-1.5 w-fit">
          <Info className="w-3.5 h-3.5" />
          <span>Illustrative Sample Stories — Concept representations for portfolio demonstration</span>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeading
            tag="Proven Trajectories"
            title="SYSTEMATIC PROGRESS. DOCUMENTED RESULTS."
            subtitle="Explore how structured coaching, movement screening, and disciplined execution transform physical capacity over months."
            className="mb-0"
          />
          <Button href="/transformations" variant="outline" size="md" className="self-start md:self-end shrink-0 group">
            <span>View All Stories</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* 3 Transformation Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {transformations.map((story) => (
            <div
              key={story.slug}
              className="group relative bg-background-secondary border border-border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-accent/60 hover:shadow-2xl"
            >
              <div>
                {/* Hero / Visual representation */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-background-elevated">
                  <Image
                    src={story.storyHeroImage}
                    alt={`${story.memberName} fitness transformation`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent" />

                  {/* Duration Pill */}
                  <div className="absolute top-4 right-4">
                    <Badge variant="default" className="bg-background/80 backdrop-blur-md">
                      <Clock className="w-3 h-3 mr-1 text-accent" />
                      {story.timelineDuration}
                    </Badge>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between text-xs font-mono text-foreground-muted mb-2">
                    <span>{story.profession}</span>
                    <span className="text-accent">Age {story.age}</span>
                  </div>

                  <h3 className="font-display text-2xl uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {story.memberName}
                  </h3>

                  {/* Goal */}
                  <div className="mt-4 p-3 bg-background border border-border/60 text-xs text-foreground-secondary flex items-start space-x-2">
                    <Target className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono uppercase text-[10px] text-foreground-muted block">
                        Starting Goal:
                      </span>
                      <p className="line-clamp-2">{story.startingGoal}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-foreground-secondary leading-relaxed line-clamp-3">
                    {story.shortIntro}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Button
                  href={`/transformations/${story.slug}`}
                  variant="secondary"
                  size="sm"
                  className="w-full group/btn"
                >
                  <span>Read Full Story</span>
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
