export interface Program {
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  keyElements: string[];
  benefits: string[];
  intendedAudience: string;
  frequency: string;
  intensity: "High" | "Adaptive" | "Elite";
}

export const programs: Program[] = [
  {
    slug: "strength-conditioning",
    name: "Strength & Conditioning",
    tagline: "Structural power built on uncompromising discipline.",
    shortDescription:
      "A systematic progressive overload protocol focused on compound barbell lifts, tendon resilience, and raw neuromuscular force generation.",
    fullDescription:
      "Our signature Strength & Conditioning program is built on proven sports science and athletic periodization. Designed to strip away gimmicks, this curriculum prioritizes barbell mastery, structural alignment, and compound power across four foundational movements: squat, hinge, push, and pull. By balancing volume with neurological recovery, you develop athletic density and resilient strength that translates directly into everyday performance.",
    image: "/images/programs/strength-conditioning.webp",
    keyElements: [
      "Barbell compound lift diagnostics and velocity tracking",
      "Periodized hypertrophy and maximal strength mesocycles",
      "Posterior chain and connective tissue strengthening",
      "Accessory work dedicated to joint integrity and posture",
    ],
    benefits: [
      "Substantial increase in systemic muscular strength and bone density",
      "Enhanced rate of force development (RFD)",
      "Improved joint stability and resilience under load",
      "Disciplined movement mechanics and lifting confidence",
    ],
    intendedAudience:
      "Individuals seeking serious, quantifiable strength development, athletes desiring power foundation, and dedicated lifters aiming to break performance plateaus.",
    frequency: "3–4 Sessions / Week",
    intensity: "Elite",
  },
  {
    slug: "personal-training",
    name: "Personal Training",
    tagline: "Hyper-individualized human performance coaching.",
    shortDescription:
      "One-on-one elite guidance with biomechanical movement audits, tailored programming, and relentless accountability.",
    fullDescription:
      "APEX Personal Training is a bespoke coaching partnership engineered around your physiology, lifestyle, and high-level aspirations. Every member begins with a comprehensive 90-minute biometric audit, analyzing mobility limitations, asymmetric strength ratios, and metabolic efficiency. From there, your dedicated performance coach crafts an evolving training curriculum paired with ongoing technique refinement.",
    image: "/images/programs/personal-training.webp",
    keyElements: [
      "Comprehensive movement screening and postural diagnostics",
      "Custom periodized programming adapted to your schedule",
      "Direct form correction and real-time neuromuscular feedback",
      "Integrated nutrition and recovery guidance",
    ],
    benefits: [
      "Rapid and safe progression without guesswork",
      "Targeted correction of chronic muscular imbalances",
      "Unwavering coach accountability and mental focus",
      "Customization that adapts to business travel and fatigue levels",
    ],
    intendedAudience:
      "Discerning individuals, executives, and athletes who demand individualized attention, optimal efficiency, and zero compromises in results.",
    frequency: "2–5 Sessions / Week",
    intensity: "Adaptive",
  },
  {
    slug: "functional-fitness",
    name: "Functional Fitness",
    tagline: "Multi-planar agility and real-world athletic capability.",
    shortDescription:
      "Dynamic athletic conditioning that challenges your body across multiple planes of motion with kettlebells, sleds, and bodyweight control.",
    fullDescription:
      "Traditional fitness often confines athletes to single planes of motion. APEX Functional Fitness breaks that mold with rotational power, loaded carries, gymnastic control, and multi-directional speed. We prepare your body to thrive under unpredictable physical demands, constructing an athletic chassis that moves smoothly, decelerates safely, and generates force from any angle.",
    image: "/images/programs/functional-fitness.webp",
    keyElements: [
      "Multi-planar kettlebell, sandbag, and sled work",
      "Deceleration mechanics and agility ladder patterns",
      "Gymnastic ring and bodyweight leverage drills",
      "Core rotational and anti-rotational stability protocols",
    ],
    benefits: [
      "Dynamic agility and explosive rotational power",
      "Elevated cardiovascular stamina under physical tension",
      "Fluid movement quality and spatial coordination",
      "Real-world physical resilience that prevents everyday injuries",
    ],
    intendedAudience:
      "Athletes wanting functional carryover, active professionals seeking versatile fitness, and anyone bored of repetitive stationary machines.",
    frequency: "3–4 Sessions / Week",
    intensity: "High",
  },
  {
    slug: "fat-loss-conditioning",
    name: "Fat Loss & Conditioning",
    tagline: "High-density metabolic output engineered for lean longevity.",
    shortDescription:
      "Scientifically structured interval training combining resistance complexes with cardiovascular thresholds to optimize body composition.",
    fullDescription:
      "Our Fat Loss & Conditioning protocol rejects senseless exhaustion in favor of smart, high-density metabolic training. By combining barbell complexes, SkiErg intervals, rower sprints, and targeted compound resistance, we trigger substantial EPOC (excess post-exercise oxygen consumption) while fiercely preserving lean athletic muscle tissue. Every interval has purpose; every heart rate zone is monitored.",
    image: "/images/programs/fat-loss-conditioning.webp",
    keyElements: [
      "High-density interval training (HIIT) with controlled work-to-rest ratios",
      "Barbell and dumbbell resistance complexes",
      "Rowing, assault bike, and curved treadmill metabolic pacing",
      "Heart rate zone tracking for targeted energy system development",
    ],
    benefits: [
      "Accelerated metabolic rate and sustained calorie expenditure",
      "Preservation and definition of lean muscle tissue",
      "Dramatic boost in VO2 max and anaerobic endurance",
      "Sharpened mental grit under elevated cardiovascular thresholds",
    ],
    intendedAudience:
      "Those focused on leaning down, enhancing cardiovascular work capacity, and cultivating sharp physical definition without sacrificing strength.",
    frequency: "3–5 Sessions / Week",
    intensity: "High",
  },
  {
    slug: "mobility-recovery",
    name: "Mobility & Recovery",
    tagline: "Restorative longevity and joint capsule freedom.",
    shortDescription:
      "Active fascial release, end-range joint mobilization, and nervous system regulation to accelerate recovery and restore movement.",
    fullDescription:
      "Peak output is only sustainable when backed by world-class recovery. APEX Mobility & Recovery provides systematic joint care based on Functional Range Conditioning and nervous system down-regulation. You will expand active joint ranges, decompress spinal tension, and eliminate soft tissue restrictions, ensuring you return to your next intense training session restored and primed for maximum output.",
    image: "/images/programs/mobility-recovery.webp",
    keyElements: [
      "Controlled articular rotations (CARs) for joint capsule health",
      "PNF (proprioceptive neuromuscular facilitation) stretching",
      "Fascial tissue decompression and myofascial tools",
      "Parasympathetic breathwork protocols to lower systemic cortisol",
    ],
    benefits: [
      "Expanded active, usable range of motion in hips and shoulders",
      "Accelerated muscular recovery and reduced delayed onset muscle soreness (DOMS)",
      "Significant reduction in joint stiffness from desk-bound postures",
      "Deeper autonomic relaxation and improved sleep architecture",
    ],
    intendedAudience:
      "Lifters experiencing restricted movement, desk-bound professionals with stiff hips and shoulders, and athletes aiming to bulletproof their joints for the long haul.",
    frequency: "2–3 Sessions / Week",
    intensity: "Adaptive",
  },
  {
    slug: "sports-performance",
    name: "Sports Performance",
    tagline: "Competitive athletic preparation and explosive power.",
    shortDescription:
      "High-velocity plyometrics, sprint mechanics, and force absorption protocols tailored for competitive athletes and sport enthusiasts.",
    fullDescription:
      "Engineered for amateur and competitive competitors alike, our Sports Performance curriculum bridges the gym floor with competitive field output. Focused on rate of force development, kinetic chain transfer, lateral deceleration, and reactive elasticity, this program fine-tunes your nervous system to explode, brake, cut, and accelerate with relentless speed and precision.",
    image: "/images/programs/sports-performance.webp",
    keyElements: [
      "Velocity-based training with reactive plyometrics",
      "Acceleration and multidirectional change-of-direction mechanics",
      "Rotational power drills utilizing med balls and landmines",
      "Eccentric overload for hamstring and knee tendon resilience",
    ],
    benefits: [
      "Explosive first-step quickness and vertical leap enhancement",
      "Superior kinetic deceleration and injury prevention on field",
      "Enhanced rotational throwing and striking power",
      "Mental composure during high-speed, high-stakes competition",
    ],
    intendedAudience:
      "Competitive athletes, recreational league players, runners, martial artists, and anyone seeking high-speed athletic readiness.",
    frequency: "3–4 Sessions / Week",
    intensity: "Elite",
  },
];
