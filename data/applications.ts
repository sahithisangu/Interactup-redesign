
export type ApplicationEntry = {
  id: number;
  title: string;
  description: string;
  destination: string | null;
  status: "Available" | "Destination pending";
};

export const applications: ApplicationEntry[] = [
  {
    id: 1,
    title: "InteractUp WhatsApp Official",
    description: "Connect through the official InteractUp community WhatsApp invite.",
    destination: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
    status: "Available",
  },
  {
    id: 2,
    title: "Connect Circle Registration",
    description: "Explore participation in Connect Circle.",
    destination: null,
    status: "Destination pending",
  },
  {
    id: 3,
    title: "Certified Fluency Coaching",
    description: "Explore the certified fluency coaching initiative.",
    destination: null,
    status: "Destination pending",
  },
  {
    id: 4,
    title: "LinkedIn Personal Branding",
    description: "Explore LinkedIn personal branding opportunities.",
    destination: null,
    status: "Destination pending",
  },
  {
    id: 5,
    title: "Mind Nutrients Peer Network",
    description: "Apply for the invite-only Mind Nutrients peer-learning circle.",
    destination: "https://forms.gle/HPDf9FKAobU9k91t7",
    status: "Available",
  },
  {
    id: 6,
    title: "Blueprint Syndicate Partners",
    description: "Submit a startup idea or co-founder matching pitch.",
    destination: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    status: "Available",
  },
  {
    id: 7,
    title: "Weirdo Theatre Collective",
    description: "Explore the theatre and creative expression community.",
    destination: null,
    status: "Destination pending",
  },
  {
    id: 8,
    title: "Professionals Network — City Meetups",
    description: "Explore professional networking and city meetups.",
    destination: null,
    status: "Destination pending",
  },
  {
    id: 9,
    title: "Professionals Network — Corporate & Referrals",
    description: "Explore corporate connections and referral opportunities.",
    destination: null,
    status: "Destination pending",
  },
];