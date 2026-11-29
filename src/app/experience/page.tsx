import React from "react";
import type { Metadata } from "next";
import { CinematicExperience } from "@/components/experience/CinematicExperience";

export const metadata: Metadata = {
  title: "Cinematic Gym Experience | Virtual Tour",
  description:
    "Immerse yourself in a 7-scene interactive scroll-controlled journey through APEX Performance Club: the entrance, barbell vault, functional turf, and recovery suite.",
};

export default function ExperiencePage() {
  return (
    <div className="relative bg-background">
      <CinematicExperience />
    </div>
  );
}
