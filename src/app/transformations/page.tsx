import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { transformations } from "@/data/transformations";
import { ArrowRight, Clock, Target, Info, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Transformation Concept Gallery",
  description:
    "Explore sample member performance trajectories, biomechanical rebuilding, and strength transformations at APEX Performance Club.",
};

export default function TransformationsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
        <Container size="wide">
          <div className="max-w-3xl">
            <Badge variant="accent" className="mb-4">
              Trajectory Showcase
            </Badge>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
              DOCUMENTED PROGRESS.<br />
              <span className="text-accent underline decoration-accent/30 underline-offset-8">
                UNWAVERING DISCIPLINE.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-foreground-secondary leading-relaxed font-light">
              Explore how rigorous movement screening, structured periodization, and accountability unlock transformative physical capability over months of deliberate training.
            </p>
          </div>
        </Container>
      </section>

      {/* Concept Notice Banner */}
      <div className="bg-background-elevated border-b border-border py-3">
        <Container size="wide">
          <div className="flex items-center space-x-2 text-xs font-mono text-accent">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>
              Illustrative Sample Stories: All member stories, timelines, and metrics in this directory represent illustrative concepts created to demonstrate portfolio website capabilities.
            </span>
          </div>
        </Container>
      </div>

      {/* Transformation Stories Grid */}
      <section className="py-24 sm:py-32">
        <Container size="wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {transformations.map((story) => (
              <div
                key={story.slug}
                className="group bg-background-secondary border border-border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-accent hover:shadow-2xl hover:-translate-y-1"
              >
                <div>
                  {/* Photo Visual */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-background-elevated">
                    <Image
                      src={story.storyHeroImage}
                      alt={story.memberName}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent opacity-90" />

                    <div className="absolute top-4 right-4">
                      <Badge variant="default" className="bg-background/90 backdrop-blur-md">
                        <Clock className="w-3 h-3 mr-1 text-accent" />
                        {story.timelineDuration}
                      </Badge>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-7">
                    <div className="flex items-center justify-between text-xs font-mono text-foreground-muted mb-2">
                      <span>{story.profession}</span>
                      <span className="text-accent font-semibold">Age {story.age}</span>
                    </div>

                    <h2 className="font-display text-2xl uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                      {story.memberName}
                    </h2>

                    {/* Starting Goal Box */}
                    <div className="mt-4 p-3 bg-background border border-border/60 text-xs text-foreground-secondary flex items-start space-x-2.5">
                      <Target className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono uppercase text-[10px] text-foreground-muted block">
                          Baseline Objective:
                        </span>
                        <p className="line-clamp-2 mt-0.5">{story.startingGoal}</p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs sm:text-sm text-foreground-secondary leading-relaxed line-clamp-3 font-light">
                      {story.shortIntro}
                    </p>

                    {/* Key Stats Pill Row */}
                    <div className="mt-6 pt-5 border-t border-border/40 grid grid-cols-2 gap-2 text-center">
                      {story.stats.slice(0, 2).map((st, i) => (
                        <div key={i} className="bg-background border border-border/60 p-2">
                          <span className="text-[10px] font-mono text-foreground-muted block uppercase">
                            {st.label}
                          </span>
                          <span className="font-display text-sm uppercase text-accent mt-0.5 block">
                            {st.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Read Story Action */}
                <div className="p-7 pt-0">
                  <Button
                    href={`/transformations/${story.slug}`}
                    variant="primary"
                    size="md"
                    className="w-full group/btn"
                  >
                    <span>Read Full Member Journey</span>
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
