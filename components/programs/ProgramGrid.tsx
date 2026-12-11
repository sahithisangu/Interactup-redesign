
"use client";

import { useMemo, useState } from "react";
import { programs } from "@/data/programs";
import type { Program } from "@/data/programs";
import FilterBar from "./FilterBar";
import ProgramDrawer from "./ProgramDrawer";

export default function ProgramGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(
    null
  );

  const filteredPrograms = useMemo(() => {
    const query = search.trim().toLowerCase();

    return programs.filter((program) => {
      const matchesCategory =
        category === "All" || program.category === category;

      const searchableText = [
        program.name,
        program.description,
        program.category,
        ...program.highlights,
        ...program.audience,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableText.includes(query);
    });
  }, [search, category]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="mb-10">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          The InteractUp ecosystem
        </p>

        <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
          Find your space.
          <br />
          Find your people.
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
          Explore communities, learning experiences and opportunities
          across the InteractUp ecosystem.
        </p>
      </div>

      <FilterBar
        search={search}
        category={category}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
      />

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-[color:var(--muted)]">
          Showing {filteredPrograms.length} of {programs.length} initiatives
        </p>

        {(search || category !== "All") && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="text-sm font-semibold underline underline-offset-4"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredPrograms.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program, index) => (
            <article
              key={program.id}
              className="flex min-h-[290px] flex-col rounded-3xl border border-black/10 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wide text-blue-700">
                  {program.category}
                </span>
                <span className="text-sm text-[color:var(--muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h2 className="mt-7 text-2xl font-black leading-tight">
                {program.name}
              </h2>

              <p className="mt-4 flex-1 text-sm leading-7 text-[color:var(--muted)]">
                {program.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {program.audience.slice(0, 2).map((audience) => (
                  <span
                    key={audience}
                    className="rounded-full bg-[#f2f0e9] px-3 py-1 text-xs text-[#24243A] dark:bg-[#38384F] dark:text-[#F8F5FF]"
                  >
                    {audience}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProgram(program)}
                className="mt-7 flex w-full items-center justify-between rounded-xl bg-black px-5 py-3 text-left text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Explore initiative
                <span aria-hidden="true">↗</span>
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-black/20 px-6 py-16 text-center">
          <h2 className="text-2xl font-bold">No initiatives found</h2>
          <p className="mt-3 text-black/60">
            Try another search term or choose a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            Show all initiatives
          </button>
        </div>
      )}

      <ProgramDrawer
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
    </section>
  );
}
