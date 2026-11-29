"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Background Photography with Depth Gradients */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-gym.webp"
          alt="APEX Performance Club Interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.45] contrast-[1.1] scale-105 animate-pulse-slow"
        />
        {/* Radial Dark Vignette and Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-background/40 to-background" />
      </div>

      {/* Hero Content */}
      <Container size="wide" className="relative z-10 py-20 lg:py-28 text-center sm:text-left">
        <div className="max-w-4xl">
          {/* Subtle Accent Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-background-elevated/80 border border-border px-3.5 py-1.5 mb-6 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
            <span className="text-xs uppercase font-mono tracking-widest text-foreground-secondary">
              Private Performance Sanctuary
            </span>
            <span className="text-border">|</span>
            <span className="text-xs font-mono text-accent uppercase tracking-wider">
              Metropolis
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase text-foreground leading-[0.98] drop-shadow-2xl font-black"
          >
            BUILT FOR MORE.<br />
            <span className="text-stroke hover:text-accent transition-colors duration-300">
              MADE FOR THE
            </span>{" "}
            <span className="text-accent underline decoration-accent/30 underline-offset-8">
              NEXT LEVEL.
            </span>
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 text-base sm:text-xl md:text-2xl text-foreground-secondary font-light max-w-2xl leading-relaxed"
          >
            Train with purpose. Build strength. Discover what you&apos;re capable of.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-5"
          >
            <Button
              href="/experience"
              variant="primary"
              size="xl"
              className="group shadow-2xl"
            >
              <span>Explore the Gym</span>
              <Compass className="w-5 h-5 ml-2 transition-transform group-hover:rotate-45" />
            </Button>

            <Button
              href="/contact"
              variant="outline"
              size="xl"
              className="group"
            >
              <span>Book a Free Session</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          {/* Trust Metrics / Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-14 pt-8 border-t border-border/50 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-xl text-left"
          >
            <div>
              <div className="font-display text-2xl sm:text-3xl text-foreground uppercase tracking-tight">
                Capped
              </div>
              <div className="text-xs text-foreground-muted font-mono uppercase tracking-wider mt-1">
                Member Capacity
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl text-accent uppercase tracking-tight">
                1:1 Biometrics
              </div>
              <div className="text-xs text-foreground-muted font-mono uppercase tracking-wider mt-1">
                Screening Audit
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="font-display text-2xl sm:text-3xl text-foreground uppercase tracking-tight">
                24/7 Vault
              </div>
              <div className="text-xs text-foreground-muted font-mono uppercase tracking-wider mt-1">
                Biometric Entry
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
