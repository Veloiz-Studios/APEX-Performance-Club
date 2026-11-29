export interface Testimonial {
  id: string;
  author: string;
  role: string;
  companyOrBackground: string;
  feedback: string;
  rating: number;
  programFocus: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    author: "Sarah Jenkins",
    role: "Founder & Venture Partner",
    companyOrBackground: "Apex Member for 14 Months",
    feedback:
      "APEX operates on a standard of coaching and atmosphere I have never experienced anywhere in the world. The facility is uncompromisingly quiet, deliberate, and high-performance. The coaching transformed not just how I train, but my stamina throughout demanding 14-hour investment weeks.",
    rating: 5,
    programFocus: "Personal Training & Strength",
  },
  {
    id: "testimonial-2",
    author: "Michael Torres",
    role: "Triathlete & Design Director",
    companyOrBackground: "Apex Member for 9 Months",
    feedback:
      "Most commercial gyms sell noise and novelty. APEX stripped all of that away in favor of precision sports science, immaculate equipment, and coaches who know your physiology down to the millimeter. This is the gold standard for dedicated athletes.",
    rating: 5,
    programFocus: "Sports Performance",
  },
  {
    id: "testimonial-3",
    author: "Dr. Clara Vance",
    role: "Chief of Orthopedic Surgery",
    companyOrBackground: "Apex Member for 2 Years",
    feedback:
      "As a physician, I judge training facilities by biomechanical integrity and longevity science. Ethan and Jordan’s methodology at APEX is scientifically rigorous, structurally sound, and radically effective. It is the only club I actively recommend to colleagues.",
    rating: 5,
    programFocus: "Mobility & Recovery",
  },
];
