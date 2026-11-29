export interface TimelinePhase {
  phase: string;
  duration: string;
  focus: string;
  milestones: string;
}

export interface TransformationStory {
  slug: string;
  memberName: string;
  age: number;
  profession: string;
  startingGoal: string;
  timelineDuration: string;
  shortIntro: string;
  storyHeroImage: string;
  imageBefore: string;
  imageAfter: string;
  stats: {
    label: string;
    value: string;
  }[];
  journey: string;
  coachingApproach: string;
  timeline: TimelinePhase[];
  reflection: string;
  relatedProgramSlug: string;
  relatedTrainerSlug: string;
}

export const transformations: TransformationStory[] = [
  {
    slug: "marcus-vance",
    memberName: "Marcus Vance",
    age: 38,
    profession: "Managing Director, Private Equity",
    startingGoal: "Overcoming severe postural stiffness and rebuilding foundational strength after 8 sedentary corporate years.",
    timelineDuration: "6 Months",
    shortIntro:
      "A structured return to physical mastery: shifting from chronic 70-hour desk fatigue to consistent deadlift PRs and daily athletic energy.",
    storyHeroImage: "/images/transformations/marcus-hero.webp",
    imageBefore: "/images/transformations/marcus-before.webp",
    imageAfter: "/images/transformations/marcus-after.webp",
    stats: [
      { label: "Sample Timeline", value: "24 Weeks" },
      { label: "Training Consistency", value: "96% Target" },
      { label: "Deadlift Mastery", value: "Compound Form" },
      { label: "Resting Heart Rate", value: "-14 BPM Concept" },
    ],
    journey:
      "Years of relentless corporate deal-making had taken a severe toll on Marcus's physical capability. Long flights, high-stress boardroom meetings, and 12-hour desk marathons had left him with chronic lower back tightness and stagnant energy levels. Marcus didn't want a generic gym routine; he needed an uncompromising, executive-grade physical reset that fit into a relentless business schedule.",
    coachingApproach:
      "Under Jordan Hale's guidance, the initial focus was on posterior chain reactivation and spinal decompression. Jordan introduced a 3-day weekly barbell periodization framework, beginning with strict hip hinge mechanics and goblet squats before graduating to conventional deadlifts and overhead presses. Sessions were programmed at 06:00 AM sharp to eliminate calendar conflicts.",
    timeline: [
      {
        phase: "Phase 1: Structural Reset",
        duration: "Weeks 1–6",
        focus: "Diaphragmatic breathing, hip mobility restoration, and foundational dumbbell stability patterns.",
        milestones: "Eliminated daily lower back tightness; achieved full unassisted deep squat depth.",
      },
      {
        phase: "Phase 2: Progressive Loading",
        duration: "Weeks 7–16",
        focus: "Systematic introduction of barbell deadlifts, pull-up progressions, and targeted posterior chain density.",
        milestones: "Demonstrated immaculate deadlift technique; doubled sustained pulling volume without fatigue.",
      },
      {
        phase: "Phase 3: Athletic Peak",
        duration: "Weeks 17–24",
        focus: "High-density supersets, sled drags, and explosive barbell power output.",
        milestones: "Rebuilt posture, transformed daily work stamina, and restored lifelong athletic confidence.",
      },
    ],
    reflection:
      "APEX gave me back my physical autonomy. Training here isn't an hour I sacrifice out of my workday—it is the single highest-return investment that powers everything else I do in business and life.",
    relatedProgramSlug: "strength-conditioning",
    relatedTrainerSlug: "jordan-hale",
  },
  {
    slug: "elena-rostova",
    memberName: "Elena Rostova",
    age: 32,
    profession: "Biotech Venture Founder",
    startingGoal: "Transitioning from monotonous cardio routines to explosive multi-planar functional capability and mental grit.",
    timelineDuration: "16 Weeks",
    shortIntro:
      "From endless elliptical sessions to dominant kettlebell snatching, gymnastic ring stability, and high-altitude mountain endurance.",
    storyHeroImage: "/images/transformations/elena-hero.webp",
    imageBefore: "/images/transformations/elena-before.webp",
    imageAfter: "/images/transformations/elena-after.webp",
    stats: [
      { label: "Sample Timeline", value: "16 Weeks" },
      { label: "Weekly Sessions", value: "4x Functional" },
      { label: "Pull-Up Progress", value: "0 to 8 Strict" },
      { label: "VO2 Max Gain", value: "+18% Target" },
    ],
    journey:
      "Elena was trapped in the cardio plateau—running 40 kilometers a week while feeling physically brittle, perpetually fatigued, and prone to shin splints. She craved athletic competence: the ability to sprint, climb, lift heavy objects effortlessly, and tackle rugged alpine terrain without burning out.",
    coachingApproach:
      "Maya Brooks overhauled Elena’s entire concept of fitness. Cardio machines were swapped for dynamic sled pushes, kettlebell complexes, gymnastic pull-ups, and rotational sandbag carries. Maya instilled a high-cadence athletic rhythm that taught Elena how to maintain calm breathwork even while operating at 90% peak heart rate.",
    timeline: [
      {
        phase: "Phase 1: Motor Foundation",
        duration: "Weeks 1–4",
        focus: "Upper body pulling strength, scapular depression, and rotational kettlebell fundamentals.",
        milestones: "Achieved first strict unassisted bodyweight pull-up; resolved persistent knee tracking issues.",
      },
      {
        phase: "Phase 2: Power & Metabolic Engine",
        duration: "Weeks 5–10",
        focus: "Multi-planar loaded carries, SkiErg threshold intervals, and complex movement chains.",
        milestones: "Completed signature APEX Tactical Engine benchmark without mid-circuit rest.",
      },
      {
        phase: "Phase 3: Outdoor Readiness",
        duration: "Weeks 11–16",
        focus: "Heavy sled endurance, plyometric bounding, and anaerobic sprint stamina.",
        milestones: "Completed a 25km alpine mountain trail run with unmatched physical resilience and zero soreness.",
      },
    ],
    reflection:
      "Maya showed me that true fitness is not about punishing your body to burn calories—it is about discovering how powerful, agile, and resilient you can actually become.",
    relatedProgramSlug: "functional-fitness",
    relatedTrainerSlug: "maya-brooks",
  },
  {
    slug: "david-chen",
    memberName: "David Chen",
    age: 44,
    profession: "Architectural Principal",
    startingGoal: "Correcting severe rotational stiffness, shoulder impingement, and achieving pain-free endurance for marathon resilience.",
    timelineDuration: "20 Weeks",
    shortIntro:
      "Unlocking frozen joint capsules and restoring fluid neuromuscular motion to build a bulletproof athletic chassis.",
    storyHeroImage: "/images/transformations/david-hero.webp",
    imageBefore: "/images/transformations/david-before.webp",
    imageAfter: "/images/transformations/david-after.webp",
    stats: [
      { label: "Sample Timeline", value: "20 Weeks" },
      { label: "Joint Mobility", value: "+35° Shoulder" },
      { label: "Sprint Output", value: "Explosive Cadence" },
      { label: "Pain Index", value: "Zero Discomfort" },
    ],
    journey:
      "Decades of drafting tables, blueprints, and computer screens had severely impacted David’s upper spine and right shoulder capsule. Reaching overhead caused sharp impingement, while rotational agility was almost non-existent. Traditional physical therapy had only offered temporary relief without addressing full-body kinetic mechanics.",
    coachingApproach:
      "Ethan Cole conducted a full biomechanical mobility audit. Rather than avoiding load, Ethan utilized Functional Range Conditioning (FRC) principles to introduce controlled isometric tension at David’s end ranges of motion. Once joint capacity was rebuilt, progressive kinetic resistance was layered in to permanently cement the new range.",
    timeline: [
      {
        phase: "Phase 1: Joint Decoupling",
        duration: "Weeks 1–6",
        focus: "Thoracic spine mobilization, glenohumeral capsule rotations, and pelvic alignment.",
        milestones: "Regained 35 degrees of pain-free overhead shoulder extension.",
      },
      {
        phase: "Phase 2: End-Range Loading",
        duration: "Weeks 7–14",
        focus: "Isometric psoas drills, landmine rotational presses, and kettlebell Turkish get-ups.",
        milestones: "Achieved seamless 24kg Turkish get-up on both sides with perfect shoulder stabilization.",
      },
      {
        phase: "Phase 3: Kinetic Integration",
        duration: "Weeks 15–20",
        focus: "Full-body athletic acceleration, unilateral split squats, and rotational med ball throws.",
        milestones: "Set a personal best half-marathon time completely free of knee or back discomfort.",
      },
    ],
    reflection:
      "Ethan’s protocol at APEX felt like engineering for the human body. He didn't just mask the pain; he systematically rebuilt my joint architecture from the ground up.",
    relatedProgramSlug: "mobility-recovery",
    relatedTrainerSlug: "ethan-cole",
  },
];
