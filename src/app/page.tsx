import React from "react";
import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { TrainersPreview } from "@/components/home/TrainersPreview";
import { TransformationsPreview } from "@/components/home/TransformationsPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { MembershipPreview } from "@/components/home/MembershipPreview";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero */}
      <Hero />

      {/* Section 2: About APEX */}
      <AboutPreview />

      {/* Section 3: Training Programs */}
      <ProgramsPreview />

      {/* Section 4: The APEX Experience */}
      <ExperiencePreview />

      {/* Section 5: Meet the Trainers */}
      <TrainersPreview />

      {/* Section 6: Transformations */}
      <TransformationsPreview />

      {/* Section 7: Member Reviews */}
      <Testimonials />

      {/* Section 8: Membership Preview */}
      <MembershipPreview />

      {/* Section 9: Final CTA */}
      <FinalCTA />
    </>
  );
}
