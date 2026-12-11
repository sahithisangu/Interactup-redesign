
export type Announcement = {
  id: number;
  title: string;
  date: string;
  description: string;
  tag: string;
};

export const announcements: Announcement[] = [
  {
    id: 1,
    title: "Fluency Chapters",
    date: "May 2026",
    description:
      "An update highlighting the Fluency Chapters initiative and communication-focused community activities.",
    tag: "Community",
  },
  {
    id: 2,
    title: "Connect Circle Bangalore Meetup",
    date: "May 2026",
    description:
      "A community meetup update from Connect Circle in Bangalore.",
    tag: "Meetup",
  },
  {
    id: 3,
    title: "InteractUp Community Milestone",
    date: "May 2026",
    description:
      "A community update celebrating the growth of the InteractUp ecosystem.",
    tag: "Update",
  },
];
