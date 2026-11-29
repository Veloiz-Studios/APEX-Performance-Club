import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { trainers } from "@/data/trainers";
import { programs } from "@/data/programs";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Calendar,
  Compass,
  Quote,
  ShieldAlert,
} from "lucide-react";

interface TrainerPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return trainers.map((t) => ({
    slug: t.slug,
  }));
}

export function generateMetadata({ params }: TrainerPageProps): Metadata {
  const trainer = trainers.find((t) => t.slug === params.slug);
  if (!trainer) return { title: "Trainer Not Found" };

  return {
    title: `${trainer.name} | ${trainer.specialization}`,
    description: trainer.shortIntro,
  };
}

export default function TrainerDetailPage({ params }: TrainerPageProps) {
  const trainer = trainers.find((t) => t.slug === params.slug);
  if (!trainer) notFound();

  // Find related programs
  const relatedPrograms = programs.filter((p) =>
    trainer.relatedProgramSlugs.includes(p.slug)
  );

  // Other trainers
  const otherTrainers = trainers.filter((t) => t.slug !== trainer.slug);

  return (
    <div className="bg-background min-h-screen">
      {/* 1. Full-Width Trainer Hero */}
      <section className="relative py-24 sm:py-32 bg-background-secondary border-b border-border overflow-hidden">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-2">
                <Link
                  href="/trainers"
                  className="text-xs font-mono text-accent uppercase tracking-widest hover:underline"
                >
                  ← All Directors
                </Link>
                <span className="text-border">/</span>
                <span className="text-xs font-mono text-foreground-muted uppercase">
                  {trainer.specialization}
                </span>
              </div>

              <Badge variant="accent">{trainer.role}</Badge>

              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
                {trainer.name}
              </h1>

              <p className="text-base sm:text-xl text-foreground-secondary leading-relaxed font-light">
                {trainer.shortIntro}
              </p>

              {/* Quote Banner */}
              <div className="p-6 bg-background border-l-2 border-accent border-y border-r border-border my-6">
                <p className="font-display text-lg sm:text-xl uppercase tracking-tight text-foreground italic">
                  &ldquo;{trainer.quote}&rdquo;
                </p>
                <span className="text-xs font-mono text-accent uppercase tracking-widest mt-2 block">
                  — Director Philosophy
                </span>
              </div>

              <div className="pt-2">
                <Button
                  href={`/contact?trainer=${trainer.slug}`}
                  variant="primary"
                  size="lg"
                  className="group"
                >
                  <span>Book Private Session with {trainer.name.split(" ")[0]}</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>

            {/* Right Editorial Portrait */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] w-full border border-border shadow-2xl overflow-hidden bg-background-elevated">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top filter grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent opacity-80" />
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
              All biographies, credentials, and achievements below are fictional concept representations for portfolio demonstration.
            </span>
          </p>
        </Container>
      </div>

      {/* 4. Biography & 5. Training Philosophy */}
      <section className="py-20 sm:py-28 border-b border-border">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <Badge variant="default" className="mb-3">
                Background & Approach
              </Badge>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-foreground">
                BIOGRAPHY & COACHING PERSPECTIVE
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6 text-sm sm:text-base text-foreground-secondary leading-relaxed font-light">
              <p>{trainer.bio}</p>
              <div className="p-6 bg-background-secondary border border-border">
                <h4 className="font-display text-sm uppercase tracking-wider text-accent mb-2">
                  Training Philosophy:
                </h4>
                <p className="text-foreground text-sm sm:text-base leading-relaxed">
                  {trainer.philosophy}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Areas of Expertise, 7. Sample Qualifications, 8. Achievements */}
      <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
        <Container size="wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Expertise */}
            <div className="bg-background border border-border p-8 space-y-4">
              <h3 className="font-display text-xl uppercase tracking-tight text-foreground flex items-center">
                <Compass className="w-5 h-5 text-accent mr-2" />
                Areas of Expertise
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-foreground-secondary">
                {trainer.areasOfExpertise.map((item, i) => (
                  <li key={i} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sample Qualifications */}
            <div className="bg-background border border-border p-8 space-y-4">
              <h3 className="font-display text-xl uppercase tracking-tight text-foreground flex items-center">
                <Award className="w-5 h-5 text-accent mr-2" />
                Sample Qualifications
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-foreground-secondary font-mono">
                {trainer.qualifications.map((q, i) => (
                  <li key={i} className="flex items-start space-x-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Achievements */}
            <div className="bg-background border border-border p-8 space-y-4">
              <h3 className="font-display text-xl uppercase tracking-tight text-foreground flex items-center">
                <Award className="w-5 h-5 text-accent mr-2" />
                Career Milestones
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-foreground-secondary">
                {trainer.achievements.map((ach, i) => (
                  <li key={i} className="flex items-start space-x-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Training Methodology */}
      <section className="py-20 sm:py-28 border-b border-border">
        <Container size="default">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <Badge variant="accent">Diagnostic Process</Badge>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-foreground">
              TRAINING METHODOLOGY
            </h2>
            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
              {trainer.methodology}
            </p>
          </div>
        </Container>
      </section>

      {/* 10. Related Programs */}
      {relatedPrograms.length > 0 && (
        <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
          <Container size="wide">
            <SectionHeading
              tag="Director's Programs"
              title={`PROGRAMS DIRECTED BY ${trainer.name.toUpperCase()}.`}
              subtitle="Explore the structured training curricula architected under this coach's guidance."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPrograms.map((p) => (
                <div
                  key={p.slug}
                  className="bg-background border border-border p-8 flex flex-col justify-between hover:border-accent transition-colors"
                >
                  <div>
                    <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-1">
                      {p.intensity} Intensity
                    </span>
                    <h3 className="font-display text-2xl uppercase tracking-tight text-foreground">
                      {p.name}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm text-foreground-secondary leading-relaxed">
                      {p.shortDescription}
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-border/50 flex items-center justify-between">
                    <span className="text-xs font-mono text-foreground-muted">
                      {p.frequency}
                    </span>
                    <Link
                      href={`/programs#${p.slug}`}
                      className="text-xs uppercase font-mono tracking-wider text-accent hover:underline flex items-center"
                    >
                      <span>Explore Curriculum</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 11. Other Trainers */}
      <section className="py-20 sm:py-28 border-b border-border">
        <Container size="wide">
          <SectionHeading
            tag="Meet The Team"
            title="EXPLORE OTHER DIRECTORS."
            subtitle="Meet our colleagues leading functional agility and joint longevity."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {otherTrainers.map((t) => (
              <Link
                key={t.slug}
                href={`/trainers/${t.slug}`}
                className="group bg-background-secondary border border-border p-6 flex items-center space-x-6 hover:border-accent transition-all duration-300"
              >
                <div className="relative w-20 h-24 overflow-hidden shrink-0 border border-border">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes="80px"
                    className="object-cover filter grayscale group-hover:grayscale-0 transition-all"
                  />
                </div>
                <div>
                  <span className="text-xs font-mono text-accent uppercase tracking-widest block">
                    {t.specialization}
                  </span>
                  <h4 className="font-display text-xl uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-xs text-foreground-secondary line-clamp-2 mt-1">
                    {t.shortIntro}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 12. Book a Session CTA */}
      <section className="py-20 sm:py-28 bg-background text-center">
        <Container size="default">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-foreground">
              TRAIN DIRECTLY WITH {trainer.name.toUpperCase()}.
            </h2>
            <p className="text-sm sm:text-base text-foreground-secondary">
              Book a movement audit to discuss tailored coaching integration under {trainer.name}.
            </p>
            <div className="pt-4">
              <Button
                href={`/contact?trainer=${trainer.slug}`}
                variant="primary"
                size="lg"
              >
                Schedule Diagnostic Audit
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
