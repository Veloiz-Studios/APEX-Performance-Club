import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FAQ } from "@/components/shared/FAQ";
import { membershipTiers, membershipFAQs } from "@/data/membership";
import { Check, ShieldCheck, ArrowRight, Sparkles, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Capped Memberships & Privileges",
  description:
    "Explore private membership tiers at APEX Performance Club: Essential, Performance, and Elite Black Tier.",
};

export default function MembershipPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-background-secondary border-b border-border">
        <Container size="wide">
          <div className="max-w-3xl">
            <Badge variant="accent" className="mb-4">
              Restricted Capped Access
            </Badge>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground leading-[1.02] font-black">
              ELEVATED PRIVILEGE.<br />
              <span className="text-accent underline decoration-accent/30 underline-offset-8">
                UNCOMPROMISED FOCUS.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-foreground-secondary leading-relaxed font-light">
              To preserve immediate platform availability, zero wait times, and total immersion, APEX caps total membership at strict capacity. Choose the tier that matches your training ambitions.
            </p>
          </div>
        </Container>
      </section>

      {/* 3 Tier Cards */}
      <section className="py-24 sm:py-32">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {membershipTiers.map((tier) => (
              <div
                key={tier.id}
                className={`relative bg-background-secondary border flex flex-col justify-between p-8 sm:p-10 transition-all duration-300 ${
                  tier.isPopular
                    ? "border-accent shadow-[0_0_50px_rgba(185,255,69,0.12)] lg:-translate-y-3 bg-gradient-to-b from-background-secondary via-background-elevated to-background-secondary"
                    : "border-border hover:border-accent/40"
                }`}
              >
                {tier.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-background px-4 py-1 text-xs font-display uppercase tracking-widest font-black shadow-lg">
                    Recommended Tier
                  </div>
                )}

                <div>
                  {/* Tier Title & Price */}
                  <div className="pb-8 border-b border-border/60">
                    <span className="text-xs font-mono uppercase tracking-widest text-accent block">
                      {tier.accessHours}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-foreground mt-2">
                      {tier.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-foreground-secondary mt-3 leading-relaxed font-light">
                      {tier.description}
                    </p>

                    <div className="mt-8 pt-6 border-t border-border/40">
                      <span className="text-3xl font-display text-foreground block font-bold">
                        {tier.priceNote}
                      </span>
                      <span className="text-xs font-mono text-foreground-muted block mt-1">
                        Private movement diagnostic required prior to invitation
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="py-8 space-y-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-foreground-muted block font-semibold">
                      Core Privileges:
                    </span>
                    {tier.features.map((feat, i) => (
                      <div key={i} className="flex items-start space-x-3 text-xs sm:text-sm text-foreground-secondary">
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Exclusive Perks */}
                  <div className="pb-8 pt-2 border-t border-border/40 space-y-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-accent block font-semibold">
                      Exclusive Tier Perks:
                    </span>
                    {tier.exclusivePerks.map((perk, i) => (
                      <div key={i} className="flex items-start space-x-3 text-xs text-foreground-secondary">
                        <Sparkles className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-8 border-t border-border/60">
                  <Button
                    href={`/contact?tier=${tier.id}`}
                    variant={tier.isPopular ? "primary" : "secondary"}
                    size="lg"
                    className="w-full group"
                  >
                    <span>Apply for {tier.name}</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Comparison Feature Matrix */}
      <section className="py-20 sm:py-28 bg-background-secondary border-t border-border">
        <Container size="wide">
          <SectionHeading
            tag="Side-by-Side"
            title="TIER PRIVILEGE BREAKDOWN."
            subtitle="Review coaching integration, recovery access, and facility permissions across our three membership options."
          />

          <div className="overflow-x-auto border border-border bg-background">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-background-elevated">
                  <th className="p-4 sm:p-5 font-display uppercase tracking-wider text-foreground">
                    Privilege
                  </th>
                  <th className="p-4 sm:p-5 font-display uppercase tracking-wider text-foreground">
                    Essential
                  </th>
                  <th className="p-4 sm:p-5 font-display uppercase tracking-wider text-accent">
                    Performance
                  </th>
                  <th className="p-4 sm:p-5 font-display uppercase tracking-wider text-foreground">
                    Elite Black Tier
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50 text-foreground-secondary">
                <tr>
                  <td className="p-4 sm:p-5 font-medium text-foreground">Facility Entry</td>
                  <td className="p-4 sm:p-5">Standard Club Hours</td>
                  <td className="p-4 sm:p-5 text-accent">24/7 Biometric Keycard</td>
                  <td className="p-4 sm:p-5">24/7 Keycard + Private Suite</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-medium text-foreground">Coaching Cadence</td>
                  <td className="p-4 sm:p-5">Quarterly Audit</td>
                  <td className="p-4 sm:p-5 text-accent">4 Sessions / Month Included</td>
                  <td className="p-4 sm:p-5">Unlimited Bespoke 1-on-1</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-medium text-foreground">Contrast Recovery</td>
                  <td className="p-4 sm:p-5">Weekend Saunas</td>
                  <td className="p-4 sm:p-5 text-accent">Unlimited Daily Sauna & Plunge</td>
                  <td className="p-4 sm:p-5">Private Suite Reservations</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-medium text-foreground">Locker Amenities</td>
                  <td className="p-4 sm:p-5">Day Lockers & Towel Service</td>
                  <td className="p-4 sm:p-5 text-accent">Assigned Locker & Laundry</td>
                  <td className="p-4 sm:p-5">Executive Locker & Valet</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-medium text-foreground">Commercial Price</td>
                  <td className="p-4 sm:p-5">Enquire for Pricing</td>
                  <td className="p-4 sm:p-5 text-accent font-semibold">Enquire for Pricing</td>
                  <td className="p-4 sm:p-5">Enquire for Pricing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-24 sm:py-32 border-t border-border">
        <Container size="default">
          <SectionHeading
            tag="Inquiries"
            title="FREQUENTLY ASKED QUESTIONS."
            subtitle="Details regarding our vetting process, membership terms, and club policies."
            align="center"
          />

          <FAQ items={membershipFAQs} className="mt-12" />

          <div className="mt-16 text-center">
            <p className="text-sm text-foreground-secondary mb-4">
              Have a tailored inquiry regarding executive corporate accounts or visiting athlete access?
            </p>
            <Button href="/contact" variant="outline" size="md">
              Speak with Club Concierge
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
