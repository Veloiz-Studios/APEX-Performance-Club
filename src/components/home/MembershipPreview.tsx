"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { membershipTiers } from "@/data/membership";

export function MembershipPreview() {
  return (
    <section className="py-24 sm:py-32 bg-background border-t border-border">
      <Container size="wide">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeading
            tag="Capped Access"
            title="EXCLUSIVE MEMBERSHIP TIERS. ENGINEERED AUTONOMY."
            subtitle="To guarantee zero overcrowding and immediate platform availability, APEX strictly limits active memberships across three tiers."
            className="mb-0"
          />
          <Button href="/membership" variant="outline" size="md" className="self-start md:self-end shrink-0 group">
            <span>Compare Full Tiers & FAQs</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* 3 Tiers Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {membershipTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative bg-background-secondary border flex flex-col justify-between p-8 transition-all duration-300 ${
                tier.isPopular
                  ? "border-accent shadow-[0_0_40px_rgba(185,255,69,0.1)] lg:-translate-y-2 bg-gradient-to-b from-background-secondary to-background-elevated"
                  : "border-border hover:border-accent/40"
              }`}
            >
              {tier.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-background px-3.5 py-1 text-xs font-display uppercase tracking-widest font-black shadow-md">
                  Most Preferred
                </div>
              )}

              <div>
                {/* Header info */}
                <div className="pb-6 border-b border-border/60">
                  <span className="font-mono text-xs uppercase tracking-widest text-accent block">
                    {tier.accessHours}
                  </span>
                  <h3 className="font-display text-3xl uppercase tracking-tight text-foreground mt-1">
                    {tier.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground-secondary mt-3 leading-relaxed">
                    {tier.tagline}
                  </p>
                  <div className="mt-6 pt-4 border-t border-border/40">
                    <span className="text-2xl font-display text-foreground block">
                      {tier.priceNote}
                    </span>
                    <span className="text-[11px] font-mono text-foreground-muted block mt-0.5">
                      Private Consultation & Movement Audit Required
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <div className="py-6 space-y-3.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-foreground-muted block">
                    What&apos;s Included:
                  </span>
                  {tier.features.slice(0, 4).map((feature, i) => (
                    <div key={i} className="flex items-start space-x-3 text-xs sm:text-sm text-foreground-secondary">
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-border/60">
                <Button
                  href="/membership"
                  variant={tier.isPopular ? "primary" : "secondary"}
                  size="md"
                  className="w-full"
                >
                  {tier.isPopular ? "Explore Performance Tier" : "View Tier Details"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
