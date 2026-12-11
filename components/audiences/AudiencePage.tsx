
import Link from "next/link";
import { programs } from "@/data/programs";
import type { AudiencePageData } from "@/data/audiences";

type AudiencePageProps = {
  data: AudiencePageData;
};

export default function AudiencePage({ data }: AudiencePageProps) {
  const featuredPrograms = data.featuredPrograms
    .map((slug) => programs.find((program) => program.slug === slug))
    .filter((program) => program !== undefined);

  return (
    <main>
      <section className="bg-[#f5f1e7] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            {data.eyebrow}
          </p>

          <h1 className="mt-5 max-w-5xl text-5xl font-black leading-tight sm:text-7xl">
            {data.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-black/65">
            {data.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/programs"
              className="rounded-full bg-black px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore programs
            </Link>

            <Link
              href="/practice"
              className="rounded-full border border-black/20 px-7 py-3 font-semibold transition hover:bg-white"
            >
              Find your circle
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          Explore your opportunities
        </p>

        <h2 className="mt-4 text-3xl font-black sm:text-5xl">
          Find what moves you.
        </h2>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPrograms.map((program) => (
            <article
              key={program.id}
              className="flex flex-col rounded-3xl border border-black/10 bg-white p-6"
            >
              <span className="text-xs font-bold uppercase text-blue-700">
                {program.category}
              </span>

              <h3 className="mt-5 text-2xl font-black">
                {program.name}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-black/65">
                {program.description}
              </p>

              <Link
                href="/programs"
                className="mt-6 font-semibold underline underline-offset-4"
              >
                Explore initiative →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-black px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-black sm:text-5xl">
            {data.closingTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/65">
            {data.closingDescription}
          </p>

          <a
            href="https://interactup.in/"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex rounded-full bg-white px-7 py-3 font-semibold text-black hover:bg-blue-100"
          >
            Visit official InteractUp website ↗
          </a>
        </div>
      </section>
    </main>
  );
}
