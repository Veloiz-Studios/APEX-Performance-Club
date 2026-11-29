import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { transformations } from "@/data/transformations";
import { trainers } from "@/data/trainers";
import { programs } from "@/data/programs";
import {
  ArrowRight,
  Clock,
  Target,
  CheckCircle2,
  Quote,
  ShieldAlert,
  Calendar,
  User,
} from "lucide-react";

interface StoryPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return transformations.map((s) => ({
    slug: s.slug,
  }));
}

export function generateMetadata({ params }: StoryPageProps): Metadata {
  const story = transformations.find((s) => s.slug === params.slug);
  if (!story) return { title: "Story Not Found" };

  return {
    title: `${story.memberName} Performance Trajectory | Sample Story`,
    description: story.shortIntro,
  };
}

export default function TransformationStoryPage({ params }: StoryPageProps) {
  const story = transformations.find((s) => s.slug === params.slug);
  if (!story) notFound();

  // Find related trainer and program
  const relatedTrainer = trainers.find((t) => t.slug === story.relatedTrainerSlug);
  const relatedProgram = programs.find((p) => p.slug === story.relatedProgramSlug);

  return (
    <div className="bg-background min-h-screen">
      {/* 1. Story Hero */}
      <section className="relative py-24 sm:py-32 bg-background-secondary border-b border-border overflow-hidden">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-2">
                <Link
                  href="/transformations"
                  className="text-xs font-mono text-accent uppercase tracking-widest hover:underline"
                >
                  ← All Trajectories
                </Link>
                <span className="text-border">/</span>
                <span className="text-xs font-mono text-foreground-muted uppercase">
                  {story.timelineDuration} Trajectory
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <Badge variant="accent">Documented Concept Journey</Badge>
                <Badge variant="default">{story.timelineDuration}</Badge>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
                {story.memberName}
              </h1>

              <div className="text-xs font-mono text-foreground-muted flex items-center space-x-4">
                <span>Profession: {story.profession}</span>
                <span>•</span>
                <span>Age: {story.age}</span>
              </div>

              <p className="text-base sm:text-xl text-foreground-secondary leading-relaxed font-light">
                {story.shortIntro}
              </p>

              {/* Starting Goal Box */}
              <div className="p-5 bg-background border border-border flex items-start space-x-3">
                <Target className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-xs uppercase text-foreground-muted block">
                    Starting Baseline & Objective:
                  </span>
                  <p className="text-sm text-foreground mt-1 leading-relaxed">
                    {story.startingGoal}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Story Hero Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] w-full border border-border shadow-2xl overflow-hidden bg-background-elevated">
                <Image
                  src={story.storyHeroImage}
                  alt={story.memberName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent opacity-90" />
                
                {/* Stats Grid Overlay */}
                <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-3">
                  {story.stats.map((st, i) => (
                    <div key={i} className="bg-background/90 backdrop-blur-md p-3 border border-border">
                      <span className="text-[10px] font-mono text-foreground-muted block uppercase">
                        {st.label}
                      </span>
                      <span className="font-display text-sm uppercase text-accent font-bold block mt-0.5">
                        {st.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Concept Disclaimer Bar */}
      <div className="bg-background-elevated border-b border-border py-2.5">
        <Container size="wide">
          <p className="text-xs font-mono text-foreground-muted flex items-center space-x-2">
            <ShieldAlert className="w-3.5 h-3.5 text-accent shrink-0" />
            <span>
              Illustrative Sample Story: This profile is a concept narrative built for portfolio presentation and does not represent verified medical results.
            </span>
          </p>
        </Container>
      </div>

      {/* 4. Training Journey & 5. Coaching Approach */}
      <section className="py-20 sm:py-28 border-b border-border">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <Badge variant="default" className="mb-3">
                The Narrative
              </Badge>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-foreground">
                PHYSICAL OVERHAUL & APPROACH
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8 text-sm sm:text-base text-foreground-secondary leading-relaxed font-light">
              <div>
                <h3 className="font-display text-xl uppercase tracking-tight text-foreground mb-3">
                  The Initial Physical Impediment
                </h3>
                <p>{story.journey}</p>
              </div>

              <div className="p-6 sm:p-8 bg-background-secondary border border-border">
                <h3 className="font-display text-xl uppercase tracking-tight text-accent mb-3">
                  The APEX Diagnostic & Coaching Protocol
                </h3>
                <p className="text-foreground leading-relaxed">
                  {story.coachingApproach}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Progress Timeline */}
      <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
        <Container size="wide">
          <SectionHeading
            tag="Chronological Road"
            title="THE THREE-PHASE ADAPTATION ROADMAP."
            subtitle="Explore how the training framework progressed from structural foundation to athletic peak."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {story.timeline.map((phase, i) => (
              <div
                key={i}
                className="bg-background border border-border p-8 flex flex-col justify-between hover:border-accent transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-border/40 mb-4">
                    <span className="font-mono text-xs text-accent uppercase tracking-widest">
                      {phase.duration}
                    </span>
                    <span className="font-mono text-xs text-foreground-muted">
                      Phase 0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl uppercase tracking-tight text-foreground mb-3">
                    {phase.phase}
                  </h3>
                  <div className="space-y-3 text-xs sm:text-sm text-foreground-secondary leading-relaxed">
                    <div>
                      <strong className="text-foreground font-mono uppercase text-[11px] block">
                        Focus Area:
                      </strong>
                      <p>{phase.focus}</p>
                    </div>
                    <div className="pt-2">
                      <strong className="text-accent font-mono uppercase text-[11px] block">
                        Key Milestones:
                      </strong>
                      <p className="text-foreground">{phase.milestones}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Before-and-After Visual Comparison Area */}
      <section className="py-20 sm:py-28 border-b border-border">
        <Container size="wide">
          <SectionHeading
            tag="Biometric Comparison"
            title="BEFORE & AFTER VISUAL INSPECTION."
            subtitle="Comparing initial structural posture against adapted athletic capability."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
            {/* Before Card */}
            <div className="bg-background-secondary border border-border overflow-hidden">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={story.imageBefore}
                  alt={`${story.memberName} baseline posture`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover filter grayscale contrast-110"
                />
                <div className="absolute top-4 left-4 bg-background/90 px-3 py-1 text-xs font-mono uppercase tracking-widest text-foreground-muted border border-border">
                  Baseline — Week 01
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-display text-lg uppercase text-foreground">
                  Initial Movement Baseline
                </h4>
                <p className="text-xs text-foreground-secondary mt-1">
                  Chronic sedentary posture, limited joint mobility, and lack of lifting periodization.
                </p>
              </div>
            </div>

            {/* After Card */}
            <div className="bg-background-secondary border border-accent/60 overflow-hidden shadow-xl">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={story.imageAfter}
                  alt={`${story.memberName} transformed capability`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-accent px-3 py-1 text-xs font-mono uppercase tracking-widest text-background font-bold">
                  Adapted — {story.timelineDuration}
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-display text-lg uppercase text-accent">
                  Athletic Output Established
                </h4>
                <p className="text-xs text-foreground-secondary mt-1">
                  Restored posterior chain, verified kinetic velocity, and unshakeable daily confidence.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Member Reflection */}
      <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
        <Container size="default">
          <div className="p-8 sm:p-12 bg-background border border-border text-center max-w-3xl mx-auto relative">
            <Quote className="w-10 h-10 text-accent/30 mx-auto mb-4" />
            <p className="font-display text-xl sm:text-2xl uppercase tracking-tight text-foreground leading-snug">
              &ldquo;{story.reflection}&rdquo;
            </p>
            <div className="mt-6 pt-4 border-t border-border/50">
              <span className="font-display text-base uppercase text-accent block">
                {story.memberName}
              </span>
              <span className="text-xs font-mono text-foreground-muted">
                {story.profession} • APEX Club Member
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Related Program & 10. Related Trainer */}
      <section className="py-20 sm:py-28 border-b border-border">
        <Container size="wide">
          <SectionHeading
            tag="The Blueprint Behind The Result"
            title="THE COACH & DISCIPLINE."
            subtitle="Explore the dedicated mentor and structured curriculum that guided this member trajectory."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {/* Related Coach */}
            {relatedTrainer && (
              <div className="bg-background-secondary border border-border p-6 flex items-center space-x-6">
                <div className="relative w-20 h-24 overflow-hidden shrink-0 border border-border">
                  <Image
                    src={relatedTrainer.image}
                    alt={relatedTrainer.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-xs font-mono text-accent uppercase tracking-widest block">
                    Lead Coach
                  </span>
                  <h4 className="font-display text-xl uppercase tracking-tight text-foreground mt-0.5">
                    {relatedTrainer.name}
                  </h4>
                  <p className="text-xs text-foreground-secondary line-clamp-1 mt-1">
                    {relatedTrainer.specialization}
                  </p>
                  <Link
                    href={`/trainers/${relatedTrainer.slug}`}
                    className="text-xs font-mono uppercase text-accent hover:underline inline-flex items-center mt-3"
                  >
                    <span>View Coach Profile</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              </div>
            )}

            {/* Related Program */}
            {relatedProgram && (
              <div className="bg-background-secondary border border-border p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-accent uppercase tracking-widest block">
                    Curriculum Used
                  </span>
                  <h4 className="font-display text-xl uppercase tracking-tight text-foreground mt-0.5">
                    {relatedProgram.name}
                  </h4>
                  <p className="text-xs text-foreground-secondary line-clamp-2 mt-1">
                    {relatedProgram.shortDescription}
                  </p>
                </div>
                <Link
                  href={`/programs#${relatedProgram.slug}`}
                  className="text-xs font-mono uppercase text-accent hover:underline inline-flex items-center mt-3"
                >
                  <span>Explore Program Details</span>
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Link>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 11. Free Trial CTA */}
      <section className="py-20 sm:py-28 bg-background text-center">
        <Container size="default">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-foreground">
              START YOUR OWN APEX TRAJECTORY.
            </h2>
            <p className="text-sm sm:text-base text-foreground-secondary">
              Book a complimentary 60-minute movement diagnostic to discover what your body is capable of.
            </p>
            <div className="pt-4">
              <Button href="/contact" variant="primary" size="lg">
                Schedule Diagnostic Audit
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
