export interface MembershipTier {
  id: string;
  name: string;
  tagline: string;
  priceNote: string;
  isPopular?: boolean;
  description: string;
  accessHours: string;
  features: string[];
  exclusivePerks: string[];
  coachingIncluded: string;
  recoveryAccess: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const membershipTiers: MembershipTier[] = [
  {
    id: "essential",
    name: "Essential",
    tagline: "Uncompromised floor access for the disciplined self-directed athlete.",
    priceNote: "Enquire for Pricing",
    isPopular: false,
    description:
      "Designed for autonomous lifters who require elite Olympic lifting platforms, calibrated Eleiko plates, and a disciplined, non-crowded atmosphere.",
    accessHours: "Standard Club Hours (05:00 – 23:00)",
    features: [
      "Full access to the Strength Sanctuary and Calibrated Free Weight Vault",
      "Full access to the Functional Athletic Turf and Conditioning Zone",
      "Quarterly movement audit and velocity-based lifting diagnostic",
      "Complimentary locker amenities, towel service, and cold brew lounge",
    ],
    exclusivePerks: [
      "Access to the APEX Private Training Application",
      "10% privileged discount on private coaching clinics",
    ],
    coachingIncluded: "Quarterly Diagnostic (1 Session / Quarter)",
    recoveryAccess: "Contrast Therapy Sauna Access (Weekend Bookings)",
  },
  {
    id: "performance",
    name: "Performance",
    tagline: "Our signature tier combining floor autonomy with dedicated coach periodization.",
    priceNote: "Enquire for Pricing",
    isPopular: true,
    description:
      "The premier balance of personal coaching accountability, bespoke monthly program design, and unlimited recovery suite restoration.",
    accessHours: "Unrestricted 24/7 Biometric Keycard Access",
    features: [
      "Everything included in Essential Tier with 24/7 All-Hours Entry",
      "Monthly bespoke periodization program designed by a Senior Coach",
      "Four 1-on-1 private coaching sessions included every calendar month",
      "Unlimited access to the Deep Recovery Suite (Infrared Sauna & Cold Plunge)",
      "Continuous biometric progress and load velocity tracking",
    ],
    exclusivePerks: [
      "Complimentary monthly nutritional consultation and blood panel audit review",
      "Priority booking for guest passes and masterclasses",
      "Private locker with personalized laundry service",
    ],
    coachingIncluded: "4 Dedicated 1-on-1 Sessions / Month",
    recoveryAccess: "Unlimited Daily Infrared Sauna & Cold Plunge",
  },
  {
    id: "elite",
    name: "Elite Black Tier",
    tagline: "Total bespoke concierge athleticism with unlimited 1-on-1 coaching.",
    priceNote: "Enquire for Pricing",
    isPopular: false,
    description:
      "The pinnacle of human performance management. Designed for C-suite executives, high-output founders, and professional athletes who accept zero compromises.",
    accessHours: "Unrestricted 24/7 Biometric Keycard Access + Private Suite Access",
    features: [
      "Unlimited 1-on-1 private coaching sessions with Senior Movement Directors",
      "Dedicated primary coach assigned with weekly kinematic video reviews",
      "Bespoke private recovery suite reservations (private sauna, plunge, hyperbaric)",
      "Direct coach messaging and concierge scheduling integration",
      "Full biometric metabolic testing and VO2 max lab analysis every 6 months",
    ],
    exclusivePerks: [
      "Private permanent executive locker with customized gear laundering",
      "Private valet parking and travel workout protocol curation",
      "Complimentary guest privileges (up to 4 accompanied guests per month)",
    ],
    coachingIncluded: "Unlimited Tailored Sessions (Up to 4/week)",
    recoveryAccess: "Private Suite Bookings + Hyperbaric Oxygen Protocols",
  },
];

export const membershipFAQs: FAQItem[] = [
  {
    question: "How does the membership application and vetting process work?",
    answer:
      "To preserve our quiet training environment and ensure equipment availability at all times, APEX operates on a capped membership model. Prospective members begin by booking a private consultation and comprehensive movement audit. If our training philosophy aligns with your goals, membership invitation details are provided.",
  },
  {
    question: "Why do you not publish standard commercial price lists online?",
    answer:
      "Each APEX membership is tailored to individual coaching requirements, recovery utilization, and scheduling cadence. We invite you to schedule a conversation with our concierge team to explore the exact tier that serves your physical objectives.",
  },
  {
    question: "Can I pause or adjust my membership due to business travel?",
    answer:
      "Yes. Both Performance and Elite tiers include annual travel holds. Furthermore, your coach will curate portable travel periodization protocols so your training rhythm remains uninterrupted wherever your travels take you.",
  },
  {
    question: "Are guest passes permitted at APEX?",
    answer:
      "To maintain privacy and uninterrupted focus for our members, guest privileges are restricted to Performance and Elite tiers under reservation guidelines.",
  },
  {
    question: "What is your guest policy for visiting athletes and executives?",
    answer:
      "Traveling executives and competitive athletes visiting Metropolis can apply for a multi-day Executive Pass subject to club capacity and director approval.",
  },
];
