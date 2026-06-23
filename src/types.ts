export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  intensity: "Beginner" | "Intermediate" | "Advanced";
  kcalBurn: number;
}

export interface Trainer {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  image: string;
  bio: string;
  socials: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
  transformPeriod: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  isPopular: boolean;
  ctaText: string;
}
