
export type EventCategory =
  | "Leader Talks"
  | "Debates & Battles"
  | "Workshops & Meetups"
  | "Archive";

export type CommunityEvent = {
  id: number;
  title: string;
  category: EventCategory;
  description: string;
};

export const eventCategories: ("All" | EventCategory)[] = [
  "All",
  "Leader Talks",
  "Debates & Battles",
  "Workshops & Meetups",
  "Archive",
];

export const events: CommunityEvent[] = [
  {
    id: 1,
    title: "InspireTalk",
    category: "Leader Talks",
    description:
      "Interactive conversations connecting young people with industry leaders and professionals.",
  },
  {
    id: 2,
    title: "Leader Talks",
    category: "Leader Talks",
    description:
      "Sessions offering perspectives, experiences and insights from industry leaders.",
  },
  {
    id: 3,
    title: "Mock Press Sessions",
    category: "Debates & Battles",
    description:
      "Interactive speaking experiences designed to encourage communication and critical thinking.",
  },
  {
    id: 4,
    title: "JAM 2.0 Speaking Clash",
    category: "Debates & Battles",
    description:
      "A speaking challenge focused on impromptu communication and stage presence.",
  },
  {
    id: 5,
    title: "Weekly Speaking Battles",
    category: "Debates & Battles",
    description:
      "Regular opportunities to practise speaking, debating and expressing ideas.",
  },
  {
    id: 6,
    title: "The Orator's Arena",
    category: "Debates & Battles",
    description:
      "A platform for participants to explore public speaking and presentation skills.",
  },
  {
    id: 7,
    title: "Turncoat Debate Challenge",
    category: "Debates & Battles",
    description:
      "A debate format that challenges participants to explore different sides of an argument.",
  },
  {
    id: 8,
    title: "Hustle & Market Masterclass",
    category: "Workshops & Meetups",
    description:
      "A learning experience centred on business, markets and practical perspectives.",
  },
  {
    id: 9,
    title: "CV Review & Mock Interviews",
    category: "Workshops & Meetups",
    description:
      "Career preparation activities focused on CV improvement and interview practice.",
  },
  {
    id: 10,
    title: "Professional Meetup Bangalore",
    category: "Workshops & Meetups",
    description:
      "An opportunity for professionals to connect and exchange experiences.",
  },
  {
    id: 11,
    title: "StartUp to ScaleUp",
    category: "Workshops & Meetups",
    description:
      "A startup-focused learning experience exploring business growth and execution.",
  },
];
