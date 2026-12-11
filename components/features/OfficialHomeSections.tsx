
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Globe2,
  GraduationCap,
  Sparkles,
  Trophy,
} from "lucide-react";
import { applications } from "@/data/applications";

const competitions = [
  {
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    type: "Active Competition",
    description:
      "An experiential entrepreneurship competition for aspiring entrepreneurs who want to build a real, scalable venture in the social experiences industry. Participants explore market opportunities, develop concepts and business models, plan operations, build customer acquisition strategies and solve real-world business challenges. Strong performers may have an opportunity to join the venture as Co-Founders or founding-team leaders. An investment opportunity of up to Γé╣1,00,000 awaits the most promising venture, subject to evaluation and mutually agreed terms.",
    href: "https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465",
  },
  {
    title: "InteractUp Nexus National Hackathon",
    type: "Active Competition",
    description:
      "A multi-round, project-based competition where participants redesign, develop and deploy a functional version of InteractUp's website. The challenge focuses on creativity, UI/UX and technology, using any tools including AI. It offers a Γé╣50,000 prize pool, an additional Γé╣50,000 exceptional-work bonus and internship opportunities.",
    href: "https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645",
  },
  {
    title: "The Great Debate: Delimitation and the Future of Political Representation",
    type: "Active Competition",
    description:
      "A national-level debate competition exploring the balance between population-based representation and federal fairness. Participants engage in assigned-side arguments, crossfire and surprise motions while developing critical thinking, research, public speaking, rebuttal and quick decision-making skills.",
    href: "https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490",
  },
  {
    title: "Valuation Vanguard 2026",
    type: "Active Competition",
    description:
      "A finance-focused competition for students and finance enthusiasts interested in investment banking, financial modelling, company valuation, equity research and corporate finance. Participants receive free live mentorship and complete a practical company research and valuation challenge.",
    href: "https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496",
  },
  {
    title: "Impromptu Debates & Stage Presence",
    type: "Active Competition",
    description:
      "A quick, friendly impromptu speaking challenge. Participants receive a surprise topic, share their ideas in two minutes and compete for a certified winner badge.",
    href: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  },
  {
    title: "Connect Circle Wellness Mixer",
    type: "Live Workshop",
    description:
      "A curated wellness session to make authentic connections, share stories, play bonding games and connect with people who support mental health and soft-skills goals.",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform",
  },
  {
    title: "Collaborative Soft Skills Casing Challenge",
    type: "Ongoing Challenge",
    description:
      "Solve practical business and social problems in friendly groups of three. Build team leadership, active communication and confident collaboration skills.",
    href: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  },
];

const audiencePaths = [
  {
    title: "Students",
    subtitle: "Leadership, Careers & Real Execution",
    description:
      "Leadership skills, future-ready skills, CV building and interview preparation, live projects, internships, freelancing, volunteering opportunities and resource materials with the latest AI updates.",
    icon: GraduationCap,
    href: "/students",
    tone: "bg-blue/10",
  },
  {
    title: "Working Professionals",
    subtitle: "Domain Circles, Wealth & Meetups",
    description:
      "Online and offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance and Tech, a Saving & Investment Community, and additional project and freelancing opportunities.",
    icon: BriefcaseBusiness,
    href: "/partners",
    tone: "bg-purple/10",
  },
  {
    title: "Startups & Builders",
    subtitle: "Funding, Summits & Global Testing Ground",
    description:
      "Funding opportunities, startup ecosystem exposure, startup summits, business meetups, pitching competitions and a testing ground where new ideas are tried internationally.",
    icon: Globe2,
    href: "/builders",
    tone: "bg-teal/10",
  },
];

const impactStats = [
  { value: "6,000+", label: "Community Members Pan-India" },
  { value: "45+", label: "Campus Chapters & Reach" },
  { value: "120+", label: "Public Speaking & Debate Showcases" },
];

const impactHighlights = [
  "Live Projects",
  "National Competitions & Case Leagues",
  "Internships & Freelancing Pathways",
  "Global Meets",
  "Startup Lab",
  "AI Updates & Career Readiness",
];

export default function OfficialHomeSections() {
  return (
    <>
      <section className="section-wrap" id="competitions">
        <div className="mx-auto max-w-7xl">
          <div className="section-heading">
            <p className="eyebrow">Don&apos;t just watch. Jump in!</p>
            <h2 className="display-heading">
              Active <span className="text-blue">competitions.</span>
            </h2>
            <p className="section-copy">
              Explore competitions, workshops and challenges hosted by
              InteractUp.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {competitions.map((competition, index) => (
              <article
                key={competition.title}
                className="flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-yellow/30 px-3 py-1.5 text-xs font-bold text-ink dark:text-white">
                    <span aria-hidden="true">≡ƒöÑ</span>
                    {competition.type}
                  </span>
                  <span className="font-display text-sm font-bold opacity-40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-extrabold leading-snug">
                  {competition.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 opacity-75">
                  {competition.description}
                </p>

                <a
                  href={competition.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-purple focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Apply Now & Register
                  <ArrowUpRight size={17} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap bg-yellow/20" id="impact">
        <div className="mx-auto max-w-7xl">
          <div className="section-heading">
            <p className="eyebrow">Brand impact & footprint</p>
            <h2 className="display-heading">
              National impact. <span className="text-blue">Real growth.</span>
            </h2>
            <p className="section-copy">
              Discover how InteractUp builds leadership, live projects and
              national impact across India.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {impactStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl bg-white p-7 text-center shadow-sm dark:bg-white/5"
              >
                <p className="font-display text-4xl font-extrabold text-blue sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-semibold opacity-70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-3xl bg-ink p-7 text-white sm:p-9">
            <div className="flex items-center gap-3">
              <Trophy className="text-yellow" size={25} />
              <h3 className="font-display text-xl font-extrabold">
                Our work promise: Development & Happiness
              </h3>
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/75">
              Dedicated pathways built to accelerate career readiness,
              real-world execution and authentic growth for every member.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {impactHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold"
                >
                  <Sparkles size={15} className="shrink-0 text-yellow" />
                  {highlight}
                </div>
              ))}
            </div>
            <a
              href="https://interactup.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-yellow hover:underline"
            >
              Explore the official website
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section-wrap" id="pathways">
        <div className="mx-auto max-w-7xl">
          <div className="section-heading">
            <p className="eyebrow">Development & happiness</p>
            <h2 className="display-heading">
              Find your <span className="text-purple">pathway.</span>
            </h2>
            <p className="section-copy">
              Dedicated opportunities for students, working professionals
              and startup builders.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {audiencePaths.map((path) => {
              const Icon = path.icon;

              return (
                <article
                  key={path.title}
                  className={`flex h-full flex-col rounded-3xl border border-ink/10 p-7 dark:border-white/10 ${path.tone}`}
                >
                  <Icon size={30} className="text-blue" />
                  <h3 className="mt-5 font-display text-2xl font-extrabold">
                    {path.title}
                  </h3>
                  <p className="mt-2 text-sm font-bold opacity-75">
                    {path.subtitle}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-7 opacity-75">
                    {path.description}
                  </p>
                  <a
                    href={path.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-blue hover:underline"
                  >
                    Explore pathway
                    <ArrowRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-wrap bg-purple/5" id="live-projects">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Live projects & real-world execution</p>
            <h2 className="display-heading">
              Hands-on projects <span className="text-purple">beyond</span>{" "}
              textbooks.
            </h2>
            <p className="section-copy">
              Bridging academics and the real corporate world, InteractUp&apos;s
              pan-India cohorts of multidisciplinary student leaders execute
              structured on-ground assignments across Indian cities.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {[
                "Delhi NCR",
                "Mumbai",
                "Bengaluru",
                "Pune",
                "Kolkata",
                "Tier-2/3 Hubs",
              ].map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-ink/15 bg-white px-4 py-2 text-xs font-bold dark:border-white/15 dark:bg-white/5"
                >
                  {city}
                </span>
              ))}
            </div>

            <a
              href="/partners"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-purple"
            >
              Explore Live Project Collaborations
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm dark:bg-white/5 sm:p-9">
            <span className="inline-flex rounded-full bg-teal/15 px-3 py-1.5 text-xs font-bold text-teal">
              Past Live Project ┬╖ Pan-India
            </span>
            <h3 className="mt-5 font-display text-2xl font-extrabold">
              Pan-India Multidisciplinary Cohort
            </h3>
            <h4 className="mt-3 font-display text-xl font-bold text-blue">
              Mystery Audit
            </h4>
            <p className="mt-3 text-sm leading-7 opacity-75">
              On-ground customer experience evaluations, branch service-quality
              checks and compliance reporting executed across multiple Indian
              cities by trained student and campus observers.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm font-semibold">
              <Globe2 size={18} className="text-teal" />
              Pan-India reach ┬╖ 45+ cities
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap" id="applications">
        <div className="mx-auto max-w-7xl">
          <div className="section-heading">
            <p className="eyebrow">Centralized application portal</p>
            <h2 className="display-heading">
              Your next step <span className="text-blue">starts here.</span>
            </h2>
            <p className="section-copy">
              Access open registration forms and connect with the relevant
              InteractUp communities.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((application) => (
              <article
                key={application.id}
                className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-teal/15 px-3 py-1 text-xs font-bold text-teal">
                    {application.status}
                  </span>
                  <span className="text-xs font-bold opacity-40">
                    {String(application.id).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-extrabold">
                  {application.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 opacity-70">
                  {application.description}
                </p>

                <a
                  href={application.destination}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-blue px-4 py-2.5 text-sm font-bold text-white transition hover:bg-purple"
                >
                  Apply / Open Form
                  <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl bg-yellow/30 p-6 dark:bg-yellow/10 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-extrabold">
                Meet National Committees
              </h3>
              <p className="mt-1 text-sm opacity-75">
                Explore the InteractUp community and its activities.
              </p>
            </div>
            <a
              href="/community"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-blue"
            >
              Explore community
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
