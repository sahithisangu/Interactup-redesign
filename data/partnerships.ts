
export type CollegeBenefit = {
  id: number;
  title: string;
  description: string;
};

export type ProjectTrack = {
  id: number;
  title: string;
  description: string;
};

export const collegeBenefits: CollegeBenefit[] = [
  {
    id: 1,
    title: "Campus Competitions",
    description:
      "Competition opportunities that encourage student participation, collaboration and skill development.",
  },
  {
    id: 2,
    title: "Campus R&D Integration",
    description:
      "Opportunities to connect campus research and development with practical initiatives.",
  },
  {
    id: 3,
    title: "Campus Live Projects",
    description:
      "Practical project exposure through real-world assignments and collaborations.",
  },
  {
    id: 4,
    title: "Campus Internships",
    description:
      "Internship-related opportunities connected to the InteractUp ecosystem.",
  },
  {
    id: 5,
    title: "International Delegation Exposure",
    description:
      "Exposure to international youth interactions and cross-border engagement.",
  },
  {
    id: 6,
    title: "Campus Immersion Programs",
    description:
      "Immersion experiences designed to connect students with practical learning.",
  },
  {
    id: 7,
    title: "Other Evolving Benefits",
    description:
      "Additional collaboration opportunities based on evolving institutional requirements.",
  },
];

export const projectTracks: ProjectTrack[] = [
  {
    id: 1,
    title: "Mystery Audit",
    description:
      "Field-based mystery audit assignments across multiple locations.",
  },
  {
    id: 2,
    title: "Fixed Asset Audit",
    description:
      "Practical exposure to fixed asset audit assignments.",
  },
  {
    id: 3,
    title: "Stock Audit",
    description:
      "Participation in stock audit assignments and related field activities.",
  },
  {
    id: 4,
    title: "Pan-India Market & Youth Research",
    description:
      "Market research and youth-focused research across locations.",
  },
  {
    id: 5,
    title: "Campus Activation & Youth Awareness",
    description:
      "Campus engagement and youth awareness initiatives.",
  },
  {
    id: 6,
    title: "Corporate Collaborations & Competitions",
    description:
      "Collaborative initiatives and competition opportunities with organisations.",
  },
];
