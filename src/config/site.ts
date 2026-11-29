export interface NavItem {
  label: string;
  href: string;
  isSpecial?: boolean;
}

export interface SiteConfig {
  name: string;
  brandStatement: string;
  supportingStatement: string;
  description: string;
  navItems: NavItem[];
  contact: {
    addressPlaceholder: string;
    cityState: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    hours: {
      weekdays: string;
      saturday: string;
      sunday: string;
    };
    whatsappPlaceholder: string;
  };
  socials: {
    instagram: string;
    youtube: string;
    linkedin: string;
    x: string;
  };
  disclaimer: string;
}

export const siteConfig: SiteConfig = {
  name: "APEX Performance Club",
  brandStatement: "BUILT FOR MORE. MADE FOR THE NEXT LEVEL.",
  supportingStatement: "Train with purpose. Build strength. Discover what you're capable of.",
  description:
    "A private performance training sanctuary engineered for those who demand excellence in physical capability, strength, and longevity.",
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Trainers", href: "/trainers" },
    { label: "Transformations", href: "/transformations" },
    { label: "Membership", href: "/membership" },
    { label: "Explore the Gym", href: "/experience", isSpecial: true },
  ],
  contact: {
    addressPlaceholder: "100 Obsidian Way, Financial District",
    cityState: "Metropolis, MP 10001",
    phonePlaceholder: "+1 (800) 555-APEX [Demo Prototype]",
    emailPlaceholder: "concierge@apexclub.demo",
    hours: {
      weekdays: "05:00 AM – 11:00 PM",
      saturday: "06:00 AM – 10:00 PM",
      sunday: "07:00 AM – 08:00 PM",
    },
    whatsappPlaceholder: "+1 (800) 555-0199 [Demo Only]",
  },
  socials: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
    x: "https://x.com",
  },
  disclaimer:
    "APEX Performance Club is a concept portfolio project created by Veloiz Studios to demonstrate the capabilities of the Business Website package. All trainers, member stories, testimonials, and contact points are fictional sample representations.",
};
