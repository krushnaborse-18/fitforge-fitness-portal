import { Program, Trainer, Testimonial, PricingPlan } from "./types";

export const PROGRAMS_DATA: Program[] = [
  {
    id: "prog-weight-loss",
    title: "Weight Loss",
    description: "Accelerate your body transformation with high-intensity compound motions and calorie-focused interval designs.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
    duration: "8 Weeks",
    intensity: "Intermediate",
    kcalBurn: 550
  },
  {
    id: "prog-muscle-building",
    title: "Muscle Building",
    description: "Sculpt deep muscle architecture through localized hypertrophy protocols, scientific progressive overload, and form optimization.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800",
    duration: "12 Weeks",
    intensity: "Advanced",
    kcalBurn: 400
  },
  {
    id: "prog-home-workout",
    title: "Home Workout",
    description: "Achieve extreme athletic conditioning inside your comfort zone using specialized resistance bands and bodyweight mastery.",
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&q=80&w=800",
    duration: "6 Weeks",
    intensity: "Beginner",
    kcalBurn: 350
  },
  {
    id: "prog-strength-training",
    title: "Strength Training",
    description: "Build iron-clad mechanical power and joint durability targeting heavy triple-lifts, power clean cycles, and neural activation.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    duration: "10 Weeks",
    intensity: "Advanced",
    kcalBurn: 480
  },
  {
    id: "prog-cardio",
    title: "Cardio",
    description: "Enhance VO2 max capabilities and extreme cardiovascular response with metabolic conditioning loops and high-output stamina drills.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=800",
    duration: "4 Weeks",
    intensity: "Intermediate",
    kcalBurn: 620
  },
  {
    id: "prog-yoga",
    title: "Yoga & Flexibility",
    description: "Restore neuro-muscular symmetry, spinal elasticity, dynamic joint range, and deep mental centering.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    duration: "6 Weeks",
    intensity: "Beginner",
    kcalBurn: 220
  }
];

export const TRAINERS_DATA: Trainer[] = [
  {
    id: "trainer-marcus",
    name: "Marcus Johnson",
    specialization: "Hypertrophy & Elite Strength Coach",
    experience: "9+ Years Personal Training",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=500",
    bio: "Former competitive powerlifter specialized in building functional athletic size and high-payload progressive weights. Believes in systematic strength tracking.",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com"
    }
  },
  {
    id: "trainer-sarah",
    name: "Sarah Jenkins",
    specialization: "Fat Loss & Metabolic Conditioning",
    experience: "7+ Years Athletic Coaching",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=500",
    bio: "Sports Science graduate. Sarah designs premium metabolic pathways combining high-speed calisthenics and targeted athletic nutrition models.",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com"
    }
  },
  {
    id: "trainer-david",
    name: "David Vance",
    specialization: "HIIT & Olympic Lifting specialist",
    experience: "8+ Years Physical Fitness",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=500",
    bio: "Ex-Decathlete David focuses heavily on biomechanics, clean posture delivery, explode-on-demand power outputs, and total core restoration.",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com"
    }
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Alex Sterling",
    role: "Software Architect",
    rating: 5,
    comment: "FitForge completely altered my outlook. Under Marcus's strict overload protocols, I dropped 14kg of fat and added 6kg of lean muscle mass. The digital dashboard interface is incredibly smooth!",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
    transformPeriod: "6 Months Progress"
  },
  {
    id: "test-2",
    name: "Emma Watson",
    role: "Senior UX Designer",
    rating: 5,
    comment: "The precision of the nutrition profiles and cardio programs are unmatched. I finally broke my strength plateaus and found a functional training routine that works around my hectic travel lifestyle.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    transformPeriod: "4 Months Progress"
  },
  {
    id: "test-3",
    name: "Liam O'Connor",
    role: "Product Manager",
    rating: 5,
    comment: "Incredible attention to posture details. The Home Workout program saved my physical mental health. I am in the absolute best cardiovascular condition of my entire life at 42 years old.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    transformPeriod: "9 Months Progress"
  }
];

export const PRICING_DATA: PricingPlan[] = [
  {
    id: "plan-basic",
    name: "Basic",
    priceMonthly: 29,
    priceYearly: 22,
    features: [
      "Access to standard open gym zones",
      "Full digital library of basic workouts",
      "Custom smartphone locker entry key",
      "Flexible locker & shower amenities",
      "1 Complementary health scan session"
    ],
    isPopular: false,
    ctaText: "Start Basic Training"
  },
  {
    id: "plan-pro",
    name: "Pro Pack",
    priceMonthly: 59,
    priceYearly: 45,
    features: [
      "All features listed under Basic",
      "Access to all elite group classes & HIIT",
      "2 Monthly 1-on-1 coaching evaluations",
      "Dynamic customized nutrition & meal logs",
      "Premium digital performance breakdown logs",
      "Hydration bar premium key (2 shakes weekly)"
    ],
    isPopular: true,
    ctaText: "Forge My Path (Popular)"
  },
  {
    id: "plan-elite",
    name: "Elite Force",
    priceMonthly: 99,
    priceYearly: 75,
    features: [
      "All features listed under Pro Pack",
      "Unlimited 1-on-1 private coaching hours",
      "Vip private changing suites & steam access",
      "Tailored biometric sleep & strain tracking",
      "Direct rapid custom-priority trainer messaging",
      "1 Free guest pass per single active visit"
    ],
    isPopular: false,
    ctaText: "Claim Elite Status"
  }
];
