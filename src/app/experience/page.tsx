import React from "react";
import type { Metadata } from "next";
import { CinematicGymExperience } from "@/components/experience/CinematicGymExperience";

export const metadata: Metadata = {
  title: "Cinematic Gym Experience | APEX Performance Club",
  description:
    "A full-screen cinematic gym walkthrough controlled entirely by scrolling.",
};

export default function ExperiencePage() {
  return (
    <div className="relative bg-background w-full -mt-20 sm:-mt-24">
      <CinematicGymExperience />
    </div>
  );
}
