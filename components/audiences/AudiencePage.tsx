
import Link from "next/link";
import { programs } from "@/data/programs";
import type { AudiencePageData } from "@/data/audiences";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type AudiencePageProps = {
  data: AudiencePageData;
};

export default function AudiencePage({ data }: AudiencePageProps) {
  const featuredPrograms = data.featuredPrograms
    .map((slug) => programs.find((program) => program.slug === slug))
    .filter((program) => program !== undefined);

  return (
    <main>
      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">{data.eyebrow}</p>

          <h1 className="display-heading max-w-5xl">
            {data.title}
          </h1>

          <p className="section-copy max-w-2xl">
            {data.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/programs">Explore programs</Button>
            <Button href="/practice" variant="outline">
              Find your circle
            </Button>
          </div>
        </div>
      </section>

      <section className="section-wrap pt-0">
        <div className="mx-auto max-w-7xl">
          <div className="section-heading">
            <p className="eyebrow">Explore your opportunities</p>
            <h2 className="display-heading">
              Find what <span className="text-blue">moves you.</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPrograms.map((program) => (
              <Card key={program.id} hoverable className="flex flex-col">
                <Badge tone="blue">{program.category}</Badge>

                <h3 className="mt-6 font-display text-2xl font-extrabold">
                  {program.name}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-ink/65">
                  {program.description}
                </p>

                <Link
                  href="/programs"
                  className="mt-6 inline-flex font-bold text-blue hover:underline"
                >
                  Explore initiative →
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap bg-blue text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            {data.closingTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/75">
            {data.closingDescription}
          </p>

          <Button
            href="https://interactup.in/"
            variant="secondary"
            className="mt-8"
            target="_blank"
            rel="noreferrer"
          >
            Visit official InteractUp website
          </Button>
        </div>
      </section>
    </main>
  );
}
