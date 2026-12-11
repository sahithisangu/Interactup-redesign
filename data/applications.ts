
export type ApplicationEntry = {
  id: number;
  title: string;
  description: string;
  destination: string;
  status: "Available";
};

export const applications: ApplicationEntry[] = [
  {
    id: 1,
    title: "InteractUp WhatsApp Official",
    description:
      "The main entry point to communicate with the InteractUp community, interact with members and participate in weekend debates.",
    destination: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
    status: "Available",
  },
  {
    id: 2,
    title: "Connect Circle Registration",
    description:
      "Register for curated emotional wellness circles with groups of 10ΓÇô12 peers.",
    destination: "https://forms.gle/EJ5njy2RpcLyCZdo7",
    status: "Available",
  },
  {
    id: 3,
    title: "Certified Fluency Coaching",
    description:
      "Register for Shweta Shukla's weekly four-person certified fluency coaching sessions.",
    destination: "https://forms.gle/SZy3e6jAoV2F4b1NA",
    status: "Available",
  },
  {
    id: 4,
    title: "LinkedIn Personal Branding",
    description:
      "Explore paid lifetime access to personal branding support designed to accelerate your reach and professional network.",
    destination: "https://lnkd.in/dD9iUi76",
    status: "Available",
  },
  {
    id: 5,
    title: "Mind Nutrients Peer Network",
    description:
      "Apply for the invite-only weekly peer network focused on hard-skills micro-sharing.",
    destination: "https://forms.gle/HPDf9FKAobU9k91t7",
    status: "Available",
  },
  {
    id: 6,
    title: "Blueprint Syndicate Partners",
    description:
      "Co-create business ideas and collaborate on co-led startup projects.",
    destination: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    status: "Available",
  },
  {
    id: 7,
    title: "Weirdo Theatre Collective",
    description:
      "Join writing, script-reading and live acting meetups through the theatre collective.",
    destination: "https://forms.gle/PW6s6u4vn4RMKpxs8",
    status: "Available",
  },
  {
    id: 8,
    title: "Professionals Network ΓÇö City Meetups",
    description:
      "Register for professional networking and city-based meetups.",
    destination: "https://forms.gle/VrsZXdP883nYTSEh6",
    status: "Available",
  },
  {
    id: 9,
    title: "Professionals Network ΓÇö Corporate & Referrals",
    description:
      "Connect with cross-industry corporate chapters and professional referral networks.",
    destination: "https://forms.gle/LbWEk6DzjZNLBHP2A",
    status: "Available",
  },
];
