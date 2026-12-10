
export type ProgramCategory =
  | "Soft Skills & Stage"
  | "Hard Skills & Careers"
  | "Execution & Startups"
  | "Wellness & Global";

export type ProgramAudience =
  | "Students"
  | "Colleges"
  | "Professionals"
  | "Builders"
  | "Global Community";

export type Program = {
  id: number;
  slug: string;
  name: string;
  category: ProgramCategory;
  description: string;
  audience: ProgramAudience[];
  highlights: string[];
  format: string;
};

export const programCategories: ProgramCategory[] = [
  "Soft Skills & Stage",
  "Hard Skills & Careers",
  "Execution & Startups",
  "Wellness & Global",
];

export const programs: Program[] = [
  {
    id: 1,
    slug: "core-student-community",
    name: "Core Student Community",
    category: "Soft Skills & Stage",
    description:
      "A student-led community focused on peer learning, mock interviews, public speaking and national-level speaking competitions.",
    audience: ["Students"],
    highlights: [
      "Mock interviews",
      "National speaking competitions",
      "Peer learning",
    ],
    format: "Student community",
  },
  {
    id: 2,
    slug: "interactup-professionals",
    name: "InteractUp Professionals",
    category: "Hard Skills & Careers",
    description:
      "A professional network connecting people across industries through meetups, career opportunities, referrals and industry insights.",
    audience: ["Professionals", "Students"],
    highlights: [
      "Cross-industry networking",
      "Career opportunities and referrals",
      "Professional meetups",
    ],
    format: "Professional network",
  },
  {
    id: 3,
    slug: "fluency-weekend-sessions",
    name: "Fluency & Weekend Sessions",
    category: "Soft Skills & Stage",
    description:
      "Weekly fluency sessions and interactive activities designed to build communication, confidence and interpersonal skills.",
    audience: ["Students", "Professionals"],
    highlights: [
      "Weekly fluency batches",
      "Impromptu debates",
      "Interpersonal skill circles",
    ],
    format: "Weekly sessions",
  },
  {
    id: 4,
    slug: "mind-nutrients",
    name: "Mind Nutrients",
    category: "Hard Skills & Careers",
    description:
      "Invite-only peer learning sessions exploring topics such as business strategy, valuations, artificial intelligence and useful tools.",
    audience: ["Students", "Professionals", "Builders"],
    highlights: [
      "Business strategy",
      "Valuations and AI",
      "Peer knowledge sharing",
    ],
    format: "Invite-only sessions",
  },
  {
    id: 5,
    slug: "live-projects",
    name: "Live Projects",
    category: "Execution & Startups",
    description:
      "Practical project opportunities involving audits, market research, campus activation and corporate collaborations.",
    audience: ["Students", "Colleges", "Builders"],
    highlights: [
      "Stock and fixed asset audits",
      "Mystery audits",
      "Market and youth research",
    ],
    format: "Project-based",
  },
  {
    id: 6,
    slug: "inspiretalk",
    name: "InspireTalk",
    category: "Soft Skills & Stage",
    description:
      "Interactive sessions that connect young people with industry leaders, founders and professionals.",
    audience: ["Students", "Professionals"],
    highlights: [
      "Industry leader sessions",
      "Founder interactions",
      "Career insights",
    ],
    format: "Talks and interactions",
  },
  {
    id: 7,
    slug: "theatre-group",
    name: "Theatre Group",
    category: "Soft Skills & Stage",
    description:
      "A creative space for exploring acting, storytelling, scriptwriting and stage expression.",
    audience: ["Students", "Global Community"],
    highlights: [
      "Acting",
      "Storytelling",
      "Scriptwriting",
    ],
    format: "Creative community",
  },
  {
    id: 8,
    slug: "linkedin-personal-branding",
    name: "LinkedIn Personal Branding",
    category: "Hard Skills & Careers",
    description:
      "A professional development initiative focused on profile optimisation, organic reach, CV reviews and online visibility.",
    audience: ["Students", "Professionals"],
    highlights: [
      "LinkedIn profile optimisation",
      "CV reviews",
      "Professional visibility",
    ],
    format: "Career development",
  },
  {
    id: 9,
    slug: "blueprint-syndicate",
    name: "Blueprint Syndicate",
    category: "Execution & Startups",
    description:
      "A collaborative space for developing business models, building prototypes and testing ideas.",
    audience: ["Students", "Builders"],
    highlights: [
      "Business model development",
      "Prototype building",
      "Idea testing",
    ],
    format: "Builder community",
  },
  {
    id: 10,
    slug: "startup-group",
    name: "Start-Up Group",
    category: "Execution & Startups",
    description:
      "An ecosystem connecting aspiring entrepreneurs with startup exposure, funding pathways and pitch opportunities.",
    audience: ["Students", "Builders"],
    highlights: [
      "Funding exposure",
      "Venture capital pathways",
      "Pitch opportunities",
    ],
    format: "Startup ecosystem",
  },
  {
    id: 11,
    slug: "connect-circle",
    name: "Connect Circle",
    category: "Wellness & Global",
    description:
      "A supportive peer community that encourages meaningful connections and conversations around student wellbeing.",
    audience: ["Students", "Global Community"],
    highlights: [
      "Supportive peer circles",
      "Meaningful conversations",
      "Community connection",
    ],
    format: "Peer community",
  },
  {
    id: 12,
    slug: "interactup-social",
    name: "InteractUp Social",
    category: "Wellness & Global",
    description:
      "A social impact initiative supporting community welfare, education and civic engagement.",
    audience: ["Students", "Colleges", "Global Community"],
    highlights: [
      "Community welfare",
      "Education support",
      "Civic impact",
    ],
    format: "Social impact",
  },
  {
    id: 13,
    slug: "interactup-international",
    name: "InteractUp International",
    category: "Wellness & Global",
    description:
      "An international youth network creating opportunities for global dialogue, conferences and cross-border exchange.",
    audience: ["Students", "Professionals", "Global Community"],
    highlights: [
      "International youth conferences",
      "Global dialogue",
      "Cross-border exchange",
    ],
    format: "International network",
  },
];

export function getProgramBySlug(slug: string) {
  return programs.find((program) => program.slug === slug);
}
