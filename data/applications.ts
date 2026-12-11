
export type ApplicationEntry = {
  id: number;
  title: string;
  description: string;
  destination: string | null;
  status: "destination-to-verify";
};

export const applications: ApplicationEntry[] = [
  {
    id: 1,
    title: "InteractUp WhatsApp Official",
    description: "Connect through the official InteractUp channel.",
    destination: null,
    status: "destination-to-verify",
  },
  {
    id: 2,
    title: "Connect Circle Registration",
    description: "Explore participation in Connect Circle.",
    destination: null,
    status: "destination-to-verify",
  },
  {
    id: 3,
    title: "Certified Fluency Coaching",
    description: "Explore the certified fluency coaching initiative.",
    destination: null,
    status: "destination-to-verify",
  },
  {
    id: 4,
    title: "LinkedIn Personal Branding",
    description: "Explore LinkedIn personal branding opportunities.",
    destination: null,
    status: "destination-to-verify",
  },
  {
    id: 5,
    title: "Mind Nutrients Peer Network",
    description: "Explore peer learning and knowledge-sharing opportunities.",
    destination: null,
    status: "destination-to-verify",
  },
  {
    id: 6,
    title: "Blueprint Syndicate Partners",
    description: "Explore the Blueprint Syndicate initiative.",
    destination: null,
    status: "destination-to-verify",
  },
  {
    id: 7,
    title: "Weirdo Theatre Collective",
    description: "Explore the theatre and creative expression community.",
    destination: null,
    status: "destination-to-verify",
  },
  {
    id: 8,
    title: "Professionals Network — City Meetups",
    description: "Explore professional networking and city meetups.",
    destination: null,
    status: "destination-to-verify",
  },
  {
    id: 9,
    title: "Professionals Network — Corporate & Referrals",
    description: "Explore corporate connections and referral opportunities.",
    destination: null,
    status: "destination-to-verify",
  },
];
