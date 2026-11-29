"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="relative py-28 sm:py-36 bg-background overflow-hidden border-t border-border">
      {/* Background Graphic & Subtle Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-gym.webp"
          alt="APEX Gym Training Atmosphere"
          fill
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.25] contrast-[1.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />
      </div>

      <Container size="default" className="relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="font-mono text-xs text-accent uppercase tracking-widest bg-accent/10 border border-accent/20 px-3.5 py-1.5 inline-block">
            Take The Step
          </span>

          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
            YOUR NEXT LEVEL <br />
            <span className="text-accent underline decoration-accent/30 underline-offset-8">
              STARTS HERE.
            </span>
          </h2>

          <p className="text-base sm:text-xl text-foreground-secondary font-light max-w-xl mx-auto leading-relaxed pt-2">
            Take the first step towards a stronger, more capable you. Schedule a complimentary movement audit with an APEX Senior Coach.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-5">
            <Button
              href="/contact"
              variant="primary"
              size="xl"
              className="w-full sm:w-auto shadow-2xl group"
            >
              <span>BOOK YOUR FREE SESSION</span>
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              href="/experience"
              variant="outline"
              size="xl"
              className="w-full sm:w-auto"
            >
              Explore the Gym First
            </Button>
          </div>

          <div className="pt-8 flex items-center justify-center space-x-6 text-xs font-mono text-foreground-muted">
            <span className="flex items-center">
              <ShieldCheck className="w-4 h-4 mr-1.5 text-accent" />
              Zero Obligation Audit
            </span>
            <span>•</span>
            <span>60-Minute Biometric Diagnostic</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
