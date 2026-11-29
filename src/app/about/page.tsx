import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight, ShieldCheck, Target, Sparkles, Dumbbell, Activity, Users, Flame } from "lucide-react";

export const metadata: Metadata = {
  title: "About Our Philosophy & Story",
  description:
    "Discover the philosophy, training standards, and architectural design behind APEX Performance Club.",
};

export default function AboutPage() {
  const standards = [
    {
      num: "01",
      title: "Biomechanical Screening First",
      desc: "No athlete touches a barbell until joint capacity, movement asymmetries, and thoracic mobility are audited and documented.",
    },
    {
      num: "02",
      title: "Calibrated Competition Equipment",
      desc: "Every barbell, calibrated plate, and platform meets Olympic and powerlifting competition specifications.",
    },
    {
      num: "03",
      title: "Restricted Sanctuary Atmosphere",
      desc: "We cap active memberships to guarantee uninterrupted focus, immediate platform access, and zero commercial distractions.",
    },
    {
      num: "04",
      title: "Data-Led Periodization",
      desc: "Training loads are programmed in structured mesocycles with velocity tracking to stimulate neurological adaptation.",
    },
  ];

  const facilities = [
    {
      title: "The Barbell Sanctuary",
      desc: "Competition racks, custom Eleiko bars, and solid oak platforms with sound-dampening acoustic engineering.",
      image: "/images/about/facility-strength.webp",
    },
    {
      title: "Functional Athletic Turf",
      desc: "High-traction sprint lane with heavy dog sleds, kettlebell racks, gymnastics rings, and SkiErgs.",
      image: "/images/about/facility-turf.webp",
    },
    {
      title: "Deep Regeneration Suite",
      desc: "Full-spectrum infrared saunas, commercial 4°C ice plunges, and Normatec compression technology.",
      image: "/images/about/facility-recovery.webp",
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* 1. Hero Introduction */}
      <section className="relative py-24 sm:py-32 border-b border-border overflow-hidden bg-background-secondary">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/about/about-story.webp"
            alt="APEX Performance Club Architecture"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center filter grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-background-secondary/80 to-transparent" />
        </div>

        <Container size="wide" className="relative z-10">
          <div className="max-w-3xl">
            <Badge variant="accent" className="mb-4">
              Brand Philosophy & Ethos
            </Badge>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
              WE DO NOT BUILD BODIES FOR SHOW.<br />
              <span className="text-accent underline decoration-accent/30 underline-offset-8">
                WE BUILD HUMAN CAPABILITY.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-foreground-secondary leading-relaxed font-light">
              APEX Performance Club was established to bridge the divide between elite athletic sports science and luxury private training. Here is our story, our standards, and our commitment to the next level.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Our Story & 3. Our Philosophy */}
      <section className="py-24 sm:py-32 border-b border-border">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Story Text */}
            <div className="lg:col-span-7 space-y-6">
              <Badge variant="default">Our Origins</Badge>
              <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-foreground leading-[1.08]">
                BORN OUT OF FRUSTRATION WITH MODERN COMMERCIAL FITNESS.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-foreground-secondary leading-relaxed">
                <p>
                  Most fitness facilities are designed for maximum foot traffic, crowded group novelty, and selfie culture. Coaches are burdened with sales quotas rather than movement audits, and members rotate through machines without a clear periodization roadmap.
                </p>
                <p>
                  APEX was founded on a different principle: <strong>training is serious work.</strong> We designed an environment where athletes, entrepreneurs, and high-performing individuals can train with absolute focus. Every plate is calibrated; every coach is a certified specialist; every workout serves a physiological objective.
                </p>
              </div>

              {/* Philosophy Quote */}
              <div className="p-6 sm:p-8 bg-background-secondary border-l-2 border-accent border-y border-r border-border my-6">
                <p className="font-display text-xl sm:text-2xl uppercase tracking-tight text-foreground">
                  &ldquo;Discipline is the bridge between human intention and athletic reality.&rdquo;
                </p>
                <span className="text-xs font-mono text-accent uppercase tracking-widest mt-2 block">
                  — The APEX Founding Principle
                </span>
              </div>
            </div>

            {/* Visual Mosaic */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] w-full border border-border shadow-2xl overflow-hidden">
                <Image
                  src="/images/about/about-story.webp"
                  alt="Lifting focus at APEX"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-display text-xl uppercase text-foreground">
                    Private Barbell Architecture
                  </span>
                  <p className="text-xs text-foreground-muted mt-1">
                    Zero crowds. Dedicated platform slots reserved in advance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. The APEX Approach & 5. Training Standards */}
      <section className="py-24 sm:py-32 bg-background-secondary border-b border-border">
        <Container size="wide">
          <SectionHeading
            tag="Methodology"
            title="THE FOUR PILLARS OF OUR TRAINING STANDARD."
            subtitle="We adhere to non-negotiable physiological standards to ensure every session advances your strength, structural longevity, and mental discipline."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {standards.map((std) => (
              <div
                key={std.num}
                className="bg-background border border-border p-8 flex flex-col justify-between hover:border-accent/60 transition-colors duration-200"
              >
                <div>
                  <span className="font-mono text-3xl font-black text-accent block mb-6">
                    {std.num}
                  </span>
                  <h3 className="font-display text-xl uppercase tracking-tight text-foreground mb-3">
                    {std.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed">
                    {std.desc}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-border/40 text-[10px] font-mono text-foreground-muted uppercase tracking-widest">
                  Verified Protocol
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Facilities Showcase */}
      <section className="py-24 sm:py-32 border-b border-border">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeading
              tag="Architectural Design"
              title="A PURPOSE-BUILT PERFORMANCE ENVIRONMENT."
              subtitle="Every square foot of APEX was acoustic-engineered, climate-regulated, and equipped with custom steel to optimize focus."
              className="mb-0"
            />
            <Button href="/experience" variant="primary" size="md" className="shrink-0 group">
              <span>View Interactive Tour</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facilities.map((fac, i) => (
              <div
                key={i}
                className="bg-background-secondary border border-border overflow-hidden group flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={fac.image}
                    alt={fac.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent" />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                      {fac.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-foreground-secondary leading-relaxed">
                      {fac.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/40 text-xs font-mono text-accent uppercase tracking-widest">
                    Zone 0{i + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Community & Culture */}
      <section className="py-24 sm:py-32 bg-background-secondary border-b border-border">
        <Container size="default">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <Badge variant="accent">Quiet Community</Badge>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-foreground">
              A CULTURE OF MUTUAL RESPECT & SERIOUS INTENT.
            </h2>
            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed font-light">
              We do not boast loud music, neon lighting, or crowded social influencer gatherings. Our community consists of founders, surgeons, competitors, and executives who step into APEX with one mindset: to train cleanly, respect each other&apos;s space, and push their limits.
            </p>
          </div>
        </Container>
      </section>

      {/* 8. Final CTA */}
      <section className="py-24 sm:py-32 bg-background text-center">
        <Container size="default">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-foreground">
              READY TO EXPERIENCE THE APEX STANDARD?
            </h2>
            <p className="text-sm sm:text-base text-foreground-secondary">
              Book a private tour and movement audit to explore membership availability.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Button href="/contact" variant="primary" size="lg">
                Book a Free Session
              </Button>
              <Button href="/experience" variant="outline" size="lg">
                Virtual Gym Tour
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
