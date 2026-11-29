export interface Trainer {
  slug: string;
  name: string;
  specialization: string;
  role: string;
  image: string;
  shortIntro: string;
  bio: string;
  philosophy: string;
  areasOfExpertise: string[];
  qualifications: string[];
  achievements: string[];
  methodology: string;
  relatedProgramSlugs: string[];
  quote: string;
}

export const trainers: Trainer[] = [
  {
    slug: "jordan-hale",
    name: "Jordan Hale",
    specialization: "Strength & Conditioning",
    role: "Head of Strength Architecture",
    image: "/images/trainers/jordan-hale.webp",
    shortIntro:
      "Former collegiate strength coach specializing in progressive overload, biomechanical efficiency, and elite barbell mastery.",
    bio: "Jordan brings over a decade of high-performance coaching experience. Having spent years preparing track and field athletes and collegiate competitors, he designs structured periodization frameworks that systematically eliminate weak points while developing raw, functional power. At APEX, Jordan leads the strength curriculum with an uncompromising focus on form integrity, structural adaptation, and sustainable power development.",
    philosophy:
      "Strength is not measured merely by weight on a bar, but by control, structural symmetry, and absolute discipline across every repetition.",
    areasOfExpertise: [
      "Barbell Periodization & Hypertrophy",
      "Biomechanical Lifting Diagnostics",
      "Neuromuscular Power Output",
      "Posterior Chain Reconstruction",
    ],
    qualifications: [
      "Sample Credential: CSCS (Certified Strength & Conditioning Specialist)",
      "Sample Credential: USAW Senior Weightlifting Coach Level 2",
      "Sample Credential: B.S. in Kinesiology & Exercise Physiology",
    ],
    achievements: [
      "Sample Milestone: Coached over 400 athletes across 12 competitive seasons",
      "Sample Milestone: Developer of the APEX Velocity-Based Barbell Protocol",
      "Sample Milestone: Featured Speaker at National Athletic Summits (Concept)",
    ],
    methodology:
      "Every program begins with high-resolution movement screening and load velocity tracking. Jordan emphasizes the mastery of compound fundamentals before introducing velocity thresholds or advanced volume blocks.",
    relatedProgramSlugs: ["strength-conditioning", "sports-performance"],
    quote: "Build the foundation until the heaviest load feels routine.",
  },
  {
    slug: "maya-brooks",
    name: "Maya Brooks",
    specialization: "Functional Fitness",
    role: "Director of Functional Movement",
    image: "/images/trainers/maya-brooks.webp",
    shortIntro:
      "Movement specialist integrating multi-planar mobility, high-output conditioning, and metabolic resilience.",
    bio: "Maya’s background merges gymnastics conditioning with modern tactical fitness. She specializes in crafting multi-dimensional workout architectures that bridge the gap between heavy gym lifting and dynamic real-world agility. Her high-intensity functional circuits demand total body coordination, cardiovascular grit, and mental composure under fatigue.",
    philosophy:
      "True athleticism means moving with absolute precision in every plane of motion, regardless of the physiological stress.",
    areasOfExpertise: [
      "Multi-Planar Athletic Conditioning",
      "Gymnastic Bodyweight Control",
      "High-Threshold Metabolic Conditioning",
      "Dynamic Core Stabilization",
    ],
    qualifications: [
      "Sample Credential: EXOS Performance Specialist (XPS)",
      "Sample Credential: Functional Movement Screen (FMS) Certified Pro",
      "Sample Credential: M.S. in Human Movement Science",
    ],
    achievements: [
      "Sample Milestone: Created the signature APEX Tactical Engine Conditioning Course",
      "Sample Milestone: Former National Gymnastics Finalist (Fictional Profile)",
      "Sample Milestone: Mentor to 50+ Certified Movement Practitioners",
    ],
    methodology:
      "Maya pairs complex motor patterns with progressive cardiovascular intervals. Her sessions emphasize tempo control, joint stability under load, and sustained aerobic output.",
    relatedProgramSlugs: ["functional-fitness", "fat-loss-conditioning"],
    quote: "Precision under fatigue is what separates good athletes from unstoppable ones.",
  },
  {
    slug: "ethan-cole",
    name: "Ethan Cole",
    specialization: "Performance & Mobility",
    role: "Lead Performance & Longevity Coach",
    image: "/images/trainers/ethan-cole.webp",
    shortIntro:
      "Pioneer in joint longevity, neuromuscular restoration, and athletic movement freedom for lifelong physical independence.",
    bio: "Ethan focuses on the intersection of peak athletic output and joint longevity. Having transitioned from professional endurance sports into sports rehabilitation and movement optimization, Ethan helps high-performing professionals and athletes reverse chronic movement restrictions, expand usable range of motion, and unlock explosive kinetic speed.",
    philosophy:
      "You cannot generate force from positions you cannot control. Longevity is the true benchmark of elite physical capability.",
    areasOfExpertise: [
      "Functional Range Conditioning (FRC)",
      "Joint Capsule Restorative Protocols",
      "Athletic Kinetic Integration",
      "Rotational Power & Deceleration Mechanics",
    ],
    qualifications: [
      "Sample Credential: FRCms (Functional Range Conditioning Mobility Specialist)",
      "Sample Credential: Precision Nutrition Level 2 Master Coach",
      "Sample Credential: Titleist Performance Institute (TPI) Certified Pro",
    ],
    achievements: [
      "Sample Milestone: Architect of the APEX Deep Regeneration and Joint Vault Protocol",
      "Sample Milestone: Over 10,000 hours of 1-on-1 human performance diagnostics",
      "Sample Milestone: Coached executive leaders across global sports industries",
    ],
    methodology:
      "Ethan utilizes end-range isometric activation, neurological re-education, and restorative tissue loading to expand usable joint capacity and build bulletproof resilience.",
    relatedProgramSlugs: ["mobility-recovery", "personal-training"],
    quote: "Own your range of motion before the weights dictate it for you.",
  },
];
