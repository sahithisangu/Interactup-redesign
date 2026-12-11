
export type AudiencePageData = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  audience: string;
  featuredPrograms: string[];
  closingTitle: string;
  closingDescription: string;
};

export const audiencePages: Record<string, AudiencePageData> = {
  students: {
    slug: "students",
    eyebrow: "For students",
    title: "Your voice. Your future.",
    description:
      "Explore opportunities to develop confidence, communication, leadership and professional skills through the InteractUp ecosystem.",
    audience: "Students",
    featuredPrograms: [
      "core-student-community",
      "fluency-weekend-sessions",
      "inspiretalk",
      "linkedin-personal-branding",
      "connect-circle",
    ],
    closingTitle: "Your next opportunity starts with a conversation.",
    closingDescription:
      "Explore the InteractUp initiatives and official channels to find opportunities that match your interests.",
  },

  builders: {
    slug: "builders",
    eyebrow: "For builders and creators",
    title: "Big ideas start with you.",
    description:
      "Explore spaces for developing business models, testing ideas, learning from peers and discovering startup opportunities.",
    audience: "Builders",
    featuredPrograms: [
      "blueprint-syndicate",
      "startup-group",
      "mind-nutrients",
      "live-projects",
    ],
    closingTitle: "Have an idea worth exploring?",
    closingDescription:
      "Discover the builder-focused initiatives across the InteractUp ecosystem.",
  },

  immersion: {
    slug: "immersion",
    eyebrow: "InteractUp immersion",
    title: "Step out. Connect. Experience.",
    description:
      "Discover InteractUp's wider ecosystem and explore opportunities for connecting with people, communities and experiences.",
    audience: "Global Community",
    featuredPrograms: [
      "interactup-international",
      "interactup-professionals",
      "interactup-social",
    ],
    closingTitle: "Explore beyond your usual circle.",
    closingDescription:
      "For current immersion formats, eligibility and participation details, refer to official InteractUp channels.",
  },
};
