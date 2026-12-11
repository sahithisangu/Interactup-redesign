
import { ArrowUpRight, LockKeyhole, Sparkles } from "lucide-react";
import { applications } from "@/data/applications";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function ApplicationPortal() {
  return (
    <section className="section-wrap">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 max-w-3xl">
          <p className="eyebrow">Centralized application portal</p>
          <h1 className="display-heading">
            Find your next <span className="text-blue">opportunity.</span>
          </h1>
          <p className="section-copy">
            Explore the available InteractUp community destinations.
            Links are provided only where an official destination could be verified.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((application, index) => (
            <Card
              key={application.id}
              hoverable
              className="flex min-h-[270px] flex-col"
              tone={
                index % 4 === 0
                  ? "blue"
                  : index % 4 === 1
                    ? "yellow"
                    : index % 4 === 2
                      ? "teal"
                      : "white"
              }
            >
              <div className="flex items-center justify-between gap-3">
                <Badge tone={application.destination ? "teal" : "neutral"}>
                  {application.status}
                </Badge>

                <span className="font-display text-sm font-bold opacity-45">
                  {String(application.id).padStart(2, "0")}
                </span>
              </div>

              <h2 className="mt-6 font-display text-xl font-extrabold">
                {application.title}
              </h2>

              <p className="mt-3 flex-1 text-sm leading-7 opacity-75">
                {application.description}
              </p>

              {application.destination ? (
                <a
                  href={application.destination}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-blue shadow-md transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                >
                  Open destination
                  <ArrowUpRight size={17} />
                </a>
              ) : (
                <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold opacity-55">
                  <LockKeyhole size={15} />
                  Official link to be confirmed
                </p>
              )}
            </Card>
          ))}
        </div>

        <Card tone="purple" className="mt-10 text-white">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <Badge tone="yellow">
                <Sparkles size={12} className="mr-1 inline" />
                Start exploring
              </Badge>

              <h2 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
                Not sure where to begin?
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-7 text-white/75">
                Explore the initiatives and discover which community
                aligns with your interests.
              </p>
            </div>

            <Button href="/programs" variant="secondary">
              Explore initiatives
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
